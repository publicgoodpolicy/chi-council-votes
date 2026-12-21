#!/usr/bin/env python3
"""
refresh.py — takes the newest sources to a checked, published update (AUTO-1 to AUTO-8, PS-164).

  python3 campaign-finance/refresh/refresh.py            build an update and stage it for review
  python3 campaign-finance/refresh/refresh.py publish    show the summary, take one yes, commit and push
  python3 campaign-finance/refresh/refresh.py auto       build; publish by itself if nothing is flagged,
                                                         else hold it and say so (what the schedule runs)
  python3 campaign-finance/refresh/refresh.py schedule   turn the weekly run on (or: schedule off)
  python3 campaign-finance/refresh/refresh.py fetch      download the state's five files now (AUTO-8);
                                                         the weekly run does this by itself

Everything is built in a scratch copy. The repository changes only at the end, and only if every
step and every check passed. `auto` pushes an update only when the summary flags nothing
(AUTO-5a): a very large gift, a published vote that changed or is gone, a new candidate, or rows
that left wait for a person. The pages load their code and data from GitHub, so a push is the
whole of publishing. Your downloads are copied, never changed. In the editorial Sheet it rewrites
one tab, All Votes, as every votes update does, after saving a copy of it.

It stops, leaving the repository as it was, when: a state file is missing, partial or smaller
than last time; a Clerk roll call needs a decision; outside spending names a race not seen
before; an added row is not in the state's own file; a step or a check fails; or a file it does
not expect has changed.
"""
from __future__ import annotations
import warnings
warnings.filterwarnings("ignore")                      # the Google packages' notices about this Mac's Python
import collections, datetime as dt, glob, hashlib, json, os, re, shutil, signal, sqlite3, subprocess, sys, threading, time, traceback
import urllib.parse, urllib.request, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
HOME = os.path.expanduser("~")
ROOT = os.environ.get("REFRESH_ROOT", os.path.join(HOME, "chi-council-refresh"))
DOWNLOADS = os.environ.get("REFRESH_DOWNLOADS", os.path.join(HOME, "Downloads"))
INBOX = os.path.join(ROOT, "state-files")              # the five state files; macOS keeps scheduled programs out of Downloads
SEALS = os.environ.get("REFRESH_SEALS", HOME)          # holds bulk-YYYY-MM-DD and votes-YYYY-MM-DD
CREDS = os.environ.get("REFRESH_CREDS", os.path.join(REPO, "campaign-finance/sheets-sync/creds.json"))
TEST = os.environ.get("REFRESH_TEST")                  # a folder of saved sources: no downloads are made
SHEET = "1tUJNv7S611xM-VO7LcZlOStbJ8O7LQ5deYjsHeVAwQ8"
DATAMADE = "https://github.com/datamade/chicago-council-scrapers/releases/download/nightly/chicago_council.db.zip"
KINDS = ("committees", "d2totals", "expenditures", "fileddocs", "receipts")
SCOPES = ["https://www.googleapis.com/auth/spreadsheets.readonly"]
RUNOFF = dt.date(2027, 4, 6)                           # weekly through here, then monthly (AUTO-4)
PAGES = {"homepage/homepage-embed.seo.html": "/chi-civic-tools",
         "elections/embed/elections-embed.city-council.seo.html": "/city-council",
         "elections/embed/elections-embed.seo.html": "/school-board-elections",
         "elections/reference/council-embed.seo.html": "/alder-voting-history",
         "school-board/school-board-embed.seo.html": "/school-board-voting-history"}
DATA = {"council-data.json", "election-data.json", "election-data.school-board.json", "election-data.city-council.json",
        "school-board-finance.json", "homepage-data.json", "featured_vote_map.json", "elections/reconciliation-report.json",
        "elections/ie-unmatched-report.json", "refresh/clerk-votes-added.json", "shards/council-votes.json",
        "shards/council-index.json", "shards/council-contributions.json", "shards/council-by_parent_cycles.json"} | \
       {"live/%s.snippet.html" % v[1:] for v in PAGES.values()}   # a snippet's summary may gain a name; its code may not change here
SITE = "https://publicgoodpolicy.github.io/chi-council-votes/"
STAMPS = {"generated_at", "seed_generated_at", "last_updated", "sha256", "vintage_manifest_sha256", "_inputs", "inputs"}


class Stop(Exception):
    pass


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 22), b""):
            h.update(b)
    return h.hexdigest()


def git(*a, cwd=REPO, ok=True):
    r = subprocess.run(["git", *a], cwd=cwd, capture_output=True, text=True)
    if ok and r.returncode:
        raise Stop("git %s failed: %s" % (a[0], r.stderr.strip()[-300:]))
    return r.stdout.rstrip("\n")


def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)


def dump(o, p):
    with open(p, "w", encoding="utf-8") as f:
        json.dump(o, f, ensure_ascii=False, indent=1)


def money(x):
    return "${:,.0f}".format(x)


# ---------------------------------------------------------------- the state's five files

def export_time(name):
    """The state's export number is .NET ticks in Central time."""
    return dt.datetime(1, 1, 1) + dt.timedelta(microseconds=int(re.search(r"_(\d{18})\.txt$", name)[1]) // 10)


def newest(folder):
    out = {}
    for p in glob.glob(os.path.join(folder, "*.txt")):
        m = re.fullmatch(r"(%s)_(\d{18})\.txt" % "|".join(KINDS), os.path.basename(p))
        if m and (m[1] not in out or os.path.basename(p) > os.path.basename(out[m[1]])):
            out[m[1]] = p
    return out


def sealed():
    """The latest complete sealed pull: (folder, {kind: path})."""
    for d in sorted(glob.glob(os.path.join(SEALS, "bulk-20??-??-??")), reverse=True):
        f = newest(d)
        if len(f) == 5 and os.path.exists(os.path.join(d, "MANIFEST.md")):
            return d, f
    return None, {}


def shape(p):
    """(header line, rows that open with a numeric id, ends with a newline)."""
    n = 0
    with open(p, "rb") as f:
        head = f.readline()
        last = head
        for last in f:
            n += last[:1].isdigit() and last.split(b"\t", 1)[0].isdigit()
    return head.strip().decode("latin-1"), n, last.endswith(b"\n")


def state_files(say):
    prev_dir, prev = sealed()
    down = newest(INBOX)
    for k, p in newest(DOWNLOADS).items():              # empty in a scheduled run, which macOS keeps out of Downloads
        if k not in down or os.path.basename(p) > os.path.basename(down[k]):
            down[k] = p
    fresh = {k: p for k, p in down.items() if k not in prev or os.path.basename(p) > os.path.basename(prev[k])}
    if not fresh:
        if not prev:
            raise Stop("no state files: put the five State Board of Elections files in %s" % INBOX)
        say("  no newer state files; using the pull sealed in %s" % os.path.basename(prev_dir))
        return prev_dir, prev, False
    lack = [k for k in KINDS if k not in fresh]
    if lack:
        raise Stop("some newer state files are here but not all five; still needed in %s: %s" % (INBOX, ", ".join(lack)))
    times = [export_time(os.path.basename(p)) for p in fresh.values()]
    if max(times) - min(times) > dt.timedelta(days=2):
        raise Stop("the five state files were exported more than two days apart; download all five again")
    day = export_time(os.path.basename(fresh["receipts"])).date().isoformat()
    out = os.path.join(SEALS, "bulk-" + day)
    if os.path.exists(out):
        raise Stop("%s already exists and is not this pull; tell Claude" % out)
    info = {}
    for k in KINDS:
        head, n, whole = shape(fresh[k])
        if not whole:
            raise Stop("%s looks cut off; download it again" % os.path.basename(fresh[k]))
        if prev:
            h0, n0, _ = shape(prev[k])
            if head != h0:
                raise Stop("the state changed the columns of its %s file" % k)
            if n < n0:
                raise Stop("the new %s file has fewer rows (%d) than the last one (%d); it may be partial" % (k, n, n0))
        info[k] = (n, n - (n0 if prev else 0))
    tmp = out + ".part"
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    lines = ["# SBE bulk vintage — %s" % day, "", "Illinois State Board of Elections bulk export, copied unchanged by refresh.py from",
             "%s." % ("its weekly download (AUTO-8)" if all(os.path.dirname(os.path.abspath(fresh[k])) == os.path.abspath(INBOX) for k in KINDS) else "the files Ishan downloaded"),
             "Accepted when the update built on it is published (AUTO-2a).", "",
             "| file | sha256 | bytes | data rows | new rows |", "|---|---|---|---|---|"]
    for k in KINDS:
        name = os.path.basename(fresh[k])
        shutil.copyfile(fresh[k], os.path.join(tmp, name))
        a, b = sha(fresh[k]), sha(os.path.join(tmp, name))
        if a != b:
            raise Stop("%s did not copy correctly" % name)
        lines.append("| `%s` | `%s` | %s | %s | %s |" % (name, a, format(os.path.getsize(fresh[k]), ","), format(info[k][0], ","), format(info[k][1], ",")))
        os.chmod(os.path.join(tmp, name), 0o444)
        say("  %-12s %12s rows, %s new" % (k, format(info[k][0], ","), format(info[k][1], ",")))
    with open(os.path.join(tmp, "MANIFEST.md"), "w") as f:
        f.write("\n".join(lines) + "\n")
    os.rename(tmp, out)
    for k in KINDS:                                      # sealed and checked: the inbox copy is no longer needed
        if os.path.dirname(os.path.abspath(fresh[k])) == os.path.abspath(INBOX):
            os.remove(fresh[k])
    return out, newest(out), True


# ---------------------------------------------------------------- the state's download page

SBE_PAGE = "https://www.elections.il.gov/CampaignDisclosure/DownloadCDDataFiles.aspx"
SBE_UA = "Mozilla/5.0 (Institute for the Public Good, weekly FinTrack update)"
SBE_NAMES = {"committees": "Committees.txt", "d2totals": "D2Totals.txt", "expenditures": "Expenditures.txt",
             "fileddocs": "FiledDocs.txt", "receipts": "Receipts.txt"}


class Missed(Exception):
    """The state's files could not be downloaded; the update goes on with the last pull."""


def form_fields(page):
    """The page's hidden fields, as its own form would post them."""
    import html as H
    out = {}
    for tag in re.findall(r"<input\b[^>]*>", page):
        if re.search(r'type="hidden"', tag):
            n, v = re.search(r'name="([^"]*)"', tag), re.search(r'value="([^"]*)"', tag)
            if n:
                out[H.unescape(n[1])] = H.unescape(v[1]) if v else ""
    return out


def link_of(page):
    import html as H
    m = re.search(r'<a\b[^>]*id="ContentPlaceHolder1_hypDownloadFile"[^>]*>', page)
    h = m and re.search(r'href="([^"]+)"', m[0])
    if not h:
        raise Missed("the state's page gave no download link; its layout may have changed")
    return urllib.parse.urljoin(SBE_PAGE, H.unescape(h[1]))


def curl(args, jar, what):
    r = subprocess.run(["curl", "-fsSL", "--retry", "2", "--retry-delay", "20", "-A", SBE_UA, "-b", jar, "-c", jar] + args, capture_output=True)
    if r.returncode:
        raise Missed("%s failed (%s)" % (what, r.stderr.decode("utf-8", "replace").strip()[-140:]))
    return r.stdout


def download_state_files(say, fetch=curl, now=False):
    """AUTO-8. The five files, from the page a person uses: load it, choose a file, follow its
    link. The State Board agreed to a weekly download, overnight if possible (2026-12-21), so
    this runs only when the last pull is six days old or more, and tries at most once a day."""
    d, prev = sealed()
    if not now and d and (dt.date.today() - dt.date.fromisoformat(os.path.basename(d)[5:])).days < 6:
        return False
    if len([k for k in newest(INBOX) if k not in prev or os.path.basename(newest(INBOX)[k]) > os.path.basename(prev[k])]) == 5:
        return False
    mark = os.path.join(ROOT, "last-state-download.txt")
    today = dt.date.today().isoformat()
    if os.path.exists(mark) and open(mark).read().strip() == today:
        raise Missed("already tried once today")
    os.makedirs(ROOT, exist_ok=True)
    with open(mark, "w") as f:
        f.write(today + "\n")
    os.makedirs(INBOX, exist_ok=True)
    tmp = os.path.join(INBOX, ".incoming")
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    jar = os.path.join(tmp, "cookies")
    got = {}
    for k in KINDS:
        page = fetch([SBE_PAGE], jar, "loading the state's page").decode("utf-8", "replace")
        f = form_fields(page)
        f.update({"ctl00$ContentPlaceHolder1$ddlDataFiles": SBE_NAMES[k], "__EVENTTARGET": "ctl00$ContentPlaceHolder1$ddlDataFiles"})
        body = urllib.parse.urlencode(f)
        page = fetch(["--data", body, SBE_PAGE], jar, "choosing " + SBE_NAMES[k]).decode("utf-8", "replace")
        part, hdr = os.path.join(tmp, k + ".part"), os.path.join(tmp, k + ".headers")
        fetch(["-D", hdr, "-o", part, link_of(page)], jar, "downloading " + SBE_NAMES[k])
        name = re.search(r'filename="?(%s_\d{18}\.txt)' % k, open(hdr, errors="replace").read(), re.I)
        if not name:
            raise Missed("the state sent %s under a name this program does not know" % SBE_NAMES[k])
        got[k] = os.path.join(tmp, name[1])
        os.rename(part, got[k])
        say("  downloaded %s (%s MB)" % (name[1], format(os.path.getsize(got[k]) // 1000000, ",")))
        time.sleep(10)
    for k, p in got.items():
        os.rename(p, os.path.join(INBOX, os.path.basename(p)))
    shutil.rmtree(tmp, ignore_errors=True)
    return True


# ---------------------------------------------------------------- council votes

def votes_db(work, say):
    """The newest DataMade release, kept as its zip; unpacked into the work folder."""
    if TEST:
        return os.path.join(TEST, "chicago_council.db"), "test"
    out = os.path.join(SEALS, "votes-" + dt.date.today().isoformat())
    z = os.path.join(out, "chicago_council.db.zip")
    if not os.path.exists(z):
        os.makedirs(out, exist_ok=True)
        say("  downloading DataMade's votes (about 1 GB)")
        if subprocess.run(["curl", "-fL", "--retry", "3", "--progress-bar", "-o", z + ".part", DATAMADE]).returncode:
            raise Stop("the DataMade download failed; run this again")
        if not zipfile.is_zipfile(z + ".part"):
            raise Stop("the DataMade download is not a complete zip; run this again")
        os.rename(z + ".part", z)
        with open(os.path.join(out, "VOTES-VINTAGE.md"), "w") as f:
            f.write("# Council votes vintage, %s\n\nDataMade nightly release.\n\n- chicago_council.db.zip  sha256 %s\n" % (dt.date.today(), sha(z)))
    with zipfile.ZipFile(z) as a:
        a.extract("chicago_council.db", work)
    db = os.path.join(work, "chicago_council.db")
    c = sqlite3.connect("file:%s?mode=ro" % urllib.parse.quote(db), uri=True)
    if c.execute("pragma quick_check").fetchone()[0] != "ok":
        raise Stop("DataMade's database is damaged; run this again tomorrow")
    c.close()
    return db, os.path.basename(out)


def serve(db):
    """Answers ingest_votes' queries from the database, on this machine only."""
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

    class H(BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)["sql"][0]
            c = sqlite3.connect("file:%s?mode=ro" % urllib.parse.quote(db), uri=True)
            c.row_factory = sqlite3.Row
            try:
                b, code = json.dumps([dict(r) for r in c.execute(q).fetchall()]).encode(), 200
            except Exception as e:
                b, code = str(e).encode(), 400
            c.close()
            self.send_response(code)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(b)
    s = ThreadingHTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, "http://127.0.0.1:%d/chicago_council" % s.server_port


def clerk(tree, w, say):
    """AUTO-3b. Reads the Clerk's reports against the votes just loaded from DataMade; writes
    refresh/clerk-votes-added.json in the scratch copy."""
    sys.path.insert(0, os.path.join(tree, "campaign-finance"))
    import clerk_reports as CR
    import ingest_clerk_votes as ICV
    cf = os.path.join(tree, "campaign-finance")
    folder = os.path.join(TEST or ROOT, "clerk-reports")
    if not TEST:
        y = dt.date.today().year
        years = [y, y - 1] if os.path.exists(os.path.join(folder, "index.json")) else range(y, 2022, -1)
        CR.fetch_new(folder, years, log=say)
    ix = load(os.path.join(folder, "index.json"))
    parsed = []
    for name, m in sorted(ix.items()):
        if m.get("superseded") or m["date"] < CR.TERM_START:
            continue
        cache = os.path.join(ROOT, "clerk-parsed", name + ".v1.json")
        if os.path.exists(cache):
            vs = load(cache)
        else:
            vs = CR.parse_pages(CR.pages_of(os.path.join(folder, name)), name, m["date"], m["url"])
            os.makedirs(os.path.dirname(cache), exist_ok=True)
            dump(vs, cache)
        for v in vs:
            v["wards"] = {int(k): tuple(x) for k, x in v["wards"].items()}
        parsed += vs
    data = load(os.path.join(cf, "council-data.json"))
    added_path = os.path.join(cf, "refresh", "clerk-votes-added.json")
    old_rows = load(added_path)
    rows = ICV.merge_added(ICV.read_tabs(ICV.open_sheet(SHEET, CREDS))[ICV.CLERK_TAB], ICV.read_added(added_path))
    pub = collections.defaultdict(dict)
    for r in rows:
        o = ICV.CODE_OPTION[r["vote"].upper()]
        if o:
            pub[(r["record_no"], r["meeting_date"])][r["ward"]] = ICV.RECORD[o]
    dm = [(v["bill"], v["date"], v["positions"]) for v in data["rollcall"]["votes"] if v.get("source") != "clerk"]

    def website(rec):
        if TEST:
            return load(os.path.join(TEST, "website", rec + ".json"))
        time.sleep(1)
        return json.loads(CR.get(CR.RECORD + urllib.parse.quote(rec)))
    add, need, n = CR.compare(parsed, [(b, d, p) for (b, d), p in pub.items()], dm,
                              CR.read_decisions(os.path.join(cf, "refresh", "clerk-decisions.tsv")), website)
    say("  %d divided roll calls in %d reports: %s" % (len(parsed), len(ix), ", ".join("%d %s" % (c, k) for k, c in n.most_common())))
    if need:
        for v, why in need:
            say("  NEEDS A DECISION: %s %s, %d-%d, %s\n     %s\n     %s" % (v["date"], v["rec"], v["tally"]["Y"], v["tally"]["N"], v["title"][:90], why, v["url"]))
        raise Stop("%d Clerk roll call(s) need your decision (listed above)" % len(need))
    for v in add:
        say("  ADDED from the Clerk: %s %s, %d-%d, %s" % (v["date"], v["rec"], v["tally"]["Y"], v["tally"]["N"], v["title"][:90]))
    dump(old_rows + [r for v in add for r in CR.rows_for(v)], added_path)
    return [{"date": v["date"], "rec": v["rec"], "title": v["title"], "y": v["tally"]["Y"], "n": v["tally"]["N"]} for v in add]


def material(tree, head, changed):
    """The changed files whose content differs once build stamps are set aside."""
    def m(o):
        if isinstance(o, dict):
            return {k: m(v) for k, v in o.items() if k not in STAMPS and k != "pulled"}
        if isinstance(o, list):
            return [m(x) for x in o]
        return re.sub(r"\d{4}-\d\d-\d\d", "", o) if isinstance(o, str) and re.match(r".*(Ingested from SBE on|synced) \d{4}", o) else o
    out = []
    for p in changed:
        b = subprocess.run(["git", "show", head + ":" + p], cwd=tree, capture_output=True).stdout
        a = open(os.path.join(tree, p), "rb").read()
        if not p.endswith(".json") or m(json.loads(a)) != m(json.loads(b)):
            out.append(p)
    return out


def notify(text):
    """A Mac notification, and the same line in ~/chi-council-refresh/latest.txt."""
    with open(os.path.join(ROOT, "latest.txt"), "w") as f:
        f.write("%s  %s\n" % (dt.datetime.now().strftime("%Y-%m-%d %H:%M"), text))
    if sys.platform == "darwin" and not TEST:
        subprocess.run(["osascript", "-e", "on run a", "-e", 'display notification (item 1 of a) with title "VoteTrack & FinTrack"', "-e", "end run", text[:230]])


def backup_all_votes(path):
    import gspread
    from google.oauth2.service_account import Credentials
    v = gspread.authorize(Credentials.from_service_account_file(CREDS, scopes=SCOPES)).open_by_key(SHEET).worksheet("All Votes").get_all_values()
    if len(v) < 193:
        raise Stop("the All Votes tab has only %d rows; not touching it" % len(v))
    dump(v, path)


# ---------------------------------------------------------------- the build

def steps(tree, w, bulk, pulled, base, clerk_step):
    C, EL, I, S = "campaign-finance/council-data.json", "campaign-finance/election-data.json", "campaign-finance/ingestion/", "campaign-finance/sheets-sync/"
    R = "campaign-finance/elections/reference/"
    X = ["--sheet-id", SHEET, "--creds-file", CREDS]
    py = sys.executable
    b = bulk
    stage = os.path.join(w, "stage-council")
    p = lambda f, *a: [py, f, *a]
    return [
        ("alder roster", p(S + "sync_bios.py", *X, "--data-file", C)),
        ("council votes", p("campaign-finance/ingest_votes.py", "--data", C, "--map", "campaign-finance/featured_vote_map.json", "--term", "2023", "--base", base)),
        ("Clerk's record", clerk_step),
        ("Clerk votes", p("campaign-finance/ingest_clerk_votes.py", "--data", C, *X)),
        ("All Votes tab", p("campaign-finance/sync_allvotes.py", "--data", C, "--map", "campaign-finance/featured_vote_map.json", "--base", base, *X)),
        ("council receipts", p(I + "convert_bulk_receipts.py", "--bulk", b["receipts"], "--fileddocs", b["fileddocs"], "--council-list", I + "council-2027-committees.tsv", "--out-dir", os.path.join(w, "conv-council"))),
        ("council staging", lambda: stage_council(os.path.join(w, "conv-council"), stage, os.path.join(tree, I + "ward-map.json"))),
        ("council ingest", p(I + "ingest.py", "--raw-dir", stage, "--ward-map", I + "ward-map.json", "--data-file", C)),
        ("council repair", p(I + "repair_clusters.py", C)),
        ("council slice 1", p(I + "transform_slice1.py", C)),
        ("council slice 2", p(I + "transform_slice2.py", C)),
        ("council outside spending", p(I + "ingest_ie.py", "--council", C, "--expenditures", b["expenditures"], "--receipts", b["receipts"], "--out", C)),
        ("council names", p(I + "enrich_committee_names.py", "--council", C, "--committees", R + "ie-committee-names.tsv", "--out", C)),
        ("cluster precheck", p(S + "a7_precheck.py", *X, "--ids-file", S + "a7_ids_harris-1.txt", "--ids-sha256", "ba234fa255312e852e662608dca5addf330f19df99fe5ccb93aef01b5b12c1c6", "--out", os.path.join(w, "a7.log"))),
        ("council overrides", p(S + "sync_overrides.py", *X, "--data-file", C)),
        ("council rollups", p(I + "build_rollups.py", C)),
        ("council cash", p(I + "apply_cash_on_hand.py", C, "--fileddocs", b["fileddocs"], "--d2totals", b["d2totals"])),
        ("council small gifts", p(I + "apply_unitemized.py", C, "--fileddocs", b["fileddocs"], "--d2totals", b["d2totals"])),
        ("council shards", p(I + "build_shards.py", C, "campaign-finance/shards")),
        ("council validation", p(I + "validate_council_data.py", C, "--shards", "campaign-finance/shards")),
        ("election seed", p("campaign-finance/elections/build_election_seed.py")),
        ("election receipts", p(I + "convert_bulk_receipts.py", "--format", "export26", "--bulk", b["receipts"], "--fileddocs", b["fileddocs"], "--committees", b["committees"], "--committee-ids", R + "elections-committee-ids.txt", "--receipt-floors", R + "receipt-floors.tsv", "--out-dir", os.path.join(w, "conv-elections"))),
        ("election ingest", p(I + "ingest.py", "--data-file", EL, "--raw-dir", os.path.join(w, "conv-elections"))),
        ("election slice 1", p(I + "transform_slice1.py", EL)),
        ("election slice 2", p(I + "transform_slice2.py", EL)),
        ("election outside spending", p(I + "ingest_ie.py", "--council", EL, "--expenditures", b["expenditures"], "--receipts", b["receipts"], "--out", EL)),
        ("election names", p(I + "enrich_committee_names.py", "--council", EL, "--committees", R + "ie-committee-names.tsv", "--out", EL)),
        ("election overrides", p(S + "sync_overrides.py", *X, "--data-file", EL)),
        ("election rollups", p(I + "build_rollups.py", EL)),
        ("election small gifts", p(I + "apply_unitemized.py", EL, "--fileddocs", b["fileddocs"], "--d2totals", b["d2totals"])),
        ("school board finance", p(I + "build_sb_finance.py", "--school-board", "campaign-finance/school-board-data.json", "--elections", EL, "--out", "campaign-finance/school-board-finance.json")),
        ("office files", ["node", "campaign-finance/elections/embed/tools/build_office_data.js"]),
        ("election validation", p(I + "validate_council_data.py", EL)),
        ("school board validation", p(I + "validate_sb_finance.py", "campaign-finance/school-board-finance.json", "--elections", EL, "--school-board", "campaign-finance/school-board-data.json")),
        ("state totals", p(I + "reconcile.py", "--data", EL, "--d2totals", b["d2totals"], "--fileddocs", b["fileddocs"], "--pulled", pulled, "--known-gaps", "campaign-finance/elections/known-gaps.json", "--receipt-floors", R + "receipt-floors.tsv", "--out", "campaign-finance/elections/reconciliation-report.json")),
        ("state totals check", p(I + "validate_reconcile.py", "campaign-finance/elections/reconciliation-report.json")),
        ("homepage data", p(I + "build_homepage_data.py", "--elections", EL, "--council", C, "--school-board", "campaign-finance/school-board-data.json", "--out", "campaign-finance/homepage-data.json")),
        ("homepage validation", p(I + "validate_homepage_data.py", "--elections", EL, "--council", C, "--school-board", "campaign-finance/school-board-data.json", "--data", "campaign-finance/homepage-data.json")),
        ("page summaries", ["node", "campaign-finance/tools/build_seo.js"]),
        ("live pages", ["node", "campaign-finance/tools/build_live.js"]),
    ]


def stage_council(src, dst, ward_map):
    """The runbook's staging rule (HARRIS-1): only committees that are keys of ward-map.json."""
    ward = load(ward_map)
    os.makedirs(dst)
    for f in sorted(os.listdir(src)):
        if f.endswith(" council.csv") and f.split(" ")[0] in ward:
            shutil.copyfile(os.path.join(src, f), os.path.join(dst, f))


def checks(tree):
    B, T = "campaign-finance/elections/embed", "campaign-finance/tools/"
    py = sys.executable
    return [("preview", B, ["node", "tools/build_preview.js", "--bundle"]), ("elections pages", B, ["node", "tools/gate_bundle.js"]),
            ("elections figures", B, ["node", "tools/prerender_b2.js"]), ("council races", B, ["node", "tools/check_muni_guard.js"]),
            ("school board votes", ".", ["node", "campaign-finance/school-board/sb_render_fixture.js"]),
            ("council votes", ".", ["node", T + "council_render_fixture.js"])] + \
           [(n, ".", [py, T + "check_%s.py" % f]) for n, f in (("documents", "docs"), ("references", "ref_pins"), ("Sheet safety", "sheet_scopes"), ("text encoding", "encoding"), ("names", "names"))] + \
           [("homepage", ".", ["node", "campaign-finance/homepage/tools/check_homepage.js", "campaign-finance/homepage-data.json"]),
            ("page files", ".", ["node", T + "build_seo.js", "--check"]), ("live pages", ".", ["node", T + "build_live.js", "--check"])]


def run_cmd(name, cmd, cwd, env, w, n):
    stem = os.path.join(w, "%02d-%s" % (n, re.sub(r"\W+", "-", name)))
    with open(stem + ".out", "w") as o, open(stem + ".err", "w") as e:
        r = subprocess.run(cmd, cwd=cwd, env=env, stdin=subprocess.DEVNULL, stdout=o, stderr=e).returncode
    if r:
        tail = (open(stem + ".out").read()[-900:] + open(stem + ".err").read()[-1500:]).strip()
        return tail or "exit %d" % r
    return None


# ---------------------------------------------------------------- what changed

def sheet_edits(old, new):
    """(what an editor changed in the Sheet since the last update, what is unfinished in it)."""
    out, hold = [], []
    def meta(d):
        m = d["c"].get("votemeta") or []
        return {v["code"]: v for v in (m if isinstance(m, list) else m.values())}
    a, b = meta(old), meta(new)
    for k in b:
        name = b[k].get("full") or k
        if k not in a:
            out.append("New key vote: %s" % name)
        else:
            ch = [w for f, w in (("full", "name"), ("tag", "topic"), ("desc", "description"), ("vote_id", "vote it points to")) if a[k].get(f) != b[k].get(f)]
            if ch:
                out.append("Key vote edited: %s (%s)" % (name, ", ".join(ch)))
        lack = [w for f, w in (("tag", "topic"), ("desc", "description")) if not str(b[k].get(f) or "").strip()]
        if lack and a.get(k) != b[k]:
            hold.append("The key vote \"%s\" has no %s in the Sheet's All Votes tab" % (name, " or ".join(lack)))
    for k in a:
        if k not in b:
            out.append("No longer a key vote: %s" % (a[k].get("full") or k))
    ov = {v["id"]: v.get("tag") for v in old["c"]["rollcall"]["votes"]}
    n = sum(1 for v in new["c"]["rollcall"]["votes"] if v["id"] in ov and ov[v["id"]] != v.get("tag"))
    if n:
        out.append("%d council vote(s) got a new or different topic" % n)
    def tags(d, k):
        x = d[k].get("donors") or []
        return {v["id"]: (v.get("name"), v.get("industry"), v.get("industries"), v.get("tags"), v.get("flags")) for v in (x if isinstance(x, list) else x.values())}
    moved = {i for k in ("e", "c") for o, w in [(tags(old, k), tags(new, k))] for i in w if i in o and o[i] != w[i]}
    if moved:
        out.append("%d donor(s) got a new name, industry or tag" % len(moved))
    return out, hold


def summary(old, new, tr_e, tr_c, ctx):
    """Plain text, newest-money first. The first part is what a person should look at."""
    cand = {c["id"]: c for c in (new["e"]["candidates"] if isinstance(new["e"]["candidates"], list) else new["e"]["candidates"].values())}
    comm = {c["id"]: c for c in (new["e"]["committees"] if isinstance(new["e"]["committees"], list) else new["e"]["committees"].values())}
    races = {r["id"]: r for r in (new["e"]["races"] if isinstance(new["e"]["races"], list) else new["e"]["races"].values())}
    donors = new["e"]["donors"]
    donors = {d["id"]: d for d in donors} if isinstance(donors, list) else donors
    dn = lambda i: (donors.get(i) or {}).get("name", i)

    def cn(cid):
        c = comm.get(cid, {})
        k = cand.get(c.get("candidate_id"), {})
        return k.get("name") or c.get("committee_name") or cid
    look, L = [], []
    rows = [r for r in tr_e["contributions"] if r["contribution_type"] != "IE Committee Receipt"]
    by = collections.defaultdict(float)
    for r in rows:
        by[cn(r["committee_id"])] += r["amount"]
    for r in sorted(rows, key=lambda r: -r["amount"]):
        if r["amount"] >= 500000:
            look.append("A very large gift: %s from %s to %s on %s" % (money(r["amount"]), dn(r["donor_id"]), cn(r["committee_id"]), r["date"]))
    for t, name in ((tr_e, "elections"), (tr_c, "council")):
        g = sum(k[2] * n for k, n in t["contributions_gone"]) / 100
        g2 = sum(k[3] * n for k, n in t["spending_gone"]) / 100
        if g >= 25000 or g2 > 0:
            look.append("Rows left the %s data, usually because a report was amended: %s in gifts, %s in outside spending" % (name, money(g), money(g2)))
    ov = {v["id"]: v for v in old["c"]["rollcall"]["votes"]}
    nv = {v["id"]: v for v in new["c"]["rollcall"]["votes"]}
    for i in ov:
        if i not in nv:
            look.append("A published vote is gone: %s %s" % (ov[i]["date"], ov[i]["bill"]))
        elif ov[i]["positions"] != nv[i]["positions"]:
            d = sorted((int(x) for x in set(ov[i]["positions"]) | set(nv[i]["positions"]) if ov[i]["positions"].get(x) != nv[i]["positions"].get(x)))
            look.append("A published vote changed: %s %s, ward(s) %s" % (nv[i]["date"], nv[i]["bill"], ", ".join(map(str, d))))
    ocand = {c["id"] for c in (old["e"]["candidates"] if isinstance(old["e"]["candidates"], list) else old["e"]["candidates"].values())}
    for i in sorted(set(cand) - ocand):
        look.append("A new candidate appears: %s, %s" % (cand[i]["name"], races.get(cand[i]["race_id"], {}).get("label", cand[i]["race_id"])))
    L.append("STATE ELECTION MONEY, pulled %s; large gifts reported through %s" % (ctx["pulled"], ctx["through"]))
    L.append("  %d new gifts, %s" % (len(rows), money(sum(r["amount"] for r in rows))))
    for k, v in sorted(by.items(), key=lambda x: -x[1])[:15]:
        L.append("    %-34s %12s" % (k[:34], money(v)))
    if len(by) > 15:
        L.append("    and %d more" % (len(by) - 15))
    L.append("  Outside spending: %d new rows, %s" % (len(tr_e["spending"]), money(sum(r["amount"] for r in tr_e["spending"]))))
    sp = collections.defaultdict(float)
    for r in tr_e["spending"]:
        sp[("for " if r["stance"] == "support" else "against ") + cand.get(r["target_candidate_id"], {}).get("name", r["filed_candidate_name"]), cn(r["spender_committee_id"])] += r["amount"]
    for (a, b), v in sorted(sp.items(), key=lambda x: -x[1])[:10]:
        L.append("    %-34s %12s  by %s" % (a[:34], money(v), b[:44]))
    fresh = sorted((nv[i] for i in set(nv) - set(ov)), key=lambda v: v["date"], reverse=True)
    L.append("COUNCIL VOTES: %d divided votes, %d new" % (len(nv), len(fresh)))
    for v in fresh[:25]:
        t = v["tally"]
        L.append("    %s  %-16s %2d-%-2d  %s%s" % (v["date"], v["bill"], t.get("yes", 0), t.get("no", 0), (v["title"] or "")[:60], "  [Clerk]" if v.get("source") == "clerk" else ""))
    if len(fresh) > 25:
        L.append("    and %d more" % (len(fresh) - 25))
    edits, hold = sheet_edits(old, new)
    look += hold
    if edits:
        L.append("EDITS FROM THE SHEET")
        L += ["    " + x for x in edits]
    if ctx["pastes"]:
        L.append("SEARCH SUMMARIES: the text search engines read is behind on %s. The tools themselves are up to date;\n  paste the snippet in campaign-finance/live again whenever convenient." % ", ".join(ctx["pastes"]))
    head = ["LOOK AT THESE FIRST"] + ["  * " + x for x in look] if look else ["Nothing unusual was found."]
    return "\n".join(head + [""] + L), len(rows), len(fresh), len(look)


# ---------------------------------------------------------------- commands

def preflight(say):
    if git("symbolic-ref", "--short", "HEAD") != "main":
        raise Stop("the repository is not on its main branch")
    if [x for x in git("status", "--porcelain").splitlines() if x != "?? .claude/"]:
        raise Stop("the repository has unsaved changes; finish or undo them first")
    if not TEST:
        git("fetch", "-q", "origin")
        if git("rev-parse", "HEAD") != git("rev-parse", "origin/main"):
            raise Stop("this Mac and GitHub are not on the same version; push or pull first")
    if not os.path.exists(CREDS):
        raise Stop("the Google Sheet key is missing")
    free = shutil.disk_usage(HOME).free / 1e9
    if free < 20:
        raise Stop("only %d GB free; this needs 20 GB" % free)
    lack = [m for m in ("gspread", "google.oauth2.service_account", "pdfplumber") if subprocess.run([sys.executable, "-c", "import " + m], capture_output=True).returncode]
    if lack:
        raise Stop("Python needs a package. Run:  %s -m pip install gspread google-auth pdfplumber" % sys.executable)
    q = ["node", "-p", 'require("/tmp/domtest/node_modules/jsdom/package.json").version']
    if subprocess.run(q, capture_output=True, text=True).stdout.strip() != "30.1.1":
        os.makedirs("/tmp/domtest", exist_ok=True)
        subprocess.run(["npm", "install", "--silent", "jsdom@30.1.1"], cwd="/tmp/domtest", capture_output=True)
        if subprocess.run(q, capture_output=True, text=True).stdout.strip() != "30.1.1":
            raise Stop("the page-testing package did not install")


def waiting():
    """The staged update that awaits a yes, if the repository still holds exactly it."""
    p = os.path.join(ROOT, "ready.json")
    if not os.path.exists(p):
        return None
    r = load(p)
    same = git("rev-parse", "HEAD") == r["head"] and git("write-tree") == r["tree"] and not git("diff", "--name-only")
    return r if same else None


def build():
    """0 an update is staged; 3 nothing new; 1 stopped."""
    os.makedirs(INBOX, exist_ok=True)
    if waiting():                                        # an earlier update nobody took: rebuild it on newer sources
        git("reset", "-q", "--hard", "HEAD")
        os.remove(os.path.join(ROOT, "ready.json"))
    w = os.path.join(ROOT, "run-" + dt.datetime.now().strftime("%Y-%m-%d-%H%M%S"))
    for d in glob.glob(os.path.join(ROOT, "run-*")):       # earlier runs keep their logs, not their copies
        for x in ("tree", "chicago_council.db", "conv-council", "conv-elections", "stage-council"):
            p = os.path.join(d, x)
            shutil.rmtree(p, ignore_errors=True) if os.path.isdir(p) else os.path.exists(p) and os.remove(p)
    os.makedirs(w)
    logf = open(os.path.join(w, "log.txt"), "w")

    def say(s=""):
        print(s, flush=True)
        logf.write(s + "\n")
        logf.flush()
    srv = None
    try:
        say("1. Checking that everything is in place")
        preflight(say)
        head = git("rev-parse", "HEAD")
        say("2. State election files")
        if not TEST:
            try:
                download_state_files(say)
            except Missed as e:
                say("  the state's files were not downloaded: %s" % e)
                build.missed = str(e)
        folder, bulk, _ = state_files(say)
        pulled = os.path.basename(folder)[5:]
        say("3. Council votes")
        db, votes = votes_db(w, say)
        tree = os.path.join(w, "tree")
        git("clone", "-q", "--shared", "--no-checkout", REPO, tree)
        git("checkout", "-q", "--detach", head, cwd=tree)
        cf = os.path.join(tree, "campaign-finance")
        if os.path.isdir(os.path.join(cf, "sheets-sync")) and not TEST:
            backup_all_votes(os.path.join(w, "all-votes-backup.json"))
        old = {"e": load(os.path.join(cf, "election-data.json")), "c": load(os.path.join(cf, "council-data.json"))}
        srv, base = serve(db)
        env = dict(os.environ, REPO=tree, PYTHONDONTWRITEBYTECODE="1", PYTHONWARNINGS="ignore", NODE_PATH="/tmp/domtest/node_modules", CHI_VINTAGE_ROOT=SEALS)
        added = []
        plan = steps(tree, w, bulk, pulled, base, lambda: added.extend(clerk(tree, w, say)))
        say("4. Rebuilding the data (%d steps, 15 to 20 minutes)" % len(plan))
        for n, (name, cmd) in enumerate(plan, 1):
            say("  %2d  %s" % (n, name))
            if callable(cmd):
                cmd()
            else:
                bad = run_cmd(name, cmd, tree, env, w, n)
                if bad:
                    say(bad)
                    raise Stop('the step "%s" failed' % name)
        say("5. Tracing every new row to the state's own files")
        import trace_rows as TR
        new = {"e": load(os.path.join(cf, "election-data.json")), "c": load(os.path.join(cf, "council-data.json"))}
        tr = {k: TR.trace(old[k], new[k], bulk["receipts"], bulk["expenditures"]) for k in ("e", "c")}
        miss = tr["e"]["missing"] + tr["c"]["missing"]
        if miss:
            for m in miss[:10]:
                say("  not in the state's file: %s %s" % (m[0], m[1]))
            raise Stop("%d new row(s) are not in the state's own file" % len(miss))
        say("  %d gifts and %d outside-spending rows, all found" % (len(tr["e"]["contributions"]) + len(tr["c"]["contributions"]), len(tr["e"]["spending"]) + len(tr["c"]["spending"])))
        say("6. Running the 14 checks (about 10 minutes)")
        bad = []
        for n, (name, d, cmd) in enumerate(checks(tree), 1):
            f = run_cmd("check-" + name, cmd, os.path.join(tree, d), env, w, 50 + n)
            say("  %2d  %-20s %s" % (n, name, "FAIL" if f else "pass"))
            if f:
                say(f[-700:])
                bad.append(name)
        if bad:
            raise Stop("these checks failed: " + ", ".join(bad))
        changed = [x[3:] for x in git("status", "--porcelain", cwd=tree).splitlines()]
        rel = [c[len("campaign-finance/"):] if c.startswith("campaign-finance/") else c for c in changed]
        pastes = [PAGES[r] for r in rel if r in PAGES]
        odd = [r for r in rel if r not in DATA and r not in PAGES]
        if odd:
            raise Stop("files changed that a data update should not touch: " + ", ".join(odd[:6]))
        rep = load(os.path.join(cf, "elections/reconciliation-report.json"))
        through = find(rep, "data_through") or "?"
        text, gifts, votes_new, flags = summary(old, new, tr["e"], tr["c"], {"pulled": pulled, "through": through, "pastes": pastes})
        msg = ("Data refresh: the %s SBE pull\n\nBuilt, traced and checked by refresh.py (AUTO-1 to AUTO-4) on ~/%s\n(receipts sha256 %s) and ~/%s.\n\n"
               "- %d new gifts and %d new outside-spending rows; large gifts run\n  through %s.\n- %d new divided council votes, %d of them added from the City Clerk's\n  record.\n"
               % (pulled, os.path.basename(folder), sha(bulk["receipts"])[:16], votes, gifts, len(tr["e"]["spending"]), through, votes_new, len(added)))
        git("add", "-u", cwd=tree)
        want = git("write-tree", cwd=tree)
        if not material(tree, head, changed):
            say("\nNOTHING NEW: the site already has all of this.")
            return 3
        patch = os.path.join(w, "update.patch")
        with open(patch, "wb") as f:
            f.write(subprocess.run(["git", "diff", "--cached", "--binary", head], cwd=tree, capture_output=True).stdout)
        if git("rev-parse", "HEAD") != head or [x for x in git("status", "--porcelain").splitlines() if x != "?? .claude/"]:
            raise Stop("the repository changed while this was running")
        git("apply", "--index", patch)
        if git("write-tree") != want:
            raise Stop("the staged update is not the one that was checked")
        dump({"head": head, "tree": want, "message": msg, "summary": text, "flags": flags, "gifts": gifts, "votes": votes_new}, os.path.join(ROOT, "ready.json"))
        with open(os.path.join(w, "summary.txt"), "w") as f:
            f.write(text + "\n")
        say("\n" + "=" * 72 + "\n" + text + "\n" + "=" * 72)
        say("\nREADY. Nothing is published yet. If this looks right, run:\n  python3 campaign-finance/refresh/refresh.py publish")
        return 0
    except Stop as e:
        say("\nSTOPPED: %s\nNothing was published, and the repository is as it was. Details: %s" % (e, w))
        build.why = str(e)
        return 1
    except Exception:
        say(traceback.format_exc()[-1500:] + "\nSTOPPED by an error. Nothing was published. Details: %s" % w)
        build.why = "an unexpected error"
        return 1
    finally:
        if srv:
            srv.shutdown()
        logf.close()


def find(o, key):
    if isinstance(o, dict):
        if key in o:
            return o[key]
        o = list(o.values())
    for x in o if isinstance(o, list) else ():
        r = find(x, key)
        if r:
            return r
    return None


def send(r):
    """Commits the staged update, pushes it, and waits until the site serves it."""
    m = os.path.join(ROOT, "message.txt")
    with open(m, "w") as f:
        f.write(r["message"])
    git("commit", "-q", "--cleanup=verbatim", "-F", m)
    c = git("rev-parse", "HEAD")
    os.remove(os.path.join(ROOT, "ready.json"))
    if git("rev-parse", "HEAD^{tree}") != r["tree"]:
        raise Stop("the commit is not the update that was checked; it was not pushed. Tell Claude")
    q = subprocess.run(["git", "push", "-q", "origin", "HEAD:main"], cwd=REPO, capture_output=True, text=True, env=dict(os.environ, GIT_TERMINAL_PROMPT="0"))
    if q.returncode:
        raise Stop("the update is committed but did not push (%s). Run: git push origin main" % q.stderr.strip()[-160:])
    print("Pushed: " + c, flush=True)
    if TEST:
        return
    want = sha(os.path.join(REPO, "campaign-finance/homepage-data.json"))
    for _ in range(40):
        time.sleep(30)
        g = subprocess.run(["curl", "-fsSL", "--max-time", "60", SITE + "campaign-finance/homepage-data.json?v=%d" % time.time()], capture_output=True)
        if not g.returncode and hashlib.sha256(g.stdout).hexdigest() == want:
            print("The site is serving the new data.")
            return
    raise Stop("the update was pushed, but the site was not serving it after 20 minutes. Tell Claude")


def publish():
    r = waiting()
    if not r:
        print("There is no update waiting, or the repository has changed since it was checked. Run refresh.py again.")
        return 1
    print(r["summary"] + "\n")
    if input("Publish this? Type yes: ").strip().lower() != "yes":
        print("Not published. It stays waiting; the next run replaces it.")
        return 1
    try:
        send(r)
    except Stop as e:
        print("STOPPED: %s" % e)
        return 1
    return 0


def due(today):
    """Weekly through the runoff; after it, the first week of a month and the week after a
    quarterly filing deadline (the 15th of January, April, July and October)."""
    return today <= RUNOFF or today.day <= 7 or (today.month in (1, 4, 7, 10) and 16 <= today.day <= 22)


def auto():
    """What the schedule runs. AUTO-5a: publishes only an update that flags nothing."""
    if not due(dt.date.today()):
        return 0
    os.makedirs(ROOT, exist_ok=True)
    import fcntl
    lock = open(os.path.join(ROOT, "lock"), "w")
    try:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError:
        print("Another run is going.")
        return 1
    week = "%d-W%02d" % dt.date.today().isocalendar()[:2]
    stamp = os.path.join(ROOT, "last-weekly-run.txt")
    if os.path.exists(stamp) and open(stamp).read().strip() == week:
        return 0                                         # this week's update already ran; the later times are catch-ups
    build.missed = None
    c = build()
    r = waiting() if c == 0 else None
    d, _ = sealed()
    age = (dt.date.today() - dt.date.fromisoformat(os.path.basename(d)[5:])).days if d else 999
    old = (" The state's files did not download (%s); money data is %d days old." % (build.missed, age)) if build.missed and age > 8 else ""
    if c in (0, 3) and (c == 3 or r) and not build.missed:   # a missed download tries again the next day
        with open(stamp, "w") as f:
            f.write(week + "\n")
    if c == 3:
        notify("Checked: nothing new to publish." + old)
    elif not r:
        notify("Update STOPPED, site unchanged: " + getattr(build, "why", "see the log"))
        return 1
    elif r["flags"]:
        notify("An update needs your OK: %d thing(s) to look at. Run refresh.py publish.%s" % (r["flags"], old))
    else:
        try:
            send(r)
        except Stop as e:
            notify("Update STOPPED: %s" % e)
            return 1
        notify("Published: %d new gifts, %d new council votes.%s" % (r["gifts"], r["votes"], old))
    return 0


def schedule(off):
    """The weekly run: Mondays at 2:30, overnight as the State Board asked. If the Mac was off or
    asleep then, it runs when the Mac wakes, or at the next of 9:00 or 17:00 on any day that week.
    It keeps the Mac awake while it works."""
    import plistlib
    name = "org.publicgoodpolicy.refresh"
    p = os.path.join(HOME, "Library/LaunchAgents", name + ".plist")
    me = "gui/%d" % os.getuid()
    subprocess.run(["launchctl", "bootout", me + "/" + name], capture_output=True)
    if off:
        os.path.exists(p) and os.remove(p)
        print("The weekly run is off.")
        return 0
    os.makedirs(os.path.dirname(p), exist_ok=True)
    os.makedirs(INBOX, exist_ok=True)
    with open(p, "wb") as f:
        plistlib.dump({"Label": name, "ProgramArguments": ["/usr/bin/caffeinate", "-i", sys.executable, os.path.abspath(__file__), "auto"],
                       "EnvironmentVariables": {"PATH": os.environ["PATH"], "LANG": "en_US.UTF-8"},   # so it finds node and git
                       "StandardOutPath": os.path.join(ROOT, "schedule.log"), "StandardErrorPath": os.path.join(ROOT, "schedule.log"),
                       "StartCalendarInterval": [{"Weekday": 1, "Hour": 2, "Minute": 30}, {"Hour": 9, "Minute": 0}, {"Hour": 17, "Minute": 0}]}, f)
    if subprocess.run(["launchctl", "bootstrap", me, p], capture_output=True).returncode:
        print("The weekly run could not be turned on. Tell Claude.")
        return 1
    print("The weekly run is on: Mondays at 2:30 in the morning, with catch-ups at 9:00 and 17:00 if the Mac missed it. To try it now:\n  launchctl kickstart %s/%s" % (me, name))
    return 0


def fetch_now():
    """Download the five files now, for a first try or after a failure; the next run uses them."""
    try:
        download_state_files(print, now=True)
    except Missed as e:
        print("The state's files did not download: %s" % e)
        return 1
    print("Downloaded into %s. The next run seals and uses them." % INBOX)
    return 0


if __name__ == "__main__":
    sys.path.insert(0, HERE)
    a = sys.argv[1:]
    f = {"": build, "publish": publish, "auto": auto, "schedule": lambda: schedule("off" in a), "fetch": fetch_now}.get(a[0] if a else "")
    n = f() if f else print(__doc__) or 2
    sys.exit(0 if n == 3 else n)
