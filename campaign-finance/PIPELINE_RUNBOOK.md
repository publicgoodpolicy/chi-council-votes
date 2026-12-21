# Pipeline runbook — operator procedures for both ingestion families

How to refresh, verify, and publish this repo's data. Written for "future me."

**Two ingestion families, one document.** **Dollars** come from SBE bulk exports;
**votes** come from DataMade's Councilmatic Datasette. They share the derived layers,
the editorial Sheet, and the validation gate, so they share a runbook.

**Ordering authority of record: `campaign-finance/MECHANISM_REFERENCE.md` §1** (PS-25/PS-44).
This document holds the **operational sequence with its flags**; the reference holds the
*requirements* behind the order — which dependencies make it load-bearing and what breaks
when it is violated. Citation is **one-way**: this runbook cites the reference; the reference
never cites this runbook (PS-47). If the two ever disagree, **the reference wins**, and the
disagreement is a defect fixed in the same commit as whatever caused it (discipline 33).

---

## The ordinary update: `refresh/refresh.py` (PS-164)

1. Nothing, usually: when the last pull is six days old or more, the run downloads the five State
   Board of Elections files itself (AUTO-8, below). Files put by hand in
   `~/chi-council-refresh/state-files` are used instead, and a run by hand also looks in Downloads.
2. `python3 campaign-finance/refresh/refresh.py`. It builds in a scratch copy under
   `~/chi-council-refresh`, runs both chains in the order below, traces every added row to the
   state's files, runs the thirteen checks, prints a summary and stages the result.
3. `python3 campaign-finance/refresh/refresh.py publish`. It shows the summary again, takes one
   yes, commits, pushes and waits until the site serves the new data.

**On a schedule.** `refresh.py schedule` turns on the same thing every Monday at 2:30 in the
morning, with catch-ups at 9:00 and 17:00 if the Mac missed it; a week runs once (`schedule off`
turns it off). It publishes by itself only when the summary flags nothing, and otherwise holds the
update for `publish`. The result is a Mac notification and `~/chi-council-refresh/latest.txt`.

**The pages.** The five Squarespace code blocks hold the snippets in `campaign-finance/live/`,
which load each page's code from GitHub Pages. `tools/build_live.js` makes them from the paste
files. A code change goes live with the push; nothing is pasted.

If a run stops, the repository is as it was; the reason is on the last lines and the logs are in
the run's folder. A Clerk roll call that needs a decision is settled by one line in
`refresh/clerk-decisions.tsv`, and the command is run again. The sections below are the same steps
by hand, for a change the command does not cover.

## The one orchestrator

**`campaign-finance/build_all.sh` is the repo's only shell orchestrator and the sole
end-to-end builder of the votes pipeline.** There is **no CI** — no workflow files exist. It
runs on a human's machine, by hand, because the vote source blocks datacenter IPs (below).

```
bash campaign-finance/build_all.sh
```

It pulls, syncs the roster, fetches votes, syncs the All Votes tab, **optionally** ingests
staged finance receipts, rebuilds the derived layers, and ends in a hard validation gate. It
does **not** commit — it prints the commands and stops, on purpose.

> **Historical note, so old lane records do not mislead.** A nightly GitHub Action — its
> workflow file named sync-council-data.yml, deliberately un-backticked here because **no such
> file exists** — once ran this. It was **retired**: datacenter
> IPs are blocked by the vote source, and its commits collided with manual pushes.
> `build_all.sh` replaced it. Any instruction to "run the workflow" is obsolete.

### What is *not* in `build_all.sh`, by design

`convert_bulk_receipts`, `repair_clusters`, `ingest_ie`, `enrich_committee_names`,
`apply_cash_on_hand` and `apply_unitemized` are omitted — they need the SBE bulk files of a sealed pull and run
quarterly. The script conforms
to the reference's chain block with exactly those omissions.

---

## Refreshing votes

Votes change only when the Council actually votes, so a manual run after meeting days is
enough. `build_all.sh` covers the whole path; run it and stop at the gate.

**The source** is DataMade's Chicago City Council OCD database, published nightly as a GitHub
release asset at https://github.com/datamade/chicago-council-scrapers/releases/download/nightly/chicago_council.db.zip.
The nightly tag is rolling: its asset is replaced each night, so the asset's Last-Modified (or the
API's asset updated_at) is the freshness signal, never the release's published_at, which is years
old. The Datasette DataMade hosted at puddle.datamade.us was shut down on 2026-09-15 and no longer
resolves; there is no IP restriction on the release asset, so the old bot-wall note no longer
applies to votes.

Each votes refresh seals a vintage first: download the asset into a dated directory
(~/votes-YYYY-MM-DD/), record its sha256, bytes and Last-Modified in that directory's
VOTES-VINTAGE.md with Ishan's attestation line, unzip beside it, and serve it locally:

    datasette serve ~/votes-YYYY-MM-DD/chicago_council.db --host 127.0.0.1 --port 8001 --setting sql_time_limit_ms 5000

Then run `build_all.sh` and stop the server afterwards. `ingest_votes.py`'s DEFAULT_BASE is that
local URL. The divided-votes query costs about 0.5 s warm and can exceed Datasette's 1 s default
on a cold cache; the raised limit is why. If the fetch fails at SELECT 1, the server is not running.

**Positions are single-source (PS-99).** Every published vote position comes from the vote
ingest. **Hand-entry is retired** — no position enters the artifact by hand, and content that
existed only by hand-entry was removed rather than legitimized. A vote absent from the ingest
source is **absent from the tool** until the source carries it.

- Featured votes are defined by the **All Votes tab**: check `featured`, give it a `code`.
  `votemeta` is rebuilt from that set every run, so un-checking removes a vote.
- The `tag` column on any row attaches to that rollcall vote, featured or not.
- **`reverse_coded` is retired.** Positions are written exactly as the position map yields
  them; the semantic-inversion path is gone, and the column leaves the All Votes tab on the
  next sync.
- **Enforcement:** `validate_votes` (VOTES-1..8) fails the build if any per-alder vote code
  resolves to no `votemeta` entry. There is **no hand-entered exemption**, because under
  PS-99 no hand-entered class exists.

**Where positions actually live, because the obvious guess is wrong:** the embed reads
`rollcall.votes[].positions`, joined through `votemeta.vote_id`. **`alders[].votes` is read by
no surface.** Do not reason about what readers see from that map.

**Caucuses** are not in the feed — edit `caucuses.json` by hand from public rosters. The sync
never touches it.

**Roster changes** (appointment / election): re-run `probe_memberships.py` to refresh the
crosswalk and surface succession edge cases.

**Backfill** to earlier terms: run the sync per historical session (`--term 2019`, etc.).

---

## Refreshing dollars

### Preconditions — check these before starting

1. **A fresh, same-pull set of four SBE bulk files**: Receipts, Expenditures, `D2Totals`,
   `FiledDocs`. Pull them after the quarterly deadlines — the 16th–20th of Jan / Apr / Jul /
   Oct. **Never mix files across pulls in one rebuild** (see the archival rule at the end).
2. **`raw/` is expected to be present and empty between refreshes.** It is gitignored and holds
   only the staged pull. `build_all.sh` skips the finance ingest when it is empty — that is the
   safe default, not a failure. The directories themselves stay in place: `check_docs` rule 3
   resolves every documented path, so removing `raw/receipts-council/` reddens the gate.
3. Staged council CSVs go in **`raw/receipts-council/`**, not `raw/receipts/` — the latter
   holds the bulk `.txt` that `ingest_ie` needs, and globbing both breaks `ingest`'s column
   check.

### The pull downloads itself (AUTO-8, PS-164 as amended 2026-12-21)

The State Board agreed on 2026-12-21 to a weekly download, overnight if possible.
`download_state_files` in `refresh.py` does it from Ishan's Mac, never from a data center:

- There is **no static bulk-file URL**. For each file it GETs the page, posts back its hidden
  fields with the file chosen in `ddlDataFiles`, follows the `hypDownloadFile` link the reply
  holds, and keeps the name the Board gives (`receipts_<18 digits>.txt`).
- It downloads only when the last sealed pull is six days old, at most once a day
  (`~/chi-council-refresh/last-state-download.txt`), with a pause between files.
- A failure (a page change, a refusal) does not stop the update: it goes on with the last pull,
  the notification says the files did not download, and the next day tries again. If it keeps
  failing, download the five by hand into `state-files` as before.
- The inbox copies are deleted once sealed into `~/bulk-<date>`, which keeps the originals.

### Traps, and the check that catches each

The order in the chain below is load-bearing. These are the ways it has actually broken:

| trap | what happens | what catches it |
|---|---|---|
| `sync_overrides` runs **before** `ingest` | ingest's donor-union clears the Sheet-only fields and nothing restores them | **P3**, fail-loud at sync time |
| a chain runs **without** `sync_overrides` | same loss; dollar-invisible, so no reconcile or diff can see it | **P3** |
| `ingest_ie` run by hand **after** `build_all.sh` | shards were built before it, so they miss IE and dues data | **`validate_council_data --shards`** (stamp + totals). Remedy: pass `ingest_ie --shards`, or re-run `build_all.sh` |
| `transform_slice1` skipped before `ingest_ie` | its internal rollup runs with donors lacking `parent_id` | order only — run the chain as written |
| `repair_clusters` skipped after a re-ingest | cluster blocks point at absent members | the validator's cluster family |
| a Donor Merges row is added | the mechanism is **deprecated (PS-97)** and destructive | the sync **stops** on any row |
| a legacy vote code reappears | vocabularies fork silently, as they did before | **VOTES-5** |
| shards published stale | readers get an older dataset than the monolith | **`--shards`**, wired into the gate |
| a refresh or Sheet sync changes a name (a candidate files or leaves the ballot, a key vote changes) | the pasted pages' baked summaries (PS-163) lack the change until rebuilt and re-pasted; they carry no figure, so nothing shown is wrong, only missing | **`campaign-finance/tools/build_seo.js --check`** reports a WARN (SEO-16a). Remedy: run `campaign-finance/tools/build_seo.js` in the refresh commit; the rebuilt files go live at the next paste lane, and a refresh alone needs no paste |
| outside spending filed under a name the matcher cannot read (a nickname, a misspelling, part of a hyphenated surname) | before IEA-1 the row was counted and dropped, unseen: $459,192 of school-board spending at the 2026-10-20 pull | the elections run of **`ingest_ie`** writes `elections/ie-unmatched-report.json` and **stops before writing** while any in-scope row has no ruled alias or disposition (IEA-2); **`[IE/UNMATCHED]`** in the gate reads the committed report against the current lists |

**A re-ingest does NOT strip the IE layer.** `ingest.py` never touches
`independent_expenditures`, and its contribution replacement is per-committee, so IE rows are
never in the removed set. Earlier records said otherwise; they were wrong.

---

## Reconciliation vs SBE D-2 sworn totals (`reconcile.py`)

`reconcile.py` is a **read-only** confidence instrument: it compares the itemized
contributions we hold against each candidate committee's own sworn quarterly D-2
totals, per reporting period. Run it **after every data refresh, before push** —
a clean run is the evidence that our itemization matches what committees filed.

```
python3 campaign-finance/ingestion/reconcile.py \
  --data campaign-finance/election-data.json \
  --d2totals raw/sbe-summary/'D2Totals - <date>.txt' \
  --fileddocs raw/sbe-summary/'FiledDocs - <date>.txt' \
  --out campaign-finance/elections/reconciliation-report.json \
  --pulled YYYY-MM-DD --threshold 500 \
  --known-gaps campaign-finance/elections/known-gaps.json \
  --receipt-floors campaign-finance/elections/reference/receipt-floors.tsv
```

**`--receipt-floors`** (PS-157) is the converter's floor file. A listed committee's report
periods that begin before its floor are left out of the compare — the converter wrote no
receipt dated before the floor — and are listed in that committee's `before_floor` block with
their sworn totals and the receipts we hold inside them. The file is stamped in `run.inputs`.

**The two raw inputs** are SBE bulk exports (`D2Totals`, `FiledDocs`) downloaded
from the Illinois State Board of Elections. Pull them after the quarterly filing
deadlines — the **16th–20th of Jan / Apr / Jul / Oct** — once committees' D-2s
for the closed quarter have posted. They live in the gitignored `raw/sbe-summary/`.
**SBE bulk exports are Windows-1252 (cp1252) encoded.** The correct read depends
on what fields you consume: **name-bearing reads must use `cp1252`** — latin-1
mis-decodes the `0x80-0x9F` range (e.g. `0x92`, the smart apostrophe in
`O'Connor`, becomes a control char and corrupts the donor name). **latin-1 is
acceptable only for ASCII-content fields**: `reconcile.py` reads `D2Totals` /
`FiledDocs` as latin-1 because the fields it consumes (ids, dates, DocNames,
amounts) are ASCII, so the distinction never bites there. cp1252 has five
unmapped bytes (`0x81, 0x8D, 0x8F, 0x90, 0x9D`) that crash a strict decode;
`convert_bulk_receipts.py` pre-scans for them and fails loudly rather than
silently corrupt (see the council-migration section).

**`--pulled` is required** (`YYYY-MM-DD`): the date you pulled the bulk files. It
is embedded in the report as the "data current as of" stamp the methodology page
publishes — never omit or fudge it.

**How it works**: FiledDocs gives each committee's D-2 period reports (DocName ∈
Quarterly / Semiannual / Pre-election / Annual / Final), resolved to a final set in
two passes: (1) **exact-tuple amendment dedupe** — same `(RptPdBegDate,
RptPdEndDate)`, keep the latest `RcvdDateTime`; (2) **overlap-supersede** — a
later-received filing whose period window overlaps an earlier-received one
supersedes it. Pass 2 exists because SBE provides no amendment-linkage column, and
a later-received overlapping filing has been observed to carry the corrected
Schedule A substance while the superseded original retains none (e.g. a full-quarter
report replaced by a narrower re-file). Overlap-superseded filings are disclosed
per committee in the report (`overlap_superseded`, with the superseding filing and
the sworn amount removed). D2Totals supplies the sworn itemized total
(`IndivContribI + XferInI + LoanRcvI + OtherRctI`) per filing, joined by
`FiledDocID`. Our side sums contributions typed Individual Contribution / Transfer
In / Loan Received / Other Receipt dated inside each period; in-kind is compared
separately, `Aggregate` is totalled separately.

**Committee states** (published on the methodology page — names are load-bearing):
- `RECONCILED` — every closed period reconciles to within $1 (in-kind included).
- `RESIDUAL` — some period differs by ≥ $1; the report lists per-period residuals
  and flags the committee `OVER-THRESHOLD` if its total |residual| exceeds
  `--threshold` (default **$500**).
- `PENDING-A1` — a flag (co-occurs with either state above): the committee has
  contributions dated after its last filed period end, awaiting the next D-2.
- `TOO-NEW` — no D-2 period reports on file yet.
- Separately, a **coverage-miss** flag marks any period where the committee swore
  money (D-2 > 0) but we hold nothing — a possible coverage gap worth chasing even
  when the dollar residual is under threshold.

**Exit codes** (support future CI gating; not gated on today): `0` clean; `1` a
committee exceeds threshold **or** a coverage-miss was flagged **or** a known-gaps
annotation is stale; `2` structural failure (missing input file, malformed
`--pulled`, or a `FiledDocID` that joins to no filing).

**Known-gaps ledger (`elections/known-gaps.json`, public by design).** Some
residuals are SBE-side: a committee's sworn D-2 cover total exceeds its own filed
Schedule A itemization, so no ingest or source change can close them. Pass
`--known-gaps` and reconcile matches each flag against the ledger on
`(committee, period, residual-to-the-cent)`; a match becomes the `DISCLOSED` state,
excluded from the exit-code triggers and listed distinctly. **Lifecycle:**
*discovery* — the monthly reconcile run flags a period (a previously-RECONCILED
committee can start flagging); *investigation* — the falsification ladder: is the
row in raw? → ingest lane; filed after our pull? → re-pull; sworn with no Schedule A
rows in any SBE source? → SBE-side; *annotation* — an **editorial act requiring the
SBE-side verdict plus evidence**, never a way to silence an undiagnosed flag. Match
is exact to the cent, so any drift re-fires the flag; a ledger entry that matches no
current flag is **stale** and fails loudly (exit 1) — annotations may never silently
absorb drift. There is no auto-annotate path by design.

**v2 (not yet built)**: the **IE-committee lane** — receipts typed
`IE Committee Receipt` and `IE Committee Dues Transfer`, which map differently and
carry decades-long D-2 histories — and the **council lane** are deliberately out of
v1 scope. v1 covers elections candidate committees only.

---

## Transfers from a candidate's other committee (the closed list)

`campaign-finance/ingestion/build_rollups.py` stamps `is_own_committee` on the rows of the
pairs listed in `campaign-finance/ingestion/own-committee-transfers.json`, in both artifacts,
at every build; nothing is run by hand. The list is ruled text (PS-142): adding or removing a
pair is a new ruling, not an edit. `campaign-finance/ingestion/validate_council_data.py`
aborts the build with an `[OWN/COMMITTEE]` error in four cases, and each has one remedy:

- **a listed giver shares a donor cluster** — take the giver out of the Sheet's Donor Clusters
  tab and re-run; a listed giver stands alone.
- **a listed pair matches no row, or names a recipient the elections artifact does not carry**
  — the giver's donor id or the committee changed (or was mistyped), so the list is stale. Stop and bring it for a ruling; do not edit the list to make the build pass.
- **a row of a listed pair lacks the stamp, or a stamp sits outside the list** — the artifact
  was not rebuilt after the list or the code changed. Re-run the builder named above.
- **a row carries both `is_own_committee` and `is_self`** — the list names a donor that the
  self-funding match also claims. Stop and bring it for a ruling.

Mechanism: `campaign-finance/MECHANISM_REFERENCE.md` §5 (C5.15).

---

## Other receipts (left out of every total)

`campaign-finance/ingestion/build_rollups.py` leaves a committee's other receipts out of every
rollup, in both artifacts, at every build, and writes what it left out as
`other_receipts_excluded`; `campaign-finance/ingestion/build_sb_finance.py` leaves them out of
the school-board finance file through the same test. Nothing is run by hand, and no step is
added to either chain. A row is an other receipt when its filed type is `Other Receipt` and it
is not on the own-committee list above (PS-147).

- **`other_receipts_excluded: field absent`, or a `schema_version` error, from
  `campaign-finance/ingestion/validate_council_data.py`** — the artifact was not rebuilt by the
  current builder. Re-run the builder on that artifact, then everything downstream of it.
- **`other_receipts_excluded.amount` or `.count` differs from the independent recount, or an
  `[IE/SPLIT]` entry is off its recount** — the builder's test and the validator's have come
  apart. Stop and report it; do not edit either to make the build pass.
- **The filed type is assigned at conversion.** `campaign-finance/ingestion/convert_bulk_receipts.py`
  types each row from the bulk export's `D2Part` column. A change to that mapping changes what
  this rule leaves out, and is a ruling before it is a code change.

Mechanism: `campaign-finance/MECHANISM_REFERENCE.md` §5 (C5.16).

---

## Cash on hand (`campaign-finance/ingestion/apply_cash_on_hand.py`)

The council tool's cash-on-hand tile reads each ward committee's `cash_on_hand`, which this
step writes from the committee's latest D-2 in the sealed pull. Run it **after the council
rebuild and before `campaign-finance/ingestion/build_shards.py`**, with the same pull's
`D2Totals` and `FiledDocs` that `campaign-finance/ingestion/reconcile.py` reads:

```
python3 campaign-finance/ingestion/apply_cash_on_hand.py campaign-finance/council-data.json \
  --fileddocs raw/sbe-summary/'FiledDocs - <date>.txt' \
  --d2totals raw/sbe-summary/'D2Totals - <date>.txt' --dry-run
```

Read the dry run — every ward committee should resolve, and a clean quarter shows a single
as-of date — then run it without `--dry-run`, then
`campaign-finance/ingestion/build_shards.py` and the validator. It refuses and writes
nothing when a final report has no D2Totals row. `campaign-finance/ingestion/ingest.py`
preserves what it writes, so a rebuild between refreshes keeps the figures. The rule is
`campaign-finance/MECHANISM_REFERENCE.md` §2 (C2.12).

---

## Small gifts (`campaign-finance/ingestion/apply_unitemized.py`)

Each candidate committee's unitemized individual contributions (rulings 74a, 76b and 82a): the
D-2 cover's `IndivContribNI` on every final report, written as the committee fields
`unitemized_periods` and `unitemized_total`. It is never a contribution row or a donor (PS-96).
Run it on **both** artifacts with the same pull's `D2Totals` and `FiledDocs`: on
`campaign-finance/council-data.json` after `apply_cash_on_hand.py` and before
`campaign-finance/ingestion/build_shards.py`, and on `campaign-finance/election-data.json` after
`build_rollups.py` and before `campaign-finance/ingestion/build_sb_finance.py`:

```
python3 campaign-finance/ingestion/apply_unitemized.py campaign-finance/election-data.json \
  --fileddocs <pull>/FiledDocs.txt --d2totals <pull>/D2Totals.txt --dry-run
```

Read the dry run, then run it without `--dry-run`. A final report with no D2Totals row counts $0
and is printed as filed-but-empty, as the reconciliation reports it. Which report is final is
`reconcile.build_filing_registry`. The pages assign each report's figure to the election window
and cycle its period ends in (82a).

---

## The homepage data file (after both chains)

`campaign-finance/homepage-data.json` is the homepage's own data file (PS-158). It is built from `campaign-finance/election-data.json`, `campaign-finance/council-data.json` and `campaign-finance/school-board-data.json` after both canonical chains, and then recounted. From the repository root:

```
python3 -B campaign-finance/ingestion/build_homepage_data.py \
    --elections campaign-finance/election-data.json \
    --council campaign-finance/council-data.json \
    --school-board campaign-finance/school-board-data.json \
    --out campaign-finance/homepage-data.json
python3 -B campaign-finance/ingestion/validate_homepage_data.py \
    --elections campaign-finance/election-data.json \
    --council campaign-finance/council-data.json \
    --school-board campaign-finance/school-board-data.json \
    --data campaign-finance/homepage-data.json
```

Run it in every commit that moves `campaign-finance/election-data.json`, `campaign-finance/council-data.json` or `campaign-finance/school-board-data.json`; the validator refuses a stale stamp.

## Council contribution source: SBE bulk migration (`convert_bulk_receipts.py`)

Council contributions are sourced from the **SBE bulk Receipts export**, not the
old per-committee CSVs (which are unrecoverable). `convert_bulk_receipts.py`
converts the bulk into per-committee CSVs that `ingest.py` consumes unchanged.

**Ruled scope** (what a committee's contribution set is): rows attached (by
`FiledDocID`) to its **final D-2 filings** — the five period DocNames, exact-tuple
amendment dedupe then overlap-supersede (`reconcile.build_filing_registry`) —
**plus** rows on **A-1 filings dated after the committee's last final-period end**
(the pending tail). There are **no** row-level `(date, amount, name)` keys; that
naive method over-counts amendments by ~$1.43M.

**The staged files go in `raw/receipts-council/`** (the converter writes to a scratch
directory first — see the staging rule below), NOT `raw/receipts/` — the latter holds
the bulk `.txt` that `ingest_ie` still needs, and globbing both would fail
`ingest`'s `REQUIRED_COLUMNS`. `ingest` then runs with `--raw-dir raw/receipts-council/`.

**Encoding**: the converter reads the bulk as `cp1252` (name-bearing) after a
byte pre-scan for the five cp1252-unmapped values — a future pull carrying one
fails loudly instead of corrupting a name. See the reconcile encoding note above.

### The canonical council rebuild chain (order is load-bearing)

**Ordering authority of record: `campaign-finance/MECHANISM_REFERENCE.md` §1** (PS-25/PS-44).
This section is the operational sequence — run these commands in this order. The
*requirements* behind the order — which dependencies make it load-bearing and what breaks
when it is violated — live in the reference, which governs. If this section and the
reference ever disagree, the reference wins and the disagreement is a defect, fixed in
the same commit as whatever change caused it (discipline 33).

```
convert_bulk_receipts.py  --bulk <receipts.txt> --fileddocs <FiledDocs.txt> \
                          --council-list council-2027-committees.tsv --out-dir <scratch dir>
                          # then stage into raw/receipts-council/ per the staging rule below
ingest.py                 --raw-dir raw/receipts-council --ward-map ward-map.json --data-file council-data.json
repair_clusters.py        council-data.json      # absent-member churn from re-ingest
transform_slice1.py       council-data.json      # parent_id on ALL donors — MUST precede ingest_ie
transform_slice2.py       council-data.json
ingest_ie.py              --council … --expenditures <seal>/expenditures_*.txt --receipts <seal>/receipts_*.txt
                          # re-applies the IE layer: it clears only its own prior IE rows and reassigns
                          # independent_expenditures; a direct re-ingest does NOT strip it (see above)
                          # (the elections run of this same script also reads
                          # campaign-finance/elections/reference/ie-target-confirmations.tsv; the council run does not: PS-154)
                          # (the elections run also reads the ruled alias list ie-target-aliases.tsv, tried before
                          # every other rung, and ie-unmatched-dispositions.tsv; it writes elections/ie-unmatched-report.json
                          # and stops before writing anything while an in-scope unmatched row has no ruled answer: IEA-1 to IEA-3.
                          # Add an alias or a disposition only by ruling, then re-run; commit the report the run writes)
enrich_committee_names.py --council … --committees campaign-finance/elections/reference/ie-committee-names.tsv
                          # the curated map of record (ENRICH-1); NEVER the SBE Committees bulk — that substitution is SBE-RERUN-1's live defect
a7_precheck.py            --sheet-id <sheet id> --creds-file <creds> --ids-file campaign-finance/sheets-sync/a7_ids_harris-1.txt --ids-sha256 <fixture sha256 at HEAD> --out <log>
                          # A7 gate (open ledger 69, DATA-UPDATE-1): readonly scope; sync_overrides runs only on PASS / exit 0
sync_overrides.py         --data-file council-data.json …   # clusters re-apply from the Sheet
build_rollups.py          council-data.json      # rollups LAST — after overrides
build_shards.py           council-data.json campaign-finance/shards
validate_council_data.py  council-data.json      # hard-fail guard, 0/0
```

Notes: `transform_slice1` must precede `ingest_ie` (its internal `build_rollups`
reads `parent_id` on every donor); `repair_clusters` must precede `slice1` (a
re-ingest can orphan a cluster's parent donor). `ward-map.json` must map **every**
council committee's SBE id → ward (council-mode `ingest` matches by ward), or an
unmapped committee hits an interactive prompt. `build_rollups` / `build_shards`
run last because cluster membership feeds parent attribution and the shards are
the embed's deploy surface.

**The selection, and the staging rule (HARRIS-1, 2026-09).** `--council-list` is COUNCIL
MODE: it reads the tracked, ruled selection `council-2027-committees.tsv` and prints the
selection's sha256 and row count, so every rebuild names the set it ran against. The older
`--committee-map council-data.json` derivation is retired for council rebuilds — it derives
the set from the very artifact being rebuilt, states no identity, and was measured to
reproduce a struck committee. The two flags are mutually exclusive in the converter. The
selection carries incumbents **and** challengers, while the tool-1 artifact keys one
committee per ward and council-mode `ingest` maps each staged file's `CommitteeID` through
`ward-map.json` — an id absent from the map reaches an **interactive prompt**, and there is
no fail-closed mode. So: write the converter's output to a scratch directory, and stage into
`raw/receipts-council/` **only the files whose `CommitteeID` is a key of `ward-map.json`**;
assert that subset before running `ingest`, and record the excluded ids in the lane record.
The converter emits byte-identical files for a committee whichever derivation selected it,
so the filter changes which committees are staged, never what is staged for them. The IE
step reads the sealed vintage's bulk files in place (`--expenditures`, `--receipts`), so a
rebuild is one vintage end to end; `raw/receipts/` is not the source of record for that step.

### Pull-set archival rule

A council rebuild is pinned to **one dated pull-set of four SBE bulk files**
(Receipts + Expenditures + `D2Totals` + `FiledDocs`), all from the same pull.
Archive them together, dated, in gitignored `raw/` — they are the migration's
source-of-record and the only way to reproduce a given build's vintage. Never
mix files across pulls in one rebuild.

**`raw/` is expected present and empty between refreshes** — it holds only the staged pull, and
`build_all.sh` skips the finance ingest when it is empty. Archive the pull-set somewhere
durable *outside* `raw/` once a rebuild lands, because the next refresh's staging will not
preserve it. Since VINTAGE-SEAL (2026-08-20) a sealed, read-only, same-pull four-file set —
Receipts, Expenditures, `D2Totals`, `FiledDocs`, plus the Committees export — exists locally;
the current handover's state table names the vintage of record with its manifest sha. An
earlier statement here that the local archives were split across two pull dates predates
that seal and is retired.

### Where sealed vintages live: `CHI_VINTAGE_ROOT`

`reconciliation-report.json` is **CDN-served** — the elections methodology page links a reader
straight to it — so it records the two sealed inputs by a **vintage-relative** path
(`bulk-2026-08-20/d2totals_<id>.txt`), never an absolute one. PATHS-1 (open ledger 54) made that
change because the absolute form published an operator's home directory to every reader of the
artifact.

`validate_reconcile.py` resolves those paths under **`CHI_VINTAGE_ROOT`**, defaulting to the
operator's home directory (`~`). Set it only if the seals live somewhere else:

```
CHI_VINTAGE_ROOT=/mnt/vintages python3 campaign-finance/ingestion/validate_reconcile.py \
    campaign-finance/elections/reconciliation-report.json
```

**Identity is checked before the name is used.** Each stamped entry also carries
`vintage_manifest_sha256`, and before any file in the vintage directory is read,
`<root>/<vintage>/MANIFEST.md` is hashed and must equal it. A directory with the right name but
different bytes is reported **ABSENT-BY-IDENTITY** and the check fails closed — it is never read
and never trusted. There is deliberately **no second root and no search**: one place is tried, and
it must prove it is the right place first. A resolver that tries one location and then another can
bind silently to the wrong file.

Entries without a vintage stamp — `election-data.json`, `known-gaps.json` — are repo-relative and
resolve against the repo root exactly as before, unaffected by this variable.
