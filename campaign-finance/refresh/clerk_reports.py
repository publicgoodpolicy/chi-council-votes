#!/usr/bin/env python3
"""
clerk_reports.py — AUTO-3b: finds the City Clerk's divided roll calls that the site lacks.

Runs inside refresh.py, on the Mac (or on a folder of saved reports, for a test).

  fetch    lists the Clerk's "Attendance and Divided Roll Call Vote" reports on
           chicityclerk.com and downloads any the local folder does not hold. A report the
           Clerk has re-issued has a new version id and is downloaded again.
  parse    reads every divided roll call out of the PDFs: 50 wards, checked against the
           tally printed on the same page.
  compare  for each roll call, in this order:
             1. the Sheet's Clerk Votes tab or the added-votes file has the same roll: done
             2. DataMade has the same roll: done
             3. a line in clerk-decisions.tsv settles it: done as ruled
             4. the Clerk's website record has the same roll as the PDF: added, no question (AUTO-3b)
             5. anything else: NEEDS A DECISION, and the refresh stops before any rebuild
Votes added here go to clerk-votes-added.json, a tracked file, not to the Sheet: pipeline
programs never write an editorial tab (check_sheet_scopes, rule 4).
"""
from __future__ import annotations
import collections, html, json, os, re, subprocess, time, urllib.parse

LIST = ("https://www.chicityclerk.com/legislation-records/journals-and-reports/council-meeting-reports"
        "?field_year_value=%s&field_report_subcategory_target_id=45&page=%d")
RECORD = "https://api.chicityclerkelms.chicago.gov/matter/recordNumber/"
UA = "Mozilla/5.0 (IPG VoteTrack; comms@i4pg.org)"
TERM_START = "2023-05-15"
CODE = {"Y": "Y", "Yea": "Y", "Yes": "Y", "N": "N", "Nay": "N", "No": "N", "A": "A", "Absent": "A",
        "NV": "NV", "Not Voting": "NV", "V": "V", "Vacant": "V", "R": "R", "Recused": "R", "Recuse": "R"}
POS = {"Y": "yes", "N": "no", "A": "absent", "NV": "present", "R": "present", "V": None}
TALLY = {"Y": "yeas", "N": "nays", "NV": "not_voting", "A": "absent", "V": "vacant", "R": "recused"}
_OPT = "|".join(sorted(CODE, key=len, reverse=True))
ROW = re.compile(r"(?<!\S)(\d{1,2})\s+([^\d\n]*?\S)\s{2,}(" + _OPT + r")\*?(?=\s|$)")


def get(url, tries=3):
    """By curl, which uses the Mac's own certificates (a python.org Python may have none)."""
    for n in range(tries):
        r = subprocess.run(["curl", "-fsSL", "--max-time", "90", "-A", UA, url], capture_output=True)
        if not r.returncode:
            return r.stdout
        time.sleep(3 * (n + 1))
    raise OSError("%s did not download (%s)" % (url, r.stderr.decode("utf-8", "replace").strip()[-120:]))


def list_reports(years, fetch=get):
    """[(meeting date, title, versioned url)], newest first, for the given years. The page's
    year filter takes codes that are not always the year (2024 is 46), so they are read from it."""
    form = re.search(r'<select[^>]*name="field_year_value"[\s\S]*?</select>', fetch(LIST % ("All", 0)).decode("utf-8", "replace"))
    codes = {y: c for c, y in re.findall(r'<option value="([^"]+)"[^>]*>\s*(\d{4})', form[0])} if form else {}
    years = [str(y) for y in years]
    lack = [y for y in years[1:] if y not in codes]      # this year's may not be there yet in early January
    if lack or not codes:
        raise SystemExit("clerk_reports: the Clerk's page offers no year filter for %s; its layout may have changed" % (lack or years))
    out = {}
    for y in [codes[y] for y in years if y in codes]:
        for page in range(0, 12):
            t = fetch(LIST % (y, page)).decode("utf-8", "replace")
            n = 0
            for row in re.findall(r"<tr[\s\S]*?</tr>", t):
                d = re.search(r'datetime="(\d{4}-\d\d-\d\d)', row)
                a = re.search(r'href="([^"]+\.pdf[^"]*)"', row, re.I)
                if not (d and a and "Divided" in row):
                    continue
                title = re.sub(r"<[^>]+>|\s+", " ", re.search(r"views-field-title[^>]*>([\s\S]*?)</td>", row)[1])
                url = html.unescape(a[1])
                if not url.startswith("https://chicityclerk.s3."):
                    raise SystemExit("clerk_reports: a report link leaves the Clerk's file store: " + url)
                n += url not in out
                out.setdefault(url, (d[1], html.unescape(title).strip(), url))
            if not n:
                break
            time.sleep(1)
    return sorted(out.values(), reverse=True)


def fetch_new(folder, years, fetch=get, log=print):
    """Downloads what the folder lacks. index.json maps each saved file to its url and date."""
    os.makedirs(folder, exist_ok=True)
    ip = os.path.join(folder, "index.json")
    ix = json.load(open(ip)) if os.path.exists(ip) else {}
    have = {v["url"] for v in ix.values()}
    listed = list_reports(years, fetch)
    if not listed:
        raise SystemExit("clerk_reports: the Clerk's page listed no reports; its layout may have changed")
    new = []
    for date, title, url in listed:
        if url in have:
            continue
        stem = re.sub(r"[^A-Za-z0-9]+", "-", urllib.parse.unquote(url.split("?")[0].rsplit("/", 1)[-1][:-4])).strip("-")
        name = "%s_%s_%s.pdf" % (date, stem, url.split("VersionId=")[-1][:8].replace(".", "").replace("/", ""))
        b = fetch(url)
        if not b.startswith(b"%PDF"):
            raise SystemExit("clerk_reports: %s is not a PDF" % url)
        with open(os.path.join(folder, name), "wb") as f:
            f.write(b)
        # A re-issued report (same file address, new version) replaces the older one.
        for k in [k for k, v in ix.items() if v["url"].split("?")[0] == url.split("?")[0]]:
            ix[k]["superseded"] = True
        ix[name] = {"url": url, "date": date, "title": title}
        new.append(name)
        with open(ip, "w") as f:
            json.dump(ix, f, indent=1, sort_keys=True)
        time.sleep(1)
    log("  Clerk reports: %d listed, %d new" % (len(listed), len(new)))
    return new


def pages_of(path):
    """One text per page, columns kept apart: words on a line are joined by one space where the
    gap is a word space and by three where it is wider."""
    import pdfplumber
    out = []
    with pdfplumber.open(path) as pdf:
        for p in pdf.pages:
            lines = []
            for w in sorted(p.extract_words(x_tolerance=1.5, y_tolerance=2), key=lambda w: (w["top"], w["x0"])):
                if lines and abs(lines[-1][0]["top"] - w["top"]) < 3:
                    lines[-1].append(w)
                else:
                    lines.append([w])
            t = []
            for ln in lines:
                ln.sort(key=lambda w: w["x0"])
                s = ln[0]["text"]
                for a, b in zip(ln, ln[1:]):
                    s += (" " if b["x0"] - a["x1"] < 0.55 * (b["bottom"] - b["top"]) else "   ") + b["text"]
                t.append(s)
            out.append("\n".join(t) + "\n")
    return out


def parse_pages(pages, meeting, date, url):
    out = []
    for i, p in enumerate(pages):
        if "Yeas" not in p:
            continue
        m = re.search(r"[A-Z]ecord\s*N(?:o|umber)?\.?\s*:?\s+(\S[^\n]*?)\s*\n", p)
        ti = re.search(r"Title[^\n:]*:(.*?)\n\s*Vote:", p, re.S)

        def g(k):
            x = re.search(k + r"\s*:\s*(\d+)", p)
            return int(x[1]) if x else 0
        printed = {"Y": g("Yeas?"), "N": g("Nays?"), "A": g("Absent"), "NV": g("Not Voting"),
                   "V": g("Vacant"), "R": g("Recused?")}
        wards, dup = {}, False
        for r in ROW.finditer(p[p.index("Yeas"):]):
            w = int(r[1]); dup |= w in wards
            wards[w] = (r[2].strip(), CODE[r[3]])
        n = collections.Counter(v[1] for v in wards.values())
        out.append({"meeting": meeting, "date": date, "page": i + 1, "rec": m[1].strip() if m else "",
                    "title": re.sub(r"\s+", " ", ti[1]).strip() if ti else "", "tally": printed,
                    "special": bool(re.search("special", pages[0][:1500], re.I)), "url": url, "wards": wards,
                    "ok": sorted(wards) == list(range(1, 51)) and not dup and all(n[k] == printed[k] for k in printed)})
    return out


def core(rec):
    """O2026-0029416, O2026-29416 and SO2026-29416 are one matter: the year and the number."""
    m = re.search(r"(\d{4})-0*(\d+)\s*$", rec or "")
    return m[1] + "-" + m[2] if m else (rec or "").strip()


def positions(v):
    return {str(w): POS[c] for w, (_, c) in v["wards"].items() if POS[c]}


def _surname(s):
    import unicodedata
    s = unicodedata.normalize("NFKD", s.split(",")[0]).encode("ascii", "ignore").decode().lower()
    return re.sub(r"\b(jr|sr|ii|iii|iv)\b|[^a-z]", "", s)


def website_agrees(v, rec_json):
    """(agrees, why). One roll on the meeting's date has the PDF's 50 names and votes."""
    want = {}
    for w, (name, c) in v["wards"].items():
        if c == "V":
            continue
        k = _surname(name)
        if k in want:
            return False, "two alders print as %r on the report" % name
        want[k] = c
    rolls = [a["votes"] for a in rec_json.get("actions") or []
             if a.get("votes") and str(a.get("actionDate"))[:10] == v["date"]]
    if not rolls:
        return False, "the website shows no roll call for that date"
    best = None
    for r in rolls:
        got = {_surname(x["voterName"]): CODE.get(str(x["vote"]).strip(), str(x["vote"])) for x in r}
        got = {k: c for k, c in got.items() if c != "V"}
        d = sorted(k for k in set(got) | set(want) if got.get(k) != want.get(k))
        if not d:
            return True, ""
        best = d if best is None or len(d) < len(best) else best
    return False, "the website differs on %d: %s" % (len(best), ", ".join(best[:8]))


def rows_for(v):
    """The vote as Clerk Votes rows (the Sheet tab's columns)."""
    return [{"record_no": v["rec"], "meeting_date": v["date"], "meeting_type": "Special" if v["special"] else "Regular",
             "title": v["title"], "ward": str(w), "name_as_printed": v["wards"][w][0], "vote": v["wards"][w][1],
             **{TALLY[k]: str(n) for k, n in v["tally"].items()}, "source_url": v["url"], "seal": "clerk-reports"}
            for w in range(1, 51)]


def read_decisions(path):
    out = {}
    for ln in open(path, encoding="utf-8"):
        if ln.strip() and not ln.startswith("#"):
            date, rec, what = ln.rstrip("\n").split("\t")[:3]
            if what not in ("report", "leave"):
                raise SystemExit("clerk-decisions.tsv: %s %s: %r is not report or leave" % (date, rec, what))
            out[(core(rec), date)] = what
    return out


def compare(parsed, published, datamade, decisions, website):
    """published, datamade: [(bill, date, positions)]. website: record number -> its JSON.
    Returns (added votes, decisions needed as (vote, why), counts)."""
    def index(rows):
        d = collections.defaultdict(list)
        for bill, date, pos in rows:
            d[(core(bill), date)].append(pos)
        return d
    pub, dm = index(published), index(datamade)
    add, need, n = [], [], collections.Counter()
    for v in parsed:
        k = (core(v["rec"]), v["date"])
        p = positions(v)
        if v["tally"]["N"] == 0:
            n["no nays"] += 1
        elif p in pub[k]:
            n["already added"] += 1
        elif p in dm[k] and not pub[k] and k not in decisions:
            n["DataMade agrees"] += 1
        elif not v["ok"] and decisions.get(k) != "leave":
            need.append((v, "the report's rows do not add up to its printed tally"))
        elif k in decisions:
            n["ruled"] += 1
            if decisions[k] == "report":
                add.append(v)
        elif pub[k]:
            need.append((v, "this vote is already published from the Clerk's record with different positions"))
        else:
            try:
                same, why = website_agrees(v, website(v["rec"]))
            except Exception as e:
                same, why = False, "the website record could not be read (%s)" % type(e).__name__
            if same:
                add.append(v); n["added"] += 1
            else:
                need.append((v, ("DataMade lacks it; " if not dm[k] else "DataMade differs; ") + why))
    return add, need, n


def self_test():
    ok = True

    def t(label, cond):
        nonlocal ok
        ok &= bool(cond)
        print(("  PASS " if cond else "  FAIL ") + label)

    def vote(rec="O2027-0000001", nays=(6, 17), names=None, **over):
        w = {i: ((names or {}).get(i, "Name" + "abcdefghij"[i // 10] + "abcdefghij"[i % 10]), "N" if i in nays else "Y") for i in range(1, 51)}
        return {"rec": rec, "date": "2027-01-20", "title": "T", "special": False, "url": "u", "meeting": "m", "page": 2, "ok": True,
                "tally": {"Y": 50 - len(nays), "N": len(nays), "A": 0, "NV": 0, "V": 0, "R": 0}, "wards": w, **over}

    def site(v, flip=None, date="2027-01-20"):
        word = {"Y": "Yea", "N": "Nay"}
        return lambda rec: {"actions": [{"actionDate": date + "T06:00:00+00:00", "votes": [
            {"voterName": n + ", Pat", "vote": word[{"Y": "N", "N": "Y"}[c] if w == flip else c]} for w, (n, c) in v["wards"].items()]}]}

    form = '<select name="field_year_value"><option value="All">- Any -</option><option value="2026">2026</option><option value="46" selected>2024</option></select>'
    line = ('<tr><td><time datetime="%s-05-01T12:00:00Z"></time></td><td class="views-field-title">Attendance and Divided Roll Call Vote</td>'
            '<td><a href="https://chicityclerk.s3.x/r%s.pdf?VersionId=a&amp;b">Download</a></td></tr>')

    def listing(url):
        y = re.search(r"field_year_value=(\w+)&.*page=(\d+)", url)
        return (form + (line % (("2024", 4) if y[1] == "46" else ("2026", 6)) if y[1] != "All" and y[2] == "0" else "")).encode()
    nap, time.sleep = time.sleep, lambda s: None
    got = list_reports([2026, 2024], listing)
    t("the listing is read for each year, by the page's own year codes", [g[0] for g in got] == ["2026-05-01", "2024-05-01"] and got[0][2].endswith("?VersionId=a&b"))
    try:
        list_reports([2026, 2023], listing); t("a year the page does not offer stops", False)
    except SystemExit:
        t("a year the page does not offer stops", True)
    time.sleep = nap

    def boom(rec):
        raise OSError

    def one(v, pub=(), dm=(), dec=None, web=boom):
        a, n, _ = compare([v], list(pub), list(dm), dec or {}, web)
        return len(a), len(n)
    v = vote()
    k, p = (v["rec"], v["date"]), positions(v)
    other = positions(vote(nays=(6,)))
    t("DataMade lacks it, the website agrees: added", one(v, web=site(v)) == (1, 0))
    t("DataMade differs, the website agrees with the report: added", one(v, dm=[(*k, other)], web=site(v)) == (1, 0))
    t("the website differs on one ward: a decision", one(v, web=site(v, flip=9)) == (0, 1))
    t("the website has no roll that day: a decision", one(v, web=site(v, date="2027-01-21")) == (0, 1))
    t("the website cannot be read: a decision", one(v) == (0, 1))
    t("two alders print under one name: a decision", one(vote(names={1: "Lee", 2: "Lee"}), web=site(v)) == (0, 1))
    t("DataMade agrees: nothing to do", one(v, dm=[(*k, p)]) == (0, 0))
    t("already published from the Clerk: nothing to do", one(v, pub=[(*k, p)]) == (0, 0))
    t("published from the Clerk with another roll: a decision, even if the website agrees",
      one(v, pub=[(*k, other)], web=site(v)) == (0, 1))
    t("the rows do not add up: a decision, even if the website agrees", one(vote(ok=False), web=site(v)) == (0, 1))
    key = (core(v["rec"]), v["date"])
    t("a ruling of report adds it; leave does not", one(v, dec={key: "report"}) == (1, 0) and one(v, dec={key: "leave"}) == (0, 0))
    t("no nays: not a divided vote", one(vote(nays=())) == (0, 0))
    t("record numbers match through prefixes and zeros", core("SO2026-0029416") == core("O2026-29416") != core("O2025-29416"))
    page = ("Record No.: O2027-0000001\nTitle: A title\nVote: Passed\nYeas: 48   Nays: 2   Absent: 0\n" +
            "".join("%d Name%s   %s   %d Name%s   %s\n" % (i, "x", "N" if i in (6, 17) else "Y", i + 25, "y", "Y") for i in range(1, 26)))
    r = parse_pages(["Regular meeting", page], "m", "2027-01-20", "u")
    t("a page parses to 50 wards that match its tally", len(r) == 1 and r[0]["ok"] and r[0]["rec"] == "O2027-0000001" and r[0]["title"] == "A title")
    r = parse_pages(["", page.replace("Nays: 2", "Nays: 3")], "m", "2027-01-20", "u")
    t("a tally that the rows do not match is caught", not r[0]["ok"])
    print("SELF-TEST: " + ("PASS" if ok else "FAIL"))
    return 0 if ok else 1


if __name__ == "__main__":
    import sys
    sys.exit(self_test())
