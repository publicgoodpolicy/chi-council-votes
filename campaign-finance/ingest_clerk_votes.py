#!/usr/bin/env python3
"""
ingest_clerk_votes.py — CLERK-1 (rulings 70a, CR-1 to CR-17): the two sourced supplements
to the council vote ingest, read from the editorial Sheet under a read-only credential.

Runs right AFTER ingest_votes.py and BEFORE sync_allvotes.py (build_all.sh), and in a
refresh chain that has no votes steps it re-applies itself to the rollcall it finds.

1. "Clerk Votes" — the City Clerk's divided roll calls that DataMade's release does not
   carry. One row per ward per vote, entered from the Clerk's Attendance and Divided Roll
   Call Vote report (sealed under ~/positions-record/, linked by its versioned URL).
     * CHECK/50     every vote has exactly 50 rows, one for each ward 1..50.
     * CHECK/TALLY  each vote's counts of Y, N, NV, A, V, R equal the Clerk's printed tally,
                    and the vote-level columns agree on every row.
     * CHECK/CODE   every vote code is one of Y, N, A, NV, V, R.
     * RETIRE       a vote whose record number and date DataMade's rollcall already carries
                    with the same position in every ward is dropped here. So no vote is ever
                    in both sources.
     * REPLACE      where DataMade carries the vote and any ward differs, the Clerk's roll
                    takes its place (CR-23a, reversing CR-8): DataMade's id, title and type
                    stay, so a featured vote stays linked, and DataMade's own record is kept
                    under "datamade", so a later run compares against it again. Every ward
                    that changed is printed as a WARNING for review.
   A failing check stops the run (exit 1) before anything is written.
   Accepted votes join rollcall.votes with source "clerk", id "clerk:<record_no>:<date>",
   their Clerk URL, the seal name, and per-ward options in DataMade's vocabulary so that
   sync_allvotes can feature them like any other vote (CR-16a).

2. "Public Positions" — public sign-on letters (CR-13a to CR-15a). One row per signer.
   A signature is a public position, not a vote: letters are written to their own key,
   `public_positions`, and never enter rollcall, a tally or a ranking (CR-14a). Not signing
   is not a position: the page reads "Did not sign" only where open_to_whole_council is Y,
   and "NA" otherwise.
     * LETTER/HEAD   the letter-level columns agree on every row of a letter.
     * LETTER/WARD   every signer's ward is 1..50 and appears once per letter.
     * LETTER/FLAGS  open_to_whole_council is Y or N; featured is TRUE or blank.

A printed name that differs from the roster's name for its ward is a NAME finding, printed
and not a stop (CR-6a): the tools are ward-keyed.

USAGE
  python3 ingest_clerk_votes.py --data council-data.json --sheet-id ID --creds-file creds.json
  python3 ingest_clerk_votes.py --self-test
"""
from __future__ import annotations
import argparse, json, os, sys
from collections import Counter, defaultdict

READONLY_SCOPES = ["https://www.googleapis.com/auth/spreadsheets.readonly"]
CLERK_TAB = "Clerk Votes"
LETTERS_TAB = "Public Positions"
CLERK_COLS = ["record_no", "meeting_date", "meeting_type", "title", "ward", "name_as_printed",
              "vote", "yeas", "nays", "not_voting", "absent", "vacant", "recused",
              "source_url", "seal"]
LETTER_COLS = ["letter_id", "date", "title", "description", "circulated_by", "source_url",
               "open_to_whole_council", "ward", "name_as_printed", "featured", "seal"]
VOTE_HEAD = ["meeting_type", "title", "yeas", "nays", "not_voting", "absent", "vacant",
             "recused", "source_url", "seal"]
LETTER_HEAD = ["date", "title", "description", "circulated_by", "source_url",
               "open_to_whole_council", "featured", "seal"]
# CR-5a: the Clerk's code -> DataMade's option vocabulary (None: no position, a vacancy).
CODE_OPTION = {"Y": "yes", "N": "no", "A": "absent", "NV": "not voting", "R": "abstain", "V": None}
# The Clerk's code -> the tally column that counts it.
CODE_TALLY = {"Y": "yeas", "N": "nays", "NV": "not_voting", "A": "absent", "V": "vacant",
              "R": "recused"}
# rollcall's factual position vocabulary, as ingest_votes.RECORD maps DataMade's options.
RECORD = {"yes": "yes", "no": "no", "abstain": "present", "not voting": "present",
          "absent": "absent", "excused": "absent"}
WARDS = set(range(1, 51))


class SourceError(SystemExit):
    pass


def _nonempty(rows):
    return [r for r in rows if any(str(c).strip() for c in r)]


def records(grid, cols, tab):
    """Header-checked rows as dicts of stripped strings. A missing column is a stop."""
    grid = _nonempty(grid)
    if not grid:
        return []
    header = [str(c).strip() for c in grid[0]]
    missing = [c for c in cols if c not in header]
    if missing:
        raise SourceError(f"{tab}: header lacks column(s) {missing}")
    ix = {c: header.index(c) for c in cols}
    out = []
    for n, r in enumerate(grid[1:], start=2):
        r = list(r) + [""] * (len(header) - len(r))
        d = {c: str(r[ix[c]]).strip() for c in cols}
        d["_row"] = n
        out.append(d)
    return out


def _ward(s, where, errs):
    try:
        w = int(s)
    except (TypeError, ValueError):
        errs.append(f"{where}: ward {s!r} is not a number"); return None
    if w not in WARDS:
        errs.append(f"{where}: ward {w} is not 1..50"); return None
    return w


def roster_names(data):
    out = {}
    for a in data.get("alders", []):
        try:
            out[int(a.get("ward"))] = str(a.get("name") or "")
        except (TypeError, ValueError):
            pass
    return out


SUFFIXES = {"jr", "sr", "ii", "iii", "iv"}


def _fold(s):
    import unicodedata
    return unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()


def _name_differs(printed, roster):
    """CR-6a. The printed name (surname, then an optional ', Jr.'-style suffix) differs from
    the roster's when its surname, letters only, is not inside the roster name, or when both
    carry a generational suffix and the suffixes differ ('Burnett, Jr.' vs 'Walter Burnett III').
    A suffix on one side only is not a difference (the roster often omits it)."""
    import re
    p, r = _fold(printed), _fold(roster)
    ptoks, rtoks = re.findall(r"[a-z]+", p), re.findall(r"[a-z]+", r)
    psuf, rsuf = {t for t in ptoks if t in SUFFIXES}, {t for t in rtoks if t in SUFFIXES}
    core = "".join(t for t in ptoks if t not in SUFFIXES)
    if core and core not in "".join(rtoks):
        return True
    return bool(psuf and rsuf and psuf != rsuf)


def name_findings(rows, roster, label):
    """CR-6a: printed surname not found in the roster name for the ward. Findings, not stops."""
    out = []
    for r in rows:
        try:
            w = int(r["ward"])
        except ValueError:
            continue
        if r["name_as_printed"] and _name_differs(r["name_as_printed"], roster.get(w, "")):
            out.append(f"NAME: {label} ward {w} printed {r['name_as_printed']!r}; "
                       f"roster {roster.get(w, '')!r}")
    return out


def build_clerk_votes(rows, rollcall_votes):
    """Returns (accepted_votes, retired, warnings). Raises SourceError on any check. An
    accepted vote that carries "datamade" replaces the DataMade vote of the same id."""
    errs, groups = [], defaultdict(list)
    for r in rows:
        if not r["record_no"] or not r["meeting_date"]:
            errs.append(f"{CLERK_TAB} row {r['_row']}: record_no and meeting_date are required")
            continue
        groups[(r["record_no"], r["meeting_date"])].append(r)
    dm = defaultdict(list)
    for v in rollcall_votes:
        if v.get("source") != "clerk":
            dm[(v.get("bill"), v.get("date"))].append(v)
    accepted, retired, warns = [], [], []
    for (rec, date), rs in sorted(groups.items(), key=lambda kv: (kv[0][1], kv[0][0])):
        label = f"{rec} {date}"
        # CHECK/TALLY (vote-level columns agree on every row)
        for c in VOTE_HEAD:
            vals = {r[c] for r in rs}
            if len(vals) != 1:
                errs.append(f"CHECK/TALLY {label}: column {c} differs across rows: {sorted(vals)}")
        # CHECK/50
        wards = [_ward(r["ward"], f"{CLERK_TAB} row {r['_row']}", errs) for r in rs]
        cnt = Counter(w for w in wards if w is not None)
        dup = sorted(w for w, n in cnt.items() if n > 1)
        miss = sorted(WARDS - set(cnt))
        if len(rs) != 50 or dup or miss:
            errs.append(f"CHECK/50 {label}: {len(rs)} rows; duplicate wards {dup}; missing wards {miss}")
        # CHECK/CODE and the counts
        codes = Counter()
        for r in rs:
            c = r["vote"].upper()
            if c not in CODE_OPTION:
                errs.append(f"CHECK/CODE {label} row {r['_row']}: vote {r['vote']!r} is not "
                            f"one of {sorted(CODE_OPTION)}")
            else:
                codes[c] += 1
        head = rs[0]
        for c, col in CODE_TALLY.items():
            try:
                want = int(head[col] or "0")
            except ValueError:
                errs.append(f"CHECK/TALLY {label}: {col} {head[col]!r} is not a number"); continue
            if codes[c] != want:
                errs.append(f"CHECK/TALLY {label}: {codes[c]} rows coded {c}, the Clerk's {col} reads {want}")
        if errs:
            continue
        options = {str(w): CODE_OPTION[r["vote"].upper()] for w, r in zip(wards, rs)
                   if CODE_OPTION[r["vote"].upper()] is not None}
        positions = {w: RECORD[o] for w, o in options.items()}
        # RETIRE / REPLACE (CR-23a): DataMade carries it. The same roll -> drop this copy;
        # a different roll -> the Clerk's takes its place. Two DataMade rolls on one bill and
        # date cannot be told apart by this key, so that is a stop.
        dmv = None
        if len(dm[(rec, date)]) > 1:
            errs.append(f"REPLACE {label}: DataMade carries {len(dm[(rec, date)])} roll calls on this "
                        f"bill and date; which one the Clerk's record answers is not known")
            continue
        if dm[(rec, date)]:
            dmv = dm[(rec, date)][0]
            diff = sorted((int(w) for w in set(positions) | set(dmv.get("positions", {}))
                           if positions.get(w) != dmv.get("positions", {}).get(w)))
            if not diff:
                retired.append(label)
                continue
            warns.append(f"WARNING REPLACE {label}: the Clerk's record replaces DataMade's in "
                         f"ward(s) {diff}")
        tally = Counter()
        for o in options.values():
            tally[o] += 1
        vote = {
            "id": f"clerk:{rec}:{date}",
            "date": date,
            "bill": rec,
            "title": head["title"],
            "type": json.dumps([_bill_kind(rec)]),
            "result": None,
            "source": "clerk",
            "source_url": head["source_url"],
            "seal": head["seal"],
            "meeting_type": head["meeting_type"],
            "tally": dict(tally),
            "positions": positions,
            "options": options,
        }
        if dmv is not None:
            vote = {**vote, "id": dmv["id"], "title": dmv.get("title"), "type": dmv.get("type"),
                    "datamade": dmv}
        accepted.append(vote)
    if errs:
        raise SourceError("CLERK VOTES — the run stops, nothing written:\n  " + "\n  ".join(errs))
    return accepted, retired, warns


def _bill_kind(rec):
    p = rec[:2].upper()
    return {"O2": "ordinance", "SO": "ordinance", "R2": "resolution", "SR": "resolution",
            "A2": "appointment", "SA": "appointment", "F2": "communication"}.get(
                p if p in ("SO", "SR", "SA") else rec[:1].upper() + "2", "other")


def build_letters(rows):
    errs, groups = [], defaultdict(list)
    for r in rows:
        if not r["letter_id"]:
            errs.append(f"{LETTERS_TAB} row {r['_row']}: letter_id is required"); continue
        groups[r["letter_id"]].append(r)
    letters = []
    for lid, rs in sorted(groups.items()):
        for c in LETTER_HEAD:
            vals = {r[c] for r in rs}
            if len(vals) != 1:
                errs.append(f"LETTER/HEAD {lid}: column {c} differs across rows: {sorted(vals)}")
        head = rs[0]
        opened = head["open_to_whole_council"].upper()
        if opened not in ("Y", "N"):
            errs.append(f"LETTER/FLAGS {lid}: open_to_whole_council {head['open_to_whole_council']!r} is not Y or N")
        feat = head["featured"].upper()
        if feat not in ("TRUE", ""):
            errs.append(f"LETTER/FLAGS {lid}: featured {head['featured']!r} is not TRUE or blank")
        wards = [_ward(r["ward"], f"{LETTERS_TAB} row {r['_row']}", errs) for r in rs]
        cnt = Counter(w for w in wards if w is not None)
        dup = sorted(w for w, n in cnt.items() if n > 1)
        if dup:
            errs.append(f"LETTER/WARD {lid}: ward(s) {dup} appear more than once")
        letters.append({
            "id": lid, "date": head["date"], "title": head["title"],
            "description": head["description"], "circulated_by": head["circulated_by"],
            "source_url": head["source_url"], "seal": head["seal"],
            "open_to_whole_council": opened == "Y", "featured": feat == "TRUE",
            "signers": sorted(cnt),
        })
    if errs:
        raise SourceError("PUBLIC POSITIONS — the run stops, nothing written:\n  " + "\n  ".join(errs))
    return letters


def apply(data, clerk_rows, letter_rows):
    """Pure: returns (data, report). Idempotent: earlier clerk votes are stripped first, and
    a DataMade vote one of them replaced is put back before the comparison."""
    rc = data.setdefault("rollcall", {"votes": []})
    base = [v.get("datamade", v) for v in rc.get("votes", [])
            if v.get("source") != "clerk" or "datamade" in v]
    accepted, retired, warns = build_clerk_votes(clerk_rows, base)
    letters = build_letters(letter_rows)
    roster = roster_names(data)
    findings = name_findings(clerk_rows, roster, CLERK_TAB) + name_findings(letter_rows, roster, LETTERS_TAB)
    replaced = {v["id"] for v in accepted if "datamade" in v}
    rc["votes"] = sorted([v for v in base if v.get("id") not in replaced] + accepted, key=lambda v: (v.get("date") or ""), reverse=True)
    rc["term_votes"] = len(rc["votes"])
    rc["supplements"] = {"clerk": {"votes": len(accepted), "replaced": len(replaced), "retired": retired}}
    data["public_positions"] = {"letters": letters}
    return data, {"accepted": [v["id"] for v in accepted], "replaced": sorted(replaced), "retired": retired,
                  "warnings": warns, "names": sorted(set(findings)), "letters": len(letters)}


def open_sheet(sheet_id, creds_file):
    try:
        import gspread
        from google.oauth2.service_account import Credentials
    except ImportError:
        raise SystemExit("Missing deps. Run: pip install gspread google-auth")
    creds = Credentials.from_service_account_file(creds_file, scopes=READONLY_SCOPES)
    return gspread.authorize(creds).open_by_key(sheet_id)


def read_tabs(sheet):
    titles = [ws.title for ws in sheet.worksheets()]
    out = {}
    for tab, cols in ((CLERK_TAB, CLERK_COLS), (LETTERS_TAB, LETTER_COLS)):
        if tab not in titles:
            raise SourceError(f"{tab}: tab is absent from the Sheet")
        out[tab] = records(sheet.worksheet(tab).get_all_values(), cols, tab)
    return out


def read_added(path):
    """AUTO-3b: the roll calls refresh/clerk_reports.py added, as Clerk Votes rows. They live in
    a tracked file, not the Sheet, because no pipeline program writes an editorial tab."""
    if not path or not os.path.exists(path):
        return []
    with open(path, encoding="utf-8") as f:
        rows = json.load(f)
    return [{**{c: str(x[c]) for c in CLERK_COLS}, "_row": f"{os.path.basename(path)}:{n}"} for n, x in enumerate(rows, 1)]


def merge_added(sheet_rows, added):
    """The Sheet wins: a vote an editor has entered there is not taken from the file as well."""
    have = {(x["record_no"], x["meeting_date"]) for x in sheet_rows}
    return sheet_rows + [x for x in added if (x["record_no"], x["meeting_date"]) not in have]


def run(data_path, sheet, added_path=None):
    with open(data_path, encoding="utf-8") as f:
        data = json.load(f)
    tabs = read_tabs(sheet)
    data, rep = apply(data, merge_added(tabs[CLERK_TAB], read_added(added_path)), tabs[LETTERS_TAB])
    print(f"[ingest_clerk_votes] Clerk votes accepted: {len(rep['accepted'])} {rep['accepted']}")
    print(f"[ingest_clerk_votes] of those, replacing DataMade's roll: {len(rep['replaced'])} {rep['replaced']}")
    print(f"[ingest_clerk_votes] Clerk votes retired (DataMade agrees): {len(rep['retired'])} {rep['retired']}")
    print(f"[ingest_clerk_votes] letters: {rep['letters']}")
    for w in rep["warnings"] + rep["names"]:
        print("  " + w)
    with open(data_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print(f"[ingest_clerk_votes] wrote {data_path} · rollcall {data['rollcall']['term_votes']} votes")
    return 0


def _grid(cols, rows):
    return [cols] + [[r.get(c, "") for c in cols] for r in rows]


def self_test():
    ok = True

    def t(label, cond):
        nonlocal ok
        ok &= bool(cond)
        print(("  PASS " if cond else "  FAIL ") + label)

    def vote_rows(rec="O2026-0029681", date="2026-11-02", nays=(6, 17, 25, 28, 33, 48), **over):
        base = {"record_no": rec, "meeting_date": date, "meeting_type": "Special", "title": "T",
                "yeas": str(50 - len(nays)), "nays": str(len(nays)), "not_voting": "0",
                "absent": "0", "vacant": "0", "recused": "0", "source_url": "u", "seal": "s"}
        base = {**base, **over}   # no dict .update(): check_sheet_scopes reads any .update() call as a Sheet write
        return [dict(base, ward=str(w), name_as_printed=f"N{w}", vote="N" if w in nays else "Y")
                for w in range(1, 51)]

    def recs(cols, rows):
        return records(_grid(cols, rows), cols, "t")

    def stops(fn):
        try:
            fn(); return False
        except SourceError:
            return True

    acc, ret, _ = build_clerk_votes(recs(CLERK_COLS, vote_rows()), [])
    t("[CLERK] a clean vote is accepted with 44 yes and 6 no",
      len(acc) == 1 and acc[0]["tally"] == {"yes": 44, "no": 6} and acc[0]["positions"]["6"] == "no")
    rows = vote_rows(); rows.pop()
    t("[CHECK/50] bites: 49 rows stop the run", stops(lambda: build_clerk_votes(recs(CLERK_COLS, rows), [])))
    rows = vote_rows(); rows[1]["ward"] = "1"
    t("[CHECK/50] bites: a duplicated ward stops the run", stops(lambda: build_clerk_votes(recs(CLERK_COLS, rows), [])))
    rows = vote_rows(yeas="45")
    t("[CHECK/TALLY] bites: a tally that disagrees with the rows stops the run",
      stops(lambda: build_clerk_votes(recs(CLERK_COLS, rows), [])))
    rows = vote_rows(); rows[3]["title"] = "other"
    t("[CHECK/TALLY] bites: a vote-level column that differs across rows stops the run",
      stops(lambda: build_clerk_votes(recs(CLERK_COLS, rows), [])))
    rows = vote_rows(); rows[0]["vote"] = "X"
    t("[CHECK/CODE] bites: an unknown code stops the run", stops(lambda: build_clerk_votes(recs(CLERK_COLS, rows), [])))
    dmv = {"id": "ocd-vote/x", "bill": "O2026-0029681", "date": "2026-11-02",
           "positions": {str(w): ("no" if w in (6, 17, 25, 28, 33, 48) else "yes") for w in range(1, 51)}}
    acc, ret, warns = build_clerk_votes(recs(CLERK_COLS, vote_rows()), [dmv])
    t("[RETIRE] DataMade carrying the vote retires the Clerk copy, no warning when they agree",
      acc == [] and ret == ["O2026-0029681 2026-11-02"] and warns == [])
    dmv["positions"]["6"] = "yes"
    dmv["title"] = "DM title"
    acc, ret, warns = build_clerk_votes(recs(CLERK_COLS, vote_rows()), [dmv])
    t("[REPLACE] a ward that differs: the Clerk's roll is accepted under DataMade's id and title, warned by ward",
      ret == [] and len(acc) == 1 and acc[0]["id"] == "ocd-vote/x" and acc[0]["title"] == "DM title"
      and acc[0]["positions"]["6"] == "no" and acc[0]["source"] == "clerk" and len(warns) == 1 and "[6]" in warns[0])
    d2 = {"rollcall": {"votes": [dict(dmv)]}, "alders": []}
    d2, r1 = apply(d2, recs(CLERK_COLS, vote_rows()), [])
    d2, r2 = apply(d2, recs(CLERK_COLS, vote_rows()), [])
    t("[REPLACE] idempotent: one vote after two runs, warned both times, DataMade's roll kept beneath",
      len(d2["rollcall"]["votes"]) == 1 and r1["warnings"] == r2["warnings"] and len(r2["warnings"]) == 1
      and d2["rollcall"]["votes"][0]["datamade"]["positions"]["6"] == "yes")
    d2, _ = apply(d2, [], [])
    t("[REPLACE] a Clerk vote taken out of the Sheet puts DataMade's roll back",
      d2["rollcall"]["votes"] == [dmv])
    t("[REPLACE] bites: two DataMade rolls on one bill and date stop the run",
      stops(lambda: build_clerk_votes(recs(CLERK_COLS, vote_rows()), [dmv, dict(dmv, id="ocd-vote/y")])))
    data = {"rollcall": {"votes": [dict(dmv, bill="X", date="2026-10-14")], "term_votes": 1},
            "alders": [{"ward": w, "name": f"N{w}"} for w in range(1, 51)]}
    data, rep = apply(data, recs(CLERK_COLS, vote_rows()), [])
    data, rep2 = apply(data, recs(CLERK_COLS, vote_rows()), [])
    t("[APPLY] idempotent: a second run leaves 2 votes, the Clerk's first by date",
      data["rollcall"]["term_votes"] == 2 and data["rollcall"]["votes"][0]["source"] == "clerk")
    sr = recs(CLERK_COLS, vote_rows())
    t("[ADDED] a vote in the Sheet is not taken from the file too; one the Sheet lacks is",
      len(merge_added(sr, sr)) == 50 and len(merge_added(sr, recs(CLERK_COLS, vote_rows(rec="O2026-1")))) == 100)
    lt = [{"letter_id": "L1", "date": "2026-11-01", "title": "T", "description": "D",
           "circulated_by": "C", "source_url": "u", "open_to_whole_council": "N",
           "ward": str(w), "name_as_printed": f"N{w}", "featured": "TRUE", "seal": "s"} for w in (1, 2)]
    ls = build_letters(recs(LETTER_COLS, lt))
    t("[LETTER] a letter is read with its signers, open flag and featured flag",
      ls[0]["signers"] == [1, 2] and ls[0]["open_to_whole_council"] is False and ls[0]["featured"] is True)
    bad = [dict(lt[0]), dict(lt[0])]
    t("[LETTER/WARD] bites: a signer listed twice stops the run", stops(lambda: build_letters(recs(LETTER_COLS, bad))))
    bad = [dict(lt[0], open_to_whole_council="maybe")]
    t("[LETTER/FLAGS] bites: an open flag other than Y or N stops the run",
      stops(lambda: build_letters(recs(LETTER_COLS, bad))))
    bad = [lt[0], dict(lt[1], title="other")]
    t("[LETTER/HEAD] bites: a letter-level column that differs stops the run",
      stops(lambda: build_letters(recs(LETTER_COLS, bad))))
    data, rep = apply(data, recs(CLERK_COLS, vote_rows()), recs(LETTER_COLS, lt))
    t("[LETTER] letters never enter rollcall", all(v.get("source") != "letter" for v in data["rollcall"]["votes"])
      and data["rollcall"]["term_votes"] == 2 and len(data["public_positions"]["letters"]) == 1)
    nm = vote_rows(); nm[26]["name_as_printed"] = "Burnett, Jr."
    data["alders"][26]["name"] = "Walter Burnett III"
    _, rep = apply(data, recs(CLERK_COLS, nm), [])
    t("[NAME] bites: 'Burnett, Jr.' against the roster's 'Walter Burnett III' is a finding, not a stop",
      [n for n in rep["names"] if "ward 27" in n] != [] and len(rep["names"]) == 1)
    nm[26]["name_as_printed"] = "Burnett"
    _, rep = apply(data, recs(CLERK_COLS, nm), [])
    t("[NAME] a surname the roster carries is no finding", rep["names"] == [])
    print("SELF-TEST: " + ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    ap.add_argument("--data", default="council-data.json")
    ap.add_argument("--sheet-id")
    ap.add_argument("--creds-file")
    ap.add_argument("--added", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "refresh", "clerk-votes-added.json"))
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not (a.sheet_id and a.creds_file):
        ap.error("--sheet-id and --creds-file are required")
    return run(a.data, open_sheet(a.sheet_id, a.creds_file), a.added)


if __name__ == "__main__":
    sys.exit(main())
