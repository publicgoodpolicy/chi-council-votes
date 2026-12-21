# Rulings Register

**What this is.** The authority of record for the text of every ruling in force in this
repository (PS-75, widened by PS-87). On commit, ruling text lives here; lane archives and
handover revisions are **provenance, not authority**. A discrepancy between this register and
an archive is a provenance note, not a correctness defect — **the register wins** (PS-75).
`MECHANISM_REFERENCE.md` §8's RULED pointers resolve to entries in this file, in-repo, for
any reader holding only a clone.

**Form.** Each entry is two-tier, matching the reference: the ruling text, transcribed
**verbatim** from its banked source as a quoted block — figures included, because the
quotation is a sha-anchored historical record whose integrity is the register's value — then
a provenance line naming the originating record, its sha256, the extracted line range, and
the ratification date where a record states one. Everything the register itself authors
(titles, provenance lines, this header) carries no state figures; where a number matters it
is cited to its source. Transcription is never harmonization: where a ruling's text reads
inconsistently with later practice, the text stands and the provenance line carries the note.

**Superseded revisions.** An entry carries only the authority revision's text. A supersession
chain is recorded in the provenance line by sha, never transcribed (a superseded revision's
bytes may be replaced on disk by ruling, as PS-86's were).

**Ordering.** Numbered rulings by id, then rulings ratified without an id under stable
descriptive headings.

---

## Numbered rulings

### PS-9 — a′ field scope of record

> **PS-9 — a′ field scope of record.** Ruled in two parts, stated both ways, softened neither:
> 1. Field granularity: exactly `{entity_type, _last_edited_by}`. No other **field** shares the step-8-only-restored position, closed by writer sweep.
> 2. `industries == ['unclassified']` shares the property without sharing the position. It is step-8-only-restored at **value** granularity — lost on any step-8-less run, restored only by the Sheet round-trip, because the union deliberately re-classifies the bare marker. It is **not preserve-eligible** (preserving it wholesale would break legitimate re-classification of a stale unclassified org), and **by ruling it routes to the 1a editorial-state arc, not to a′.**
>
> *Provenance: handover rev E, 2026-07-30. Recorded in the reference at C2.10.*

*Provenance: handover rev E, 2026-07-30 (uncommitted); text as supplied verbatim in the DOCS-M3 brief §4, 2026-08-04 — no on-disk byte source exists for this ruling. Cited by reference C2.10.*

### PS-12 — non-industry members of the label space

> **PS-12 — non-industry members of the label space.** The industry label space contains **at least two non-industry members**: `individual` (a name-format fallback) and `candidate-account` (a money *type*). Rendering either as an industry label on a published surface is **one category error, not two coincidences**. Routes to 1a with a P1-R detector note.
>
> *Provenance: handover rev E, 2026-07-30. Recorded in the reference at C3.4.*

*Provenance: handover rev E, 2026-07-30 (uncommitted); text as supplied verbatim in the DOCS-M3 brief §4, 2026-08-04 — no on-disk byte source exists for this ruling. Whether `self-funding` is a further ruled non-industry member is an open question, recorded at the DOCS-M3 lane, not settled here. Cited by reference C3.4.*

### PS-23 — citation-freshness check (ratified proposal)

> - **Proposals section:** PS-23's freshness check and PS-32's population trip-wire, each with failure modes and, for PS-23, both semantics options (hard-fail vs review-required) unresolved; PS-49's chain-consistency check; PS-33's naming of the invisible-defect detector class, now four members. Prose only — build nothing.

*Provenance: DOCS-M1 G1 authorization (`docs-m1-g1-authorization.md`), sha256 `4df351879a2e7d1172f2bfadb2d9a4497b6958a2efbf6e58dd977c95b4a7ba0b`, line 51; drafted 2026-07-26. The cited record carries PS-23 at mention level (its issued text predates the banked set); the proposal's full statement is in the reference's Proposals section [P2]. Cited by reference P2.*

### PS-25 — ordering-authority inversion

> - **The runbook itself HOLDS the canonical chain** at `PIPELINE_RUNBOOK.md:215-230` ("order is load-bearing") — it does not *cite* build_all.sh, it *states* the order. Under PS-25 the mechanism reference becomes the ordering authority, so the runbook's chain section is the **largest** authority-transfer question (defer to / repoint at §1). This is a **distinct PS-25 decision** outside the build_all.sh-referent list — flagged for ratification, not assumed.

*Provenance: DOCS-M1 G0 report (`g0-report.md`), sha256 `d9420b12db1d737318403f299460b5696aa6bcb0cbe2345abdff4e29502e5e94`, line 96. The ratified pointer target carries PS-25 as an applied statement; the issued ruling text predates the banked set. Cited by reference C1.1.*

### PS-29 — a′ closed (Option B); 8a ruled

> - **a′ is CLOSED (Option B); 8a is RULED.** The `entity_type` / `_last_edited_by` preserve-list is not open work and must not be reopened.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), § ratified-rulings-in-force, line 38; drafted 2026-07-26. The bullet does not name the id; the DOCS-M3 G0 lane report records the identification. Cited by reference C1.10.*

### PS-31 — the a-prime manual-invocation residual, characterized so it is not rediscovered as an alarm

> **PS-31 — the residual, characterized so it is not rediscovered as an alarm.** One step-8-skip path survives: **manual invocation.** DEMO's own proof run omitted step 8 deliberately, and all three re-apply vintages are exactly that. These are scratch characterizations, not shipped damage — operator-deliberate, non-shipping, and every data commit passes the gate protocol. **Operator discipline, not architecture.**

*Provenance: handover rev E, 2026-07-30, sha256 `6d2421b5faa6d6b4be0125229e3b4af1c5795e4aac89f16b9bc1a5076d575b77`, line 121; carried forward as a live ruling in rev E's own rulings triage (line 180, STANDING). No on-disk lane-record source states it; the handover is the artifact of record for conversationally-ratified rulings, as for PS-9 and PS-12. In force by use: the ordering-requirement framing it relocates the countermeasure into is the reference's C1.1, and PS-45 cites the class it defines. Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-32 — population trip-wire (ratified proposal)

> - **Proposals section:** PS-23's freshness check and PS-32's population trip-wire, each with failure modes and, for PS-23, both semantics options (hard-fail vs review-required) unresolved; PS-49's chain-consistency check; PS-33's naming of the invisible-defect detector class, now four members. Prose only — build nothing.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 51; drafted 2026-07-26. Mention-level carriage, as PS-23; the proposal's full statement is in the reference's Proposals section [P3]. Cited by reference P3.*

### PS-33 — the invisible-defect detector class

> The class has four members:
>
> 1. **The fused-per-candidate render detector** (FW-1) — the member missing from your inputs.
> 2. PS-23 — citation-freshness check.
> 3. PS-32 — `entity_type` / `_last_edited_by` population trip-wire.
> 4. PS-49 — chain-consistency check.

**Membership addition (REFRESH-1, 2026-08-07), by the PS-54 pattern — the class gains a fifth
member:** `check_sheet_scopes` (EDIT-SAFE-1/S2), the static no-editorial-writeback check. It
qualifies on the class's own test — it catches a defect the existing gates structurally cannot
see: a pipeline program acquiring a write scope on an editorial tab moves no dollar, changes no
rendered byte, and fails no reconcile, so its loss would be invisible until an editor's work was
already overwritten. Recorded inside this entry rather than as a new id, exactly as PS-54 recorded
the fourth member.

*Provenance: DOCS-M1 G1.0 resolution (`docs-m1-g1-0-resolution.md`), sha256 `f7473cf26ffdfb6d380c73e9388de49913ce4c4c89a2574615a368b3602212c2`, lines 45–50 (the class membership as completed by PS-54); drafted 2026-07-26. PS-33's issued naming of the class predates the banked set. The fifth member is added by the REFRESH-1 G3 authorization (`0b5e43d1…`) §COMMIT 1, ratified by Ishan 2026-08-07, and rides the same commit as the reference's Proposals enumeration per PS-48. Cited by the reference's detector-class row.*

### PS-34 — counts cite their source (mention-level carriage; the full statement is joint with PS-38)

> - **PS-34 / PS-38** where a mechanism claim needs a count, **cite the source rather than restating the number**. The target is two-valued, and the discriminator is what the number describes: **what is true now** (baselines, artifact shas, reconcile counts, surface counts) → the **handover**; **what a lane found then** (census results, probe enumerations) → **the sha'd report that established it**. Historical findings must not be routed to the handover — it never carried them and adding them would defeat the purpose. Genuine identifiers (commit shas, `file:line` + file sha) are not counts and stay verbatim.

*Provenance: DOCS-M1 brief (`docs-m1-brief.md`), sha256 `77d5fec0fd983da6d1d25906d0009e8e966453ae8350619006c230b2424c1ce3`, line 19; DOCS-M1 lane archive, 2026-07-24. **Mention-level carriage**, the PS-23 form: no record states PS-34 in its own words — every source states it jointly with PS-38, and rev E's triage (line 172) does the same. The quoted bullet is the fullest joint statement found; §PS-38 carries the separately-issued half. Recorded as mention-level rather than reconstructed, per PS-72's principle that a pointer must resolve to something that exists. Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-38 — counts cite their source, two-valued: current state to the handover, historical finding to the sha'd report

> - **PS-38** — counts cite their source, two-valued: current state → handover; historical finding → the sha'd report that established it. Genuine identifiers (commit shas, `file:line` + file sha) are not counts.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 36; drafted 2026-07-26. In force: cited by the reference's scope rule and by PS-62's not-counts discriminator, and applied as lane discipline at LEDGER-0 D12. Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-41 — archive sources authorized for the UNVERIFIED close

> - **PS-41** — BULK-B and FW-1 archives authorized as sources; expected to close 3 of the 6 UNVERIFIED items.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 27; drafted 2026-07-26. Terse by issue: the ruling is the authorization of those two archives as citable sources, and the reference's §8 A-fw1 and A-bbg0/A-bbg1 rows are its discharge. **In-force note:** rev E's rulings triage labels PS-41 SPENT (lane-local, discharged). That label is not an exclusion criterion — four ids the same triage called SPENT (PS-29, PS-44, PS-54, PS-60) carry register headings today — so PS-87's test governs and the entry stands; the label is recorded here rather than silently overridden. Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-42 — UNVERIFIED splits two ways: gap versus deferred-by-design

> - **PS-42 — UNVERIFIED splits two ways and the close report must distinguish them.** *Gap* = should be closed, currently isn't. *Deferred-by-design* = correctly open, owned by another lane. The `ie-committee-*` mechanism is **deferred**, not a gap — it has its own queued lane and characterizing it here is scope creep. Without the distinction a future reader treats a deliberate park as an oversight and re-derives it. Note also: the five-surface enumeration is resolved by **PS-38**, not by sourcing — the count routes to the handover, the enumeration by name is not a count.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 28; drafted 2026-07-26. **The rule is the two sub-classes**; the `ie-committee-*` characterisation and the five-surface note are that lane's applications of it, quoted here because the bullet transfers whole. The sub-classes are applied independently of those instances by the reference (C4.3 `ie-committee-*` *deferred-by-design*, C7.5 "behind" *gap*) and are allowlisted as exact tokens by `check_docs.py:57`; PS-72's register text cites them by id. Entered the register at LEDGER-0 under PS-87, having been in force by use with no heading. Cited by PS-58's pointer scheme and PS-72.*

### PS-44 — runbook canonical-chain transfer

> - **PS-44 — the runbook canonical-chain transfer happens in this lane**, on a split principle. Leaving the runbook asserting ordering authority while the reference claims it is the split-authority state PS-25 exists to end. **The reference holds the ordering requirements, their dependencies, and what breaks otherwise — the *why*. The runbook holds the operational sequence with flags and cites the reference as authority.** Different content types on one subject; not duplication if disciplined.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 31; drafted 2026-07-26. Cited by reference C1.1.*

### PS-45 — positional ordering requirement

> - **PS-45** — Q3 is moot, but record the *reason* as a §1 ordering requirement, not trivia: the absence of a cluster lag is **positional**, holding only because `apply_clusters` (`sync_overrides.py:507`) runs after the transforms and before rollups. It is therefore fragile to any future reordering — exactly the class PS-31 says §1 records as a requirement on callers. (Note for the record: `sync_overrides.py:507` and `ingest.py:506` are different files; the adjacent numbers mean nothing.)

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 32; drafted 2026-07-26. Cited by reference C1.7.*

### PS-48 — standing discipline 33 — a mechanism change carries its documentation update in the same commit

> - **PS-48 (standing discipline 33)** — an edit that changes a documented mechanism carries its documentation update **in the same commit**. This promotes BA-1's Rider 1 logic to a standing rule and is the primary drift defense: there is no window in which the two disagree.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 34; drafted 2026-07-26. In force and load-bearing: the reference's own header states the same-commit rule, C6.4 names it as the reason documentation drift is audit-only, and PS-83 extends its principle to line coordinates. The bare-integer form 'discipline 33' is the same rule under the pre-`PS-` naming convention (rev E's naming note). Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-49 — chain-consistency check (ratified proposal)

> - **PS-49 — propose, do not build** — a chain-consistency check: express the canonical chain as a machine-readable block in the reference, diffable against the runbook's copy and against the actual invocation order in `build_all.sh`. **The block itself is content and goes in. The checker is a written proposal only.** Fourth member of the invisible-defect detector class (PS-33).

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 35; drafted 2026-07-26. Cited by reference P4.*

### PS-54 — the detector class's fourth member named

> ## PS-54 — PS-33's fourth member named; input gap closed
>
> The class has four members:
>
> 1. **The fused-per-candidate render detector** (FW-1) — the member missing from your inputs.
> 2. PS-23 — citation-freshness check.
> 3. PS-32 — `entity_type` / `_last_edited_by` population trip-wire.
> 4. PS-49 — chain-consistency check.
>
> Member 1 is sourceable from the FW-1 archive, authorized under PS-41. Pin it there. If FW-1's bytes do not support the characterization, mark it **UNVERIFIED-gap** and report — do not reconcile it against this file, which is planner prose, not a source.
>
> **Provenance note for the record:** this member was named when the class was first defined and never propagated into the brief or the authorization. Planner-side propagation failure, same class as the `508-510` citation and PS-34's citation target.

*Provenance: DOCS-M1 G1.0 resolution, sha256 `f7473cf2…` (full sha at §PS-33), lines 43–54; drafted 2026-07-26. Cited by the reference's detector-class row.*

### PS-55 — RULED as a third label class

> Your PS-47 resolution is correct — no appendix row may name `PIPELINE_RUNBOOK.md` — but it leaves the canonical chain block as an assertion with no source, which the skeleton's rule ("resolves to an appendix row, or is labelled UNVERIFIED") cannot classify. It is neither sourced nor unverified. It is **ruled**.
>
> Every Tier-1 claim now carries exactly one of three labels:
>
> - **SOURCED** — resolves to an appendix row pinning file, line, and file sha.
> - **RULED** — normative content established by ratification, carrying a **ratification pointer** (ruling ID + the sha'd gate record where it was ratified) in place of an appendix row.
> - **UNVERIFIED** — with PS-42's sub-class stated: *gap* or *deferred-by-design*.
>
> The chain block is **RULED**: pointer PS-25 / PS-44, gate record `d9420b12…5e94`.

*Provenance: DOCS-M1 G1.0 resolution, sha256 `f7473cf2…` (full sha at §PS-33), lines 58–66; drafted 2026-07-26. Region: the label-class ruling and the chain block's classification; the section's heading, its conformance note (line 68) and its G2.5 amend instruction (line 70) are lane mechanics and were excluded. In force: the three-label scheme is the reference's form rule, and PS-58/PS-65 amend this ruling's RULED-pointer half (both superseded as to the pointer target by PS-75). Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-57 — the mechanical check re-runs at any standalone digit run, not a digit threshold

> The G2.4 method — sha-shaped hex, dollar figures, and any **≥3-digit** number — is weaker than the rule it enforces. The counts PS-34/PS-38 exist to route are predominantly one and two digits: emitted-vs-carried label counts, referent instance counts, reconcile counts. **Zero hits at ≥3 digits does not demonstrate zero restated counts.**
>
> **Re-run over the prose tier (everything before §8) matching any standalone digit run**, regardless of length. Disposition each hit into one of:
>
> - **Exempt** — section/claim numbering, ruling IDs (`PS-38`), discipline numbers, `file:line` references, version strings, ordinal words rendered as digits within a citation.
> - **Sourced count** — cites the correct target per PS-38 (current state → handover; historical finding → the sha'd report). Passes.
> - **Misrouted count** — cites the wrong target. **Is a hit**, not a pass. Fix before commit.
> - **Unsourced count** — restated with no citation. **Is a hit.** Fix before commit.
>
> Report the full disposition table, including exempt hits, even if the outcome is clean. Structural constants stated without a number (*"two fully separate render paths"* written as prose rather than a figure) are fine; a **count that will change** — surfaces, labels, committees — must route per PS-38 regardless of how small the number is.
>

*Provenance: DOCS-M1 pre-G4 items, sha256 `6037b347…` (full sha at §PS-58), lines 26–36; drafted 2026-07-26. Region: the threshold ruling and its disposition classes; the item heading is excluded. In force: rev E's triage carries it as 'PS-57's threshold — any standalone digit run, binding precedent for the scope-rule check' (line 179), and PS-60 records the blind spot this method still has (a count spelled as a word). Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-58 — RULED-pointer fallback for planner-sitting rulings

> **PS-58 — PS-55 amends.** A RULED claim's ratification pointer is:
>
> - the ruling ID plus the **sha'd gate record**, where one exists; otherwise
> - the ruling ID plus the **handover revision carrying the ruling**, which is the artifact of record for conversationally-ratified rulings.

*Provenance: DOCS-M1 pre-G4 items (`docs-m1-pre-g4-items.md`), sha256 `6037b3473cdcfa84377ccf5d220c9bced6fb351f49a1a46c07d9f5f80295035e`, lines 43–46; drafted 2026-07-26. Mechanism superseded: PS-75 makes this register the pointer target and retires the handover-fallback route; the ruling stands as history. Cited by the reference §8 form header.*

### PS-60 — the mechanical check's worded-count blind spot

> ## PS-60 — two edits to the reference
>
> ### (a) Required — disclose the mechanical check's blind spot
>
> PS-57's full-power grep matches **digit runs**. It therefore cannot see a count spelled as a word, and the document deliberately spells its structural constants that way.
>
> Record in **§6's known-risk section** (the audit-only home, since documentation drift is audit-only by the document's own taxonomy):
>
> - what PS-57's clean result does and does not establish — **no count appears in digit form in the prose tier; it does not establish that the scope rule is fully enforced**;
> - the failure shape, with the fixture available in this arc: **the invisible-defect detector class grew from three members to four inside a single arc**, so a worded count can go stale with nothing detecting it;
> - that the mitigation is stating properties rather than quantities, per (b), not a stronger grep.
>
> Wording is yours. The three points above are the requirement.
>
> ### (b) Two claims restated as properties rather than quantities
>
> Both are strictly more durable and neither is a count once restated:
>
> - **The detector class** — enumerate the members **by name**, drop the count. Names are not counts; this is the same treatment §3 already gives the Sheet-only labels.
> - **The render-path claim** — state the **property**: the paths are separate, hand-maintained, and firewall compliance is therefore a per-path property. Drop the number, which a third tool in 2027 falsifies.
>
> Apply the same treatment to any other worded count the edit surfaces. Report what you found.

*Provenance: DOCS-M1 closing amend (`docs-m1-closing-amend.md`), sha256 `daf8a0f0083651a17d39378600c64ced64d2a685e2db140a6075bf611cb6bfc8`, lines 15–36 (the section's post-edit asserts excluded as lane mechanics); drafted 2026-07-26. Cited by reference C6.5.*

### PS-62 — the not-counts discriminator

> - **PS-62** — the not-counts discriminator: **a number that is part of a rule's logic or a value's identity is not a count.**

*Provenance: handover rev E, 2026-07-30, sha256 `6d2421b5…` (full sha at §PS-31), line 176, in rev E's STANDING rulings triage. No on-disk lane-record source states it; the handover is the artifact of record, as for PS-9, PS-12 and PS-31. In force: PS-72's ratified text cites it by id for the register-population count ('per PS-62 that count is rule-logic, not a PS-34/PS-38 count'). Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-65 — RULED-pointer artifact class widened

> Widen the header's three-label definition. A **RULED** pointer resolves to a ruling ID plus **any hashed, on-disk, immutable lane artifact** — gate reports **and** governing input briefs (`g0-report`, the G1 authorization, the G1.0 resolution, the closing-amend file) — with **the handover revision as fallback** for conversationally-ratified rulings.
>
> This aligns the definition with the practice already accepted at G2/G3. The planner's PS-58 phrasing said "sha'd gate record," which was narrower than the document's own contents.

*Provenance: DOCS-M1 final pre-push amend (`docs-m1-final-amend.md`), sha256 `25387ecc84ea7d2cb1d7f832178c9adad7436ac2f00f899df790b89052173b3d`, lines 38–40; drafted 2026-07-26. Widens PS-58; superseded with it by PS-75, as PS-58's entry records. Cited by the reference §8 form header.*

### PS-66 — the arc's defining failure mode — ruling content not reaching the artifact that governs the work

> The arc's defining finding: **every failure in it traced to ruling content not reaching the artifact that governs the work.** Six instances — the `508-510` citation, PS-15's placement phrasing, commit item (5)'s status wording, PS-34's citation target, PS-33's unnamed fourth detector member, and PS-9's absent second half.
>
> It also explains why the defenses that worked all attack that single mechanism: **PS-36** (cite ruling IDs, never restate content), **PS-39 / PS-64** (briefs and reports travel as hashed files, never paste), **PS-48 / discipline 33** (a mechanism change carries its doc update in the same commit), **PS-50** (read-back before authoring). Four mechanisms, one failure mode. Rev E should state it once, plainly, as the arc's summary lesson.

*Provenance: DOCS-M1 closing/final amend, sha256 `25387ecc…` (full sha at §PS-65), lines 63–65; drafted 2026-07-26. Region: the finding and the defenses it explains; the section heading and the push instruction are lane mechanics and were excluded. In force and heavily cited: PS-73's build obligation names 'PS-66's counted failure mode', and PS-75 invokes it as the reason a pointer target must contain the ruling. Entered the register at REGISTER-COHORT-1 under PS-87.*

### PS-71 — pointer cells are tenseless and prose-free

> ## PS-71 — Pointer cells are tenseless and prose-free
>
> A pointer in `MECHANISM_REFERENCE.md` §8's RULED table carries exactly two things: the **ruling id** and the **resolving artifact** (sha, archive id, or named revision). No tense, no status, no narrative, no justification.
>
> - In force: `C3.4 | PS-12 | handover rev E`
> - Barred: `PS-12 — pointer per PS-58 fallback: ratified in a planner sitting… Resolves at rev E… deferred-by-design, not an open defect.`
>
> Discipline 31 ("cite IDs, do not restate content or status") generalized into the PS-55/PS-58 label scheme, where it was not previously applied to the pointer cell. Where a pointer's kind matters — lane artifact vs handover fallback — that is a property of the artifact named and does not need saying.

*Provenance: PS-71/72/73 ratification record (`ps71-73-ratification-record.md`), sha256 `d2eca539223a2d64d1ffa292c716d17f5aa41935f6d967ca8ddd7309428d8fb6`, lines 10–17; ratified 2026-07-31. Governs the reference §8 pointer form.*

### PS-72 — a pointer to a nonexistent artifact is not a pointer

> ## PS-72 — A pointer to a nonexistent artifact is not a pointer
>
> While a resolving artifact does not exist, the claim carries **no pointer row**. It sits in the UNVERIFIED register with its PS-42 sub-class (*gap* | *deferred-by-design*), and the pointer row is added when the artifact lands.
>
> Consequences, ratified knowingly:
> - C3.4 and C2.10 were ineligible for pointer rows at DOCS-M1; the correct form was two register entries and two empty pointer slots.
> - The register's **population** becomes load-bearing and must be maintained as such. Per PS-62 that count is rule-logic, not a PS-34/PS-38 count.
> - PS-42's sub-classes are class names, not tense, and survive PS-71 untouched.

*Provenance: PS-71/72/73 ratification record, sha256 `d2eca539…` (full sha at §PS-71), lines 19–26; ratified 2026-07-31. Governs the reference §8 pointer form.*

### PS-73 — pointer-form and path-existence checker

> ## PS-73 — Pointer-form and path-existence checker
>
> One script, two rules, docs-only, no external state:
>
> 1. **Structural** — a §8 pointer cell must match the PS-71 shape. Any prose in a pointer cell is the finding, whatever it says. Structural check, not lexical: a word list is evadable by synonym.
> 2. **Lexical, register only** — flag forward-looking status language (`resolves at`, `resolves in`, `pending`, `will`, `scheduled`, `not yet`, `forthcoming`, `expected`, `TBD`, `once … lands`), with `gap` and `deferred-by-design` allowlisted as exact tokens.
> 3. **Path existence** — a path named in any repo markdown document exists on disk. Merged in from the ORIENT-1a findings, where it accounts for three of four contradictions.
>
> **Semantics: hard-fail, ruled as such** — deliberately unlike PS-23, whose semantics stay unresolved. PS-23 fires on external state drift the author may not be able to fix in the moment, so a routinely-overridden gate is the live risk. This fires on prose form and repo contents the author controls entirely, fixable in the same commit.
>
> **Scope:** the reference and the runbook's copy of the chain block. Not the handover, which is not under the no-tense rule and should not be.
>
> **Build obligation, ratified with the rule:** PS-73 is not discharged by being named. It ships in DOCS-M3 as the PS-33 class's first built member. A ruled-but-unbuilt detector is PS-66's counted failure mode.

*Provenance: PS-71/72/73 ratification record, sha256 `d2eca539…` (full sha at §PS-71), lines 28–40; ratified 2026-07-31. Build obligation ratified with the rule; scheduled as DOCS-M4, this lane's successor.*

### PS-74 — (question; resolved)

*PS-74 was a question — pointer custody for planner-sitting rulings — resolved by PS-75. Recorded as resolved, not as a standing rule; it has no ruling text.*

### PS-75 — the rulings register

> ## The ruling
>
> Ruling text of record lives in a committed in-repo register. Handovers and lane archives become **provenance**, not authority. `MECHANISM_REFERENCE.md` §8 pointers resolve to register entries, in-repo, for any reader holding only a clone.
>
> ---
>
> ## Four scope decisions, with recommendations
>
> ### 1. Backfill — YES, scoped to §8's pointer rows only
>
> Not "every ruling ever," which is unbounded and mostly not load-bearing. **Scope is exactly the rulings §8 cites** — the twelve rows, roughly ten distinct rulings — because those are precisely what makes the reference's asserted authority conditional on documents outside the repo. A ruling the reference never cites costs a repo-only reader nothing.
>
> Go-forward-only leaves the census at 0/10/2 forever and improves only the margin. Backfill moves it to **12/0/0** and is finite: ten transcriptions, four source files, one handover.
>
> ### 2. Full text — YES
>
> A pointer target that does not contain the ruling reproduces PS-66's failure mode ("ruling content not reaching the artifact that governs the work"). I made that argument for the PS-71/73 ratification record and it binds here identically. Stubs would rebuild the same defect one indirection further out.
>
> **The register inherits the reference's no-state-figures rule.** Rulings are rules, not state — that is the whole reason B′ beats A. Where a ruling's original text carries a count or sha, cite it to its archive source rather than restating it.
>
> ### 3. Path — `campaign-finance/RULINGS.md`, beside the reference
>
> Adjacency matters more than tidiness: the two documents are read together, and one `CLAUDE.md` pointer update covers both. It inherits the reference's existing scope oddity (repo-wide authority living in a subdirectory) rather than creating a second one. Two-tier form, matching the reference: entry text, then a provenance line naming the originating archive or handover.
>
> ### 4. Transcription — executor work, in-lane
>
> The ten archive rows resolve to four files under `~/docs-m1-2026-07-24/`, on the executor's machine. The planner has no access; this cannot be planner drafting. PS-9 and PS-12 are the exception — their full text is in rev E and is relayed with the lane brief, so the executor transcribes rather than reconstructs.
>
> ## The clause that removes the drift objection
>
> The standing objection to B′ was that a transcription is a copy and copies drift. **Answered by ruling, not by a checker:** on commit, the register becomes the **authority of record** for ruling text; the archive and handover become provenance. There is no second authority to drift from. A discrepancy between register and archive is a provenance note, not a correctness defect — and the register wins.
>
> This is why B′ needs no P4-shaped consistency check, unlike the chain block, which genuinely has two authorities (documented and implemented).
>
> ## Lane sequencing — and a split recommendation
>
> PS-71/72/73 and PS-75 are **inseparable and must share a lane.** PS-72 forbids a pointer row whose artifact does not exist; committing the register is what brings those artifacts into existence. Reform the pointers before the register exists and ten rows must be deleted, then re-added.
>
> **DOCS-M3 = rulings register + §8 pointer reform + ledger 3(a)/(b).** One commit, discipline 33 satisfied.
> **DOCS-M4 = the PS-73 checker** (pointer form + register lexical + path existence), immediately following.
>
> Split because the checker validates the form M3 establishes; building it first means building against a shape that does not exist yet. **The split is not a deferral** — PS-73's build obligation was ratified with the rule, and M4 is scheduled as M3's successor, not banked. If M4 slips, that is the seventh instance of PS-66's counted pattern and should be called that.
>
> ## Residual for PS-75's own pointer
>
> PS-71–73 resolve to the ratification record (`d2eca539…`, archive-class). PS-75 will resolve the same way until DOCS-M3 lands — at which point all four transcribe into the register as its first entries and the pointers become in-repo. **The register's first act is to contain the rulings that created it.**

*Provenance: PS-75 draft (`ps75-draft.md`), sha256 `80af71b836de2bc46760f52449b647be41937dcd32a6d2763140012016b5d7ad`, lines 8–53; drafted for ratification and ratified as drafted (the file's title says draft; its content is in force — DOCS-M3 brief §1 lists it among rulings in force). Scope decision 1 (§8-rows-only backfill) is widened by PS-87. Governs this register.*

### PS-76 — guard removal is the second half of a swap

> ## PS-76 — The aggregate guard is removed as the second half of a swap, never as a standalone edit
>
> The guard is a crude proxy for election scoping: it excludes one election by id because nothing scopes properly. Removal is authorized only once the mechanisms it stands in for exist, and must then be **proved as a no-op**, not treated as an unlock.
>
> **Two independent prerequisites, each sufficient alone to block removal:**
>
> 1. **Election-scoped consumers.** Removal admits 10 races and 47 candidacies into the ranked spend roster, the grouped view's shared bar scales, and the industry/flag cross-tabs. A ranked roster and a shared industry denominator spanning 2024 and 2026 is cross-cycle aggregation — forbidden by `p1d-design-inputs` §1, the constraint the guard currently satisfies by brute force.
> 2. **F1 fixed.** The guard masks the Hargrove misattribution on all three guarded surfaces: the guard reads the candidate record's own `race_id` (`data.js:1063`), which F1 never touches, so the 2024 candidacy resolves cleanly and is excluded while the 2026 candidacy shows $0 and is dropped by the has-money filter at L1067. **Removing the guard before F1 is fixed converts a hidden misattribution into a displayed one.**
>
> **Proof obligation.** The removal lane's baseline cannot be byte-identity — the removal is intended to change what renders. The proof is that every newly admitted row is election-scoped and correctly attributed, checkable only after both prerequisites. The dormancy baseline superseded is the recorded gate **run report**, not the tool (G1 contradiction C2), plus the live charter-schools dollar checks.
>
> **Registered against re-derivation:** any future reading of the guard as "dormant, therefore free to remove" is wrong. It is dormant in the sense of changing no bytes today and load-bearing in the sense of suppressing a live defect.

*Provenance: PS-76/77/78 ratification record (`ps76-78-ratification-record.md`), sha256 `1b3b250fa15364e30e2f8a0467e37e9b2a0581af5d053c28f0afcb3859130e3b`, lines 11–22; ratified 2026-08-01. Discharged at HALT-GUARD (the removal lane ran with both prerequisites satisfied). Referenced in reference §5 (C5.6 occasion).*

### PS-77 — shared-committee ownership: the current candidacy owns

> ## PS-77 — Shared-committee ownership: the current candidacy owns the committee
>
> **Rule.** Where one SBE committee is claimed by multiple candidacies of the same person across elections, the **most recent candidacy owns the linkage**. The prior candidacy's `committee_id` is nulled and its `finance_facet` set to `on_current_record` — the Biggs pattern, made general and deterministic rather than iteration-order-dependent.
>
> **Recovered, not invented.** The shipped returner pointer already ratifies the editorial position: campaign finance for a returning candidate is reported under their current committee. PS-77 makes the data layer do what the display layer already tells readers.
>
> **Scope limits, stated so they are not read in:**
> - Same person only. A committee claimed by candidacies of **different people** is out of scope and is a **stop-and-report**, not a case for this rule.
> - "Most recent" is by election, not by filing date or iteration order. Determinism is the point; the current defect is that luck decides.
>
> **Ordering consequence — F2 before F1, or the same commit.** Fixing F1 moves the disputed money onto a 2026 candidacy, where the window-less path at `data.js:848-851` would render pre-2025 money in an unlabeled 2026 total. Fixing F1 first trades a masked misattribution for a displayed cross-election fusion.
>
> **Attribution only; nothing granted to display.** Ownership determines linkage. What appears on a per-election surface remains window-scoped. Ownership is not authority to show a committee's full history on any single candidacy's surface.
>
> **Validator obligation.** INV-PERSON passes on the current defect because it derives from the same stamped linkage it should be checking. A fix leaving that circularity intact fixes one row, not the class. The F1 lane ships an independent assertion: no candidacy-grain money without a candidacy whose own `race_id` matches the committee's stamped election.

*Provenance: PS-76/77/78 ratification record, sha256 `1b3b250f…` (full sha at §PS-76), lines 24–38; ratified 2026-08-01. Letter amended by PS-84 (the facet clause is conditional). Cited by reference C4.7.*

### PS-78 — planner mechanism claims carry a source label

> ## PS-78 — Planner mechanism claims carry a source label
>
> Every mechanism claim in a planner artifact — brief, triage, authorization, ruling — is labeled **SOURCED** (file, line, sha, or reference claim-id), **RULED** (ruling id), or **UNVERIFIED**. The reference's own three-label taxonomy, applied to planner output.
>
> **Occasion.** Five planner errors in this arc; four share one shape — a mechanism detail supplied from inference and stated as fact:
>
> | # | claim | reality |
> |---|---|---|
> | 1 | `ingest_ie` must be re-run after any `build_all.sh` | chain-scoped; false for routine `build_all.sh` |
> | 2 | layer 1 is `ingestion/` + `sheets-sync/` | elections chain begins in `elections/` |
> | 3 | `inAggScope` is in `render.js` | `data.js`; inherited from `p1d-design-inputs` §3 and propagated unverified |
> | 4 | the **committed** `.DS_Store` | untracked, as are all 46 scraps |
> | 5 | `!race` means F1's rows pass the guard | F1's ids resolve; the guard masks F1 |
>
> Each was caught by the executor at a gate before any mutation — the system working. But the executor catches them because it reads source and the planner does not. An UNVERIFIED label costs one word and routes the claim to whoever can check it; errors 1, 3, and 5 were each checkable against the reference already in the planner's context.
>
> **Not a detector.** Nothing mechanical exists to check in a planner sitting. This is a drafting discipline, enforced by the executor's existing flag-at-gate behavior.

*Provenance: PS-76/77/78 ratification record, sha256 `1b3b250f…` (full sha at §PS-76), lines 40–56; ratified 2026-08-01. A planner drafting discipline; not cited by a reference claim row.*

### PS-79 — windowing: every race takes its election's window; a missing window is an error

> ## 3. PS-79 — RATIFIED 2026-08-01 (A1 + B1)
>
> **(a) What window does a race get?**
> - **A1 — RATIFIED.** Every race takes its own election's window, always. The combined view survives only as an explicit, labeled opt-in on races that have a counterpart. Windowing becomes a property of the election, which is what it always was.
> - ~~A2 (patch)~~ — not taken. Pass the election window at 848-851 for non-toggle races; leave the coupling intact. Smaller diff, leaves the same defect available to the next feature that forgets the list.
>
> **(b) What happens when no window resolves?** [SOURCED — G1 F4]
> `election-windows.json` has no `municipal` key, and `build_rollups.py:143-144` degrades a missing or corrupt windows file to `windows={}` **without erroring**. F2 and F4 are the same failure shape: *absent window silently means no filter*.
> - **B1 — RATIFIED.** A missing window is an **error**, never an empty filter. A per-candidate surface that cannot resolve its window does not render an unwindowed total. Fail loud, at the surface.
> - ~~B2~~ — not taken. Render with an explicit "all dates" label. Honest, but it makes the fused view reachable by omission — the exact shape §1 forbids.
>
> B1 is the structural-over-conventional choice, and the reason F2 existed is that the current behavior is B-none: absent window, no filter, no label, no error.
>
> **(c) F4's municipal key is NOT fixed here — ratified as scoped out.** The 50 municipal candidacies are latent behind a coming-soon short-circuit. Under B1 they fail loud rather than fuse, which is the correct interim state. F4's own lane adds the key and fixes the silent degradation in `build_rollups.py`. **Flagged so the failure is chosen, not discovered.**

*Provenance: HALT-F2 brief (`halt-f2-brief.md`), sha256 `7460c77f98a8019ad4cc2bf448b32305e206e23823bf55d87369f7f32ad987d3`, lines 31–44 (§3, ratified in place 2026-08-01). Region: §3 in full, including the not-taken branches and the F4 scope-out that are part of the ratified statement; the brief's remaining sections are lane mechanics and were excluded. Referenced in reference §5 prose (C5.5).*

### PS-80 — chain truncation is permitted; C1.1 binds order, not completeness

> ## PS-80 — Chain truncation is permitted; C1.1 binds order, not completeness
>
> A lane may run a **contiguous truncation** of a canonical chain where every omitted step provably touches nothing the lane changes. C1.1 constrains the **order** of steps that run; it does not require that all run.
>
> **Conditions, all required:**
> 1. The omission is justified per-step in the lane report, naming what each omitted step writes and why the lane's change cannot reach it.
> 2. No omitted step is *reordered* relative to those that run — truncation only.
> 3. **The executed chain is recorded in the lane record — the G2 report and the commit message, against the produced artifact's sha — so a later reader does not infer a full-chain vintage.**
>
> **Condition 3 amended per F-a, which was a planner drafting defect.** The original text ("the artifact produced is labeled with the chain actually executed") reads as requiring an in-artifact field, which would violate the exhaustive delta list and silently make every truncated-chain lane a schema change. The intent was always record-keeping. The executor was right to refuse to add an artifact key without an amendment, and right that the two clauses could not both be satisfied.
>
> *Banked separately, not ruled here:* whether the artifact should carry a provenance field naming its producing chain. It is a real gap — an artifact's chain is not recoverable from the artifact — but it is a schema decision with stale-deploy consequences, not a rider on a truncation rule.
>
> **This rule is not a licence to trim by convenience.** Reference C1.5 and the `ingest_ie` re-run rule exist because skipping steps has burned this repo before. Condition 1 is the whole of the rule.

*Provenance: HALT-F5-SEED ruling record (`ps-80-81-ruling.md`), sha256 `bd25b641b682ec12a950ef64ade8561d65e483ceb7b11fc3dee26942a410cde6`, lines 8–21; ratified 2026-08-03 (G2 proceeded under it). Region: the rule and its conditions; the record's applied-here instance was excluded as lane state. Cited by reference C1.11.*

### PS-81 — stamped identity fields carry a mismatch validator

> ## PS-81 — Stamped identity fields carry a mismatch validator
>
> A field stamped onto a record from a resolved pointer ships with a validator checking it against every independent redundancy available, and the validator's coverage is stated with it. A stamped field with no check is a confident assertion of something never verified.
>
> **Coverage here, as the ruling's own limit:** namespace prefix, candidate-id conventions, and the 2024-signature keys (`result` / `finance_facet`, cohort-scoped). Catches cross-namespace and 2024-cohort misfilings. Does **not** catch same-election wrong-district errors — a separate class, separately banked.
>
> **Precedent for the field name:** `by_person.members[]` already carries `election_id`. Same name, same meaning, one artifact.
>
> **Route B constraint, ratified with this rule:** if the race-map schema route is ever taken, the 93 hand-authored entries are authored **from source documents**, never backfilled from `race_id`. A circular backfill retires the validator while keeping the defect, which is worse than not taking the route.

*Provenance: HALT-F5-SEED ruling record, sha256 `bd25b641…` (full sha at §PS-80), lines 25–33; ratified 2026-08-03. The coverage limit and Route B constraint are part of the ruling as drafted. Cited by reference C4.5 (validator requirement).*

> At `### PS-81`, the Route B constraint sentence, which reads pre-amendment, byte for
> byte:
>
> > **Route B constraint, ratified with this rule:** if the race-map schema route is ever taken, the 93 hand-authored entries are authored **from source documents**, never backfilled from `race_id`. A circular backfill retires the validator while keeping the defect, which is worse than not taking the route.
>
> is amended so that its population is named by referent rather than by count: the
> prohibition attaches to **the rows authored in `race-map.json`'s collections, whatever
> their count** — authored from source documents, never backfilled from `race_id`. The
> figure "93" in the pre-amendment text is a snapshot of the population at ratification,
> not a definition of it; measured 2026-08-18, the authored union is 98 and two distinct
> populations of 93 exist in the repository, so a count cannot serve as the referent
> (ELEC-IDENTITY-PROBE-1, `afbe2267…`). The constraint's substance is unchanged.
>
> The pointer is armed with **the full sentence above** — the phrase "Route B
> constraint" occurs twice in the entry and is not a usable index — and is checked byte
> for byte at the located line at transcription; a mismatch halts, neither half
> corrected by anyone but Ishan in a new revision (PS-129). The amendment carries no id;
> the pre-amendment text is not rewritten.

*Provenance, amendment (Route B's population named by referent rather than by count): ELEC-IDENTITY-1 ratification package, revision 1 (`ELEC-IDENTITY-1-ratification-package-rev1.md`), sha256 `85e25e021473891fe8c409d3cf1200cfac47e204c022181b99cfe69d46677ed1`, 7,492 B / 111 L, region R2, lines 42–61, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-18 as drafted. Recorded under the PS-93 pattern: no id is allocated, the next free numbered id is untouched, and the Route B sentence stands unaltered above, because an amendment says what now governs rather than editing the superseded reading away. The paired pointer was checked at the moment of use under PS-129 and armed on the FULL SENTENCE, not on the phrase `Route B constraint`, which occurs twice in this entry and is not a usable index: the sentence matched exactly once, at the line located by content, byte for byte against the pre-amendment half held at `2286de858844f949f5f88125b897c9082eae8022cd6f4b80e7f3c960ec045881`, with no normalization required on either side.*

### PS-82 — a guard does not consume the field it guards

> ## 5. PS-82 (draft) — A guard does not consume the field it guards
>
> A validator, gate check, or guard must not derive its expectation from the value it is checking, or from a field whose correctness it exists to establish. Its inputs must be independent of its subject.
>
> **Instances this arc, which is why it is worth ruling rather than repeating:**
> - **INV-PERSON** passes on the F1 misattribution because it derives from the same stamped linkage it should be checking (G1 census; banked in PS-77).
> - **`gate_bundle` `[F2]`** would have acquired this defect had the stamp conversion been applied — §2 above.
> - **`elec_of` → INV-ELECT** would have acquired it had the conversion reached those checks — the §3 circularity check, which came back clean.
>
> Three near-misses in one arc, two of them caught only because a brief asked the question explicitly. **The rule makes the question standing rather than remembered.**
>
> **Corollary:** a check that must read its subject is not a check; it is a restatement. Where no independent input exists, the honest form is to record the claim as UNVERIFIED rather than to ship a check that cannot fail.

*Provenance: SCOPE-PIPE G1 ruling record (`ps-82-ruling.md`), sha256 `4a164c9716cbb67713ac1424b3605f41517789660da7df84eb3ca64b972628f8`, lines 42–53; ratified 2026-08-03. Cited by reference C6.6.*

### PS-83 — self-caused citation drift is repaired in the causing commit

> **Ruling.** Where a lane's own edit shifts lines cited by a §8 row, that row is re-lined in the same commit, whether or not its legend sha is re-pinned. Discipline 33's principle — the documentation update rides the commit that changes the thing documented — extends to line coordinates the commit itself moved.
>
> **Scope limit:** this is *not* a duty to refresh unrelated stale citations, which would make every lane a documentation lane. It is a duty not to *create* stale citations. The distinction is authorship: drift you caused, in the commit that caused it.

*Provenance: SCOPE-PIPE G2 attestation (`scope-pipe-g2-attestation.md`), sha256 `a81acca92f3de3a1880b09358e0caec7bd0c5945d79f008cef73602894d850fd`, lines 37–39 (§4). Region: the ruling and scope-limit paragraphs; §4's occasion and second-order finding are lane commentary and were excluded. Drafted 2026-08-03, applying from the next lane per its own terms; in force (applied from HALT-F5-SEED onward). A process rule; not cited by a reference claim row.*

### PS-84 — the facet clause is conditional on prior-window money

> INV-PERSON-4 firing is the *symptom*, not the argument. The validator encodes the precondition correctly; the letter of PS-77 omitted it because PS-77 was written from the Biggs case, where the precondition happened to hold. **A rule generalized from one instance carries that instance's preconditions whether or not they were written down.**
>
> **Ruled: the facet clause is conditional.** Prior candidacy's `committee_id` nulls unconditionally; `finance_facet` becomes `on_current_record` **iff prior-window money exists on the shared committee**, otherwise the existing facet stands. Drafted as PS-84, amending PS-77 rather than reinterpreting it — the ruling text was wrong as written and should be corrected in the record, not glossed.

*Provenance: HALT-F1 G1 ruling record (`ps-84-85-ruling.md`), sha256 `03721efcf0fe4d744ad580106627a4b3dafd9c65f6ce1c2b28bd833be793756c`, lines 16–18 (§1); ratified 2026-08-03. Region: the generalization principle and the ruled clause; §1's case analysis is lane state and was excluded. Amends PS-77's letter. Cited by reference C4.7.*

### PS-85 — an unexplained coverage change is the stop

> **Ruled generally, as PS-85:** a coverage-count stop condition is *"an unexplained change is a stop."* Where a lane's own edit is expected to move a guard's coverage, the expected counts are **pre-ruled at the authorizing gate**, and the gate compares against the ruled expectation rather than against the pre-fix state. Comparing against a defect-inflated baseline makes the defect's removal look like a regression.

*Provenance: HALT-F1 G1 ruling record, sha256 `03721efc…` (full sha at §PS-84), line 37 (§3); ratified 2026-08-03. Region: the general ruling sentence; §3's pre-ruled counts for that lane are lane state and were excluded. Cited by the reference's coverage-count row.*

### PS-86 — surface class determines scoping (rev 3)

> ## 2. PS-86 (draft) — Surface class determines scoping rule
>
> **A surface is scoped by what it presents, not by what it looks like.** Under C5.5, a surface presenting **money** is window-scoped; a surface presenting **navigation among entities** is entity-scoped. Where a control resembles navigation but organizes money — a grouping, a section list, a dropdown over a money view — **it follows the money rule.**
>
> **Frame and contents are scoped separately.** Where a selector picks an entity, that entity establishes the **frame**, and the frame is entity-scoped because the selector is: **every member of the selected entity is present regardless of money.** What appears in the frame from *other* entities is contents, and is window-scoped: **it appears iff it carries in-window money.**
>
> The reason is asymmetric and is the rule's substance. **Inside the frame, absence is information** — a race the reader chose to look at, showing nothing, is a finding, and a visible zero beats an absent row on a transparency tool. **Outside the frame, presence must be earned** — an entity the reader did not select, carrying no money in view, is noise.
>
> **Corollary, which is the rule's practical teeth:** a scoping change that makes money unreachable on a surface where it was reachable is a regression regardless of how principled the scoping argument sounds. Money moving between surfaces is a display decision; money leaving all surfaces is a defect.
>
> **Occasion:** the race-section list reads as navigation and is money, and the entity-scoped reading would have dropped $4.0M of returner money from every reachable view while appearing to enforce C5.5 — while the purely money-derived reading would have dropped in-frame zero-money races, deleting a true finding.

> **Ruled: in-frame sections first, then out-of-frame; each group internally ordered as today.**
>
> Follows directly from PS-86's frame/contents distinction — the frame is what the reader selected, so it leads. **No new ordering convention is invented**; the existing `raceOrderKey` continues to order within each group. The change is a group-precedence comparator ahead of it.

*Provenance, first block: HALT-GUARD G1 ruling record (`ps-86-ruling.md`), sha256 `c8c05654e97d92d97c4bc7c11ee4cac0c77e4e153c439f4f465449213f2ca962`, lines 44–54 (§2); rev 3, ratified 2026-08-03 — supersedes rev 2 (`7b43b20f…`) and rev 1 (`9a4ba9ac…`), each replaced on disk as ruled.*
*Provenance, second block (in-frame-first section order): HALT-GUARD fold-in authorization (`halt-guard-foldin-authorization.md`), sha256 `4700bd5930232a017abb8b443a3ec006ec8164ce949f017ffc492d7d89967565`, lines 9–11 (§1's ruled ordering paragraphs); ratified by Ishan 2026-08-03. Cited by reference C5.6.*

### PS-87 — the register carries every ruling in force

> PS-75 scoped backfill to §8's pointer rows. **G0's observation is correct and the consequence is untenable: under that scope the register would not contain PS-71, PS-72, PS-73, or PS-75 — the rulings that define the register itself.** A document whose own governing rules are unresolvable in-repo reproduces the defect it exists to close, one level up.
>
> **Ruled: the register carries every ruling in force**, whether or not §8 cites it. A ruling in force that a repo-only reader cannot find is a rule governing work that the work cannot see — PS-75's argument applied without the arbitrary §8 boundary.
>
> **Scope consequence:** the 23 §8-cited entries, plus **PS-71, PS-72, PS-73, PS-75, PS-76, PS-77, PS-78, PS-79, PS-83** from §1's supplied records, plus **PS-87 itself**. PS-74 is recorded as **a question resolved by PS-75**, not as a standing rule — one line, no ruling text.

*Provenance: DOCS-M3 G1 ruling (`docs-m3-g1-ruling.md`), sha256 `3f4f816facf42bd1bf7fa750e8874afa44c34f073252d860f719e537057d3dc6`, lines 28–32 (§2); ratified by Ishan 2026-08-04. Widens PS-75 scope decision 1. Governs this register.*

### PS-88 — id-less register entries are legitimate for display-decision sets; the checker's grammar is extended deliberately, in the commit that needs it

> A ratified display-decision set (decisions and strings ratified as one package at a gate) may enter
> the register as an **id-less entry** named for its lane and gate, rather than taking a PS id per
> decision. The register's population rule (PS-87) is unchanged: the entry carries every decision in
> force, and citation is by entry name.
>
> The docs checker's RULING_CELL grammar enumerates the id-less shapes it accepts. **Extending that
> grammar is legitimate and expected** when a new id-less entry lands, on three conditions: the
> extension is made at the grammar's documented extension point; it is made in the same commit as the
> entry it admits (PS-48's same-commit rule applied to the checker); and it is flagged in the gate
> report rather than made silently. A grammar that cannot be extended blocks correct entries; a
> grammar extended silently is not a check.
>
> **Check names are stable identifiers, never data-dependent.** A check whose name varies with the
> data breaks the stable-PASS-line convention the gate lineage's readability depends on — the counts
> and names are the artifact read across lanes. A new failure *cause* takes a new named check; it
> does not take a dynamic name.

*Provenance: REGISTER-COHORT-1, ratified by Ishan 2026-08-07 at diff review; redrafted — the original
PS-88 draft (planner session, pre-rev-F) is unreachable on any machine and its subject was recovered
from rev F's index row. Evidence base: one grammar creation (DOCS-M4) and two extensions
(P1D-PERSON; LEDGER-0 D7), both extensions flagged-deliberate at their gates and both correct — the
count corrected from "three extensions" per the G0 method note (`git log -S` returns only the
creating commit; `-G` was required). The stable-name clause's occasion is the REPAIR-AGG-1 F5 shape
decision. Cited by the checker's extension-point comment, which this commit repoints from "PS-88
(drafted)" to this entry.*

### PS-89 — a surface may be framed by an entity the selector does not select (rev 2)

> ## PS-89 (rev 2) — A surface may be framed by an entity the selector does not select
>
> **Parent: PS-86 rev 3.** This ruling extends PS-86; it does not revise it, and PS-86's text
> is unchanged. **Rev 2 supersedes rev 1** and adds only the deep-link clause; the frame
> reasoning is unaltered.
>
> Where a surface presents a **single entity that spans elections**, that entity establishes
> the frame, even though the election selector does not select it. PS-86's frame/contents
> split applies one level up.
>
> Applied to the by-person surface: **the person is the framed entity, and the person's member
> candidacies are the frame.** Every member renders regardless of money — inside the frame,
> absence is information, which is PS-86's reason and is inherited here rather than restated
> as a new rule. The money within each member section is **contents**, window-scoped to that
> member's own election under PS-79/A1. Nothing from other entities appears, so the contents
> half is satisfied by construction.
>
> **The selector neither filters such a surface nor is contradicted by it.** The surface is
> *reached* from wherever navigation places it and *scoped* by its framing entity.
>
> **Corollary, and the clause with teeth:** a surface framed by its own entity must **not**
> inherit the window of the container it was opened from. Where the existing mechanism passes
> a container's window to what it opens, an entity-framed surface takes a deliberate
> exemption, and that exemption is asserted, not assumed — a surface that renders differently
> depending on which card opened it is not framed by its entity.
>
> **Rev 2 — the deep-link path is the exemption's proof, not an assertion about it.** An
> entity-framed surface reached by direct link has **no container to inherit from**. Where such
> a surface is addressable, the direct-link path is the structural demonstration that the frame
> is the entity's own: the exemption stops being a rule the code remembers to follow and
> becomes a path on which inheritance is impossible. The equivalence assertion — that the
> surface renders identically whether reached by link or from a container of either window —
> is the test that the two paths agree.
>
> **Why this is not the entity-scoped reading PS-86 warned about:** narrowing the person
> surface to the selected election would make the cross-election connection unreachable, and
> PS-86's corollary holds — money moving between surfaces is a display decision, money leaving
> all surfaces is a defect.

*Provenance: P1D-PERSON G1 addendum (`g1-addendum-ps89-91-d4-d6.md`), sha256 `9352a5f9b59af5106db9587be49dcef412fb3561ea29ef5e375be1c16b544564`, lines 20–58; rev 2 ratified by Ishan 2026-08-04 — supersedes rev 1, recorded in the issuing record `d1a77ebcf2e56a4172318b77f2f84585d857ae116da84dcdd0919f0cbdcf3e13` §1 and never transcribed. Parent: PS-86 rev 3 (extends, does not revise). Cited by reference C5.7.*

### PS-90 — independent expenditures are deferred from the by-person surface; the exclusion is deferral-scoped

> ## PS-90 — IE is deferred from the by-person surface until P1-E re-routes, and the exclusion carries its own lifetime
>
> **The deferral.** Independent expenditures are **not rendered** on the by-person surface at
> this vintage. Every school-board IE row is 2024-window money keyed to a **2026** candidacy
> id, so it is 2024 by window and 2026 by key and fits neither member section. Placing it
> inside a member section asserts an association the rows do not carry. SCOPE-UI ruled this
> divergence a symptom whose resolution is upstream, and that the lane **records the
> divergence rather than papering over it**; nesting mis-keyed money under the heading that
> makes it look correct is papering over it.
>
> **The deferral is a commitment, not a decision against the display.** IE support and IE
> oppose **are displayed on the by-person surface** — money spent supporting a candidate and
> money spent against them are both part of what the surface exists to show. They are held
> only until P1-E re-routes 2024 IE to 2024 candidacy ids, at which point placement is
> coherent. The obligation is carried on P1-E's ledger entry, not only here.
>
> **Deferring is not a regression under PS-86's corollary:** the money remains reachable on
> the 2024-scope spend tab and on committee profiles, so it moves between surfaces rather than
> leaving them.
>
> **Two exclusions, two lifetimes, and they do not ship as one check.**
>
> 1. **INV-PERSON-2** — no `independent` key anywhere in `by_person`, asserted recursively at
>    the artifact layer — is a **permanent firewall invariant** and is never removed.
> 2. **The person view-model IE exclusion**, at the render layer, is **deferral-scoped**. The
>    lane that ships IE supersedes it consciously, and its removal is **not** a firewall
>    regression.
>
> A check must state its own lifetime where its lifetime is not permanent. An undifferentiated
> "no IE on the person surface" assertion leaves the later lane unable to tell which exclusion
> it is permitted to touch — the PS-76 failure shape, applied before the guard exists rather
> than after.
>
> **Banked form for when IE arrives**, so the firewall reasoning is not re-derived in a lane
> whose subject is routing: IE renders in **its own component**, never nested inside a member
> section, never sharing a total, a denominator, or a stacked geometry with direct money, and
> on its own scale. Support and oppose remain structurally separate streams.

*Provenance: PS-89/90/91 ruling record (`ps-89-91-ratification-record.md`), sha256 `d1a77ebc…` (full sha at §PS-89), lines 52–88; ratified by Ishan 2026-08-04 (D3, option A). The display obligation after P1-E re-routes is carried on P1-E's ledger entry. Cited by reference C5.7.*

### PS-91 — person-level cross-election totals are permitted (rev 2; rev 1 withdrawn)

> ## PS-91 (rev 2) — Person-level cross-election totals are permitted; rev 1 is withdrawn
>
> **Rev 1 is withdrawn.** It ruled that `by_person.direct.total` never renders and never
> enters the person view-model. That ruling is **not in force** and no check implements it.
>
> **Ruled: a direct-receipts total spanning a person's candidacies may be rendered, and may be
> sorted on**, on surfaces framed by the person or listing people. The cross-cycle constraint
> of `p1d-design-inputs` §1 — no view may sum, rank, or share a denominator across cycles —
> binds **district- and race-level** aggregation across disjoint namespaces. It does not bind
> the person. §1's own next sentence names the person as the entity that persists across
> redistricting and the legitimate carrier of cross-cycle connection; the prohibition and the
> carve-out are adjacent clauses of one position, and rev 1 applied the first while treating
> the second as context.
>
> **Why rev 1 was wrong, recorded so the question is not re-litigated:**
>
> - It read PS-79's rejection of B2 as evidence of a strict reading of §1. B2 was an
>   **unwindowed, unlabelled** all-dates figure — "reachable by omission." A labelled total on
>   a surface whose subject is one person is not that shape, and the analogy could not carry
>   the weight placed on it.
> - It used the surface's motivating phrase — "all the money a candidate has taken" — as an
>   argument *against* the figure the surface exists to provide. The hazard in that phrase is
>   that it pulls toward **including independent expenditures**, and that hazard is held by
>   INV-PERSON-2 and the firewall permanently, whether or not a direct-only total renders.
>   Rev 1 collapsed two constraints and let the firewall's caution operate under the
>   cross-cycle rule's name.
>
> **What is unchanged, and is the boundary this ruling does not cross.** The total is **direct
> receipts only**. No independent-expenditure value enters it, shares a denominator with it,
> or is summed into it. INV-PERSON-2 remains a permanent invariant. **PS-90 is untouched** —
> its deferral-scoped exclusion is a separate check with a separate lifetime, and the
> withdrawal of rev 1 does not loosen it. That the two were ruled as separate checks is what
> makes this withdrawal safe to perform one lane after the ruling.
>
> **Ranking honesty is carried structurally, not by caveat.** Where people are ranked by a
> cross-election total, the surface displays each person's **candidacy count in the dataset**
> as its own field, because a total spanning an unstated number of candidacies invites a
> comparison the number does not support. A displayed count discharges this; a footnote does
> not.

*Provenance: P1D-PERSON G1 addendum, sha256 `9352a5f9…` (full sha at §PS-89), lines 61–99; rev 2 ratified by Ishan 2026-08-04. Rev 1 is withdrawn, recorded in the issuing record `d1a77ebc…` §3 and never transcribed. Cited by reference C5.7.*

### PS-92 — a cross-election identity claim rests on person-identity evidence, never on district correspondence

> ## PS-92 — A cross-election identity claim rests on person-identity evidence, never on district correspondence
>
> Where two candidacies in different elections are claimed to be the same person, the claim
> rests on **evidence about the person** — name identity, and human approval of it. District
> adjacency, numbering similarity, or apparent lineage between the two candidacies' districts
> is **not evidence of identity and is never the basis of a link.**
>
> 2024 and 2026 district keys are disjoint namespaces with no crosswalk and no geometry. A
> linkage rule keyed on district lineage would import that crosswalk as evidence and make the
> person layer depend on the correspondence the data model denies — the same claim
> `p1d-design-inputs` §1 forbids at the display layer, entering through the identity layer
> instead.
>
> **District context may be recorded, never relied on.** A link's structured evidence fields
> may carry each candidacy's district string as context, alongside the verbatim name strings
> Phase 1 §8.5 already ratified. Recording is not relying: the fields document what a human
> saw; they do not constitute the basis.
>
> **Name identity alone is a candidate for approval, not an approval.** Full-string name
> identity after normalization is the strongest mechanical signal available and is not
> sufficient by itself: distinct people share names, and a matcher keyed on less than the full
> string produces false pairs — the `(williams, l)` collision between two different people is
> the standing fixture. Every cross-election person link requires human approval on the record.
>
> **A schema that cannot express a decline cannot record a human's judgment.** Where the link
> structure admits approvals only, silence and never-examined are byte-identical, and a pair
> once examined and rejected re-surfaces indefinitely as an unresolved gap. A link structure
> used for human adjudication carries a status vocabulary that can express refusal.

*Provenance: P1D-PERSON G2 ratification record (`g2-ratification-record.md`), sha256 `54920c73983cca04579dbfd61300dd50bbbc29737f7e15aad6341f78ae3ae25e`, lines 73–101; ratified by Ishan 2026-08-05, in force generally (the linkage lane is its first application, not its scope). The record states its text byte-identical to the issuing record `c71ae536…` lines 60–87. Not yet cited by a reference claim row; governs the linkage lane's evidence class.*


### PS-93 — the cycle exclusion is subject scope; unchosen figures exclude it; every displayed figure states what it covers

> ## PS-93 — The cycle exclusion is subject scope; unchosen figures exclude it; every displayed figure states what it covers
>
> **The exclusion is scope, not filtering.** The tool's subject is the modeled council eras —
> the cycles in the `CYCLES` table, whose floor is the term seated 2011-05-17. Money dated
> before the earliest modeled era is **outside the subject**, in the same way independent
> expenditures naming a former officeholder are out of scope. That doctrine is stated at
> `ingest_ie.py`'s docstring and in the council embed's reader-facing methodology sentence.
>
> **The cutoff's provenance, recorded honestly.** `pre-2011` is not a chosen constant: it is the
> fallback cycle label minted for any date below the `CYCLES` floor. The convention entered at
> repo dawn from the council chain, predates every lane record and the register, and **the year
> itself was never independently derived** — no record anywhere explains why the modeled era
> begins at the 2011 term rather than earlier. Retained pending review, with the doctrine above
> as its stated reason and this clause as its honest limit.
>
> **The scope is the whole pipeline, both tools.** The predicate is on `cycle`, which every row
> carries regardless of committee type. The council artifact carries 7,020 pre-2011 rows /
> $5,920,311.36 on candidate committees; the elections artifact's excluded set being entirely
> IE-typed is a fact about young school-board committees, not a scope limit.
>
> **Uniform application to unchosen figures.** Every figure whose temporal basis is a selected
> window, an aggregate ("all", "lifetime", "total"), or unstated **excludes out-of-subject
> money**. A figure that includes it is a defect, not a variant — and an identity or "primarily
> funded by" claim computed from out-of-subject money is the same defect with a reader-facing
> conclusion attached.
>
> **Explicit selection is disclosure, not violation.** Where a reader selects a named
> out-of-subject view and the surface names it as such, out-of-subject money may render. It must
> never aggregate with in-subject money in a shared total, and the surface offering it must do so
> by deliberate design rather than as an artifact of enumerating whatever the data contains.
>
> **Every displayed figure states what it covers.** Where a surface displays a total whose
> temporal basis is not the selected window — lifetime, all-cycles, or all-dates — it states
> that basis, and states it as *since the earliest modeled cycle* rather than as unqualified
> lifetime. Two unlabelled bases coexisting in one suite is the condition this clause exists to
> end.
>
> **Inclusion of pre-2011 money is a scope decision, not a data-quality one.** Those rows are
> fully donor-resolved, fully dated, unaggregated, and better-classified than a matched
> post-2011 sample; 98.1% of the money is one committee's receipt history. Admitting them would
> change the tool's subject, and that is the ground on which it is decided if it ever is.

> **Amendment (LEDGER-0, 2026-08-07).** PS-93's clauses above govern money **dated** before the
> earliest modeled era. They do not reach a **date-less** row, whose exclusion rests on a different
> ground: the date is unknown, not known-early. `EXCLUDED_CYCLES` has carried `undated` beside
> `pre-2011` at every consumer since repo dawn with no ruling sentence of its own.
>
> **Ruled:** a contribution or expenditure row carrying no usable date is outside the subject of every
> displayed figure, on the ground that a row whose date is unknown cannot be placed in any modeled era
> — not on the ground that it falls below the `CYCLES` floor. The two halves of `EXCLUDED_CYCLES` are
> therefore excluded for different reasons and are not interchangeable in prose, in labels, or in a
> reader-selectable view.
>
> **Recorded with the amendment:** the class is fully dormant at this vintage — zero rows with a null
> or empty date exist in either artifact, so this amendment governs zero rows today and is written for
> the wake, as PS-95 recorded of its own fresh authoring. And the two minting sites diverge on a date
> falling *between* cycle windows: `transform_slice1.assign` yields `undated`, `ingest_ie.cycle_for`
> yields the latest cycle. Unreachable at this vintage — the CYCLES windows are day-contiguous, with no
> representable date between them — and recorded so the divergence is known rather than discovered.

*Provenance: EXCL-UNIFORM G1 ratification record (`excl-uniform-g1-ratification.md`), sha256 `38540989bc0a3aa928bb4c6169f13816c486daf9dbcfce682c303a0e88e3634f`, lines 40–80 (extract sha256 `4151707eab56bf52648973b02c8fe66743e086ef74f8a050d3bd7eacec0de959`); ratified by Ishan 2026-08-06 (relay 24; the record's revision 2, relay 26, changed string dispositions only). Assembled by substitution from the lane brief's §2 draft (`91534400…`) with E1's amended uniformity clause; the superseded draft is retained in the brief as issued. Figure of record for the excluded class: cited in the record beneath the ruling text. Cited by reference C5.8.*

*Provenance, amendment (the undated scope rationale): LEDGER-0 G3, package part 1 §3.1 (`ledger-0-g3-package-part1.md`, sha256 `911398da675c4a0070b9b0f05f447f4442dba1f95f9c503741f69c741bc0a5e8`); ratified by Ishan 2026-08-07 (authorization `5017136c…`). Dormancy and the minting-site divergence are measurements, cited to `ledger-0-g0-report.md` §4 (`39f5f5bc…`) and `ledger-0-g2-report.md` §4.1 (`f63e9a84…`) per PS-38 and D12. PS-93's pre-amendment text is unaltered.*


### PS-94 — a ruled exclusion binds every displayed figure, wherever the figure is computed

> ## PS-94 — A ruled exclusion binds every displayed figure, wherever the figure is computed
>
> Where a rule excludes a class of money from published figures, that exclusion binds **every
> figure a reader sees**, regardless of whether the figure is computed in the pipeline or
> recomputed in an embed from row data. A pipeline exclusion is not a boundary of the rule; it is
> one place the rule is applied.
>
> **The recurring defect this names.** Exclusions have twice been applied at rollup and missed at
> the embeds' own row-aggregating consumers — the cycle exclusion (PS-93) and the dues-transfer
> exclusion. In both cases the pipeline was correct, the register was correct, and reader-facing
> figures were wrong, because a consumer aggregated rows without applying what the pipeline
> applies.
>
> **Therefore:** any consumer that aggregates rows applies the **full** exclusion set, and a new
> row-aggregating consumer is checked against that set before it ships. Where an exclusion set is
> applied in more than one place, the places share one predicate rather than repeating the
> condition — a repeated condition is how the second instance of this defect happened.
>
> **This ruling is about where a rule applies, not what any rule excludes.** It creates no
> exclusion and narrows none; it forecloses the reading that a pipeline-stage exclusion leaves
> embed-side aggregation unbound.

*Provenance: HALT-DUES brief (`halt-dues-brief.md`), sha256 `bc011950ed541b80b5bf12da062f4ead8fd6551e307e591fc77a02410dc895cc` (revision 2), lines 66–86; ratified by Ishan 2026-08-07 (relay 30). In force generally — governs any consumer that aggregates rows, both embeds and any future surface. Cited by reference C5.8.*

### PS-95 — dues transfers are excluded from all totals, retained in the substrate, and disclosed by magnitude

> ## PS-95 — Dues transfers are excluded from all totals, retained in the substrate, and disclosed by magnitude
>
> **The rule.** Transfers of member dues between political committees are excluded from every
> published total, on every surface, wherever the figure is computed. PS-94 governs the *where*;
> this ruling states the *what*.
>
> **Retention is part of the rule, not a side effect.** Dues rows are **kept** in the substrate
> and **typed distinctly** so consumers can exclude them — that is the stated design intent at
> `ingest_ie.py`'s dues-typing region. Retention and exclusion are one rule: a future lane must
> not "clean up" by dropping the rows, and a consumer must not treat their presence as licence to
> include them.
>
> **Provenance.** The rule was ratified as **rule (c) of the HALT-FW-1 firewall set**,
> pre-register, and was **never transcribed** when the register was established — verified as
> holding at FW-1's G0.4, archive `A-fw1`. It governed published figures for the whole interval
> in which it had no text of record. This entry ends that.
>
> **Disclosure by magnitude.** Because the exclusion removes a class of money from every total, a
> surface displaying those totals **states that the exclusion exists and states its magnitude in
> that dataset.** A rule that silently removes money from published figures is indistinguishable
> to a reader from money that was never there.
>
> **The flag is not the exclusion.** Where an editorial flag marks the excluded class, the flag's
> cross-tab row is subject to the exclusion like any other total and renders zero. **The row
> remains rendered**: its zero is informative, and the flag's coextension with the excluded class
> is an editorial contingency rather than a definition — a flagged row that ever renders non-zero
> is a signal worth preserving the ability to see.

*Provenance: HALT-DUES stop resolution (`halt-dues-resolution.md`), sha256 `5fb6766bb6c654ca06c8b6d3f9fe29a1747441cfabf3ae1673bd5ae5b2642a97`, lines 38–64; subject ratified by Ishan 2026-08-07, transcription gated on the rule (c) extraction per the resolution §1. **The gate's branch 2 fired: this is FRESH AUTHORING.** The pre-register rule was verified as HOLDING at FW-1's G0.4 (archive `A-fw1`, `43dc9f2b…`) but was never STATED in its own words there or anywhere on the executor's machine — A-fw1's verbatim carriage is its census heading "IE-dues exclusion (rule c) holds (done)" plus the mechanism sites; the design-intent prose lives at `ingest_ie.py`'s dues-typing region. The planner's clauses above are therefore the rule's first text of record, per the same honesty PS-93 applied to the 2011 cutoff. Cited by reference C5.8.*


### PS-96 — un-keyed money: a figure grouped on a key reports only money carrying that key, and discloses the residual

> **The class.** Money may be present in a figure's subject and still lack the key that figure is
> grouped on. An un-itemized roll-up row carries no donor identity, so a figure grouped by donor has
> no row to place it on — the same reason a row with no ward is absent from a per-ward breakdown.
> This is what grouping by an absent field does. It is **not** an exclusion, and PS-96 is not an
> exclusion rule.
>
> **The classifying test, so the next case is not re-litigated: does the money leave the top-line
> total?** Money that leaves every total is out of subject and is governed as an exclusion (PS-93,
> PS-95, and PS-94's binding of an exclusion to every displayed figure). Money that stays in the
> total but drops out of a keyed breakdown is un-keyed and is governed here. **Citing PS-94 or PS-76
> as authority for this ruling is malformed** — PS-94 governs exclusion sets, and PS-76 governs guard
> removal, neither of which this is.
>
> **The convention of record.** Figures grouped on donor identity — the pipeline's donor-grain
> rollups, the council correlation index, the editor's cluster-preview totals, and the reconcile
> compare — omit rows and donors that carry no donor identity. Figures at committee or candidate
> grain count the same money as real received money, because at that grain no key is missing. Both
> halves are correct. The split is not a defect.
>
> **The residual-disclosure obligation.** A figure that omits un-keyed money must disclose the
> residual. The omission is invisible in the figure itself, so a reader who cannot see the residual
> cannot reconcile what they are shown with the total they were given. This is PS-95's
> rendered-row principle applied to a different cause: the disclosure remains rendered because its
> presence, and its size, are what the reader needs.
>
> **Named as this ruling's one standing non-conformance:** the council alder profile counts un-keyed
> money in its headline while the line that disclosed it was removed at HALT-MIG-1. The headline is
> correct; the missing disclosure is the defect. **Dropping the rows from the headline is not the
> repair** — it would under-report real received money. The repair is to restore the disclosure, and
> REPAIR-AGG-1 owns it.
>
> **The carve, and it is the boundary of the class.** *Structurally* un-keyed money — a key that does
> not exist by construction — is the class. A key that **should have resolved and did not** is not in
> the class and must fail loudly rather than be silently omitted. The two cases are indistinguishable
> in the pipeline's current control flow, which is why this ruling lands with a referential-integrity
> assertion rather than only a sentence.
>
> **Detection.** The class is asserted absent at build time, class-level, per artifact, under a
> failure name carrying this ruling's id. The predicate list is the **detection surface, not the
> class definition**: it names how un-keyed rows are recognised in today's bytes and is expected to
> change as the substrate does. A future reader must not read the list as the rule.
>
> **Dormant at authoring, written for the wake.** No such row exists in either artifact at this
> vintage and no code mints one; the class returns only by a data-source change. Every clause above
> therefore governs zero rows today. That is the point: this convention governed published figures
> for the project's life with no text of record, and it could not announce itself through a wrong
> figure because no row existed to distort.

*Provenance: LEDGER-0 G3 authorization, sha256 `5017136c6b86b5ff5f847b6de7331faed4c8ed1c171e927913e60cd7dd4ee60a`; ratified by Ishan 2026-08-07. Fresh authoring — no prior record states this rule in its own words; the convention was read from bytes at `ledger-0-g0-report.md` §1 (`39f5f5bc…`) and confirmed at `ledger-0-g2-report.md` §4.2/§4.3/§4.5 (`f63e9a84…`). Framing ratified as R3 (`ledger-0-g1-ratification-rev3.md`, `ed4aac0f…`); the carve's mechanism is D15(b), reasoning at `ledger-0-g3-package-part1.md` §1 (`911398da…`). Dormancy, the per-figure site map, the four predicates, and the seam analysis are measurements and cite those reports per PS-38 and D12, with collection scope named at each. Partial pre-existing coverage: the `[PERSON/D14]` gate check asserts the person surface's career total against `by_person.direct.total` and therefore fails loudly on un-keyed rows for **linked persons only** — not council, not unlinked candidates; it is not the general guard. Known limitation of the detection surface: `ingest.py:518-521` records a retired convention carrying the small-dollar aggregate donor under a `_`-prefixed donor id, with no live code testing the prefix; a data-source change restoring that id convention without restoring the type or flag would not be seen by the predicate list. Seam 2 (`build_rollups.py:188` drops on the row flag and never consults donor type) publishes no dollar on any reader-facing surface at this vintage — its money fields are read only by two dev-tool console oracles — so its grain question falls due the day any consumer reads them.*

### PS-97 — Donor Merges is deprecated: a destructive unification mechanism, retired rather than reformed

> **The mechanism.** A Donor Merges row names an alias donor id and a canonical one. Applying it
> rewrites every matching contribution row's `donor_id` **in place**, folds the alias's editorial
> metadata into the canonical donor, records the alias's *name* in `aka`, and **deletes the alias
> donor record**.
>
> **Why it is retired rather than reformed.** The mechanism is destructive in a way the substrate
> cannot undo. No artifact carries a per-row filed-name field, so once a row's `donor_id` has been
> rewritten the dollar can no longer be traced to the spelling it was filed under. `aka` retains
> the alias's name as an unordered set, not row-linked, and no surface renders it. **A merge is
> therefore irreversible from artifact bytes** — only the Sheet row records that it happened.
>
> **The alias-not-rewrite ruling does not reach it.** C4.4's "the minted donor id is never
> rewritten — aliasing, not rewriting" governs `slug_aliases`, the uniqueness-gated matcher.
> Merges are its destructive sibling and carry the opposite property. The two have been conflated
> in prior records; they are distinct mechanisms and the distinction is load-bearing.
>
> **Ruled: no merge row is ever added.** `apply_merges` is removed along with its call site rather
> than disabled — a dead code path guarding a destructive mechanism is a rule requiring care, and
> removal is the structure. The tab is **not** deleted from the Sheet: a guarded empty tab is the
> honest state, because deleting it would make a future re-add invisible. A sync that finds any row
> in it fails loudly, naming this ruling.
>
> **The interim state, named so it reads as chosen rather than overlooked.** After deprecation,
> the council side's only editor-reachable mechanism for spelling variants is **clusters** —
> `slug_aliases` is machine-derived, has no Sheet column, and is guarded to the elections chain. A
> live near-identical pair stays two donors, clustered where editorially desired, kept visible by
> the near-duplicate report. Extending alias machinery to council, or making it Sheet-editable,
> **banks to SHEET-SCHEMA-1**, whose before-editor-two gate is the right forcing point for a schema
> question.
>
> **Recorded with the ruling:** the mechanism had never been used — the tab carried no data rows at
> the first read of record, and none at any read since.

*Provenance: REFRESH-1 G3 authorization (`refresh-1-g3-authorization.md`), sha256 `0b5e43d19c26abb9360d4e49624653fe384cf71148d7e3db1893b96e928739bf`, §COMMIT 1; ratified by Ishan 2026-08-07 (D1, rev-2 ratification record `08228a3f…`). **Fresh authoring** — no prior record states this rule in its own words; the mechanism reads are measured at `refresh-1-g2-report.md` §2b of the G0 report (`338dbe68…`) and the G2 report (`987fd58f…`) §Custody/§2, with the anchors `sync_overrides.apply_merges` and the Donor Overrides tab reader named there. The interim-state clause follows the G1 review's §A2 finding (`c1a04f00…`). Zero-use and the tab's row count are measurements and cite those reports per PS-38 and D12.*

### PS-98 — capture-first is standing protocol: the baseline capture gates packet issuance

> **The rule.** Where a lane will change a deployed surface, the **pre-change capture of that
> surface is a step the packet's existence depends on** — not a step someone remembers. The packet
> is not issued until the baseline capture exists and is hashed.
>
> **Why it is structural rather than procedural.** Capture-first was attempted repeatedly as a
> remembered step and failed each time; it succeeded the first time it gated issuance. A step that
> depends on recall fails at exactly the moment recall is most loaded — the moment a lane is being
> packaged and its author is holding everything else.
>
> **What it buys, stated so the cost is understood as purchase rather than overhead.** A pre-state
> **proven rather than reconstructed**. Without it, a post-change verification can only compare
> against what the record *claims* the surface was; with it, drift that predates the lane is
> separable from drift the lane caused — and the two have been confused before.

> **Amendment (MUNI-ENABLE-1 lane close, 2026-08-13).** PS-98's comparison rule — hash
> `capture + "\n"` — assumed the clipboard round-trip always strips the file's final newline.
> Measured false at this lane's paste: the pre-paste capture of the school-board elections block
> ended `3e` (newline stripped) and the post-paste capture of the same block, same clipboard,
> ended `0a` (newline retained). Appending unconditionally therefore manufactures a one-byte
> difference whenever the newline survived, producing a false mismatch. Ruled: the comparison
> normalizes both sides to exactly one trailing newline, then compares. Both captures at this
> lane's paste match cleanly under the corrected rule (pre `73a4b6ab…`, post `a94c9f5c…`). The
> failure direction is benign — a false mismatch halts rather than vouches — but the rule was
> correct by luck, not by construction.

*Provenance: REFRESH-1 G3 authorization, sha256 `0b5e43d1…` (full sha at §PS-97), §COMMIT 1; ratified by Ishan 2026-08-07. **Fresh authoring**, promoting a recommendation queued since REPAIR-AGG-1. The attempt history (the run that succeeded against the prior failures) is a historical finding and is cited to handover rev I's lessons section rather than restated here, per PS-34/PS-38. Closes the ledger item that carried the recommendation.*

*Provenance, amendment (the comparison normalizes both sides to one trailing newline): `PS-98-amendment-proposed-2026-08-13.md`, sha256 `76d27cb574f43206511138dc869863d38f7e5105e66c57d93e62d813519957ad`, 1,292 B / 19 L, the text below the `---`, lines 10–19, transcribed verbatim; **the source file predates ratification and self-describes as "Ratification status: pending Ishan"** — ratification occurred in relay 2026-08-13, after the file was written, and the file's own terms make it the transcription source once ratified. Recorded that way rather than silently, so a reader finding the file later does not read "pending" as the amendment's status. Recorded under the PS-93 pattern: PS-98's pre-amendment text is unaltered, including the sentence the amendment corrects, because transcription is never harmonization and an amendment says what now governs rather than editing the superseded clause away. The measurements it rests on are the MUNI-ENABLE-1 lane-close paste captures, cited per PS-38: pre `73a4b6ab…` (191,350 B, newline stripped), post `a94c9f5c…` (199,559 B, newline retained), both matching the repo file under the corrected rule. The defect was found by the false mismatch it produced, not by review of the rule.*

### PS-99 — the votes family is single-source: every published position comes from the vote ingest

> **The votes family is single-source: every published position comes from the vote ingest.** The
> hand-entry mechanism is **retired** — no position enters the artifact by hand, and artifact
> content that exists only by hand-entry is **removed**, not legitimized. Consequence, stated so it
> is chosen knowingly: a vote absent from the ingest source is absent from the tool until the source
> carries it. This is the Donor-Merges deprecation pattern applied to the votes family, and it is
> what makes the school-board variant (Sheet-tab ingest, same single-source shape) a clean second
> client rather than a second exception.

*Provenance: REFRESH-1 G1 ratification record, revision 2 (`refresh-1-g1-ratification-rev2.md`), sha256 `08228a3f3e146269f763ffe1c96786693f6cb5dc743669f2b1bd9ee99e429ee1`, §"THE SINGLE-SOURCE RULING", lines 32–38, transcribed verbatim; ratified by Ishan 2026-08-07 after observing that the inverted legacy label appears nowhere in the editorial Sheet. Id allocated at the G3 relay (`0b5e43d1…` §COMMIT 1) rather than at issue, so the allocation is checked rather than assumed. Governs D2 and D6. The removal's magnitude on the surface losing an unreferenced vote is a measurement and is cited to the G2 report (`987fd58f…`) §2.4 per PS-38.*

> **PS-99, amended 2026-12-19 (CLERK-1): the City Clerk's record, and public letters.** The text
> above is not rewritten. The vote ingest keeps DataMade's release as its base, and two sourced
> supplements join it, each sealed, linked and read from the editorial Sheet with a read-only
> credential.
>
> (i) **The City Clerk's roll call decides who voted how.** The source is the Clerk's published
> Attendance and Divided Roll Call Vote report. Where DataMade's release is missing a divided vote,
> the Clerk's roll supplies it; where the release carries the vote and any ward differs, the Clerk's
> roll replaces it. The report governs even where the Clerk's website differs. The exception is a
> vote where the report itself appears to be in error: Ishan rules it by name, and the website's
> record is entered and linked instead. A vote enters only if it has one row for each of the 50
> wards and its counts equal the Clerk's tally, and the page marks it as from the City Clerk's
> record. This supplement holds only votes with at least one nay.
>
> (ii) **A public sign-on letter is a position, not a vote.** It is kept out of every vote count and
> every ranking drawn from votes. Not signing is not a position: a non-signer reads "Did not sign"
> only where the letter was open to the whole Council, and "NA" otherwise.
>
> Nothing enters either supplement except from its sealed source. Votes ruled by name on 2026-12-19:
> O2026-0022535 and R2026-0025460 are entered from the website. SO2025-0021719, Or2023-0001338 and
> O2024-0009956 stay as DataMade's release carries them, because the report's ward rows disagree with
> press accounts (the first) or with the report's own printed tally (the other two).

*Provenance (PS-99, amended): rulings 70a, CR-1 to CR-25 and REF5-1, given by Ishan in chat 2026-11-18 and 2026-12-19; this text ratified by Ishan in chat before the commit that carries it.*

### PS-100 — a check's name is scoped to what its body asserts

> **A check's name is scoped to what its body asserts.** Where a name claims more than the body
> verifies, **the name is the defect**: either the name is rewritten to the body's actual subject, or
> the body is extended to the name's claim, **in the same commit**. A check whose name over-reads its
> body is a **vacuity even when the check itself is correct and passing** — it reports coverage that
> does not exist, and the gap it conceals is invisible precisely because the line is green.

*Provenance: HALT-A SBFIN-5 authorization, revision B (`HALT-A-SBFIN-5-revB.md`), sha256 `62bd537a020fbe2e2a4833d98611d98103a1e191fb5a9326002d5d3b0b388864`, §P3 item 19, transcribed verbatim; ratified by Ishan 2026-08-10, id allocated 2026-08-11 at this transcription. Phrased at class rather than instance per PS-94. The occasion was `[SBF4/CHROME] "the in-modal row matches the council's card idiom"`, whose body read `border-radius`, `padding`, `margin-bottom` and a `border` regex — the card's skin — while the council's row was a two-column grid and this tool's was not, so four layout declarations differed under a green check; the occasion is not the subject. Discharged at SBFIN-5 A by extending that body rather than narrowing the name, the option the ruling prefers where the missing subject is real and in scope. Distinct from PS-73, which governs whether a documented claim is checked at all; PS-100 governs whether a check's name reports its own reach.*

### PS-101 — the disclosure obligation attaches even where the excluded magnitude is $0.00

> PS-95's disclosure obligation attaches even where the excluded magnitude is **$0.00**

*Provenance: handover rev P (`handover-2026-08-12-revP-rev2.md`), sha256 `a5de139e6d52f852c29fcbbaa49c9869c80bc8bdf4c4bf7a3bf11f42b2743f3a`, 36,541 B / 561 L, §"Decisions this arc — fourteen, of which four moved", line 315 — the decision cell of the D-11 row — transcribed verbatim; ratified by Ishan in relay during the SBFIN-5 / RECONCILE-2 arc, cited to 2026-08-12 per the MUNI-ENABLE-1 lane brief (`d1044b23f88fd3115fd9d740ea6b8c16c61d376cf8b9815eec11c0de9ba8e7a3`) §G1; rev P states no per-decision ratification date. Rev P's status cell reads **RATIFIED — not transcribed**. Id allocated at this transcription. The banked source is a decisions-table cell, so the quoted text is a single clause rather than a ruling paragraph; per this register's form note transcription is never harmonization, and the clause stands as banked rather than being expanded into prose the source does not carry. Extends PS-95's disclosure obligation to the zero-magnitude case. Until this entry rev P was the sole record of this text, an exposure rev P stated at its own open ledger item 0 and this transcription discharges.*

### PS-102 — PS-96's school-board obligation is already discharged by the ratified thinness string

> PS-96's obligation on the school-board surface is already discharged by the ratified thinness string `[SBF/STATE]` asserts

*Provenance: handover rev P (`handover-2026-08-12-revP-rev2.md`), sha256 `a5de139e6d52f852c29fcbbaa49c9869c80bc8bdf4c4bf7a3bf11f42b2743f3a`, §"Decisions this arc — fourteen, of which four moved", line 316 — the decision cell of the D-12 row — transcribed verbatim; ratified by Ishan in relay during the SBFIN-5 / RECONCILE-2 arc, cited to 2026-08-12 per the MUNI-ENABLE-1 lane brief §G1; rev P states no per-decision ratification date. Rev P's status cell reads **RATIFIED — not transcribed**. Id allocated at this transcription. A finding that an existing mechanism already satisfies PS-96 on this surface, not a new obligation — recorded because the finding is what prevents a redundant second disclosure being built. Source is a decisions-table cell; the clause stands as banked. Bears on PS-96.*

### PS-103 — the known-gaps ledger extends by a second entry class rather than retreating from the completeness claim

> extend the known-gaps ledger with a **second entry class** rather than retreating from the completeness claim

*Provenance: handover rev P (`handover-2026-08-12-revP-rev2.md`), sha256 `a5de139e6d52f852c29fcbbaa49c9869c80bc8bdf4c4bf7a3bf11f42b2743f3a`, §"Decisions this arc — fourteen, of which four moved", line 317 — the decision cell of the D-13(a) row — transcribed verbatim; ratified by Ishan in relay during the SBFIN-5 / RECONCILE-2 arc, cited to 2026-08-12 per the MUNI-ENABLE-1 lane brief §G1; rev P states no per-decision ratification date. Rev P's status cell reads **RATIFIED, shipped — not transcribed**, so the decision was already implemented when this entry was written. Id allocated at this transcription. The label (a) is the source's, marking the ratified option among those put; the alternatives are not recorded in rev P and are therefore not recoverable from this entry. Source is a decisions-table cell; the clause stands as banked.*

### PS-104 — ledger entries state the two exports and do not characterize SBE's conduct

> ledger entries state the two exports; **do not characterize SBE's conduct**

*Provenance: handover rev P (`handover-2026-08-12-revP-rev2.md`), sha256 `a5de139e6d52f852c29fcbbaa49c9869c80bc8bdf4c4bf7a3bf11f42b2743f3a`, §"Decisions this arc — fourteen, of which four moved", line 318 — the decision cell of the D-14 row — transcribed verbatim; ratified by Ishan in relay during the SBFIN-5 / RECONCILE-2 arc, cited to 2026-08-12 per the MUNI-ENABLE-1 lane brief §G1; rev P states no per-decision ratification date. Rev P's status cell reads **RATIFIED, shipped — not transcribed**, so the decision was already implemented when this entry was written. Id allocated at this transcription. A published-copy constraint on the known-gaps ledger PS-103 extends: the entry reports what the two exports say, and attributes no intent, error or fault to the source agency. Source is a decisions-table cell; the clause stands as banked.*

### PS-105 — City Council and Mayoral elections are delivered as three arcs

> - **D-15.** City Council and Mayoral elections are delivered as **three arcs**: (1) municipal office code enablement (this lane), (2) council data authoring, (3) mayoral data authoring. Data arcs are calendar-gated on 2027 filing activity reaching SBE.

*Provenance: MUNI-ENABLE-1 lane brief (`lane-brief-MUNI-ENABLE-1-2026-08-12.md`), sha256 `d1044b23f88fd3115fd9d740ea6b8c16c61d376cf8b9815eec11c0de9ba8e7a3`, 10,339 B / 162 L, §"Ratified decisions this lane implements or records", the D-15 bullet, transcribed verbatim; ratified by Ishan in relay 2026-08-12. Id allocated at this transcription. "This lane" in the quoted text is MUNI-ENABLE-1, the lane whose brief banked it. The calendar gate is a dependency on external filing activity, not a schedule: the measurement it rests on is that 2027 municipal finance is absent from the current bulk vintage, cited to the ELECTIONS-SCOPE-1 probe report (`ddcddee2612d1f28b9329923c448c3e30604f7eaf9239c0cdf80c1b3c55cf2e7`) §P4 per PS-38. Until this entry the lane brief was the sole record of this text.*

### PS-106 — page topology is three pages, one per election

> - **D-16.** Page topology is **three pages**, one per election, each with its own URL. `build_embed.js` gains an office parameter and emits one inlined file per office.

*Provenance: MUNI-ENABLE-1 lane brief (`lane-brief-MUNI-ENABLE-1-2026-08-12.md`), sha256 `d1044b23f88fd3115fd9d740ea6b8c16c61d376cf8b9815eec11c0de9ba8e7a3`, §"Ratified decisions this lane implements or records", the D-16 bullet, transcribed verbatim; ratified by Ishan in relay 2026-08-12. Id allocated at this transcription. A display decision in the PS-88 sense, given an id here because the lane brief allocated one rather than routing it to the id-less section. It resolves the one-page-versus-three question the ELECTIONS-SCOPE-1 probe measured without deciding; the measured facts it was ratified against — that the emitted payload is already office-invariant and that `build_embed.js` carries no parameterization point for the mount attribute — are cited to that report (`ddcddee2612d1f28b9329923c448c3e30604f7eaf9239c0cdf80c1b3c55cf2e7`) §"Facts bearing on page topology" per PS-38. Until this entry the lane brief was the sole record of this text.*

### PS-107 — code before data: no municipal committee id before officeType() and ELECTION_WINDOWS carry municipal support

> - **D-17.** **Code before data:** no municipal (`city_council` or `mayor`) committee id is authored into any local registry — `race-map.json`, `council-data.json`, `election-data.json`, or any successor registry — before `officeType()` and `ELECTION_WINDOWS` carry municipal support. Scope is the class of registries, not any one file (PS-94). Rationale, measured: `requireWin()`'s throw is latent and gated solely on `committee_id` being null (report, P1.1).

*Provenance: MUNI-ENABLE-1 lane brief (`lane-brief-MUNI-ENABLE-1-2026-08-12.md`), sha256 `d1044b23f88fd3115fd9d740ea6b8c16c61d376cf8b9815eec11c0de9ba8e7a3`, §"Ratified decisions this lane implements or records", the D-17 bullet, transcribed verbatim; ratified by Ishan in relay 2026-08-12. Id allocated at this transcription. "(report, P1.1)" in the quoted text is the ELECTIONS-SCOPE-1 probe report (`ddcddee2612d1f28b9329923c448c3e30604f7eaf9239c0cdf80c1b3c55cf2e7`), whose P1.1 measured the throw and its guard; the citation is the source's own and is resolved here rather than rewritten, per PS-38 and this register's rule that transcription is never harmonization. The named registries are instances of the governed class, not its definition — the class scoping is the ruling's own, taken per PS-94. Until this entry the lane brief was the sole record of this text.*

### PS-108 — the office-type table replaces the prefix test, in both languages, under one drift oracle

> ## D-18 — `officeType` replacement: one table shape, two languages, one drift oracle
>
> **Spec.** Replace the prefix test with an eight-token table mapping both keyspaces the G2 report
> measured (item 1.5):
>
> ```
> school_board → school_board        city_council → municipal
> school_board_president → school_board    alderperson → municipal
> school_board_member → school_board       mayor → municipal
>                                          city_clerk → municipal
>                                          city_treasurer → municipal
> ```
>
> `city_clerk` / `city_treasurer` are included: their races exist in the artifact, are reachable
> from no page (`OFFICE_RACE_OFFICES` intentionally unmapped), and excluding them would recreate
> the null-collapse for two races if either ever carries finance.
>
> **Sites.** Two of the three move in this lane: `data.js` `officeType()` and `build_rollups.py`
> `_office_type()`, same table in each language. They cannot share one predicate across languages
> (PS-94's preference), so they share one **oracle**: the gate fixture that already pins
> window-value drift is extended to pin office-type-table drift between the two — a structural
> catch, per the fixture's own stated design. The third site, `ingest_ie.py:160`, is **explicitly
> out of scope**: its exact-only matching for ward/mayor is deliberate per its own comment, its
> subject is IE target matching, and it routes to the data arcs (arcs 2 and 3 of PS-105).
>
> **Recommendation: ratify as specified.** Alternative rejected: a page-office-only table —
> measured to break `raceWin` and `resolvePersonRef` (G2 item 1.5).

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-18 — `officeType` replacement: one table shape, two languages, one drift oracle", lines 15–41, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. A scope clarification was taken after ratification and is part of the complete ratified record: this decision's inclusion of `city_clerk` and `city_treasurer` is **tables only** — both races remain reachable from no page, by design, and no page mapping changes in this lane. Until this entry the package file was the sole record of this text.*

### PS-109 — MUNI-ENABLE-1 is the F4 lane PS-79(c) scoped out to

> ## D-19 — MUNI-ENABLE-1 is the F4 lane PS-79(c) scoped out to
>
> PS-79(c), verbatim from the register: *"F4's municipal key is NOT fixed here — ratified as scoped
> out… F4's own lane adds the key and fixes the silent degradation in `build_rollups.py`. Flagged
> so the failure is chosen, not discovered."* This lane's subject is municipal enablement; it is
> the natural F4 lane. Declaring it so means this lane: (a) adds the `municipal` key to
> `election-windows.json` (values per D-20), and (b) fixes `build_rollups.py:143–144` so a missing
> or corrupt windows file is an **error, never `windows={}`** — PS-79/B1 ("a missing window is an
> error, never an empty filter") applied at the Python site that currently violates its shape.
>
> **Recommendation: ratify.** Alternative: leave (b) to yet another lane — but that leaves B1
> enforced in JS and silently violated in Python through the very arc that makes municipal windows
> real.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-19 — MUNI-ENABLE-1 is the F4 lane PS-79(c) scoped out to", lines 43–55, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

### PS-110 — municipal window values

> ## D-20 — Municipal window values
>
> **Spec**, in all three sites the report counted (the `data.js` object, the JSON array, the gate
> fixture — updated in one commit, since the fixture exists to fail on their drift):
>
> ```
> municipal / '2027':  start: '2023-05-15'   end: '2027-12-31'   label: '2027'  (JSON only)
> ```
>
> **Rationale.** `start` is the 2027 council-era boundary from the repo's own `CYCLES` table
> (2023-05-15 → 2027-05-17, election 2027-02-23, runoff 2027-04-06 — G2/P4 measurements). The
> school-board idiom of `start: null` is **rejected for municipal** on a measured ground: council
> incumbent committees carry receipts to 1999 (119,785 rows), and an open-past start would pour up
> to sixteen years of receipts into a single "2027" figure — a coverage misstatement PS-93's
> every-figure-states-what-it-covers clause exists to prevent. School board's open start was
> harmless only because no committee predated the tool's subject. `end: '2027-12-31'` follows the
> school-board year-end idiom and captures post-runoff wind-down filings; the alternative
> `2027-05-17` (cycle end) is stated for the record.
>
> **Also recorded, not proposed:** whether a `'2023'` municipal window should ever exist (2023
> aldermanic IE measured at $3.51M) is a **data-arc scope question**; the tool's municipal masthead
> copy says 2027, and this lane adds nothing before it.
>
> **Bucketer-order note:** the two bucketers' iteration-order divergence (G2 item 1.3) remains
> immaterial — the proposed window is disjoint from all school-board windows and is the sole
> municipal entry.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-20 — Municipal window values", lines 57–82, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

### PS-111 — replacement copy for the office-specific display strings

> ## D-21 — Replacement copy for strings (i), (ii), (iii)
>
> Drafted with the register text in context; exact strings for ratification. The shipped
> school-board strings stay **byte-identical** in every case — nothing already ratified is
> reworded.
>
> **(i) Browse-donors framing (`render.js:1066`)** — the office-specific phrase generalizes;
> "in these races" already scopes the sentence:
>
> > Everyone who gave to a candidate or funded an independent-expenditure committee in these
> > races, by affiliation.
>
> One string for all offices. Alternative (a per-office adjective table) adds machinery to restore
> a word the sentence does not need.
>
> **(ii) Race-filter default (`render.js:1102`)** — per-office, following SCOPE-UI B2's ratified
> name-the-body reasoning:
>
> > school_board: `All school-board races`  (unchanged, byte-identical)
> > city_council: `All City Council races`
> > mayor: `All mayoral races`
>
> **(iii) Person-modal section header (`render.js:643`)** — per-office-**type** election noun,
> following SCOPE-UI B3's ratified prose pattern ("the 2024 school board election"; the 2027
> election's entity is *municipal*, not any one office):
>
> > school_board type: `{year} school board election — {raceLabel}`  (unchanged)
> > municipal type:   `{year} municipal election — {raceLabel}`
>
> Rendered example, from the report's own counterfactual frame: "2027 municipal election — Ward 1".

> **Amendment (MUNI-ENABLE-1 G5, 2026-08-12).** PS-111's preamble and its item (i) cannot both
> hold — item (i)'s office-neutral string rewords the shipped framing sentence. Ruled: item (i)
> governs; the preamble's byte-identity sentence is over-broad as to (i) and accurate as to (ii)
> and (iii). The framing change is the lane's one reader-visible school-board copy change and
> rides the lane-close paste. The contradiction was planner drafting error 90.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-21 — Replacement copy for strings (i), (ii), (iii)", lines 84–113, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

*Provenance, amendment (item (i) governs; the preamble is over-broad as to it): `PS-111-amendment-ratified-2026-08-12.md`, sha256 `40724273cb1214ae6f7675d6853d4d880712019e4df4d84a2994a221a9af010f`, 739 B / 13 L, the text below the `---`, lines 9–13, transcribed verbatim; ratified by Ishan in relay 2026-08-12, the same relay that ruled the contradiction. The amendment is recorded under the PS-93 pattern: PS-111's pre-amendment text is unaltered, and the preamble it qualifies still reads as banked, because transcription is never harmonization — the amendment says which clause governs rather than editing the losing one away. The contradiction it resolves was found at G5 while implementing item (i) and is planner drafting error 90. Its consequence is carried in the arc: the framing change is the lane's one reader-visible school-board copy change and rides the lane-close paste.*

### PS-112 — the methodology view is gated on office readiness, not drafted ahead of its data

> ## D-22 — Methodology: gate it, don't draft it
>
> String (iv) is the highest-exposure finding: the Methodology view renders **before** the
> readiness test, so under PS-106 the council and mayor pages would each ship a methodology
> stating the tool tracks *school board* elections (measured: all three offices render it today).
>
> **Spec:** route the methodology branch through office readiness — an office without a ratified
> methodology renders coming-soon on that tab like every other tab. School-board methodology bytes
> unchanged. **The obligation this creates is stated now so it is chosen, not discovered:** each
> data arc (council, mayor) must ship a ratified municipal methodology before its office goes
> live, and that obligation is carried onto those arcs' briefs.
>
> **Recommendation: ratify the gate.** Alternative — drafting a municipal methodology now — is
> rejected: it would describe a tool state that does not exist (no data, no committee ids), and
> reader-facing copy describing nothing is the errors-78–84 shape waiting to happen. The gate
> converts the wrong-methodology state from a copy hazard into an impossibility.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-22 — Methodology: gate it, don't draft it", lines 115–130, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

> At `### PS-112 — the methodology view is gated on office readiness, not drafted ahead
> of its data`, the rejected-alternative sentence, which reads pre-amendment, byte for
> byte:
>
> > **Recommendation: ratify the gate.** Alternative — drafting a municipal methodology now — is
> > rejected: it would describe a tool state that does not exist (no data, no committee ids), and
> > reader-facing copy describing nothing is the errors-78–84 shape waiting to happen. The gate
> > converts the wrong-methodology state from a copy hazard into an impossibility.
>
> is amended so that the rejection is read against its own premise: that premise — no
> data, no committee ids, and no mechanism to render figures from artifacts — was
> retired in part by ELEC-IDENTITY-1 (fifty derived council committee ids) and
> ELEC-FIGURE-1 (figures render from the artifact, never live in copy). **The spec is
> unchanged and still governs**: the gate stands, and each office ships a ratified
> methodology before it goes live. ELEC-METH-1 (open ledger 31, Ishan's ratified
> sequencing) discharges the authoring half of that obligation ahead of the data arcs;
> the gate is what makes early authoring safe, because ratified text renders nowhere
> until an office is enlisted. The rejection is not deleted and is not wrong for its
> moment; it does not bar this lane's authoring.
>
> The index and the pre-amendment text above are a paired pointer under PS-129: the
> sentence's opening phrase is measured to occur exactly once in the register at
> drafting [planner measurement against `24c68834…`], and the located text at
> transcription is checked byte for byte against the quoted block above under a
> normalization applied to both sides and stated; a mismatch halts, and neither half is
> corrected against the other by anyone but Ishan, in a new revision. The amendment
> carries no id (PS-93 pattern) and transcribes as an amendment block against the
> existing entry, which is not rewritten.

*Provenance, amendment (the rejected alternative read against its own retired premise): ELEC-METH-1 ratification package, revision 1 (`ELEC-METH-1-ratification-package-rev1.md`), sha256 `97423e822fbf148d4c689fc72355429430e95895b34abdaefce6dc3edb582845`, 11,481 B / 180 L, region R3, lines 74–101, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in relay 2026-08-19 as drafted. Recorded under the PS-93 pattern: no id is allocated, the next free numbered id is untouched, and PS-112's pre-amendment text stands unaltered above, because transcription is never harmonization and an amendment says what now governs rather than editing the superseded reading away. **The paired pointer was checked at the moment of use under PS-129, not at drafting:** the armed opening phrase `Alternative — drafting a municipal methodology now` was measured — not assumed — to occur exactly once in the register, inside this entry; the located block was compared byte for byte against the package's quoted pre-amendment text under a normalization applied to both sides and stated here, namely strip exactly the package's outer `> ` quoting level, the register's own `> ` markers being part of the compared text on both sides and no other change; and both sides were asserted non-empty before equality was asserted, so the comparison cannot pass vacuously. Result: 365 characters on each side, byte-identical, no further normalization required.*

### PS-113 — the municipal body label is accepted as dormant rather than split per office

> ## D-23 — `OFFICE_BODY_LABEL.municipal = 'Municipal'`; the shared label is accepted as dormant
>
> `city_council` and `mayor` sharing one office type yields the identical selector label
> ("2027 Municipal") on both pages — and the selector **renders on neither** until a second
> municipal election exists (`options.length >= 2`, confirmed twice in G2 item 4). The label is
> dormant for years. **Recommendation:** accept it, record the dormancy, and bank "distinguish
> municipal selector labels per office" for whenever a 2031 window is authored. The alternative
> (per-office types duplicating identical window dates) buys an invisible string with a real drift
> surface.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-23 — `OFFICE_BODY_LABEL.municipal = 'Municipal'`; the shared label is accepted as dormant", lines 132–140, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

### PS-114 — municipal race ordering brings the grouped view into agreement with the nav

> ## D-24 — `raceOrderKey` municipal ordering
>
> Only `spendByCandidateGrouped` uses it; nav ordering (`byRaceOrder`) is already correct —
> citywide first, wards ascending. **Spec:** extend `raceOrderKey`'s named-id handling so the
> grouped view matches the nav's shape: citywide trio first, ordered **mayor, city clerk, city
> treasurer**, then wards by number; school-board behavior unchanged. Per PS-86's second block, no
> new ordering convention is invented — the grouped view is brought into agreement with the
> measured nav order, and the trio's internal order (ballot prominence) is the one new fact,
> ratified here. A fixture case pins nav/grouped agreement for municipal.

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-24 — `raceOrderKey` municipal ordering", lines 142–150, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. A scope clarification was taken after ratification and is part of the complete ratified record: this decision's inclusion of `city_clerk` and `city_treasurer` is **tables only** — both races remain reachable from no page, by design, and no page mapping changes in this lane. Until this entry the package file was the sole record of this text.*

### PS-115 — the person surface is enabled uniformly; no municipal carve-out

> ## D-25 — Person surface: enabled uniformly, no municipal carve-out
>
> The D-18 table naturally lets `resolvePersonRef` resolve municipal ids. Measured consequences
> (G2 item 5): **no in-page person link renders for municipal today** (0 `priorElection`, 0
> `on_current_record`); only the read-only `?person=` deep link reaches the surface; a resolved
> municipal person renders one member section with honest zeros. That is PS-86's "inside the
> frame, absence is information" and PS-89 rev 2's deep-link path behaving as designed, with
> PS-90's IE exclusion untouched. **Recommendation:** no carve-out — adding a municipal exception
> at `data.js:894` would be a new hardcode of exactly the class this lane removes. The synthetic-
> committee-id case stays covered by the D-17/PS-107 guard (now demonstrated at all **three**
> `requireWin` sites, the person-surface site included).

*Provenance: MUNI-ENABLE-1 G2 ratification package (`MUNI-ENABLE-1-G2-ratification-package.md`), sha256 `82230d309cb0d05d340ac9a4e74e188593a65203ebf7ef90213fea6dfd1017f7`, 11,885 B / 201 L, §"D-25 — Person surface: enabled uniformly, no municipal carve-out", lines 152–162, transcribed verbatim; ratified by Ishan in relay 2026-08-12 **as drafted** — the package states nothing was amended. Id allocated at this transcription. Region: the full section as banked, recommendation apparatus included — Ishan ratified the sections as drafted, so the recommendation and its rejected alternative are part of the ratified text rather than a separate advisory layer, and per this register's form note transcription is never harmonization. Until this entry the package file was the sole record of this text.*

### PS-116 — the elections embed fetches on refs/heads/main/, not the bare main fragment

> **D-26.** The elections embed's artifact URLs move from the bare `main/` fragment to
> `refs/heads/main/`, matching the council and school-board embeds. Rationale, carried from D-5:
> `main` resolves against branches and tags, so a tag named `main` would silently repoint every
> fetch; `refs/heads/` is immune. Taken at MUNI-ENABLE-1 G7b — one paste is already owed, and the
> pasted-surface count triples after this lane, so this is the cheapest moment the form will have.
> The D-5 rationale comment rides in-line beside the URL. Discharges open ledger 8.

*Provenance: D-26 proposed text (`D-26-proposed-2026-08-12.md`), sha256 `9b191a207d737c2be4112ad9c0bfd5140918e2ce45834f53d0beb4184744e3f7`, 983 B / 16 L, the text below the `---`, lines 11–16, transcribed verbatim; **the source file predates ratification and self-describes as "Ratification status: pending Ishan"** — ratification occurred in relay 2026-08-12, after the file was written, and the file's own terms make it the transcription source and its sha its identity once ratified. Recorded that way rather than silently: the bytes are the ratified text, but the document around them is a proposal, and a reader finding it later must not read "pending" as the ruling's status. Id allocated at this transcription. Implemented at MUNI-ENABLE-1 G7b (`a1fd2e98`), which also pinned the form on every emission as `[ELECT/URL]`; the premise that council and school board already carried `refs/heads/main/` was verified by reading both before implementing. Discharges rev P open ledger 8. Carries D-5's rationale, which is cited in the text rather than restated here.*

### PS-117 — manifest line counts are `wc -l`; a count that does not reproduce is a manifest defect, never grounds to distrust a matching sha

> Manifest line counts are `wc -l` (newline count), computed identically by planner and
> executor. A stated line count that does not reproduce by `wc -l` from the sha-matched bytes
> is a manifest defect to correct, never grounds to distrust a matching sha — the sha is the
> identity. Ratified by Ishan 2026-08-13.

*Provenance: SBV-PORT-1 ratification package, revision 1 (`SBV-PORT-1-ratification-package-rev1.md`), sha256 `5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, 4,870 B / 81 L, §R1, lines 15–18, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13; the date appears inside the transcribed text as well as here because transcription is verbatim, never harmonized. Id allocated at the SBV-PORT-1 G1 transcription relay against the measured next free id, not at issue. Occasion: the SBV-PORT-1 lane brief (`31fc4055…`) was relayed with a sha but with neither bytes nor lines, and the executor's measurement supplied them.*

### PS-118 — executor memory maintenance is out-of-band and permitted; every instance is reported in the attestation

> Executor-context memory maintenance (compaction, deletion, reorganization of the executor's
> own untracked memory) is out-of-band and permitted during any lane or probe, including
> read-only classes — and every such action is reported in the report's attestation section,
> never only in relay prose. Ratified by Ishan 2026-08-13.

*Provenance: SBV-PORT-1 ratification package, revision 1 (`SBV-PORT-1-ratification-package-rev1.md`), sha256 `5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, 4,870 B / 81 L, §R2, lines 21–24, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13, as the transcribed text records. Id allocated at the SBV-PORT-1 G1 transcription relay. Occasion: during the SBV-PORT-1 probe — a read-only class — the executor compacted its untracked memory index and deleted one superseded record, and reported both in relay prose rather than in an attestation section; this ruling permits the action and fixes where it is reported.*

### PS-119 — the school-board vote vocabulary map: source tokens map to the three ratified positions, and absence folds to blank

> The source-to-artifact position vocabulary for the school-board votes port, with source
> semantics as stated by Ishan 2026-08-13: `y`/`Y` (yes) → `Affirmative`; `n`/`N` (no) →
> `Oppositional`; `a`/`A` (abstain) → `Neutral`; `-` (absent for the vote) → blank; empty
> cell or grey fill (not in-role for that vote) → blank; `n/a` (President — votes only to
> break ties) → blank. Absence is deliberately folded to blank in this tool; representing
> absence as its own state is banked to the attendance lane. Semantics carried by formatting
> (cell color) do not survive ingest and must be re-expressed as values or structure.
> Ratified by Ishan 2026-08-13 (Option A, with absence banked).

*Provenance: SBV-PORT-1 ratification package, revision 1 (`SBV-PORT-1-ratification-package-rev1.md`), sha256 `5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, 4,870 B / 81 L, §R3, lines 27–34, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13 as Option A with absence banked, as the transcribed text records. Id allocated at the SBV-PORT-1 G1 transcription relay. The map's coverage is a measurement and is cited rather than restated per PS-38: the SBV-PORT-1 probe report (`dfe828be612…`, §P4.2(b)) censused every position cell in both source tabs and the six source tokens this ruling names are exactly the tokens that occur, with no residue. The artifact-side vocabulary this map targets is D-1's, carried at §"SBVOTE-1 — D-2 as amended (a′)"'s sibling rulings and implemented in `ingest_sb_votes.py`; the banked absence state has no schema home in the current artifact.*

### PS-120 — vote `code` is the board file number; every row of a repeated number takes a letter suffix (rev 2)

> `code` is the board file number where the number covers exactly one vote row. Where one
> file number covers multiple vote rows, **every** such row suffixes an uppercase letter —
> `-A`, `-B`, `-C`, … — assigned in meeting-date order, and by row order within a date; no
> row keeps the bare repeated number. A bare file number therefore always denotes a unique
> vote. `code` is reader-facing via `votemeta` and this convention is a display decision.
> Ratified by Ishan 2026-08-13, superseding the first-keeps-bare numeric-suffix form of
> rev 1.

*Provenance: SBV-PORT-1 ratification addendum R4 rev 2 (`SBV-PORT-1-ratification-addendum-R4rev2.md`), sha256 `48934440fec662df98fdc4ac408bccd72452807faecb9ebad2084cf718487a45`, 2,178 B / 36 L, §"R4 (rev 2)", lines 17–23, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13; the date appears inside the transcribed text as well as here because transcription is verbatim, never harmonized. **Supersedes rev 1's text in full** — SBV-PORT-1 ratification package revision 1 (`5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, §R4, lines 37–40), which rode G1 (`f3d66ec1…`) and whose text is recorded here by sha and span and deliberately not retained, per the register's superseded-revision rule. The rev 2 text lands under rev 1's own id per the register's measured supersession pattern (PS-86 rev 3, PS-89 rev 2, PS-91 rev 2); that pattern was verified against practice at the SBV-PORT-1 G2 measurements before transcription rather than assumed. Occasion: under rev 1 a bare number was ambiguous between "the only vote on this file" and "the first of several"; under rev 2 the bare form is unambiguous. Rev 1's carried note — that this is entered numbered although its own text names it a display decision, PS-88's id-less form being permissive and scoped to display-decision sets while the numbered section already carries display rulings (PS-111, PS-113) — stands unchanged for rev 2. Measured depth is a count and is cited rather than restated per PS-38: 31 renames across 12 repeated file numbers, deepest run `-E`, per the addendum's apparatus and SBV-PORT-1 conformance spec rev 3 (`0ebbd8ae…`).*

### PS-121 — cast-by attribution for predecessor votes: every fatality binds to the votes data, never to roster occupancy

> Votes cast by a seat's predecessor are attributed by a cast-by record (vote code + seat +
> predecessor's full name), entered in the editorial Sheet's `SB Cast By` tab and carried by
> the ingest into the artifact. On any surface displaying such a position, the position is
> marked with an asterisk and the attribution renders the ratified string of R5a.
> Predecessors have no roster row and no member page; their positions surface only on vote
> rows.
>
> Every cast-by fatality binds to the votes data. A cast-by record is fatal at ingest,
> naming the record, when: its `code` does not exist among the votes; its `seat` is not in
> the roster's seat set; the same (`code`, `seat`) pair appears in more than one record; the
> named vote row's position cell for that seat is blank; or `cast_by_name` does not contain
> at least a space-separated given name and surname. Roster occupancy is never consulted:
> the roster carries no time dimension and cannot express per-date vacancy or occupancy, so
> no such determination is made or implied. Consequence, stated so it is chosen knowingly: a
> predecessor's absences — blank position cells within their tenure — carry no attribution
> and render as the ordinary not-recorded state.

*Provenance: SBV-PORT-1 ratification addendum (`SBV-PORT-1-ratification-addendum-R5rev2.md`), sha256 `bf47a416ede127d1f7d1155eb0d13f8fd199481a26d4ab347220df32218b1082`, 2,705 B / 42 L, §"R5 (rev 2)", lines 14–29, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13. Id allocated at the SBV-PORT-1 G1 transcription relay. **Supersedes R5 of the ratification package revision 1** (`5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, §R5, lines 43–51) **in full**; the superseded revision's text is recorded here by sha and span and is deliberately not transcribed, per the register's superseded-revision rule. Occasion, recorded because it is why the fatality clauses read as they do: revision 1 made fatal any cast-by record naming a seat whose roster row is the vacancy for the vote's date, which the SBV-PORT-1 G0 attestation (`71e2765d…`) Finding 3 measured to be fatal on every record of the only 2026 case, and which presupposed a per-date occupancy determination the roster cannot perform — it carries no time dimension, and `term_end` is blank on all its rows (probe report `dfe828be612…` §P2.2 and §P4.2 finding 5). Ratified as candidate planner error 96. The display string this ruling invokes is carried id-less at §"SBV-PORT-1 — display strings R5a and R6".*

### PS-122 — the school-board outcome vocabulary is closed and blank is fatal

> The `SB Votes` tab carries an `Outcomes` column immediately after `President`. Its value
> vocabulary is exactly: `Unanimous`, `Split`, `Unanimous with Abstentions`, `Withdrawn`.
> Any other value, including blank, is fatal at ingest, naming row and column. The value is
> carried into the artifact as each vote's `outcome` field and is displayed as its own
> label, verbatim.

*Provenance: SBV-PORT-1 ratification package 2, revision 1 (`SBV-PORT-1-ratification-package-2-rev1.md`), sha256 `b88d016a52b3cda574eba18a38308cf5b3f760d7b2099ab8a418c7ee58d2f30c`, 5,924 B / 87 L, §P2-R1, lines 13–17, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-15. Id allocated at the SBV-PORT-1 G2R transcription relay against the measured next free id, not at issue. Follows the assert-strictly-at-validation pattern of §"SBVOTE-1 — D-2 as amended (a′)" and PS-121. The vocabulary's four values are a measured census and are cited rather than restated per PS-38: SBV-PORT-1 G2 measurements (`c02d3548…`), against Ishan's conformed export (`c92bc9f6…`). Extends the closed header contract PS-121's sibling gate measured — see PS-123, which adds the second and last trailing column.*

### PS-123 — the featured mechanism: a `Featured` column, a `featured` flag, and the 1:1 emission deliberately kept

> The `SB Votes` tab carries a `Featured` column immediately after `Outcomes`, valued
> `TRUE` or blank, mirroring the council's editorial source convention. Any other value is
> fatal at ingest, naming row and column. The school-board artifact keeps its 1:1
> `votemeta`/`rollcall` emission — `votemeta` remains the full vote set — and a flagged
> vote carries `featured: true` on its `votemeta` entry. The council's set-membership
> tiering is deliberately not adopted: the school-board member page iterates `votemeta`,
> and tiering would silently narrow it to featured votes only (G2 item 7(a), the measured
> render consequence). Featured votes are marked on every displaying surface with the
> council's measured marker form, star + short code (`★ {code}`).

*Provenance: SBV-PORT-1 ratification package 2, revision 1 (`SBV-PORT-1-ratification-package-2-rev1.md`), sha256 `b88d016a52b3cda574eba18a38308cf5b3f760d7b2099ab8a418c7ee58d2f30c`, 5,924 B / 87 L, §P2-R2, lines 20–28, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-15. Id allocated at the SBV-PORT-1 G2R transcription relay. The council mechanism this ruling declines to copy wholesale was measured before the divergence was chosen, not inferred: the council carries no `featured` boolean at all — membership in `votemeta` (9 records) versus `rollcall.votes` (175) is its flag — and the school-board member page's `votemeta` iteration is what makes that shape unsafe here. Counts and marker form are cited rather than restated per PS-38: SBV-PORT-1 G2 measurements (`c02d3548…`) item 7(a). Zero flagged votes is a valid state by the package's apparatus; the surface's empty form is a G4 display decision and is deliberately not ruled here.*

### PS-124 — outcome-ordered display: the records view groups, the member page only sorts, the matrix is untouched

> The records view groups votes by outcome, in the fixed order: `Split`, then `Unanimous
> with Abstentions`, then `Withdrawn`, then `Unanimous`; date-descending within each group;
> each group under a header carrying the outcome name verbatim. The member page's vote
> list, currently unordered (sheet row order — G2 item 8), becomes date-descending; it does
> not group by outcome. The matrix view's ordering is unchanged.

*Provenance: SBV-PORT-1 ratification package 2, revision 1 (`SBV-PORT-1-ratification-package-2-rev1.md`), sha256 `b88d016a52b3cda574eba18a38308cf5b3f760d7b2099ab8a418c7ee58d2f30c`, 5,924 B / 87 L, §P2-R4, lines 40–44, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-15. Id allocated at the SBV-PORT-1 G2R transcription relay. Entered numbered rather than id-less on PS-120's reasoning: this is a display **decision**, not a ratified string — the only verbatim reader-facing text it specifies is the outcome name itself, which is artifact data. The baseline it replaces was measured, not assumed: the member page iterates `votemeta` with no sort while only the records and matrix views call the date-descending path (SBV-PORT-1 G2 measurements `c02d3548…` item 8, which corrected a tool-wide reading of the probe report's `rollcall`-scoped row).*

### PS-125 — the not-recorded display, corrected: the President column renders only when it carries a recorded position

> The President column renders only when it carries at least one recorded position; while
> all-blank it is omitted from every view, and the R6 methodology sentence carries its
> meaning. If it renders, its blank cells display `—` (an em dash), never `Not recorded`.
> All other blank position cells continue to render `Not recorded`, including a
> predecessor's in-tenure absences (PS-121's consequence clause, standing). The methodology
> carries, verbatim:
> > A position shown as Not recorded means no vote is recorded for that seat — the member
> > may have been absent, not yet seated, or the seat may have been vacant at the time.

*Provenance: SBV-PORT-1 ratification package 2, revision 1 (`SBV-PORT-1-ratification-package-2-rev1.md`), sha256 `b88d016a52b3cda574eba18a38308cf5b3f760d7b2099ab8a418c7ee58d2f30c`, 5,924 B / 87 L, §P2-R5, lines 47–54, transcribed verbatim from the marked ruling region; the source's own `>` methodology lines appear here nested inside the register's quote prefix, with no character otherwise altered. Ratified by Ishan 2026-08-15. Id allocated at the SBV-PORT-1 G2R transcription relay. **Entered numbered although it carries a verbatim methodology string**, because the string is inseparable from the render ruling it completes and splitting a single fenced ruling across two entry forms is not a transcription act; PS-111 is the register's precedent for a numbered entry carrying ratified display copy. Occasion: the SBV-PORT-1 G2 measurements (`c02d3548…`) item 4 measured that all four stored positions render through one map in which `-` reads `Not recorded`, so the all-blank President column asserted a recording gap against the ratified clause at §"SBV-PORT-1 — display strings R5a and R6" that President blanks are structural, not missing data. This ruling resolves that contradiction and leaves PS-121's consequence clause expressly standing.*

### PS-126 — commit-message custody: the stored message is the planner-reviewed bytes, exactly

> A commit message is the planner-reviewed bytes, exactly. The executor drafts the message
> as a file against the staged diff; the planner approves the text verbatim by manifest;
> the commit stores those bytes with no addition, no cleanup transformation, and no
> harness or tooling trailer. Before the commit is reported, the stored message is
> verified byte-identical to the approved draft via `git cat-file commit`. A message that
> must change after approval — for any reason, including a ratification landing between
> HALT and commit — returns to the planner as a new revision with a fresh manifest; it is
> never edited en route.

*Provenance: SBV-PORT-1 ratification addendum, commit-message custody (`SBV-PORT-1-ratification-addendum-RCM.md`), sha256 `d8c25baf1c191b52d20149f0b9793788b368ac87fc776147e2b35856056e585f`, 1,553 B / 29 L, §R-CM, lines 11–18, transcribed verbatim from the marked ruling region. Ratified by Ishan's relay of the SBV-PORT-1 G8 release, 2026-08-17. Id allocated at the G8 transcription relay against the measured next free id, not at issue. **Practised before it was recorded**, which is why the entry is a transcription rather than a proposal: the form was exercised at G1 (`f3d66ec1`), G2R (`b97606f8`), G3 (`e26c2010`), G4 (`d62efe6f`) and G6 (`010c5a87`) before this commit. The no-trailer clause records as standing behaviour a deliberate deviation from the executor's harness default, first taken at G1 and flagged there; under this ruling it needs no per-commit flagging. The return-as-a-new-revision clause is not hypothetical: G4's rev-2 cycle exercised it when a ratification landed between the HALT and the commit and falsified a claim inside the approved bytes — recorded as planner error 97, whose correction path this clause is.*

### PS-127 — the roster surface enumerates the full roster; vote surfaces keep PS-125

> **The roster surface enumerates the full roster; vote surfaces keep PS-125.**
>
> (i) The roster tab renders every roster row, always: all members, the vacancy, and
> the President, regardless of whether any President position is recorded. It draws
> from a single named full-roster reader whose comment states that it is the deliberate,
> sole exception to the visibility filter; no other surface may read it.
>
> (ii) Vote-enumerating surfaces — the seat selector, the matrix, and the record
> view's seat domain — remain governed by PS-125 unchanged: the President appears on
> them only when a recorded President position exists.
>
> (iii) The President's member page exists and is reachable from the roster tab. While
> no President position is recorded, it renders the President's roster facts and R6's
> sentence, and no vote table. The existing member-view guard that returns R6's
> sentence in place of a page is superseded by this page.
>
> (iv) On the first recorded President position, PS-125's resurfacing proceeds
> unchanged everywhere, and the President's member page renders votes as any member's
> page does. Clause (iii)'s "no vote table" is the no-recorded-position state, not a
> permanent property.
>
> (v) The vacancy row appears on the roster tab like any row, labeled with the
> ratified vacancy string, and clicks through to the existing no-member-page card.
> The roster tab displays no per-seat vote or position counts.

> **Amendment to PS-127 — the seat selector on the President's page.** While no
> recorded President position exists, the President's member page renders **no seat
> selector**: the selector is a control for choosing among the seats it lists, and
> under clause (ii) the President is not among them, so on this page the control has
> no truthful state and is omitted rather than rendered false. When a recorded
> President position exists and the President accordingly joins the selector under
> clause (ii), the President's page carries the seat selector as any member page
> does. One predicate — the same one that governs the page's vote table under clause
> (iv) and every PS-125 surface — governs this omission; never a second. Every other
> member page's selector is unchanged by this amendment.

*Provenance: SBV-BOARD-1 ratification package, revision 1 (`SBV-BOARD-1-ratification-package-rev1.md`), sha256 `ffdb627fc8768313f51b63a678e58985f563fde6cfe94f9994a2473c3694ddad`, 11,406 B / 198 L, §R1, lines 33–56, transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-17 as drafted, **including clause (iv)** — the package flagged clause (iv) for explicit strike-or-keep and it was kept, so the "no vote table" of clause (iii) is ruled to be the no-recorded-position state rather than a permanent property. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-126`; no `### PS-127` heading present), never carried from the lane brief, which stated PS-127 only as an expectation. **One presentational transform, stated rather than left for a reader to discover:** every line of the source's marked region carries the source's own `>` prefix, and that prefix is the register's quoted-block marker carried across at the same level rather than nested — the text after the marker is unaltered, character for character. This differs from §"SBV-PORT-1 — display strings R5a and R6", where the source's `>` marked display strings nested inside unprefixed prose and the nesting was therefore preserved; here the prefix is uniform across the region and carries no such distinction, which the region's inline backticks carry instead. This ruling resolves the interaction PS-125 leaves open once a roster surface exists: PS-125 is unamended and continues to govern every vote-enumerating surface under clause (ii), while clause (i) creates a single named exception for the roster surface alone. Clause (iii) supersedes the member-view guard that PS-125's implementation installed; the guard is not repealed for any other seat.*

*Provenance, amendment (the seat selector on the President's page): SBV-BOARD-1 ratification addendum R1a (`SBV-BOARD-1-ratification-addendum-R1a.md`), sha256 `dbfe0fb50b65f3d88dd77335252325bdbd17d177fa897a921f814944d60d966e`, 2,585 B / 39 L, §R1a, lines 16–25, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at this entry's own provenance above. Ratified by Ishan 2026-08-17. Recorded under the PS-93 pattern: no id is allocated, the next free numbered id is untouched, and PS-127's clauses stand unaltered above, because transcription is never harmonization and an amendment says what now governs rather than editing the superseded reading away. **Unlike this lane's other amendment, the ruling text carries its own `**Amendment …**` opener**, as PS-93's, PS-98's and PS-111's sources each do, so none was manufactured here and none was withheld — the phrase is the source's. **The occasion was a measurement, not a review.** Clauses (ii) and (iii) are each satisfiable and jointly produced a seat selector displaying `1A` above a page headed `The Board President`: clause (ii) forbids listing the President while no position is recorded, clause (iii) requires the page, and the member view opens with the selector for every seat. The executor built the page to the ruling as written, drove it through the render fixture, measured the contradiction on the rendered DOM, and held before staging rather than choosing among plausible resolutions — the hold report is `64e1714cb66c64aa8109b4815dd01b1ca782495a0db7d64ed015572728f73135`, 8,176 B / 167 L. This amendment supersedes that built state. Its implementation rides the same commit as this transcription by Ishan's ratified fold, so no commit in this repository's history carries the contradiction the amendment corrects.*

### PS-128 — checker-derivation convention: a new check declares how its subject is bound; the hollow mode is closed, sentinels are named, a crash is not an assertion

> **Checker-derivation convention.** A check added to any check file the gate invokes
> declares how its subject is bound, in a comment at the check or its family, in the
> commit that adds it, using the measured vocabulary of the ARC-BOUNDARY-1 survey of
> record: **A** — pinned independently of live repo state; **B** — live-derived, premise
> asserted by the check itself; **C** — live-derived, premise unasserted; **D** —
> live-derived, premise asserted by a designated sibling sentinel; **E** — hybrid,
> constructed on one axis and live on another.
>
> (i) **Mode C is closed for new checks.** A new live-derived check carries its own
> premise assertion or is covered by a named sentinel under (ii). The two generative
> hollow shapes the survey verified are named as what this clause prevents: an absence
> assertion over live source text without a paired presence assertion of its containing
> structure, and an empty-fallback feeding a universally-quantified pass. The pairing
> already practiced in the `[G4/PRES]` family is the model, and this clause codifies
> existing practice rather than inventing one.
>
> (ii) **Mode D is permitted only named.** The dependent check's declaration names the
> sentinel it relies on and the subject the sentinel asserts. Positional, undocumented
> protection is mode C for the purposes of this ruling: a sentinel protects only what it
> is declared to cover.
>
> (iii) **Mode E declarations name both axes** — which is constructed and which is live —
> so the unremarked residual live axis the survey found in the repaired case cannot recur
> silently.
>
> (iv) **No obligation attaches to the Python self-test population.** The survey measured
> it as effectively entirely pinned, with one deliberate fail-loud exception and zero
> instances of the hollow class; the figures are cited to the survey of record rather
> than restated here. The rule imposes no ceremony where the defect has no instances.
>
> (v) **A crash is not an assertion.** Premise assertions state their premise; detection
> by crash in an incumbent check is real detection with unusable diagnosis and does not
> satisfy this ruling. A check about premises that cannot state its own premise is the
> defect it exists to prevent, and any parse such a check depends on is guarded.
>
> (vi) **Prospective only.** This ruling classifies and constrains new checks. It requires
> no reclassification, annotation, or repair of the existing population; widening or
> repairing an existing check remains finding-by-finding work under the standing
> check-widening discipline, stated in the commit message that does it.
>
> Class defended against: the plausibility class, checker-shaped — a check asserting its
> subject's presence from structure rather than measurement.

*Provenance: ARC-BOUNDARY-1 ratification package, revision 1 (`ARC-BOUNDARY-1-ratification-package-rev1.md`), sha256 `42a1b1f3b25b0b97d3708ca2a1353fe9229c3c0da8d8000f2ada2752e7a67112`, 10,659 B / 158 L, ruling region A, lines 41–84, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-18 as drafted. Id allocated at this transcription.*

### PS-129 — paired-pointer convention: a pointer in a load-bearing instruction carries the text it points at, checked at the moment of use

> **Paired-pointer convention.** Wherever a planner-authored instruction directs an edit,
> transcription, or extraction against existing text or structure by pointer — an index,
> ordinal, name, heading, coordinate span, or a sha with a content claim attached — the
> pointer travels paired: the instruction carries, beside the pointer, the pointed-at
> text or the measured content claim, verbatim, with any normalization applied to both
> sides stated. The executor checks the two halves against each other at the moment of
> use. A mismatch halts; neither half is corrected against the other by anyone but Ishan,
> in a new revision.
>
> (i) **Scope.** All load-bearing relay instructions that point into existing prose or
> structure: register amendments and register-directed edits, brief instructions against
> register or reference text, conformance-spec pointers, and extraction directives.
>
> (ii) **A sha with a claim attached is a paired pointer.** The sha identifies the
> carrier; the claim asserts its content; both halves are checked — the sha by hash, the
> claim by content — before anything relies on the pairing. A sound sha does not validate
> the claim attached to it.
>
> (iii) **Transit damage is not a pointer mismatch.** Damage to a pointer's carrier in
> relay is detected at receipt verification and remedied by re-obtaining the carrier at
> its stated identity; a pointer mismatch inside a verified carrier is remedied only per
> the halt clause above. The two failures are reported as what they are, never conflated.
>
> (iv) **Adjacent defenses unchanged.** Coordinates into code are re-derived by name at
> HEAD; a reference pin and its coordinate rows move together as one object. This ruling
> governs pointers in instructions; it neither loosens nor duplicates either.
>
> Class defended against: the pointer sub-class of the plausibility class — a reference
> named from remembered structure rather than resolved against bytes already held.

*Provenance: ARC-BOUNDARY-1 ratification package, revision 1 (`ARC-BOUNDARY-1-ratification-package-rev1.md`), sha256 `42a1b1f3b25b0b97d3708ca2a1353fe9229c3c0da8d8000f2ada2752e7a67112`, 10,659 B / 158 L, ruling region B, lines 103–133, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-18 as drafted. Id allocated at this transcription.*

> *Amendment (ARC-BOUNDARY-2 / HYG-B2).* **(v) Executor-side transcription
> anchors are paired pointers.** Wherever the executor carries a reference
> across its own steps — a coordinate, heading, or identity anchoring a
> transcription, a commit-message claim, a report cross-reference, or a
> re-stamp — the pair rule applies unchanged: the anchor travels with the
> pointed-at text or measured value it claims, checked at the moment of
> use, a mismatch halting rather than being corrected in place. The
> convention banked at the ELEC-IDENTITY block is hereby register text;
> planner-side scope under (i) is unchanged.

*Provenance, amendment (the pair rule generalized to executor-side transcription anchors): HYG-B2 commit F dispatch (`hyg-b2-h6-dispatch.md`), sha256 `376fb6cfb7115d57dd619c87ce4466835c8892d021779eb1f81e4061c5de385e`, 5,271 B / 99 L, the ratified substance at §"Edit 1", transcribed verbatim from the marked text; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-20 as drafted. Recorded under the PS-93 pattern: the amendment carries no id of its own and PS-129's pre-amendment text stands unaltered above, because an amendment says what now governs rather than editing the superseded reading away. The next free numbered id is not left untouched by this commit, but by its second edit and not by this block: PS-130 is allocated below for the green-HEAD invariant, a separate ratified ruling. The paired pointer was checked at the moment of use under PS-129 (i): the entry's closing provenance sentence was located by the `### PS-129` heading and matched exactly once within the entry, byte for byte, with no normalization required on either side — the dispatch's rendering of that sentence carries a leading italic marker that in the file opens the `*Provenance:` span, which is a quoting artifact and not a text difference.*

---

### PS-130 — the green-HEAD invariant: main is never left red, and a red at HEAD is a halt, not a fix-forward

> **The green-HEAD invariant.** `main` is never left red: every commit is
> made against a gate reading ALL PASS at the bytes being committed, proven
> by blob identity or an at-stage run, and every push publishes a HEAD whose
> gate status is attested in its lane record. A red discovered at HEAD is a
> halt-and-report, never a quiet fix-forward; the fix is its own reviewed
> commit. Standing since the alder arcs; transcribed at ARC-BOUNDARY-2.

*Provenance: HYG-B2 commit F dispatch (`hyg-b2-h6-dispatch.md`), sha256 `376fb6cfb7115d57dd619c87ce4466835c8892d021779eb1f81e4061c5de385e`, 5,271 B / 99 L, the ratified ruled text at §"Edit 2", transcribed verbatim from the marked text; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-20 as drafted. Id allocated at this transcription. The invariant is standing rather than new — it has governed since the alder arcs and is transcribed here so a repo-only reader can find the rule the work has been running on, which is the gap PS-87 names.*

### PS-131 — the known-gaps ledger's third entry class: itemized rows exceed the sworn cover total

> Third entry class (ratified 2026-08-30): a period in which the committee's itemized Schedule A
> rows, as carried by the SBE bulk export, sum to more than the sworn D-2 cover total for the
> same period and filing. The entry states the two figures and the filing; per PS-104 it
> attributes nothing to SBE. Amount recorded as ours - d2, positive.

*Provenance: PS-103 third-class ruling artifact `p14_y2_ratified_entries.json`, sha256 `8eddd1df496eea7aaa8aed41a6382809b9d244b9abed34cd37c3cf471d488ada`, 9,351 B / 114 L, field `third_class_text`, transcribed verbatim under the JSON-to-block transform stated at §PS-131's dispatch (`cncl-data-1-p2-0-dispatch.md`, sha256 `f9e20f6fad94f09f3fb49db096eaed8ce757897f33838d5cc4adaf310b92260e`) as constrained by the P2.0 re-wrap relay (`cncl-data-1-p2-0-rewrap-relay.md`, sha256 `ed21bb8872549c890e7454b04b396b2d341a4dedb0cefd04f6554ece49f3e0ad`, ruled by Ishan 2026-08-31 on HALT Finding 2): string value unaltered, hard-wrapped at spaces only and never at a point that leaves a line beginning with a Markdown list, heading, quote or table marker; join-with-spaces reproduces the field, sha256-equal. Ratified by Ishan 2026-08-30 (handover rev Y `c2daae95…`, open ledger 42; state-table row "two class rulings await transcription with ids"). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-130`; `PS-131` occurring 0 times), never carried. The class is carried in the ledger's `reason` prose only — `known-gaps.json` has no `class` field (P2 G0 report `2e71065e…`, divergence e; open ledger 12).*

### PS-132 — the known-gaps ledger's fourth entry class: the comparison-window artifact

> Fourth entry class (ratified 2026-08-30) - comparison-window artifact: a period whose
> divergence arises from our reconciliation method - rows are bucketed to a filing period by
> date, so a Pre-election cover total is compared against rows the committee reported on a
> covering filing. The entry states the two figures and names the covering filing; the
> divergence is a property of our comparison, not of the source filings. Amount recorded as
> ours - d2.

*Provenance: PS-103 fourth-class ruling artifact `p14_z2_ratified_entry.json`, sha256 `64c8e7b110b04b06f1d8fd4754157d4ac3e924623a9e57530413ada5d5abea6b`, 1,704 B / 15 L, field `fourth_class_text`, transcribed verbatim under the JSON-to-block transform stated at §PS-131. Ratified by Ishan 2026-08-30 (handover rev Y `c2daae95…`, open ledger 42). Id allocated at this transcription against the id measured free at the moment of writing (`PS-132` occurring 0 times after PS-131's allocation), never carried. Same ledger note as PS-131.*

### PS-133 — feasibility floor for material operations

> A dispatch directing material operations (copy, seal, chain re-run, artifact
> regeneration) premises measured free space on the working volume at ≥ 5 GiB, and
> that premise is a hard stop on the dispatch's enumerated stop conditions: below the
> floor the executor holds and reports both the reading and the operation's derived
> need, and does not proceed on re-derived headroom. Above the floor, feasibility is
> still premised against measured inputs — sum of sizes against free space — before
> the first byte moves. The ≥ 20 Gi advisory authored at the HARRIS-1 commit-B
> dispatch rev 1 and carried forward by copy is retired; no other floor survives this
> ruling. The floor's operational home is MECHANISM_REFERENCE.md; dispatches cite
> this ruling rather than restating a number.

*Provenance: ruled by Ishan 2026-09-08 (chat); recorded in handover rev AB rev 2 (sha256 67fe9608825fc3a07c2ce4a18f0a9b5b420ab5e40b7acbd1fc7efa023707c646, attested). Measured basis: the 20 Gi figure exists in no tracked file and was authored once at dispatch rev 1, byte-identical across all four dispatch revisions (line sha 899aa10cb1643eb24d284cd94ffd397f0ee7ecbe950cd44ff08a8af5e4bc9719); the standing feasibility convention names the method and no floor; CNCL-DATA-1's G0 dispatch used ≥ 5 GiB and measured 33 GiB against it; HARRIS-1's run recorded 18 Gi at first measure with 288 MB peak need (67× headroom) and 41 Gi re-measured (HALT rev 4, sha256 736e7e5aa184e0dd9f31febf0755a47fa2be4100c0c3c4378b44d7b8107d29d1, §A5).*

### PS-134 — the school-board 2024 window has a fixed start; money before a window is stated, never folded in (supersedes the open-start idiom D-20 recorded at PS-110)

> **The window.** School board `'2024'` is `start: '2024-01-01'`, `end: '2024-12-31'`. It
> changes at every site that carries the window, in one commit:
> - the `data.js` object;
> - `election-windows.json`;
> - the gate fixture;
> - the three prerender fixtures.
>
> The `'2026'` window is unchanged.
>
> **Why the open start goes.** D-20 recorded that school board's open start "was harmless only
> because no committee predated the tool's subject". The numbers audit measured that premise
> false once independent-expenditure funders count toward an office view. An open start put ten
> years of gifts to INCS Action into "2024": James S. Frank $5,713,366.00, and Alice L. Walton
> $1,750,000.00, all of it given 2016–2020.
>
> **Nothing leaves silently.** Money dated before a window is never folded into it, and it is
> never dropped without a statement.
> - **Before the window.** Where a candidate's committee holds receipts dated before
>   2024-01-01, the candidate's surface states them as their own line:
>   **Raised before 2024 (outside this election)**, with the amount.
> - **No 2024 candidacy.** For a member or candidate with no 2024 candidacy, money in the 2024
>   window is labeled **Before 2025 (not on the 2024 ballot)**, never "2024".
>
> At this vintage the first case is two committees, $297,412.51 in total: Friends of Lamont
> Williams, $213,831.35, and Friends of Ed Bannon, $83,581.16. The second case is two members,
> Ed Bannon and Debby Pope.

*Provenance: FIX-1 register draft rev 1 (`fix1-register-draft-rev1.md`, sha256 `00926b7cf9ad6d0de670fd66b60c4404528a22ef75fff0b25a8e1fdc4a632374`, 6,372 B / 120 L), §E1, lines 13–38, transcribed verbatim; ratified by Ishan 2026-09-29 (chat, "ratified", as drafted). Carried unchanged, byte-identical, into rev 2 (`fix1-register-draft-rev2.md`, sha256 `e9e0ee033214da2cdfe722ca94ff63f907dc2a1d34c14823338e41ff8815caf3`, 7,613 B / 132 L) at lines 17–42. Arises from the numbers audit of 2026-09-29 (finding W2). Supersedes, for school board only, the open-start idiom D-20 records at PS-110; PS-110 itself is not edited (transcription is never harmonization). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-133`; `PS-134` occurring 0 times before this commit), never carried.*

### PS-135 — the self-funding match compares given names through a closed table of equivalents, on person-form names (rev 2)

> **The rule.** A contribution is self-funding if and only if:
> - the donor's surname matches the recipient committee's own candidate; **and**
> - at least one of the donor's given-name tokens equals one of the candidate's, after the
>   equivalence table below.
>
> This replaces the subset test, under which every given token of the donor had to appear in the
> candidate's name, **for person-form names** ('Last, First', the form every filed individual takes).
> **[rev 2]** A name without a comma, such as a committee's ("Friends to Elect ..."), has no given-name
> tokens and keeps the subset test. So a transfer from a candidate's own other committee is not
> decided by this rule; that is the separate M5 question. As revision 1 read, three such transfers
> would have become self-funding with no ruling on M5: Friends to Elect Lamont Robinson $112,699.54,
> Citizens for Michelle Harris $30,000.00, and Committee to Elect Chris Taliaferro $4,086.26. That test missed "Conway, Bill" against William Conway ($680,100), and it
> missed a filed middle name or nickname on "Quezada, Anthony Joel" ($5,250) and
> "Knudsen, Timothy "Timmy"" ($5,000). The surname test and the committee scope are unchanged.
> A Loan Received still clears the same test as any other row.
>
> **The equivalence table is closed.** Each line is one given name:
> - William, Bill, Will
> - Robert, Bob, Rob
> - James, Jim
> - Timothy, Tim, Timmy
> - Anthony, Tony
> - Michael, Mike
> - Thomas, Tom
> - Joseph, Joe
> - Daniel, Dan
> - Christopher, Chris
> - Edward, Ed
> - Kenneth, Ken
> - Charles, Chuck, Charlie
> - Elizabeth, Liz, Beth
> - Katherine, Kate, Katie
> - Patricia, Pat
> - Jennifer, Jen
>
> An addition is a new ruling.
>
> **Review.** The HALT that lands this rule lists every row whose `is_self` stamp changes, for
> Ishan's review before commit.

*Provenance: FIX-1 register draft rev 2 (`fix1-register-draft-rev2.md`, sha256 `e9e0ee033214da2cdfe722ca94ff63f907dc2a1d34c14823338e41ff8815caf3`, 7,613 B / 132 L), §E3, lines 62–100, transcribed verbatim; rev 1 (`fix1-register-draft-rev1.md`, sha256 `00926b7cf9ad6d0de670fd66b60c4404528a22ef75fff0b25a8e1fdc4a632374`, 6,372 B / 120 L, §E3, lines 58–91) was ratified 2026-09-29 and amended by rev 2 the same day, for the person-form clause marked [rev 2]; rev 2 ratified by Ishan 2026-09-29 (chat, "1 - a"). Arises from the numbers audit (finding W4). Amends the 3b self-funding rule as implemented in `campaign-finance/ingestion/build_rollups.py` `_self_match`. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-134`; `PS-135` occurring 0 times before this commit), never carried.*

### PS-136 — the elections donor list keeps a candidate's own money in the ranking and marks it

> **A row stays at its full amount.** A row in the elections donor list (Browse donors) stays in
> the ranked list at its full amount when some or all of its money is the candidate's own:
> rows stamped `is_self`.
>
> **The chip.** Its share is the `is_self` dollars over the row's dollars, in the active window.
> - A share of at least 0.999 carries the chip **Candidate's own money / loans**. That is the
>   string the contributor panel already renders.
> - A share above zero carries **Partly candidate's own money / loans**.
>
> **Measured basis.** Bruce Leon's $620,025 to his own committee ($620,000 of it loans) ranks
> 5th on the 2024 school-board list. Bill Conway's $680,100 would rank on the city-council list.

*Provenance: FIX-1 register draft rev 1 (`fix1-register-draft-rev1.md`, sha256 `00926b7cf9ad6d0de670fd66b60c4404528a22ef75fff0b25a8e1fdc4a632374`, 6,372 B / 120 L), §E4, lines 95–105, transcribed verbatim; ratified by Ishan 2026-09-29 (chat, "ratified", as drafted), choosing the numbers audit's W8 option (b). Carried unchanged, byte-identical, into rev 2 (`fix1-register-draft-rev2.md`, sha256 `e9e0ee033214da2cdfe722ca94ff63f907dc2a1d34c14823338e41ff8815caf3`, 7,613 B / 132 L) at lines 104–114. The full-share chip is the contributor panel's existing string, whose apostrophe is U+2019 in `render.js`; the partial chip takes the same character. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-135`; `PS-136` occurring 0 times before this commit), never carried.*

### PS-137 — filers' repeated line items are kept as filed; filings absent from the receipts file are already caught by reconcile and the known-gaps ledger (rev 2)

> **Repeated line items.** An itemized row repeated on one filing (same donor, committee, date,
> amount and type) is kept as filed. AUDIT-1 §2 measured all 875 such groups as separate line
> items on a single filing, current and consecutive, with none from an amendment. That is
> $341,913.37 of extra rows in the elections artifact and $209,559.14 in the council artifact.
> Whether each is a repeat gift or a filer's double entry cannot be told from the files, so no
> row is removed. The disclosure sentence belongs to the methodology view, and its copy is
> drafted in the P2 lane.
>
> **Filings absent from the receipts file.** **[rev 2]** No new warning is added: the existing
> machinery already catches these. `reconcile.py` compares every D-2 period against the rows the
> artifact carries, and the known-gaps ledger (`campaign-finance/elections/known-gaps.json`)
> records each such period as an SBE-side gap. AUDIT-1 §4's three are already ledgered, for
> Villalobos (39840, VILLALOBOS-1), Dones (filing 926379) and Hargrove (39831). The fourth
> difference AUDIT-1 measured (39881) is an archived original that its amendment replaced.
> Revision 1's warning would have duplicated the ledger.

*Provenance: FIX-1 register draft rev 2 (`fix1-register-draft-rev2.md`, sha256 `e9e0ee033214da2cdfe722ca94ff63f907dc2a1d34c14823338e41ff8815caf3`, 7,613 B / 132 L), §E5, lines 118–132, transcribed verbatim; rev 1 (`fix1-register-draft-rev1.md`, sha256 `00926b7cf9ad6d0de670fd66b60c4404528a22ef75fff0b25a8e1fdc4a632374`, 6,372 B / 120 L, §E5, lines 109–120) was ratified 2026-09-29 and amended by rev 2 the same day, its second clause replaced as marked [rev 2]; rev 2 ratified by Ishan 2026-09-29 (chat, "2 - a"). Measured basis: AUDIT-1 report (`audit1-report.md`, sha256 `1ffe3b20b1fdc96ff35b1e581bbdb753988bfe8db5bbc9d0c07b4702b7c21251`, 155,732 B / 1,934 L), §2 and §4. Arises from the numbers audit (findings S1, S2). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-136`; `PS-137` occurring 0 times before this commit), never carried.*

### PS-138 — money into independent-expenditure committees is booked as independent; the council tool shows direct, independent and total giving, ranked by total (rev 3)

> **(a) The rollup.** In `by_parent`, in both artifacts:
> - contributions typed `IE Committee Receipt` are booked to `independent`, not `direct`;
> - `total` remains `direct` + `independent`.
>
> This retires the convention in `build_rollups.py` that "independent stays 0 here by design".
>
> **(b) The council donor list. [rev 2]**
> - The list carries a header row: **Donor** · **To alder campaigns** · **Via outside-spending
>   groups** · **Total giving**.
> - Each donor row states all three figures: `direct`, `independent` and `total`. The list is
>   **ranked by Total giving**.
> - An independent-expenditure committee's own row (tagged IE PAC) keeps its spending figure,
>   stated as spent. It stays in the one ranking by that figure, as today.
>
> **(c) The Industries and Flags tabs. [rev 2]** Each industry row and each flag row states the same
> three figures under the same three headings, ranked by Total giving. A contribution counts in
> the second figure when its recipient is an independent-expenditure committee, and in the first
> otherwise. The "Where each dollar comes from" bar is unchanged.
>
> **Why a total is allowed here. [rev 2]** Total giving is a donor's giving across every committee
> it gave to. It is not a figure about any candidate. The firewall (FW-1) forbids fusing a
> candidate's direct money with the independent spending for or against that candidate, and it
> does not reach this figure. The elections pages' donor lists already rank donors the same way.
>
> **(d) The disclosure line (new copy, ratified separately). [rev 2]** Directly under the donor
> list's header row, and under the Industries tab's ranked-list heading:
> **Money given to outside-spending groups counts in full here, whichever races those groups then
> spent on.**
>
> **Measured basis.**
> - IE-committee receipts come to $36,624,095.74, 35% of all `by_parent` totals.
> - 11 IE committees spent $3,042,316.20 on council races in the tool's cycles, and none in the
>   2027 cycle. A twelfth committee in the artifact, Welcome Wal-Mart, spent only before 2011.
>   **[rev 3: revision 2 said 12, counting spending from before 2011; revision 1's 11 was right.]**
> - Share of each industry total given through IE committees: lobby/business 97%, corporate 94%,
>   finance 81%, real estate 69%.
> - Ranked by Total giving, the list keeps today's order: James S. Frank, $149,050.00 to alder
>   campaigns and $9,358,466.81 via outside-spending groups. The 255 donors who gave only through
>   IE committees keep their places.

*Provenance: FIX-1 register draft E2 rev 3 (`fix1-e2-draft-rev3.md`, sha256 `ef3070f4b19ab8ff7b58ddc017c9846ccea20098137b96e16950f553e6f30eed`, 3,643 B / 51 L), lines 13–51, transcribed verbatim. Rev 1 (`fix1-register-draft-rev1.md`, sha256 `00926b7cf9ad6d0de670fd66b60c4404528a22ef75fff0b25a8e1fdc4a632374`, 6,372 B / 120 L, §E2) was ratified 2026-09-29 with a ranking on direct giving; rev 2 (`fix1-e2-draft-rev2.md`, sha256 `8600fca8bc9cb4099dcabce8d8cd4cd94b64252db04b8022f8d44ca6bfc0fdcf`, 3,292 B / 51 L) amended it at Ishan's request to three figures ranked by total, marked [rev 2], ratified by Ishan 2026-09-29 (chat, "1. ratified", with clause (d) "2. (a)"); rev 3 corrected one bullet of the measured basis, marked [rev 3], ratified by Ishan 2026-09-29 (chat). The same ruling set the display of an independent-expenditure committee's own row in the donor list, as the planner offered it and Ishan chose it ("3. (a)"): "Keep them in the one ranking, tagged "IE PAC", with their spending in the Total column, marked "spent", and the other two columns blank." Arises from the numbers audit of 2026-09-29 (finding W1). Retires the `build_rollups.py` convention that `by_parent.independent` stays 0. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-137`; `PS-138` occurring 0 times in this file before this commit), never carried.*

### PS-139 — the council tool's ranked lists state their timeframe, and the industry headline is the money given

> **The timeframe line.** Browse donors, Industry totals and Flag totals each carry one line, once,
> at the top of the list. As it renders at this vintage:
> **Totals add up all four council election cycles, from May 2011 through September 11, 2026, the
> latest contribution in this data.**
> The cycle count and the date render from the data: the number of cycles the artifact carries, and
> the date of its latest countable contribution. The date is never written into copy. With no dated
> contribution, the line renders nothing.
>
> **The industry headline.** Industry totals states the money given, each contribution counted once:
> **Total given across all committees in this data: $104,079,927.** Its bar is described as what it
> is: **Each segment below is one industry; its width is that industry’s share of $129,464,093, the
> sum of every industry’s total. That sum is larger than the total given because a donor with
> several industry tags counts in each of them.** Each row's percentage reads **% of the industry
> sum**. Both dollar figures render from the data.
>
> **Why.** The page stated $129,464,093 as "Total raised across all committees in dataset". That
> figure is the sum of the industry totals, in which a donor with several tags counts in each, so
> it overstated the money given by $25,384,166. And none of the three lists said that its figures
> add up fifteen years of giving.
>
> **Later.** A cycle picker for these lists is its own piece of work, after the push.

*Provenance: FIX-1 register draft E6 rev 1 (`fix1-e6-draft-rev1.md`, sha256 `7356ca413cfa3be629c70e82b0e7fd608eab17a0d85686786c812b2de0ad6cf8`, 2,280 B / 35 L), lines 15–35, transcribed verbatim; ratified by Ishan 2026-09-29 (chat). The rulings it records were made the same day in chat, on two gaps the planner reported while commit C was under review: "1. (a)" (the timeframe line, its date read from the data, with the cycle picker ruled as later work) and "2. (a)" (the true total given). Arises from the numbers audit of 2026-09-29, alongside finding W1. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-138`; `PS-139` occurring 0 times in this file before this commit), never carried.*

### PS-140 — a school-board candidacy is an independent-expenditure target only for spending dated inside its election's window

> **The rule.** The IE ingest indexes every candidacy, 2024 school-board included. A school-board
> candidacy is eligible as a row's target only when the row is dated inside its election's window
> as `elections/election-windows.json` states it: 2024 runs 2024-01-01 to 2024-12-31, and 2026 runs
> 2025-01-01 to 2026-12-31. Every matching rung applies this, the committee-id rung included.
> Candidacies for other offices carry no window and stay eligible for every row, as today.
>
> - A row that names a school-board candidate but is dated outside that candidate's window stays
>   unmatched. The ingest counts it (`sb_outside_window`, with its dollar total, before
>   de-duplication) rather than attributing it.
> - A school-board candidacy whose election has no window stops the build. A missing window is
>   never an empty filter.
> - This retires the HALT-P1-B guard in `ingest_ie.py`, which kept every 2024 school-board
>   candidacy out of the target index.
>
> **Review.** Rows the matcher attributes by surname plus a given name stay flagged
> `needs_review`, as today. They are carried, not held back, and listed for review when the
> lane that re-routes them stops for approval.
>
> **What this does not change.** PS-90's deferral stands until the display lane (P1-E B) ships
> independent expenditures on the by-person surface in its own component. INV-PERSON-2 is
> permanent.
>
> **Display, ruled with it.**
> - A prior-election school-board candidacy's figures are labelled from its own race, in the
>   form a returner's prior window already uses: **"2024: District 3"**.
> - 2024 IE renders under the name the 2024 candidacy carries in the registry, so a row filed as
>   "Jason Dones" reads **Jason C. Dones**, and "Ebony DeBerry" reads **Ebony L. DeBerry**.
>
> **Measured basis.** At the 2026-09-13 vintage (P1-E BR carrier; the planner's simulation ran
> the modified ingest on the same rows):
> - IE rows go from 364 ($3,499,641.50) to 451 ($4,925,604.49).
> - 110 rows ($1,613,335.66) dated 2024 move from 2026 candidacies to 2024 ones. 87 rows
>   ($1,425,962.99) on 2024-only candidates, matched by nothing today, are matched.
> - 254 rows keep their target, method and review flag. No row matched today goes unmatched. No
>   changed row touches a candidacy for another office, and no candidacy for another office
>   shares a name with a school-board candidacy.
> - 2024 school-board IE: 197 rows, $3,039,298.65 (support $2,484,974.65, oppose $554,324.00),
>   from INCS Action Independent Committee ($2,251,779.35) and Urban Center Action ($787,519.30).
> - 100 of the moved or recovered rows ($1,238,165.86) are flagged `needs_review`, in 10 groups.
>   In the school-board finance artifact's 2024 bucket, the flagged count goes from 29 of 77 rows
>   to 32.

*Provenance: P1-E register draft E7 rev 1 (`p1e-e7-draft-rev1.md`, sha256 `3f28ba74ad084e3643ecaf3c022da497175b3838f137df95a9f16badaa0276ae`, 3,360 B / 49 L), lines 7–49, transcribed verbatim; ratified by Ishan 2026-09-29 (chat). The routing it records was ruled the same day in chat, on the P1-E BR carrier's measurements (`p1e-br-report.md`): "1. a" (the date-window rule), "2. a" (the flagged rows carried, with a review list at the HALT) and "3. a" (two commits, the data then the display). Arises from the numbers audit of 2026-09-29 (finding W7). Retires the HALT-P1-B guard in `ingest_ie.py`'s target index. Discharges the routing premise of PS-90; PS-90's display obligation passes to P1-E B. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-139`; `PS-140` occurring 0 times in this file before this commit), never carried.*

### PS-141 — the 17 2024 cards show their 2024 money, and the person surface shows independent expenditures in their own section

> **The 2024 cards (M3).** A 2024 candidacy whose receipts were filed on the committee its
> person owns for a later election (`finance_facet: on_current_record`) renders a full card:
> - contributions are that committee's receipts dated inside the 2024 window;
> - independent support and opposition are the candidacy's own rows in that window (PS-140
>   put them there);
> - under the committee line: **"These 2024 contributions were filed on this committee, which
>   the candidate also uses for 2026."** Both years render from the data;
> - the person affordance (string 13) stays on the card.
>
> The owning candidacy is found by id through `by_person` (PS-92), never by name. The
> committee's receipts from before the 2024 window are stated once, on the committee's own
> card (FIX-1 E1), not repeated here. A 2024 race whose candidates filed this way is no longer
> marked "soon". The spend tab and every other money surface keep their per-candidacy keying,
> so no figure appears twice on one surface.
>
> **The person surface (PS-90's display, shipped).** Independent expenditures render in their
> own section below the member sections, headed **"Independent expenditures"**, with the note:
> **"Spending by outside groups for or against this candidate, reported by those groups and not
> coordinated with the campaign. Shown by election, never added to contributions or across
> elections."**
> - One row per member election, in the member-section heading form. Support and opposition
>   stand side by side, and each spender is a committee row that opens its profile.
> - A row with none reads **"No independent expenditures reported for this election."**
> - There is no total across elections. IE never enters a member section, the career total, a
>   shared denominator or a stacked bar.
> - The modal carries no window attribute (PS-89), so a committee opened from a row shows its
>   full profile. String 6 stays verbatim.
> - The deferral-scoped `[PERSON/PS-90]` check is superseded, as PS-90 provided, by
>   `[PERSON/IE-FW]` and `[PERSON/IE-GRAIN]`. INV-PERSON-2 is permanent and unchanged.
>
> **Measured basis** (at `c761a5ab…`, the 2026-09-13 vintage):
> - The 17 cards carry $3,940,949 of 2024 contributions and $1,613,336 of independent
>   spending (support $1,212,119, opposition $401,217). No card showed it before.
> - Every other card renders byte-identically: the 21 2026 school-board races, all 50
>   city-council races and the mayor race. Only the ten 2024 races change.
> - 2024 Districts 3 and 5 were marked "soon"; neither is now.
> - On the person surface, 15 of the 18 linked people carry independent spending, in 19
>   non-zero election rows.

*Provenance: P1-E register draft E8 rev 1 (`p1e-e8-draft-rev1.md`, sha256 `ddc7fdd5941480a351c221413dc32234439fe144feefa1626eea4dd964c241a7`, 3,334 B / 46 L), lines 7–46, transcribed verbatim; ratified by Ishan 2026-09-30 (chat). The rulings it records were made the same day in chat, on the planner's measurement of the live data after P1-E A: "1. a" (full 2024 figures on the 17 cards, the numbers audit's M3), "2. a" (one outside-spending section on the person surface, a row per election, no cross-election total) and "3. a" (one display commit, P1-E B). Ships the display PS-90 deferred, in PS-90's banked form; supersedes the deferral-scoped `[PERSON/PS-90]` check as PS-90 provided. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-140`; `PS-141` occurring 0 times in this file before this commit), never carried.*

### PS-142 — transfers from a candidate’s other committee are counted in raised, shown as their own line, and kept on a closed list

> **What it is.** A transfer into a candidate’s committee from another political committee of
> the same person, such as a fund kept for another office or an earlier campaign, is neither the
> candidate’s personal money nor money from an outside donor. It stays in the committee’s
> total raised, is shown as its own line, and is marked on the surfaces listed below.
>
> **Who counts.** The same person only. A committee of a relative, a predecessor or a namesake
> is an ordinary donor, named as filed.
>
> **The list is closed.** The pairs are kept in
> `campaign-finance/ingestion/own-committee-transfers.json`. A pair’s key is the receiving
> candidate committee’s State Board of Elections committee id and the giving donor’s id; the
> file’s other fields describe the pair and are not validated. The build stamps
> `is_own_committee` on every row of a listed pair and on no other row, in `council-data.json`
> and in `election-data.json`. An addition or a removal is a new ruling.
>
> **What the validators refuse.** A build fails if the stamps and the list differ; if a listed
> pair matches no row, which means the list has gone stale and is re-ruled; if a listed giver
> shares a donor cluster with any other donor; or if a row in `election-data.json` carries both
> `is_own_committee` and `is_self`. The cluster condition is met by Ishan’s edits to the
> Sheet’s Donor Clusters tab of 2026-10-02 (`rollup-504`, `rollup-314`, `rollup-459`), which
> reach the artifacts in the chain run that lands this ruling.
>
> **Only the pair’s money is marked.** The same giver’s gifts to any other committee are
> ordinary contributions. Where a list shows donors across all their recipients, the chip names
> what the donor is and marks none of its other gifts.
>
> **As filed.** The rows of a listed pair keep their filed type and amount. A loan repayment and
> a returned check stay inside the line.
>
> **It is not self-funding.** `is_self` and the self-funding stream are unchanged (PS-135).
>
> **The six pairs at this ruling.**
>
> | recipient (State Board id) | giver | rows | all years | since 2023-05-15 |
> |---|---|---|---|---|
> | Lamont Robinson, ward 4 (38916) | Friends to Elect Lamont Robinson | 2 | $112,699.54 | $44,199.54 |
> | Gilbert Villegas, ward 36 (26023) | Gilbert Villegas for Congress | 5 | $42,454.61 | $0.00 |
> | Michelle Harris, ward 8 (20016) | Citizens for Michelle Harris | 4 | $30,000.00 | $10,000.00 |
> | Jessie Fuentes, ward 26 (38831) | Progressive Democrats for Jessie Fuentes | 3 | $15,150.00 | $15,150.00 |
> | Chris Taliaferro, ward 29 (25937) | Committee to Elect Chris Taliaferro | 1 | $4,086.26 | $0.00 |
> | Jim Gardiner, ward 45 (34894) | Gardiner for Ward Committeeman | 1 | $1,200.00 | $1,200.00 |
>
> Gilbert Villegas for Congress is a federal committee (FEC C00794040) that is not in State
> Board data; it is listed on Ishan’s attestation that it is his. The other five givers were
> identified in the sealed vintage by their committee records and by each giver’s own reported
> payment to the recipient.
>
> **The three strings.** Typographic apostrophes, as the existing chips have.
> - **From the candidate’s other committee** marks the money where a candidate’s own
>   receipts are shown.
> - **Candidate’s other committee** marks the giver in a list of donors across recipients.
> - **candidate’s other committee** marks a row of a listed pair inside a donor’s profile.
>
> **Display, elections tool** (`/city-council`; the same code serves the other office pages).
> - **OC-E1, the card sentence.** It renders when the card has own money or other-committee
>   money. The own-money part and the other-committee part each appear only when above zero.
>   **from other donors** is always the last part and is always printed, at $0 if need be. Each
>   figure is rounded to the dollar on its own, as every figure on the card is.
>   - **$A** is the candidate’s own money or loans · **$B** from the candidate’s other
>     committee · **$C** from other donors
>   - with no own money: **$B** is from the candidate’s other committee · **$C** from other
>     donors
>   - with no other-committee money: the sentence as it reads today.
> - **OC-E2, the bar and legend.** The contributions bar gains a segment for the
>   other-committee money, between its two existing segments. The legend gains **From the
>   candidate’s other committee**, after **From other donors**, shown only on a race view
>   where a card has such money. The segment’s colour is a display decision taken on the
>   rendered page at the HALT.
> - **OC-E3, donor lists.** In a card’s contributor list and in a committee profile, the
>   giver’s line stays a named, clickable donor and carries **From the candidate’s other
>   committee**.
> - **OC-E4, browse rows.** In Browse donors, a listed giver’s row carries **Candidate’s
>   other committee**.
> - **OC-E5, donor profile.** In a donor’s profile, each itemized row of a listed pair
>   carries **candidate’s other committee**, in the form of the existing item chips.
> - **OC-E6, the person surface.** Its money line takes OC-E1’s sentence.
>
> **Display, council voting tool** (`/alder-voting-history`).
> - **OC-V1, the alder page.** Under the tiles, when the selected cycle holds such money, with
>   the figure in the tiles’ whole-dollar form: **From the candidate’s other committee: $B,
>   included in Raised.**
> - **OC-V2, donor rows.** On an alder’s donor list the giver’s row carries **From the
>   candidate’s other committee**. In Browse donors and in an industry’s donor list a
>   listed giver’s row carries **Candidate’s other committee**.
> - **OC-V3, donor profile.** In the giver’s profile, the recipient row of a listed pair
>   carries **candidate’s other committee**.
> - The Follow the money tab is not marked.
>
> **Methodology, council voting tool.** One item is added at the end of the list under
> “What counts as a contribution shown here”, with the lead **Transfers from a
> candidate’s other committee.** and then this text:
>
> Some candidates move money into their campaign committee from another committee of their own,
> such as a fund for a state or federal office. We count it in the total raised and label it “From
> the candidate’s other committee.” It is not the candidate’s personal money, and it is not a
> contribution from an outside donor. We mark only committees we have confirmed belong to the same
> person.

*Provenance: AUDIT-2 M5 ratification package, revision 1 (`audit-2-m5-package-rev1.md`), sha256 `7ec3e5b1a501875e2e8c94aba807611a423d38b1484741bc97db7c7be87c9292`, 19,149 B / 292 L, region R1 (its lines 23–119), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-02 as drafted (“ratified”), on his rulings of 2026-10-01 and 2026-10-02. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-141`; `PS-142` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-11 report `a877ea17f34152ee25d5e536cd548d64c477cdebb772214c9b8601d2fbc458bc` and BR-12 report `08a760af2c018d68265b2be8b361020e5e307be4b8551a24065db0a7433b9298`.*

### PS-143 — the elections cards decide the candidate’s own money by the per-row stamp

> **One test.** Every surface of the elections tool decides the candidate’s own money by the
> per-row `is_self` stamp (PS-135). The card’s own-money figure, its bar segment, its own-money
> sentence, the **Mostly self-funded** chip and the person surface’s money line read the stamp,
> as the contributor list, the donor profile and the browse rows (PS-136) already do. The
> donor-wide test those figures used, any loan or any donor typed `Candidate` or tagged
> `self-funding`, is retired from the page.
>
> **What follows.** A gift or loan from anyone other than the committee’s own candidate is
> counted as from other donors: a relative with the same surname, another candidate, another
> committee. The one exception is a transfer on the own-committee list, which is its own part of
> the card sentence. The candidate’s own gifts and own loans are own money whatever type the
> donor record carries.
>
> **Strings.** No string changes. **the candidate’s own money or loans** now means the
> candidate’s own gifts and the candidate’s own loans.
>
> **Measured basis.** AUDIT-2 BR-12: the two tests disagreed on 63 of the 158 cards that have a
> committee on file. Own money as the cards showed it, and by the stamp: city council 2027,
> $1,409,671.31 and $1,202,537.31; school board 2026, $988,661.46 and $968,715.04; school board
> 2024, $925,834.74 and $832,886.67.

*Provenance: AUDIT-2 M5 ratification package, revision 1 (`audit-2-m5-package-rev1.md`), sha256 `7ec3e5b1a501875e2e8c94aba807611a423d38b1484741bc97db7c7be87c9292`, 19,149 B / 292 L, region R2 (its lines 127–146), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-02 as drafted (“ratified”), on his rulings of 2026-10-01 and 2026-10-02. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-142`; `PS-143` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-11 report `a877ea17f34152ee25d5e536cd548d64c477cdebb772214c9b8601d2fbc458bc` and BR-12 report `08a760af2c018d68265b2be8b361020e5e307be4b8551a24065db0a7433b9298`.*

### PS-144 — on the school-board voting page, money streams are fused only in an election-wide total and in one spender’s own spend, and a fused figure is labelled as deployed

> **The rule,** as the school-board voting page and its render fixture have each carried it
> since SBFIN-3 B, in a comment that calls it verbatim and in force:
>
> Fusion of money streams is FORBIDDEN on any per-member or per-candidate surface, without
> exception. It is permitted in exactly two scopes: (a) election-wide aggregates and (b) a
> single spender's own spend. Where permitted, every part must be separately labeled and the
> fused label must name deployment ("total deployed"), never "independent". The per-member
> prohibition is asserted per member per election, by figure; the two carves are asserted to
> occur only on the surfaces that own them.
>
> **Scope.** This entry governs the school-board voting page (`/school-board-voting-history`)
> and nothing else. The council tool’s direct, independent and total giving figures are governed
> by PS-138.
>
> **Where it lives.** The page is `campaign-finance/school-board/school-board-embed.html`. Its
> fixture, `campaign-finance/school-board/sb_render_fixture.js`, asserts the rule in the checks
> named `[SBF/NEVERSUM]` and `[SBF3/AMEND]`. The streams the two carves concern are direct
> contributions to a member’s committee, independent spending in support, and independent
> spending in opposition. The page keeps a fourth, a candidate’s own money, which it shows on
> its own and adds to nothing. Carve (a) is the Industry totals view. Carve (b) is an
> independent-expenditure committee’s own figure, which the page shows in three places: its row
> in Browse donors, its detail view, and its row in an industry’s list of independent spenders.
>
> **Why it is entered now.** The register already carried the per-member prohibition, as the
> page’s funding-methodology string F3 ("no combined figure of the two is shown for any
> member"). It did not carry the two carves or the labelling rule; their only home was the
> comment in the page and in the fixture. Ishan ruled on 2026-10-04 that the rule enters the
> register as it stands, scoped to this page. Nothing in the rule is changed by this entry.
>
> **Widening.** As the page’s comment has it, a request to widen the rule is a finding, not an
> edit: it is reported and ruled before any code changes. That covers widening either carve and
> fusing the streams on any surface about one member or one candidate.

*Provenance: AUDIT-2 M4 ratification package, revision 1 (`audit-2-m4-package-rev1.md`), sha256 `a4d1b688f2f46f1654f6ad8b05611624d57c79ae6916e5e855f13ed882db1bc5`, 17,373 B / 176 L, region R1 (its lines 22–53), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-04 as drafted (“1. ratify”), on his ruling of 2026-10-04. The rule’s own text is the comment the page and its fixture have carried since SBFIN-3 B, extracted by script and re-wrapped at spaces only. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-143`; `PS-144` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-11 report `a877ea17f34152ee25d5e536cd548d64c477cdebb772214c9b8601d2fbc458bc` and BR-13 report `6968fdc5b499de0aed6af65e2330ce04ad95ce7f6b20cd69c5f89c5a064229d6`.*

### PS-145 — on the school-board voting page an outside group’s figure covers current Board members, says so, and links the page that shows all of it

> **What the figure is.** On the school-board voting page (`/school-board-voting-history`), an
> outside group’s spending figure is read from `campaign-finance/school-board-finance.json`,
> which carries independent spending for or against current Board members only. The same group’s
> spending on school-board candidates who are not on the Board is not in that figure. The
> numbers audit found that the page labelled the figure as what the group spent (finding M4).
>
> **Ruled.** The figure stays as it is and is relabelled as spending on current Board members,
> with a pointer to the School Board Elections page, which shows all of a group’s school-board
> spending. No figure on the page changes.
>
> **The strings.** Typographic apostrophes, as the page has them.
> - The detail view’s first tile is labelled **total deployed on current members**. It replaces
>   **total deployed** on that tile only; the Industry totals rows keep **total deployed**.
> - The detail view’s list is headed **Spending on current Board members**, replacing **What it
>   spent on**.
> - The detail view gains one sentence, after the caution and before the tiles: **These figures
>   cover this committee’s spending for or against current Board members only. All of its school
>   board spending is on the School Board Elections page.**
> - In Browse donors, the list note’s last sentence, "An IE row’s amount is what that committee
>   deployed — spending for and against, shown separately on the row and on click.", becomes:
>   **An IE row’s amount is what that committee deployed for and against current Board members
>   only, shown separately on the row and on click. All of its school board spending is on the
>   School Board Elections page.**
> - In Industry totals, the note on the two classifiers gains a last sentence: **Independent
>   spending here covers current Board members only.**
> - In an industry’s list of independent spenders (Industry totals, after clicking an industry),
>   one sentence is added under the heading "Independent spenders in this industry": **Each
>   figure covers that committee’s spending for or against current Board members only. All of
>   its school board spending is on the School Board Elections page.**
> - In Industry totals, the sentence above the bar reads **Total deployed across all Board
>   committees in this election: {N}.** It read "Total raised", and the figure adds direct
>   contributions and independent spending, which no committee raised. "Deployed" is the word
>   the fusion rule requires on a fused figure. The rest of that sentence is unchanged.
> - In Industry totals, the introduction reads **Industries ranked by total dollars deployed
>   across all Board committees in this election.** It read "total dollars given", for the same
>   reason.
>
> **The link.** In the detail view, the Browse donors note and the industry’s list of
> independent spenders, the words "School Board Elections page" are a link to
> https://www.publicgoodpolicy.org/school-board-elections, opening in a new tab, once in each
> view. It is the third outside address the page may name, after the feedback endpoint and the
> Board Rule link. The fixture’s `[SBF/FETCH]` checks permit the feedback endpoint by its host
> and the other two by exact address, and assert that this one is present; a different address
> on the same site fails.
>
> **Left as it is.** The words "in this election" also show when the election selector reads
> All elections, in three sentences on Browse donors and Industry totals. Ruled 2026-10-04:
> left as it is in this change and carried as an open item.
>
> **What does not change.** The **Spent to support** and **Spent to oppose** tiles, the label
> **total deployed** on every Industry totals row, the per-member rows, Spend by member,
> Industries by member, the member pages, and every figure.
>
> **Measured basis.** Measured at AUDIT-2 BR-13 on 2026-10-04, at commit
> `9e760440620dc306cf235230d3ede5eee7d931c9`, from
> `campaign-finance/school-board-finance.json` and, for each group’s full school-board spending,
> `campaign-finance/election-data.json`. For 2024 the page’s artifact carried INCS Action
> Independent Committee at $810,517.78 against $2,251,779.35 of school-board spending, and Urban
> Center Action at $375,117.96 against $787,519.30. For 2026 it carried Common Ground Collective
> at $95,837.50 against $390,800.00, Urban Center Action at $2,166.36 against $40,478.88, and
> Brighter Futures Chicago at $26,460.00, which was all of its spending. The page prints whole
> dollars.

*Provenance: AUDIT-2 M4 ratification package, revision 1 (`audit-2-m4-package-rev1.md`), sha256 `a4d1b688f2f46f1654f6ad8b05611624d57c79ae6916e5e855f13ed882db1bc5`, 17,373 B / 176 L, region R2 (its lines 63–124), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-04 as drafted (“2. ratify”), on his rulings of 2026-10-01 and 2026-10-04. Arises from the numbers audit of 2026-09-29 (finding M4). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-144`; `PS-145` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-11 report `a877ea17f34152ee25d5e536cd548d64c477cdebb772214c9b8601d2fbc458bc` and BR-13 report `6968fdc5b499de0aed6af65e2330ce04ad95ce7f6b20cd69c5f89c5a064229d6`.*

### PS-146 — on the elections tool’s donor list an outside-spending group’s funders count only where the group spent on the page’s races in the selected election, and each row states three filed figures

> **What was found.** The numbers audit (finding M1) measured the elections tool’s Browse donors
> list on `/school-board-elections` and `/city-council`. A donor’s row showed one figure: what the
> donor gave, inside the selected election’s window, to candidates in the page’s races and to
> every independent-expenditure committee in scope. Under DESIGN-1c (i) a committee was in scope
> if it had spent on the page’s office in the selected election or the one before. A committee
> that had last spent on a page’s races in an earlier election therefore brought every gift made
> to it in the current window onto that page’s list. The pop-up a row opened used a wider test
> than the row, that the committee had spent on the page’s office at any date, so a pop-up could
> list gifts its row left out.
>
> **Ruled by Ishan, 2026-10-05.**
> - **The scope rule, amending DESIGN-1c (i).** On a page of the elections tool, an
>   independent-expenditure committee’s funders are counted only if the committee spent on that
>   page’s races inside the selected election’s window. The allowance for the election before is
>   withdrawn.
> - **Three figures on each donor row.** The list carries a header row: **Donor** · **To
>   candidates in these races** · **Via outside-spending groups** · **Total giving**. Each donor
>   row states all three: what the donor gave candidates in the page’s races, what it gave
>   independent-expenditure committees in scope, and their sum. The list is ranked by Total
>   giving, as it was ranked by its one figure. Each figure is the amount filed; no share of a
>   committee’s money is modelled. A zero is shown as $0.
> - **An independent-expenditure committee’s own row** keeps its spending figure for the selected
>   window, under Total giving, marked **spent**. It stays in the one ranking by that figure.
> - **The disclosure line,** directly above the header row: **Money given to an outside-spending
>   group counts in full here once that group has spent on these races in this election, whichever
>   other races it also spent on.**
> - **The pop-up counts what the row counts, part by part.** A donor’s pop-up applies the same
>   test as the donor’s row. Its candidates in the page’s races equal the row’s first figure and
>   its outside-spending groups equal the second. Its own total also covers the donor’s giving to
>   other offices (DESIGN-1c (ii)) and can be larger than the row’s. The last clause of its note
>   reads **independent-expenditure committees appear here only where they have spent on this
>   page's races in this election.** It read "independent-expenditure committees appear here only
>   where they have spent in this page's office." The apostrophe in both is the plain one, as the
>   source has it. The rest of the note is unchanged.
> - **A pop-up opened with no election window** is not changed. One is reached from the person
>   view, through a committee’s profile. Its test is that the committee has spent on the page’s
>   races at any date, and its note keeps the clause DESIGN-1c (v) ratified, which is true of that
>   test.
> - **On a narrow screen** the header row is not shown and each of a donor’s three figures carries
>   its own label.
> - **Every page shows the three figures,** including a page where no committee is in scope and
>   the second figure is $0 on every row, as `/city-council` is on the data measured here.
> - **Counting across pages is accepted.** A gift to a committee in scope on two pages counts on
>   both, and the council voting tool’s list (PS-138) counts money into these committees whichever
>   races they spent on. A ranking that spans elections or pages counts each gift once; that is a
>   requirement on the homepage work (HOMEPAGE-1), not a change made here.
>
> **What does not change.** DESIGN-1c (iii) and (iv). In DESIGN-1c (ii), the pop-up’s grouping,
> labels and totals; only the test its outside-spending groups pass changes. DESIGN-1c (v)’s
> clause, on a pop-up opened with no election window. The council voting tool’s lists (PS-138,
> PS-139). A committee’s "Who funds this committee" list, which states its own basis (PS-93). The
> spending figures on every candidate, race and committee. The school-board voting page. No data
> file moves.
>
> **Measured basis.** Measured at AUDIT-2 BR-14 on 2026-10-05, at commit
> `93d86e4f22688b366356dcd84038de5f7fb0845c`, from `campaign-finance/election-data.json`.
> `/city-council` counted $9,193,017.72 given to four committees (INCS Action Independent
> Committee, Illinois REALTORS Fund, HACIA PAC and Areyto Political Action Committee) that had
> spent $0.00 on council races inside the window and $473,460.43 at every date.
> `/school-board-elections` for 2026 counted $9,843,742.84 given to four committees that had spent
> $457,738.88 on its races inside the window; $5,302,772.15 of it was given to INCS Action
> Independent Committee, which had spent nothing there in the window. For 2024 it counted
> $3,763,400.00 against $3,039,298.65 spent. On `/city-council` the pop-ups of 354 donors listed
> $423,647.09 given to two committees that no row counted; nine of those donors had a row in the
> list, and their rows left out $19,500.00.
>
> **With the rule applied to the same data.** `/city-council` lists 8,658 donors, where it listed
> 8,693, and counts $0.00 through outside-spending groups. `/school-board-elections` for 2026
> lists 939, where it listed 945, and counts $4,540,970.69, given to Common Ground Collective,
> Brighter Futures Chicago and Urban Center Action. For 2024 the list is unchanged at 1,324 donors
> and $3,763,400.00. On every row of the three lists the pop-up’s two parts equal the row’s.
>
> **Where it lives.** `campaign-finance/elections/embed/data.js`: `ieActiveForOffice` is the test,
> `recipInScope` and `browseDonors` apply it to the row, and `donorFootprint` applies it to the
> pop-up; `priorCycleStart`, which computed the earlier bound, is removed.
> `campaign-finance/elections/embed/render.js` carries the row and the strings. The gate,
> `campaign-finance/elections/embed/tools/gate_bundle.js`, reads the rule, the split, the pop-up
> and the strings in the checks named `[M1/SPLIT]`, `[M1/SCOPE]`, `[M1/POPUP]`, `[M1/RENDER]` and
> `[M1/REGISTER]`.

*Provenance: AUDIT-2 M1 ratification package, revision 1 (`audit-2-m1-package-rev1.md`), sha256 `9077b578762becc9235f7605887546b61be717d293efa1d780d0e1562f5435b6`, 27,773 B / 201 L, region R1 (its lines 27–105), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Region R2 of the same package (its lines 115–126) is transcribed the same way into the DESIGN-1c entry below, between that entry’s text and its provenance line, and this line is its provenance too. Ratified by Ishan in chat 2026-10-05 as drafted (“1. ratify”, “2. ratify”), on his rulings of the same day; the pop-up opened with no election window was ruled with the ratification (“3. a”). Arises from the numbers audit of 2026-09-29 (finding M1). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-145`; `PS-146` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-14 report `963fdbae0aaba73af70ac07ebae2dbf21e2d693d9f17f937a49b696544022deb`.*

### PS-147 — a committee’s other receipts are left out of every total and every list and stated on a line of their own; a loan stays counted and its row is marked

> **What was found.** The numbers audit (finding M2) measured two kinds of money that both tools
> counted as donations. A committee’s filing sorts its itemized receipts into kinds:
> contributions, transfers in, loans, in-kind contributions, and other receipts. The State Board’s
> form D-2 describes the last kind as refunds, the liquidation of assets or investments, and
> receipts not reported as contributions, transfers in or loans. Both tools counted every such row
> in what a committee raised and listed its payer as a donor. A loan was counted and listed the
> same way as a gift. The elections tool and the school-board voting page mark a loan on a donor’s
> itemized rows; the council voting tool did not mark a loan row anywhere.
>
> **Ruled by Ishan, 2026-10-06.**
> - **Other receipts are in no total.** A row filed as an other receipt is left out of every
>   figure a reader sees and of every list: what a candidate or an alder raised, every donor’s row
>   and total, every industry and flag total, the before-2011 views, the Follow the money tab, and
>   the figures on the school-board voting page. The rows stay in the data, typed as filed (the
>   retention PS-95 states for dues transfers).
> - **They are stated, not hidden.** On an alder’s page in the council voting tool, and on a
>   candidate’s card, a person’s view and a campaign committee’s pop-up in the elections tool, the
>   amount left out is stated on a line of its own, as not counted (the strings below). The ranked
>   lists (Browse donors, Spend by alder, Spend by candidate, the industry and flag totals) and
>   the line a school-board card carries for receipts before its first election show counted money
>   only and carry no such line.
> - **A listed pair’s rows stay as M5 has them.** A row of a pair on the own-committee list keeps
>   PS-142’s treatment whatever its filed type: it is counted, and shown on the other-committee
>   line. Three such rows are filed as other receipts.
> - **The candidate’s own money follows the filed type.** An other receipt stamped the candidate’s
>   own money (`is_self`, PS-135 and PS-143) leaves the totals with the rest, and is not counted
>   as the candidate’s own money.
> - **One rule on every surface:** `/alder-voting-history`, `/city-council`,
>   `/school-board-elections` and `/school-board-voting-history`.
> - **Loans stay counted.** A loan is counted in what a committee raised, as filed, and the lender
>   keeps its place in every ranking. In the council voting tool a row whose money includes a loan
>   is marked (the strings below). In the elections tool nothing about loans changes. A lender’s
>   or a payer’s other gifts stay on its row.
> - **The test is the filed type.** A row whose filed type is `Other Receipt` is an other receipt,
>   unless it is stamped `is_own_committee`. The outside-spending committees’ own receipts are
>   typed `IE Committee Receipt` whatever their kind, and this ruling does not reach them.
>
> **Display, council voting tool** (`/alder-voting-history`).
> - **OR-V1, the alder page.** Under the tiles, and under the other-committee line where there is
>   one, when the selected view holds other receipts, with the figure in the tiles’ whole-dollar
>   form: **Other receipts: $X, not counted in Raised.** The line carries a control,
>   **Show the N receipts ↓** (**Show the 1 receipt ↓** for one), which opens the list of payers
>   under the line and then reads **Hide ↑**. Each payer’s line gives the payer’s name, the
>   amount, the number of receipts and the month or months they are dated. A payer’s line is not a
>   donor row and opens no profile. The line follows the cycle selector, the all-cycles view and
>   the before-2011 view.
> - **OR-V2, the loan chip.** A donor row whose money includes a loan carries a chip: **Loan**
>   where all of the row’s money is loans, **Includes $X in loans** where part of it is, with the
>   figure in whole dollars. The chip is carried on an alder’s donor list, in Browse donors, in an
>   industry’s donor list, and on the recipient rows of a donor’s profile. The Follow the money
>   tab is not marked.
> - **OR-V3, the methodology.** Two items are added at the end of the list under “What counts as a
>   contribution shown here”, after the item M5 added. The first has the lead **Loans.** and then
>   the text L below. The second has the lead **Other receipts.** and then the text O below. When
>   the data file carries the figure, O is followed by one more sentence, **In this dataset they
>   account for $A across N receipts.**, with the amount to the cent, from the file’s
>   `other_receipts_excluded`; without the figure the sentence is left off whole.
>
> L reads:
>
> A loan to a committee is counted in the total raised, as the committee filed it, and the
> lender’s row says so. A loan is money the committee may have to pay back; it is not a gift.
>
> O reads:
>
> Committees also report money that is not a contribution, a transfer or a loan. The state’s form
> calls these “other receipts”: refunds, money from selling an asset or an investment, and similar
> amounts. We do not count them in the total raised or in any donor, industry or flag total. Each
> alder’s page states the amount on its own line and lists who paid it.
>
> **Display, elections tool** (`/city-council` and `/school-board-elections`; the same code serves
> the other office pages).
> - **OR-E1, the card, the person view and the committee pop-up.** Under a card’s bars and its
>   own-money sentence (on a race page, and where Spend by candidate opens a card), under a person
>   view’s figures for an election, and under the raised figure in a campaign committee’s pop-up,
>   when the window shown holds other receipts, with the figure in whole dollars:
>   **Other receipts, not counted above: $X** The elections tool states the amount; it does not
>   list the payers.
> - **OR-E2, the methodology.** Two paragraphs, C7 and C8, on both pages. Their text and placement
>   are the amendment of the same date to the entry `### CNCL-DATA-1 P2 — R8 and R9 as applied`.
>
> **The magnitude is published.** `build_rollups.py` writes `other_receipts_excluded`, an amount
> and a count, into `council-data.json` and `election-data.json` at every build, at zero too. The
> council file’s `schema_version` moves to 2.3. The validator recounts the field under a test of
> its own. The council voting tool’s methodology states the council file’s figure. Each page of
> the elections tool states the sum of the lines on its own cards: for each card, the other
> receipts of the committee the card reads, dated inside that card’s election.
> `election-data.json` holds every office and every date since May 2011; its one figure would put
> the council committees’ money on the school-board page, and would state money that no card on
> either page shows.
>
> **The school-board voting page.** Its figures follow the rule through
> `school-board-finance.json`. No line is added there and the page is not pasted again (ruled
> 2026-10-06). Its funding methodology (strings F1 to F6) does not state this exclusion.
>
> **What does not change.** PS-142. PS-143’s one test for the candidate’s own money, which is
> applied to the rows that are counted. The dues exclusion (PS-95). Loans in the elections tool.
> No contribution row is added, removed or changed. Three things that are not published figures
> still count other receipts: the editor’s three work-queue totals (`editor/serve.py`), the
> classification export (`ingestion/export_unclassified.py`), and the stored cluster totals
> `sheets-sync/sync_overrides.py` writes, which no page reads.
>
> **Measured basis.** Measured on the data as committed at
> `90b786ffac21e26b622f02a8bf17c937f0bc49b0`, by a recount of the rows alone
> (`audit-2-m2-basis.py`). `council-data.json` holds 453 rows filed as other receipts in the
> tool’s subject, $1,112,710.18. 3 of them, $12,635.26, are rows of listed own-committee pairs and
> stay counted; 450, $1,100,074.92, leave every total. Those sit on 40 committees. The largest is
> ward 28’s: $541,663.64 in 53 receipts, $519,616.63 of it in 49 receipts in the current cycle, of
> which Fidelity paid $445,835. That committee’s Raised tile for the current cycle read $1,025,099
> and reads $505,482. The tool’s donor list goes from 20,479 donors and $104,079,926.79 to 20,367
> donors and $102,979,851.87: 112 payers whose every counted row was an other receipt leave it.
> 349 counted rows are loans, $1,679,489.29; in Browse donors 47 donor rows carry the chip, 12 of
> them as **Loan**. `election-data.json` holds 464 rows that leave every total, $1,108,826.40:
> 452, $1,100,567.76, on council candidates’ committees and 12, $8,258.64, on school-board
> candidates’. `/city-council` shows one election, 2027, whose window opens 2023-05-15: 220 of the
> council rows, $733,561.44, are dated inside it and are stated on 31 of that page’s 86 cards with
> a committee, and the page’s methodology states that figure. On `/school-board-elections` all 12
> fall inside its two elections’ windows, on 9 of 72 cards. 12 of the 464, $53,337.10, are stamped
> the candidate’s own money. On the school-board voting page two members’ figures move: Ebony
> DeBerry’s for 2026 by $174.66, and Ellen Rosenfeld’s by $250.00 for 2024 and $2,933.93 for 2026.
>
> **Where it lives.** `campaign-finance/ingestion/build_rollups.py`: `is_other_receipt` is the
> test, applied at the three sites the dues test is applied at, and `build_sb_finance.py` imports
> it. `campaign-finance/ingestion/validate_council_data.py` recounts the field and holds every
> donor’s rollup to a recount that leaves other receipts out.
> `campaign-finance/elections/reference/council-embed.html`: `cfOtherReceipt`, inside
> `cfCountable`. `campaign-finance/elections/embed/data.js`: `isOtherReceipt`, inside
> `excludedType`, and `otherReceiptsOnPage` for the methodology’s figure. The gate,
> `campaign-finance/elections/embed/tools/gate_bundle.js`, reads the rule in `[DUES/UNIF]`,
> `[M2/FIGURES]`, `[M2/MAGNITUDE]`, `[M2/LISTS]`, `[M2/RENDER]`, `[M2/PAGE]`, `[M2/REGISTER]` and
> `[METH/REGISTER]`; `campaign-finance/tools/council_render_fixture.js` reads the council voting
> tool’s line, chips and other tabs in `[M2/OTHER]`, `[M2/LOAN]`, `[M2/OWN]` and `[M2/TABS]`.

*Provenance: AUDIT-2 M2 ratification package, revision 1 (`audit-2-m2-package-rev1.md`), sha256 `8f07140080ac86bcc00e2d52efac91570bf32c8d77d8cd8a46bc1f72c2b10b8f`, 52,796 B / 375 L, region R1 (its lines 30–161), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Region R2 of the same package (its lines 171–198) is transcribed the same way into the entry `### CNCL-DATA-1 P2 — R8 and R9 as applied`, as that entry’s third amendment, and region R3 (its lines 208–214) into the entry `### SB-METH-1 — school-board methodology string C5`, after that entry’s provenance line; each has a provenance line of its own. Ratified by Ishan in chat 2026-10-06 as drafted (“1. ratify” for this region and “2. ratify” for regions R2 and R3; his items 3 to 11 each ruled “a”, and item 12 “ratify”), on his rulings of 2026-10-06. Arises from the numbers audit of 2026-09-29 (finding M2). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-146`; `PS-147` occurring 0 times before this commit), never carried. Measured basis: `audit-2-m2-basis.py`, sha256 `53f56c5b6f5fbca6ce722b5bb4cb33d36b98c1e8bd5d8f8554452db36364e27e`, run by the planner on the data committed at `90b786ffac21e26b622f02a8bf17c937f0bc49b0`; the AUDIT-2 M2 HALT dispatch (§0) has the executor run it at that commit before anything is applied, and holds unless its output is byte for byte the planner’s, sha256 `59bf58c29c98e55520ab8a4abc8587dd95885cb15410c880a11e8c8e03871580`.*

### PS-148 — the receipts reader reads comma CSV with doubled quotes, and three known-gaps entries that blamed the export for our misreading are removed

> **The reader.** `campaign-finance/ingestion/ingest.py` reads every per-committee receipts
> file as comma-separated values with doubled quotes (`csv.excel`), the form
> `convert_bulk_receipts.py` writes. It no longer guesses the format from the first 2,048
> characters: when that sample held no doubled quote, the guess turned doubled-quote handling
> off, and a field holding a double quote and then a comma split in two, moving every later
> field of its row. A file whose header line is tab-delimited stops the build.
>
> **What it corrected, on the sealed 2026-09-13 vintage.** In `election-data.json`, two
> receipts to Friends of Gilbert Villegas (ward 36), from a donor whose employer is filed as
> `d"Escoto, Inc.`, had read "60611" as their type and now read Individual Contribution. In
> both artifacts, one receipt to Citizens to Elect Anthony Beale (ward 9) that the reader had
> dropped is counted, and donor names that carried stray quotes now read as filed. No
> contribution id changes.
>
> **Three known-gaps entries are removed.** The entries for ward 36 (4/1/2015–6/30/2015,
> −$960.50, and 1/1/2020–3/31/2020, −$1,500.00) and ward 9 (10/1/2017–12/31/2017,
> −$1,000.00), annotated 2026-08-30, said the State Board's export carried less than the
> committee swore. The rows were in the export; our reader misread them. With the reader
> corrected the three periods reconcile, and the ledger holds thirteen entries.

*Provenance: ruled by Ishan 2026-10-09 (AUDIT-2 C1, items 1 to 8), on BR-19's measurement (report `fa50073b669a6a38cbcfd465b3f4eb6a729707ad0d852f5015719c7bb6a5571a`); text ratified 2026-10-09 from this package (`audit-2-c1-package-rev2.md`, sha256 `418d29f552991498875a43e282644d5cf707a65dcb6794291e21b9286225fce4`), which supersedes revision 1 (`audit-2-c1-package-rev1.md`, sha256 `a1cfb44cd3775dfa58c86f1da0e9cd21f81740b236d4567971cc82e01700b2c9`, ratified 2026-10-09 and narrowed at revision 2 before transcription). Id allocated at this transcription against the id measured free at the moment of writing, never carried.*

### PS-149 — on the school-board voting page the review flag on an outside-spending row is never shown

> **The rule.** `campaign-finance/school-board-finance.json` carries, on every
> independent-expenditure row, the `needs_review` flag and the `match_method` the ingest minted,
> as `election-data.json` has them. The school-board voting page
> (`/school-board-voting-history`) shows neither, on any surface: no chip, no mark, no wording
> that says a match is unreviewed, and no match method.
>
> **Where it comes from.** Ishan ruled it at the SBFIN-3 A review. Until this entry its only
> home was a comment in the page's render fixture, which also records why: the ingest flags
> every match made by surname plus a given name, so the flag cannot tell a missing middle
> initial from a real ambiguity between two candidates.
>
> **Where a match is reviewed, and where a reader is told.** A flagged match is reviewed in
> the confirmation file (the entry *a name match of outside spending to a school-board
> candidacy is confirmed by the filed name and the candidacy, in a tracked file*). A reader is
> told about a match still awaiting review on the elections tool, which marks the row. This
> page shows the spending and not the mark.
>
> **Where it lives.** `campaign-finance/school-board/sb_render_fixture.js` asserts the rule in
> the three checks named `[SBF3/NOFLAG]`: the flag is present in the artifact, it reaches no
> rendered surface, and it is absent at the All elections scope as well.
>
> **Measured basis.** At `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`, 38 of the 85 independent-expenditure
> rows in `school-board-finance.json` carry the flag, $555,081.94.

*Provenance: AUDIT-2 school-board page ratification package, revision 1 (`audit-2-sb-package-rev1.md`), sha256 `9d585d3122cf240cf1c2f66cde7da54ecc080142190b65acbd0bef0380b5593a`, 33,246 B / 378 L, region R1 (its lines 31–53), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-11 as drafted (“ratified”), on his ruling at the SBFIN-3 A review and item 3 of his rulings of 2026-10-07 (AUDIT-2, what remains). Arises from the numbers audit of 2026-09-29 (finding C3). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-148`; `PS-149` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`.*

### PS-150 — a name match of outside spending to a school-board candidacy is confirmed by the filed name and the candidacy, in a tracked file

> **What is flagged.** `campaign-finance/ingestion/ingest_ie.py` matches an outside group's
> expenditure to a candidate by the candidate name the group wrote on its filing. A match made
> by surname plus a given name, or made on a name that more than one registry entry carries,
> is flagged `needs_review`. The artifact keeps the flag and not the name as filed.
>
> **Ruled by Ishan, 2026-10-07 and 2026-10-10.**
> - **A flagged match is reviewed at its source.** Ishan confirms or strikes it, and the
>   record is a tracked file, `campaign-finance/elections/reference/ie-target-confirmations.tsv`.
> - **A confirmation covers the name as filed, for one candidacy.** Its key is the filed
>   candidate name, normalised as the ingest normalises it, together with the id of the
>   candidacy the ingest matched it to. It is not keyed on the candidacy alone, and not on the
>   single row. Normalised means: put in lower case; every character other than a to z, 0 to 9
>   and the space becomes a space, an accented letter included; runs of spaces become one; and
>   spaces at the two ends are dropped.
> - **What a confirmation does.** A row whose filed name and matched candidacy are a
>   confirmed pair is no longer flagged. A later row with the same filed name and the same
>   match arrives unflagged. A filed name that is not in the file, or a filed name matched to
>   another candidacy, arrives flagged and is put to Ishan.
> - **This amends PS-140's paragraph headed Review,** which has rows matched by surname plus a
>   given name “stay flagged”. They stay flagged until their pair is confirmed.
> - **The elections tool** marks a row only while it is flagged, and its methodology says what
>   the mark means (wording ratified 2026-10-10; it lands with that tool's own change). **The
>   school-board voting page** never shows the flag (the entry *on the school-board voting page
>   the review flag on an outside-spending row is never shown*).
>
> **Not ruled.** The file holds confirmed pairs only, because no pair has been struck. What a
> strike does to a row's attribution is ruled when a pair is first struck. A confirmed row
> keeps the record of how it was matched (`match_method`); no page shows it for a confirmed row.
>
> **The fifteen confirmed pairs.** Ishan confirmed fourteen candidate-and-election groups on
> 2026-10-10 from his knowledge of each race, and confirmed them again as the fifteen pairs
> below once the names as filed had been read from the sealed 2026-09-13 expenditures file.
> The executor that read them judged every name as filed to name the candidate it was matched
> to, and listed none that did not.
>
> | filed name, normalised | as filed (rows) | candidacy | rows | amount |
> |---|---|---|---|---|
> | `michelle pierre` | “Michelle Pierre” (27) | Michelle N. Pierre, `pierre-sb-2024-d1` | 27 | $367,780.99 |
> | `carlos rivas jr` | “Carlos Rivas, Jr” (12); “Carlos Rivas, Jr.” (4); “Carlos Rivas,Jr” (1) | Carlos A. Rivas Jr., `rivas-sb-2024-d3` | 17 | $98,676.17 |
> | `carlos rivas` | “Carlos Rivas” (12) | Carlos A. Rivas Jr., `rivas-sb-2024-d3` | 12 | $242,063.91 |
> | `eva villalobos` | “Eva Villalobos” (30) | Eva A. Villalobos, `villalobos-sb-2024-d7` | 30 | $281,196.18 |
> | `ebony deberry` | “Ebony DeBerry” (3) | Ebony L. DeBerry, `deberry-sb-2024-d2` | 3 | $126,078.00 |
> | `lanetta thomas` | “Lanetta Thomas” (1) | Lanetta M. Thomas, `thomas-sb-2024-d9` | 1 | $47,317.00 |
> | `karin norrington reaves` | “Karin Norrington-Reaves” (9) | Karin Norington-Reaves, `norington-reaves-sb-2024-d10` | 9 | $39,900.61 |
> | `jason dones` | “Jason Dones” (1) | Jason C. Dones, `dones-sb-2024-d3` | 1 | $35,153.00 |
> | `jessica biggs` | “Jessica Biggs” (1) | Jessica Biggs, `biggs-sb-president` | 1 | $26,460.00 |
> | `michilla blaise` | “Michilla Blaise” (1) | Michilla "Kyla" Blaise, `blaise-sb-d10` | 1 | $24,950.00 |
> | `carlos rivas` | “Carlos Rivas” (2) | Carlos A. Rivas Jr., `rivas-sb-d06` | 2 | $24,666.36 |
> | `jesus ayala` | “Jesus Ayala” (1) | Jesus Ayala Jr, `ayala-sb-d13` | 1 | $12,475.00 |
> | `jitu brown` | “Jitu Brown” (1) | Aaron "Jitu" Brown, `brown-sb-d09` | 1 | $7,500.00 |
> | `margie luczak` | “Margie Luczak” (2) | Margie B. Luczak, `cand-luczak-sb-d01` | 2 | $7,135.32 |
> | `debby pope` | “Debby Pope” (1) | Deborah "Debby" Pope, `pope-sb-d04` | 1 | $4,687.50 |
>
> Together they are every flagged row at that vintage: 109 rows, $1,346,040.04, filed by four
> committees (State Board ids 26066, 39901, 41012 and 41327).
>
> **When the flag comes off.** This entry and the file land first. The change to
> `ingest_ie.py` that reads the file, and the re-run of the outside-spending step on the
> sealed 2026-09-13 vintage, travel with the elections tool's change (ruled 2026-10-10). Until
> they land, the artifacts carry the flag on these 109 rows as before and the elections tool
> marks them.
>
> **Three things the names as filed showed, recorded and not acted on here.**
> - The filer of Karin Norington-Reaves's nine flagged rows spelled the surname
>   “Norrington-Reaves”.
> - “Carlos Rivas” is a confirmed name for two candidacies, 2024 and 2026. A row's date decides
>   which election it belongs to (PS-140's window), before the file is consulted.
> - The one row for Jessica Biggs was matched on the name alone (`name_fallback`), because the
>   registry holds two 2026 entries named “Jessica Biggs”: her candidacy for Board President
>   and an incumbent placeholder for her district seat. The match fell on the first of the two
>   in the registry, which is the candidacy for President; the filing also names that office.
>   While both entries stand, a later row filed “Jessica Biggs” in the 2026 window will land on
>   the candidacy for President unless its office text carries her seat's label (6B), and
>   where it lands there it will arrive unflagged under this entry.
>
> **Measured basis.** AUDIT-2 BR-20, 2026-10-10, at `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`: one
> read of `expenditures_639249152464024551.txt` in the sealed vintage, joining each flagged
> row to the bulk rows it was minted from. 89 rows joined to one filed name; 20 share their
> key with other candidates' rows of the same purchase, and each of those has exactly one
> filed name carrying the matched candidate's surname; none went unjoined.

*Provenance: AUDIT-2 school-board page ratification package, revision 1 (`audit-2-sb-package-rev1.md`), sha256 `9d585d3122cf240cf1c2f66cde7da54ecc080142190b65acbd0bef0380b5593a`, 33,246 B / 378 L, region R2 (its lines 61–140), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-11 as drafted (“ratified”), on item 3 of his rulings of 2026-10-07, his confirmations of 2026-10-10, and items 1 to 3 of his rulings of 2026-10-10 23:49 EDT. Arises from the numbers audit of 2026-09-29 (finding C3). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-149`; `PS-150` occurring 0 times before this commit), never carried. Measured basis: AUDIT-2 BR-20 report `7493e67a63cd0afe05c98bc23f48c1248590e54f62a02beb64491e0ffe182330`.*

### PS-151 — on the school-board voting page the All elections view has its own wording, a donor list says how outside groups are ranked, and an industry bar says what its widths are shares of

> **What was open.** PS-145 left one thing as it was: the words “in this election” also show
> when the election selector reads All elections. Open-ledger item 97 carried it with three
> more: Browse donors says its list is “ranked by total given” while it also ranks outside
> groups by what they deployed; an industry's detail view says “Independent spending is not
> included here” above a list of independent spenders; and the methodology never says that
> independent spending covers current Board members only. The numbers audit (finding C2) added
> two: the member page's industry bar has no count-once sentence, and the Industry totals bar
> calls its widths shares “of the total” when they are shares of the industry rows combined.
>
> **Ruled by Ishan, 2026-10-07; wording ratified 2026-10-10.** The page and its fixture change
> in the commit that follows this entry's.
> - **(a) All elections has its own wording, in three sentences.** With one election
>   selected, the three sentences stay as the page has them (two of them are PS-145's). With
>   All elections selected:
>   - Browse donors, the introduction: **Every donor to a seated Board member’s committee
>     across every school board election this tool covers, ranked by total given.**
>   - Industry totals, the introduction: **Industries ranked by total dollars deployed across
>     all Board committees, in every school board election this tool covers.**
>   - Industry totals, the sentence above the bar, its first sentence: **Total deployed across
>     all Board committees in every school board election this tool covers: {N}.**
> - **(b) Browse donors says how outside groups are ranked.** Directly after the
>   introduction, with one election or All elections selected: **Outside-spending groups are
>   ranked by what they deployed for and against current Board members.**
> - **(c) The direct-only note sits under the list it describes.** In an industry's detail
>   view (Industry totals, after clicking an industry), the sentence “Independent spending is
>   not included here — these totals are direct contributions only.” no longer opens the view.
>   Under the list headed “Donors in this industry”, and before “Members they funded”, the
>   view reads: **Independent spending is not included in this list — these are direct
>   contributions only.**
> - **(d) The methodology says whom independent spending covers.** Under “How the money
>   figures work”, after the paragraph on the two kinds of money (F3): **Independent spending
>   here covers current Board members only.** It is PS-145's sentence, as written there.
> - **The member page's industry bar** gains IND-MULTI-1's count-once sentence, as that entry
>   and the page carry it, on a line of its own under the bar's line on what a segment is:
>   **A donor tagged with more than one industry is listed under each; the total counts each donor's money once.**
> - **The Industry totals bar.** In the sentence above the bar, “width is its share of the
>   total” becomes **width is its share of all industry rows combined, which list a donor with
>   more than one industry under each**. With one election selected the whole sentence then
>   reads: **Total deployed across all Board committees in this election: {N}. Each segment
>   below is one industry; width is its share of all industry rows combined, which list a
>   donor with more than one industry under each. A donor tagged with more than one industry is listed under each; the total counts each donor's money once.**
>
> **What does not change.** Every figure. The single-election wording of the three sentences
> in (a). PS-144's fusion rule and PS-145's other strings. IND-MULTI-1's sentence, wherever
> the page already prints it. The note on the two classifiers, which already ends with the
> sentence (d) adds to the methodology.
>
> **Where it lives.** `campaign-finance/school-board/school-board-embed.html`; the fixture
> `campaign-finance/school-board/sb_render_fixture.js` asserts each string on the view and the
> selector state that owns it.

*Provenance: AUDIT-2 school-board page ratification package, revision 1 (`audit-2-sb-package-rev1.md`), sha256 `9d585d3122cf240cf1c2f66cde7da54ecc080142190b65acbd0bef0380b5593a`, 33,246 B / 378 L, region R3 (its lines 152–201), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-11 as drafted (“ratified”), on items 5 and 8 of his rulings of 2026-10-07 and the wording he ratified 2026-10-10. Arises from the numbers audit of 2026-09-29 (finding C2) and open-ledger item 97. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-150`; `PS-151` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`.*

### PS-152 — the school-board voting page states how current its data is, that repeated line items are kept, and what its members' committees' other receipts come to

> **Ruled by Ishan, 2026-10-07; wording ratified 2026-10-10.** The page changes in the commit
> that follows this entry's; the two new fields in `school-board-finance.json` land with this
> entry.
>
> **The data-through line.** Under the tab strip, on every view of the page, one line states
> how far the data runs: **Contributions through {quarterly date} on quarterly reports, and
> through {large-gift date} on reports of large gifts. Votes through {votes date}.**
> - The two contribution dates are the latest dates of a contribution filed on a quarterly
>   report and of one filed on a report of a large gift (form A-1), across the whole of
>   `campaign-finance/election-data.json`, the file the page's finance figures are built from
>   (ruled 2026-10-10). Neither is taken from the page's own members' committees alone, whose
>   latest dates can be earlier.
> - `campaign-finance/ingestion/build_sb_finance.py` writes the two dates into
>   `school-board-finance.json` as `data_through`. The votes date is the latest vote date in
>   `school-board-data.json`.
> - Dates print as month, day and year: June 30, 2026.
> - The line prints once both files have loaded. If a date is missing, the whole line is left
>   off; the page holds no date of its own to fall back on.
> - On a member's page the committee line under “Verified · Illinois State Board of
>   Elections” no longer carries “Updated” and a date. That date was the day the file was
>   last ingested, which a reader takes for the day the data runs to.
>
> **Repeated line items** (the disclosure sentence PS-137 calls for, on this page). In the
> methodology, under “How the money figures work”: **Some filings list the same gift more than
> once: the same donor, date and amount on one report. We keep every line as filed, because
> the filings can’t tell a repeated gift from a filer’s double entry.** No figure is stated.
>
> **Other receipts** (PS-147). In the methodology, under “How the money figures work”, after
> the dues sentence (F4): **A committee’s other receipts (refunds, sales of assets and other
> money its filings don’t report as contributions, transfers or loans) are left out of all
> totals. For the members on this page they account for {figure}.**
> - The figure is the total of the other receipts on the committees of the page's members'
>   candidacies: the rows PS-147's test leaves out of that page's figures. The builder counts
>   them at the point where it leaves them out, as it counts dues, and writes the total into
>   `school-board-finance.json` as `other_receipts_excluded`, an amount and a count, at every
>   build and at zero too. The file's `schema_version` moves to 1.5.
> - The figure prints to the cent and at every amount, zero included, as the dues figure does.
> - This amends PS-147's paragraph headed “The school-board voting page.”, whose last two
>   sentences read “No line is added there and the page is not pasted again (ruled
>   2026-10-06).” and “Its funding methodology (strings F1 to F6) does not state this
>   exclusion.” Still no line is added to a member's page. The methodology now states the
>   exclusion and its size, and the page is pasted again.
>
> **Order under “How the money figures work”,** once the page has changed: F1; the All
> elections disclosure (F2); F3; the sentence on current Board members; F4, on dues; other
> receipts; repeated line items; F5; F6.
>
> **What does not change.** Every figure on every view. PS-147's rule and PS-137's.
>
> **Measured basis.** At `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`: quarterly reports run to
> 2026-06-30 and reports of large gifts to 2026-09-11 across the elections file (to 2026-09-10
> among the page's sixteen committees); the elections tool's own statement of how current its
> contribution data is reads September 11, 2026 at this commit. Votes run to 2026-07-30 (273
> votes). The page's members' committees hold 4 other receipts, $3,358.59: Ebony DeBerry's
> committee, $149.52 and $25.14 (2026-02-17); Ellen Rosenfeld's, $250.00 (2024-10-18) and
> $2,933.93 (2025-01-14). On that data the line reads **Contributions through June 30, 2026 on
> quarterly reports, and through September 11, 2026 on reports of large gifts. Votes through
> July 30, 2026.**

*Provenance: AUDIT-2 school-board page ratification package, revision 1 (`audit-2-sb-package-rev1.md`), sha256 `9d585d3122cf240cf1c2f66cde7da54ecc080142190b65acbd0bef0380b5593a`, 33,246 B / 378 L, region R4 (its lines 211–268), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-11 as drafted (“ratified”), on items 4, 6 and 7 of his rulings of 2026-10-07, the wording he ratified 2026-10-10, and item 4 of his rulings of 2026-10-10 23:49 EDT. Arises from the numbers audit of 2026-09-29 (findings S1 and S3) and open-ledger item 105. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-151`; `PS-152` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`.*

### PS-153 — a school-board vote has an address of its own, and the page opens a card for it

> **Ruled by Ishan, 2026-10-07; wording ratified 2026-10-10.** The page changes in the commit
> that follows this entry's.
>
> **The address.** `/school-board-voting-history?vote=<id>` opens the page with that vote's
> card showing. The id is the vote's `vote_id` in `campaign-finance/school-board-data.json`,
> which is the code cell of the project Sheet's votes tab; an id that holds a space is written
> URL-encoded. The page reads the address once, when it loads, as the elections tool reads
> `?person=`. It never writes to the address or to the browser's history.
>
> **The card.** A small card over the page. It closes the way the donor pop-up does: the Esc
> key, a click outside it, or its × button.
> - Heading: **Board vote**
> - The vote's title, and under it: **{date} · {the Board’s own description of the item}**.
>   The date prints as the page's vote rows print it. Where a vote's description is the same
>   as its title, the line is the date alone.
> - The tally: **{n} Yes · {n} No · {n} Present · {n} not recorded**, counted over the
>   lines the card shows.
> - One line for each seat the All seats view lists: **Seat {seat} · {member} ·
>   {position}**. That is the twenty district seats. A vacant seat's line reads **Vacant** for
>   the member, and shows whatever position the data records for the seat. The Board President
>   has a line, and is counted in the tally, only once a President's position is recorded
>   (PS-125 and PS-127 (ii), which govern this card as they govern every view that lists
>   votes).
>   A blank of his, once he has a line, prints an em dash and is not counted under not
>   recorded (PS-125).
> - A position prints in the page's four words: Yes, No, Present, Not recorded. A district
>   seat's blank prints **Not recorded** (PS-125). Where the data records that an earlier holder of the seat
>   cast the vote, the line carries the page's note saying so (PS-121).
> - The source link: **Meeting record at the Chicago Board of Education**, to the vote's
>   source address, in a new tab.
> - A button, **Copy link to this vote**, which copies the page's own address with that
>   vote's `?vote=` and then reads **Link copied**.
> - The closing line is the donor pop-up's: **Press Esc, click outside, or use × to close.**
>
> **An id the page does not hold.** The card reads: **No vote with the id {id} is in this
> tool’s records. Vote ids come from the Board’s own records and can change when those records
> are corrected.** with a link, **See all votes**, which closes the card and opens Complete
> record.
>
> **Opening a card from the page.** In Complete record, a vote's title opens its card.
>
> **What does not change.** Every position, the page's landing view, and every view but
> Complete record, whose vote titles become the way into a card. PS-121 and PS-125. The page
> stores nothing and keeps no history.
>
> **Measured basis.** At `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`: 273 votes, every id distinct, ten
> holding a space, each made only of letters, digits, spaces and hyphens. 58 of the 273 have a
> description equal to the title. The President's position is blank on all 273. Ishan checked
> by hand on 2026-10-07 that the live site keeps a query string
> (`/school-board-elections?election=2024` opens on 2024).

*Provenance: AUDIT-2 school-board page ratification package, revision 1 (`audit-2-sb-package-rev1.md`), sha256 `9d585d3122cf240cf1c2f66cde7da54ecc080142190b65acbd0bef0380b5593a`, 33,246 B / 378 L, region R5 (its lines 278–327), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-11 as drafted (“ratified”), on item 11 of his rulings of 2026-10-07 and the wording he ratified 2026-10-10. V4’s second form (“Not on the Board at this vote”), ratified with the wording on 2026-10-10, was put to him as the package’s item 6 against PS-121 and PS-125 and is not carried: the region was drafted without it and ratified so. Arises from that ruling. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-152`; `PS-153` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `761a5dd5f9a0a282f9e76053c92dea5ad2e2bcfd`.*

### PS-154 — the outside-spending ingest reads the confirmation file, and each row keeps the candidate name as filed

> **Ruled by Ishan, 2026-10-10 and 2026-10-11.** This is the change PS-150 names under “When
> the flag comes off”.
>
> **The lookup.** `campaign-finance/ingestion/ingest_ie.py` reads
> `campaign-finance/elections/reference/ie-target-confirmations.tsv` before it matches a row,
> in the run that builds `election-data.json`. The run that builds `council-data.json` does not
> read it: that file's rows carry no review flag. When a row has been matched to a candidacy,
> the ingest forms the pair PS-150 defines: the
> candidate name as filed, normalised by the ingest's own `norm`, and the id of the candidacy
> the row was matched to. Where the file holds that pair as `confirmed`, the row is written
> with `needs_review` false. Every other row keeps the flag the matcher gave it.
>
> **The file changes the flag and nothing else.** Which candidacy a row is matched to, its
> `match_method`, its id and its place in the file are what they would be without the file. A
> pair in the file that no row carries does nothing.
>
> **A file that cannot be trusted stops the run.** Lines that begin with `#` are comments. The
> ingest stops before it writes anything if the file is missing or unreadable; if its header is
> not the five columns the file states; if a row has another number of fields; if a row's filed
> name is not already in the ingest's normalised form, so that it could never match; if a pair
> appears twice; or if a row carries a status other than `confirmed`. The file holds confirmed
> pairs only; what another status does is ruled when a pair is first struck.
>
> **The name as filed is kept.** Each independent-expenditure row in
> `campaign-finance/election-data.json` carries a field, `filed_candidate_name`: the candidate's
> name as the spender's filing wrote it, unchanged but for the removal of space at either end
> (the field ruled 2026-10-11). It is there so that a flagged match can be reviewed from the
> published file. **This amends PS-150's sentence** “The artifact keeps the flag and not the
> name as filed”, for `election-data.json`. No page prints it. `campaign-finance/school-board-finance.json` does not carry it, and
> the rows of `campaign-finance/council-data.json`, which carry no review flag, do not either.
>
> **What the ingest reports.** Its summary states the rows the file confirmed beside the rows
> still flagged.
>
> **The run.** The change lands with a re-run of the outside-spending step on the sealed
> 2026-09-13 vintage, in both chains, each from that step to its end (ruled 2026-10-11). In the
> elections file the 109 rows of the fifteen confirmed pairs lose the flag and every row gains
> the field; in `school-board-finance.json` the 38 of those rows it carries lose the flag. The
> elections tool then marks no row, because none is flagged. The council file's
> independent-expenditure rows do not change. The page-side changes of this package follow in
> the next commit.
>
> **Measured basis.** At `3209983b083273e080f041e90f3739fad0427a01`, `election-data.json` holds 451
> independent-expenditure rows, $4,925,604.49; 109 are flagged, $1,346,040.04, on 14
> candidacies, in the fifteen pairs of the confirmation file. The filed text of those 109 rows
> (BR-20), put through the matcher as it stands, reproduces each row's candidacy and method, and
> each of the 109 pairs is in the file. The sealed vintage is read at the HALT, not before.

*Provenance: AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R1 (its lines 47–93), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”), on item 3 of his rulings of 2026-10-07 (AUDIT-2, what remains), item 3 of his rulings of 2026-10-10 23:49 EDT, and items 1, 3, 7 and 11 of his rulings of 2026-10-11. Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Arises from the numbers audit of 2026-09-29 (finding C3). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-153`; `PS-154` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `3209983b083273e080f041e90f3739fad0427a01`.*

### PS-155 — on the elections tool a grouped donor prints the group's name, and search finds it by the group's name or a member's

> **Ruled by Ishan, 2026-10-07 and 2026-10-11.** The page changes in the commit that follows
> this entry's.
>
> **The rule.** Where IPG has grouped a donor's records (the Sheet's Donor Clusters tab), the
> elections tool prints the group's name, as the tab's `cluster_name` column has it, wherever
> it prints that donor:
> - a row of Browse donors;
> - a line in a candidate's list of contributors, the line for the candidate's own money
>   included;
> - a line in an outside-spending group's list of funders, and the names after “Funded
>   primarily by”;
> - the title of the donor's pop-up, and the sentence under it that names the donor.
>
> A donor in no group prints the name the data holds for it, as before.
>
> **A group's members keep their own names.** In the donor's pop-up, the rows that list the
> group's members print each member's name as the data holds it.
>
> **Search.** The search box on Browse donors and the search box inside a candidate's card find
> a grouped donor by the group's name or by the name of any member of the group, whether or not
> that member gave in the election on screen. The data holds one name for each member record;
> a spelling the ingest read as the same record is not kept apart, and is not searched for on
> its own.
>
> **The name is printed as the tab has it.** Nothing rewrites it. A name that reads wrong is
> corrected in the Sheet.
>
> **Which chips a merged row shows is not changed here.** On the elections tool a merged row
> shows the industry chips and the type of the group's parent record, as it did before this
> entry (ruled 2026-10-12; the difference from the school-board voting page, which shows every
> member's chips, is an open item).
>
> **The council tool** prints the group's name in its donor list already. Its search, and the
> other places it prints a donor, are taken up with that tool's own change.
>
> **The Sheet edit made with this change.** Printing the group's name would have put one name
> on two rows of one list in six cases: a group, and a donor outside it whose own name is the
> group's. Before the run that lands this entry, Ishan adds 29 rows to the Donor Clusters tab
> and renames one group (ruled 2026-10-10, 2026-10-11 and 2026-10-12): 19 rows join donors to
> 13 existing groups, 10 rows make five new groups, and rollup-458 is renamed INCS Action. The
> rows are the file `donor-clusters-rows.tsv` of this entry's package.
>
> **Measured basis.** At `3209983b083273e080f041e90f3739fad0427a01`, `election-data.json` holds 529
> groups; in 82 the group's name is not the parent record's name, and in 68 of those the two
> differ only in capitals or punctuation. Rows of Browse donors that print a different name
> under this rule, before the Sheet edit: 13 on `/school-board-elections` in each of its two
> elections, 55 on `/city-council`. With the Sheet edit simulated, no two donor rows of any
> list share a name, and no total moves. One name is still printed twice on Browse donors on
> `/school-board-elections`: Common Ground Collective is both a family of donors and the
> outside-spending group they fund, whose own row carries the IE PAC tag.

*Provenance: AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R2 (its lines 101–150), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”), on item 9 of his rulings of 2026-10-07, items 2, 6 and 12 of his rulings of 2026-10-11, items 13 to 15 of his rulings of 2026-10-12, and the package’s items 8 and 9 (“8. a”, “9. a”). Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Arises from the numbers audit of 2026-09-29 (finding C4). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-154`; `PS-155` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `3209983b083273e080f041e90f3739fad0427a01`.*

### PS-156 — the elections tool states how far its contribution data runs

> **Ruled by Ishan, 2026-10-07; wording ratified 2026-10-10; scope ruled 2026-10-11.** The page
> changes in the commit that follows this entry's.
>
> **The line.** In the page's header, under the lede, on every view: **Contributions through
> {quarterly date} on quarterly reports, and through {large-gift date} on reports of large
> gifts.**
> - The two dates are the latest dates of a contribution filed on a quarterly report and of
>   one filed on a report of a large gift (form A-1), across the whole of
>   `campaign-finance/election-data.json`. This is the rule the school-board voting page
>   follows (PS-152), so the two tools state the same dates. **It amends the wording ruling of 2026-10-10,**
>   which had each page compute the dates from its own committees.
> - The page computes the dates from the file it loads. No field is added to the file.
> - The line does not follow the election selector: it reads the same on every election.
> - Dates print as month, day and year: June 30, 2026.
> - If either date is missing, the whole line is left off. It is not drawn before the data has
>   loaded, and it is not drawn on the mayor's page (ruled 2026-10-11).
>
> **What stands beside it.** The methodology's sentence “Contribution data is current through
> …, from the Illinois State Board of Elections bulk export of ….” stays on both methodology
> pages. It names the export; the line names the two kinds of report.
>
> **Measured basis.** At `3209983b083273e080f041e90f3739fad0427a01` the line reads **Contributions
> through June 30, 2026 on quarterly reports, and through September 11, 2026 on reports of
> large gifts.** The file holds 69,256 contributions filed on quarterly reports and 860 filed
> on reports of large gifts. The school-board committees alone, and the city-council
> committees alone, give the same two dates today.

*Provenance: AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R3 (its lines 158–183), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”), on item 7 of his rulings of 2026-10-07, the wording he ratified 2026-10-10 (W2) and item 4 of his rulings of 2026-10-11. Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Arises from the numbers audit of 2026-09-29 (finding S3). Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-155`; `PS-156` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `3209983b083273e080f041e90f3739fad0427a01`.*


### PS-157 — the elections data carries the 2027 mayoral race: a candidacy for each committee, receipts from the cycle floor, outside spending by office

> **Ruled by Ishan, 2026-10-13** (MAYOR-1), under HOMEPAGE-1's ruling 3a of 2026-10-07: the
> mayoral report's candidates, and every committee of each, whatever office it was formed for.
>
> **The candidacies.** `campaign-finance/elections/race-map.json` maps twenty committees of record
> to the race `mayor`, one candidacy each, with the id `mayor-<candidate key>-<committee id>`. A
> candidate with several committees has several candidacies, and they share the candidate key.
> How the homepage reads them as one person is ruled with the homepage (HOMEPAGE-1); the Sheet's
> Person Links tab is not used for them. Brandon Johnson's candidacy is marked the incumbent's.
> Liam Stanton's is marked withdrawn, and its receipts are counted. Danielle Carter-Walters is a
> candidate stub with no committee linked: her committee, 41177, has no receipts in the vintage,
> and it is linked when it has some. The twenty committee ids are added to the elections
> selection, `campaign-finance/elections/reference/elections-committee-ids.txt`. Alexi
> Giannoulias's Secretary of State committee, 19323, is one of them, and its receipts are counted.
>
> **The receipt floor.** These committees reach back decades, and the tools show cycles from
> 2011-05-17. `campaign-finance/elections/reference/receipt-floors.tsv` lists each of the twenty
> with the floor 2011-05-17. `campaign-finance/ingestion/convert_bulk_receipts.py`, given
> `--receipt-floors`, does not write a listed committee's receipt dated before its floor. The floor
> acts at emission only: the `Archived` selection and the registry cross-check still see every
> receipt. The converter states the file's sha256 and, per committee, how many receipts it
> withheld and how many it wrote. A floor that is not `YYYY-MM-DD`, a committee listed twice, or
> a committee outside the selection stops the run before the bulk's rows are parsed.
>
> **Outside spending by office.** An independent expenditure attaches to a mayoral candidacy only
> when the Office its filer wrote names the mayor — the word "mayor", in any case. Spending for or
> against the same people in their other races (Secretary of State, Comptroller, the County Board,
> an aldermanic seat) stays out of the race, as spending on a former officeholder does. The rule
> is in `campaign-finance/ingestion/ingest_ie.py`, and it applies to the race `mayor` and to no
> other candidacy. A filing that names two candidates in one field matches neither, as before.
> The spenders the rule brings in are named in
> `campaign-finance/elections/reference/ie-committee-names.tsv`, each as the sealed vintage's
> Committees export spells it, and the name map's header says so. One of them, Noonan for 19, is a
> candidate committee that filed its spending as independent; it is kept as filed.
>
> **Money from a candidate's other committee.** Seven pairs are added to PS-142's closed list,
> `campaign-finance/ingestion/own-committee-transfers.json`, on Ishan's confirmation that each
> giver is that candidate's own committee:
>
> | recipient (State Board id) | giver | rows | all years | since 2023-05-15 |
> |---|---|---|---|---|
> | Friends of George A. Cardenas (17290) | Cardenas for Cook | 1 | $1,542.59 | $1,542.59 |
> | Cardenas For Cook (36920) | Friends of George A Cardenas | 1 | $10,000.00 | $0.00 |
> | Susana For Chicago (18308) | Susana Mendoza for Mayor | 1 | $200.41 | $200.41 |
> | Susana Mendoza For Mayor (34953) | Friends for Susana Mendoza For Comptroller | 1 | $37,800.00 | $0.00 |
> | Quigley for Chicago (37381) | Quigley for Congress | 2 | $106,600.00 | $0.00 |
> | Friends of Mike Quigley (40800) | Quigley for Congress | 4 | $170,800.00 | $170,800.00 |
> | Friends of Mike Quigley (40800) | Mike Quigley for Congress | 1 | $25,000.00 | $25,000.00 |
>
> Quigley for Congress and Mike Quigley for Congress are federal committees, not in State Board
> data. The eighth pair, Friends for Susana Mendoza to Susana Mendoza For Mayor ($500,000.00), is
> not listed: that giver heads a Sheet donor cluster, and a listed giver must stand alone.
> These transfers are marked, not removed: each stays
> in the receiving committee's raised, as PS-142 rules, and in the race's direct total.
> **This amends PS-142's validator rule on a stale pair:** each artifact is held to the pairs whose
> receiving committee it carries as a candidate committee, and `election-data.json` must carry
> every listed recipient. A ward pair is held by both artifacts, as before. A mayoral pair is held
> by `election-data.json` alone, the only artifact carrying its recipient. A recipient that no
> longer matches, or was mistyped, still stops the build.
>
> **Reconciliation from the floor.** `campaign-finance/ingestion/reconcile.py`, given the same
> floor file, reads it through the converter's own loader and leaves out each listed committee's
> report periods that begin before its floor, the period the floor falls inside included. Those
> periods are listed in the committee's `before_floor` block, each with its sworn itemized and
> in-kind totals, together with the receipts we hold inside them, which are stated and not
> compared. A listed committee that is not a candidate committee in the artifact, or a listed
> committee whose every filed period begins before its floor, stops the run. The report states
> the file in `run.inputs`, and its `scope` names the mayor race.
>
> **What a reader sees, accepted.**
> - The data file grows to about 60 MB.
> - On the elections pages, a donor's footprint gains a Mayor group, from the push onward,
>   without a paste.
> - A donor already in the data takes its name, employer, occupation, city and type from the
>   latest filing, as every refresh does. That includes donors whose latest filing is now a
>   mayoral one. One such type change shows on the school-board page, and the fix to how a donor's
>   type is set stays after the launch.
> - The mayor page stays a pointer page; the mayor bundle is mounted nowhere.
>
> **Measured basis.** The draft was run against the sealed 2026-09-13 vintage. Its control run
> reproduced `election-data.json` at `8bfcf71e053c583f67b94dfd3e1bdde1f662d517` exactly but for
> timestamps.
> - **Receipts.** The converter wrote 17,670 receipts for the twenty committees, $84,583,354.55,
>   and withheld 6,775 by the floor. The race's direct total, which leaves out other receipts, is
>   $83,854,085.53. Against the report's own extract, every committee present in both matches to
>   the row and the cent.
> - **Outside spending.** Seventeen rows reach the race, $1,765,180.41, all on Brandon Johnson's
>   2023 campaign and all matched exactly. One more mayoral-office row ($45,073.20, naming
>   Johnson and Willie Wilson together) matches neither.
> - **Reconciliation.** From the floor on, every mayoral committee that has filed a report period
>   reconciles on itemized contributions. Lisa Nee's committee has filed none yet. One committee
>   differs on in-kind: Quigley for Chicago, where we hold two rows of $53,300.00 against a sworn
>   $53,300.00. That difference is left to the known-gaps review. The report's headline residual is unchanged at
>   −$81,081.75.

*Provenance: MAYOR-1 ratification package, revision 3 (`mayor-1-package-rev3.md`), sha256 `c917a0ebbf8cc1799e42b13edc1e95af1fd34ac581c04ba33b7f09bd1fef4c71`, 24,016 B / 282 L, region R1 (its lines 51–145), transcribed verbatim from the marked ruling region in the form the package’s §1 states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line of the body a lone `>`. Ratified by Ishan in chat 2026-10-13 22:57 CDT (“r1 ratified”), on his MAYOR-1 rulings of 2026-10-13 (items 1–4 at 19:20, 1–4 at 20:24, 5 at 20:54, 6 and 7 at 21:27, 8 to 12 at 22:38, and 13 at 22:57), under HOMEPAGE-1’s ruling 3a of 2026-10-07. Revisions 1 and 2 of the package were reviewed and not sent for ratification. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-156`; `PS-157` occurring 0 times before this commit), never carried. Measured basis: the planner’s clone at `835919d419e0f229f0c2ba207b769de5d6cb4be6` and its simulation on the sealed 2026-09-13 vintage.*


### PS-158 — the homepage has its own data file, built from the finance and votes artifacts, which counts each gift once across council, school board and mayor

> **Ruled by Ishan, 2026-10-07 and 2026-10-14** (HOMEPAGE-1). The homepage reads one small file, `campaign-finance/homepage-data.json`, and never the elections or council artifacts. `campaign-finance/ingestion/build_homepage_data.py` writes it from `campaign-finance/election-data.json`, `campaign-finance/council-data.json` and `campaign-finance/school-board-data.json`, and reads nothing else. `campaign-finance/ingestion/validate_homepage_data.py` recounts it from the same three files and fails on any difference.
>
> **Who is listed.** Every donor whose counted giving since the start of the earliest cycle (2011-05-17) is $1,000 or more, under its group's name where its record is grouped (PS-155). Each donor's giving is split by cycle and by where it went: council candidates, school-board candidates, the 2027 mayoral candidates' committees (whatever office each was formed for, PS-157), outside-spending groups. A donor at $50,000 or more carries its itemized gifts. The list is ranked by total giving.
>
> **What counts.** As on the tools:
> - a gift to an outside-spending group counts in full, whatever that group then spent on (PS-138);
> - a row filed as an other receipt or a dues transfer is in no figure (PS-147, PS-95), except a row of a listed own-committee pair, which is counted (PS-142);
> - in-kind gifts and loans are counted; a loan, the candidate's own money (PS-136) and a candidate's other committee (PS-142) are each marked;
> - an outside-spending group's own row carries what it spent, marked spent (the file lists the groups on their own; the page places them in the one ranking); its spending is read from both artifacts and merged by content (spender, date, amount and filed document), never by id.
>
> **Each gift once.** A gift is one row of the filings. Candidate-committee rows are read from `campaign-finance/election-data.json`, which carries every council candidate-committee row. Outside-spending groups' receipts are read from both artifacts and merged by their content (committee, donor, date, amount and type), never by id, because the two artifacts number those rows independently. A donor grouped under another in either artifact is grouped here.
>
> **A mayoral candidate is one person.** The committees of one mayoral candidate are tied together by the candidate key in their candidacy ids, `mayor-<candidate key>-<committee id>` (PS-157). Each gift stays under its own committee's name, so Alexi Giannoulias's Secretary of State committee is named on each gift to it. Council and school-board candidates keep the person links the elections data already carries, and the file adds none of its own.
>
> **The votes feed.** The ten newest votes, from both bodies, that are a key vote, or a split vote that carries a tag. A council vote is split when at least three members voted yes and at least three voted no; a school-board vote is split when its outcome reads Split. A vote carries a tag when the `tag` column of the Sheet's All Votes tab (council) or SB Votes tab (school board) holds a value for it, so a procedural motion left untagged does not enter. A school-board item links to that vote's own address (PS-153); a council item links to `/alder-voting-history` and to the vote's record.
>
> **Stamps.** The file records the sha256 of each of its three inputs, and its validator refuses a stale stamp, so the file is rebuilt in any commit that moves any of them, as `campaign-finance/school-board-finance.json` is (SHEET-1 (iv)).

*Provenance: HOMEPAGE-1 data ratification package, revision 4 (`homepage-1-data-package-rev4.md`), sha256 `77288203af7ae48ed85b9a5dc4236a08e97dd0c0925575a5a035a4ffc1e43454`, 11,516 B / 91 L, region R1 (its lines 41–59), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Ratified by Ishan in chat 2026-10-14 ("12. ratify"), on the rulings of 2026-10-07 (1a–11a) and 2026-10-14 (1a–9a, 11b). Measured basis: the package's §2, on the artifacts at `2c0c89de62f681d4adc9fd4beac86ee67c420e00`. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-157`; `PS-158` occurring 0 times before this commit), never carried.*


### PS-159 — the finance tools show no donor flags until they are ruled back on

> **Ruled by Ishan, 2026-10-15 and 2026-10-16** (rulings 45b, 49a and 64a–67a). Until Ishan rules otherwise, the finance tools show no donor flags:
> - On the elections tool's pages no donor carries a flag chip, and the Flag totals tab and the Flag filter in Browse donors are gone.
> - On the alder voting page the Flag totals tab and the Flag filter are gone, and its methodology no longer describes flags.
> - The school-board voting page showed none already.
>
> **What stays.**
> - The flag data stays in the published data files, as the Sheet's Donor Overrides tab writes it. Only the pages stop showing it.
> - The "needs review" mark on outside spending whose match to a candidate awaits IPG's check is not a donor flag, and it stays.
>
> **Turning them back on** is a new ruling. It needs one switch in each page's code, and the checks that now confirm flags are absent change with it.

*Provenance: page-lane flags register package, revision 1 (`page-lane-flags-register-package-rev1.md`), sha256 `a3f92825592bb29254747bae4a91ebeff8309e65490ce593a6ffc57b5ef61802`, 2,057 B / 34 L, region R1 (its lines 18–29), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Ratified by Ishan in chat 2026-10-18 09:44 EDT ("Ratified"), on rulings 45b and 49a of 2026-10-15 and 64a–68 and 69a of 2026-10-16. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-158`; `PS-159` occurring 0 times before this commit), never carried.*


### PS-160 — affiliated committees are counted as one donor family, and on the homepage a family's gifts to its own outside-spending committee are not counted as gifts

> **Ruled by Ishan, 2026-10-14** (HOMEPAGE-1, rulings 27b–35-i b). The finance tools and the homepage count a union's or association's affiliated committees as one donor, a family, so a reader sees what the organization gave in all.
>
> **The families.** Twenty families, each a group in the Sheet's Donor Clusters tab under a short name: SEIU; Realtors; Chicago Teachers Union; LiUNA (Laborers); Operating Engineers (IUOE); AFT; IBEW (Electrical Workers); Carpenters; Plumbers & Pipefitters (UA); Teamsters; AFSCME; UFCW; Democratic Party of Illinois; Ironworkers; Working Families; Firefighters (IAFF); AFL-CIO; IPACE; Cook County College Teachers Union; JMB Realty. Each family reached $250,000 or more on the homepage's count. National and international affiliates join their family; the Chicago Teachers Union and the Cook County College Teachers Union stand apart from AFT; a building-trades council stands apart from its member unions; the Working Families Party stands apart from United Working Families. People are never joined into a family by surname or household. Under PS-155 every member of a family prints the family's name, and keeps its own name inside the pop-up.
>
> **The edit of record.** The tab was replaced by one import of `homepage-1-donor-clusters-post-edit.csv` (`1b77c54d26e82718a4a4ed7ab89e1a4d02b6cfbd4de63cc000aa7d91142f7f52`), verified by a re-download identical to it; rollup-192's two rows were then deleted. A family is changed in the tab, never in code.
>
> **On the homepage, a family's own committee.** Where the data links an outside-spending committee to a family (the committee record names the family's donor, or a family donor's record names the committee), the committee's own gifts are counted under the family; the homepage therefore leaves out the family's gifts to that committee, so each dollar is counted once. Two different donors (by parent) linked to one committee stop the build. Where no link exists, the family's gifts to a committee are gifts to an outside-spending group (PS-138). The rule reaches only the twenty families, named in the homepage's generator and validator by each family's canonical donor; Common Ground Collective is counted as before. The council and school-board tools are unchanged by this paragraph.

*Provenance: HOMEPAGE-1 families and own-committee ratification package, revision 3 (`homepage-1-families-data-package-rev3.md`), sha256 `4ee82ac9f54cdfd7d3cc4ab372de74ee3e5e86d52ec8c14f1e2f8b363d785a94`, 10,708 B / 74 L, region R1 (its lines 45–53), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Ratified by Ishan in chat 2026-10-14 17:53 ("1. ratified"), on HOMEPAGE-1's rulings 27b–35-i b and 38a. Measured basis: the package's §2. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-159`; `PS-160` occurring 0 times before this commit), never carried.*


### PS-161 — small gifts: unitemized individual contributions count at candidate grain, as their own line

> Illinois reports a donor’s gifts by name once they pass $150 in a reporting period. Smaller
> gifts are reported on each D-2 report as one figure, `IndivContribNI`, with no donor named.
> Rulings 74a, 76b as amended, 82a, 83a and 84a as amended bring that money onto the tools.
>
> - **What it is.** Each candidate committee carries `unitemized_periods`, one amount per final
>   D-2 report, and `unitemized_total`. Both are written by `apply_unitemized.py` from the
>   sealed pull. A report is final as `reconcile.build_filing_registry` resolves it. A final
>   report with no D2Totals row counts $0, as the reconciliation counts it.
> - **What it is not.** It is never a contribution row and never a donor. PS-96 governs it as
>   un-keyed money: figures at candidate or committee grain count it, and figures grouped on
>   donor identity do not. The AGG/PS-96 assertions still find no aggregate row or donor.
> - **Where it counts.** In Raised, on every surface, as its own line: on the elections tool,
>   the card's contributors bar and contributor total, the race ranking and the committee
>   pop-up; on the alder page and the school-board page, the Raised tile. It is never in
>   “Avg. itemized gift”, which stays itemized gifts over the itemized count (73a).
> - **Which election.** A report’s figure belongs to the election window and the cycle its
>   reporting period ends in (82a).
> - **How it shows** (76b as amended). A tile on every candidate: “Small gifts (unitemized):
>   $X · N% of individual giving”. A Small gifts segment in the where-the-money-comes-from bar,
>   which is never a filter. On the elections tool only, a comparison of the candidates in one
>   contest by the dollars of their small gifts, never by share and never across contests
>   (84a as amended). Each carries the note: “Gifts of $150 or less in a reporting period,
>   which Illinois reports as one total, not by donor.”
> - **The share** (83a). Small gifts divided by itemized gifts from individual donors plus small
>   gifts, in the same scope. The candidate’s own money and the candidate’s other committee are
>   outside it.
> - **The words on the pages.** The elections tool carries C11, the fifth amendment to the
>   R8/R9 composition. The alder page and the school-board voting page carry the copy below.
>
> **The alder page.** Under “What counts as a contribution shown here”, a list item before
> “Loans” reads:
>
> **Small gifts.** Illinois reports a donor’s gifts by name once they pass $150 in a reporting
> period. Smaller gifts are reported as one total for each report, with no donor named. We count
> that total in the total raised and show it as “Small gifts (unitemized),” never as a donor.
> Each report’s total belongs to the cycle its reporting period ends in.
>
> **The school-board voting page.** In “How the money figures work”, a paragraph after the
> sentence on repeated lines reads:
>
> Illinois reports a donor’s gifts by name once they pass $150 in a reporting period. Smaller
> gifts are reported as one total for each report, with no donor named. We count that total in
> Raised and show it as “Small gifts (unitemized),” never as a donor. Each report’s total
> belongs to the election whose window its reporting period ends in.

*Provenance: refresh small-gifts ratification package, revision 1 (`refresh-small-gifts-register-package-rev1.md`), sha256 `3b2aac07fcc334c186154784257c2b60be6f9b3f21084caec666313820e2e863`, 5,364 B / 71 L, region R2 (its lines 25–70), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Ratified by Ishan in chat 2026-10-20 19:04 EDT ("85 ratify"), on rulings 74a and 76b of 2026-10-18 and 76b as amended, 82a, 83a and 84a as amended of 2026-10-20. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-160`; `PS-161` occurring 0 times before this commit), never carried.*


### PS-162 — each tool's methodology ends with who designed and built it

> **Ruled by Ishan, 2026-10-23** (rulings 143a to 147a). The methodology on each of the four tool pages ends with one sentence, the same on every page:
>
> "Designed and constructed by Ishan Daya and the Institute for the Public Good."
>
> - **Where.** It is the methodology's last paragraph, after everything else the methodology says, and set apart from the text above it. It appears on `/school-board-elections` and `/city-council` (the elections tool's methodology, for each office), on `/alder-voting-history` (the council tool's Methodology tab) and on `/school-board-voting-history` (the school-board tool's Methodology tab).
> - **Nowhere else.** It is not a link. It is not on the homepage, the mayoral report or `/mayor`, and the elections tool's mayoral methodology, which is not yet ruled, does not show it.
> - **What it amends.** The elections tool's council methodology (R9 as applied, under `CNCL-DATA-1 P2 — R8 and R9 as applied`) and its school-board methodology (`SB-METH-1`) admit this paragraph after their ruled contents. Nothing else in either changes.
> - **The council tool's byline.** The line under the council tool's methodology title loses its date. It reads "Chicago City Council Accountability Tool — Institute for the Public Good".

*Provenance: design-credit register package, revision 1 (`design-credit-register-package-rev1.md`), sha256 `9813e49fcc0adeb9f308132583bed870cbcd67eac67df6b3c54b1046da83509b`, 2,935 B / 24 L, region R1 (its lines 7–16), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Ratified by Ishan in chat 2026-10-23 12:58 CDT ("148 a"), on rulings 143a to 147a of the same day. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-161`; `PS-162` occurring 0 times before this commit), never carried.*

### PS-163 — what a reader without JavaScript sees on the five pages

> **Ruled by Ishan, 2026-11-05 and 2026-11-06** (SEO-1a to SEO-15a). Each of the five pages — `/chi-civic-tools`, `/city-council`, `/school-board-elections`, `/alder-voting-history` and `/school-board-voting-history` — carries a summary of itself in its own HTML, so that a search engine or a reader without JavaScript sees what the page is about. When the page's script runs, it replaces the summary whole with the tool, as before.
>
> - **What the summary holds.** The page's title and introduction, then who the page covers: on the homepage, its five tool links under FinTrack and VoteTrack; on each finance page, every race and its candidates' names; on the council voting page, every alderperson by ward; on the school-board voting page, every member by seat. The two voting pages add each key vote's title, date or identifier, description and source link. The finance pages add "How to read this". The four tools add their methodology, ending with PS-162's sentence.
> - **What it leaves out.** Figures that move when the data refreshes: dollar amounts, percentages, counts of gifts, donors or votes, vote tallies, a member's recorded positions, and the data-through date. Fixed facts in ratified or editorial text stay as written, among them the $150 itemization line, the $1,000 interim-report threshold, the district counts and dated appointments in the methodologies, and the amounts named in a vote's description. Where a methodology states a refresh-moving figure, the summary leaves that sentence out: through the tool's own branch that leaves it out when the figure is absent (the elections and council tools), or, on the school-board voting tool, by removing the dues sentence and the other-receipts figure sentence, matched against their ratified wording.
> - **How it is made.** A build step renders each summary from the tools' own code and the committed data, and writes each page's paste file beside its source. The summary sits inside the tool's root container, on that container's own line, so the paste file's other bytes are the source's.
> - **Structured data.** Each page carries one schema.org block in the same place: the homepage a `CollectionPage` of its five tools; each tool a `WebPage` and a `Dataset`. Each names the Institute for the Public Good as publisher and creator, and Ishan Daya (https://ishandaya.com) as a creator after it. The block states no license and no modified date.
> - **The finance pages' heading.** It names the office: "Candidates for Chicago City Council, and the funding behind them" and "Candidates for the Chicago Board of Education, and the funding behind them".
> - **What stays in Squarespace.** Each page's SEO title, SEO description, social image and Search Console settings are set by Ishan in Squarespace, not in the paste.
>
> **Amended 2026-11-06 (SEO-18a): the summary opens closed.** Only the page's title and introduction show at first. Everything after them sits in one closed section labelled "Read the full summary", which a reader without JavaScript opens with a click; it holds the same text as before, and search engines read it whole. Squarespace's editor shows the summary without running the page's script and sizes the page's block to it, so a summary shown whole left the live page with a band of empty space below the tool.

*Provenance: SEO register package, revision 1 (`seo-register-package-rev1.md`), sha256 `07d0238954b68986e6f52941f0fdb96ec376059e91fc26d29e4b7058e89fbc3e`, 3,929 B / 20 L, region R1 (its lines 7–16), transcribed verbatim in the form PS-157's provenance states: the heading bare, one bare empty line, then each line of the body with `> ` added and each empty line as `>`. Region R2 (its line 20) is transcribed verbatim, with `> ` added, as a quoted paragraph under `### DESIGN-1` directly after D5's bullet. Ratified by Ishan in chat 2026-11-06 11:23 CST ("ratified"), on rulings SEO-1a to SEO-15a of 2026-11-05 and 2026-11-06. Id allocated at this transcription against the id measured free at the moment of writing (highest allocated `PS-162`; `PS-163` occurring 0 times before this commit), never carried. The amendment paragraph after the last bullet is region R1 (its line 7) of the SEO register package, revision 2 (`seo-register-package-rev2.md`), sha256 `82d7e2b5025ece01c0c813c176bcc31b01ffb8108ea025563fdd0ad95bed1dc2`, 1,039 B / 7 L, transcribed verbatim after one `>` line, with `> ` added; ratified by Ishan in chat 2026-11-06 16:11 CST ("ratified"), on ruling SEO-18a.*

### PS-164 — a data update is one command, one approval and one push

> **Ruled by Ishan, 2026-12-19** (AUTO-1a, AUTO-2a, AUTO-3b, AUTO-4). `campaign-finance/refresh/refresh.py` builds a data update in a scratch copy and stages it only if every step and every check passes.
>
> - **The state's files.** Ishan downloads the five State Board of Elections files; the command checks, copies and records them. It does not download them.
> - **One approval.** Ishan reads the summary and types yes, and the command commits with its standard message. That yes takes the place of the typed attestation of a pull and of approving each commit message. Ishan still does every push and every paste. A change to code, page wording or this register is approved as before.
> - **The Clerk's record (PS-99, as amended).** A divided vote that DataMade lacks or records differently is taken from the Clerk's report without asking when the Clerk's website shows the same 50 positions. Such votes are kept in `refresh/clerk-votes-added.json`, not in the Sheet. Any disagreement stops the update until Ishan decides; his decisions are kept in `refresh/clerk-decisions.tsv`.
> - **Fixed figures (PS-85).** The checks no longer hold figures typed in from one pull; they recount them from the rows. What explains a change is the trace: every gift and every outside-spending row an update adds must be in the state's own file, or the update stops.
> - **Rhythm.** Weekly through the runoff of April 6, 2027; then monthly, and after each quarterly filing deadline.

*Provenance (PS-164): AUTO-1 to AUTO-4, asked and answered in chat 2026-12-19 ("1a / 2a / 3b / 4a and then monthly after the runoff in April"). The text was shown to Ishan in chat before the commit that adds it, which he makes by his own hand.*

> **PS-164, amended 2026-12-20** (AUTO-5a, AUTO-6): updates publish themselves. The text above is not rewritten; where the two differ, this governs.
>
> - **A clean update publishes itself.** A scheduled run on Ishan's Mac commits and pushes an update when every check passes and nothing is flagged. A very large gift, a published vote that changed or is gone, a new candidate, or rows that left the data hold the update until Ishan says yes.
> - **No routine pastes.** Each of the five pages' code blocks holds a short snippet, pasted once, that loads the page's code from GitHub Pages (`campaign-finance/live/`). A push is then the whole of publishing. The PS-163 summary stays in the snippet, so it can be behind the page until the snippet is next pasted.
> - **What still comes to Ishan.** The state's five files, until the State Board of Elections agrees to automated downloads; a Clerk roll call that needs a decision; a flagged update; and any change to code, page wording or this register.

*Provenance (PS-164, amended): asked and answered in chat 2026-12-20 ("I'd like to get to a point where there's nothing that i do, including the push/paste"; "a"). The text was shown to Ishan in chat before the commit that adds it.*

> **PS-164, amended 2026-12-21** (AUTO-8): the state's files download themselves. Where this and the text above differ, this governs.
>
> - **The State Board agreed.** Asked by Ishan, the Board replied on 2026-12-21 that a weekly download is fine and an overnight one least intrusive. The weekly run now starts Mondays at 2:30 in the morning and downloads the five files from the Board's own page, the way a person does: load the page, choose a file, follow its link.
> - **Its limits.** It downloads only when the last sealed pull is six days old or more, tries at most once a day, and waits between files. A failed download stops nothing: the update goes on with the last pull, says so in its notification, and tries again the next day.
> - **Catching up.** If the Mac was asleep or off at 2:30, the week's run starts at the next of 9:00 or 17:00. A week runs once.
> - **What still comes to Ishan.** A Clerk roll call that needs a decision, a flagged update, a download that keeps failing, and any change to code, page wording or this register.

*Provenance (PS-164, amended 2026-12-21): the Board's reply, pasted by Ishan in chat 2026-12-21, and his request that the files download on a schedule. The text was shown to Ishan in chat before the commit that adds it.*

---

## Rulings ratified without an id

### Discipline 29 — field closure needs a writer sweep

> - **Disciplines 28** (citations carry file shas), **29** (field closure needs a writer sweep), **30** (planner attests gate compliance; only Ishan attests bytes).

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 37; drafted 2026-07-26. The line also states disciplines 28 and 30; discipline 29 is the clause the reference cites. Cited by reference C2.9.*

### DOCS-M1 C6.4 — documentation drift is audit-only

> - **§6** states once, permanently: **green reconciles and byte-identical artifacts are not evidence about audit-only or render-visible defects.** Fixture: `entity_type` / `_last_edited_by`, dollar-invisible by construction. Carry the repairability axis separately with a named fixture on each side. **Add: documentation drift is itself an audit-only defect** — no dollar moves, no reconcile fails, no gate fires — which is why PS-48 and PS-49 exist and why "we'll remember to keep them in sync" fails structurally.

*Provenance: DOCS-M1 G1 authorization, sha256 `4df35187…` (full sha at §PS-23), line 49 (the §6 requirement; the ruled content is the “documentation drift is itself an audit-only defect” clause); drafted 2026-07-26. Ruled at DOCS-M1 without a PS id. Cited by reference C6.4.*

### SCOPE-PIPE G1 §3 — C4.6 disposition: document the trap

> ## 3. F3 — disposition (c), document the trap
>
> Ruled as recommended. `by_candidate.all` is load-bearing as INV-PERSON-1's dedup identity — the committee-lifetime sum at person grain. The defect was never that fused keys exist; it is that nothing tells the next consumer which key is which, and `by_candidate_election` already serves the election-grain need.
>
> (a) would break INV-PERSON-1, move bytes, forfeit this lane's proof, and destroy the identity role the key exists to serve — to solve a problem no current consumer has. **Banked** against the day a consumer needs an election-keyed *ranking* rollup that `by_candidate_election` cannot serve.
>
> (b) is correctly dismissed: a validator cannot see consumers.
>
> **The reference claim must state both halves** — that the keys are election-fused by construction *and* that election-grain consumers read `by_candidate_election`. A documented trap without a documented alternative just relocates the trap into prose.

*Provenance: SCOPE-PIPE G1 ruling record, sha256 `4a164c97…` (full sha at §PS-82), lines 24–32 (§3); planner ruling, effective with PS-82's ratification per the record's header, 2026-08-03. Ruled without a PS id. Cited by the reference's C4.6-disposition row.*

### SCOPE-UI G1/G3 — display rulings: money/nav semantics; B1–B7; B7 amendment

> - **Navigation is entity-scoped.** The 2024 scope lists races *belonging to* the 2024 election.
> - **Money is window-scoped.** The 2024 scope's aggregate surfaces show the 2024 *window*.
>
> These coincide for everything except money booked on a candidacy of one election inside another election's window — the returners' shared-committee class, which exists because of F1 and the P1-B IE matching, not because of the selector.
>
> **Ruled:** the divergence is a symptom, not a design choice. **Do not resolve it by narrowing the money view to entity scope** — that would hide $663,609 / $401,217 / $340,740-class dollars entirely rather than relocate them. **Do not resolve it by widening navigation to the window** — that puts 2026 races in a 2024 view. The correct resolution is upstream: F1 (PS-77) and P1-E. This lane records the divergence and does not paper over it.

> ## B1. Does the selector expose 2027-municipal?
>
> The artifact holds **53 municipal races**, latent behind coming-soon, zero finance. §1 names the selector as "2026 | 2024" and is silent on municipal.
>
> - **(a) Two options — `2026 | 2024`.** Municipal stays unreachable until it has data. *Recommended.*
> - **(b) Three options, third disabled** — municipal visible but not selectable, signalling what is coming.
> - **(c) Three options, live** — 53 coming-soon shells reachable.
>
> **Recommendation (a).** A selector option leading to 53 empty shells teaches readers the control is unreliable. (b) is defensible if you want the roadmap visible, and is a one-line change later; (c) is not — under PS-79/B1 municipal has no window key, so any figure surface there fails loud, which is correct but not a reader experience.
>
> ## B2. Selector labels
>
> - **(a) `2026` · `2024`** — bare years.
> - **(b) `2026 Election` · `2024 Election`.**
> - **(c) `2026 School Board` · `2024 School Board`.** *Recommended.*
>
> **Recommendation (c).** Bare years read as a date filter, which is exactly the wrong mental model — the ruled model is that elections are entities and races belong to them. Naming the body makes the entity concrete and pre-empts "why doesn't 2025 exist." It also survives B1(b) later without rewording. Cost: longer pills.
>
> ## B3. What a 2024-scoped view is called in prose
>
> **Recommended: "the 2024 school board election"** in running prose, "2024 election" where space is short. **Avoid "cycle"** — it is a pipeline term that cannot express election membership (`'2027'` spans three elections) and should not leak into reader-facing copy.
>
> ## B4. Section ordering within a scope
>
> - **(a) Preserve today's ordering** minus the cross-election interleave. *Recommended.*
> - **(b) Re-sort by district number.**
>
> **Recommendation (a).** Ordering is not this lane's subject, and 2024's null `geo_key` currently sorts those chips first — an artifact of interleaving that disappears once scoped. Report at G2 what the within-scope order actually becomes; if it comes out arbitrary, that is a finding worth a small follow-on, not a redesign here.
>
> ## B5. What replaces the toggle where it sits
>
> Every 2026 race carries a toggle affordance today; 21 sections lose it.
>
> - **(a) Nothing — the space closes up.** *Recommended.*
> - **(b) A static line naming the election scope.**
> - **(c) A link to the same district's other-cycle race where one exists.**
>
> **Recommendation (a).** The toggle asserted a district-level correspondence the data model denies (§8.1 — disjoint namespaces, no crosswalk, geo None). **(c) reintroduces exactly that false assertion** and should not be taken. (b) is redundant once the global selector states the scope. Cross-cycle connection belongs at the person level, which is the by-person surface's job.
>
> ## B6. Empty and pending states a scoped view can reach
>
> Scoping creates states the unscoped view could not: an election with no races matching a filter; a scope where a previously-visible race is absent.
>
> **Recommended:** state visible by default, in the pattern the challenged-status fix established (`p1d-design-inputs` §4). Say what scope is active and that nothing matches it — **not** a bare empty region, which reads as a broken load. Exact strings proposed at G2 against the real states enumerated there.
>
> ## B7. The re-homed returner pointer
>
> The shipped string: *"Campaign finance for this candidate is reported under their current committee — see their 2026 race entry."*
>
> It is the **interim** by-person surface and retires only when the alias is live — a later lane. Re-homing it now must not upgrade it into something harder to retire.
>
> - **(a) Re-home verbatim.** *Recommended.*
> - **(b) Reword for the scoped context** (e.g. naming the 2026 election rather than "race entry").
> - **(c) Make it a link into the 2026-scoped view.**
>
> **Recommendation (a).** It is a ratified editorial string and this lane is not the place to reopen it; verbatim keeps the retirement clean. **(c) is the one to avoid** — a cross-scope link from a 2024 card into 2026 is a navigational cross-cycle assertion of exactly the shape B5(c) is rejected for, and it would make the string load-bearing as a link rather than a note. If the pointer reads poorly once re-homed, that is a finding for the by-person lane, which owns its replacement.

> ## F-2 (editorial half) — B7 amended. **RATIFIED by Ishan 2026-08-03: option (b).**
>
> The report is right that this is stronger than B7's "reads poorly" clause. It is **accuracy**.
>
> The shipped pointer says: *"Campaign finance for this candidate is reported under their current committee — see their 2026 race entry."* After this lane, the 2026 race entry shows only 2026-window money. **The 2024 dollars the pointer exists to explain are not there** — they are in the 2024-scoped spend tab, under the 2026 candidacy's name. The pointer would direct a reader to a place the money is not: a defect **introduced by this lane**, not inherited.
>
> B7(a) was ratified on a premise F-2 falsifies. "Chosen not discovered" covers accepting an interim gap; it does not cover shipping an actively misdirecting instruction.
>
> **Ruled — the destination clause is deleted.** The string at `render.js:647` (`FINANCE_FACET.on_current_record`) becomes:
>
> > **Campaign finance for this candidate is reported under their current committee.**
>
> The em-dash clause "— see their 2026 race entry" is **retired**.
>
> **Implementation constraints:**
> - **Deletion only. No new words.** The surviving text is the already-ratified wording, unmodified — do not reflow, re-punctuate beyond terminating the sentence, or "improve" it.
> - The exact post-edit string is pulled **verbatim from the diff** at G3 and reported as such, never reconstructed from this document.
> - **B7(a)'s no-op finding still stands for everything else:** the facet pointer is otherwise untouched, and it continues to render on the base path where it does today.
> - This supersedes B7(a) **only** as to the destination clause. The by-person lane still owns the pointer's eventual replacement, and this deletion deliberately leaves that unconstrained.
>
> **Why a deletion rather than a repoint:** the true half survives and the false half goes, so no new editorial claim enters the record and nothing beyond the deletion needs ratifying. Repointing at the 2024-scoped spend tab would have made a new navigational claim that the by-person lane would then retire again.

*Provenance, first block (money/nav semantics): SCOPE-UI G3 authorization (`scope-ui-g3-authorization.md`), sha256 `118e06103e266997c9373334675560ce2f5625e73261fc46d1c2475176fbb882`, lines 22–27 (§F-2 mechanism half); ruled 2026-08-03.*
*Provenance, second block (B1–B7): SCOPE-UI G1 display decisions (`g1-display-decisions.md`), sha256 `e2f687ce63649c168fd0f7765434017949d68acc3a5613b9101212b5b413ae25`, lines 42–97 (Part B); ratified by Ishan (the G3 authorization proceeds under them), with each decision's recommended option taken. Ruled without PS ids.*
*Provenance, third block (B7 destination-clause amendment): SCOPE-UI G3 authorization, sha256 `118e0610…` (above), lines 29–49 (§F-2 editorial half); option (b) ratified by Ishan 2026-08-03. Supersedes B7(a) as to the destination clause only. Cited by reference C5.5.*

### P1D-PERSON G1/G2 — display decisions D1–D14 and strings 1–13

The corrected decision map (the addendum `9352a5f9…` silently redefined two ratified ids; cite this map, per the G2 record):

> **Ids are not reused. The corrected map, with (iii) scope applied:**
>
> | id | subject | status | lane |
> |---|---|---|---|
> | D1 | frame under PS-86 → PS-89 rev 2 | ratified | this |
> | D2 | `direct.total` disposition → PS-91 rev 1, **withdrawn** by rev 2 | superseded | — |
> | D3 | IE deferral → PS-90 | ratified | this (display after P1-E) |
> | D4 | navigation; addressable person surface; durable-link clause | ratified | this |
> | **D5** | **naming and identity across elections** | **ratified, in force, not deferred** | this |
> | **D6** | **candidacy layout** — per-member sections, most recent first | **ratified, in force, not replaced** | this |
> | D7 | prior-run context; retire the banked sentences, no rewrite | ratified | this |
> | D8 | returner pointer retires, conditional on the affordance | ratified | this |
> | D9 | empty and pending states | ratified | this |
> | D10 | strings — 1–7 and 11 here; 8, 9, 10 defer | ratified | split |
> | **D11** | **`Person Links` editor column** | deferred | linkage lane (probable) |
> | **D12** | **searchable, sortable people index** | ratified | **index lane** |
> | **D13** | **index de-duplication — one human, one row** | **ratified** | **index lane** |
> | **D14** | **career-total semantics** (§2 below) | **ratified** | this, inherited by index |
>
> The addendum's §3 headings "D4 and D6 as amended" read as **D4 and D12**; its "D5 — deferred to
> its own lane" reads as **D11**. Cite this record for the map.

D14, the career-total semantics:

> **The rule:** the career total is Σ, over a person's member candidacies, of each member's
> own-election-window direct figure.
>
> Its load-bearing claim is SOURCED as of `probe-links-report.md` `969fd9f2…`: none of the five
> out-of-window singles has a counterpart candidacy at any match tier, no committee is claimed by
> two candidacies anywhere in the artifact, and no decline exists to point the other way.
>
> **Recorded so it is not re-argued:**
>
> - For the 18 returners it equals `by_person.direct.total` exactly at this vintage, and G3 asserts
>   that equality so a future divergence fires loudly rather than drifting.
> - For the five singles it excludes out-of-window money, and the exclusion rests on a verified
>   absence of a counterpart candidacy rather than on absence of a link.
> - Index total ≡ Σ of the person page's member sections — the reconciliation a reader can perform,
>   and PS-89's frame arithmetic.
> - The excluded money does not leave all surfaces: the 2024-scope spend tab and committee profiles
>   render it, untouched. PS-86's corollary holds.
>
> **The alternative is recorded as considered and not taken:** committee-lifetime
> (`by_candidate.all.direct`) matches the committee's filed total but breaks the column's own label
> in five live cases and makes the index disagree with the person page.
>
> **Substrate limitation, stated and not inferred past:** the `founded` field exists and is null
> for all 68 committees, so the artifact cannot distinguish a committee predating its candidate's
> race from a prior unattested candidacy. Bannon's rows begin 2022-09-29, before either
> school-board election in the artifact. The rule is correct either way, because it turns on
> attested candidacies rather than committee origin.

The ratified strings (the proposal text, transcribed verbatim from the issuing package):

> 1. **Member section heading, current:** `2026 school board election — District N`
> 2. **Member section heading, prior:** `2024 school board election — District N`
>    (B3's ruled prose form; "cycle" avoided.)
> 3. **Prior election, no itemized money:** `No itemized contributions reported for this election.`
> 4. **Divergent prior name** *(conditional on D5; ships only if the state occurs)*:
>    `Listed in 2024 as {name}.`
> 5. **Prior-run qualifier / notes:** rendered **verbatim from the data**, no wrapper sentence.
> 6. **IE disclosure line, under D3(A)** — *the only new editorial claim in this package*:
>    `Independent expenditures are reported separately and are not included in these totals.`

Dispositions as ratified at the G3 authorization (string 12's text is part of the ratification):

> | # | subject | source | disposition |
> |---|---|---|---|
> | 1 | member section heading, current | `abeefe80…` L299 | ships |
> | 2 | member section heading, prior | `abeefe80…` L300–301 | ships |
> | 3 | prior election, no itemized money | `abeefe80…` L302 | ships |
> | 4 | divergent prior name | `abeefe80…` L303–304 | **does not ship this lane** — §2 |
> | 5 | prior-run qualifier / notes (verbatim from data, no wrapper) | `abeefe80…` L305 | ships |
> | 6 | IE disclosure line | `abeefe80…` L306–307 | ships |
> | 7 | unresolvable person id | `9352a5f9…` §3 | ships |
> | 11 | out-of-window remainder | `54920c73…` §3 | ships, fires on exactly 5 |
> | 12 | person-surface career total label | this record | ships — text below |
>
> **String 12, ratified:** `Total direct contributions`

String 13, the affordance label (ratified at HALT-S13; G3 shipped the affordance with a
data-only name label because no string had been proposed — the omission is owned in the
issuing record):

> **Text:** `Campaign finance for this candidate →`
>
> **One word changed from the planner's own relay-15 recommendation**, which read *"for this
> person."* Flagged rather than shipped silently:
>
> - **`person` → `candidate`.** No reader-facing copy in the suite calls people "persons" —
>   that is the internal entity noun. The retired string used *"this candidate"*, so
>   `candidate` preserves both the reader's vocabulary and the card's own frame at the moment
>   the affordance is read.
> - **"all" deliberately absent.** *"All campaign finance"* would imply independent
>   expenditures are included, which is the assumption string 6 exists to prevent. The label
>   says where finance lives, not that it is complete.
>
> **One word reverses this** if `person` is preferred; the label is then re-ratified, not
> re-argued.

The citywide substitution in strings 1/2 (applied faithfully at G3, stated here by the
HALT-S13 fold-in so it is documented rather than incidental):

> - **Register accuracy fix, folded here because it is the same file and subject:** document
>   the citywide substitution in the string table — strings 1/2's `District N` slot is filled
>   by the race code where a race has no district (`2026 school board election — President`).
>   G3 applied it faithfully and reported it; the register should state it rather than leave
>   the substitution undocumented.

String 4's non-ship disposition:

> **Ratified: the divergent-name line is not built.** The render path is omitted from this
> lane's diff; the string remains drafted and unshipped.

*Provenance, six sources: strings — G1 decision package (`p1d-person-g1-decisions.md`), sha256 `abeefe80e29aebe992a49f40862b473c99f9feaca50ae4a601b6597a10d017ad`, lines 299–307; D-map and D14 — G2 ratification record, sha256 `54920c73…` (full sha at §PS-92), lines 39–59 and 106–132; dispositions and string 4's non-ship — G3 authorization record (`p1d-person-g3-authorization.md`), sha256 `1dbda314e31147b8f063015bcf1d9d8dd944e10af2ceb80e2ba5f618b61a0e01`, lines 24–36 and 47–48; string 13 and the citywide-substitution note — HALT-S13 brief (`halt-s13-brief.md`), sha256 `e11955dca8337fcb9d6e5c9f0dfd1a103a7e8d2781ce27d64575882a17384209`, lines 14–28 and 71–75, ratified by Ishan 2026-08-06 (relay 16, option (b)); D1–D10 issued at `d1a77ebc…` §4 (ratified by Ishan 2026-08-04); D11–D14 and sequencing (iii) ratified by Ishan 2026-08-05 at `54920c73…`; final dispositions ratified by Ishan 2026-08-06 at `1dbda314…`. Entry ruled by the G3 authorization §3, answering the G2 statement's flagged question. Cited by reference C5.7 (career-total rule).*

### EXCL-UNIFORM G1 — display decisions E1–E7 and strings 1–9

The ratified decision set (E4's added labelling condition and the strings' phrasing
constraint — name the term, never "post-2011" — are stated in the issuing records):

> | id | decision as ratified |
> |---|---|
> | **E1** | PS-93's uniformity clause amended — figure-by-figure, with explicit-selection carve-out |
> | **E2** | **(a)** the pre-2011 view is kept and **made deliberate** — curated, not emergent |
> | **E3** | corrected identity claims render; no claim renders against an empty funder set |
> | **E4** | $0-in-subject donors drop from the ranked list, **plus an explicit coverage statement on the list itself** |
> | **E5** | strings 1–4 as drafted; **strings 5 and 6 ratified at relay 26** |
> | **E6** | two paste reports, own protocols, **council first** |
> | **E7** | this lane lands before or with the discoverability lane |

Strings 1–4, ratified as drafted:

> **E5:** strings 1–4 ratified as drafted, sentence case:
> 1. `Total since the 2011 city council term`
> 2. `No contributions in the cycles this tool covers.`
> 3. `Before 2011 (outside this tool's cycles)`
> 4. `Contributions before the city council term seated in May 2011 are outside the cycles this tool covers.`

String 5 (the list-level coverage statement, discharging E4's added condition):

> **RATIFIED — string 5, list-level coverage statement:**
>
> 5. `This tool covers contributions from the city council term seated in May 2011 onward. Donors who gave only before then are not listed.`

String 6 (the pointer to the deliberate before-May-2011 view):

> **RATIFIED — string 6, the pointer E2(a) now makes coherent:**
>
> 6. `See contributions before May 2011`

Strings 7 and 8 (HALT-DUES; string 8's figures are the council artifact's and were
re-verified against the artifact at the landing commit):

> ## 3. Strings 7 and 8 — RATIFIED
>
> 7. **Flag cross-tab row, `pac_dues_funding`:**
>    `$0 — dues transfers are excluded from all totals`
>
> 8. **Methodology-level, council surface:**
>    `Transfers of member dues between political committees are excluded from all totals. In this dataset they account for $36,121,256.16 across 252 transactions.`

The `pac_dues_funding` disposition — option (ii) extended, with the reasoning against the
alternatives carried here by ratification (the row renders at $0 with string 7 and does not
disappear):

> ## 2. The `pac_dues_funding` disposition — option (ii) extended
>
> **The flag cross-tab excludes dues.** `pac_dues_funding` renders **$0** with string 7, and
> **does not disappear from the cross-tab.**
>
> **Why not (i), rendering the row from the excluded mass inline.** PS-94 requires the exclusion to
> bind the figure, and PS-93's carve-out permits reader-selected out-of-subject views only on the
> condition that they **never aggregate with in-subject money in a shared total**. A cross-tab with
> five in-subject rows and one excluded row shares an axis and invites summing — the same geometry
> objection as a shared-denominator bar, where labels do not cure what the geometry asserts.
>
> **Why not (iii), removing the row.** The flag/exclusion coextension is **contingent, not
> definitional** [SOURCED — stop report §4: every dollar it marks *is* a dues transfer, at this
> vintage]. If an editor ever flags a row not typed as a dues transfer, that row goes non-zero —
> either a typing error or an editorial judgment, and in both cases something you want visible.
> Removing the row destroys a future tell to tidy a present zero.
>
> **Why this is not inconsistent with E4**, where $0 rows were dropped: 2,853 unexplained zeros in a
> ranked donor list are noise, and one structural zero that explains itself is disclosure. The
> distinction is whether the zero carries information, not whether it is zero.

String 9 (the undated methodology disclosure; D16(iii) — no undated view exists, the exclusion is
disclosed by magnitude at methodology level, and no existing string is amended):

> 9. `This tool also excludes contributions with no usable date. Because their date is unknown, they cannot be placed in any cycle and are not shown in any view.`

*Provenance, two sources: E1–E7 and strings 1–6 — EXCL-UNIFORM G1 ratification record (`excl-uniform-g1-ratification.md`), sha256 `38540989bc0a3aa928bb4c6169f13816c486daf9dbcfce682c303a0e88e3634f` (revision 2), lines 24–32 (the E-table), 142–146 (strings 1–4), 103–105 and 110–112 (strings 5 and 6); ratified by Ishan 2026-08-06 (relays 24/26). Strings 7–8 and the `pac_dues_funding` disposition — HALT-DUES stop resolution, sha256 `5fb6766b…` (full sha at §PS-95), lines 87–93 and 66–85; ratified by Ishan 2026-08-07. Entry heading extended to strings 1–8 per the resolution §5 — one display-decision set, one entry, so citation never splits. PS-93's own text is at §PS-93, not here.*

*Provenance, string 9 and the no-view disposition: LEDGER-0 G3 (authorization sha256 `5017136c6b86b5ff5f847b6de7331faed4c8ed1c171e927913e60cd7dd4ee60a`; reasoning `ledger-0-g3-package-part1.md` §2, `911398da…`); ratified by Ishan 2026-08-07 as D16(iii). Ground: PS-93's carve-out condition — a named out-of-subject view must name what it is, and a view scoped by time cannot honestly present rows with no time, so the condition is satisfied by not rendering rather than by naming. The heading's range is extended to 1–9; strings 1–8 are unaltered.*

> At the register's id-less entry `EXCL-UNIFORM G1 — display decisions E1–E7 and
> strings 1–9`, the ratified string carrying the dues-exclusion disclosure, which reads
> pre-amendment:
>
> > > 8. **Methodology-level, council surface:**
> > >    `Transfers of member dues between political committees are excluded from all totals. In this dataset they account for $36,121,256.16 across 252 transactions.`
> >
> > (quoted byte-exact from the register at extraction lines 44–45 of `d1d390b1…`,
> > including the register's own `> ` markers; the pointer's index is string 8 of the
> > EXCL-UNIFORM G1 entry, located by the figure literal, which occurs once in the
> > register)
>
> is amended so that the figure and count render from the artifact rather than living in
> copy, reading:
>
> > Transfers of member dues between political committees are excluded from all totals.
> > In this dataset they account for {DUES_AMOUNT} across {DUES_COUNT} transactions.
>
> where `{DUES_AMOUNT}` renders `dues_excluded.amount` as currency to the cent and
> `{DUES_COUNT}` renders `dues_excluded.count`, both from the artifact the surface
> serves, at every magnitude including $0.00 and 0 (PS-101). If the field is absent or
> non-numeric, the sentence does not render — a partial sentence never ships.
>
> The index and the pre-amendment text above are a paired pointer under PS-129: if the
> located string at transcription does not match the quoted pre-amendment text byte for
> byte under a normalization applied to both sides and stated, the transcription halts,
> and neither half is corrected against the other by anyone but Ishan, in a new
> revision. The amendment carries no id (PS-93 pattern) and transcribes as an amendment
> block against the existing entry, which is not rewritten; all other strings of that
> entry are untouched.

*Provenance, amendment (the dues-exclusion disclosure renders from the artifact): ELEC-FIGURE-1 ratification package, revision 2 (`ELEC-FIGURE-1-ratification-package-rev2.md`), sha256 `218e6785b034f2c251c5ab1ecced5f30221dbe86c9a8b21410ec83a01f2341ae`, 10,152 B / 155 L, ruling region R3, lines 90–121, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-18 as drafted. Recorded under the PS-93 pattern: no id is allocated, the next free numbered id is untouched, and string 8's pre-amendment lines stand unaltered above, because an amendment says what now governs rather than editing the superseded reading away. The paired pointer was checked at the moment of use under PS-129 — the figure literal occurs exactly once in the register, and the located lines matched the package's quoted pre-amendment text byte for byte with no normalization required.*

### SBVOTE-1 G1+G3 — display strings 1–5

Strings 1–4 as ratified at G1, transcribed verbatim from the brief's V5:

> 1. **Empty-tool state** (no votes entered):
>    `Voting records for the Chicago Board of Education begin with the board seated in January 2025. Votes will appear here as they are recorded.`
> 2. **Appointed-member badge:** `Appointed` (elected members carry no badge — election is the
>    default the tool exists to track; the exception is what gets labeled).
> 3. **Member with no recorded positions** (roster present, votes blank):
>    `No recorded votes yet for this member.`
> 4. **Methodology sentence:**
>    `Vote positions are entered from public Board of Education records and meeting minutes; each vote links to its source.`

String 5, ratified at G3 as D-4's seat label:

> 5. **Vacant seat label:** `Vacant` — the label a seat with no member renders under, with
>    **no member page**. The seat is a real fact about the board and is carried as one; the
>    string is the embed's, never the artifact's.

Amended at SBV-BOARD-1 G1b, 2026-08-17. String 4 is superseded by the text below; the entry above is not rewritten, and strings 1, 2, 3 and 5 are untouched. Transcribed verbatim:

> At the register's id-less entry "SBVOTE-1 G1+G3 — display strings 1–5", the
> ratified string numbered **4**, the methodology sentence, which reads
> pre-amendment:
>
> > Vote positions are entered from public Board of Education records and meeting
> > minutes; each vote links to its source.
>
> is amended to read, verbatim:
>
> > Vote positions are entered from the Board Rule voting data file, which compiles
> > public Board of Education records and meeting minutes; each vote links to its
> > source.
>
> The index and the pre-amendment text above are a paired pointer: if the string
> numbered 4 at transcription does not match the quoted pre-amendment text byte for
> byte, the premise has failed and the transcription halts. Neither half is corrected
> against the other by anyone but Ishan, in a new revision.
>
> The amendment carries no id (PS-93 pattern) and transcribes as an amendment block
> against the existing entry, which is not rewritten. Strings 1, 2, 3 and 5 of that
> entry are untouched.

*Provenance, two sources: strings 1–4 — SBVOTE-1 G1 brief (`sbvote-1-g1-brief.md`), sha256 `9bede0e526270f47a2514f24a1859d65a0e95c558651f69f8587493f1e251e31`, lines 69–76 (§V5), ratified by Ishan 2026-08-08. String 5 — SBVOTE-1 G3 decision record (`sbvote-1-g3-decision-record.md`), sha256 `5d22cf1ca32bd891bba6a5badbdd3c5735681d4c7d12aa1b8ecddcb8a178a1b9`, §D-4; ratified by Ishan 2026-08-08. **Entry name of record:** the brief anticipated `SBVOTE-1 G1 — strings 1–4`; the set gained string 5 at G3, so the heading names both gates — the rename is deliberate and is why a citation to the anticipated name resolves here. Id-less per PS-88, the ratified form for a display-decision set. The strings ship with the school-board embed (HALT-SBV-C), which is launch-gated and not authorized at this commit; the entry records what was ratified, not what has rendered.*

*Provenance, amendment (the sources sentence names Board Rule as the vote-data origin): SBV-BOARD-1 ratification addendum R-BR, revision 3 (`SBV-BOARD-1-ratification-addendum-RBR-rev3.md`), sha256 `5e9c942b99b76f7da90d6808c85297527139ea7a2ecae3736a06135c356dc5ce`, 6,088 B / 110 L, §R-BR3, lines 66–86, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-08-17. Rev 3 supersedes rev 2 (`76863d048b92629057c958f70994ae8b7fb01f014f33b7e6c5484f9af80a5c51`, 4,832 B / 87 L), which supersedes rev 1 (`85e024345e1cab3e075bb3b749d453c540a477d46415593760e9af14527d4aad`, 4,034 B / 72 L); both filed aside, neither extracted from, and every span above re-derived from rev 3's own bytes rather than carried from rev 2. Recorded under the PS-93 pattern: no id is allocated, and the pre-amendment string 4 stands unaltered above because transcription is never harmonization — an amendment says what now governs rather than editing the superseded clause away. **The amendment's own paired-pointer clause was executed before this transcription, not after:** the entry was located by content (one heading match) and the item numbered 4 found by content within it, and the register's string 4 was compared to the pre-amendment text quoted inside the ruling — equal at 117 characters, under a normalization applied to both sides and stated here, namely strip quote markers and backticks and collapse the source's line-wrap whitespace to single spaces, no other change. Had they differed the transcription would have halted with neither half corrected. **The clause exists because rev 2 failed it:** rev 2 directed the amendment at string 1, which is the empty-tool state, and the executor held rather than transcribing a misdirected amendment or renumbering inside a fence — planner error 100, ratified 2026-08-17, with rev 3 moving the pre-amendment text inside the fence so the pointer is checkable against its own quotation. **One placement note, stated rather than left for a reader to discover:** the amendment's ratified text does not open with the `**Amendment (lane, date).**` phrase that PS-93's, PS-98's and PS-111's amendment sources each carry in their own first line, so that label is not manufactured here; the lane and date are carried in the register's own prose immediately above the quoted block, in this entry's existing idiom, and the ruling text begins where the quote begins.*

### SBVOTE-1 — D-2 as amended (a′)

The roster conformance predicate, ratified as an amendment to the G3 decision record's D-2 and
transcribed verbatim:

> **Vocabulary:** `seat_type` is lowercase `elected` | `appointed`, exactly. **Dates are ISO
> `YYYY-MM-DD` wherever present.**
>
> **`term_start` is required-and-ISO iff `name` is non-blank.** A member row (non-blank `name`)
> with a blank or non-ISO `term_start` is a **fatal validation error naming the row**. A vacancy
> row (blank `name`) carries no `term_start`, and its blank is conforming — an accurate fact
> about a seat with no member, per D-4.
>
> **`term_end` is ISO-if-present and always optional.** A sitting member has no known term end;
> blank is the accurate value. A present-but-non-ISO `term_end` is fatal.
>
> **The governing predicate is `name` non-blank — "this row describes a member" — and it is the
> same predicate that governs `member_id` minting** (minted iff `name` non-blank, per the
> authorization's B.3 reconciliation). Vacancy semantics live in exactly one place; no column
> re-derives them.
>
> Assert-strictly-at-validation stands unchanged: nothing is normalized at ingest, and every
> violation of the above is fatal and row-named.

*Provenance: SBVOTE-1 D-2 amendment record (`sbvote-1-d2-amendment.md`), sha256 `7d0b450f6f04962ec263ac434ce18bc244ae4fca0fbe5d6411f3d8be642a6c97`, lines 15–32; ratified by Ishan 2026-08-08. **Amends D-2 of the G3 decision record** (`5d22cf1c…`) and governs over it; D-1, D-3, D-4 and D-5 are untouched. Occasion: the letter of D-2, applied to the sha-verified roster bytes, failed all 21 rows on blank `term_end` and the vacant seat on blank `term_start`, colliding with D-4's ruling that the vacancy is real — recorded at the P0 attestation (`sbvote-1-p0-attestation.md`, sha256 `ee09b45e3b428e99098e5e3d136ca12ca9eff94eb40a4662e835da4fbbdf688f`). **Predicate-only by ratification:** the amendment record's two adoptions and its reproduction-convention correction are deliberately NOT part of this entry — the convention fix and the self-test extension were discharged in commit `5afffa9c4c14c03833ce3e0d5c81da663085a62f`, and the green-at-zero-by-enumeration adoption binds lane reporting rather than stating a rule. Implemented as the MEMBER-1..7 checks; id-less, and no PS id is allocated — that a general validation predicate is numbered-ruling-shaped is recorded as a banked question, not acted on.*

### SBFIN-1 — finance state strings 1–4

The four states a member page's finance section can render, ratified at HALT-B diff review and
transcribed verbatim:

> 1. **No record** (no candidacy, or only `inc-` placeholder rows — 4 of 21 members):
>    `No campaign finance records are on file with the State Board of Elections for this member.`
> 2. **Thinness** (a candidacy resolves but carries no itemized donor detail — 3 of 21):
>    `Itemized donor detail for this campaign is not yet ingested; totals are computed from state filings.`
> 3. **Industry-bar disclosure**, rendered on every bar that renders:
>    `This chart classifies {N}% of this member’s donor dollars by industry; individual donors and not-yet-classified contributions are excluded.`
> 4. **Below threshold**, the PRIMARY bar-section state:
>    `Industry classification of this member’s donors is still in progress — {N}% of donor dollars are classified so far, not yet enough to chart reliably.`
>
> `{N}` is the member's own `substantive_share`, rendered from the artifact's precomputed value
> and **never recomputed in the embed**. String 4 is drafted as a primary state, not a fallback:
> measured at HALT-A, only 5 of the 13 donor-detail pages clear the ratified 50% threshold, so
> the industry bar does not render on **16 of 21 member pages** and string 4 is the more visible
> of the two bar strings.

**String 3 SUPERSEDED at SBFIN-2 HALT-B.** The replacement, ratified at B's diff review:

> 3′. **Industry-bar disclosure**, rendered on every bar that renders:
>    `{N}% of these donor dollars carry a substantive industry tag; the rest are individual donors or not yet classified, and appear as their own segments.`

> **Why the original could not stand.** String 3 asserted that individual donors and
> not-yet-classified contributions were *excluded* from the chart. At SBFIN-2 B the bar became
> the council's labeled per-industry bar (D2-D, exit 1), and `Individual Donor` and
> `Not Yet Classified` are industry tags in the vocabulary — so they render as their own labeled
> segments. The sentence would have become false on the page that carries it. The **threshold
> gate is unchanged** (the bar still renders only at `substantive_share >= 0.50`); what changed
> is that the sentence now describes what `{N}` measures rather than what the chart omits.
>
> **Two clauses of the original survive verbatim in force:** `{N}` is still the artifact's
> precomputed `substantive_share` for a stored election scope, and string 4 is unchanged. The one
> exception, stated rather than left implicit: under the **All elections** scope there is no
> stored coverage record, so `{N}` is derived at render by the same bucket summation the builder
> uses — asserted equal by the render fixture, so render and gate still cannot disagree.
>
> **Measured at SBFIN-2 B:** the per-election rebase moves the count from 5 of 13 members to
> **7 of 26 election buckets** clearing the threshold. The 16-of-21 figure in the paragraph above
> is SBFIN-1 vintage and is superseded by that measurement, not by re-derivation.

**Also ratified at SBFIN-2 HALT-B**, id-less with strings 1–4, per the same convention:

> 5. **All-elections scope label:** `All elections`
> 6. **All-elections disclosure**, rendered whenever that scope is active:
>    `Combined across every school board election this member has run in, including runs for a different seat.`
> 7. **The self-funding-tag distinction** (SBFIN-2 F11), rendered only where the
>    `self-funding` industry tag is actually present in the charted scope:
>    `A “Self-Funding / Candidate Loan” segment is an industry tag on the donor, not the candidate’s own money: contributions the candidate made to their own committee are excluded from this chart and shown in the Self-funding tile above.`
>
> String 7 exists because two different classifiers share one word. The industry tag sits on the
> **donor**; the `is_self` stream is a **relational** stamp meaning the donor identity-matches the
> recipient candidate. The live case that forced the string: a member's spouse carries the
> self-funding tag for `$47,000.00` and is **not** `is_self`, so that money is inside Raised and
> belongs in the chart, while the candidate's own `$33,050.00` is excluded from it and tiled
> separately. Rendering the bare word twice, meaning two things, was the alternative.

*Provenance: SBFIN-1 G2 authorization (`sbfin-1-g2-authorization.md`, sha256 `2de786ac712eb1ef36851d96d31117b450defdd2d346d8ec5b6ef8019bb01d21`) B.3, strings 1–3 as drafted there; string 4 replaced per the HALT-B addendum (`sbfin-1-halt-b-addendum.md`, sha256 `fb0c8c01d808ffa7d7a0df16440388f991d3c585654a7ca82e8488396cb609e7`) item 2, whose replacement draft carries the measured share. Ratified by Ishan at the HALT-B diff. The adapted Spend-by-Member copy — the council's Spend-by-alder strings with `ward's council race` → `Board seat's race` and `alder` → `member` — follows the ratified-at-review convention and carries NO register entry, per the authorization's B.5. Id-less; no PS id allocated.*

### SBV-PORT-1 — display strings R5a and R6

Two display strings ratified with the SBV-PORT-1 ratification package, transcribed verbatim:

> **R5a — Cast-by display string**
>
> > Vote cast by {name}, who held this seat at the time.
>
> The asterisk marker is the embed's; the name is the artifact's.

> **R6 — President methodology sentence**
>
> The school-board voting tool's methodology carries, verbatim:
>
> > The Board President votes only to break ties.
>
> Blank President position cells are structural under this sentence, not missing data.

*Provenance: SBV-PORT-1 ratification package, revision 1 (`SBV-PORT-1-ratification-package-rev1.md`), sha256 `5c9c6225970e87cdc3304f1036d49babd239521560efd013a69028b316ad51b6`, 4,870 B / 81 L — §R5a, lines 54–55, and §R6, lines 58–60 — both transcribed verbatim from the marked ruling region. Ratified by Ishan 2026-08-13. **One presentational transform, stated rather than left for a reader to discover:** the register's own quote prefix is applied to every transcribed line, so each source's own `>` string line appears here as a nested quote; the two headings are the sources' own, promoted to bold because the register reserves `###` for entries. No character of either ruling's text is otherwise altered. Id-less per PS-88, the ratified form for a display-decision set, and named for its lane after the pattern of §"SBVOTE-1 G1+G3 — display strings 1–5" and §"SBFIN-1 — finance state strings 1–4"; no PS id allocated. R5a is invoked by PS-121, which carries the cast-by mechanism and is the reason the marker and string exist; R6's blank-cell clause is what makes the President column's `n/a` folding under PS-119 structural rather than a gap. R6's wording is the planner's proposal from Ishan's stated direction, ratified as drafted.*

### SBV-PORT-1 G2R — key-votes methodology strings

The methodology copy ratified with SBV-PORT-1 ratification package 2, transcribed verbatim:

> **P2-R3 — Key-votes methodology strings**
>
> The school-board methodology carries, verbatim:
>
> > Some votes carry a key vote designation. A key vote is one that drew significant public
> > attention — through community or advocacy pressure, sustained media coverage, or because
> > it was novel or precedent-setting.
> > The key-vote label is an editorial judgment about prominence, not a different way of
> > counting the vote. A key vote is recorded with the exact same factual Yes / No / Present
> > / Not recorded positions as every other vote; it is simply surfaced more prominently.

*Provenance: SBV-PORT-1 ratification package 2, revision 1 (`SBV-PORT-1-ratification-package-2-rev1.md`), sha256 `b88d016a52b3cda574eba18a38308cf5b3f760d7b2099ab8a418c7ee58d2f30c`, 5,924 B / 87 L, §P2-R3, lines 31–37, transcribed verbatim from the marked ruling region; the register's own quote prefix is applied to every line, so the source's `>` string lines appear nested, and the source's `###` heading is promoted to bold because the register reserves `###` for entries — no character of the ruling text is otherwise altered. Ratified by Ishan 2026-08-15. Id-less per PS-88, the ratified form for a display-decision set, and named for its lane and gate after the pattern of §"SBVOTE-1 G1+G3 — display strings 1–5". Entered as a **new** entry rather than accreted into §"SBV-PORT-1 — display strings R5a and R6": that heading names its contents by ruling id, so adding a third would have required a rename, and the two sets govern different surfaces. **The package's P2-R3 conditional was tested before transcription and did not fire** — whether the council's governing key-votes strings carry a register entry was measured at G2R, and they do not: a search of this register for `key vote`, `key-vote`, `featured vote` and `prominence` resolves only to PS-114's unrelated "ballot prominence", so no register form conflicts with this mirror. The two deliberate divergences from the council's strings — the "divided votes" framing dropped, and the council's `Absent` position name replaced by `Not recorded` — are the package's, recorded in its apparatus; the council strings themselves were relayed verbatim into the drafting context at SBV-PORT-1 G2 (`c02d3548…`) item 7(a) per the class-3 rule. No PS id allocated.*

### SBV-BOARD-1 — display decisions D-R2a–D-R2d

Four display decisions ratified with the SBV-BOARD-1 ratification package, transcribed verbatim:

> **D-R2a — Tab label:** `The Board`
>
> **D-R2b — President page heading:** `The Board President`
>
> **D-R2c — Roster row content:** each row renders the member's name, seat code, the
> appointed/elected designation, and term start where present — the same facts the
> member page renders today, no more. The vacancy row renders the seat code and the
> ratified vacancy string.
>
> **D-R2d — President roster row:** renders the name and the designation
> `Board President` in place of a seat code.

*Provenance: SBV-BOARD-1 ratification package, revision 1 (`SBV-BOARD-1-ratification-package-rev1.md`), sha256 `ffdb627fc8768313f51b63a678e58985f563fde6cfe94f9994a2473c3694ddad`, 11,406 B / 198 L, §R2, lines 82–92, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, with the text after the marker unaltered character for character — the same transform stated at §PS-127 and for the same reason. Ratified by Ishan 2026-08-17 as drafted. Id-less per PS-88, the ratified form for a display-decision set, and named for its lane after the pattern of §"SBV-PORT-1 — display strings R5a and R6" and §"SBVOTE-1 G1+G3 — display strings 1–5"; no PS id allocated. Entered as a **separate** entry from §"SBV-BOARD-1 — funding methodology heading and strings F1–F6", ratified in the same package at the same moment: the two sets govern different surfaces — the roster tab and member page here, the methodology tab there — which is the same ground on which §"SBV-PORT-1 G2R — key-votes methodology strings" was kept separate from its lane's earlier entry. D-R2b's text deliberately matches the heading the methodology tab already carries above R6's sentence; that incumbent heading is an unratified literal, and whether one ratified string comes to serve both sites is a mechanical question at implementation, not a ruling made here. D-R2c's "ratified vacancy string" and D-R2d's designation are display content only; the roster tab's prohibition on per-seat counts is ruled at §PS-127 (v), not here.*

### SBV-BOARD-1 — funding methodology heading and strings F1–F6

The funding-methodology heading and six strings ratified with the SBV-BOARD-1 ratification package, transcribed verbatim:

> **D-R4h — Methodology funding heading:** `How the money figures work`
>
> **F1 — Sources:** `Campaign finance figures are computed from committee filings
> with the State Board of Elections.`
>
> **F2 — Scope:** the methodology re-emits the ratified all-elections disclosure
> (SBFIN-1 string 6) verbatim from its existing string-table entry:
> `Combined across every school board election this member has run in, including runs
> for a different seat.`
>
> **F3 — Streams:** `Direct contributions to a candidate's committee and independent
> spending supporting or opposing a candidate are different kinds of money. Each is
> totaled within its own stream, and no combined figure of the two is shown for any
> member.`
>
> **F4 — Dues:** `Transfers of member dues between political committees are excluded
> from all totals. In this dataset they account for {DUES}.` The figure renders from
> the artifact and is never written into copy; the sentence renders at every
> magnitude including $0.00.
>
> **F5 — Classification:** `Industry classification of donors is an editorial layer
> and is always in progress. Each chart states how much of the money it shows carries
> a substantive industry tag, and money without itemized donor detail remains in a
> member's totals even where a chart cannot break it down.`
>
> **F6 — Correlation:** `These figures place money and votes side by side. They do
> not assert that one caused the other.`

The scope of `{DUES}`, ratified as addendum R4a and transcribed here with these strings per its own amendment note, verbatim:

> `{DUES}` renders the excluded dues-transfer magnitude of the school-board finance
> artifact's own dataset: the value the school-board builder accumulates from exactly
> the rows its dues exclusion skips, within its own committee scope and after its own
> prior filters, emitted into the artifact at each build. The rendered figure is that
> emitted value at the artifact's current vintage, whatever it is, $0.00 included.
> No figure from any other dataset — the elections artifact at large, the council
> dataset, or any future scope — answers to F4's "this dataset."

*Provenance: two sources, both transcribed verbatim from their marked ruling regions, with the source's own `>` prefix carried across at the same level rather than nested and the text after the marker unaltered character for character — the transform stated at §PS-127. **The heading and F1–F6:** SBV-BOARD-1 ratification package, revision 1 (`SBV-BOARD-1-ratification-package-rev1.md`), sha256 `ffdb627fc8768313f51b63a678e58985f563fde6cfe94f9994a2473c3694ddad`, 11,406 B / 198 L, §R4, lines 131–157. **The `{DUES}` scope paragraph:** SBV-BOARD-1 ratification addendum R4a (`SBV-BOARD-1-ratification-addendum-R4a.md`), sha256 `fa6686a240fa1094ccb68432f8ba952b7c9854c24f7d559855963b5bd3c550ea`, 1,968 B / 31 L, §R4a, lines 15–21. Both ratified by Ishan 2026-08-17 as drafted. Id-less per PS-88; R4a carries no id of its own per the PS-93 pattern for amendments and transcribes into this entry rather than beside it, as its amendment note directs; no PS id allocated for either. **This entry discharges the funding-methodology gap** carried as an open item since SBFIN-1 put finance data on a surface whose methodology tab carried none — folded into this lane by Ishan's ratification of 2026-08-17 rather than taken as a lane of its own. **F2's citation was tested before transcription and resolves:** `SBFIN-1 string 6` is the all-elections disclosure numbered 6 in the block "Also ratified at SBFIN-2 HALT-B, id-less with strings 1–4" under §"SBFIN-1 — finance state strings 1–4", and its text there matches F2's quotation. **F4's `{DUES}` was measured before this transcription and is not hypothetical:** the finance artifact carries no such field today and the school-board builder's dues exclusion is a single unaccumulated skip, so the value R4a rules to be rendered is one the builder does not yet emit; the magnitude at the artifact's current vintage measured $0.00 across zero rows, which is the case F4's own "every magnitude including $0.00" clause and PS-101 provide for. The emission is this lane's build work and rides the commit that creates it; nothing in this entry asserts the field exists.*

### SBV-BOARD-1 — Board Rule methodology attribution

The methodology attribution ratified with SBV-BOARD-1 addendum R-BR, transcribed verbatim:

> The school-board voting methodology carries, verbatim, rendered with "Board Rule"
> as a link to https://board-rule.ghost.io/:
>
> > All vote data in this tool is drawn from the voting data file maintained by
> > Board Rule, a newsletter covering the Chicago Board of Education.
>
> The sentence renders in the votes-methodology region, adjacent to the existing
> sources sentence, before the funding section.

*Provenance: SBV-BOARD-1 ratification addendum R-BR, revision 3 (`SBV-BOARD-1-ratification-addendum-RBR-rev3.md`), sha256 `5e9c942b99b76f7da90d6808c85297527139ea7a2ecae3736a06135c356dc5ce`, 6,088 B / 110 L, §R-BR1, lines 36–43, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, and the ruling's own nested quote — the display sentence itself — is preserved at its own depth, text unaltered character for character. Ratified by Ishan 2026-08-17. Id-less per PS-88, the ratified form for a display-decision set, and named for its lane after the pattern of §"SBV-PORT-1 — display strings R5a and R6"; no PS id allocated, and the next free numbered id is untouched by this commit. Rev 3 supersedes rev 2 and rev 1, both filed aside and neither extracted from; R-BR1's text is character-identical across revisions but its line span is not, and the span above was re-derived from rev 3's own bytes. The sentence's placement clause is a render instruction that binds the lane's methodology commit, not a claim about what the surface carries today: at this commit the methodology region carries no Board Rule attribution, and this entry is the ruling that puts one there. The link target is the ruling's, transcribed as given; the characterization of Board Rule as a newsletter covering the Chicago Board of Education is the ratification's own, checked planner-side against the site and recorded in the addendum's apparatus.*

### SBV-BOARD-1 — Board Rule vote-surface attribution footer

The vote-surface footer ratified with SBV-BOARD-1 addendum R-BR, transcribed verbatim:

> Every school-board voting surface that renders vote positions or vote records
> carries at its foot, verbatim, with "Board Rule" as a link to
> https://board-rule.ghost.io/:
>
> > Vote data from the Board Rule voting data file.
>
> The scope is functional, not enumerated: a surface carries the footer exactly when
> it represents votes. At current HEAD that is the member view's vote list, the
> complete record, the all-seats matrix, and the key-votes surface. The roster tab
> carries no footer while it represents no votes (R1(v)); the President page carries
> the footer exactly when its vote table renders (R1(iii)–(iv)). No council or
> elections surface carries it under this ruling.

*Provenance: SBV-BOARD-1 ratification addendum R-BR, revision 3 (`SBV-BOARD-1-ratification-addendum-RBR-rev3.md`), sha256 `5e9c942b99b76f7da90d6808c85297527139ea7a2ecae3736a06135c356dc5ce`, 6,088 B / 110 L, §R-BR2, lines 49–60, transcribed verbatim from the marked ruling region, under the same transform stated for §R-BR1 above. Ratified by Ishan 2026-08-17. Id-less per PS-88; no PS id allocated. Entered as a **separate** entry from §"SBV-BOARD-1 — Board Rule methodology attribution", ratified in the same addendum at the same moment, on the ground the SBV-PORT-1 G2R entry used: the two govern different surfaces — the methodology region there, every vote-representing surface here — and a single heading naming both would have to be renamed by any third. **The ruling's "at current HEAD" enumeration is the ratification's own reading of the surfaces, not a register measurement**, and it is deliberately subordinate to the functional rule stated in the same clause: the scope is what represents votes, and the four named surfaces are that scope's extension at the moment of ratification, not its definition. The cross-references to R1's clauses resolve to §PS-127, whose clause (v) keeps counts off the roster tab and whose clauses (iii)–(iv) make the President's vote table conditional; the footer inherits that conditionality rather than restating it. The prohibition on council and elections surfaces is the ruling's own and matches this lane's standing scope.*

### ELEC-METH-1 — council methodology strings C1–C4

The council methodology strings ratified with the ELEC-METH-1 ratification package, transcribed verbatim:

> The elections tool's **city_council** methodology, ratified as a set. These strings
> render only when `city_council` is a member of the methodology allowlist (PS-112's
> gate), which no commit of this lane performs.
>
> 1. **C1, subject:** `This page covers campaign finance for Chicago's city council
>    elections.`
> 2. **C2, source:** `Contribution data comes from committee filings with the Illinois
>    State Board of Elections.`
> 3. **C3, windowing:** `Contributions are counted by date within each election's
>    window, not by the cycle label a filing carries.`
> 4. **C4, dues disclosure (artifact-rendered; the EXCL-UNIFORM G1 amendment's form,
>    applied to this surface):** `Transfers of member dues between political committees
>    are excluded from all totals. In this dataset they account for {DUES_AMOUNT}
>    across {DUES_COUNT} transactions.` — where `{DUES_AMOUNT}` renders
>    `dues_excluded.amount` as currency to the cent and `{DUES_COUNT}` renders
>    `dues_excluded.count`, **both from the artifact the surface serves**
>    (`election-data.json`), at every magnitude including $0.00 and 0 (PS-101). If the
>    field is absent or non-numeric, the sentence does not render — a partial sentence
>    never ships.
>
> The tool-wide verification figures (data currency, match rate, committee count, known
> gaps and their total) continue to render from the two runtime verification artifacts
> through the existing verify path, never written into copy.
>
> **Scope of the set:** these four strings are the ratified council methodology as of
> this lane. The data arc that enlists `city_council` measures the live tool and may
> extend the set only by ratification. PS-96's residual-disclosure obligation attaches
> if and when a donor-grain keyed figure ships on this tool; none renders today
> [G0 report, G0.5], so no residual string is authored ahead of its figure.

> **Amendment (CNCL-DATA-1 P2, 2026-08-30) — C5 extends the set.** The council methodology set
> gains a fifth string, ratified as the brief's R4:
>
> **C5, data currency:** `Contribution data is current through {DATA_THROUGH}, from the
> Illinois State Board of Elections bulk export of {PULL_DATE}.` — where `{DATA_THROUGH}`
> renders the artifact's stated receipts edge (2026-08-01 on this vintage) and
> `{PULL_DATE}` the sealed vintage's pull date (2026-08-20), both from the artifact the
> surface serves; if either field is absent the sentence does not render.

*Provenance: ELEC-METH-1 ratification package, revision 1 (`ELEC-METH-1-ratification-package-rev1.md`), sha256 `97423e822fbf148d4c689fc72355429430e95895b34abdaefce6dc3edb582845`, 11,481 B / 180 L, region R1, lines 19–47, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in relay 2026-08-19 as drafted — the package states nothing was amended. Id-less per PS-88; no numbered id is allocated for it and the next free numbered id is untouched.*

*Provenance, amendment (C5 extends the set): CNCL-DATA-1 P2 brief, revision 1 (`cncl-data-1-p2-brief-rev1.md`), sha256 `6fb7308145741c6e0b1f6d16f3318fb150a52928a27f44bdbe10b582000e2534`, 6,471 B / 102 L, region R4, lines 73–77, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in chat 2026-08-30 as drafted (R4 "C5 as drafted"), recorded at P2.0. Recorded under the PS-93 pattern: no id is allocated and C1–C4 stand unaltered above; the set's own "extend only by ratification" clause is what this amendment exercises. `{DATA_THROUGH}` had no field on any served artifact at the P2 G0 measurement (report `2e71065e…`, §G0.3); its materialization is ruled at the P2 R8-as-applied entry below.*

### ELEC-METH-1 — mayoral methodology strings M1–M4

The mayoral methodology strings ratified with the ELEC-METH-1 ratification package, transcribed verbatim:

> The elections tool's **mayor** methodology, ratified as a set, authored from nothing
> [G0.10]. These strings render only when `mayor` is a member of the allowlist, which
> no commit of this lane performs.
>
> 1. **M1, subject:** `This page covers campaign finance for Chicago's 2027 mayoral
>    election.`
> 2. **M2, source:** `Contribution data comes from committee filings with the Illinois
>    State Board of Elections.`
> 3. **M3, candidacy posture:** `Candidates appear here when their candidacy is
>    documented in a public filing. This tool does not anticipate candidacies.`
> 4. **M4, dues disclosure:** identical to C4 in text and binding, rendered from the
>    same artifact fields under the same all-magnitudes and no-partial-sentence rules.
>
> **What this set deliberately does not say:** nothing about any person, committee, or
> identification. The attested committee 34198 ↔ Johnson ↔ office Mayor identification
> exists only in the ELEC-IDENTITY-1 package and its ISBE captures, not in the repo
> [G0.10]; a published sentence whose sole source is a file outside the repo is the
> rev-P custody exposure on a reader-facing surface, and D-17/PS-107 forbids the
> registry row that would repo-source it. M3 states the method instead of the instance.
> Identification stops where its source stops.

*Provenance: ELEC-METH-1 ratification package, revision 1 (`ELEC-METH-1-ratification-package-rev1.md`), sha256 `97423e822fbf148d4c689fc72355429430e95895b34abdaefce6dc3edb582845`, 11,481 B / 180 L, region R2, lines 51–70, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in relay 2026-08-19 as drafted — the package states nothing was amended. Id-less per PS-88; no numbered id is allocated for it and the next free numbered id is untouched.*

### ELEC-METH-1 — methodology figure posture and the member-branch subject invariant

The methodology figure posture and the member-branch subject invariant, ratified with the ELEC-METH-1 ratification package, transcribed verbatim:

> **(i) Figure posture (decision F).** No literal figure lives in ratified methodology
> copy on the elections tool. A methodology figure renders from the artifact the
> surface serves or from the runtime verification artifacts, and a sentence whose
> figure cannot render does not render partially. Office-scoped render support — the
> office parameterization of the methodology view and the binding of C4/M4's fields —
> is **prerequisite work of the data arc that enlists the office**, named on that arc's
> brief [G0 findings F3, F5]; PS-112's gate is what enforces that the methodology
> cannot ship without it.
>
> **(ii) Member-branch subject invariant (decision D′).** Each member office of the
> methodology allowlist renders a methodology whose subject names its own office; a
> member office rendering another office's subject copy is a gate failure. The
> invariant is asserted in the gate on **rendered output per member office**, closing
> the measured hole at F2 [G0 report] where the anti-copy assertion lived only in the
> non-member branch and evaporated for exactly the office a future key enlists.

*Provenance: ELEC-METH-1 ratification package, revision 1 (`ELEC-METH-1-ratification-package-rev1.md`), sha256 `97423e822fbf148d4c689fc72355429430e95895b34abdaefce6dc3edb582845`, 11,481 B / 180 L, region R4, lines 105–119, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in relay 2026-08-19 as drafted — the package states nothing was amended. Id-less per PS-88; no numbered id is allocated for it and the next free numbered id is untouched.*

### CNCL-DATA-1 P2 — the verify sentence (R11)

The elections tool's verification sentence, ratified with the P2.1 ratification package, transcribed verbatim; it replaces the incumbent whole and renders tool-wide:

> Every data update, we reconcile the itemized contributions we hold against each committee’s
> sworn quarterly totals — the figures the committee itself filed under oath — period by period.
> As of {PULLED}, across all elections this tool covers, our itemized data matches
> {MATCH_RATE}% of sworn direct-contribution dollars across {N_COMMITTEES} candidate committees,
> and every divergence is individually accounted for: {N_GAPS} known gaps, netting to
> {NET_TOTAL} ({GROSS_TOTAL} across both directions). In {N_UNDER} of them a committee’s sworn
> cover total exceeds what its own itemized schedules account for — a divergence in the source
> filings themselves, which we disclose rather than reconstruct; {N_OVER} run the other way,
> where itemized rows exceed the sworn total or the divergence arises from our own comparison
> window rather than from the filing, and are disclosed on the same terms.
>
> **Bindings**, all from the two runtime verification artifacts through `loadVerify`:
> `{PULLED}`, `{MATCH_RATE}`, `{N_COMMITTEES}`, `{N_GAPS}` as today. `{NET_TOTAL}` is the signed
> sum of `gaps[].amount`, rendered by a signed money form: `−$N` (U+2212 minus) when negative,
> `$N` when positive, `$0` when zero, rounded as `money()` rounds. `{GROSS_TOTAL}` is the sum of
> `|amount|`, rendered by `money()`. `{N_UNDER}` counts entries with `amount < 0`; `{N_OVER}`
> counts entries with `amount > 0`. The paragraph renders only when `N_UNDER + N_OVER == N_GAPS`;
> otherwise it does not render (figure posture (i)). Apostrophes are the incumbent's (U+2019).
> Expectation at HEAD: 16 gaps, netting to −$84,542 ($89,941 across both directions), 12 / 4.
> Expectation at commit A: 3 gaps, netting to −$8,400 ($8,400 across both directions), 3 / 0.

*Provenance: CNCL-DATA-1 P2.1 ratification package, revision 1 (`cncl-data-1-p2-1-ratification-package-rev1.md`), sha256 `7b0ff7101886a59d4c4e5487db8850d2b2a8a3ef1e70e695130be3e5cdc7326c`, 9,488 B / 136 L, region R11, lines 60–79, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in chat 2026-08-31 as drafted (R11 (a)). Id-less per PS-88. Carries R6 (a)'s ratified phrase verbatim and describes PS-131 and PS-132's classes jointly by direction; the incumbent it replaces is captured byte-exact in the P2 G0 report `2e71065e…`, §G0.2.*

### CNCL-DATA-1 P2 — R8 and R9 as applied

The mechanism that materializes C5's `{DATA_THROUGH}` and the exact composition of the council methodology branch, ratified with the P2.1 ratification package, transcribed verbatim:

> **(i)** `reconcile.py` writes `run.data_through` as the ISO date of the maximum `date`
> across every contribution row in the `election-data.json` it reads — the artifact the surface
> serves. Expectation on this vintage: `2026-08-01`. Independent control at the HALT: the
> maximum receipt date in the sealed vintage's receipts files, read once, reported beside it.
> **(ii)** In the same re-run, `run.d2totals_file` and `run.fileddocs_file` reduce to basenames
> — the `run.inputs` shas already carry identity — so no local absolute path ships on a
> CDN-served artifact. **(iii)** In the same re-run, `run.scope` is re-stamped from measured
> coverage; the planner drafts the string at the HALT from the report's own `committees` map and
> Ishan ratifies it before commit — no string is authored ahead of the measurement.
> **(iv)** `validate_reconcile` gains an assertion: `run.data_through` present, ISO-formatted,
> and not later than `run.pulled`; declared PS-128 mode at authoring; bite at birth.
> **(v)** The report is regenerated by re-run, never hand-edited; twin-run hash equality proves
> determinism before the re-stamped artifact is staged; provenance stamped last.

> `methodologyView(verify, office)` for `office === 'city_council'` emits, in order and nothing
> else: **(1)** the same outer wrapper and the same top-level heading the school-board branch
> emits before its first `<h3>` — byte-identical, measured at the HALT; **(2)** five `<p>`
> elements carrying, in this order, **C1, C2, C5, C3, C4**, each string exactly as the register
> entry `### ELEC-METH-1 — council methodology strings C1–C4` and R4 carry it, with these
> bindings: C5's `{DATA_THROUGH}` ← `verify.dataThrough` (from `run.data_through`, formatted by
> the same formatter as `verify.pulled`), `{PULL_DATE}` ← `verify.pulled`; C4's
> `{DUES_AMOUNT}` ← `index.duesExcluded.amount` rendered as currency **to the cent** (a new
> formatter — `money()` rounds to the dollar and does not satisfy C4), `{DUES_COUNT}` ←
> `index.duesExcluded.count`; C5 and C4 each render whole or not at all (figure posture (i));
> **(3)** the verification section — its `<h3>` and `verifyPara` — byte-identical to what the
> school-board branch emits for the same `verify` object. No `<h3>` precedes any C-string. No
> school-board section is carried across. `school_board` takes the existing branch, unchanged
> except the verify sentence (R11).

*Provenance: CNCL-DATA-1 P2.1 ratification package, revision 1 (`cncl-data-1-p2-1-ratification-package-rev1.md`), sha256 `7b0ff7101886a59d4c4e5487db8850d2b2a8a3ef1e70e695130be3e5cdc7326c`, 9,488 B / 136 L, regions R8 as applied (lines 27–39) and R9 as applied (lines 43–56), each transcribed verbatim from its marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in chat 2026-08-31 as recommended. Id-less per PS-88. R8's item (iii) — the `run.scope` string — is drafted at P2.1's HALT from measurement and ratified before commit; no string is recorded here.*

> **Amendment (ARC-BOUNDARY-3, 2026-09-01) — the seam and the third element.** As applied at
> CNCL-DATA-1 P2.1 and ratified there (D2, D3), the council branch is implemented as
> `methodologyView(verify, office, duesExcluded)`: a third parameter carries the dues figures on
> the render state, which keeps W7's transport rule (the value travels on the render state and
> not on `verify`) and R9's named source (`index.duesExcluded`) both intact, and departs only
> from R9's incidental rendering of the two-parameter signature. The seam is disclosed in the
> code at its definition. The composition clause "emits, in order and nothing else" is amended:
> the branch emits, after element **(3)** the verification section, a fourth element **(4)** the
> artifact-links paragraph, defined once as a shared expression and emitted by both the
> school-board and council branches for the same state, byte for byte; the gate pins it to the
> sibling branch and not to this register, as its own comment states. Elements (1), (2) and (3)
> stand as ratified above, in that order, followed by (4); no `<h3>` precedes any C-string.
> Measured at G0 of ARC-BOUNDARY-3: definition line 979, shared expressions 1033–1049, council
> branch 1051–1087, call site 1402 of `render.js` at `420ef877818fa4506ddabfab06dfb3b5ca1808961f49dbac3d9119dc8f1ba354`.

*Provenance, amendment (the seam and the third element): ARC-BOUNDARY-3 ratification package, revision 1 (`arc-boundary-3-ratification-package-rev1.md`), sha256 `a4977582acb3dd42319f243975e984c59f866b6a294b796ad80d412d68d0ab29`, 18,258 B / 147 L, Region 1, lines 22–35, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan 2026-09-01 as drafted. Recorded under the PS-93 pattern: no id is allocated, the next free numbered id is untouched, and the R9 block stands unaltered above with its two-parameter signature and its "nothing else" clause, because transcription is never harmonization and an amendment says what now governs rather than editing the superseded reading away. The seam it records was built and ratified at CNCL-DATA-1 P2.1 (D2, D3, HALT-edits relay `7da6bd87…`) and disclosed in `render.js` at its definition; the coordinates it cites were measured at this boundary's G0 (`cb97b0b0450c4fe56543939abf87d4863ca607a19566fd8c5419db6ee809a48b` §E2). The paired pointer was checked at the moment of use under PS-129: the heading `### CNCL-DATA-1 P2 — R8 and R9 as applied` measured exactly once, and the R9 block it governs was compared byte for byte against `a92f7835c5e6f67ef9c8dc38001cda163a2b3d57dcf48a6471a41c457013eff1` before and after the insertion, both sides asserted non-empty. The entry is read by no gate check.*

> **Amendment (the own-committee paragraph).** The municipal methodology on `/city-council`
> gains one paragraph, C6, a plain paragraph after C4 and before the verification section. The
> composition is otherwise as it stands. The school-board methodology is unchanged. C6 reads:
>
> Some candidates move money into their campaign committee from another committee of their own,
> such as a fund for a state or federal office. We count it in the total raised and label it “From
> the candidate’s other committee.” It is not the candidate’s personal money, and it is not a
> contribution from an outside donor. We mark only committees we have confirmed belong to the same
> person.

*Provenance, amendment (the own-committee paragraph, C6): AUDIT-2 M5 ratification package, revision 1 (`audit-2-m5-package-rev1.md`), sha256 `7ec3e5b1a501875e2e8c94aba807611a423d38b1484741bc97db7c7be87c9292`, 19,149 B / 292 L, region R3 (its lines 214–222), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-02 as drafted. Recorded under the PS-93 pattern: no id is allocated, and the R9 block and the ARC-BOUNDARY-3 amendment stand unaltered above, because an amendment says what now governs rather than editing the superseded reading away. The gate’s `[METH/REGISTER]` reads C6 from this block and compares the rendered paragraph to it.*

> **Amendment (other receipts and loans).** The municipal methodology on `/city-council` gains two
> paragraphs, C7 and C8, plain paragraphs after C6 and before the verification section. The
> school-board methodology on `/school-board-elections` gains one section, directly after the
> paragraph under “Itemization follows the filings”, under the heading
> **Other receipts and loans**: the same two paragraphs, C7 and then C8, defined once and used by
> both branches. `methodologyView` takes a fourth argument, the page’s own other-receipts figures:
> the sum of the lines on the page’s cards, in every election the page shows (for each card, the
> rows of the committee the card reads that are filed as other receipts, off the own-committee
> list, and dated inside that card’s election). C7’s `{OTHER_AMOUNT}` is that amount rendered as
> currency to the cent and `{OTHER_COUNT}` is that count. C7 renders whole or not at all (figure
> posture (i)). The composition is otherwise as it stands. For the school-board branch this amends
> three statements of record, which otherwise stand: R9’s, above, that `school_board` takes the
> existing branch unchanged except the verify sentence; the M5 amendment’s, above, that the
> school-board methodology is unchanged; and the statement in the entry
> `### SB-METH-1 — school-board methodology string C5` that the school-board view carries one
> ratified string. C7 reads:
>
> Committees also report money that is not a contribution, a transfer or a loan. The state’s form
> calls these “other receipts”: refunds, money from selling an asset or an investment, and similar
> amounts. We do not count them in what a candidate raised or in any donor list. A candidate’s
> card states the amount on its own line. Across the elections on this page they account for
> {OTHER_AMOUNT} in {OTHER_COUNT} receipts.
>
> C8 reads:
>
> A loan to a committee is counted in what the candidate raised, as the committee filed it. A
> candidate’s own loans are shown with the candidate’s own money. A loan is money the committee
> may have to pay back; it is not a gift.

*Provenance, amendment (other receipts and loans, C7 and C8): AUDIT-2 M2 ratification package, revision 1 (`audit-2-m2-package-rev1.md`), sha256 `8f07140080ac86bcc00e2d52efac91570bf32c8d77d8cd8a46bc1f72c2b10b8f`, 52,796 B / 375 L, region R2 (its lines 171–198), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-06 as drafted. Recorded under the PS-93 pattern: no id is allocated, and the R9 block and the two amendments above stand unaltered, because an amendment says what now governs rather than editing the superseded reading away. The gate’s `[METH/REGISTER]` reads C7, C8 and the school-board section’s heading from this block and compares the rendered paragraphs to them.*

> **Amendment (repeated gifts, grouped names, the review mark, amendments and timing).** The
> pages change in the commit that follows this amendment's. The municipal methodology on `/city-council` gains two paragraphs, C9 and C10, plain paragraphs
> after C8 and before the verification section. The school-board methodology on
> `/school-board-elections` changes in four places:
> - under “Itemization follows the filings”, C9 is a second paragraph, after the one that
>   stands there. The section “Other receipts and loans” follows it directly; this amends the
>   M2 amendment, above, which put that section directly after the one paragraph;
> - the paragraph under “The same donor, named two ways” gains C10 as its last sentence, after
>   “both filed spellings remain visible, linked.”;
> - under “Three kinds of money, kept separate”, S1 is a last paragraph. It renders whether or
>   not a mark is on screen;
> - the heading that reads `Amendments, timing, and “pending”` becomes
>   **Amendments and timing**, and the
>   last sentence of its paragraph, which said that contributions from interim A-1 filings are
>   “marked as pending that committee’s next quarterly disclosure”, is replaced by S2. Nothing
>   on the page marks a contribution as pending.
>
> C9, C10 and S2 are defined once each and used wherever they appear. The composition is
> otherwise as it stands. C9 is the disclosure sentence PS-137 calls for, on this tool.
> C9 reads:
>
> Some filings list the same gift more than once: the same donor, date and amount on one
> report. We keep every line as filed, because the filings can’t tell a repeated gift from a
> filer’s double entry.
>
> C10 reads:
>
> Where we group a donor’s records, the tool shows the group’s name, and search finds the donor
> by the group’s name or by any name as filed.
>
> S1 reads:
>
> Outside groups’ filings name the candidate they spent for or against in their own words, and
> we match each filing to a candidate in this tool. When a match needs a person’s check, the
> spending is marked “⚑ needs review” until IPG has confirmed it.
>
> S2 reads:
>
> Contributions reported on interim A-1 filings (gifts of $1,000 or more, which committees
> report between quarterly reports) after a committee’s most recent quarterly report are
> included. The line at the top of the page says how far each kind of report runs.

*Provenance, amendment (repeated gifts, grouped names, the review mark, amendments and timing; C9, C10, S1 and S2): AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R4 (its lines 193–233), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”). Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Recorded under the PS-93 pattern: no id is allocated, and the text above stands unaltered, because an amendment says what now governs rather than editing the superseded reading away. The gate’s `[METH/REGISTER]` reads C9, C10, S1, S2 and the reworded heading from this block and compares the rendered pages with them.*

> **Amendment (small gifts; C11).** Rulings 74a, 76b and 82a. On the council branch, C11 is a
> plain paragraph after C8 and before C9. On the school-board branch, a section headed
> **Small gifts** follows the section “Other receipts and loans”, and C11 is its one
> paragraph. C11 is defined once and used on both branches. The composition is otherwise as it
> stands.
> C11 reads:
>
> Illinois reports a donor’s gifts by name once they pass $150 in a reporting period. Smaller
> gifts are reported as one total for each report, with no donor named. We count that total in
> what a candidate raised and show it as “Small gifts (unitemized),” never as a donor. Each
> report’s total belongs to the election whose window its reporting period ends in.

*Provenance, amendment (small gifts; C11): refresh small-gifts ratification package, revision 1 (`refresh-small-gifts-register-package-rev1.md`), sha256 `3b2aac07fcc334c186154784257c2b60be6f9b3f21084caec666313820e2e863`, 5,364 B / 71 L, region R1 (its lines 11–21), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-20 19:04 EDT ("85 ratify"). Recorded under the PS-93 pattern: no id is allocated, and the text above stands unaltered. The gate’s `[METH/REGISTER]` reads C11 and the section heading from this block and compares the rendered pages with them.*

> **Amendment (who the page lists; C12).** Ruling BAL-168-6a. On the council branch, C12 is a
> plain paragraph after C1 and before C2. The school-board branch does not carry it. The
> composition is otherwise as it stands.
> C12 reads:
>
> Candidates are those who filed nominating papers for the February 23, 2027 election, as listed
> by the Chicago Board of Election Commissioners; candidates who formed committees but did not
> file, or were later removed, are kept under ‘Not on the ballot.’

*Provenance, amendment (who the page lists; C12): ruling BAL-168-6a, ratified by Ishan in chat 2026-10-26 22:56 CDT (“168-6 yes”), recorded in the Project as `claude/rulings-2026-10-26-168.md`; the sentence is transcribed verbatim from that record, and the placement is the one the ratified page renders. Transcription ratified by Ishan as ruling BAL-178. Recorded under the PS-93 pattern: no id is allocated, and the text above stands unaltered. The gate’s `[METH/REGISTER]` reads C12 from this block and compares the rendered council page with it.*

### CNCL-DATA-1 P2 — display decisions

The P2 display decisions ratified as a set, transcribed verbatim from addendum A1:

> **CNCL-DATA-1 P2 — display decisions, ratified as a set.**
>
> **(R3)** `city_council` enters the methodology allowlist at P2.1; the by-race listing and
> the methodology tab go live together on the deploy.
>
> **(R5)** A tool-4 Squarespace page is created at the deploy, mounting
> `elections-embed.city-council.inlined.html` — `data-office="city_council"` baked at build,
> nothing edited by the paster — per PS-106/D-16; ROADMAP's tool-4 status moves to live at the
> arc boundary.
>
> **(R6)** The verification figures remain tool-wide, rendering from the two runtime
> verification artifacts through the existing verify path; the verify sentence states its
> scope with the phrase "across all elections this tool covers". Per-election scoping is
> banked.
>
> **(R7)** No mayor page exists. P2.2's paste set is two: tool 3's re-paste and tool 4's first
> paste. The rebuilt mayor bundle commits and sits unpasted.
>
> **(R10)** C4 binds the tool-wide `dues_excluded` object, as its own text says ("In this
> dataset"). Per-office dues and per-election reconcile scoping are one banked lane.
>
> **(R12)** P2.2 ordering: paste tool 3, verify the paste, push, then create tool 4 and paste.
> The P2.1 HALT proves the verify sentence and the council methodology against commit A's
> artifacts as well as HEAD's, so the paste-first window on tool 3 is measured to show no
> defect before the ordering is exercised.
>
> **(R13)** `DEPLOY.md`'s state table and its CDN URL form are corrected in the P2.1 commit, and
> the gate's URL sweep widens to cover `DEPLOY.md`, the widening stated in the commit message,
> with a presence assertion and a bite at birth.
>
> **(R14)** Ratified copy enters the register before it ships: a register commit, P2.0, one
> HALT, precedes P2.1 and carries the transcriptions of C5, the verify sentence, the third and
> fourth known-gaps entry classes, R8 and R9 as applied, and this set.

*Provenance: CNCL-DATA-1 P2 ratification addendum A1 (`cncl-data-1-p2-ratification-addendum-A1.md`), sha256 `69a143330e47001f9c0d91a043128fcc297b01dfcd758b357952272b80f3bee1`, 2,819 B / 48 L, region A1, lines 13–45, transcribed verbatim from the marked ruling region; the source's own `>` prefix is the register's quoted-block marker carried across at the same level rather than nested, text after the marker unaltered character for character — the transform stated at §PS-127. Ratified by Ishan in relay 2026-08-31 as drafted; the underlying choices were ruled in chat 2026-08-30 (R3, R5, R6 against the P2 brief rev 1 `6fb73081…`) and 2026-08-31 (R7, R10, R12, R13, R14 against the P2 G0 report `2e71065e…` and the P2.1 ratification package `7b0ff710…`). Id-less per PS-88.*

### ENRICH-1 — the _load_map fix, as ruled

Ruled 2026-09-08, four clauses: (i) the fix is scoped to
enrich_committee_names.py's _load_map, which gains a skip of leading '#' comment
lines before the header row; read_tsv and every other reader are untouched. (ii)
_load_map gains a presence assertion — the parsed map size equals the expected
entry count — proven by its own firing at authoring (bite at birth), so a future
format no-op halts the chain instead of passing. (iii) Before any staging, a
diagnostic run (run, measure, restore sha-verified) states exactly which IE
committee_name values change; the name diff alters shipped copy, is a display
decision, and ships only on Ishan's review. (iv) The landing is a regeneration
commit through the chain, never a hand edit of the artifact.

*Provenance: measured at HARRIS-1 HALT rev 4 (sha256 736e7e5aa184e0dd9f31febf0755a47fa2be4100c0c3c4378b44d7b8107d29d1, §G5): parsed map size 0 from the 20-line TSV; four comment lines precede the ID<TAB>Name header, so DictReader takes line 1 as the header; all 12 IE committee_name values identical HEAD to run, nothing regressed; the curated spellings (the SBE-RERUN-1 double-space lesson) never applied. Ruled by Ishan 2026-09-08 (chat); recorded in handover rev AB rev 2 (sha256 67fe9608825fc3a07c2ce4a18f0a9b5b420ab5e40b7acbd1fc7efa023707c646, attested).*

> **Amendment (ENRICH-1, 2026-09-11) — the lane as measured.** Ruled on the ENRICH-1 G0
> (sha256 813adf94945e7807899d85d180b85c149e47ee76b3bef6a3289ed05510a9801d), which measured the
> ruled premises against the repository: (a) The curated map of record is
> `campaign-finance/elections/reference/ie-committee-names.tsv`; the duplicate at
> `reference/ie-committee-names.tsv` (same fifteen ids and spellings, no comment block — the
> file the script's bare-path prose and the elections README's documented step 5b both resolved
> to from the repo root) is deleted at this lane; the runbook's step-6 line names `--committees`
> explicitly, the README's step 5b names the canonical path and no longer offers the SBE bulk as
> an alternative, and the script's and `check_names.py`'s prose name the canonical path. (b) Clause
> (iii)'s diff is empty on this vintage — ten of the artifact's twelve IE names already equal the
> map's spelling, two are absent from the map, and no committee re-bridges — so no display
> decision arises; the diagnostic of record is a step-6 run in scratch against the HEAD artifact
> with the fixed reader, its output measured equal and discarded. On an empty diff clause (iv) is
> satisfied by a code-only commit: the artifact and shards are untouched, and the next
> regeneration through the chain is the fix's first live run. (c) The presence assertion asserts
> against the file's own count — the non-blank lines after the header, once leading `#` lines are
> skipped — on the primary call only; the fallback call, whose empty map is the legitimate
> no-fallback case, is exempt. (d) The curated map gains rows for 530 and 38670 with the
> artifact's current spellings, display-neutral by measurement, so every IE committee's spelling
> is owned. (e) `build_all.sh`'s by-hand template and `build_election_seed.py`'s documented
> step 5b name the curated map, never the SBE Committees bulk (the SBE-RERUN-1 substitution).
> The script's `--smoke` fixture (`council-data.v5.json`) is absent from the repository at
> HEAD and always was; the fix neither repairs nor regresses it (open ledger 70).

*Provenance, amendment (the lane as measured): ENRICH-1 ratification package as ratified (`enrich-1-ratification-package-rev4.md`), sha256 `5a20a7fa836bebe334c7ce143a0733f87ee3ebce8060bcd11fae2a6ed9086575`, 16,949 B / 108 L, Region 1; ruled by Ishan 2026-09-11 (chat) on the ENRICH-1 G0 report (`enrich-1-g0-report.md`, sha256 `813adf94945e7807899d85d180b85c149e47ee76b3bef6a3289ed05510a9801d`, 37,352 B / 677 L, §C2, §D3, §D3b, §F) and the ENRICH-1 hold reports (`enrich-1-hold-report.md`, sha256 `d2c293c2fc31a4b9fadc90abbfd3032a944a6ad4b06c57f6032f3015e2bcb6ea`, 12,870 B / 218 L, P4; `enrich-1-hold-report-rev2.md`, sha256 `31f16e64aad822a088fcaf6ad319fa49f5e3219c7f2363c322903e09692c4a5c`, 18,344 B / 322 L, §D and W6). Clauses (i)–(iv) above stand as ruled 2026-09-08; this amendment fixes their referents and their landing on the vintage measured.*

### SB-METH-1 — school-board methodology string C5

The school-board methodology view carries one ratified string, bound at render from the
reconciliation report the surface serves (DATA-UPDATE-1 HALT (iv), 2026-09-15). It replaces
the runtime-composed "Data current as of {pulled}." clause, which was in no file and bound
only the pull date.

> **C5, data currency:** `Contribution data is current through {DATA_THROUGH}, from the
> Illinois State Board of Elections bulk export of {PULL_DATE}.` — where `{DATA_THROUGH}`
> renders the artifact's stated receipts edge (2026-09-11 on this vintage) and
> `{PULL_DATE}` the sealed vintage's pull date (2026-09-13), both from the reconciliation
> report the surface serves; if either field is absent the sentence does not render. The
> text is identical to the council set's C5 (ELEC-METH-1, amendment CNCL-DATA-1 P2) and
> renders as its own paragraph, bare values, following the school-board view's
> filing-deadline paragraph.
>
> **Scope of the set:** one string. C1–C4 of the council set are not rendered on the
> school-board view; the artifact-links paragraph remains shared with the council branch
> and is checked as such.

*Provenance (SB-METH-1): DATA-UPDATE-1 register ratification package, revision 1 (`data-update-1-register-package-sb-meth-1-rev1.md`), sha256 `d568796b7bb3b28938c121bdf42f68139d7c624d1354282be3838e50353c7336`, 2,724 B / 35 L, region §1, transcribed verbatim from the package's fenced block, text unaltered character for character. Ratified by Ishan in chat 2026-09-15 as drafted. Recorded under the PS-93 pattern: no id is allocated and the council set stands unaltered.*

> **Amendment (AUDIT-2 M2, other receipts and loans).** The school-board methodology view carries
> two more ratified strings, C7 and C8, under the heading “Other receipts and loans”, directly
> after the paragraph under “Itemization follows the filings”. Their text, bindings and placement
> are in the amendment of the same date to the entry `### CNCL-DATA-1 P2 — R8 and R9 as applied`;
> both are defined once and used by both branches. “Scope of the set: one string” above is read
> with this: C5 is still the one string this entry ratifies, and C1–C4 and C6 of the council set
> are still not rendered on the school-board view.

*Provenance, amendment (AUDIT-2 M2): AUDIT-2 M2 ratification package, revision 1 (`audit-2-m2-package-rev1.md`), sha256 `8f07140080ac86bcc00e2d52efac91570bf32c8d77d8cd8a46bc1f72c2b10b8f`, 52,796 B / 375 L, region R3 (its lines 208–214), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-06 as drafted. Recorded under the PS-93 pattern: no id is allocated, and the block above stands unaltered. The strings themselves are in the entry `### CNCL-DATA-1 P2 — R8 and R9 as applied`, where the gate’s `[METH/REGISTER]` reads them.*

> **Amendment (AUDIT-2, repeated gifts, grouped names, the review mark, amendments and
> timing).** The school-board methodology view carries four more ratified strings, C9, C10, S1
> and S2, and a reworded heading. Their text and placement are in the
> amendment of the same date to the entry `### CNCL-DATA-1 P2 — R8 and R9 as applied`. With C9
> in place, the section “Other receipts and loans” sits directly after the two paragraphs
> under “Itemization follows the filings”; this amends the M2 amendment, above, which had one.
> C5 is still the one string this entry ratifies.

*Provenance, amendment (AUDIT-2, repeated gifts, grouped names, the review mark, amendments and timing): AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R4b (its lines 239–245), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”). Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Recorded under the PS-93 pattern: no id is allocated, and the text above stands unaltered, because an amendment says what now governs rather than editing the superseded reading away.*

### IE-NAMES-1 — one id per IE funder, as ruled

Ruled 2026-09-17 to 2026-09-21 in chat, five clauses, landed at commit d30adfbed4bba721eb308517a0b537a2bc2e35d0 (2026-09-22). (i) An IE funder's donor name is built by the receipts ingest's own name builder — the function in `campaign-finance/ingestion/convert_bulk_receipts.py` that assembles "Last, First" from SBE's LastOnlyName and FirstName — and handed to the shared slug, so one filed person yields one donor id on both ingest paths; `campaign-finance/ingestion/ingest_ie.py` imports that function rather than carrying a second name rule, so the two paths cannot diverge again. Organizational filers (empty FirstName) are unaffected by construction. (ii) After `campaign-finance/ingestion/ingest_ie.py` clears and re-adds its own rows, it prunes every donor left with zero contribution rows and reports the count as donors_pruned_rowless; the referenced set is over all contributions, so a donor with a receipts row is never pruned. The only prior donor prune, in `campaign-finance/ingestion/ingest.py`, runs upstream of this step and cannot see the ids this step retires. (iii) The landing is a change of minting rule regenerated through the chain, never a rewrite of ids in place: C4.4's alias-not-rewrite ruling and PS-97's no-merge ruling stand. Because neither canonical chain rebuilds its artifact from the vintage, the regeneration is the IE layer and everything downstream of it, run on the artifacts at the previous commit. (iv) The editorial Sheet is reconciled by Ishan's hand before the run, from an executor-produced list keyed by id — re-points, additions and deletions — verified by a readonly reading against an offline application of the same list to a pre-edit export taken from the Sheet's version history; the pipeline never writes the Sheet. Two filers whose name parts SBE filed in the wrong columns (michael-sacks, molina-luis-alejandro) keep their receipts-side record and are unified editorially in Donor Clusters, not by a code rule for mis-columned filings. (v) A donor carrying two industries after a merge is a display question for the school-board industry tab, ruled for its own lane, IND-MULTI-1, as "count once, list under both"; for this commit the additional_industries value finance was cleared on Donor Overrides rows finnegan-paul and sacks-michael-j and is restored when that lane lands.

IE-NAMES-1 is not the lane C4.3 of `campaign-finance/MECHANISM_REFERENCE.md` names: the `ie-committee-*` suffix gap is a different mechanism from the name-order defect this lane fixed, and it stands deferred as C4.3 records.

Measured at the landing: 573 donor ids moved (elections 528 of 987 IE funder ids, council 134 of 442); 1,400 of 2,923 and 245 of 1,517 IE rows re-pointed; no row added or removed; no field other than donor_id changed on any IE row; every non-IE row byte-identical to the previous commit; IE dollars unchanged at $77,495,913.26 and $90,965,943.29; row-less donors 0; 571 of the 573 retired ids gone. The re-key also retired the one persisted mojibake name the encoding check had carried as a known failure since 2026-08-09; the check's known-failures list is empty.

*Provenance (IE-NAMES-1): IE-NAMES-1 HALT (iii) ratification package, revision 2 (`ie-names-1-halt-iii-package-rev2.md`), sha256 `5dc931bf905d85fa2f090b9ee6b716c42d5d06354cf8e62ecb21bc7c2d0cbe71`, 14,207 B / 84 L, region §1 (its lines 15, 17 and 19), transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-09-22 as drafted (revision 1 `c3aab0bd…`; revision 2 fills entry numbers only). Recorded under the PS-93 pattern: no id is allocated.*

### IND-MULTI-1 — count once, list under both, as ruled

Ruled 2026-09-21 (the display) and 2026-09-24 (scope, disclosure, fixture, data and commit shape) in chat, five clauses; the register text lands at IND-MULTI-1 (i) before the display ships at IND-MULTI-1 (ii). (i) Scope: both renderers that build an industry table — the school-board industry tab (`campaign-finance/school-board/school-board-embed.html`, spendIndustryTotals and industryTotalsBody) and the shared finance view model (`campaign-finance/elections/embed/data.js`, spendAgg and industryTotals) that serves the school-board-elections, city-council and mayor tools. Today each adds a donor's full amount to every industry the donor carries and sums the industry rows into the grand total, so a donor tagged with two industries is counted twice; the population is the 36 to 38 donors per artifact carrying more than one industry, and the school-board 2024 election renders $13,800.00 more than its donor rows sum to. (ii) Display: a donor tagged with more than one industry is listed under each industry it carries, at the donor's full amount in each row; the grand total counts each donor's money once — it is the sum over donor rows, plus the IE carve where the view carries one — and the per-industry rows are therefore not expected to sum to it. Every surface that carries an industry table renders this sentence beside its total: "A donor tagged with more than one industry is listed under each; the total counts each donor's money once." (iii) Fixture: `[SBF2/INDUSTRY]` in `campaign-finance/school-board/sb_render_fixture.js` retires the `multi === 0` conjunct; the totals conjunct runs over every election key in the fixture's universe, not only the newest; and a positive control requires at least one election whose donor rows carry a multi-industry donor, so the count-once rule is exercised rather than vacuously true. The elections harness pins on an industry total, if any, move under the same rule in the same commit. Each re-pin is a display decision, ratified. (iv) Data: the `additional_industries` value finance is restored on Donor Overrides rows finnegan-paul and sacks-michael-j by Ishan's hand before IND-MULTI-1 (ii) runs, and lands in that commit under the pins-move-with-data convention; no further clearing of tags is made to satisfy a fixture. (v) Commit shape: IND-MULTI-1 (i) is this register text alone, pushed on ratification, moving no bundle; IND-MULTI-1 (ii) is the code, the fixture, the rebuilt bundles and the data in one commit, pushed after the pre-release paste with the design lane's commit so that paste, verification and push keep R12's order.

*Provenance (IND-MULTI-1): IND-MULTI-1 register package, revision 1 (`ind-multi-1-register-package-rev1.md`), sha256 `8365f4630484fde47376e93f19d8ea37535f844854d936a736eff9d80739f10a`, 9,015 B / 45 L, region §1 (its lines 7 and 9), transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-09-24 as drafted. Recorded under the PS-93 pattern: no id is allocated.*

> **Amendment (the elections tool's Industry totals).** The page changes in the commit that
> follows this amendment's. On the elections tool, under Election
> spend, the Industry totals tab prints no single total, so the sentence of clause (ii) is
> printed there with its last clause reworded, and a line under the bars states the totals it
> speaks of. The note above the bars ends: **A donor tagged with more than one industry is
> listed under each; the totals below count each donor’s money once.** Under the bars, one
> line: **All industries together, each donor counted once: {direct} in direct contributions ·
> {support} in independent support · {oppose} in independent opposition.**
> - {direct} is what the page's candidates were given directly in the selected election, each
>   gift counted once whatever industries its donor carries. {support} and {oppose} are what
>   outside groups spent for and against those candidates. The second and third are the groups'
>   spending, not gifts to the groups.
> - Each is the sum of that figure over the rows of the Spend by candidate tab for the selected
>   election. The By race cards can sum to less: the tab also counts money dated in the
>   election's window that went to a candidate of the page's other election, and spending on a
>   candidate whose card shows no finance yet. The three are stated side by side and not added
>   together.
> - Each prints in whole dollars. A stream that is zero is left out, with its separator, as
>   the bars leave it out (ruled 2026-10-11); if all three are zero the line is left off.
> - The school-board voting page keeps clause (ii)'s sentence as it stands.
>
> **Measured basis.** At `3209983b083273e080f041e90f3739fad0427a01`: on `/school-board-elections`,
> 2026, $3,239,416 in direct contributions, $318,164 in independent support and $139,575 in
> independent opposition, where the bars' direct amounts sum to $65,700 more; in 2024,
> $5,666,339, $2,484,975 and $554,324, the bars summing to $20,700 more. On `/city-council` the
> line reads **All industries together, each donor counted once: $24,312,066 in direct
> contributions.**, the bars summing to $253,800 more.

*Provenance, amendment (the elections tool’s Industry totals): AUDIT-2 elections-tool ratification package, revision 2 (`audit-2-elections-package-rev2.md`), sha256 `91884078932153ee17fdbd6a2111efdf5f82f38186f0993f8ec7ce0bf85c61d0`, 34,756 B / 418 L, region R5 (its lines 255–281), transcribed verbatim from the marked ruling region; the `> ` markers are the source’s own. Ratified by Ishan in chat 2026-10-12 as drafted (“ratified”). Revision 1 of the package (sha256 `286a02692d17fdd40fbe57637b9aa51b95499266f065c3042fe677439e89d2e9`), ratified earlier the same day, differed in one sentence of region R5 and is not transcribed. Recorded under the PS-93 pattern: no id is allocated, and the text above stands unaltered, because an amendment says what now governs rather than editing the superseded reading away.*

### DESIGN-1 — the council voting tool's visual language on all four tools, as ruled

Ruled 2026-09-25 in chat — D1–D12 by number against the design reference memo revision 2 (Part A, §A3), D13 and the six D10 sentences word for word — and 2026-09-26 (the teal, amended below; the `campaign-finance/elections/embed/tools/prerender_b2.js` re-pin of the display face); landed at commit 5577b7f38ed152282a2865ff80f8dc5e5cdb4640 (2026-09-26), the two later design commits carrying it forward. "Visual language" is the tokens and component forms the memo's §A1 measures on the council voting tool (`campaign-finance/elections/reference/council-embed.html`), and nothing structural: not a tab set, a tab name, a landing view, or which data a tool shows (memo §A4). The twelve display decisions, transcribed verbatim from the memo's §A3 with each ruling in bold as the memo records it (the memo's own list markers carried; the `>` prefix is the register's quoted-block marker, the transform stated at §PS-127):

> - **D1 — Display face. Ruled: as recommended.** Adopt Georgia as the finance tools' display face and **remove the dead Recoleta `@font-face`** from `render.js` (`--display: Georgia, ui-serif, serif`). Visually nothing changes (the face already falls back to Georgia); the failed request per page load goes away; the reference's own comment records the measurement. *Alternative:* keep the declaration and re-measure the CDN — not recommended; a dead third-party font source is not something a Tuesday release should depend on.
> - **D2 — Body face weights. Ruled: as recommended.** Load Poppins 400/500/600/700 on the finance pages (today 300/400/500/600, in `elections-embed.html`'s `<link>` and carried into all three inlined bundles — measured). `render.js` declares `font-weight:700` in seven rules (stat numbers, rollup totals) that the page cannot serve, so the browser synthesizes the bold; `font-weight:300` is declared in no rule. Drop 300, add 700.
> - **D3 — Tokens. Ruled: the brand book wins.** Where the IPG design system has a value — teal `#044127`, sage `#508F88`, coral `#B0553A`, tan `#EBDAC6`, cream `#F6EFE9`, ink `#342828` — it is the value on all four tools; the reference's semantic pairs and muted inks (`--aff-bg #dCEae8`, `--opp-bg #f1e1dc`, `--neu #9a8e74` / `--neu-bg #efe7d8`, `--nd #a9a299` / `--nd-bg #e9e4dc`, `#6a5d4e`, `#7d7264`, `#9a8e7e`, `--line #dcd2c4`) stay the reference's. Consequences, as expectations: the **voting tools** move `#044147 → #044127` (council 13 literal occurrences, school-board 4, token declarations included) and `#9c3b2e → #B0553A` (council 4, school-board 2); the **finance tools** keep their teal and coral and take the reference's `--line` (`#E0CDB6 → #dcd2c4`), card surface (`--paper #FCF8F3 → #FFFFFF`) and muted ink (`--ink-soft #6E5F58 → #6a5d4e`), and gain the `--aff/--opp/--neu/--nd` pairs for any future pill. BR-6 counts every literal and confirms none is in ratified text or a fixture literal; a hit in either is a hold, not a substitution.
> - **D4 — Frame. Ruled: adopt full-bleed.** Adopt full-bleed and the 1080px content column on the finance pages (the `.ipg-elect` root takes the reference's `width:100vw; left:50%; margin-left:-50vw` rule and `--content:1080px`; `.wrap` becomes the padded column). This is the largest visible change and the only one that depends on the Squarespace page around it: the voting pages already do it, so the section settings there are the precedent; BR-6 reads `DEPLOY.md` and the paste-verification reports for anything page-specific. *Alternative:* keep 980px centred and adopt the band inside it — safer on the platform, but the four tools would still read as two families.
> - **D5 — Header band. Ruled: adopt (with D6 and D7, as the rendered right-hand panel of the nav comparison).** Replace the cream masthead with the reference's teal band: H1 "Who's running, and who's funding them" in cream Georgia at the reference's clamp; the office kicker ("Chicago School Board · November 3, 2026") becomes a cream uppercase eyebrow *inside* the band (the check-box glyph goes); the ratified lede stays word-for-word as the band's sub-line at 15.5px `#cfe0dd`. **The lede strings are ratified display text under `[MUNI/COPY]` (MUNI-ENABLE-1 G5) — D5 moves where they sit and how they look, not one word of them; BR-6 confirms the check pins strings, not styles.**
>
> **Amended 2026-11-06 (PS-163): the H1 per office.** D5's H1 "Who's running, and who's funding them" is replaced on the two finance pages by PS-163's per-office heading: "Candidates for Chicago City Council, and the funding behind them" on `/city-council` and "Candidates for the Chicago Board of Education, and the funding behind them" on `/school-board-elections`. The mayoral bundle, which is pasted on no page, keeps D5's text. Nothing else in D5 changes.
>
> - **D6 — Top-level nav. Ruled: adopt.** Replace the pill segmented control with the reference's tab strip: tan strip under the band, uppercase tracked 12.5px tabs, sage underline + cream background on the active tab. The three labels (`By race · Election spend · Methodology`) are unchanged — *the tab set is not a Tuesday item* (A4). 
> - **D7 — Second- and third-level nav. Ruled: adopt in full — all three levels in the reference's forms, so the finance tools keep the same visual design as the voting tools.** Keep their forms (office/election underline tabs; election chips; the spend sub-tabs) and restyle with the reference's tokens: underline tabs take the reference's tab type (uppercase, tracked, 12.5px, sage underline); chips take the reference's tag form (uppercase 10px tracked on tan, solid teal when pressed); sub-tabs render as the reference's section-heading row (uppercase 13px sage, tan rule, the active one teal). *Alternative:* leave levels two and three alone Tuesday and take only D6 — less work, but the page then mixes two nav languages on one screen.
> - **D8 — Section labels and headings. Ruled: adopt (the rendered right-hand panel).** `contrib-h`, `modal-kicker`, `elect-rollup-kicker`, `browse-meta` labels → the reference's section-heading form (uppercase 13px, weight 700, letter-spacing .14em, sage, 2px tan rule). Race headings (`race-head h2`) and candidate names (`cand-name`) stay Georgia but take the reference's teal and weight 700.
> - **D9 — Cards, tiles, chips, pills. Ruled: adopt (the rendered right-hand panel).** Cards: white, 1px `--line`, radius 12px (candidate cards) / 10px (contrib-inner, stat tiles, rollup); padding to the reference's 17px 18px / 15px 16px. Stat tiles (`elect-stat`): number 30px, label 10px, the reference's colours. Chips: uppercase tracked 10px on tan. Stance encodings keep their meaning: support = sage, oppose = the reference's opposition red (via D3); the incumbent / elected / self-funded / IE-committee tints keep their hue families at the new values. **School-board voting tool:** its pills take the reference's 11.5px / 700 / radius 20px / 1.5px border. 
> - **D10 — Plain-language copy. Ruled: as proposed — BR-6 renders every tab and reports per chart; the five candidate sentences below are held for ratification word-for-word wherever a gap is found.** Two rulings from rev AG: one sentence under each chart saying what it shows; "independent spending" explained where it first appears. As measured, the finance tools already carry most of this — under By race: "Candidates grouped by race, ranked within each race by money raised (direct contributions). The three figures — raised, independent support, independent opposition — are shown separately and never added together."; the legend: "Independent support and opposition are spending by outside groups, reported by those groups and not coordinated with the campaign. Figures are shown separately, never added together."; Industry totals: "Total money deployed by industry — direct contributions plus independent support and opposition, shown separately. Largest first. Click an industry to see who gave or spent."; Industries by candidate: "Each candidate's direct contributions by donor industry. Independent spending is not candidate money and is shown separately. Uncategorized shown as uncategorized."; Browse donors: "Direct contributions only — independent spending isn't shown here." The school-board voting tool's Political Spend carries `f3` ("Direct contributions to a candidate's committee and independent spending supporting or opposing a candidate are different kinds of money…"), `barDirectOnly`, and the (ii) commit's `onceNote`. The council voting tool carries "Independent spending is made without coordinating with the candidate; correlation is not causation." at a Political Spend sub-line (`council-embed.html:1825` as read) and a fuller "Correlation is not causation" paragraph in its methodology (`:3145`), plus the matrix hint. **Which charts still lack a one-sentence line is not measured here** — a source-text sweep cannot see what a rendered tab shows under each chart, and the planner's first attempt at that sweep failed its own positive control — so **BR-6 renders every tab of all four tools and lists, per chart, the sentence beneath it or its absence.** Candidate sentences for wherever a gap is found, offered for ratification word-for-word or as edited:
>   - under an industry breakdown of direct contributions: "Direct contributions to this alder's committee, grouped by the donor's industry. Independent spending is not included here."
>   - under a contributors list: "Every itemized contribution to this alder's committee in the cycles this tool covers, largest donors first."
>   - under a funding-by-vote chart: "For one vote, the industries that funded the alders who voted each way. Money and votes are shown side by side; this does not show that one caused the other."
>   - under a recipients list: "Every alder this donor gave to, with the amount to each."
>   - at the first appearance of "independent spending" on any page where no explanation precedes it: "Independent spending is money an outside group spends for or against a candidate without coordinating with the campaign. It is reported by that group, not the candidate, and is never added to what the candidate raised."
> - **D11 — Focus and hover. Ruled: adopt (the rendered right-hand panel).** Keep the finance tools' 2px sage `:focus-visible` rings and hover tints, and add the same ring to the voting tools' tabs and buttons (today both voting tools ring only selects and inputs, at 2.5px; the finance tools ring every control). A keyboard reader gets the same signal on all four pages. The one exception to "council is the reference" in this list, and it goes the other way — flagged as such.
> - **D12 — The `/mayor` pointer page. Ruled: ratified as written; Ishan's hand, no relay (no bundle).** (Ishan's hand, a Squarespace page, not a code block). No bundle. Proposed: the site's own page styles, one H1 ("Who's funding the 2027 mayoral race"), one paragraph, one button to the published report at `publicgoodpolicy.org/who-is-funding-the-27-mayoral-race`, and one sentence saying the interactive tool follows. Copy for ratification: "We've published a full breakdown of the money in Chicago's 2027 mayoral race — who is giving, how much, and what outside groups are spending. Read the report. The interactive mayor tool, matching the council and school-board tools, is coming."

**D13** (ruled 2026-09-25): the council voting tool takes a ward's name from the roster, `alders[].name`, before `committees[].alder_name`, on every surface that names a ward's alder — the roster is the authority for who holds the seat and the committee label is a seeded string no chain step rewrites (open ledger 86 records the one Political Spend row that still read the label at the landing; HYGIENE-1's code commit brings it under D13).

**The six D10 sentences**, ratified word for word 2026-09-25 and landed by the same commit where BR-6 found a chart without one; each is the rendered text (in the source each is a JavaScript single-quoted string with `\'` for `'`; the rendered form is the ratified form):

> S1 — `campaign-finance/elections/embed/render.js`, the Browse-donors note: An independent-expenditure committee is an outside group that spends for or against candidates without coordinating with their campaigns. Its spending is reported by the group, not by any candidate, and is never added to what a candidate raised.
>
> S2 — `campaign-finance/elections/embed/render.js`, the Flag-totals note: Editorial flags are notes IPG attaches to a donor from public records; each flag's label says what it means. Each figure is the direct contributions of every donor carrying that flag, listed under each flag the donor carries. Independent spending is not included.
>
> S3 — `campaign-finance/school-board/school-board-embed.html`, the member intro: This member's recorded position on each vote the Board took, key votes first. A position shown as Not recorded means no vote is recorded for that seat.
>
> S4 — `campaign-finance/school-board/school-board-embed.html`, the complete-record intro: Every recorded vote of this seat, newest first. Search by title, or filter by the issue tags IPG assigns.
>
> S5 — `campaign-finance/school-board/school-board-embed.html`, the matrix hint: Each row is a seat and each column a vote; hover a vote's title for its summary. Yes and No don't carry the same meaning across votes — read each one.
>
> S6 — `campaign-finance/elections/reference/council-embed.html`, the Political Spend sub-line: Independent spending is money an outside group spends for or against a candidate without coordinating with the campaign. It is reported by that group, never added to what the candidate raised.

The memo's five candidate sentences under D10 are superseded by these six where a gap was found; a chart BR-6 found already carrying a sentence keeps it. A fixture re-pin caused by any D-item is a display decision and was listed by name for ratification (the memo's §A3 rule); the `campaign-finance/elections/embed/tools/prerender_b2.js` re-pin of the display face was ratified 2026-09-26.

> **Amendment (2026-09-26, the teal).** D3 above names teal `#044127`, on the memo's claim that `#044127` and `#044147` are indistinguishable by inspection. Ishan's test paste of D4 on 2026-09-26 rendered the header band green; measured, `#044127` is hue 154° and `#044147` hue 185°. **Ruled by Ishan 2026-09-26: the teal token is `#044147` on all four tools.** D3's stated consequence for the voting tools is therefore void — their thirteen and four `#044147` literals were not edited — and the finance tools took `#044147` (`--teal` and `--aff` in `campaign-finance/elections/embed/render.js`); every other D3 value stands as written. At the landing `#044127` survives in three documentation files and no render path — `campaign-finance/elections/BUILD-SPEC.md` line 121, `campaign-finance/elections/PRODUCTIONIZATION-BRIEF.md` line 114, `campaign-finance/elections/elections-embed-prototype.html` line 15 — which HYGIENE-1's code commit corrects. The pre-amendment text above is not rewritten and the amendment carries no id (PS-93). The planner's fault is ledger entry 165.

*Provenance (DESIGN-1): HYGIENE-1 HALT (i) register-side ratification package, revision 2 (`hygiene-1-halt-i-register-package-rev2.md`), sha256 `5aa246abac55b563cd863dc0e280b59432fe8e92cdb15fdbc222b9d6fde69d29`, 41,674 B / 162 L, region §1 R1, transcribed verbatim, text unaltered character for character; the memo lines it quotes carried from design reference memo revision 2 (`fa89cc6b58044d9512669959ab7f24125bda39a8850cea6e1d32caf0000b1c4e`) lines 69–85 by byte-copy with the `> ` prefix, Method A span `3ebfd7021f9570f363693115971c01cb49d394940cf63bbb9feccf20122b1140`. Ratified by Ishan in chat 2026-09-27 (revision 1 as drafted; revision 2 as edited, one path token expanded). Recorded under the PS-93 pattern: no id is allocated; the amendment carries none.*

### SB-ROSTER-1 and DESIGN-1b — the 2026 ballot-lifecycle axis and receipt-less committees, as ruled

Ruled 2026-09-26 in chat across SB-ROSTER-1's four dispatches and DESIGN-1b; landed at commits 1981b8c4f41cb4452cbe2bd1f08a7c2ee104d453 (DESIGN-1b, the render) and e42953c225720d0c41be211ba82a800d2d27a85d (SB-ROSTER-1, the data), 2026-09-26. (i) Ballot outcomes for a live election cycle live on `ballot_status`, never on `result`: INV-ELECT-3 in `campaign-finance/ingestion/validate_council_data.py` fences `result` to the 2024 school-board cycle, fatally, and the fence stands; `ballot_status` rides the candidate record into the finance view model (`campaign-finance/elections/embed/data.js`, `ballotStatus`) beside `result`, never fused with it. (ii) DESIGN-1b renders the axis as the status pill: `withdrawn` → **Withdrawn**, `removed` → **Removed from ballot**; `challenged` renders nothing. The string `CHALLENGED_TITLE` in `campaign-finance/elections/embed/render.js` ("Ballot petitions challenged; objection sustained before certification") is present in the source and rendered by no path; it is recorded here as unrendered copy, not as ratified display text, and it is not rendered without a ruling. (iii) A committee is linked to a candidate when it carries itemized receipts in the vintage; a registered committee with no itemized receipts is recorded in the candidate's `bio.source` and linked when receipts appear — because `hasFinance` in `campaign-finance/elections/embed/data.js` reads presence, not money, and a receipt-less link renders a `$0` card and moves the "coming soon" count (ledger entry 171). Until a "registered, no itemized receipts yet" card state exists (open ledger 82), the five so recorded at the landing — 41337 Morales, 41178 Alvarez, 41321 Neal, 39894 Bailey Preston, 41251 Anderson — are re-measured at every data update. Ishan's roster facts of 2026-09-26 (fifteen school-board candidates, SBE committee search and Ballotpedia) are the data the commits carry; the register records the rules.

*Provenance (SB-ROSTER-1, DESIGN-1b): the same package, region §1 R2, transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-09-27 as drafted. Recorded under the PS-93 pattern: no id is allocated.*

### DESIGN-1c — the PAC scoping rule, the cross-office donor footprint and in-kind, as ruled

Ruled 2026-09-26 and 2026-09-27 in chat; landed at commit e8352611575c290d5b92b2a32a3910fe93952466 (2026-09-27), except (v), which lands with HYGIENE-1's code commit. (i) **The PAC scoping rule (a data rule):** a PAC's funders are in an office view only if the PAC spent on that office in the active election cycle or the one before — "the one before" is the preceding tabled window's start, else four years before the active window's start; a null bound is open, so on an open-start window "the one before" is all-time (`priorCycleStart`, `ieActiveForOffice` and `recipInScope` in `campaign-finance/elections/embed/data.js`). (ii) **The donor footprint is cross-office, grouped by the recipient's office:** the page's own office first, its group label suffixed ` · this page`, then the other offices, then `Independent-expenditure committees`, then `Other committees`, each group with a subtotal, the subtotals summing to the footprint's total; the group labels are **City Council**, **School Board**, **Mayor**, **City Clerk**, **City Treasurer**, **Other offices**, **Independent-expenditure committees**, **Other committees**; a footprint with no rows renders **No election giving recorded.** The IE group still excludes committees that never spent in the page's office (open ledger 80; the fixture `campaign-finance/elections/embed/tools/prerender_b2.js` pins it). (iii) **In-kind:** a contributor line whose in-kind share is at least 0.999 carries the chip **in-kind**, one whose share is above zero carries **partly in-kind**; an itemized row that is in-kind carries **in-kind** with the filer's description after ` · ` where one exists. In-kind counts in a candidate's raised figure as cash does (3,177 in-kind rows, $5,493,082.93, at the tip); **ruled 2026-09-27: kept as it is, the chip the disclosure, revisited after partner feedback** (open ledger 84). (iv) **The modal note stands as landed:** "Everything *name* has given within this election window, across every office these tools cover — direct contributions and money into independent-expenditure committees, grouped by the office of the recipient." (v) **Ruled 2026-09-27 (open ledger 80, remedy (b)):** the note gains one clause, appended to that sentence after "recipient" and before its full stop: ` — independent-expenditure committees appear here only where they have spent in this page's office`; the filter stays and no fixture re-pins. The clause is ratified copy that HYGIENE-1's code commit lands in `campaign-finance/elections/embed/render.js` and the three rebuilt bundles.

> **Amendment (2026-10-05, the scoping rule).** Ruled by Ishan 2026-10-05 (AUDIT-2 M1). **Clause
> (i):** the allowance for the election before is withdrawn. A PAC’s funders count in an office
> view only where the PAC spent on that office inside the selected election’s window, and
> `priorCycleStart` is removed from `campaign-finance/elections/embed/data.js`. **Clause (ii), its
> last sentence:** a pop-up opened with an election window lists, in its independent-expenditure
> group, only committees that spent in the page’s office inside that window, which is the test the
> donor’s row uses; opened with no window it excludes committees that never spent in the page’s
> office, as before. **Clause (v):** the clause it ratifies now renders only on a pop-up opened
> with no election window; with a window the clause reads as the numbered entry gives it. The rule
> in force, its strings and its measured basis are in the numbered entry on the elections tool’s
> donor list, ratified the same day. The text above is not rewritten. Recorded under the PS-93
> pattern: no id is allocated.

*Provenance (DESIGN-1c): the same package, region §1 R3, transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-09-27 as drafted. Recorded under the PS-93 pattern: no id is allocated.*

### PRERELEASE-1 — the /mayor pointer page and the push gate, as ruled

Ruled 2026-09-27 in chat. A Squarespace-authored page is not a pasted artifact and does not gate the push: `/mayor` is a pointer page Ishan builds by hand on the site (D12 above — one heading, one paragraph, one button to the published mayoral report, one sentence saying the interactive tool follows), it mounts no bundle, and no carrier verifies it against committed bytes; a read-only post-push carrier records what the page serves once it exists, without judging it. A pasted code page — `/alder-voting-history`, `/school-board-voting-history`, `/school-board-elections`, `/city-council` — is the gate, in the ruled order: paste, verification of the paste against the committed bytes, then push. The mayoral finance tool, when it ships, is pasted like the other three and `/mayor` then becomes a pasted page under the ordinary rule.

*Provenance (PRERELEASE-1): the same package, region §1 R4, transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-09-27 as drafted. Recorded under the PS-93 pattern: no id is allocated.*

### COH-1 and COH-2 — alder cash on hand and the ward-committee notes, as ruled

Ruled 2026-09-28 in chat; landed at commits 4e7aa8946722fb21a002977da2e65fa32f2888fe (COH-1) and 28054de1b2a423e4939d40677f9fc21b890e4c01 (COH-2), both 2026-09-28, with the parts COH-1 deferred at commit ce67dee4bb349785ea225b409a795dec10cf63ae (HYGIENE-1 (ii), 2026-09-28). (i) **The rule.** A ward committee's `cash_on_hand` is the ending funds available of the final version of the committee's latest D-2 period report in the sealed vintage, dated to that report's period end. "Final" is exactly the resolution `build_filing_registry` in `campaign-finance/ingestion/reconcile.py` makes — amendments deduped by window, later overlapping filings superseding earlier ones — imported, not restated. The editor-entered value is replaced, and a committee with no D-2 period report gets no figure rather than a stale one. (ii) **Investments.** The same report's investments are recorded beside the cash figure (`cash_on_hand_investments`) and are never added to it; the council voting tool's cash tile shows them as a second line, **plus $N in investments**, only where they are non-zero. (iii) **The step is manual.** `campaign-finance/ingestion/apply_cash_on_hand.py` is run by hand after the rollups, from the SBE bulk files of a sealed pull, as `campaign-finance/PIPELINE_RUNBOOK.md` states it; it is not wired into `campaign-finance/build_all.sh` (ruled 2026-09-28, superseding COH-1's own plan to wire it there). Its self-test runs in the gate as `[COH/SELF]`. (iv) **The notes (COH-2).** The seed text in a ward committee's `notes` — "No data ingested yet. Run scripts/ingest.py to populate from SBE." on forty-two committees and "Ingested from SBE on" a date on eight — was an internal note that the tool rendered under its "Verified" banner; `notes` is cleared on all fifty ward committees. No chain step writes `notes` on an existing committee, so the artifact was edited once, by a one-time script that refused any note not in one of the two seed forms.

Measured at the landing: all fifty ward committees resolve to the quarter ending 2026-06-30; cash on hand $9,301,571.77; investments $1,396,106.96, on twelve committees.

*Provenance (COH-1, COH-2): AUDIT-2 HALT (i) register-side ratification package, revision 2 (`audit-2-halt-i-register-package-rev2.md`), sha256 `2a0c3acfdfd9489dc0d631fcaedc4ad98203740bfda204d43ec691b73da6b432`, 19,297 B / 184 L, region R1 (its lines 26–30), transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-10-01 (revision 1 `1dde8391…` as drafted; revision 2 leaves this region unchanged). Recorded under the PS-93 pattern: no id is allocated.*

### HYGIENE-1 (iii) — the vote-funding cards hidden and the school-board member page opening on key votes, as ruled

Ruled 2026-09-28 in chat; landed at commit 253159cda3a9a555b5d51be398094f86206e9b61 (2026-09-28). (i) **The council voting tool's "Funding patterns by vote" cards are hidden, not removed.** One switch in `campaign-finance/elections/reference/council-embed.html`, `SHOW_VOTE_FUNDING`, set to false, guards the cards under the Compare-by-Issue matrix with their two checkboxes, the methodology subsection that describes them ("Showing money and votes together") and that subsection's nav button. Nothing of the section is built into the page while the switch is off; set to true, the page renders what it rendered before the commit. The Follow-the-money donor modal is unchanged. (ii) **The school-board member page opens on key votes.** In `campaign-finance/school-board/school-board-embed.html` the member's key votes stand open under the "Key votes" heading, and the complete record, newest first with key votes still starred, sits behind one button, closed by default. The button reads **Show all N votes for this member ↓** when the record is closed and **Hide full record ↑** when it is open, N being the number of votes shown. With no key vote flagged the block shows the existing empty state, and the tag chips filter both parts. The ratified member intro (DESIGN-1, sentence S3) is unchanged and is now true of the page. The render fixture's `[SBV3/COLLAPSE]` checks pin the closed default, both labels and the zero-flagged state.

*Provenance (HYGIENE-1 (iii)): AUDIT-2 HALT (i) register-side ratification package, revision 2 (`audit-2-halt-i-register-package-rev2.md`), sha256 `2a0c3acfdfd9489dc0d631fcaedc4ad98203740bfda204d43ec691b73da6b432`, 19,297 B / 184 L, region R2 (its lines 36–38), transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-10-01 (revision 1 `1dde8391…` as drafted; revision 2 leaves this region unchanged). Recorded under the PS-93 pattern: no id is allocated.*

### SHEET-1 — school-board vote titles, descriptions and key votes, as ruled

Ruled 2026-09-28 in chat; landed at commit 8b7522249e71cbe123a768a6b7ed54244d8a0f3b (2026-09-28), data only. Ishan edited the editorial Sheet's `SB Votes` tab by hand; the pipeline reads it and never writes it. 214 vote titles were shortened to plain language, 272 descriptions filled, and seven votes flagged as key votes where there had been none: 25-0611-RS1, 25-0828-RS1, 25-1229-RS1, 26-0330-RS2, 26-0408-MO2, 26-0528-RS1 and RS1 adopt. (i) One vote is re-coded in the Sheet from a prose string to **RS6**, every seat's position on it carried unchanged; the re-key is accepted. (ii) The code **RS1 adopt** is kept as it is. (iii) 58 votes whose description repeats their title, none of them a key vote, are accepted for now and carried to the numbers audit. (iv) `campaign-finance/school-board-finance.json` records the sha256 of each of its two inputs, `campaign-finance/school-board-data.json` and `campaign-finance/election-data.json`, and its validator refuses a stale stamp, so it is rebuilt in any commit that moves either.

*Provenance (SHEET-1): AUDIT-2 HALT (i) register-side ratification package, revision 2 (`audit-2-halt-i-register-package-rev2.md`), sha256 `2a0c3acfdfd9489dc0d631fcaedc4ad98203740bfda204d43ec691b73da6b432`, 19,297 B / 184 L, region R3 (its lines 44–46), transcribed verbatim, text unaltered character for character. Ratified by Ishan in chat 2026-10-01 (revision 1 `1dde8391…` as drafted; revision 2 as amended, clause (iv) naming both stamped inputs). Recorded under the PS-93 pattern: no id is allocated.*
