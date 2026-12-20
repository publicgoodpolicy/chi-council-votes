/* city-council: built by campaign-finance/tools/build_live.js from elections/embed/elections-embed.city-council.seo.html. Do not edit. */
;
/* Elections embed — DATA layer (pure, dual-runtime).
 *
 * No window / document / fetch / localStorage. Node can require() this for the
 * future SEO pre-render; the browser app layer (B2+) loads it as a global.
 *
 *   loadData(parsedJson) -> ONE memoized single-pass index
 *   candidateFigures(index, candidateId, cycle)  // cycle=null => all-time
 *   viewModels.raceBrowse(index, office, cycle)
 *   viewModels.raceView(index, raceId, cycle)
 *
 * The index is built in a single pass over contributions and a single pass over
 * IEs (O(C+I)); view models read pre-bucketed rows (no donors x contributions
 * nested scan — that was the council Compare-by-Donor regression).
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.ElectData = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Office page -> the race.office values it owns.
  var OFFICE_RACE_OFFICES = {
    school_board: ['school_board_president', 'school_board_member'],
    city_council: ['alderperson'],
    mayor: ['mayor']
    // NOTE: city_clerk / city_treasurer races exist in the data but have no page
    // among the three Code Blocks (flagged in HALT 1) — intentionally unmapped.
  };

  // How each office page groups its races (sub-tabs / pickers).
  var OFFICE_GROUPS = {
    school_board: [
      { label: 'School Board', offices: ['school_board_president', 'school_board_member'] }
    ],
    city_council: [{ label: 'Wards', offices: ['alderperson'] }],
    mayor: [{ label: 'Mayor', offices: ['mayor'] }]
  };

  // Cycles never shown (out of SBE range / unattributable). Always excluded.
  var EXCLUDED_CYCLES = { 'pre-2011': 1, 'undated': 1 };
  var DUES_TYPE = 'IE Committee Dues Transfer';
  // AUDIT-2 M2: a committee's "other receipts" (money it takes in that is not a contribution, a
  // transfer in or a loan) leave every figure and every list, with the dues. ONE predicate for the
  // exclusion set, read at every site that aggregates rows (PS-94). A row on the own-committee
  // list keeps its M5 treatment whatever its filed type (PS-142, "as filed").
  var OTHER_RECEIPT_TYPE = 'Other Receipt';
  function isOtherReceipt(c) { return c.contribution_type === OTHER_RECEIPT_TYPE && !c.is_own_committee; }
  function excludedType(c) { return c.contribution_type === DUES_TYPE || isOtherReceipt(c); }

  // Election windows — mirrors campaign-finance/elections/election-windows.json (the
  // browser embed can't read that file at runtime). A finance row slices to an election
  // by FILING DATE in [start,end] inclusive; start:null = open-ended past. This is the
  // ADDITIVE per-election date filter layered onto the existing cycle filtering (2024 &
  // 2026 both live in cycle '2027', so only a date slice separates them). Keep in sync.
  // D-20 (PS-110): municipal's start is the 2027 council-era boundary from the repo's CYCLES
  // table, NOT the school-board `start: null` idiom. That idiom was harmless only because no
  // school-board committee predated the tool's subject; council incumbent committees carry
  // receipts back to 1999, and an open past would pour up to sixteen years of them into a
  // single "2027" figure — the coverage misstatement PS-93 exists to prevent.
  // FIX-1 (E1): school board's 2024 window starts 2024-01-01. The open start was harmless
  // only while no committee predated the tool's subject; once independent-expenditure funders
  // count toward an office view it put ten years of IE-committee gifts into "2024" (the
  // numbers audit, 2026-09-29). Money before a window is stated, never folded in
  // (preWindowReceipts below).
  var ELECTION_WINDOWS = {
    school_board: {
      '2024': { start: '2024-01-01', end: '2024-12-31' },
      '2026': { start: '2025-01-01', end: '2026-12-31' } },
    municipal: {
      '2027': { start: '2023-05-15', end: '2027-12-31' } } };
  // D-18 (PS-108): the office-type table replacing the prefix test. It enumerates BOTH
  // keyspaces officeType is called with — the page office (school_board / city_council /
  // mayor, from selectorOptions, spendWin, spendElectionIds, electionOf) and race.office
  // (from raceWin and resolvePersonRef). The prefix test collapsed both for school board by
  // accident, since `school_board` prefixes its own race offices; municipal has no such
  // relationship (`city_council` and `alderperson` share nothing), so a page-office-only
  // table would silently break raceWin and resolvePersonRef. city_clerk / city_treasurer are
  // included as TABLE entries only — their races remain reachable from no page — because
  // excluding them would recreate the null-collapse for two races if either ever carries
  // finance. The Python mirror is build_rollups.OFFICE_TYPE; [MUNI/TABLE] pins them together
  // against an independently stated oracle, since one predicate cannot span two languages.
  var OFFICE_TYPE = {
    school_board: 'school_board',
    school_board_president: 'school_board',
    school_board_member: 'school_board',
    city_council: 'municipal',
    alderperson: 'municipal',
    mayor: 'municipal',
    city_clerk: 'municipal',
    city_treasurer: 'municipal'
  };
  function officeType(office) { return OFFICE_TYPE[office] || null; }
  function winFor(office, electionId) {
    var t = officeType(office), o = t && ELECTION_WINDOWS[t]; return (o && o[electionId]) || null;
  }
  function inWindow(date, win) {
    return !!win && !!date && (win.start == null || date >= win.start) && (win.end == null || date <= win.end);
  }
  // Ruling 82a: the cycle a dated figure belongs to, from the artifact's own cycle table
  // ({code: {start, end}}). A date before every cycle reads 'pre-2011' (an EXCLUDED cycle), and
  // a date in no cycle reads 'undated', so the figure stays out of every in-subject sum.
  function cycleOfDate(table, date) {
    if (!date) return 'undated';
    var earliest = null;
    for (var code in table) {
      if (!table.hasOwnProperty(code)) continue;
      var cy = table[code] || {};
      if (cy.start && (earliest == null || cy.start < earliest)) earliest = cy.start;
      if ((cy.start == null || date >= cy.start) && (cy.end == null || date <= cy.end)) return code;
    }
    return (earliest != null && date < earliest) ? 'pre-2011' : 'undated';
  }
  // Which election a dated row belongs to (office-aware). Returns the election id or null.
  function electionOf(office, date) {
    var t = officeType(office), o = t && ELECTION_WINDOWS[t];
    if (!o || !date) return null;
    for (var id in o) { if (o.hasOwnProperty(id) && inWindow(date, o[id])) return id; }
    return null;
  }
  // A1 (PS-79): a race's OWN election window — the year prefix of race.election_id keyed
  // into its office's window table. This is the join between the two election-id keyspaces
  // (full election_id vs short window id) that previously existed nowhere in this file;
  // windowing is a property of the race's election, never of TOGGLE_RACES membership.
  function raceWin(race) {
    var m = /^(\d{4})-/.exec((race && race.election_id) || '');
    return m ? winFor(race.office, m[1]) : null;
  }
  // B1 (PS-79): a per-candidate surface that cannot resolve its window fails LOUD — it
  // never renders an unwindowed total. Called only where finance exists to filter, so
  // window-less races with no money (the latent municipal pages, F4) render untouched.
  function requireWin(race) {
    var w = raceWin(race);
    if (!w) throw new Error('[PS-79/B1] race ' + race.id + ' (' + (race.election_id || 'no election id') +
      ') has finance but no election window - refusing an unwindowed per-candidate total; ' +
      'add the window to ELECTION_WINDOWS (and election-windows.json)');
    return w;
  }
  // Union window across all of an office's elections (earliest start, latest end). An
  // open (null) bound on any window makes that side of the union open. For school_board:
  // [null, 2026-12-31] = 2024 + 2026 — the "All elections" default for the spend tab.
  function unionWindow(office) {
    var t = officeType(office), o = t && ELECTION_WINDOWS[t];
    if (!o) return null;
    var ids = Object.keys(o), start = null, end = null, openStart = false, openEnd = false;
    for (var i = 0; i < ids.length; i++) {
      var w = o[ids[i]];
      if (w.start == null) openStart = true; else if (start == null || w.start < start) start = w.start;
      if (w.end == null) openEnd = true; else if (end == null || w.end > end) end = w.end;
    }
    return { start: openStart ? null : start, end: openEnd ? null : end };
  }
  // Election ids for an office, newest first (e.g. ["2026","2024"]).
  function spendElectionIds(office) {
    var t = officeType(office), o = t && ELECTION_WINDOWS[t];
    return o ? Object.keys(o).sort().reverse() : [];
  }
  // Resolve a spend-filter selection ('all' | electionId) to a date window. 'all' = union.
  function spendWin(office, sel) { return (sel == null || sel === 'all') ? unionWindow(office) : winFor(office, sel); }
  // Global election selector options (SCOPE-UI): the ratified `{year} {body}` PATTERN —
  // ids from the office's window table (newest first), body from a per-office-type label.
  // A future election is a data addition (window entry + body label), never a copy edit.
  // The former per-spend-tab This/Last/All filter is retired: the global selector is the
  // ONE control answering the election question, and no cross-election ('all') time scope
  // is offered anywhere (ruled at SCOPE-UI G1/A1).
  // D-23 (PS-113): city_council and mayor share the `municipal` type, so both pages would
  // draw the identical "{year} Municipal" label. That is accepted as DORMANT, not fixed: the
  // selector renders only at options.length >= 2 (render.js selectorNav) and municipal has
  // one window, so the label reaches no page until a second municipal election is authored.
  // Distinguishing the two per office is banked for that day; per-office types duplicating
  // identical window dates would buy an invisible string with a real drift surface.
  var OFFICE_BODY_LABEL = { school_board: 'School Board', municipal: 'Municipal' };
  function selectorOptions(office) {
    var t = officeType(office), body = t && OFFICE_BODY_LABEL[t];
    if (!body) return [];
    return spendElectionIds(office).map(function (id) { return { id: id, label: id + ' ' + body }; });
  }

  // ---- stable, URL-safe slugs (locked scheme: e.g. "bruce-leon-district-2a") ----
  // Pure + deterministic so the browser app and the future SEO pre-render derive
  // identical paths from the same data.
  function kebab(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  // Elections whose race slugs are the public/canonical ones — emitted BARE so existing
  // URLs never change. Any OTHER election (the historical 2024 school board; boundaries
  // redrawn with no crosswalk) gets its year prefixed, so cross-cycle district labels can
  // never collide on the slug->id map. Keying off election_id makes the map collision-proof
  // (Gate-1 ruling) without touching a single existing slug.
  var BARE_SLUG_ELECTIONS = { '2026-school-board': 1, '2027-municipal': 1 };
  function electionSlugPrefix(race) {
    if (!race.election_id || BARE_SLUG_ELECTIONS[race.election_id]) return '';
    var m = /^(\d{4})-/.exec(race.election_id);
    return m ? m[1] + '-' : '';
  }
  function raceSlug(race) {
    var base;
    if (race.district) base = kebab(race.district);              // "District 2A" -> "district-2a"
    else if (race.ward) base = 'ward-' + race.ward;             // ward "23"      -> "ward-23"
    else base = kebab({ school_board_president: 'school-board-president', mayor: 'mayor',
                   city_clerk: 'city-clerk', city_treasurer: 'city-treasurer' }[race.office] || race.office);
    return electionSlugPrefix(race) + base;                      // "2024-district-3" for the 2024 backfill
  }
  function candidateSlug(cand, race) { return kebab(cand.name) + '-' + raceSlug(race); }
  function raceCode(race) {           // short chip label
    if (race.district) return String(race.district).replace(/^District\s+/i, '');  // "2A"
    if (race.ward) return 'Ward ' + race.ward;
    return ({ school_board_president: 'President', mayor: 'Mayor',
              city_clerk: 'Clerk', city_treasurer: 'Treasurer' }[race.office]) || race.label;
  }
  function officeFriendly(office) {   // for the "running for X" note
    return ({ school_board_president: 'Board President', school_board_member: 'School Board',
              alderperson: 'City Council', mayor: 'Mayor',
              city_clerk: 'City Clerk', city_treasurer: 'City Treasurer' }[office]) || office;
  }

  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

  // M5 (ratified 2026-10-02): the candidate's own money is decided by the per-row `is_self`
  // stamp on EVERY surface. The donor-wide test this file once applied to the card figures
  // (any loan, any donor typed Candidate, any donor tagged self-funding) is retired: it counted
  // a same-surname relative's gift or loan as the candidate's own and missed a candidate whose
  // donor record was not typed. A transfer from the candidate's other committee is its own
  // figure (`is_own_committee`, stamped from the closed list), neither own money nor a donor's.

  function loadData(json, opts) {
    opts = opts || {};
    var races = json.races || [];
    var candidates = json.candidates || [];
    var committees = json.committees || {};
    var donors = json.donors || {};
    var contributions = json.contributions || [];
    var ies = json.independent_expenditures || [];

    var raceById = {}, candidateById = {}, candidatesByRace = {};
    for (var i = 0; i < races.length; i++) raceById[races[i].id] = races[i];
    for (var j = 0; j < candidates.length; j++) {
      var cnd = candidates[j];
      candidateById[cnd.id] = cnd;
      (candidatesByRace[cnd.race_id] || (candidatesByRace[cnd.race_id] = [])).push(cnd);
    }

    // Office scope (opts.office): keep only IEs whose TARGET candidate runs for
    // this office, so council/municipal IE activity never bleeds into a
    // school-board view. inScopeCand=null means no scoping (all offices).
    var officeSet = opts.office ? OFFICE_RACE_OFFICES[opts.office] : null;
    var inScopeCand = null;
    if (officeSet) {
      inScopeCand = {};
      for (var s = 0; s < candidates.length; s++) {
        var rc = raceById[candidates[s].race_id];
        if (rc && officeSet.indexOf(rc.office) >= 0) inScopeCand[candidates[s].id] = 1;
      }
    }

    // committee key <-> candidate_id, and the committee meta lookup
    var candByCommittee = {};            // committee key -> candidate_id
    var committeeKeyByCandidate = {};    // candidate_id  -> committee key
    for (var key in committees) {
      if (!committees.hasOwnProperty(key)) continue;
      var cid = committees[key].candidate_id;
      if (cid) { candByCommittee[key] = cid; committeeKeyByCandidate[cid] = key; }
    }
    // Ruling 74a (display 76b): unitemized individual contributions, one figure per final D-2
    // report on the committee (apply_unitemized.py). Committee grain only — never a donor or a
    // row (PS-96). Ruling 82a: a report's figure belongs to the window and cycle its period END
    // falls in.
    var cycleTable = json.cycles || {};
    var smallGiftsByCandidate = {};   // candidate_id -> [{ end, amount, cycle }]
    for (var skey in committees) {
      if (!committees.hasOwnProperty(skey)) continue;
      var scid = committees[skey].candidate_id, sper = committees[skey].unitemized_periods;
      if (!scid || !sper || !sper.length) continue;
      var slist = smallGiftsByCandidate[scid] || (smallGiftsByCandidate[scid] = []);
      for (var sp = 0; sp < sper.length; sp++) {
        slist.push({ end: sper[sp].end, amount: sper[sp].amount || 0, cycle: cycleOfDate(cycleTable, sper[sp].end) });
      }
    }

    var directByCandidate = {};    // candidate_id -> [contrib rows]
    var fundersBySpender = {};     // spender committee key -> [contrib rows]  (second hop)
    var parentRollup = {};         // parent_id -> { parent_id, name, rows:[] }
    var industryByCandidate = {};  // candidate_id -> { industry -> {direct, support, oppose} }  (B4)
    var flagByCandidate = {};      // candidate_id -> { flagType -> {amount, count} }            (B4)
    var cyclesSeen = {};
    var stats = { contributionRowsVisited: 0, ieRowsVisited: 0 }, through = { quarterly: null, largeGift: null };

    // ---- single pass over contributions ----
    for (var k = 0; k < contributions.length; k++) {
      stats.contributionRowsVisited++;
      var ct = contributions[k]; noteThrough(through, ct);   // AUDIT-2 (PS-156): every row, before any scope test
      var ck = ct.committee_id;
      var candId = candByCommittee[ck];
      var donor = donors[ct.donor_id];
      var inScope = !EXCLUDED_CYCLES[ct.cycle] && !excludedType(ct);
      if (inScope && ct.cycle) cyclesSeen[ct.cycle] = 1;

      if (candId) {
        (directByCandidate[candId] || (directByCandidate[candId] = [])).push(ct);
        if (inScope) {
          var amt = ct.amount || 0;
          var inds = (donor && donor.industries && donor.industries.length) ? donor.industries : ['uncategorized'];
          var ibc = industryByCandidate[candId] || (industryByCandidate[candId] = {});
          for (var a = 0; a < inds.length; a++) {
            var slot = ibc[inds[a]] || (ibc[inds[a]] = { direct: 0, support: 0, oppose: 0 });
            slot.direct = round2(slot.direct + amt);
          }
          var flags = (donor && donor.flags) || [];
          if (flags.length) {
            var fbc = flagByCandidate[candId] || (flagByCandidate[candId] = {});
            for (var f = 0; f < flags.length; f++) {
              var ft = (flags[f] && flags[f].type) || String(flags[f]);
              var fslot = fbc[ft] || (fbc[ft] = { amount: 0, count: 0 });
              fslot.amount = round2(fslot.amount + amt); fslot.count++;
            }
          }
        }
      } else {
        var cm = committees[ck];
        if (cm && cm.type === 'independent_expenditure') {
          (fundersBySpender[ck] || (fundersBySpender[ck] = [])).push(ct);
        }
      }

      // parent rollup (browse-donors / contributor drill-down) — all contributions
      if (donor) {
        var pid = donor.parent_id || ct.donor_id;
        var pr = parentRollup[pid] ||
          (parentRollup[pid] = { parent_id: pid, name: (donors[pid] && donors[pid].name) || donor.name, rows: [] });
        pr.rows.push(ct);
      }
    }

    // ---- single pass over IEs ----
    var ieByCandidate = {};  // candidate_id -> {support:[], oppose:[]}
    var iesBySpender = {};   // spender committee key -> [ie rows]
    var inScopeIE = {};      // IE committee keys with >=1 kept IE (office-scoped)
    for (var m = 0; m < ies.length; m++) {
      stats.ieRowsVisited++;
      var ie = ies[m];
      // item 5: a candidate's OWN committee is never an independent spender
      if (candByCommittee[ie.spender_committee_id]) continue;
      // item 4: office scope — drop IEs whose target runs for another office
      if (inScopeCand && !inScopeCand[ie.target_candidate_id]) continue;
      if (ie.spender_committee_id) {
        (iesBySpender[ie.spender_committee_id] || (iesBySpender[ie.spender_committee_id] = [])).push(ie);
        inScopeIE[ie.spender_committee_id] = 1;
      }
      var tcand = ie.target_candidate_id;
      if (!tcand) continue;
      var bucket = ieByCandidate[tcand] || (ieByCandidate[tcand] = { support: [], oppose: [] });
      (ie.stance === 'oppose' ? bucket.oppose : bucket.support).push(ie);
      if (!EXCLUDED_CYCLES[ie.cycle]) {
        if (ie.cycle) cyclesSeen[ie.cycle] = 1;
        var sp = committees[ie.spender_committee_id];
        var tags = (sp && sp.industry_tags) || [];
        var ibc2 = industryByCandidate[tcand] || (industryByCandidate[tcand] = {});
        var field = ie.stance === 'oppose' ? 'oppose' : 'support';
        for (var t = 0; t < tags.length; t++) {
          var s2 = ibc2[tags[t]] || (ibc2[tags[t]] = { direct: 0, support: 0, oppose: 0 });
          s2[field] = round2(s2[field] + (ie.amount || 0));
        }
      }
    }

    // slug -> id resolvers (for app navigation + SEO paths)
    var raceBySlug = {}, candidateBySlug = {};
    for (var ri = 0; ri < races.length; ri++) raceBySlug[raceSlug(races[ri])] = races[ri].id;
    for (var ci = 0; ci < candidates.length; ci++) {
      var cc = candidates[ci], rr = raceById[cc.race_id];
      if (rr) candidateBySlug[candidateSlug(cc, rr)] = cc.id;
    }

    // Affiliated-entity rollup metadata (parent -> {members, roles, ...}), keyed by the
    // canonical (parent) donor id, so the donor popup can show the entity breakdown.
    var donorClusters = json.donor_clusters || {};
    var clusterByParent = {};
    for (var ccid in donorClusters) {
      if (!donorClusters.hasOwnProperty(ccid)) continue;
      var _cl = donorClusters[ccid];
      if (_cl && _cl.canonical_id) clusterByParent[_cl.canonical_id] = _cl;
    }
    // F-1 (rulings 128-3, 131-1): an office file (election-data.<office>.json) carries this
    // office's committees and contributions only. Three fields keep the page what it was on
    // the full file: parent_order (the full file's parent order, so equal totals keep their
    // order), own_committee_givers (the "Candidate's other committee" chip reads every gift,
    // M5, including gifts to another office), and other_office_giving (each donor's giving to
    // the other offices, per election window, computed by donorFootprint on the full file).
    // The full file carries none of them, and loads as before.
    if (json.parent_order) {
      var _po = {}, _seen = {};
      for (var poi = 0; poi < json.parent_order.length; poi++) {
        var _pk = json.parent_order[poi];
        if (parentRollup.hasOwnProperty(_pk) && !_seen[_pk]) { _po[_pk] = parentRollup[_pk]; _seen[_pk] = 1; }
      }
      for (var _rk in parentRollup) if (parentRollup.hasOwnProperty(_rk) && !_seen[_rk]) _po[_rk] = parentRollup[_rk];
      parentRollup = _po;
    }
    var ownGivers = null;
    if (json.own_committee_givers) { ownGivers = {}; for (var ogi = 0; ogi < json.own_committee_givers.length; ogi++) ownGivers[json.own_committee_givers[ogi]] = 1; }
    return {
      officeSlice: json.office_slice || null, ownGivers: ownGivers, otherOfficeGiving: json.other_office_giving || null,
      races: races, candidates: candidates, committees: committees, donors: donors,
      donorClusters: donorClusters, clusterByParent: clusterByParent,
      industryTags: json.industry_tags || {}, flagTypes: json.flag_types || {},
      rollups: json.rollups || {},
      // CNCL-DATA-1 P2.1 W7 — C4's two figures, carried on the index rather than on `verify`.
      // `verify` is the two RUNTIME VERIFICATION artifacts (reconciliation-report.json,
      // known-gaps.json), fetched separately and allowed to fail without taking the page with
      // them; `dues_excluded` is a field of the DATA artifact this index was built from. Putting
      // it on `verify` would say it can go missing independently of the data, which is false,
      // and would make C4's "from the artifact the surface serves" a lie about which artifact.
      // Passed through unnormalized: an absent or malformed field must arrive as undefined so
      // C4 does not render at all (figure posture (i)), never as a zeroed default.
      duesExcluded: json.dues_excluded || null,
      raceById: raceById, candidateById: candidateById, candidatesByRace: candidatesByRace,
      candByCommittee: candByCommittee, committeeKeyByCandidate: committeeKeyByCandidate,
      smallGiftsByCandidate: smallGiftsByCandidate,
      directByCandidate: directByCandidate, ieByCandidate: ieByCandidate, iesBySpender: iesBySpender,
      inScopeIE: inScopeIE, office: opts.office || null, dataThrough: through,   // AUDIT-2 (PS-156)
      fundersBySpender: fundersBySpender, parentRollup: parentRollup,
      industryByCandidate: industryByCandidate, flagByCandidate: flagByCandidate,
      raceBySlug: raceBySlug, candidateBySlug: candidateBySlug,
      cyclesSeen: cyclesSeen, _stats: stats, _memo: {}
    };
  }

  function sumIE(list, cycle, win) {
    var s = 0, n = 0;
    for (var i = 0; i < list.length; i++) {
      var ie = list[i];
      if (EXCLUDED_CYCLES[ie.cycle]) continue;
      if (cycle != null && ie.cycle !== cycle) continue;
      if (win && !inWindow(ie.date, win)) continue;
      s += ie.amount || 0; n++;
    }
    return { amount: s, count: n };
  }

  // The three money figures, kept SEPARATE — never summed into one number.
  // cycle = null -> all-time (all non-excluded cycles); else a specific cycle code.
  function candidateFigures(index, candidateId, cycle, win) {
    var direct = index.directByCandidate[candidateId] || [];
    var total = 0, self = 0, own = 0, count = 0, other = 0, otherCount = 0, indiv = 0;
    for (var i = 0; i < direct.length; i++) {
      var c = direct[i];
      if (EXCLUDED_CYCLES[c.cycle]) continue;
      if (c.contribution_type === DUES_TYPE) continue;
      if (cycle != null && c.cycle !== cycle) continue;
      if (win && !inWindow(c.date, win)) continue;
      if (isOtherReceipt(c)) { other += c.amount || 0; otherCount++; continue; }   // M2: stated, never counted
      var a = c.amount || 0;
      total += a; count++;
      if (c.is_self) self += a;
      else if (c.is_own_committee) own += a;
      else { var dn = index.donors && index.donors[c.donor_id]; if (dn && dn.type === 'Individual') indiv += a; }
    }
    // Ruling 74a/82a: small gifts in the same scope, by period end. Ruling 83a: their share is of
    // individual giving = itemized gifts from individual donors (not the candidate's own money,
    // not the candidate's other committee) + small gifts.
    var sg = index.smallGiftsByCandidate ? (index.smallGiftsByCandidate[candidateId] || []) : [];
    var small = 0, reports = 0;
    for (var j = 0; j < sg.length; j++) {
      if (EXCLUDED_CYCLES[sg[j].cycle]) continue;
      if (cycle != null && sg[j].cycle !== cycle) continue;
      if (win && !inWindow(sg[j].end, win)) continue;
      small += sg[j].amount; reports++;
    }
    var ieB = index.ieByCandidate[candidateId] || { support: [], oppose: [] };
    var sup = sumIE(ieB.support, cycle, win), opp = sumIE(ieB.oppose, cycle, win);
    return {
      contributions: { total: round2(total), selfFunded: round2(self), ownCommittee: round2(own),
                       thirdParty: round2(total - self - own), count: count },
      // 74a: counted in the raised figure as its own line; contributions.total stays the itemized
      // rows (every row-recount invariant reads it). raised = contributions.total + smallGifts.total.
      smallGifts: { total: round2(small), reports: reports, individualItemized: round2(indiv),
                    share: (indiv + small) > 0 ? small / (indiv + small) : null },
      raised: round2(total + small),
      otherReceipts: { total: round2(other), count: otherCount },   // M2
      independentSupport: round2(sup.amount), independentSupportCount: sup.count,
      independentOpposition: round2(opp.amount), independentOppositionCount: opp.count
    };
  }

  // AUDIT-2 M2: C7's two figures, for the page this index serves. Every card on the page's
  // races, in every election the page shows, reads its other-receipts line from candidateFigures,
  // through its funding candidacy, in its race's own window (raceView). This sums those same
  // reads, so the methodology states the total of the lines a reader can open on the page. It is
  // NOT the artifact's `other_receipts_excluded`: that field covers every office the file holds
  // and every date since the subject begins, and a page would state money none of its cards show.
  // A race with no window is skipped here; its card already fails loud (PS-79, B1).
  function otherReceiptsOnPage(index) {
    if (index._memo && index._memo.otherOnPage) return index._memo.otherOnPage;
    var offices = index.office ? (OFFICE_RACE_OFFICES[index.office] || []) : null, amt = 0, cnt = 0;
    for (var i = 0; i < index.races.length; i++) {
      var r = index.races[i], w = raceWin(r);
      if ((offices && offices.indexOf(r.office) < 0) || !raceIsLive(index, r) || !w) continue;
      var cs = index.candidatesByRace[r.id] || [];
      for (var j = 0; j < cs.length; j++) {
        if (cs[j].vacating_for && index.raceById[cs[j].vacating_for]) continue;   // a pointer, not a card
        var fid = fundingCandidacy(index, cs[j]);
        if (!fid) continue;
        var o = candidateFigures(index, fid, null, w).otherReceipts;
        amt += o.total; cnt += o.count;
      }
    }
    var out = { amount: round2(amt), count: cnt };
    if (index._memo) index._memo.otherOnPage = out;
    return out;
  }

  // FIX-1 (E1): a candidate's committee receipts dated before the office's earliest window
  // start — money outside every election this office shows. Stated as its own line on the
  // card, never folded into a windowed figure. Scoped by table to the office types E1 names
  // (school board): municipal incumbents carry receipts back to 1999, and E1 does not reach
  // them. Returns null when there is nothing to state.
  var PRE_WINDOW_OFFICE_TYPES = { school_board: 1 };
  function preWindowReceipts(index, candidateId, race) {
    var t = officeType(race && race.office);
    if (!t || !PRE_WINDOW_OFFICE_TYPES[t]) return null;
    var u = unionWindow(race.office);
    if (!u || !u.start) return null;
    var rows = index.directByCandidate[candidateId] || [], total = 0, count = 0;
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (EXCLUDED_CYCLES[c.cycle] || excludedType(c)) continue;
      if (!c.date || c.date >= u.start) continue;
      total += c.amount || 0; count++;
    }
    return total > 0 ? { before: u.start, year: u.start.slice(0, 4), total: round2(total), count: count } : null;
  }

  // Illinois Sunshine link — council embed's exact construction: prefer a stored
  // il_sunshine_url, else build from the SBE id (encoded), else none.
  function sunshineUrl(cm) {
    if (!cm) return null;
    if (cm.il_sunshine_url) return cm.il_sunshine_url;
    if (cm.sbe_committee_id) return 'https://illinoissunshine.org/committees/' + encodeURIComponent(cm.sbe_committee_id) + '/';
    return null;
  }

  function committeeMeta(index, candidateId) {
    var ckey = index.committeeKeyByCandidate[candidateId];
    if (!ckey) return null;
    var cm = index.committees[ckey];
    return {
      key: ckey, name: cm.committee_name || null, sbe_committee_id: cm.sbe_committee_id || null,
      sunshineUrl: sunshineUrl(cm)
    };
  }

  // Contributor drill-down: a candidate's direct contributions rolled up by
  // parent_id, sorted desc, INCLUDING the small-dollar aggregate as its own line.
  // Option A: lines sum EXACTLY to candidateFigures().contributions.total.
  function candidateContributors(index, candidateId, cycle, win) {
    var rows = index.directByCandidate[candidateId] || [];
    var by = {};
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (EXCLUDED_CYCLES[c.cycle]) continue;
      if (excludedType(c)) continue;
      if (cycle != null && c.cycle !== cycle) continue;
      if (win && !inWindow(c.date, win)) continue;
      var donor = index.donors[c.donor_id] || {};
      var pid = donor.parent_id || c.donor_id;
      var parent = index.donors[pid] || donor;
      var m = by[pid] || (by[pid] = { parent_id: pid, name: donorName(index, pid, parent), searchNames: donorSearchNames(index, pid, parent),
        industries: parent.industries || [], flags: parent.flags || [],
        total: 0, count: 0, isSelf: false, ownCommittee: false, isAggregate: false });
      m.total = round2(m.total + (c.amount || 0)); m.count++;
      // Self-funding is the pipeline's ONE relational decision, stamped per row by
      // build_rollups (donor identity-matches THIS recipient). The render DISPLAYS it; it
      // does not decide self from donor-global attributes (which leaked a self-funder's
      // gift to ANOTHER candidate, e.g. Leon->Rosenfeld).
      if (c.is_self) m.isSelf = true;
      // M5: a listed giver stands alone in its line (the validator refuses a clustered giver),
      // so a line with one such row is that giver's transfers and nothing else.
      if (c.is_own_committee) m.ownCommittee = true;
      if (parent.type === 'Aggregate' || (parent.industries || []).indexOf('small-dollar') >= 0) m.isAggregate = true;
    }
    var lines = []; for (var k in by) if (by.hasOwnProperty(k)) lines.push(by[k]);
    lines.sort(function (a, b) { return b.total - a.total; });
    var total = 0; for (var j = 0; j < lines.length; j++) total += lines[j].total;
    return { lines: lines, total: round2(total), count: lines.length };
  }

  // Second hop: who funds one IE committee — contributions INTO it, dues excluded,
  // rolled up by parent_id, sorted desc.
  function spenderFunders(index, spenderKey) {
    var rows = index.fundersBySpender[spenderKey] || [];
    var by = {};
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (excludedType(c)) continue;        // internal dues transfers are not giving
      // PS-93: out-of-subject money (pre-2011/undated cycles) never enters an unchosen
      // figure — this lifetime funder total fed the "Funded primarily by" identity line
      // from money every other surface excluded (EXCL-UNIFORM; the SEIU PAC case).
      if (EXCLUDED_CYCLES[c.cycle]) continue;
      var donor = index.donors[c.donor_id] || {};
      var pid = donor.parent_id || c.donor_id;
      var parent = index.donors[pid] || donor;
      var m = by[pid] || (by[pid] = { parent_id: pid, name: donorName(index, pid, parent),
        industries: parent.industries || [], flags: parent.flags || [], total: 0, count: 0 });
      m.total = round2(m.total + (c.amount || 0)); m.count++;
    }
    var funders = []; for (var k in by) if (by.hasOwnProperty(k)) funders.push(by[k]);
    funders.sort(function (a, b) { return b.total - a.total; });
    var total = 0; for (var j = 0; j < funders.length; j++) total += funders[j].total;
    return { funders: funders, total: round2(total), count: funders.length };
  }

  // Tier 3: a donor's footprint WITHIN this election artifact — every committee /
  // candidate this parent has funded (direct gifts + money into IE committees),
  // dues excluded. Election-scoped only; council-side giving is NOT included.
  // Chronological cycle order: a "pre-YYYY" bucket sorts just BEFORE that year (oldest
  // first), so pre-2011 < 2015 < 2019 < 2023 < 2027 (a plain lexical sort puts "pre-…"
  // last because 'p' > '2'). Used wherever a cycle list is displayed.
  function cycleKey(c) {
    var s = String(c), pre = /^pre-?(\d{4})/i.exec(s);
    if (pre) return (+pre[1]) - 0.5;
    var y = /(\d{4})/.exec(s);
    return y ? +y[1] : 1e9;
  }
  function sortCycles(arr) { return arr.slice().sort(function (a, b) { return cycleKey(a) - cycleKey(b); }); }

  // Display year for one contribution row: prefer the filing date, else fall back to
  // the cycle — reusing the same /(\d{4})/ extraction as cycleKey. Aggregate rows have
  // date:null, so they resolve to their cycle year; render shows the bare year (never a
  // fabricated month/day).
  function rowYear(c) {
    var d = /(\d{4})/.exec(String(c.date || ''));
    if (d) return +d[1];
    var y = /(\d{4})/.exec(String(c.cycle || ''));
    return y ? +y[1] : null;
  }

  function donorFootprint(index, parentId, win) {
    var parent = index.donors[parentId] || { id: parentId, name: parentId };
    var pr = index.parentRollup[parentId];
    var rows = (pr && pr.rows) || [];
    var by = {}, entBy = {}, cyc = {}, kept = 0;
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (excludedType(c)) continue;
      // PS-93: excluded here too, not only by the click-context window — the windowless
      // opener the person surface's affordance will create (E7) makes this line
      // load-bearing, and the open-start 2024 window admits pre-2011 dates by itself.
      if (EXCLUDED_CYCLES[c.cycle]) continue;
      if (win && !inWindow(c.date, win)) continue;
      var cid = c.committee_id, cm = index.committees[cid] || {};
      // office scope: an IE committee is in scope by the SAME test the donor's row uses (M1): it spent
      // on this office, and inside the click-context window where there is one (ieActiveForOffice).
      if (cm.type === 'independent_expenditure' && index.office && !(index.inScopeIE[cid] && ieActiveForOffice(index, cid, win))) continue;
      var m = by[cid];
      if (!m) {
        m = by[cid] = { committee_id: cid, total: 0, count: 0, kind: 'other', label: cm.committee_name || cid, rows: [] };
        if (cm.candidate_id) {
          var cand = index.candidateById[cm.candidate_id] || {}, race = index.raceById[cand.race_id] || {};
          m.kind = 'candidate'; m.label = (cand.name || cm.candidate_id) + (race.label ? (' — ' + race.label) : '');  m.office = race.office || null;  // DESIGN-1c: grouping key
        } else if (cm.type === 'independent_expenditure') {
          m.kind = 'ie'; m.label = cm.committee_name || cid;
          m.ieIdentity = spenderFunders(index, cid).funders.slice(0, 3).map(function (x) { return x.name; });
        }
      }
      m.total = round2(m.total + (c.amount || 0)); m.count++;
      // X-1: itemized direct-contribution row, additive (existing fields/keys untouched).
      // Optional flags default to false; in_kind_description / contribution_count are null
      // unless the row carries them. Stream is direct by construction — pr.rows are
      // contributions[] only, never IE rows (verified: no contribution carries a stance).
      m.rows.push({
        date: c.date || null, year: rowYear(c), amount: c.amount || 0,
        is_self: !!c.is_self, is_own_committee: !!c.is_own_committee, is_loan: !!c.is_loan, is_in_kind: !!c.is_in_kind,
        in_kind_description: c.in_kind_description || null,
        is_aggregate: !!c.is_aggregate, contribution_count: c.contribution_count || null
      });
      kept++;
      if (c.cycle) cyc[c.cycle] = 1;
      var eid = c.donor_id, em = entBy[eid] || (entBy[eid] = { id: eid, amount: 0, count: 0 });
      em.amount = round2(em.amount + (c.amount || 0)); em.count++;
    }
    var committees = [];
    for (var k in by) if (by.hasOwnProperty(k)) {
      // Rows newest-first; ISO dates sort lexically = chronologically. Null-dated
      // (aggregate) rows sort last.
      by[k].rows.sort(function (a, b) { var da = a.date || '', db = b.date || ''; return da < db ? 1 : da > db ? -1 : 0; });
      committees.push(by[k]);
    }
    committees.sort(function (a, b) { return b.total - a.total; });
    var total = 0; for (var j = 0; j < committees.length; j++) total += committees[j].total;
    // Affiliated-entity breakdown (E-2): split the SAME windowed rows by the actual filer
    // (child entity), so the per-entity figures sum EXACTLY to the footprint total. This is
    // ONE legitimate stream (a sum of affiliated-entity contributions), NOT direct + support
    // + oppose — firewall-clean. Present only when >1 entity gave within the window.
    var cluster = index.clusterByParent && index.clusterByParent[parentId];
    var entIds = []; for (var e in entBy) if (entBy.hasOwnProperty(e)) entIds.push(e);
    var rollup = null;
    if (cluster && entIds.length > 1) {
      var roles = cluster.roles || {};
      var members = entIds.map(function (eid) {
        var dn = index.donors[eid] || {};
        return { id: eid, name: dn.name || eid,
          role: (eid === parentId) ? 'parent' : (roles[eid] || 'related'),
          amount: entBy[eid].amount, count: entBy[eid].count };
      });
      members.sort(function (a, b) {
        if (a.role === 'parent' && b.role !== 'parent') return -1;
        if (b.role === 'parent' && a.role !== 'parent') return 1;
        return b.amount - a.amount;
      });
      rollup = { relationship: cluster.relationship || 'affiliated entities',
        total: round2(total), members: members, entities: members.length };
    }
    return {
      parent_id: parentId, name: donorName(index, parentId, parent), win: win || null,
      industries: parent.industries || [], flags: parent.flags || [],
      committees: committees, total: round2(total), count: committees.length,
      contributionsCount: kept, cycles: sortCycles(Object.keys(cyc)), rollup: rollup,
      industryTags: index.industryTags, office: index.office || null,   // DESIGN-1c: the page office, for grouping
      otherOffices: otherOfficeLines(index, parentId, win)              // F-1 (131-1): null on the full file
    };
  }
  // F-1 (131-1): the donor's giving to the other offices in this footprint's window, from the
  // office file. The window is named by its election id in the page office's window table
  // ('all' for a windowless footprint); a window the table does not hold returns null, which
  // [OFFICE/SLICE] proves no page reaches. Order is fixed: city council, school board, mayor.
  var OTHER_OFFICE_ORDER = ['city_council', 'school_board', 'mayor'];
  function windowId(office, win) {
    if (!win) return 'all';
    var t = officeType(office), o = t && ELECTION_WINDOWS[t];
    for (var id in o) if (o.hasOwnProperty(id) && o[id].start === (win.start || null) && o[id].end === (win.end || null)) return id;
    return null;
  }
  function otherOfficeLines(index, parentId, win) {
    if (!index.otherOfficeGiving) return null;
    var wid = windowId(index.office, win);
    if (wid == null) return null;
    var g = (index.otherOfficeGiving[parentId] || {})[wid] || {}, out = [];
    for (var i = 0; i < OTHER_OFFICE_ORDER.length; i++) {
      var o = OTHER_OFFICE_ORDER[i];
      if (g[o] > 0) out.push({ office: o, total: g[o], electionId: wid === 'all' ? null : wid });
    }
    return out;
  }

  // Committee profile (bidirectional with the donor footprint). For an IE
  // committee: what it spent in support vs opposition, by candidate, + who funds
  // it (second hop). For a candidate committee: what it raised + its contributors.
  // funders/contributors are donorRow-compatible lines (clickable back to a
  // footprint) — one modal system, two content types.
  function committeeProfile(index, committeeKey, win) {
    var cm = index.committees[committeeKey] || {};
    var sun = sunshineUrl(cm);
    var office = index.office;
    var bce = (index.rollups && index.rollups.by_candidate_election) || {};
    if (cm.type === 'independent_expenditure') {
      // FIREWALL: group this committee's IEs by (target candidate × ELECTION), keeping
      // support/oppose as SEPARATE streams — never one summed "funded X". Each target
      // carries the candidate's per-election label ("2024: District 3" / "2026") so a
      // 2024 member-race spend can never read as current-race (2026) spending. `win`
      // scopes to the active election filter (union = All).
      var byCand = {}, support = 0, oppose = 0;
      var src = index.iesBySpender[committeeKey] || [];
      for (var i = 0; i < src.length; i++) {
        var ie = src[i];
        if (EXCLUDED_CYCLES[ie.cycle]) continue;
        if (win && !inWindow(ie.date, win)) continue;
        var eid = electionOf(office, ie.date);
        var cand = index.candidateById[ie.target_candidate_id] || {};
        var race = index.raceById[cand.race_id || ie.target_race_id] || {};
        var cb = (ie.target_candidate_id && bce[ie.target_candidate_id]) || {};
        var elabel = (eid && cb[eid] && cb[eid].label) || eid || 'undated';
        var tc = (ie.target_candidate_id || ('race:' + ie.target_race_id)) + '|' + (eid || 'undated');
        var m = byCand[tc] || (byCand[tc] = { candidate_id: ie.target_candidate_id || null,
          name: cand.name || ('race ' + ie.target_race_id), raceLabel: race.label || null,
          electionId: eid || null, electionLabel: elabel, support: 0, oppose: 0, total: 0, count: 0,
          needsReview: false, methods: {}, rows: [] });
        var a = ie.amount || 0;
        if (ie.stance === 'oppose') { m.oppose = round2(m.oppose + a); oppose = round2(oppose + a); }
        else { m.support = round2(m.support + a); support = round2(support + a); }
        m.total = round2(m.total + a); m.count++;
        if (ie.needs_review) m.needsReview = true;            // 3b provenance, surfaced per line
        if (ie.match_method) m.methods[ie.match_method] = 1;
        // X-1b: itemized IE row, additive. Attaches to THIS target×election group, so it is
        // single-stance by construction (the target sits on one side of the for/against line).
        // No committee-wide sort — that would interleave for/against (firewall). stance kept on
        // the row for render coloring; never re-aggregated across targets.
        m.rows.push({
          date: ie.date || null, year: rowYear(ie), amount: a, stance: ie.stance || 'support',
          target_candidate_id: ie.target_candidate_id || null, target_ward: ie.target_ward != null ? ie.target_ward : null,
          purpose: ie.purpose || null, match_method: ie.match_method || null, needs_review: !!ie.needs_review
        });
      }
      var targets = [];
      for (var k in byCand) if (byCand.hasOwnProperty(k)) {
        var tt = byCand[k]; tt.matchMethods = Object.keys(tt.methods); delete tt.methods;
        // Rows newest-first WITHIN this target only (single-stance group); null dates last.
        tt.rows.sort(function (a, b) { var da = a.date || '', db = b.date || ''; return da < db ? 1 : da > db ? -1 : 0; });
        targets.push(tt);
      }
      targets.sort(function (a, b) { return b.total - a.total; });
      var ff = spenderFunders(index, committeeKey);
      return {
        committee_id: committeeKey, kind: 'ie', name: cm.committee_name || committeeKey, win: win || null,
        sunshineUrl: sun, isIE: true, identity: ff.funders.slice(0, 3).map(function (x) { return x.name; }),
        support: round2(support), oppose: round2(oppose), total: round2(support + oppose), targets: targets,
        funders: ff.funders, funderTotal: ff.total, funderCount: ff.count
      };
    }
    // candidate (or other) committee — show what it raised + its contributors (window-scoped)
    var candId = cm.candidate_id || null;
    var cand2 = candId ? (index.candidateById[candId] || {}) : {};
    var race2 = cand2.race_id ? (index.raceById[cand2.race_id] || {}) : {};
    var contrib = candId ? withInKind(index, candId, win, candidateContributors(index, candId, null, win)) : { lines: [], total: 0, count: 0 };
    // AUDIT-2 M2 (OR-E1): the committee's other receipts in the same window, stated under "raised".
    var cf2 = candId ? candidateFigures(index, candId, null, win) : null;
    var other = cf2 ? cf2.otherReceipts : { total: 0, count: 0 };
    var small2 = cf2 ? cf2.smallGifts : { total: 0, reports: 0, share: null };   // 74a: counted in raised
    return {
      committee_id: committeeKey, kind: 'candidate', name: cm.committee_name || committeeKey, win: win || null,
      candidateName: cand2.name || null, raceLabel: race2.label || null, sunshineUrl: sun, isIE: false,
      raised: round2(contrib.total + small2.total), smallGifts: small2, otherReceipts: other,
      funders: contrib.lines, funderTotal: contrib.total, funderCount: contrib.count
    };
  }

  // IE drill-down for one candidate + stance: the spender committee(s), each with
  // its second-hop top funders. Spender names are placeholders, so the funders
  // are the identity ("funded primarily by ...").
  function candidateIE(index, candidateId, stance, cycle, win) {
    var ieB = index.ieByCandidate[candidateId] || { support: [], oppose: [] };
    var list = stance === 'oppose' ? ieB.oppose : ieB.support;
    var by = {};
    for (var i = 0; i < list.length; i++) {
      var ie = list[i];
      if (EXCLUDED_CYCLES[ie.cycle]) continue;
      if (cycle != null && ie.cycle !== cycle) continue;
      if (win && !inWindow(ie.date, win)) continue;
      var sk = ie.spender_committee_id;
      var m = by[sk] || (by[sk] = { spender_committee_id: sk, amount: 0, count: 0, needsReview: false, methods: {} });
      m.amount = round2(m.amount + (ie.amount || 0)); m.count++;
      // 3b provenance (admin-review seam): surface needs_review + the match method(s).
      if (ie.needs_review) m.needsReview = true;
      if (ie.match_method) m.methods[ie.match_method] = 1;
    }
    var spenders = [];
    for (var key in by) {
      if (!by.hasOwnProperty(key)) continue;
      var s = by[key], cm = index.committees[key] || {};
      var ff = spenderFunders(index, key);
      s.committeeName = cm.committee_name || key;
      s.industryTags = cm.industry_tags || [];
      s.matchMethods = Object.keys(s.methods);
      s.sunshineUrl = sunshineUrl(cm);
      s.topFunders = ff.funders.slice(0, 3);
      s.funders = ff.funders;
      s.funderTotal = ff.total;
      s.funderCount = ff.count;
      spenders.push(s);
    }
    spenders.sort(function (a, b) { return b.amount - a.amount; });
    var total = 0; for (var t = 0; t < spenders.length; t++) total += spenders[t].amount;
    return { stance: stance, spenders: spenders, total: round2(total) };
  }

  // Per-candidate industry composition (optionally windowed) — same logic as spendAgg
  // for ONE candidate: contributions x donor.industries + IE spender.industry_tags.
  // Uncategorized donors render as 'uncategorized', never silently bucketed. Powers the
  // per-election industries strip in the toggle panels (reuses the spend-tab markup).
  function candidateIndustries(index, candidateId, cycle, win) {
    var ind = {};
    function slot(tag) { return ind[tag] || (ind[tag] = { industry: tag, direct: 0, support: 0, oppose: 0 }); }
    var dr = index.directByCandidate[candidateId] || [];
    for (var d = 0; d < dr.length; d++) {
      var c = dr[d];
      if (EXCLUDED_CYCLES[c.cycle] || excludedType(c)) continue;
      if (cycle != null && c.cycle !== cycle) continue;
      if (win && !inWindow(c.date, win)) continue;
      var donor = index.donors[c.donor_id] || {}, amt = c.amount || 0;
      var inds = (donor.industries && donor.industries.length) ? donor.industries : ['uncategorized'];
      for (var a = 0; a < inds.length; a++) { var s = slot(inds[a]); s.direct = round2(s.direct + amt); }
    }
    var ieB = index.ieByCandidate[candidateId] || { support: [], oppose: [] };
    ['support', 'oppose'].forEach(function (field) {
      ieB[field].forEach(function (ie) {
        if (EXCLUDED_CYCLES[ie.cycle]) return;
        if (cycle != null && ie.cycle !== cycle) return;
        if (win && !inWindow(ie.date, win)) return;
        var sp = index.committees[ie.spender_committee_id] || {}, tags = (sp.industry_tags && sp.industry_tags.length) ? sp.industry_tags : ['uncategorized'], amt2 = ie.amount || 0;
        for (var t = 0; t < tags.length; t++) { var s2 = slot(tags[t]); s2[field] = round2(s2[field] + amt2); }
      });
    });
    var arr = []; for (var k in ind) if (ind.hasOwnProperty(k)) { var x = ind[k]; x.total = round2(x.direct + x.support + x.oppose); arr.push(x); }
    arr.sort(function (a, b) { return b.direct - a.direct; });   // FW-1: per-candidate strip is direct-only
    return arr;
  }

  // Neutral order = alphabetical by SURNAME (ballot convention), never by amount.
  // Strip a trailing generational suffix, then key on the last token.
  function surnameKey(name) {
    var n = String(name || '').replace(/,?\s*(jr|sr|ii|iii|iv)\.?$/i, '').trim();
    var toks = n.split(/\s+/);
    return (toks[toks.length - 1] || n).toLowerCase();
  }
  function byNameNeutral(a, b) {
    var s = surnameKey(a.name).localeCompare(surnameKey(b.name));
    return s !== 0 ? s : String(a.name).localeCompare(String(b.name));
  }
  function byRaceOrder(a, b) {
    var ak = (a.geo_key == null) ? 0 : 1, bk = (b.geo_key == null) ? 0 : 1; // citywide first
    if (ak !== bk) return ak - bk;
    return (a.geo_key || 0) - (b.geo_key || 0);
  }

  // ---- view models ----
  // P1-E B (M3, PS-141): a candidacy whose finance_facet is on_current_record owns no
  // committee; its election's receipts were filed on the committee its person owns for a
  // later election. That owning candidacy is its FUNDING candidacy: the race card reads the
  // committee's receipts through it, windowed to THIS race's election, and reads IE from
  // the candidacy itself. Resolved by id through by_person (PS-92), never by name. A
  // candidacy with its own committee funds itself; anything else has no funding candidacy.
  function fundingCandidacy(index, c) {
    if (!c) return null;
    if (c.committee_id) return c.id;
    if (c.finance_facet !== 'on_current_record') return null;
    var bp = (index.rollups && index.rollups.by_person) || {};
    for (var pid in bp) {
      if (!bp.hasOwnProperty(pid)) continue;
      var ms = bp[pid].members || [], mine = false, owner = null;
      for (var i = 0; i < ms.length; i++) {
        if (ms[i].candidacy_id === c.id) mine = true;
        if (ms[i].owns_committee) owner = ms[i].candidacy_id;
      }
      if (mine) return (owner && index.committeeKeyByCandidate[owner]) ? owner : null;
    }
    return null;
  }
  function hasAnyFinance(index, raceId) {
    var cs = index.candidatesByRace[raceId] || [];
    var council = (index.raceById[raceId] || {}).office === 'alderperson';   // 168-4a is the council's rule
    for (var i = 0; i < cs.length; i++) { var f = fundingCandidacy(index, cs[i]); if (f && (!council || index.committeeKeyByCandidate[f])) return true; }   // 168-4a
    return false;
  }

  // The per-race This/Last/All toggle is RETIRED (SCOPE-UI): it asserted a district-level
  // cross-cycle correspondence the data model denies (disjoint 2024/2026 district
  // namespaces, no crosswalk). Election scoping is now the GLOBAL selector; per-race
  // figures are windowed to the race's own election (PS-79/A1, HALT-F2). The undated-
  // small-dollar aggregate retired with its only consumer (zero undated rows at this
  // vintage — HALT-F2's check); the concern returns only if undated rows ever appear.

  // Prior-election carriage (label / office / qualifier) for a candidate, DERIVED at rollup
  // time and published under rollups.by_person[*].prior (HALT-P1-C — the per-record
  // prior_election field is retired). Keyed onto the person's CURRENT (latest-election)
  // candidacy id, which is exactly where the "Last election" header + office-change detection
  // used to read c.prior_election. Memoized on the index. Shape is drop-in: {label,office,qualifier}.
  function priorByCandidate(index) {
    if (index._priorByCand) return index._priorByCand;
    var m = {}, bp = (index.rollups && index.rollups.by_person) || {};
    for (var pid in bp) {
      if (!bp.hasOwnProperty(pid)) continue;
      var p = bp[pid], membs = (p.members || []).slice();
      if (!membs.length || !p.prior) continue;
      membs.sort(function (a, b) { return (a.election_id || '') < (b.election_id || '') ? -1 : 1; });
      var cur = membs[membs.length - 1];               // latest election = the current candidacy
      if (cur && cur.candidacy_id) m[cur.candidacy_id] = p.prior;
    }
    index._priorByCand = m;
    return m;
  }

  function raceView(index, raceId, cycle) {
    var race = index.raceById[raceId];
    if (!race) return null;
    var all = (index.candidatesByRace[raceId] || []).slice().sort(byNameNeutral);
    // A vacating incumbent (running for another office) is NOT listed here as a
    // candidate; the district surfaces a pointer to the office they're seeking.
    var vacating = [], active = [];
    for (var i = 0; i < all.length; i++) {
      var c = all[i], target = c.vacating_for ? index.raceById[c.vacating_for] : null;
      if (target) {
        vacating.push({ name: c.name, targetRaceId: target.id, targetSlug: raceSlug(target),
                        targetLabel: officeFriendly(target.office) });
      } else { active.push(c); }
    }
    return {
      race: {
        id: race.id, slug: raceSlug(race), code: raceCode(race),
        label: race.label, office: race.office, status: race.status,
        district: race.district || null, ward: race.ward || null, election_id: race.election_id,
        hasFinance: hasAnyFinance(index, race.id), vacating: vacating
      },
      cycle: cycle || null,
      // SCOPE-UI: the race's own election window rides the VM so render can stamp the
      // container (modals opened from cards inherit it — Gate G, extended to base path).
      win: raceWin(race),
      candidates: active.map(function (c) {
        // M3 (PS-141): fid is the candidacy whose committee carries this card's receipts —
        // c itself, or (on_current_record) the person's owning candidacy. borrowed marks the
        // second case: contributions read through fid, IE through c, both in THIS race's window.
        var fid = fundingCandidacy(index, c), borrowed = !!fid && fid !== c.id;
        // 168-4a: a committee on file with no itemized receipt rows has no committee record in
        // the data; its card states the ratified no-itemized line instead of $0 bars, and the
        // line lifts by itself the first time a receipt row arrives.
        var noItemized = race.office === 'alderperson' && !!fid && !index.committeeKeyByCandidate[fid];   // council only (168-4a)
        if (noItemized) fid = null;
        var hasFinance = !!fid;
        // A1+B1 (PS-79 / HALT-F2): the race's own election window scopes every figure
        // below. Resolution (and B1's loud failure) live INSIDE this hasFinance guard:
        // a window-less race with no money still renders its pending/coming-soon state.
        // BAL (168-4a): a committee on file resolves the race's window as before, money or not, so
        // B1's loud failure still covers it; the no-itemized card reads no figure from it.
        var win = (hasFinance || noItemized) ? requireWin(race) : null;
        var fOwn = hasFinance ? candidateFigures(index, c.id, cycle, win) : null;
        var fFund = borrowed ? candidateFigures(index, fid, cycle, win) : fOwn;
        return {
          id: c.id, slug: candidateSlug(c, race), name: c.name,
          incumbent: !!c.incumbent, status: c.status,
          // HALT-P1-B: 2024 CBOE-native result axis + write-in marker + finance_facet enum
          // (+ empty-committee sbe ref) pass through to render; null/absent for 2026 records.
          result: c.result || null, ballotStatus: c.ballot_status || null, writeIn: !!c.write_in,  // DESIGN-1b: ballot_status rides the VM
          // BAL-173b: on the council page a candidate with no committee at all states the ratified
          // no-committee line (171-3a); finance_facet itself stays fenced to 2024 (INV-ELECT-3).
          financeFacet: c.finance_facet || (noItemized ? 'committee_no_itemized'
            : (race.office === 'alderperson' && !c.committee_id && !fid
              ? (c.committee_sbe_ref ? 'committee_elsewhere' : 'no_committee') : null)), committeeSbeRef: c.committee_sbe_ref || null,
          // 166-2c / 168-2a: off the ballot (did not file, or removed after filing). Render
          // moves these cards into the race's "Not on the ballot" section.
          offBallot: c.ballot_status === 'not_filed' || c.ballot_status === 'removed',
          hasFinance: hasFinance, stillPopulating: !hasFinance,
          // SCOPE-UI (F-1 ruled): the prior-run carriage re-homed verbatim from the
          // retired toggle path — label + qualifier TEXT only, never dollars.
          priorElection: priorByCandidate(index)[c.id] || null,
          fundingId: fid,
          committee: hasFinance ? committeeMeta(index, fid) : null,
          // M3: on a borrowed card, this race's year and the owning candidacy's, so render can
          // say where the receipts were filed; null on a card whose committee is its own.
          filedNote: borrowed ? {
            year: (/^(\d{4})-/.exec(race.election_id || '') || [])[1] || '',
            under: (/^(\d{4})-/.exec((index.candidateById[fid] || {}).election_id || '') || [])[1] || ''
          } : null,
          // The three figures stay SEPARATE: contributions from the funding candidacy's
          // committee, IE from this candidacy's own rows — never summed (FW-1).
          figures: hasFinance ? {
            contributions: fFund.contributions,
            otherReceipts: fFund.otherReceipts,   // M2: with the money it sits beside, from the funding candidacy
            smallGifts: fFund.smallGifts, raised: fFund.raised,   // 74a/76b: from the funding candidacy, like the contributions
            independentSupport: fOwn.independentSupport, independentSupportCount: fOwn.independentSupportCount,
            independentOpposition: fOwn.independentOpposition, independentOppositionCount: fOwn.independentOppositionCount
          } : null,
          contributors: hasFinance ? withInKind(index, fid, win, candidateContributors(index, fid, cycle, win)) : null,
          ieSupportDetail: hasFinance ? candidateIE(index, c.id, 'support', cycle, win) : null,
          ieOpposeDetail: hasFinance ? candidateIE(index, c.id, 'oppose', cycle, win) : null,
          // FIX-1 (E1): stated once, on the committee's OWN card; a borrowed card leaves it
          // there rather than restating the same pre-window receipts under a second race.
          preWindow: (hasFinance && !borrowed) ? preWindowReceipts(index, c.id, race) : null
        };
      })
    };
  }

  // Grouped race list for the office nav + picker (browse layer).
  // Dormant-election gate (HALT-P1-A): the set of election_ids that actually carry
  // candidacies. A cycle-scoped election with none (the 2024 backfill, before P1-B) must
  // NOT surface as empty race shells in ANY office-scoped race ENUMERATION (nav, browse,
  // spend grouping). Candidate-driven listers are auto-safe (a candidacy-less race yields
  // no rows); only functions that walk the race list need this. Gated at the ELECTION level
  // so a genuinely forming race in a LIVE election (e.g. a 2027-municipal ward with no
  // filers yet) still shows. Post-P1-B both school-board elections carry candidacies, so the
  // set currently excludes nothing — it admits 2024 (the ratified nav-visible behavior) and
  // guards only the empty-election-shell case. The global selector scopes the race list
  // BEFORE this gate sees it. Memoized per index.
  function liveElectionSet(index) {
    if (index._memo && index._memo.liveElections) return index._memo.liveElections;
    var s = {};
    (index.candidates || []).forEach(function (c) {
      // SCOPE-UI: one-hop read of the stamped election_id (HALT-F5-SEED; always present).
      if (c.election_id) s[c.election_id] = 1;
    });
    if (index._memo) index._memo.liveElections = s;
    return s;
  }
  function raceIsLive(index, r) { return !r.election_id || !!liveElectionSet(index)[r.election_id]; }

  function officeRaces(index, office, sel) {
    var groups = OFFICE_GROUPS[office] || [];
    // SCOPE-UI: election-first navigation — the race list is scoped to the selected
    // election via the year-prefix join HALT-F2 established (raceWin's keyspace bridge).
    // sel defaults to the newest election with a window table; offices with no window
    // table (municipal, F4) get no selector and an unscoped (status quo) list.
    var eff = sel || spendElectionIds(office)[0] || null;
    function inSel(r) {
      if (!eff) return true;
      var m = /^(\d{4})-/.exec(r.election_id || '');
      return !!m && m[1] === eff;
    }
    return {
      office: office, election: eff,
      groups: groups.map(function (g) {
        var rs = index.races.filter(function (r) {
          return g.offices.indexOf(r.office) >= 0 && raceIsLive(index, r) && inSel(r);
        }).sort(byRaceOrder);
        return {
          label: g.label,
          races: rs.map(function (r) {
            return {
              id: r.id, slug: raceSlug(r), code: raceCode(r), label: r.label,
              status: r.status, hasFinance: hasAnyFinance(index, r.id),
              office: r.office,   // BAL-169-2a: lets the picker tell the council's wards
              candidateCount: (index.candidatesByRace[r.id] || []).length
            };
          })
        };
      })
    };
  }

  function raceBrowse(index, office, cycle) {
    var offices = OFFICE_RACE_OFFICES[office] || [];
    var races = index.races.filter(function (r) { return offices.indexOf(r.office) >= 0 && raceIsLive(index, r); }).sort(byRaceOrder);
    return {
      office: office, cycle: cycle || null,
      races: races.map(function (r) {
        return {
          id: r.id, label: r.label, status: r.status, district: r.district || null, ward: r.ward || null,
          candidates: (index.candidatesByRace[r.id] || []).slice().sort(byNameNeutral).map(function (c) {
            return {
              id: c.id, name: c.name, incumbent: !!c.incumbent, hasFinance: !!fundingCandidacy(index, c),
              // A1 (PS-79): same election-window rule as raceView — no per-candidate
              // figure leaves this file unwindowed, even on the exported browse path.
              // M3 (PS-141): the same funding candidacy raceView reads.
              contributions: fundingCandidacy(index, c) ? candidateFigures(index, fundingCandidacy(index, c), cycle, requireWin(r)).contributions.total : null
            };
          })
        };
      })
    };
  }

  // Selectable cycles (non-excluded), newest-ish first; for the B5 year filter.
  function availableCycles(index) {
    return Object.keys(index.cyclesSeen).sort().reverse();
  }

  // ---- Person surface (P1D-PERSON; PS-89 frame) ----
  // Resolve a person ref to its frame: a by_person key (a linked person), or a school-board
  // candidate id (a single's one-member frame). A candidacy id that belongs to a LINKED
  // person resolves to that person — D4's durable-link clause, so a link shared to a single
  // survives the single becoming a linked person. Vacating shells and non-school-board ids
  // resolve to null (the string-7 state). Resolution is by id, never by name (PS-92).
  function resolvePersonRef(index, ref) {
    if (!ref) return null;
    var bp = (index.rollups && index.rollups.by_person) || {};
    if (bp.hasOwnProperty(ref)) {
      var p = bp[ref];
      return { pid: ref, displayName: p.display_name, members: (p.members || []).slice() };
    }
    var c = index.candidateById[ref];
    if (!c || c.vacating_for) return null;
    var race = index.raceById[c.race_id] || {};
    if (!officeType(race.office)) return null;
    for (var pid in bp) {                       // durable link: member id -> its person
      if (!bp.hasOwnProperty(pid)) continue;
      var ms = bp[pid].members || [];
      for (var i = 0; i < ms.length; i++) {
        if (ms[i].candidacy_id === ref) return resolvePersonRef(index, pid);
      }
    }
    return { pid: c.id, displayName: c.name,
      members: [{ candidacy_id: c.id, election_id: c.election_id, owns_committee: !!c.committee_id }] };
  }

  // Person view-model. The person is the framed entity (PS-89): every member candidacy
  // renders, money or not; the money in each member section is contents, window-scoped to
  // that member's OWN election (PS-79/A1) — computed from the owning candidacy's rows,
  // independent of by_person's money values (PS-82: the gate's D14 equality check must not
  // read its subject). The career total is Σ member own-window figures (D14).
  // IE (PS-90, shipped by P1-E B under PS-141): the deferral-scoped exclusion is superseded
  // consciously. IE rides its OWN array (ieByElection), never a member section: no IE value
  // enters `sections`, `careerTotal` or any shared figure. Each row is one member election,
  // read from that member candidacy's own IE rows (P1-E A routed them there) in that
  // election's window; support and opposition stay separate and are never summed across
  // elections. The permanent invariant remains INV-PERSON-2 at the artifact layer.
  function personView(index, ref) {
    var r = resolvePersonRef(index, ref);
    if (!r) return null;
    var membs = r.members.slice().sort(function (a, b) {   // most recent first (D6)
      return (a.election_id || '') < (b.election_id || '') ? 1 : -1;
    });
    var ownerId = null;
    for (var i = 0; i < membs.length; i++) if (membs[i].owns_committee) ownerId = membs[i].candidacy_id;
    var sections = [], career = 0, memberWins = [];
    for (var m = 0; m < membs.length; m++) {
      var mc = index.candidateById[membs[m].candidacy_id] || {};
      var race = index.raceById[mc.race_id] || {};
      // B1: fail loud only where finance exists to filter; a money-less frame renders zeros.
      var win = ownerId ? requireWin(race) : raceWin(race);
      memberWins.push(win);
      var f = ownerId ? candidateFigures(index, ownerId, null, win) : null;
      var contrib = f ? f.contributions : { total: 0, selfFunded: 0, ownCommittee: 0, thirdParty: 0, count: 0 };
      career = round2(career + contrib.total);
      var yr = (/^(\d{4})-/.exec(membs[m].election_id || '') || [])[1] || '';
      sections.push({
        candidacyId: membs[m].candidacy_id, electionId: membs[m].election_id, year: yr,
        // D-21(iii) (PS-111): the section's own office TYPE, so render picks the election
        // noun from the race this section is about rather than from the person's frame — a
        // person may in principle span types (a board member later seeking a ward).
        officeType: officeType(race.office),
        raceLabel: race.district || raceCode(race),
        contributions: contrib,                          // direct only — never an IE stream
        otherReceipts: f ? f.otherReceipts : { total: 0, count: 0 },   // M2
        qualifier: mc.election_note || ''                // string 5: verbatim from the data
      });
    }
    // String 11's condition — a BOOLEAN by construction (G3 authorization §5(b)): short-
    // circuit on the first owning-committee row outside every member window; no unwindowed
    // figure is ever materialised in render scope.
    var hasOutOfWindow = false;
    if (ownerId) {
      var rows = index.directByCandidate[ownerId] || [];
      for (var k = 0; k < rows.length && !hasOutOfWindow; k++) {
        var row = rows[k];
        if (EXCLUDED_CYCLES[row.cycle] || excludedType(row)) continue;
        var inAny = false;
        for (var w = 0; w < memberWins.length; w++) {
          if (memberWins[w] && inWindow(row.date, memberWins[w])) { inAny = true; break; }
        }
        if (!inAny) hasOutOfWindow = true;
      }
    }
    var ieByElection = [];
    for (var q = 0; q < membs.length; q++) {
      var qc = index.candidateById[membs[q].candidacy_id] || {}, qr = index.raceById[qc.race_id] || {};
      // B1 (PS-79) as the member sections apply it: a candidacy that carries IE fails loud
      // without a window, never renders an unwindowed IE total; one with none renders zeros.
      var qie = index.ieByCandidate[membs[q].candidacy_id] || { support: [], oppose: [] };
      var qw = (qie.support.length || qie.oppose.length) ? requireWin(qr) : raceWin(qr);
      ieByElection.push({
        candidacyId: membs[q].candidacy_id, electionId: membs[q].election_id,
        year: (/^(\d{4})-/.exec(membs[q].election_id || '') || [])[1] || '',
        officeType: officeType(qr.office), raceLabel: qr.district || raceCode(qr),
        win: qw,
        support: candidateIE(index, membs[q].candidacy_id, 'support', null, qw),
        oppose: candidateIE(index, membs[q].candidacy_id, 'oppose', null, qw)
      });
    }
    return { pid: r.pid, displayName: r.displayName, sections: sections,
      careerTotal: career, hasOutOfWindow: hasOutOfWindow,
      committee: ownerId ? committeeMeta(index, ownerId) : null,
      ieByElection: ieByElection };
  }

  // ---- Election Spend subtabs (office-scoped) ----

  // AUDIT-2 M1 (Ishan, 2026-10-05), amending DESIGN-1c (i): an IE committee's funders count toward an
  // office view only if the committee spent on that office INSIDE the selected election's window.
  // DESIGN-1c (i) also admitted the election before it (a lower bound one tabled window, or four years,
  // earlier). Under that test a committee that last spent on a page's races in an earlier election still
  // brought every in-window gift made to it onto that page's donor list: the numbers audit measured
  // $9,193,017.72 of such gifts on /city-council against $0.00 spent on its races in the window, and
  // $9,843,742.84 against $457,738.88 on /school-board-elections for 2026. The earlier bound and the
  // function that computed it (priorCycleStart) are removed.
  // With no window (the windowless openers: the person surface, and a pop-up opened from a row that
  // carries none) the test stays "spent on this office at any date".
  //
  // Two readers call this and must keep calling the SAME test: browseDonors, through recipInScope, and
  // donorFootprint. A donor's row and the pop-up that row opens therefore count the same committees
  // (M1, ruling 5). ELECTION_WINDOWS itself is untouched: the selector reads it (D-20 / PS-110).
  function ieActiveForOffice(index, committeeKey, win) {
    var rows = index.iesBySpender[committeeKey] || [];   // office-scoped at build (item 4)
    if (!win) return rows.length > 0;
    for (var i = 0; i < rows.length; i++) if (inWindow(rows[i].date, win)) return true;
    return false;
  }
  // DESIGN-1c: the candidate card's donor lines are aggregates and carried no in-kind marker (the per-gift
  // chip lives in the footprint modal). inKindShare = in-kind dollars / total dollars per rolled-up donor,
  // computed from the same window-scoped rows candidateContributors aggregates; the render shows 'in-kind'
  // at a share of 1 and 'partly in-kind' above 0. Wraps the result rather than editing the cited function.
  function withInKind(index, candidateId, win, cd) {
    if (!cd || !cd.lines) return cd;
    var rows = index.directByCandidate[candidateId] || [], ik = {}, tot = {};
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i]; if (EXCLUDED_CYCLES[c.cycle] || excludedType(c) || (win && !inWindow(c.date, win))) continue;
      var d = index.donors[c.donor_id] || {}, pid = d.parent_id || c.donor_id, a = c.amount || 0;
      tot[pid] = (tot[pid] || 0) + a; if (c.is_in_kind) ik[pid] = (ik[pid] || 0) + a;
    }
    for (var j = 0; j < cd.lines.length; j++) { var l = cd.lines[j]; l.inKindShare = tot[l.parent_id] > 0 ? (ik[l.parent_id] || 0) / tot[l.parent_id] : 0; }
    return cd;
  }

  // Is a recipient committee in the current office scope? Candidate committees of
  // an in-office race, and IE committees that spent in-office, are in scope.
  function recipInScope(index, committeeKey, win) {
    var cm = index.committees[committeeKey] || {};
    if (!index.office) return true;
    var offs = OFFICE_RACE_OFFICES[index.office] || [];
    if (cm.candidate_id) {
      var race = index.raceById[(index.candidateById[cm.candidate_id] || {}).race_id] || {};
      return offs.indexOf(race.office) >= 0;
    }
    if (cm.type === 'independent_expenditure') return !!index.inScopeIE[committeeKey] && ieActiveForOffice(index, committeeKey, win);
    return false;
  }

  // 1) Browse donors — real donors (by parent_id) ranked by office-scoped giving,
  // merged with IE committees as "political spender" rows (ranked by their spend).
  // Browse-Donors filters (E-1): donor-type / industry / flag / name-search, applied to the
  // ROLLED-UP PARENT (the E-2 rollup unit). All conditions AND together and compose with the
  // active date window (applied separately in browseDonors). Firewall: an 'uncategorized'
  // industry selection matches a parent with no real industry, so unclassified stays
  // filterable, never silently dropped.
  function donorMatches(donor, name, f) {
    if (!f) return true;
    if (f.type && f.type !== 'All' && (donor.type || 'Other') !== f.type) return false;
    if (f.industry && f.industry !== 'All') {
      var inds = donor.industries || [];
      var real = inds.filter(function (x) { return x && x !== 'unclassified' && x !== 'uncategorized'; });
      if (f.industry === 'uncategorized') { if (real.length) return false; }
      else if (inds.indexOf(f.industry) < 0) return false;
    }
    if (f.flag && f.flag !== 'All') {
      var ft = (donor.flags || []).map(function (x) { return (x && x.type) || x; });
      if (ft.indexOf(f.flag) < 0) return false;
    }
    if (f.search && !nameHit(name, f.search)) return false;   // PS-155: `name` is every name the donor is found by
    return true;
  }

  // Stable filter option lists (window/filter-independent): every type/industry/flag present
  // on a parent with giving, so dropdowns never offer empty buckets. Labels prefer the curated
  // industry_tags / flag_types (fall back to the raw tag, prettified by the render layer).
  // 'uncategorized' is always offered for industry when any parent lacks a real industry.
  function browseDonorFacets(index) {
    var types = {}, inds = {}, flags = {}, anyUncat = false;
    for (var pid in index.parentRollup) {
      if (!index.parentRollup.hasOwnProperty(pid)) continue;
      var d = index.donors[pid] || {};
      if (d.type) types[d.type] = 1;
      var di = (d.industries || []).filter(function (x) { return x && x !== 'unclassified' && x !== 'uncategorized'; });
      if (di.length) { for (var i = 0; i < di.length; i++) inds[di[i]] = 1; } else anyUncat = true;
      var fl = d.flags || [];
      for (var j = 0; j < fl.length; j++) { var t = (fl[j] && fl[j].type) || fl[j]; if (t) flags[t] = 1; }
    }
    // Industry facets also include in-scope IE-committee tags: an IE-only industry (e.g.
    // charter-schools) is carried by no donor, so without this the E-6 chart could drill into
    // it but the industry dropdown couldn't reflect the selection. (E-6 facet completeness.)
    for (var iek in index.iesBySpender) {
      if (!index.iesBySpender.hasOwnProperty(iek)) continue;
      var its = (index.committees[iek] || {}).industry_tags || [];
      for (var t2 = 0; t2 < its.length; t2++) if (its[t2]) inds[its[t2]] = 1;
    }
    var indL = function (k) { return (index.industryTags[k] && index.industryTags[k].label) || null; };
    var flagL = function (k) { return (index.flagTypes[k] && index.flagTypes[k].label) || null; };
    var indOpts = Object.keys(inds).sort().map(function (k) { return { id: k, label: indL(k) }; });
    if (anyUncat) indOpts.push({ id: 'uncategorized', label: 'Uncategorized' });
    return {
      types: Object.keys(types).sort(),
      industries: indOpts,
      flags: Object.keys(flags).sort().map(function (k) { return { id: k, label: flagL(k) }; })
    };
  }

  function browseDonors(index, cycle, win, filters) {
    var f = filters || {};
    var keep = function (cyc) { return !EXCLUDED_CYCLES[cyc] && (cycle == null || cyc === cycle); };
    var rows = [];
    for (var pid in index.parentRollup) {
      if (!index.parentRollup.hasOwnProperty(pid)) continue;
      var d = index.donors[pid] || {};
      if (!donorMatches(d, donorSearchNames(index, pid, d), f)) continue;     // E-1 donor filters (parent unit); PS-155: any name of the group
      var pr = index.parentRollup[pid], total = 0, viaIE = 0, selfAmt = 0, cmset = {}, entset = {}, ncontrib = 0;
      var ownGiver = !!(index.ownGivers && index.ownGivers[pid]);   // F-1: gifts to another office, from the office file
      for (var i = 0; i < pr.rows.length; i++) {
        var c = pr.rows[i];
        // M5: the chip names what the donor IS, so it is read before any scope filter — a
        // listed giver is one whichever of its gifts the active window shows.
        if (c.is_own_committee) ownGiver = true;
        if (excludedType(c)) continue;
        if (!keep(c.cycle)) continue;
        if (win && !inWindow(c.date, win)) continue;
        if (!recipInScope(index, c.committee_id, win)) continue;
        total += c.amount || 0; ncontrib++; if ((index.committees[c.committee_id] || {}).type === 'independent_expenditure') viaIE += c.amount || 0;   // M1: the row's split
        if (c.is_self) selfAmt += c.amount || 0;          // FIX-1 (E4): the row's own-money share
        if (c.committee_id) cmset[c.committee_id] = 1;
        if (c.donor_id) entset[c.donor_id] = 1;
      }
      if (total > 0) {
        rows.push({ kind: 'donor', parent_id: pid, name: donorName(index, pid, d),
          industries: d.industries || [], flags: d.flags || [], total: round2(total), direct: round2(total - viaIE), independent: round2(viaIE),
          entities: Object.keys(entset).length, committees: Object.keys(cmset).length, contributions: ncontrib,
          selfShare: selfAmt / total, ownCommitteeGiver: ownGiver });
      }
    }
    var q = (f.search || '').toLowerCase();
    for (var key in index.iesBySpender) {           // already office-scoped
      if (!index.iesBySpender.hasOwnProperty(key)) continue;
      if (f.type && f.type !== 'All' && f.type !== 'PAC') continue;     // IE PACs are PAC-like only
      if (f.flag && f.flag !== 'All') continue;                        // IE committees carry no donor flags
      var cm = index.committees[key] || {}, itags = cm.industry_tags || [];
      if (f.industry && f.industry !== 'All') {
        if (f.industry === 'uncategorized') { if (itags.length) continue; }
        else if (itags.indexOf(f.industry) < 0) continue;
      }
      var inm = cm.committee_name || key;
      if (q && String(inm).toLowerCase().indexOf(q) < 0) continue;
      var spend = 0, rws = index.iesBySpender[key];
      for (var j = 0; j < rws.length; j++) { if (!keep(rws[j].cycle)) continue; if (win && !inWindow(rws[j].date, win)) continue; spend += rws[j].amount || 0; }
      if (spend <= 0) continue;
      rows.push({ kind: 'ie', committee_id: key, name: inm,
        identity: spenderFunders(index, key).funders.slice(0, 3).map(function (fn) { return fn.name; }), total: round2(spend) });
    }
    rows.sort(function (a, b) { return b.total - a.total; });
    return rows;
  }

  // 2) Spend by candidate — keyed on the CANDIDATE (target_candidate_id), NOT the
  // committee join, so a name-matched candidate with no committee still shows their
  // IE total. Three figures kept separate. Neutral (alphabetical) order.
  // HALT-GUARD (PS-76/PS-86): the aggregate scope guard (AGG_EXCLUDED_ELECTIONS /
  // inAggScope) is REMOVED — the global selector's window is the sole scoping mechanism
  // on money surfaces (C5.5). Every admitted row is window-scoped; the grouped view's
  // section list follows the ruled frame+contents shape (see spendByCandidateGrouped).

  function spendByCandidate(index, office, cycle, win) {
    var offs = OFFICE_RACE_OFFICES[office] || [], out = [];
    for (var i = 0; i < index.candidates.length; i++) {
      var c = index.candidates[i], race = index.raceById[c.race_id] || {};
      if (offs.indexOf(race.office) < 0) continue;
      if (c.vacating_for) continue;                  // vacating incumbents listed in their new race
      var f = candidateFigures(index, c.id, cycle, win);  // works for committee-less candidates (direct 0)
      if (!(f.contributions.total > 0 || f.independentSupport > 0 || f.independentOpposition > 0)) continue;
      out.push({ id: c.id, slug: candidateSlug(c, race), name: c.name,
        race: race.label, raceSlug: raceSlug(race), hasCommittee: !!c.committee_id, figures: f });
    }
    out.sort(byNameNeutral);
    return out;
  }

  // E-7 grouped spend-by-candidate: the FULL roster (candidatesByRace), grouped by race,
  // scoped to the office. Section order: in-frame sections precede out-of-frame ones (the
  // frame is what the reader selected, so it leads — PS-86 fold-in ruling); within each
  // group, President first, then districts ascending by the NN in sb-dNN (NOT a string
  // sort). Within a race, candidates rank by contributions.total
  // (direct raised — a SINGLE legitimate stream; support/oppose stay separate, never fused).
  // No money drop-guard: empty races and $0 / committee-less candidates are included so the
  // render can label them honestly. Optional raceFilter ('all' | race_id) AND-composes with win.
  // D-24 (PS-114): citywide municipal races sort ahead of districted ones, which is what
  // byRaceOrder already does for the nav (geo_key null first, then ascending) — the grouped
  // view is brought into AGREEMENT with the measured nav order rather than given a new
  // convention of its own (PS-86). Before this, `mayor`, `city-clerk` and `city-treasurer`
  // carried no digit in their ids and all fell to the 9999 tie-bucket, sorting last and
  // arbitrarily among themselves. The trio's internal order — mayor, city clerk, city
  // treasurer — is ballot prominence, and is the one new fact D-24 ratifies; it also happens
  // to match the order generate_races emits, which is what the nav's stable sort produces.
  //
  // The negative range is disjoint from school_board_president's -1 so the two can never tie
  // even though office scoping means they are never sorted together today.
  var CITYWIDE_ORDER = { mayor: -4, 'city-clerk': -3, 'city-treasurer': -2 };
  function raceOrderKey(r) {
    if (r.office === 'school_board_president' || r.id === 'sb-president') return -1;
    if (CITYWIDE_ORDER.hasOwnProperty(r.id)) return CITYWIDE_ORDER[r.id];
    var m = /(\d+)/.exec(r.id || '');
    return m ? parseInt(m[1], 10) : 9999;
  }
  // X-2: expandedId (threaded from view state) names the ONE candidate whose row is
  // expanded to its inline funder card. Only that candidate gets the heavy detail
  // (candidateContributors + candidateIE x2 + committeeMeta) — the exact functions raceView
  // calls; everyone else stays figures-only. groupScale (per-group Math.max, raceView's
  // formula) is attached so the inline card's bars fill against the candidate's own race.
  function spendByCandidateGrouped(index, office, cycle, win, sel, raceFilter, expandedId) {
    var offs = OFFICE_RACE_OFFICES[office] || [];
    // HALT-GUARD (PS-86, shape 3'): FRAME + CONTENTS. The frame is the selected election —
    // every one of its races gets a section, money or not (in-frame absence is information:
    // a visible zero is a finding on a transparency tool). A race of any OTHER election
    // earns its section iff it carries in-window money (out-of-frame presence must be
    // earned; empty out-of-frame sections are impossible).
    function inFrame(r) {
      if (!sel) return true;
      var m = /^(\d{4})-/.exec(r.election_id || '');
      return !!m && m[1] === sel;
    }
    var scoped = (index.races || []).filter(function (r) { return offs.indexOf(r.office) >= 0 && raceIsLive(index, r); });
    scoped.sort(function (a, b) {
      var fa = inFrame(a) ? 0 : 1, fb = inFrame(b) ? 0 : 1;
      if (fa !== fb) return fa - fb;   // frame precedes contents; no new within-group convention
      return raceOrderKey(a) - raceOrderKey(b);
    });
    var groups = scoped
      .filter(function (r) { return !raceFilter || raceFilter === 'all' || r.id === raceFilter; })
      .map(function (r) {
        var cands = (index.candidatesByRace[r.id] || [])
          .filter(function (c) { return !c.vacating_for; })
          // BAL-169-3b: candidates off the ballot (did not file, or removed) leave this ranking.
          .filter(function (c) { return office !== 'city_council' || (c.ballot_status !== 'not_filed' && c.ballot_status !== 'removed'); })
          .map(function (c) {
            var entry = { id: c.id, name: c.name, incumbent: !!c.incumbent, hasCommittee: !!c.committee_id,
              // BAL-170-2a: a committee on file with no itemized receipt rows has no committee
              // record; its expanded row shows the ratified no-itemized card, not $0 bars.
              noItemized: office === 'city_council' && !!c.committee_id && !index.committeeKeyByCandidate[c.id],   // council only (168-4a)
              figures: candidateFigures(index, c.id, cycle, win) };
            // Lazy enrichment: ONLY the expanded candidate gets the five fields card reads.
            if (expandedId && c.id === expandedId && c.committee_id && entry.noItemized) entry.slug = candidateSlug(c, r);
            if (expandedId && c.id === expandedId && c.committee_id && !entry.noItemized) {
              entry.slug = candidateSlug(c, r);
              entry.committee = committeeMeta(index, c.id);
              entry.contributors = withInKind(index, c.id, win, candidateContributors(index, c.id, cycle, win));
              entry.ieSupportDetail = candidateIE(index, c.id, 'support', cycle, win);
              entry.ieOpposeDetail = candidateIE(index, c.id, 'oppose', cycle, win);
            }
            return entry;
          });
        cands.sort(function (a, b) { return b.figures.raised - a.figures.raised; });   // 74a: raised counts small gifts
        // Per-group scale = race-wide max across these candidates' figures (raceView's formula,
        // render.js:833-837). Drives the inline card's bar fill so a 2026 row is comparable
        // within its own race, not against a global maximum.
        var groupScale = 1;
        for (var s = 0; s < cands.length; s++) {
          var gf = cands[s].figures; if (!gf) continue;
          groupScale = Math.max(groupScale, gf.raised, gf.independentSupport, gf.independentOpposition);
        }
        var hasMoney = cands.some(function (c) {
          var f = c.figures;
          return f && (f.raised > 0 || f.independentSupport > 0 || f.independentOpposition > 0);
        });
        return { race: { id: r.id, label: r.label, office: r.office, election_id: r.election_id },
                 inFrame: inFrame(r), hasMoney: hasMoney, candidates: cands, scale: groupScale };
      })
      .filter(function (g) { return g.inFrame || g.hasMoney; });   // shape 3'
    return { groups: groups, raceOptions: groups.map(function (g) { return { id: g.race.id, label: g.race.label }; }) };
  }

  // Shared cycle-aware aggregation for the industry/flag cross-tabs (re-derived
  // from the office-scoped per-candidate index by cycle; null cycle = all-time).
  function spendAgg(index, office, cycle, win) {
    var offs = OFFICE_RACE_OFFICES[office] || [];
    var keep = function (cyc) { return !EXCLUDED_CYCLES[cyc] && (cycle == null || cyc === cycle); };
    var byCand = {}, flags = {}, streams = { direct: 0, support: 0, oppose: 0 };   // AUDIT-2 (IND-MULTI-1 amendment)
    function ind(map, key, tag) {
      var m = map[key] || (map[key] = {});
      return m[tag] || (m[tag] = { direct: 0, support: 0, oppose: 0 });
    }
    for (var i = 0; i < index.candidates.length; i++) {
      var cand = index.candidates[i], race = index.raceById[cand.race_id] || {};
      if (offs.indexOf(race.office) < 0 || cand.vacating_for) continue;
      // BAL-177a: on the council page, Election spend covers the candidates on the ballot only —
      // Industry totals, its streams line and the flags, as Candidates (169-3b) and Industries by
      // candidate (170-1a) do. An off-ballot candidate's money stays on their own card.
      if (office === 'city_council' && (cand.ballot_status === 'not_filed' || cand.ballot_status === 'removed')) continue;
      var cid = cand.id;
      var dr = index.directByCandidate[cid] || [];
      for (var d = 0; d < dr.length; d++) {
        var c = dr[d]; if (excludedType(c) || !keep(c.cycle)) continue;
        if (win && !inWindow(c.date, win)) continue;
        var donor = index.donors[c.donor_id] || {}, amt = c.amount || 0; streams.direct += amt;   // once, whatever industries follow
        var inds = (donor.industries && donor.industries.length) ? donor.industries : ['uncategorized'];
        for (var a = 0; a < inds.length; a++) ind(byCand, cid, inds[a]).direct = round2(ind(byCand, cid, inds[a]).direct + amt);
        var fl = donor.flags || [];
        for (var g = 0; g < fl.length; g++) {
          var ft = (fl[g] && fl[g].type) || fl[g]; if (!ft) continue;
          var fa = flags[ft] || (flags[ft] = { amount: 0, count: 0 }); fa.amount = round2(fa.amount + amt); fa.count++;
        }
      }
      var ieB = index.ieByCandidate[cid] || { support: [], oppose: [] };
      ['support', 'oppose'].forEach(function (field) {
        ieB[field].forEach(function (ie) {
          if (!keep(ie.cycle)) return;
          if (win && !inWindow(ie.date, win)) return;
          var sp = index.committees[ie.spender_committee_id] || {}, tags = (sp.industry_tags && sp.industry_tags.length) ? sp.industry_tags : ['uncategorized'], amt2 = ie.amount || 0; streams[field] += amt2;
          for (var t = 0; t < tags.length; t++) ind(byCand, cid, tags[t])[field] = round2(ind(byCand, cid, tags[t])[field] + amt2);
        });
      });
    }
    return { byCand: byCand, flags: flags, streams: streams };
  }

  // 3) Industry totals — office-scoped, cycle-aware (sum the cross-tab).
  function industryTotals(index, office, cycle, win) {
    var byCand = spendAgg(index, office, cycle, win).byCand, tot = {};
    for (var cid in byCand) {
      var inds = byCand[cid];
      for (var tag in inds) {
        var a = tot[tag] || (tot[tag] = { industry: tag, direct: 0, support: 0, oppose: 0 });
        a.direct = round2(a.direct + inds[tag].direct); a.support = round2(a.support + inds[tag].support);
        a.oppose = round2(a.oppose + inds[tag].oppose);
      }
    }
    var list = []; for (var t in tot) { var x = tot[t]; x.total = round2(x.direct + x.support + x.oppose); list.push(x); }
    list.sort(function (a, b) { return b.total - a.total; });
    return list;
  }

  // 4) Industries by candidate — per in-office candidate, their industry breakdown.
  function industriesByCandidate(index, office, cycle, win) {
    var byCand = spendAgg(index, office, cycle, win).byCand, cands = spendByCandidate(index, office, cycle, win), out = [];
    for (var i = 0; i < cands.length; i++) {
      // BAL-170-1a: on the council page, candidates off the ballot leave Industries by candidate too.
      var cr = index.candidateById[cands[i].id] || {};
      if (office === 'city_council' && (cr.ballot_status === 'not_filed' || cr.ballot_status === 'removed')) continue;
      var inds = byCand[cands[i].id]; if (!inds) continue;
      var arr = [];
      for (var tag in inds) { if (inds[tag].direct <= 0) continue;   // FW-1: per-candidate view is direct-only
        arr.push({ industry: tag, direct: inds[tag].direct, support: inds[tag].support,
        oppose: inds[tag].oppose, total: round2(inds[tag].direct + inds[tag].support + inds[tag].oppose) }); }
      arr.sort(function (a, b) { return b.direct - a.direct; });
      if (arr.length) out.push({ name: cands[i].name, slug: cands[i].slug, race: cands[i].race, industries: arr });
    }
    return out;  // neutral order (spendByCandidate is alphabetical)
  }

  // 5) Flag totals — office-scoped, cycle-aware aggregation.
  function flagTotals(index, office, cycle, win) {
    var flags = spendAgg(index, office, cycle, win).flags, list = [];
    for (var ft in flags) list.push({ flag: ft, amount: flags[ft].amount, count: flags[ft].count });
    list.sort(function (a, b) { return b.amount - a.amount; });
    return list;
  }

  // Dispatcher: one call from the thin app for the active subtab. Cycle-aware AND
  // election-window-aware: `election` is a concrete election id from the GLOBAL selector
  // (default = newest). The former 'all' union scope is retired (SCOPE-UI G1/A1) — no
  // cross-election window is resolvable from the UI. The resolved window drives every
  // figure + the drill-downs (the spend container carries it so spender modals stay scoped).
  function spendSubtab(index, office, tab, cycle, election, filters, raceFilter, expandedId) {
    var sel = election || spendElectionIds(office)[0] || null, win = spendWin(office, sel);
    if (tab === 'candidates') {
      var rf = raceFilter || 'all', g = spendByCandidateGrouped(index, office, cycle, win, sel, rf, expandedId);
      return { tab: tab, election: sel, win: win, groups: g.groups, raceOptions: g.raceOptions, raceFilter: rf };
    }
    if (tab === 'industries') return { tab: tab, election: sel, win: win, industries: industryTotals(index, office, cycle, win), streams: streamTotals(index, office, cycle, win) };
    if (tab === 'industry-candidate') return { tab: tab, election: sel, win: win, rows: industriesByCandidate(index, office, cycle, win) };
    if (tab === 'flags') return { tab: tab, election: sel, win: win, flags: flagTotals(index, office, cycle, win) };
    var df = filters || { search: '', type: 'All', industry: 'All', flag: 'All' };
    var browse = browseDonors(index, cycle, win, df), ieCount = 0;
    for (var bi = 0; bi < browse.length; bi++) if (browse[bi].kind === 'ie') ieCount++;
    return { tab: 'donors', election: sel, win: win, rows: browse,
             donorFilters: df, facets: browseDonorFacets(index), ieCount: ieCount,
             industryTags: index.industryTags };   // default
  }

  // Placed after spendSubtab so that no line the mechanism reference cites into this file moves
  // (function declarations hoist; render.js does the same after renderPage).

  // AUDIT-2 (PS-155): ONE resolver for the name a donor is printed under. Where IPG has grouped
  // the donor's records (the Sheet's Donor Clusters tab), that is the group's name as the tab has
  // it, unrewritten; a donor in no group prints the name the data holds, as before. `pid` is the
  // rolled-up (parent) id every list is keyed by, `rec` the record the caller already resolved
  // for it. Read at every site that names a donor for print: a Browse donors row, a candidate's
  // contributor line (the own-money line included), an outside-spending group's funder line and
  // the names after "Funded primarily by" (all through spenderFunders), and the pop-up's title.
  // NOT the pop-up's member rows: each member keeps its own stored name (donorFootprint).
  function donorName(index, pid, rec) {
    var cl = index.clusterByParent && index.clusterByParent[pid];
    return (cl && cl.name) || (rec && rec.name) || pid;
  }
  // PS-155, search: every name a donor is found by. A grouped donor: the group's name and the
  // stored name of every member the data file holds, whether or not that member gave in the
  // scope on screen (placement Q). The data holds one name per member record; a spelling the
  // ingest read as the same record is not kept apart. A donor in no group: its one printed name.
  function donorSearchNames(index, pid, rec) {
    var cl = index.clusterByParent && index.clusterByParent[pid], out = [donorName(index, pid, rec)];
    var ms = (cl && cl.members) || [];
    for (var i = 0; i < ms.length; i++) {
      var nm = (index.donors[ms[i]] || {}).name;
      if (nm && out.indexOf(nm) < 0) out.push(nm);
    }
    return out;
  }
  // Placement O: a case-blind match of the typed text anywhere in any one of the names.
  function nameHit(names, q) {
    var list = Array.isArray(names) ? names : [names], needle = String(q).toLowerCase();
    for (var i = 0; i < list.length; i++) if (String(list[i] || '').toLowerCase().indexOf(needle) >= 0) return true;
    return false;
  }

  // AUDIT-2 (PS-156): how far the contribution data runs. The latest date of a row filed on a
  // quarterly report and of one filed on a report of a large gift (form A-1), over EVERY
  // contribution the file holds: no office, election, window, cycle or type test, so both tools
  // state the same two dates. The rule is build_sb_finance.data_through()'s (PS-152): the filing
  // kind exactly, a date that is a ten-character string, the greatest. A kind with no such row
  // stays null and the page leaves its line off whole (render.js, dataThroughLine).
  var THROUGH_KINDS = { 'Quarterly': 'quarterly', 'A-1': 'largeGift' };
  function noteThrough(through, c) {
    var k = THROUGH_KINDS.hasOwnProperty(c.source_filing) ? THROUGH_KINDS[c.source_filing] : null;
    if (k && typeof c.date === 'string' && c.date.length === 10 && (through[k] == null || c.date > through[k])) through[k] = c.date;
  }

  // AUDIT-2 (IND-MULTI-1 amendment, the elections tool's Industry totals): what the page's
  // candidates were given directly, and what outside groups spent for and against them, in the
  // selected election, each row counted once. Summed in spendAgg's own walk, beside the
  // per-industry slots, so the scope tests are the bars' and cannot drift from them; never the
  // sum of the bars, which list a multi-industry donor under each industry. Each of the three is
  // the sum of that figure over every row of the Spend by candidate tab for the selected election,
  // that tab's sections for the other election's races that carry money in the window included
  // ([IND/ALL]); the By race cards of the selected election can sum lower. Stated side by side,
  // never added.
  function streamTotals(index, office, cycle, win) {
    var s = spendAgg(index, office, cycle, win).streams;
    return { direct: round2(s.direct), support: round2(s.support), oppose: round2(s.oppose) };
  }

  return {
    OFFICE_RACE_OFFICES: OFFICE_RACE_OFFICES,
    OFFICE_GROUPS: OFFICE_GROUPS,
    // Exported for [MUNI/TABLE] / [MUNI/WINDOW] only — the cross-language drift oracle D-18
    // (PS-108) requires. Read by tools, never by the app: officeType() is the app's accessor.
    OFFICE_TYPE: OFFICE_TYPE,
    ELECTION_WINDOWS: ELECTION_WINDOWS,
    // D-24 (PS-114) test hook. The two comparators must agree, but the citywide trio is
    // UNREACHABLE through the public view models: no page maps more than one municipal office
    // (OFFICE_RACE_OFFICES gives city_council only `alderperson` and mayor only `mayor`, with
    // clerk/treasurer on no page at all, per the ratified scope clarification), so the trio and
    // the wards never appear in one sort. Pinning their agreement therefore needs the
    // comparators themselves. Exported for the fixture only; the app sorts through the view
    // models, never through these.
    _ordering: { raceOrderKey: raceOrderKey, byRaceOrder: byRaceOrder },
    EXCLUDED_CYCLES: EXCLUDED_CYCLES,
    loadData: loadData,
    candidateFigures: candidateFigures,
    candidateContributors: candidateContributors,
    candidateIE: candidateIE,
    spenderFunders: spenderFunders,
    donorFootprint: donorFootprint, windowId: windowId, electionWindow: spendWin,   // F-1: the ?donor= deep link's window
    committeeProfile: committeeProfile, otherReceiptsOnPage: otherReceiptsOnPage,
    committeeMeta: committeeMeta,
    sunshineUrl: sunshineUrl,
    availableCycles: availableCycles,
    browseDonors: browseDonors, spendByCandidate: spendByCandidate,
    industryTotals: industryTotals, industriesByCandidate: industriesByCandidate,
    flagTotals: flagTotals, spendSubtab: spendSubtab,
    resolvePersonRef: resolvePersonRef, personView: personView, fundingCandidacy: fundingCandidacy, donorName: donorName, donorSearchNames: donorSearchNames,
    kebab: kebab, raceSlug: raceSlug, candidateSlug: candidateSlug, raceCode: raceCode,
    selectorOptions: selectorOptions,
    viewModels: { raceBrowse: raceBrowse, raceView: raceView, officeRaces: officeRaces }
  };
});


;
/* Elections embed — RENDER layer (pure, dual-runtime).
 *
 * view model -> HTML string. No DOM, no events, no browser globals — the same
 * functions render in Node (SEO pre-render) and in the browser app (app.js).
 * Visual treatment matches elections-embed-prototype.html: the three money
 * figures are three separate segmented bars, NEVER summed — contributions (teal)
 * with the self-funding hatch shown distinctly, independent support (sage),
 * independent opposition (coral). All CSS is scoped under `.ipg-elect` so it is
 * safe inside a Squarespace Code Block. The display face is Georgia (D1); no web
 * font is loaded for it. Drill-downs are B3 (bars are static here).
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.ElectRender = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function money(n) { return (n == null) ? '—' : ('$' + Math.round(n).toLocaleString('en-US')); }
  // CNCL-DATA-1 P2.1 W4 — two formatters BESIDE money(), never replacing it. money() rounds to
  // the dollar and has no negative form, which is correct for the ~38 call sites that render
  // magnitudes and wrong for exactly two new figures. Adding cases to money() would have changed
  // every one of those sites; adding functions changes none.
  //
  // moneySigned: R11's {NET_TOTAL}. The ledger's identity is a SIGNED number and rendering it
  // through money() produced `$-84,542` — a malformed currency string with the minus stranded
  // inside the amount. The register fixes the form: U+2212 MINUS SIGN outside the dollar sign,
  // typographically a minus rather than a hyphen. Rounds as money() rounds, so net and gross in
  // the same sentence are rounded the same way and a reader can compare them.
  function moneySigned(n) {
    if (n == null || typeof n !== 'number' || !isFinite(n)) return null;
    var r = Math.round(n);
    if (r < 0) return '\u2212$' + Math.abs(r).toLocaleString('en-US');
    return '$' + r.toLocaleString('en-US');
  }
  // moneyCents: C4's {DUES_AMOUNT}. The register requires currency TO THE CENT — "at every
  // magnitude including $0.00" (PS-101) — and money() cannot express that at all. Returns null
  // rather than a partial rendering when the input is not a finite number, because C4 renders
  // whole or not at all (figure posture (i)) and the caller needs to be able to tell.
  function moneyCents(n) {
    if (n == null || typeof n !== 'number' || !isFinite(n)) return null;
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function prettyTag(s) { return String(s).replace(/-/g, ' '); }  var FLAGS_ON = false;   // donor flags not rendered (launch ruling); Sheet flags column unaffected

  // A real IE name shows as the primary label with "funded primarily by …" as a
  // subtitle; only a genuine placeholder (no name resolved) falls back to the
  // framed identity. Returns pre-escaped HTML fragments.
  function isPlaceholderIE(name) { return !name || /^IE committee \d+$/i.test(name); }
  function ieNaming(name, identity) {
    var sub = (identity && identity.length) ? ('Funded primarily by ' + identity.map(esc).join(', ')) : '';
    if (!isPlaceholderIE(name)) return { primary: esc(name), subtitle: sub, real: true };
    return { primary: (sub || 'Independent-expenditure committee'), subtitle: '', real: false };
  }

  // Industry tag(s) + flag(s) for a donor. Uncategorized shows as uncategorized,
  // never blank. Forward-compat: surfaces whatever is in industries/flags now.
  // Legible text color for a tag background WITHOUT inventing palette colors: pick whichever
  // of white / --ink (#342828) has higher WCAG contrast on the given hex. (Council hardcodes
  // #fff, which is low-contrast on the lightest schema tags like #b5a995 / #9a8e7e — E-5
  // probe flagged that; this avoids copying it.)
  function readableText(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length !== 6) return '#fff';
    function ch(c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
    var L = 0.2126 * ch(parseInt(h.slice(0, 2), 16)) + 0.7152 * ch(parseInt(h.slice(2, 4), 16)) + 0.0722 * ch(parseInt(h.slice(4, 6), 16));
    var cWhite = 1.05 / (L + 0.05), cInk = (L + 0.05) / (0.0331 + 0.05);   // 0.0331 = luminance of #342828
    return cWhite >= cInk ? '#fff' : '#342828';
  }

  // tagMap (optional) = index.industryTags {slug:{label,color}}. When present, an industry pill
  // gets its canonical color + curated label (council parity); unknown / uncategorized tags fall
  // back to the neutral .tagchip.ind style + a readable label — never a broken or empty pill.
  function tagsHtml(industries, flags, tagMap) {
    var inds = (industries && industries.length) ? industries : ['uncategorized'];
    var out = '';
    for (var i = 0; i < inds.length; i++) {
      var slug = inds[i], meta = (tagMap && tagMap[slug]) || null;
      var label = (meta && meta.label) ? meta.label
        : ((slug === 'unclassified' || slug === 'uncategorized') ? 'uncategorized' : prettyTag(slug));
      var style = (meta && meta.color) ? ' style="background:' + esc(meta.color) + ';color:' + readableText(meta.color) + '"' : '';
      out += '<span class="tagchip ind"' + style + '>' + esc(label) + '</span>';
    }
    var fl = FLAGS_ON ? (flags || []) : [];
    for (var j = 0; j < fl.length; j++) {
      var ft = (fl[j] && fl[j].type) || fl[j];
      if (ft) out += '<span class="tagchip flag">⚑ ' + esc(prettyTag(ft)) + '</span>';
    }
    return out;
  }

  // Editorial masthead copy per office page.
  var MAST = {
    school_board: { h1: 'Candidates for the Chicago Board of Education, and the funding behind them', kicker: 'Chicago School Board · November 3, 2026', election: '2026 Chicago Board of Education',
      lede: 'A nonpartisan guide to the money behind the 2026 Chicago Board of Education election. We show what campaigns raise and what outside groups spend — <strong>not who to vote for.</strong>' },
    city_council: { h1: 'Candidates for Chicago City Council, and the funding behind them', kicker: 'Chicago City Council · February 23, 2027', election: '2027 Chicago Municipal',
      lede: 'A nonpartisan guide to the money in Chicago’s 2027 aldermanic races — what campaigns raise and what outside groups spend, <strong>not who to vote for.</strong>' },
    mayor: { h1: 'Who’s running, and who’s funding them', kicker: 'Chicago Mayor · February 23, 2027', election: '2027 Chicago Municipal',
      lede: 'A nonpartisan guide to the money in Chicago’s 2027 mayoral race — what the campaign raises and what outside groups spend, <strong>not who to vote for.</strong>' }
  };
  function pageLabel(o) { return ({ school_board: 'School Board', city_council: 'City Council', mayor: 'Mayor' })[o] || o; }

  // ---- ratified display strings (MUNI-ENABLE-1 G5: D-21/PS-111, D-22/PS-112) ----
  // Named rather than inlined so [MUNI/COPY] can pin them against an independently stated
  // oracle. Every school-board string below is BYTE-IDENTICAL to what shipped before G5 —
  // nothing already ratified is reworded; only the office-specific ones gain siblings.

  // D-21(i): one string for all offices. The office-specific adjective is dropped rather than
  // made per-office — "in these races" already scopes the sentence, and a per-office adjective
  // table would be machinery to restore a word the sentence does not need.
  var BROWSE_FRAMING = 'Everyone who gave to a candidate or funded an independent-expenditure committee in these races, by affiliation.';

  // D-21(ii): per PAGE OFFICE, following SCOPE-UI B2's ratified name-the-body reasoning.
  var RACE_FILTER_ALL = {
    school_board: 'All school-board races',
    city_council: 'All City Council races',
    mayor: 'All mayoral races'
  };

  // D-21(iii): per office TYPE, not per office — the 2027 election's entity is *municipal*,
  // not any one of the offices contested in it, following SCOPE-UI B3's prose pattern.
  var PERSON_ELECTION_NOUN = { school_board: 'school board election', municipal: 'municipal election' };

  // D-22: the methodology tab is gated on the office having a RATIFIED methodology, NOT on its
  // finance readiness. methodologyView renders BEFORE the readiness test (see renderPage), so
  // without this gate the council and mayor pages would each ship a methodology stating the
  // tool tracks school board elections. Gating on finance instead would let the
  // wrong-methodology state reappear the moment municipal money lands; gating on ratification
  // makes it impossible. Each data arc ships a ratified methodology for its office before that
  // office goes live, and adds the office here in the same commit.
  // CNCL-DATA-1 P2.1 W1 (R3, register §"CNCL-DATA-1 P2 — display decisions"): city_council
  // enters the allowlist. The protocol above is satisfied in the same commit — the ratified
  // council methodology (C1-C5) is register text before this line moves, and the council
  // branch that renders it lands with it. `mayor` stays out: its methodology (M1-M4) is
  // ratified but its data arc has not run, and D-22 gates on ratification AND its own arc.
  var METHODOLOGY_OFFICES = { school_board: 1, city_council: 1 };

  function styles() {
    return '<style>' +
      // DESIGN-1 (2026-09-25): the display face is Georgia, the face the council voting tool ratified
      // (SBVOTE-2/A) after its Recoleta @font-face was measured dead. The same declaration sat
      // here and cost one failed request per page load; removed. Full-bleed root: the reference's rule.
      '#ipg-elect-root.ipg-elect{width:100vw;max-width:100vw;position:relative;left:50%;right:50%;margin-left:-50vw;margin-right:-50vw;}' +
      '.ipg-elect{--cream:#F6EFE9;--paper:#FFFFFF;--ink:#342828;--ink-soft:#6a5d4e;--ink-label:#7d7264;--ink-muted:#9a8e7e;--tan:#EBDAC6;--line:#dcd2c4;--content:1080px;--pad:max(30px,calc((100% - var(--content))/2));' +
        '--teal:#044147;--sage:#508F88;--coral:#B0553A;--aff:#044147;--aff-bg:#dCEae8;--opp:#B0553A;--opp-bg:#f1e1dc;--neu:#9a8e74;--neu-bg:#efe7d8;--nd:#a9a299;--nd-bg:#e9e4dc;--display:Georgia,ui-serif,serif;' +
        '--body:Poppins,system-ui,-apple-system,sans-serif;--r:12px;' +
        'background:var(--cream);color:var(--ink);font-family:var(--body);font-weight:400;line-height:1.55;-webkit-font-smoothing:antialiased;}' +
      '.ipg-elect *{box-sizing:border-box;}' +
      '.ipg-elect .wrap{max-width:none;margin:0;padding:0 var(--pad) 8px;}' +
      '.ipg-elect .masthead{background:var(--teal);color:var(--cream);margin:0 calc((100% - 100vw) / 2);padding:38px calc((100vw - 100%) / 2) 0;position:relative;overflow:hidden;}' +
      '.ipg-elect .eyebrow{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#cfe0dd;font-weight:600;margin:0 0 12px;display:flex;align-items:center;gap:10px;}' +
      '.ipg-elect .eyebrow .box{display:none;}' +
      '.ipg-elect .track{display:flex;align-items:center;gap:8px;margin:0 0 14px;font-family:Georgia,ui-serif,serif;font-size:18px;line-height:1;color:#F6EFE9;letter-spacing:0;text-transform:none;}' +
      '.ipg-elect .track b{font-weight:700;}' +
      '.ipg-elect .track svg{flex:none;width:22px;height:22px;}' +
      '.ipg-elect .eyebrow .box::after{content:none;}' +
      '.ipg-elect h1{font-family:var(--display);font-weight:700;font-size:clamp(28px,4.6vw,46px);line-height:1.04;letter-spacing:-.01em;margin:0 0 14px;max-width:20ch;color:var(--cream);}' +
      '.ipg-elect .lede{font-size:15.5px;color:#cfe0dd;margin:0 0 24px;}' +
      '.ipg-elect .lede strong{color:var(--cream);font-weight:500;}.ipg-elect .data-through{font-size:13px;color:#cfe0dd;margin:-14px 0 24px;}' +
      '.ipg-elect .topnav{display:flex;background:var(--tan);border-radius:0;padding:0 calc((100vw - 100%) / 2);margin:0 calc((100% - 100vw) / 2);gap:0;border-bottom:1px solid var(--line);overflow-x:auto;}' +
      '.ipg-elect .topnav button{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:12.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-soft);padding:16px 22px;border-radius:0;border-bottom:3px solid transparent;flex:0 0 auto;}' +
      '.ipg-elect .topnav button[aria-selected="true"]{background:var(--cream);color:var(--teal);border-bottom-color:var(--sage);}' +
      '.ipg-elect .topnav button:focus-visible{outline:2px solid var(--sage);outline-offset:2px;}' +
      '.ipg-elect .offices{display:flex;gap:6px;margin:22px 0 0;border-bottom:2px solid var(--tan);flex-wrap:wrap;}' +
      '.ipg-elect .office{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:12.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-soft);padding:12px 16px;border-bottom:3px solid transparent;margin-bottom:-2px;border-radius:0;}' +
      '.ipg-elect .office[aria-selected="true"]{color:var(--teal);border-bottom-color:var(--sage);}' +
      '.ipg-elect .office:focus-visible{outline:2px solid var(--sage);outline-offset:2px;}' +
      '.ipg-elect .office .tag{font-size:10px;color:var(--ink-muted);font-weight:600;letter-spacing:.06em;text-transform:none;display:block;}' +
      '.ipg-elect .districts{display:flex;flex-wrap:wrap;gap:8px;padding:20px 0 4px;}' +
      '.ipg-elect .chip{appearance:none;cursor:pointer;font-family:var(--body);font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:6px 11px;border-radius:20px;border:1px solid var(--line);background:var(--tan);color:var(--ink-soft);}' +
      '.ipg-elect .chip[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff;}' +
      '.ipg-elect .chip[data-status="soon"]{opacity:.55;}' +
      '.ipg-elect .chip:focus-visible{outline:2px solid var(--sage);outline-offset:2px;}' +
      '.ipg-elect .picker-note{font-size:12.5px;color:var(--ink-soft);margin:8px 0 0;}' +
      '.ipg-elect .race-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:26px 0 4px;}' +
      '.ipg-elect .race-head h2{font-family:var(--display);font-weight:700;font-size:26px;margin:0;color:var(--teal);letter-spacing:-.01em;}' +
      '.ipg-elect .race-meta{font-size:13px;color:var(--ink-soft);}' +
      '.ipg-elect .field-note{font-size:13px;color:var(--ink-soft);background:var(--tan);border-radius:10px;padding:10px 14px;margin:14px 0 22px;display:flex;gap:9px;align-items:flex-start;}' +
      '.ipg-elect .field-note b{color:var(--ink);font-weight:500;}' +
      '.ipg-elect .vacating-note{font-size:13px;color:var(--ink-soft);background:#E5EFE9;border-radius:10px;padding:10px 14px;margin:10px 0 18px;}' +
      '.ipg-elect .vacating-note b{color:var(--ink);font-weight:500;}' +
      '.ipg-elect .offballot{margin:26px 0 0;border-top:1px solid var(--line, #E3D9CE);padding-top:14px;}' +
      '.ipg-elect .offballot>summary{cursor:pointer;font-size:14px;font-weight:600;color:var(--ink-soft);list-style:none;padding:6px 0;}' +
      '.ipg-elect .offballot>summary::-webkit-details-marker{display:none;}' +
      '.ipg-elect .offballot>summary::before{content:"▸ ";color:var(--sage);}' +
      '.ipg-elect .offballot[open]>summary::before{content:"▾ ";}' +
      '.ipg-elect .offballot-note{font-size:13px;color:var(--ink-soft);margin:6px 0 16px;}' +
      '.ipg-elect .goto-link{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:13px;font-weight:500;color:var(--teal);padding:0;text-decoration:underline;}' +
      '.ipg-elect .goto-link:focus-visible{outline:2px solid var(--sage);outline-offset:2px;}' +
      '.ipg-elect .legend{display:flex;flex-wrap:wrap;gap:14px 20px;margin:6px 0 0;font-size:12px;color:var(--ink-soft);}' +
      '.ipg-elect .legend span{display:flex;align-items:center;gap:7px;}' +
      '.ipg-elect .sw{width:15px;height:13px;border-radius:3px;flex:none;}' +
      '.ipg-elect .sw.owncmte{background:#8DB7B4;}.ipg-elect .sw.small{background:#D4A24C;}' +
      '.ipg-elect .sw.third{background:var(--teal);}.ipg-elect .sw.self{background:repeating-linear-gradient(135deg,#3E6B53 0 4px,#9DBBA9 4px 8px);}' +
      '.ipg-elect .sw.support{background:var(--sage);}.ipg-elect .sw.oppose{background:var(--coral);}' +
      '.ipg-elect .card{background:var(--paper);border:1px solid var(--line);border-radius:var(--r);padding:17px 18px;margin:0 0 12px;}' +
      '.ipg-elect .card-top{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:4px;}' +
      '.ipg-elect .cand-name{font-family:var(--display);font-weight:700;letter-spacing:-.01em;font-size:21px;margin:0;color:var(--teal);}' +
      '.ipg-elect .chip-inc{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--teal);background:var(--aff-bg);border-radius:20px;padding:4px 9px;}' +
      '.ipg-elect .chip-self{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--coral);background:var(--opp-bg);border-radius:20px;padding:4px 9px;}' +
      '.ipg-elect .chip-status{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;border-radius:20px;padding:4px 9px;background:var(--tan);color:var(--ink-soft);margin-left:4px;}' +
      '.ipg-elect .chip-status.s-elected{background:#E5EFE9;color:var(--teal);}' +
      '.ipg-elect .chip-status.wi{background:#F4E3DC;color:var(--coral);}' +
      '.ipg-elect .result-note{font-size:12px;color:var(--ink-soft);margin:2px 0 8px;}' +
      '.ipg-elect .committee{font-size:12.5px;color:var(--ink-soft);margin:0 0 18px;}' +
      '.ipg-elect .bars{display:flex;flex-direction:column;gap:13px;}' +
      '.ipg-elect .barrow{display:grid;grid-template-columns:170px 1fr 140px;align-items:center;gap:12px;}' +
      '.ipg-elect button.barrow{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);text-align:left;width:calc(100% + 16px);padding:6px 8px;margin:-6px -8px;border-radius:8px;}' +
      '.ipg-elect button.barrow:hover{background:#F2E8DC;}' +
      '.ipg-elect button.barrow:focus-visible{outline:2px solid var(--sage);outline-offset:1px;}' +
      '.ipg-elect .barlabel{font-size:12.5px;color:var(--ink-soft);display:flex;align-items:center;gap:6px;}' +
      '.ipg-elect .caret{font-size:10px;color:var(--teal);transition:transform .2s;}' +
      '.ipg-elect button.barrow[aria-expanded="true"] .caret{transform:rotate(90deg);}' +
      '.ipg-elect .contrib{max-height:0;overflow:hidden;transition:max-height .3s ease;grid-column:1/-1;}' +
      '.ipg-elect .contrib.open{max-height:none;margin-top:10px;}' +
      '.ipg-elect .show-more{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:12.5px;font-weight:500;color:var(--teal);padding:9px 4px;display:flex;align-items:center;gap:6px;}' +
      '.ipg-elect .show-more[aria-expanded="true"] .caret{transform:rotate(90deg);}' +
      '.ipg-elect .contrib-inner.bare{background:none;border:0;padding:0;border-radius:0;}' +
      '.ipg-elect .contrib-inner{background:var(--cream);border:1px solid var(--line);border-radius:10px;padding:14px 16px;}' +
      '.ipg-elect .contrib-h{font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);margin:0 0 14px;padding-bottom:9px;border-bottom:2px solid var(--tan);}.ipg-elect .fgroup-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;}.ipg-elect .fgroup-amt{letter-spacing:0;text-transform:none;font-size:13px;color:var(--ink-soft);}' +
      '.ipg-elect .donor-search{width:100%;box-sizing:border-box;font-family:var(--body);font-size:13px;padding:8px 11px;margin:0 0 10px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);}' +
      '.ipg-elect .donor-search:focus-visible{outline:2px solid var(--sage);outline-offset:1px;}' +
      '.ipg-elect .crow{display:grid;grid-template-columns:1fr auto;gap:10px;padding:7px 0;border-bottom:1px solid var(--line);font-size:13px;}' +
      '.ipg-elect .crow:last-child{border-bottom:0;}' +
      '.ipg-elect .crow .who{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}' +
      '.ipg-elect .crow .amt{font-weight:500;white-space:nowrap;}.ipg-elect .crow .n{font-size:11px;color:var(--ink-soft);font-weight:400;}' +
      '.ipg-elect .tagchip{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;padding:2px 8px;border-radius:20px;background:var(--tan);color:var(--ink-soft);}' +
      '.ipg-elect .tagchip.owncmte{background:#DDEBEA;color:var(--teal);}' +
      '.ipg-elect .tagchip.self{background:#F4E3DC;color:var(--coral);}.ipg-elect .tagchip.inkind{background:var(--cream);color:var(--ink-soft);border:1px solid var(--line);}' +
      '.ipg-elect .contrib-note{font-size:12px;color:var(--ink-soft);margin:8px 0 0;}' +
      '.ipg-elect .ie-lead{font-size:13.5px;color:var(--ink);margin:0 0 6px;}.ipg-elect .ie-lead b{font-weight:500;}' +
      '.ipg-elect .ie-pac-tag{font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--coral);background:#F4E3DC;border-radius:4px;padding:1px 5px;}' +
      '.ipg-elect .paclink{font-size:12px;}' +
      '.ipg-elect .ie-cmte + .ie-cmte{border-top:1px solid var(--line);margin-top:10px;padding-top:10px;}' +
      '.ipg-elect .ie-cmte-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;}' +
      '.ipg-elect .ie-cmte-toggle{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:13px;color:var(--ink);text-align:left;padding:4px 6px;margin:-4px -6px;border-radius:6px;}' +
      '.ipg-elect .ie-cmte-toggle:hover{background:#F2E8DC;}.ipg-elect .ie-cmte-toggle b{font-weight:600;}' +
      '.ipg-elect .ie-cmte-toggle[aria-expanded="true"] .caret{transform:rotate(90deg);}' +
      '.ipg-elect .tier2{margin:6px 0 0 6px;border-left:2px solid var(--tan);}' +
      '.ipg-elect .tier2 .contrib-inner{background:#fff;border-radius:0 10px 10px 0;}' +
      '.ipg-elect .framing{font-style:italic;color:var(--coral);}' +
      '.ipg-elect button.funder-row{display:grid;grid-template-columns:1fr auto;gap:10px;width:100%;text-align:left;appearance:none;border:0;border-bottom:1px solid var(--line);background:none;cursor:pointer;font-family:var(--body);padding:7px 4px;align-items:center;}' +
      '.ipg-elect .amt3{display:grid;grid-template-columns:repeat(3,116px);gap:10px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;}.ipg-elect .amt3 .v{font-size:13px;color:var(--ink-soft);font-weight:500;}.ipg-elect .amt3 .v.tot{font-size:15px;color:var(--teal);font-weight:600;}.ipg-elect .amt3 .lab{display:none;}.ipg-elect .amt3 .spent{display:block;font-size:10.5px;color:var(--ink-soft);font-weight:500;letter-spacing:.04em;}.ipg-elect .browse-colhead{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:end;padding:10px 4px 6px;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-soft);}.ipg-elect .browse-colhead .amt3{white-space:normal;line-height:1.3;}.ipg-elect .browse-disclose{margin:10px 0 0;}@media (max-width:640px){.ipg-elect .browse-colhead{display:none;}.ipg-elect .amt3{grid-column:1 / -1;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.25fr);gap:8px;text-align:left;}.ipg-elect .amt3 .lab{display:block;font-size:10.5px;color:var(--ink-soft);font-weight:500;white-space:normal;line-height:1.25;margin-bottom:2px;}}.ipg-elect button.funder-row:hover{background:#F2E8DC;}.ipg-elect button.funder-row:focus-visible{outline:2px solid var(--sage);outline-offset:1px;}' +
      '.ipg-elect .crow.plain{cursor:default;}' +
      '.ipg-elect .who .sub{display:block;font-size:11px;font-weight:400;color:var(--ink-soft);margin-top:1px;}' +
      // X-1 itemized direct-contribution rows: sage left-border block, indented under each
      // committee button. Chips use neutral tokens only (tan/cream/teal) — IE for/against
      // colors (sage swatch / coral) never appear as a row-level stance signal here.
      '.ipg-elect .ipg-items{margin:0 0 6px 4px;border-left:2px solid var(--sage);padding:3px 0 3px 12px;}' +
      '.ipg-elect .ipg-other-offices{margin:18px 0 6px;}.ipg-elect .ipg-other-office{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 14px;padding:8px 0;border-bottom:1px solid var(--tan);font-size:14px;}.ipg-elect .ipg-other-office a{color:var(--sage);font-weight:600;text-decoration:none;}.ipg-elect .ipg-other-office a:hover{text-decoration:underline;}' +   // F-1 (131-1)
      '.ipg-elect .ipg-item{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:baseline;padding:4px 0;border-bottom:1px solid var(--line);font-size:12px;}' +
      '.ipg-elect .ipg-item:last-child{border-bottom:0;}' +
      '.ipg-elect .ipg-item .ileft{display:flex;flex-wrap:wrap;align-items:center;gap:6px;}' +
      '.ipg-elect .ipg-item .idate{color:var(--ink-soft);white-space:nowrap;font-variant-numeric:tabular-nums;}' +
      '.ipg-elect .ipg-item .iamt{font-weight:500;color:var(--ink);white-space:nowrap;}' +
      '.ipg-elect .ichip{font-size:10px;padding:1px 7px;border-radius:12px;background:var(--tan);color:var(--ink-soft);white-space:nowrap;}' +
      '.ipg-elect .ichip.self{background:var(--teal);color:#fff;}' +
      '.ipg-elect .ichip.owncmte{background:#DDEBEA;color:var(--teal);}' +
      '.ipg-elect .ichip.loan{background:var(--tan);color:var(--ink);font-weight:500;}' +
      '.ipg-elect .ichip.inkind{background:var(--cream);color:var(--ink-soft);border:1px solid var(--line);}' +
      '.ipg-elect .ichip.agg{background:var(--cream);color:var(--ink-soft);border:1px solid var(--line);}' +
      // X-1b itemized IE rows: nested under each target .crow, the WHOLE block one stance.
      // Left border + amount color encode the for/against side (support green / oppose coral),
      // matching the target-level bits above. Support and oppose never share a block.
      '.ipg-elect .ie-items{margin:2px 0 8px 6px;padding:3px 0 3px 12px;border-left:2px solid var(--line);}' +
      '.ipg-elect .ie-items.support{border-left-color:var(--sage);}.ipg-elect .ie-items.oppose{border-left-color:var(--coral);}' +
      '.ipg-elect .ie-item{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:baseline;padding:4px 0;border-bottom:1px solid var(--line);font-size:12px;}' +
      '.ipg-elect .ie-item:last-child{border-bottom:0;}' +
      '.ipg-elect .ie-item .ileft{display:flex;flex-wrap:wrap;align-items:center;gap:6px;}' +
      '.ipg-elect .ie-item .idate{color:var(--ink-soft);white-space:nowrap;font-variant-numeric:tabular-nums;}' +
      '.ipg-elect .ie-item .ipurpose{color:var(--ink-soft);}' +
      '.ipg-elect .ie-item .iamt{font-weight:500;white-space:nowrap;}' +
      '.ipg-elect .ie-items.support .iamt{color:var(--sage);}.ipg-elect .ie-items.oppose .iamt{color:var(--coral);}' +
      '.ipg-elect .tagchip.ind{background:var(--tan);color:var(--ink-soft);}.ipg-elect .tagchip.flag{background:#F4E3DC;color:var(--coral);}' +
      '.ipg-elect .ipg-modal-overlay{position:fixed;inset:0;background:rgba(52,40,40,.55);display:flex;align-items:flex-start;justify-content:center;padding:5vh 16px;z-index:99999;overflow:auto;}' +
      '.ipg-elect .ipg-modal{background:var(--paper);border-radius:12px;max-width:560px;width:100%;padding:24px 26px;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.3);}' +
      '.ipg-elect .ipg-modal-close{position:absolute;top:10px;right:14px;appearance:none;border:0;background:none;font-size:24px;line-height:1;color:var(--ink-soft);cursor:pointer;}' +
      '.ipg-elect .modal-kicker{font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:var(--sage);font-weight:700;}' +
      '.ipg-elect .modal-name{font-family:var(--display);font-weight:700;font-size:22px;margin:4px 0;color:var(--teal);}' +
      '.ipg-elect .modal-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;}' +
      '.ipg-elect .modal-note{font-size:12.5px;color:var(--ink-soft);margin:0 0 14px;}' +
      '.ipg-elect .modal-summary{font-size:13px;font-weight:500;margin:0 0 8px;padding-bottom:8px;border-bottom:1px solid var(--line);}' +
      // Donor-popup stat cards (E-2/E-3): TOTAL GIVEN / COMMITTEES FUNDED / CONTRIBUTIONS / CYCLES.
      '.ipg-elect .elect-statgrid{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px;}' +
      '.ipg-elect .person-member{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);}' +
      '.ipg-elect .person-member-h{margin-bottom:8px;}' +
      '.ipg-elect .person-oow{font-style:italic;}' +
      '.ipg-elect .person-ie{margin:18px 0 0;padding-top:12px;border-top:2px solid var(--line);}' +
      '.ipg-elect .person-ie-row{margin:12px 0 0;}' +
      '.ipg-elect .elect-stat{flex:1 1 calc(50% - 8px);min-width:118px;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:15px 16px;}' +
      '.ipg-elect .elect-stat .num{font-family:var(--display);font-weight:700;font-size:30px;line-height:1;color:var(--teal);white-space:nowrap;}' +
      '.ipg-elect .elect-stat .lab{font-weight:600;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-muted);margin-top:8px;}' +
      // Affiliated-entity rollup card (E-2): combined total (nowrap) + always-shown entity breakdown.
      '.ipg-elect .elect-rollup{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--sage);border-radius:10px;padding:13px 15px;margin:0 0 14px;}' +
      '.ipg-elect .elect-rollup-kicker{font-weight:700;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);margin-bottom:6px;}' +
      '.ipg-elect .elect-rollup-total{font-family:var(--display);font-weight:700;font-size:25px;line-height:1;color:var(--teal);white-space:nowrap;}' +
      '.ipg-elect .elect-rollup-sub{font-size:12px;color:var(--ink-soft);margin-top:4px;}' +
      '.ipg-elect .elect-rollup-members{margin-top:10px;}' +
      '.ipg-elect .elect-rollup-member{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);}' +
      '.ipg-elect .elect-rollup-member:last-of-type{border-bottom:none;}' +
      '.ipg-elect .elect-rollup-name{font-size:14px;color:var(--ink);font-weight:600;}' +
      '.ipg-elect .elect-rollup-amt{font-size:14px;color:var(--teal);font-weight:600;white-space:nowrap;}' +
      '.ipg-elect .elect-rollup-role{display:inline-block;font-size:8.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-left:5px;vertical-align:middle;border:1px solid;}' +
      '.ipg-elect .elect-rollup-role.role-parent{background:#DCEAE8;color:var(--teal);border-color:var(--teal);}' +
      '.ipg-elect .elect-rollup-role.role-alt-name{background:#E6EEF0;color:var(--teal);border-color:var(--sage);}' +
      '.ipg-elect .elect-rollup-role.role-affiliated-pac{background:#EFE7D8;color:#7c6f4f;border-color:#9a8e74;}' +
      '.ipg-elect .elect-rollup-role.role-subsidiary{background:#ECE4F1;color:#6d4c91;border-color:#9a7bbf;}' +
      '.ipg-elect .elect-rollup-role.role-related{background:#E9E4DC;color:var(--ink-soft);border-color:#a9a299;}' +
      '.ipg-elect .elect-rollup-note{font-size:11px;color:var(--ink-soft);font-style:italic;margin-top:9px;}' +
      // Browse-donors front-card rollup counts (E-4).
      '.ipg-elect .browse-counts{font-size:12px;color:var(--ink-soft);margin-top:2px;}' +
      '.ipg-elect .rollup-pill{display:inline-block;font-size:9px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-left:6px;background:#E6EEF0;color:var(--teal);border:1px solid var(--sage);vertical-align:middle;}' +
      // Browse-Donors filter controls (E-1): search + donor-type / industry / flag.
      '.ipg-elect .elect-controls{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px;align-items:flex-end;}' +
      '.ipg-elect .elect-field{display:flex;flex-direction:column;gap:4px;}' +
      '.ipg-elect .elect-field.grow{flex:2 1 240px;}' +
      '.ipg-elect .elect-field label{font-size:10px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);}' +
      '.ipg-elect .elect-field input,.ipg-elect .elect-field select{font-family:var(--body);font-size:13px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-width:130px;}' +
      '.ipg-elect .elect-field input{width:100%;box-sizing:border-box;}' +
      '.ipg-elect .elect-field input:focus,.ipg-elect .elect-field select:focus{outline:2px solid var(--sage);outline-offset:1px;}' +
      '.ipg-elect .browse-meta{font-size:12.5px;color:var(--ink-soft);margin:0 0 12px;}' +
      '.ipg-elect .browse-meta .framing{display:block;margin-top:4px;}' +
      '.ipg-elect .clear-filters{appearance:none;border:0;background:none;cursor:pointer;color:var(--sage);font:inherit;font-weight:600;font-size:12.5px;text-decoration:underline;padding:0;margin-left:6px;}' +
      '.ipg-elect .kind{font-size:10px;text-transform:uppercase;letter-spacing:.04em;padding:1px 6px;border-radius:4px;background:var(--tan);color:var(--ink-soft);}' +
      '.ipg-elect .kind.cand{background:#E5EFE9;color:var(--teal);}.ipg-elect .kind.ie{background:#F4E3DC;color:var(--coral);}' +
      '.ipg-elect .subnav{display:flex;flex-wrap:wrap;gap:0 22px;margin:26px 0 14px;border-bottom:2px solid var(--tan);}' +
      '.ipg-elect .subtab{appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);padding:0 0 9px;border-bottom:2px solid transparent;margin-bottom:-2px;border-radius:0;}' +
      '.ipg-elect .subtab[aria-selected="true"]{color:var(--teal);border-bottom-color:var(--teal);}' +
      '.ipg-elect .subtab:focus-visible{outline:2px solid var(--sage);outline-offset:2px;}' +
      '.ipg-elect .srow{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:11px 15px;margin:0 0 8px;}' +
      '.ipg-elect .sname{font-size:14px;font-weight:500;}' +
      // X-2 grouped-row expand affordance: a full-width button that looks like the .sname block
      // (reset button chrome; .sname provides size/weight). Caret rotates when open, matching the
      // other disclosures. The inline card is a sibling block under the row.
      '.ipg-elect button.srow-expand{display:block;width:100%;text-align:left;appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);color:inherit;padding:0;}' +
      '.ipg-elect button.srow-expand:focus-visible{outline:2px solid var(--sage);outline-offset:2px;border-radius:4px;}' +
      '.ipg-elect button.srow-expand[aria-expanded="true"] .caret{transform:rotate(90deg);}' +
      '.ipg-elect .srow-card{margin:-2px 0 10px;}' +
      '.ipg-elect .srow-card .card{margin:0;}' +
      '.ipg-elect .figrow{margin-top:6px;display:flex;flex-wrap:wrap;gap:8px;}' +
      '.ipg-elect .mini{font-size:12px;font-weight:500;border-radius:6px;padding:2px 8px;}' +
      '.ipg-elect .mini.c{background:#E5EFE9;color:var(--teal);}.ipg-elect .mini.s{background:#E4EEEB;color:var(--sage);}.ipg-elect .mini.o{background:#F4E3DC;color:var(--coral);}' +
      '.ipg-elect .ixc{margin-top:6px;display:flex;flex-wrap:wrap;gap:6px;}' +
      '.ipg-elect .cycle-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:16px 0 4px;}' +
      '.ipg-elect .cycle-label{font-size:12px;color:var(--ink-soft);font-weight:500;margin-right:2px;}' +
      '.ipg-elect .chip.cyc[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff;}' +
      '.ipg-elect .bartrack{height:18px;background:#EFE6DC;border-radius:5px;overflow:hidden;}' +
      '.ipg-elect .barfill{height:100%;display:flex;}' +
      '.ipg-elect .seg{height:100%;}' +
      '.ipg-elect .seg.third{background:var(--teal);}' +
      '.ipg-elect .seg.owncmte{background:#8DB7B4;}' +
      '.ipg-elect .seg.small{background:#D4A24C;}' +   // ruling 76b: small gifts (unitemized)
      '.ipg-elect .seg.self{background:repeating-linear-gradient(135deg,#3E6B53 0 5px,#9DBBA9 5px 10px);}' +
      '.ipg-elect .seg.support{background:var(--sage);}.ipg-elect .seg.oppose{background:var(--coral);}' +
      '.ipg-elect .seg.indep{background:var(--sage);}' +
      // Industry-totals chart (E-6 Level 1): sorted bars, direct (teal) vs independent (sage).
      '.ipg-elect .indchart{margin-top:4px;}' +
      '.ipg-elect button.indbar{width:100%;text-align:left;appearance:none;border:0;background:none;cursor:pointer;font-family:var(--body);padding:7px 6px;border-radius:8px;}' +
      '.ipg-elect button.indbar:hover{background:var(--paper);}' +
      '.ipg-elect button.indbar:focus-visible{outline:2px solid var(--sage);outline-offset:1px;}' +
      '.ipg-elect .indbar-top{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:3px;}' +
      '.ipg-elect .indbar-label{font-size:13.5px;font-weight:500;color:var(--ink);}' +
      '.ipg-elect .indbar-val{font-size:13.5px;font-weight:600;color:var(--teal);font-variant-numeric:tabular-nums;white-space:nowrap;}' +
      '.ipg-elect .indep-tag{font-size:9px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--sage);border:1px solid var(--sage);border-radius:20px;padding:1px 6px;margin-left:6px;vertical-align:middle;}' +
      '.ipg-elect .indbar-val-lab{font-size:9px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-soft);}' +
      '.ipg-elect .indbar-breakdown{margin-top:4px;font-size:11px;color:var(--ink-soft);font-variant-numeric:tabular-nums;line-height:1.5;}' +
      '.ipg-elect .indbar-breakdown .bd-d{color:var(--teal);}.ipg-elect .indbar-breakdown .bd-s{color:var(--sage);}.ipg-elect .indbar-breakdown .bd-o{color:var(--coral);}' +
      '.ipg-elect .indbar-breakdown .bd-sep{opacity:.45;}' +
      '.ipg-elect .ind-legend{display:flex;gap:16px;margin:0 0 10px;font-size:11.5px;color:var(--ink-soft);}' +
      '.ipg-elect .ind-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:5px;vertical-align:-1px;}' +
      '.ipg-elect .sw.indep{background:var(--sage);}' +
      // Spend-by-candidate grouped view (E-7): race section headers + per-candidate ranking figure.
      '.ipg-elect .racegroup{margin:0 0 20px;}' +
      '.ipg-elect .racehead{font-size:13px;font-weight:600;color:var(--teal);letter-spacing:.01em;margin:0 0 9px;padding-bottom:5px;border-bottom:2px solid var(--line);}' +
      '.ipg-elect .rankfig{font-size:13.5px;font-weight:600;color:var(--teal);font-variant-numeric:tabular-nums;margin-top:3px;}' +
      '.ipg-elect .rankfig .n{font-weight:500;color:var(--ink-soft);font-size:12px;}' +
      '.ipg-elect .srow.empty{background:none;border:1px dashed var(--line);}' +
      '.ipg-elect .srow.empty .sname{color:var(--ink-soft);font-style:italic;font-weight:400;}' +
      '.ipg-elect .badge{font-size:10.5px;font-weight:600;color:var(--ink-soft);background:var(--tan);border-radius:20px;padding:1px 8px;margin-left:6px;}' +
      '.ipg-elect .barval{font-size:13px;font-weight:500;text-align:right;}' +
      '.ipg-elect .barval .sub{display:block;font-size:11px;font-weight:400;color:var(--ink-soft);}' +
      '.ipg-elect .zero{color:#A99B91;font-weight:400;}' +
      '.ipg-elect .selfline{font-size:12px;color:var(--coral);margin:11px 0 0;padding-left:182px;}' +
      '.ipg-elect .selfline b{font-weight:500;}' +
      // Ruling 76b: the small-gifts tile on every card, and the within-race comparison (84a, by dollars).
      '.ipg-elect .sgline{font-size:12px;color:var(--ink-soft);margin:6px 0 0;}.ipg-elect .sgline b{font-weight:500;}' +
      '.ipg-elect .smallgifts{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:12px 0 0 182px;padding:10px 14px;border-radius:10px;background:#F7EBD3;border-left:4px solid #D4A24C;}' +
      '.ipg-elect .smallgifts .sg-k{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);}' +
      '.ipg-elect .smallgifts .sg-v{font-family:var(--display);font-size:20px;font-weight:700;color:var(--ink);}' +
      '.ipg-elect .smallgifts .sg-s{font-size:13px;color:var(--ink-soft);}' +
      '.ipg-elect .smallgifts .sg-note,.ipg-elect .sg-compare .sg-note{flex-basis:100%;font-size:11.5px;color:var(--ink-label);margin:2px 0 0;}' +
      '.ipg-elect .sg-compare{background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 22px;}' +
      '.ipg-elect .sg-compare h3{font-family:var(--display);font-size:17px;margin:0 0 10px;color:var(--teal);}' +
      '.ipg-elect .sg-row{display:grid;grid-template-columns:170px 1fr 110px;gap:12px;align-items:center;margin:6px 0;font-size:13px;}' +
      '.ipg-elect .sg-row .sg-track{height:12px;background:var(--tan);border-radius:6px;overflow:hidden;}' +
      '.ipg-elect .sg-row .sg-fill{height:100%;background:#D4A24C;}' +
      '.ipg-elect .sg-row .sg-amt{text-align:right;font-weight:500;}' +
      '.ipg-elect .otherline{font-size:12px;color:var(--ink-soft);margin:11px 0 0;}.ipg-elect .card .otherline{padding-left:182px;}.ipg-elect .otherline b{font-weight:500;}' +
      '.ipg-elect .caption{font-size:11.5px;color:var(--ink-soft);margin:14px 0 0;padding-top:13px;border-top:1px solid var(--line);}' +
      '.ipg-elect .elec-block{margin:0 0 10px;}' +
      '.ipg-elect .elec-block-h{font-family:var(--display);font-weight:600;font-size:18px;color:var(--teal);margin:0 0 12px;padding-bottom:6px;border-bottom:2px solid var(--line);}' +
      '.ipg-elect .elec-divider{height:0;border-top:1px dashed var(--line);margin:22px 0;}' +
      '.ipg-elect .soon{text-align:center;padding:54px 24px;background:var(--paper);border:1px dashed var(--line);border-radius:var(--r);color:var(--ink-soft);}' +
      '.ipg-elect .soon h2{font-family:var(--display);font-weight:600;color:var(--ink);font-size:22px;margin:0 0 8px;}' +
      '.ipg-elect .soon p{margin:0 auto;max-width:46ch;font-size:14px;}' +
      '.ipg-elect footer{margin:34px 0 50px;padding-top:22px;border-top:2px solid var(--line);font-size:12.5px;color:var(--ink-soft);}' +
      '.ipg-elect footer h3{font-family:var(--display);font-weight:600;color:var(--ink);font-size:15px;margin:0 0 8px;}' +
      '.ipg-elect footer p{margin:0 0 12px;}.ipg-elect footer .src{font-size:11.5px;}' +
      '@media (max-width:560px){.ipg-elect .smallgifts{margin-left:0;}.ipg-elect .sg-row{grid-template-columns:1fr 90px;}.ipg-elect .sg-row .sg-track{grid-column:1 / -1;grid-row:2;}.ipg-elect .barrow{grid-template-columns:1fr;gap:4px;}.ipg-elect .barval{text-align:left;}.ipg-elect .selfline{padding-left:0;}.ipg-elect .card .otherline{padding-left:0;}}' +
      '.ipg-elect .methodology{line-height:1.6;}' +
      '.ipg-elect .methodology h2{font-family:var(--display);font-size:26px;margin:8px 0 12px;}' +
      '.ipg-elect .methodology h3{font-size:15px;font-weight:600;margin:24px 0 6px;}' +
      '.ipg-elect .methodology p{margin:0 0 12px;}' +
      '.ipg-elect .methodology ul{margin:0 0 12px;padding-left:20px;}' +
      '.ipg-elect .methodology li{margin:0 0 8px;}' +
      '.ipg-elect .methodology a{color:var(--teal);}' +
      '.ipg-elect .methodology .mfield{font-weight:600;white-space:nowrap;}' +
      '.ipg-elect .methodology .meth-credit{margin:28px 0 0;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--ink-soft);}' +
      '</style>';
  }

  // One figure bar. scale = race-wide max for width. panelId (if given) makes the
  // row a clickable disclosure button controlling a drill-down panel.
  function bar(label, segs, countText, scale, panelId) {
    var sum = 0, i; for (i = 0; i < segs.length; i++) sum += segs[i].v;
    var fillW = scale > 0 ? Math.min(100, (sum / scale) * 100) : 0;
    var inner = '';
    for (i = 0; i < segs.length; i++) {
      if (segs[i].v <= 0) continue;
      var w = sum > 0 ? (segs[i].v / sum * 100) : 0;
      inner += '<div class="seg ' + segs[i].cls + '" style="width:' + w + '%"></div>';
    }
    var val = sum > 0
      ? (money(sum) + (countText ? '<span class="sub">' + esc(countText) + '</span>' : ''))
      : '<span class="zero">none reported</span>';
    var labelHtml = panelId
      ? '<span class="barlabel"><span class="caret" aria-hidden="true">▸</span>' + esc(label) + '</span>'
      : '<span class="barlabel">' + esc(label) + '</span>';
    var body = labelHtml +
      '<div class="bartrack"><div class="barfill" style="width:' + fillW + '%">' + inner + '</div></div>' +
      '<div class="barval">' + val + '</div>';
    return panelId
      ? '<button class="barrow click" type="button" aria-expanded="false" aria-controls="' + panelId + '">' + body + '</button>'
      : '<div class="barrow">' + body + '</div>';
  }

  // Shared donor-row render path — used by the contributor drill-down AND the
  // Tier-2 PAC-funder list, so a direct contributor behaves exactly like a PAC
  // funder: real rolled-up donors (by parent_id) are clickable into the Tier-3
  // footprint modal and show their tags/flags. The small-dollar aggregate and the
  // candidate self-funding/loan line are NOT donor entities — labeled lines only,
  // no modal, no tag.
  function donorRow(line) {
    var amt = '<div class="amt">' + money(line.total) +
      (line.count ? ' <span class="n">· ' + plural(line.count, 'gift', 'gifts') + '</span>' : '') + '</div>';
    if (line.isSelf) {
      return '<div class="crow plain"' + namesAttr(line) + '><div class="who">' + esc(line.name) +
        ' <span class="tagchip self">Candidate’s own money / loans</span></div>' + amt + '</div>';
    }
    if (line.isAggregate) {
      return '<div class="crow plain"' + namesAttr(line) + '><div class="who">' + esc(line.name) + '</div>' + amt + '</div>';
    }
    return '<button class="crow funder-row" type="button" data-funder="' + esc(line.parent_id) + '"' + namesAttr(line) + '>' +
      '<div class="who">' + esc(line.name) + ' ' + tagsHtml(line.industries, line.flags) +
      // M5 (OC-E3, ratified): the giver stays a named, clickable donor and carries the chip.
      (line.ownCommittee ? ' <span class="tagchip owncmte">From the candidate’s other committee</span>' : '') + (line.inKindShare >= 0.999 ? ' <span class="tagchip inkind">in-kind</span>' : (line.inKindShare > 0 ? ' <span class="tagchip inkind">partly in-kind</span>' : '')) + '</div>' + amt + '</button>';
  }

  // Contributor drill-down panel (collapsed; app toggles .open). Top 25 real
  // donors, then a "Show all N donors" toggle revealing the FULL remainder inline
  // (mirrors the council embed's single show-all toggle) — every remainder row is
  // a real, clickable donorRow. The small-dollar aggregate is a labeled,
  // non-clickable line pinned at the bottom. All rows (top + remainder + aggregate
  // + self) are in the DOM, so they sum EXACTLY to the contributions headline.
  // Ruling 74a/76b: small gifts are not a donor (PS-96). The panel states them as one labelled,
  // non-clickable line pinned at the bottom, and its total counts them, so the lines still sum to
  // the bar's figure.
  var SMALL_GIFTS_NOTE = 'Gifts of $150 or less in a reporting period, which Illinois reports as one total, not by donor.';
  function smallGiftsRow(sg) {
    return '<div class="crow plain smallgift"><div class="who">Small gifts (unitemized) ' +
      '<span class="tagchip">' + plural(sg.reports, 'report', 'reports') + '</span></div>' +
      '<div class="amt">' + money(sg.total) + '</div></div>';
  }
  function contributorPanel(cd, id, sg) {
    var rest = [], agg = [], realCount = 0, t;   // N counts REAL donors only (excl. self + small-dollar)
    for (t = 0; t < cd.lines.length; t++) {
      var l = cd.lines[t];
      if (l.isAggregate) { agg.push(l); continue; }
      rest.push(l);
      if (!l.isSelf) realCount++;
    }
    var LIMIT = 25, top = '';
    for (t = 0; t < Math.min(LIMIT, rest.length); t++) top += donorRow(rest[t]);
    var moreHtml = '';
    if (rest.length > LIMIT) {
      var moreRows = ''; for (t = LIMIT; t < rest.length; t++) moreRows += donorRow(rest[t]);
      var mid = id + '-more';
      moreHtml = '<button class="show-more" type="button" aria-expanded="false" aria-controls="' + mid + '">' +
        '<span class="caret" aria-hidden="true">▸</span> Show all ' + realCount + ' donors</button>' +
        '<div class="contrib tall" id="' + mid + '"><div class="contrib-inner bare">' + moreRows + '</div></div>';
    }
    var aggHtml = ''; for (t = 0; t < agg.length; t++) aggHtml += donorRow(agg[t]);
    return '<div class="contrib" id="' + id + '"><div class="contrib-inner">' +
      '<p class="contrib-h">Who gave to this campaign · ' + money(round2r(cd.total + (sg && sg.total > 0 ? sg.total : 0))) + ' total</p>' +
      (realCount > 8 ? '<input class="donor-search" type="search" placeholder="Search donors…" aria-label="Search donors" data-donor-search>' : '') +
      top + moreHtml + aggHtml + (sg && sg.total > 0 ? smallGiftsRow(sg) : '') +
      '<p class="contrib-note">Rolled up by affiliation; lines sum to the contributions figure. Click a donor to see ' +
      'their full footprint. Every itemized contribution in the SBE filings is listed individually.' +
      (sg && sg.total > 0 ? ' Small gifts: ' + SMALL_GIFTS_NOTE : '') + '</p></div></div>';
  }

  // IE drill-down — THREE explicit tiers so a funder never reads as a direct
  // opponent/supporter:
  //   Tier 1 (this panel): the IE COMMITTEE(s) that spent for/against — amount,
  //     stance, Sunshine. NOT the funders.
  //   Tier 2 (click a committee): that committee's second-hop funders (dues
  //     excluded), with explicit "gave this committee over time, not this race"
  //     framing and a plain-language identity line.
  //   Tier 3 (click a funder): the donor-footprint modal (app opens it).
  function iePanel(detail, candName, id) {
    var verb = detail.stance === 'oppose' ? 'against' : 'for';
    var verbing = detail.stance === 'oppose' ? 'opposing' : 'supporting';
    var committees = detail.spenders.map(function (s, idx) {
      var t2 = id + '-' + idx;
      var sun = s.sunshineUrl ? ' <a class="paclink" href="' + esc(s.sunshineUrl) +
        '" target="_blank" rel="noopener">Illinois Sunshine ↗</a>' : '';
      var names = s.topFunders.map(function (f) { return esc(f.name); });
      var primarily = names.length ? ('Funded primarily by ' + names.join(', ') + '.') : 'No outside funding recorded.';
      var fLimit = 10, frows = '';
      for (var i = 0; i < Math.min(fLimit, s.funders.length); i++) frows += donorRow(s.funders[i]);  // shared donor-row path
      var more = '';
      if (s.funders.length > fLimit) {        // expandable tail (same as the contributor "show all")
        var moreRows = ''; for (var j = fLimit; j < s.funders.length; j++) moreRows += donorRow(s.funders[j]);
        var fid = t2 + '-f';
        more = '<button class="show-more" type="button" aria-expanded="false" aria-controls="' + fid + '">' +
          '<span class="caret" aria-hidden="true">▸</span> Show all ' + s.funders.length + ' funders</button>' +
          '<div class="contrib tall" id="' + fid + '"><div class="contrib-inner bare">' + moreRows + '</div></div>';
      }
      var cn = ieNaming(s.committeeName, s.topFunders.map(function (f) { return f.name; }));   // ruling 10: ieNaming escapes; `names` is already escaped
      return '<div class="ie-cmte"><div class="ie-cmte-head">' +
        '<button class="ie-cmte-toggle" type="button" aria-expanded="false" aria-controls="' + t2 + '">' +
        '<span class="caret" aria-hidden="true">▸</span> <b>' + money(s.amount) + ' ' + verb + '</b> ' + verbing + ' ' +
        esc(candName) + ' · <span class="ie-pac-tag">IE PAC</span> ' + cn.primary +
        ((s.industryTags && s.industryTags.length) ? ' ' + s.industryTags.map(function (tg) { return '<span class="tagchip ind">' + esc(prettyTag(tg)) + '</span>'; }).join('') : '') +
        (s.needsReview ? ' <span class="tagchip flag" title="match: ' + esc((s.matchMethods || []).join(', ')) + '">⚑ needs review</span>' : '') +
        '</button>' + sun + '</div>' +
        '<div class="contrib tier2" id="' + t2 + '"><div class="contrib-inner">' +
          '<p class="ie-lead">' + primarily + '</p>' +
          '<p class="contrib-note framing">Amounts below are what each donor gave <b>this committee</b> over time — ' +
          'not money spent on this race.</p>' +
          '<p class="contrib-h">Who funds this committee · ' + money(s.funderTotal) + ' from ' +
          plural(s.funderCount, 'funder', 'funders') + ' (dues excluded)</p>' +
          '<p class="contrib-note basis-note">Total since the 2011 city council term</p>' +   // string 1 (PS-93 basis label)
          (s.funderCount === 0 ? '<p class="contrib-note">No contributions in the cycles this tool covers.</p>' : '') +   // string 2
          frows + more +
        '</div></div></div>';
    }).join('');
    return '<div class="contrib" id="' + id + '"><div class="contrib-inner">' +
      '<p class="contrib-h">Outside spending ' + verbing + ' ' + esc(candName) + '</p>' +
      '<p class="contrib-note">Independent-expenditure committees — outside groups not coordinated with the campaign. ' +
      'Click a committee to see who funds it.</p>' + committees + '</div></div>';
  }

  // X-1: one itemized direct-contribution row. Date is formatted when present; a
  // null-dated (aggregate) row shows ONLY its year — never a fabricated month/day,
  // which would assert precision the filing doesn't have.
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtRowDate(r) {
    if (!r.date) return r.year ? String(r.year) : '—';
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(r.date);
    if (!m) return r.year ? String(r.year) : esc(r.date);
    return (MONTHS[(+m[2]) - 1] || '') + ' ' + (+m[3]) + ', ' + m[1];
  }
  // Per-row label chips — DIRECT-stream vocabulary only. No stance, no support/oppose,
  // no IE framing (these rows are direct contributions regardless of recipient kind).
  function itemChips(r) {
    var out = '';
    if (r.is_self) out += '<span class="ichip self">self-funding</span>';
    if (r.is_own_committee) out += '<span class="ichip owncmte">candidate’s other committee</span>';   // M5 (OC-E5)
    if (r.is_loan) out += '<span class="ichip loan">loan · not a gift</span>';
    if (r.is_in_kind) out += '<span class="ichip inkind">in-kind' + (r.in_kind_description ? ' · ' + esc(r.in_kind_description) : '') + '</span>';
    if (r.is_aggregate) out += '<span class="ichip agg">aggregate of ' + esc(String(r.contribution_count || '?')) + '</span>';
    return out;
  }

  // Tier 3 — donor-footprint modal (app mounts/unmounts it). Election-scoped.
  // Committee rows show the committee NAME, never the bare id: candidate
  // committees use their real name; placeholder IE PACs use the identity
  // treatment ("Funded primarily by …"). Each row is clickable -> committee profile.
  function renderFunderModal(fp) {
    var rowOf = function (x) {   // DESIGN-1c: one committee row; the rows are grouped by the recipient's office below
      var who;
      if (x.kind === 'ie') { var nm = ieNaming(x.label, x.ieIdentity); who = nm.primary + ' <span class="kind ie">IE PAC</span>' + (nm.subtitle ? '<div class="sub">' + nm.subtitle + '</div>' : ''); }
      else if (x.kind === 'candidate') { who = esc(x.label) + ' <span class="kind cand">candidate</span>'; }
      else { who = esc(x.label) + ' <span class="kind">committee</span>'; }
      // Committee button — UNCHANGED. It alone carries data-committee -> modalNav -> openCommittee.
      var btn = '<button class="crow funder-row" type="button" data-committee="' + esc(x.committee_id) + '">' +
        '<div class="who">' + who + '</div>' +
        '<div class="amt">' + money(x.total) + ' <span class="n">· ' + plural(x.count, 'gift', 'gifts') + '</span></div></button>';
      // X-1: itemized rows render as a SIBLING after the button, never a child. They carry
      // NO data-committee, so a click on a row can never enter the committee-navigate path.
      var items = (x.rows || []).map(function (r) { return '<div class="ipg-item"><div class="ileft"><span class="idate">' + esc(fmtRowDate(r)) + '</span>' +
          '<span class="ichips">' + itemChips(r) + '</span></div><div class="iamt">' + money(r.amount) + '</div></div>'; }).join('');
      return btn + (items ? '<div class="ipg-items">' + items + '</div>' : '');
    };
    // DESIGN-1c (Ishan, 2026-09-26): the footprint spans every office the tools cover, so rows are grouped by the recipient's office — this page's office first — with a subtotal per group; IE and other committees last.
    var OFF = { alderperson: 'City Council', school_board_member: 'School Board', school_board_president: 'School Board', mayor: 'Mayor', city_clerk: 'City Clerk', city_treasurer: 'City Treasurer' };
    var PAGE = ({ city_council: 'City Council', school_board: 'School Board', mayor: 'Mayor' })[fp.office] || null;
    var groupOf = function (x) { return x.kind === 'ie' ? 'Independent-expenditure committees' : (x.kind === 'candidate' ? (OFF[x.office] || 'Other offices') : 'Other committees'); };
    var order = [PAGE, 'City Council', 'School Board', 'Mayor', 'City Clerk', 'City Treasurer', 'Other offices', 'Independent-expenditure committees', 'Other committees'].filter(function (g, i, a) { return !!g && a.indexOf(g) === i; });
    var groups = {}; fp.committees.forEach(function (x) { var g = groupOf(x), gg = groups[g] || (groups[g] = { total: 0, html: '' }); gg.total += (x.total || 0); gg.html += rowOf(x); });
    var rows = order.filter(function (g) { return !!groups[g]; }).map(function (g) { return '<div class="fgroup"><div class="contrib-h fgroup-h"><span>' + esc(g) + (g === PAGE ? ' · this page' : '') + '</span><span class="fgroup-amt">' + money(groups[g].total) + '</span></div>' + groups[g].html + '</div>'; }).join('') || '<p class="contrib-note">No election giving recorded.</p>';
    // Four stat cards (E-2/E-3) + chronological cycle line (pre-YYYY first).
    var stat = function (num, lab) { return '<div class="elect-stat"><div class="num">' + num + '</div><div class="lab">' + lab + '</div></div>'; };
    var cyc = fp.cycles || [];
    var statgrid = '<div class="elect-statgrid">' + stat(money(fp.total), 'Total given') +
      stat(fp.count, 'Committees funded') + stat(fp.contributionsCount || 0, 'Contributions') +
      stat(cyc.length, 'Cycles') + '</div>';
    var cycLine = cyc.length ? '<p class="browse-counts" style="margin:-8px 0 14px">Cycles: ' + cyc.map(esc).join(' · ') + '</p>' : '';
    // Affiliated-entity rollup card (E-2): single-stream sum, firewall-clean. Always shows
    // the per-entity breakdown with PARENT / ALTERNATE NAME role pills + the disclaimer.
    var rc = '';
    if (fp.rollup) {
      var rl = fp.rollup;
      var roleLabel = function (r) { return ({ parent: 'Parent', 'alt-name': 'Alternate name', 'affiliated-pac': 'Affiliated PAC', subsidiary: 'Subsidiary', related: 'Related' })[r] || r; };
      var mem = rl.members.map(function (m) {
        return '<div class="elect-rollup-member"><div><span class="elect-rollup-name">' + esc(m.name) + '</span>' +
          ' <span class="elect-rollup-role role-' + esc(m.role) + '">' + esc(roleLabel(m.role)) + '</span></div>' +
          '<div class="elect-rollup-amt">' + money(m.amount) + '</div></div>';
      }).join('');
      rc = '<div class="elect-rollup">' +
        '<div class="elect-rollup-kicker">Rollup · ' + esc(rl.relationship) + '</div>' +
        '<div class="elect-rollup-total">' + money(rl.total) + '</div>' +
        '<div class="elect-rollup-sub">combined across ' + rl.entities + ' affiliated ' + (rl.entities === 1 ? 'entity' : 'entities') + '</div>' +
        '<div class="elect-rollup-members">' + mem + '</div>' +
        '<div class="elect-rollup-note">Each entity stays a distinct, source-traceable donor; the total is their sum, not a merged record.</div>' +
        '</div>';
    }
    var wA = fp.win ? (' data-win-start="' + esc(fp.win.start || '') + '" data-win-end="' + esc(fp.win.end || '') + '"') : '';
    // F-1 (rulings 128-3, 131-1): on an office file the pop-up holds this office's giving only,
    // and each other office the donor gave to in the same window is one line with its total and
    // a link. The council and school-board lines open the donor on that office's page
    // (?donor=); the mayoral line opens the published mayoral report (/mayor is a pointer
    // page, 119a). fp.otherOffices is null on the full file, and the pop-up is unchanged there.
    var sliced = Array.isArray(fp.otherOffices);
    var OTHER = { city_council: { label: 'City Council candidates', href: '/city-council', page: 'the City Council page' },
      school_board: { label: 'School Board candidates', href: '/school-board-elections', page: 'the School Board page' },
      mayor: { label: 'Mayoral candidates', href: '/who-is-funding-the-27-mayoral-race', page: 'our mayoral report', report: true } };
    var others = sliced ? fp.otherOffices.map(function (o) {
      var t = OTHER[o.office]; if (!t) return '';
      var href = t.report ? t.href : (t.href + '?donor=' + encodeURIComponent(fp.parent_id));
      return '<div class="ipg-other-office"><span>Also gave <b>' + money(o.total) + '</b> to ' + esc(t.label) + '.</span> ' +
        '<a href="' + esc(href) + '">' + (t.report ? 'See ' : 'Open on ') + esc(t.page) + ' →</a></div>';
    }).join('') : '';
    var othersBlock = others ? '<div class="ipg-other-offices"><div class="contrib-h"><span>Other offices, same election window</span></div>' + others + '</div>' : '';
    var note = sliced
      ? ('Everything <b>' + esc(fp.name) + '</b> has given within this election window to ' + esc(PAGE || 'this page\'s') +
         ' candidates, and to independent-expenditure committees that have spent on this page\'s races' + (fp.win ? ' in this election' : '') +
         '. Giving to other offices is listed below, by office.')
      : ('Everything <b>' + esc(fp.name) + '</b> has given within this election window, across every office ' +
      'these tools cover — direct contributions and money into independent-expenditure committees, grouped by the office ' +
      'of the recipient — ' + (fp.win ? FOOTPRINT_SCOPE_ELECTION : FOOTPRINT_SCOPE_OFFICE));
    return '<div class="ipg-modal-overlay" data-modal-overlay' + wA + '><div class="ipg-modal" role="dialog" aria-modal="true" aria-label="Donor footprint">' +
      '<button class="ipg-modal-close" type="button" data-modal-close aria-label="Close">×</button>' +
      '<div class="modal-kicker">Donor footprint · this election only</div>' +
      '<div class="modal-name">' + esc(fp.name) + '</div>' +
      '<div class="modal-tags">' + tagsHtml(fp.industries, fp.flags, fp.industryTags) + '</div>' +
      '<p class="modal-note">' + note + '</p>' +
      statgrid + cycLine + rc +
      '<div class="modal-summary">' + money(fp.total) + ' across ' + plural(fp.count, 'recipient', 'recipients') + '</div>' +
      rows + othersBlock +
      '<p class="contrib-note">Direct contributions only — independent spending isn\'t shown here.</p>' +
      '</div></div>';
  }

  // Committee-profile modal — bidirectional with the donor footprint. Same modal
  // system (app mounts/closes it the same way). Its funder/contributor rows are
  // donorRows (clickable back into a footprint).
  function renderCommitteeProfile(p) {
    var sun = p.sunshineUrl ? ' <a class="paclink" href="' + esc(p.sunshineUrl) + '" target="_blank" rel="noopener">Illinois Sunshine ↗</a>' : '';
    var head, summary, spent = '';
    if (p.isIE) {
      var idy = (p.identity && p.identity.length) ? ('Funded primarily by ' + p.identity.map(esc).join(', ') + '. ') : '';
      head = '<div class="modal-kicker">Independent-expenditure committee · this election</div>' +
        '<div class="modal-name"><span class="ie-pac-tag">IE PAC</span> ' + ieNaming(p.name, p.identity).primary + '</div>' +
        '<p class="modal-note">' + idy + 'Independent spending is made without coordinating with any candidate.' + sun + '</p>';
      // IE summary boxes (E-3), council parity. FIREWALL: Spent to support and Spent to oppose
      // are SEPARATE boxes — never fused. "Total independent spend" is this ONE committee's own
      // outflow (support + oppose; IE committees make no direct contributions), the single-stream
      // own-spend total council shows — NOT a per-candidate or cross-stream sum.
      var ieStat = function (num, lab) { return '<div class="elect-stat"><div class="num">' + num + '</div><div class="lab">' + lab + '</div></div>'; };
      var tset = {}; (p.targets || []).forEach(function (t) { tset[t.candidate_id || ('n:' + t.name)] = 1; });
      var nTargets = Object.keys(tset).length;
      summary = '<div class="elect-statgrid">' +
        ieStat(money(p.total), 'Total independent spend') +
        ieStat(money(p.support), 'Spent to support') +
        ieStat(money(p.oppose), 'Spent to oppose') +
        ieStat(nTargets, nTargets === 1 ? 'Candidate targeted' : 'Candidates targeted') +
        '</div>';
      spent = '<p class="contrib-h">What it spent on</p>' +
        '<p class="contrib-note">Each line is one candidate in one election. Support and opposition are ' +
        'separate streams, never summed; the election label keeps a past-race spend from reading as this race.</p>' +
        (p.targets.length ? p.targets.map(function (t) {
        var bits = [];
        if (t.support) bits.push('<span style="color:var(--sage)">' + money(t.support) + ' for</span>');
        if (t.oppose) bits.push('<span style="color:var(--coral)">' + money(t.oppose) + ' against</span>');
        var lab = t.electionLabel || t.raceLabel;
        var rev = t.needsReview ? ' <span class="tagchip flag" title="match: ' + esc((t.matchMethods || []).join(', ')) + '">⚑ needs review</span>' : '';
        // X-1b: itemized IE rows nest as a SIBLING after this target's .crow (never a child;
        // no navigation data-attr). The whole block is ONE stance — the target sits on one side
        // of the for/against line — so it gets that stance's color. No committee-wide sort:
        // rows are ordered within this single-stance group only, never interleaved with the
        // other stance (the firewall the X-1b probe identified).
        var st = (t.rows && t.rows.length) ? t.rows[0].stance : (t.oppose > 0 ? 'oppose' : 'support');
        var items = (t.rows || []).map(function (r) {
          var rrev = r.needs_review ? ' <span class="tagchip flag" title="match: ' + esc(r.match_method || '') + '">⚑ needs review</span>' : '';
          return '<div class="ie-item">' +
            '<div class="ileft"><span class="idate">' + esc(fmtRowDate(r)) + '</span>' +
            (r.purpose ? '<span class="ipurpose">· ' + esc(r.purpose) + '</span>' : '') + rrev + '</div>' +
            '<div class="iamt">' + money(r.amount) + '</div></div>';
        }).join('');
        return '<div class="crow"><div class="who">' + esc(t.name) +
          (lab ? ' <span class="muted">· ' + esc(lab) + '</span>' : '') + rev + '</div>' +
          '<div class="amt">' + bits.join(' · ') + '</div></div>' +
          (items ? '<div class="ie-items ' + st + '">' + items + '</div>' : '');
      }).join('') : '<p class="contrib-note">No itemized spending recorded.</p>');
    } else {
      head = '<div class="modal-kicker">Campaign committee · this election</div>' +
        '<div class="modal-name">' + esc(p.name) + '</div>' +
        '<p class="modal-note">Campaign committee' + (p.candidateName ? ' for <b>' + esc(p.candidateName) + '</b>' : '') +
        (p.raceLabel ? ' — ' + esc(p.raceLabel) : '') + '.' + sun + '</p>';
      summary = '<div class="modal-summary">' + money(p.raised) + ' raised</div>' + otherReceiptsLine(p.otherReceipts) +   // M2
        (p.smallGifts && p.smallGifts.total > 0 ? '<p class="sgline">Raised includes small gifts (unitemized): <b>' + money(p.smallGifts.total) + '</b></p>' : '');   // 74a
    }
    var label = p.isIE
      ? ('Who funds this committee · ' + money(p.funderTotal) + ' from ' + plural(p.funderCount, 'funder', 'funders') + ' (dues excluded)')
      : ('Contributors · ' + money(p.funderTotal) + ' from ' + plural(p.funderCount, 'donor', 'donors'));
    // PS-93 basis label (string 1) on the IE-kind lifetime figure; candidate-kind funder
    // lines are click-context-windowed, so the basis is the window and needs no label.
    var basis = p.isIE ? '<p class="contrib-note basis-note">Total since the 2011 city council term</p>' : '';
    // String 2 (E3): an empty funder set renders the ratified state, never a bare region —
    // and the identity claim is already structurally absent (built from this same list).
    var emptyF = p.isIE && p.funderCount === 0 ? '<p class="contrib-note">No contributions in the cycles this tool covers.</p>' : '';
    var fl = p.funders.slice(0, 30), funders = '';
    for (var i = 0; i < fl.length; i++) funders += donorRow(fl[i]);
    var moreF = p.funders.length > 30 ? '<p class="contrib-note">+ ' + (p.funders.length - 30) + ' more</p>' : '';
    var wA = p.win ? (' data-win-start="' + esc(p.win.start || '') + '" data-win-end="' + esc(p.win.end || '') + '"') : '';
    return '<div class="ipg-modal-overlay" data-modal-overlay' + wA + '><div class="ipg-modal" role="dialog" aria-modal="true" aria-label="Committee profile">' +
      '<button class="ipg-modal-close" type="button" data-modal-close aria-label="Close">×</button>' +
      head + summary + spent + '<p class="contrib-h" style="margin-top:14px">' + label + '</p>' + basis + emptyF + funders + moreF + '</div></div>';
  }

  // Person surface (P1D-PERSON) — the third modal content type. Frame = the person's member
  // candidacies (PS-89): every member renders, money or not; each section's money is
  // window-scoped to ITS OWN election (the VM guarantees it). Deliberately carries NO
  // [data-win-*] attributes and is mounted on <body> by the app — a person modal never
  // inherits the window of the card it was opened from (PS-89's exemption, structural).
  // IE renders in its OWN component below the member sections (PS-90's banked form, shipped
  // by P1-E B under PS-141): never inside a member section, never in a shared total, one row
  // per member election, support and opposition side by side and never summed. No row
  // carries a [data-win-*] attribute: the modal carries none anywhere (PS-89, asserted by
  // [PERSON/EQ]), so a committee opened from a row shows its full profile. Every state is
  // visible by default, never pointer-revealed (SCOPE-UI B6 / the jsdom lesson).
  function renderPersonModal(vm) {
    var stat = function (num, lab) { return '<div class="elect-stat"><div class="num">' + num + '</div><div class="lab">' + lab + '</div></div>'; };
    var sections = vm.sections.map(function (s) {
      // Strings 1/2 (ratified pattern; the race identity slot is the district where one
      // exists, else the race code — President is citywide, no district).
      var noun = PERSON_ELECTION_NOUN[s.officeType] || PERSON_ELECTION_NOUN.school_board;
      var head = '<p class="contrib-h person-member-h">' + esc(s.year) + ' ' + noun + ' — ' + esc(s.raceLabel) + '</p>';
      var body;
      if (s.contributions.count > 0) {
        body = '<div class="elect-statgrid person-member-figs">' +
          stat(money(s.contributions.total), 'Direct contributions') +
          stat(s.contributions.count, s.contributions.count === 1 ? 'contribution' : 'contributions') + '</div>' +
          ownMoneyLine(s.contributions);   // M5 (OC-E6): the card's sentence
      } else {
        body = '<p class="committee person-no-money">No itemized contributions reported for this election.</p>';   // string 3
      }
      body += otherReceiptsLine(s.otherReceipts);   // M2
      var qual = s.qualifier ? '<p class="committee prior-note">' + esc(s.qualifier) + '</p>' : '';   // string 5: verbatim, no wrapper
      return '<div class="person-member">' + head + body + qual + '</div>';
    }).join('');
    var committeeLine = (vm.committee && vm.committee.name)
      ? '<p class="committee">Committee: ' + esc(vm.committee.name) +
        (vm.committee.sunshineUrl ? ' · <a href="' + esc(vm.committee.sunshineUrl) + '" target="_blank" rel="noopener">Illinois Sunshine ↗</a>' : '') + '</p>'
      : '';
    var ieRows = (vm.ieByElection || []).map(function (e) {
      var noun = PERSON_ELECTION_NOUN[e.officeType] || PERSON_ELECTION_NOUN.school_board;
      var head = '<p class="contrib-h person-member-h">' + esc(e.year) + ' ' + noun + ' — ' + esc(e.raceLabel) + '</p>';
      var any = e.support.spenders.length || e.oppose.spenders.length;
      var rows = function (d, verb) {
        return d.spenders.map(function (sp) {
          return '<button class="crow funder-row person-ie-cmte" type="button" data-committee="' + esc(sp.spender_committee_id) + '">' +
            '<div class="who">' + esc(sp.committeeName) + ' <span class="kind ie">IE PAC</span>' +
            (sp.needsReview ? ' <span class="tagchip flag">⚑ needs review</span>' : '') + '</div>' +
            '<div class="amt">' + money(sp.amount) + ' <span class="n">' + verb + '</span></div></button>';
        }).join('');
      };
      var body = any
        ? '<div class="elect-statgrid person-ie-figs">' + stat(money(e.support.total), 'Independent support') +
          stat(money(e.oppose.total), 'Independent opposition') + '</div>' + rows(e.support, 'for') + rows(e.oppose, 'against')
        : '<p class="committee person-ie-none">No independent expenditures reported for this election.</p>';
      return '<div class="person-ie-row">' + head + body + '</div>';
    }).join('');
    var ieBlock = '<div class="person-ie"><p class="contrib-h person-ie-h">Independent expenditures</p>' +
      '<p class="contrib-note">Spending by outside groups for or against this candidate, reported by those groups and ' +
      'not coordinated with the campaign. Shown by election, never added to contributions or across elections.</p>' +
      ieRows + '</div>';
    var oow = vm.hasOutOfWindow
      ? '<p class="committee person-oow">This committee also received contributions outside this election\'s window.</p>'   // string 11 (ratified byte-form: straight apostrophe)
      : '';
    return '<div class="ipg-modal-overlay" data-modal-overlay><div class="ipg-modal" role="dialog" aria-modal="true" aria-label="Candidate across elections">' +
      '<button class="ipg-modal-close" type="button" data-modal-close aria-label="Close">×</button>' +
      '<div class="modal-name">' + esc(vm.displayName) + '</div>' +
      committeeLine +
      '<div class="elect-statgrid person-career">' + stat(money(vm.careerTotal), 'Total direct contributions') + '</div>' +   // string 12 + D14
      sections + oow + ieBlock +
      '<p class="caption">Independent expenditures are reported separately and are not included in these totals.</p>' +   // string 6
      '</div></div>';
  }

  // String 7 (ratified): the unresolvable-person-id boot state — an explicit modal state,
  // never a bare empty region (SCOPE-UI B6 pattern).
  function renderPersonMissing() {
    return '<div class="ipg-modal-overlay" data-modal-overlay><div class="ipg-modal" role="dialog" aria-modal="true" aria-label="Person not found">' +
      '<button class="ipg-modal-close" type="button" data-modal-close aria-label="Close">×</button>' +
      '<p class="committee person-missing">No person matches this link.</p></div></div>';
  }

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  // HALT-P1-B: the 2024 CBOE-native RESULT axis renders as its own pill (separate from the
  // filing-lifecycle status), with a write-in marker carried BESIDE the base result, never
  // fused. Copy lives here (presentation) keyed by the data-side enum (data carries semantics).
  var RESULT_LABEL = { elected: 'Elected', defeated: 'Defeated', withdrawn: 'Withdrawn', removed: 'Removed', challenged: 'Challenged' };
  var BALLOT_LABEL = { withdrawn: 'Withdrawn', removed: 'Removed from ballot', not_filed: 'Did not file' };   // 168-1a/2a: not_filed  // DESIGN-1b: the 2026 ballot-lifecycle axis (ballot_status, HALT-Q2R); challenged renders nothing (Ishan, 2026-09-26)
  // 168-3a (ratified 2026-10-26): the note inside the "Not on the ballot" section.
  var OFF_BALLOT_NOTE = 'These candidates are not on the February 23, 2027 ballot: they did not file nominating papers ' +
    'with the Chicago Board of Election Commissioners, or were removed after filing. Their committees’ money stays on the record.';
  var CHALLENGED_TITLE = 'Ballot petitions challenged; objection sustained before certification';
  function statusPill(c) {
    var k = c.result ? c.result : ((c.ballotStatus && BALLOT_LABEL[c.ballotStatus]) ? c.ballotStatus : null);
    if (!k) return '';
    return '<span class="chip-status s-' + esc(k) + '">' + esc(c.result ? (RESULT_LABEL[k] || k) : BALLOT_LABEL[k]) + '</span>' +
      (c.writeIn ? '<span class="chip-status wi">Write-in</span>' : '');
  }
  // Always-visible explainer for a result that needs one (challenged). Replaces a native
  // `title` tooltip, which was undiscoverable on hover — the explainer renders inline so it
  // always does its work (Ishan's ruling: keep the label CBOE-native, let the explainer carry
  // the meaning). Keyed by result; only `challenged` has one today.
  var RESULT_NOTE = { challenged: CHALLENGED_TITLE };
  function resultNote(c) {
    var s = c.result && RESULT_NOTE[c.result];
    return s ? '<p class="result-note">' + esc(s) + '</p>' : '';
  }
  // Finance facet copy, keyed by the data-side finance_facet enum. committee_receipts
  // needs no line (the committee + bars render the money). The on_current_record pointer
  // string is RETIRED (P1D-PERSON D8, per the SCOPE-UI B7 retirement condition): the alias
  // is live — its card carries the person affordance instead (see pendingCard).
  var FINANCE_FACET = {
    committee_no_itemized: 'No itemized contributions reported.',
    no_committee: 'No campaign committee on file with the Illinois State Board of Elections.',
    // BAL-174a (ratified as written, 2026-10-29): a 2027 filer whose committee carries an earlier
    // candidacy's receipts and stays on that candidacy (Andre Smith, 39705, 2024 D6).
    committee_elsewhere: 'This candidate’s committee is shown with their 2024 school board candidacy.'
  };
  function facetLine(c) {
    var s = FINANCE_FACET[c.financeFacet];
    return s ? '<p class="committee facet-' + esc(c.financeFacet) + '">' + esc(s) + '</p>' : '';
  }
  // Person affordance (D4/D8): opens the person surface via the modal system. The button
  // carries ONLY data-person (one click never satisfies two dispatch paths). Its label is
  // string 13 (HALT-S13, ratified) — the arrow is part of the ratified text; the candidate
  // name is NOT composed in (it renders in the card header above; composing it would be an
  // accidental concatenation, not the ratified line).
  function personAffordance(c) {
    return '<p class="committee person-link"><button class="goto-link" type="button" data-person="' +
      esc(c.id) + '">Campaign finance for this candidate →</button></p>';
  }

  // M5 (OC-E1, ratified): the own-money sentence. It renders when the figures hold own money or
  // other-committee money. Those two parts appear only when above zero; "from other donors" is
  // always last and always printed, at $0 if need be. Each figure is rounded on its own. With no
  // other-committee money the sentence is, byte for byte, the one this replaced.
  // AUDIT-2 M2 (OR-E1): other receipts are stated on their own line under the bars, never inside a
  // figure. The card, the person surface and a campaign committee's pop-up call this.
  function otherReceiptsLine(o) {
    return (o && o.total > 0)
      ? '<p class="otherline">Other receipts, not counted above: <b>' + money(o.total) + '</b></p>' : '';
  }
  function ownMoneyLine(c) {
    var own = c.selfFunded || 0, oc = c.ownCommittee || 0, parts = [];
    if (!(own > 0) && !(oc > 0)) return '';
    if (own > 0) parts.push('<b>' + money(own) + '</b> is the candidate’s own money or loans');
    if (oc > 0) parts.push('<b>' + money(oc) + '</b> ' + (own > 0 ? '' : 'is ') + 'from the candidate’s other committee');
    parts.push('<b>' + money(c.thirdParty) + '</b> from other donors');
    return '<p class="selfline">' + parts.join(' · ') + '</p>';
  }

  function round2r(x) { return Math.round(x * 100) / 100; }
  // Ruling 76b (1): the small-gifts tile, on every card with finance data.
  function smallGiftsTile(sg) {
    var s = sg || { total: 0, share: null };
    var share = (s.share != null) ? ' · ' + Math.round(s.share * 100) + '% of individual giving' : '';
    return '<p class="smallgifts"><span class="sg-k">Small gifts (unitemized)</span>' +
      '<span class="sg-v">' + money(s.total || 0) + '</span><span class="sg-s">' + share + '</span>' +
      '<span class="sg-note">' + SMALL_GIFTS_NOTE + '</span></p>';
  }
  function card(c, scale, idPrefix) {
    var f = c.figures;
    var sg = f.smallGifts || { total: 0, reports: 0, share: null };
    var raisedAll = (f.raised != null) ? f.raised : f.contributions.total;   // 74a: Raised counts small gifts
    var mostlySelf = raisedAll > 0 && (f.contributions.selfFunded / raisedAll) >= 0.5;
    var chips = (c.incumbent ? '<span class="chip-inc">Incumbent</span>' : '') +
      statusPill(c) +
      (mostlySelf ? '<span class="chip-self">Mostly self-funded</span>' : '');
    var base = (idPrefix || 'd-') + esc(c.slug);   // raceView passes nothing -> 'd-' (byte-identical); grouped passes 'g-'
    var hasSup = f.independentSupport > 0, hasOpp = f.independentOpposition > 0;
    var contribBar = bar('From contributors',
      [{ cls: 'third', v: f.contributions.thirdParty }, { cls: 'owncmte', v: f.contributions.ownCommittee || 0 },
       { cls: 'self', v: f.contributions.selfFunded },   // M5 (OC-E2): the other-committee segment sits between
       { cls: 'small', v: sg.total || 0 }],   // 76b: small gifts last, so PS-142's order stands
      plural(f.contributions.count, 'contribution', 'contributions') + (sg.total > 0 ? ' + small gifts' : ''), scale, base + '-c');
    var contribPanel = contributorPanel(c.contributors, base + '-c', sg);
    var supportBar = bar('Independent support', [{ cls: 'support', v: f.independentSupport }],
      f.independentSupportCount ? plural(f.independentSupportCount, 'expenditure', 'expenditures') : '', scale, hasSup ? base + '-s' : null);
    var supportPanel = hasSup ? iePanel(c.ieSupportDetail, c.name, base + '-s') : '';
    var opposeBar = bar('Independent opposition', [{ cls: 'oppose', v: f.independentOpposition }],
      f.independentOppositionCount ? plural(f.independentOppositionCount, 'expenditure', 'expenditures') : '', scale, hasOpp ? base + '-o' : null);
    var opposePanel = hasOpp ? iePanel(c.ieOpposeDetail, c.name, base + '-o') : '';
    var selfLine = ownMoneyLine(f.contributions);
    var committeeLine = (c.committee && c.committee.name)
      ? '<p class="committee">Committee: ' + esc(c.committee.name) +
        (c.committee.sunshineUrl ? ' · <a href="' + esc(c.committee.sunshineUrl) + '" target="_blank" rel="noopener">Illinois Sunshine ↗</a>' : '') + '</p>'
      : '';
    // SCOPE-UI (F-1 ruled): the prior-run carriage, re-homed VERBATIM from the retired
    // toggle path — shipped label + qualifier text only, no new words, never dollars.
    // (The office-change provenance sentences were RETIRED at the by-person lane (D7):
    // they described the retired combined sum; the person-level facts they gestured at
    // render verbatim as qualifier text on the person surface.)
    var priorLine = (c.priorElection && c.priorElection.label)
      ? '<p class="committee prior-note">' + esc(c.priorElection.label) +
        (c.priorElection.qualifier ? ' · ' + esc(c.priorElection.qualifier) : '') + '</p>'
      : '';
    // M3 (PS-141): a card whose receipts were filed on the committee the candidate uses in a
    // later election says so, under the committee line (the figures are this race's window).
    var filedLine = c.filedNote
      ? '<p class="committee filed-note">These ' + esc(c.filedNote.year) + ' contributions were filed on this committee, ' +
        'which the candidate also uses for ' + esc(c.filedNote.under) + '.</p>' : '';
    // Person affordance (D4): on the returner card — the card that carries prior-run
    // context is exactly the card whose person spans elections. M3 (PS-141): a borrowed
    // card's person spans elections too, and keeps the affordance it carried as a pending card.
    var personLine = (c.priorElection || c.filedNote) ? personAffordance(c) : '';
    // FIX-1 (E1, ratified): receipts dated before the office's earliest window are stated as
    // their own line with the amount, never folded into a windowed figure.
    var preLine = c.preWindow
      ? '<p class="committee prewin">Raised before ' + esc(c.preWindow.year) + ' (outside this election): <b>' +
        money(c.preWindow.total) + '</b></p>' : '';
    return '<article class="card" id="cand-' + esc(c.slug) + '">' +
      '<div class="card-top"><h3 class="cand-name">' + esc(c.name) + '</h3>' + chips + '</div>' + resultNote(c) + committeeLine + filedLine + priorLine + personLine +
      '<div class="bars">' + contribBar + contribPanel + smallGiftsTile(sg) + supportBar + supportPanel + opposeBar + opposePanel + '</div>' + selfLine + otherReceiptsLine(f.otherReceipts) + preLine +
      '<p class="caption">Independent support and opposition are spending by outside groups, reported by those ' +
      'groups and not coordinated with the campaign. Figures are shown separately, never added together.</p></article>';
  }

  // M5 (OC-E2): the other-committee swatch shows only on a race view where a card has such money.
  function legend(withOwnCommittee, withSmall) {
    return '<div class="legend" aria-hidden="true">' +
      '<span><i class="sw third"></i>From other donors</span>' +
      (withSmall ? '<span><i class="sw small"></i>Small gifts (unitemized)</span>' : '') +
      (withOwnCommittee ? '<span><i class="sw owncmte"></i>From the candidate’s other committee</span>' : '') +
      '<span><i class="sw self"></i>Candidate’s own money / loans</span>' +
      '<span><i class="sw support"></i>Independent support</span>' +
      '<span><i class="sw oppose"></i>Independent opposition</span></div>';
  }

  function pendingCard(c) {
    // A committee-less card. For 2024 records an explicit finance_facet drives the ruled
    // copy (no-itemized / no-committee); the "still populating" fallback stays for its
    // legitimate use — a 2026 candidate whose committee is genuinely not yet identified
    // (no facet). on_current_record takes an EXPLICIT branch (D8): its ruled string is
    // retired and the person affordance renders in its place — without this branch the
    // deleted facet entry would fall through to the "still populating" line, false here.
    var fl = c.financeFacet === 'on_current_record' ? personAffordance(c) : facetLine(c);
    return '<article class="card"><div class="card-top"><h3 class="cand-name">' + esc(c.name) + '</h3>' +
      (c.incumbent ? '<span class="chip-inc">Incumbent</span>' : '') + statusPill(c) + '</div>' + resultNote(c) +
      (fl || '<p class="committee">Finance data still populating — committee not yet identified.</p>') + '</article>';
  }

  // Race view: head + vacating-incumbent note(s) + legend + candidate cards
  // (neutral order from the data layer; the three figures never summed).
  function renderRaceView(vm) {
    if (!vm) return '<div class="soon"><h2>Race not found</h2></div>';
    var vac = (vm.race.vacating || []).map(function (v) {
      return '<p class="vacating-note">↳ Current member <b>' + esc(v.name) + '</b> is running for ' +
        '<button class="goto-link" type="button" data-slug="' + esc(v.targetSlug) + '">' + esc(v.targetLabel) + ' →</button></p>';
    }).join('');
    // HALT-F2 + SCOPE-UI: every race's figures are scoped to its own election window,
    // and the meta label names that election ("all years" survives only as the defensive
    // no-election fallback, which no current race reaches).
    var metaYr = (/^(\d{4})-/.exec(vm.race.election_id || '') || [])[1];
    // 166-2c / 168-2a: off-ballot candidates leave the race's count, cards and scale, and render
    // in a collapsed "Not on the ballot" section at the foot of the race.
    // Council only (BAL-166 scope): the school board's 2026 removed candidates keep their in-line chip.
    var offOn = vm.race.office === 'alderperson';
    var off = offOn ? vm.candidates.filter(function (c) { return c.offBallot; }) : [];
    var allCands = vm.candidates;
    if (off.length) vm = { race: vm.race, cycle: vm.cycle, win: vm.win, candidates: vm.candidates.filter(function (c) { return !c.offBallot; }) };
    // BAL-169-1a: off-ballot cards draw on the filers' scale (set only by filers), and bar()
    // caps a fill at full width, so a larger off-ballot figure never stretches the filers' bars.
    function offHtmlAt(sc) {
      return off.length
        ? '<details class="offballot"><summary>Not on the ballot (' + off.length + ')</summary>' +
          '<p class="offballot-note">' + OFF_BALLOT_NOTE + '</p>' +
          off.map(function (c) { return c.hasFinance ? card(c, sc, 'x-') : pendingCard(c); }).join('') + '</details>'
        : '';
    }
    var meta = plural(vm.candidates.length, 'candidate', 'candidates') +
      (vm.cycle ? ' · cycle ' + esc(vm.cycle)
                : (!metaYr ? ' · all years' : ' · ' + esc(metaYr) + ' election'));
    var head = '<div class="race-head"><h2>' + esc(vm.race.label) + '</h2>' +
      '<span class="race-meta">' + meta + '</span></div>' + vac;

    if (!allCands.length) {
      return head + '<div class="soon"><h2>Field forming</h2>' +
        '<p>No candidate committees are processed for this race yet. Check back as the field fills in.</p></div>';
    }
    var live = vm.candidates.filter(function (c) { return c.hasFinance; });
    var offLive = off.filter(function (c) { return c.hasFinance; });
    var winAttrs = vm.win ? (' data-win-start="' + esc(vm.win.start || '') + '" data-win-end="' + esc(vm.win.end || '') + '"') : '';
    // Legend tests read every card drawn on the view, the section's included.
    var shown = live.concat(offLive);
    function legendFor() {
      return legend(shown.some(function (c) {
        return !!(c.figures && c.figures.contributions && c.figures.contributions.ownCommittee > 0);
      }), shown.some(function (c) { return !!(c.figures && c.figures.smallGifts && c.figures.smallGifts.total > 0); }));
    }
    // BAL-170-4a (ratified 2026-10-29): a ward whose every candidate is off the ballot says so,
    // above the Not on the ballot list.
    var allOff = off.length && !vm.candidates.length
      ? '<p class="field-note">No candidate in this ward is on the February 23, 2027 ballot.</p>' : '';
    if (!live.length && !offLive.length) return head + allOff + vm.candidates.map(pendingCard).join('') + offHtmlAt(1);
    if (!live.length) {
      // No filer has money but an off-ballot card does (ward 22 before ingest): keep the race's
      // window container, so pop-ups from that card stay scoped (F-3), and the legend for its bars.
      return '<div class="race-scope"' + winAttrs + '>' + head + allOff + legendFor() + '<div style="height:18px"></div>' +
        vm.candidates.map(pendingCard).join('') + offHtmlAt(1) + '</div>';
    }

    var scale = 1;
    for (var i = 0; i < vm.candidates.length; i++) {
      var f = vm.candidates[i].figures; if (!f) continue;
      scale = Math.max(scale, f.contributions.total + ((f.smallGifts && f.smallGifts.total) || 0), f.independentSupport, f.independentOpposition);
    }
    var anyPending = vm.candidates.some(function (c) { return !c.hasFinance; });
    var cards = vm.candidates.map(function (c) { return c.hasFinance ? card(c, scale) : pendingCard(c); }).join('');
    // SCOPE-UI (F-3 ruled): the race's election window rides the container, so funder /
    // committee modals opened from these cards stay scoped (winFromEl reads the nearest
    // [data-win-end] ancestor — the base path previously stamped nothing).
    return '<div class="race-scope"' + winAttrs + '>' + head +
      // The "field still being added" note describes a filling-in current race. A certified
      // 2024 race is a complete past field (every candidacy authored in one commit, each with
      // an explicit finance facet), so the note is suppressed there.
      // 168-5a: the 2027 council field is final (Ishan, 2026-10-26: people can only be removed now).
      (anyPending && vm.race.election_id !== '2024-school-board' && vm.race.office !== 'alderperson'
        ? '<p class="field-note">▸ <span><b>Field still being added.</b> Candidates with registered ' +
          'committees are shown; others appear as they file and finance is processed.</span></p>' : '') +
      smallGiftsCompare(live) +
      legendFor() +
      '<div style="height:18px"></div>' + cards + offHtmlAt(scale) + '</div>';
  }

  // Ruling 76b (3), as amended, and 84a (amended): within one contest only — the candidates on this
  // race view — and by DOLLARS of small gifts, largest first. Never across races, never a share.
  function smallGiftsCompare(live) {
    if (!live || live.length < 2) return '';
    // One row per person: a person with more than one committee card in the race (the mayoral
    // field) is one row, the sum of their cards, keyed on the card slug the person's cards share.
    var bySlug = {}, rows = [];
    live.forEach(function (c) {
      var v = (c.figures && c.figures.smallGifts && c.figures.smallGifts.total) || 0;
      if (bySlug[c.slug]) { bySlug[c.slug].v += v; return; }
      rows.push(bySlug[c.slug] = { name: c.name, v: v });
    });
    if (rows.length < 2) return '';
    rows.sort(function (a, b) { return (b.v - a.v) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
    var max = 0; rows.forEach(function (r) { if (r.v > max) max = r.v; });
    if (!(max > 0)) return '';
    return '<section class="sg-compare" aria-label="Small gifts in this race"><h3>Small gifts in this race</h3>' +
      rows.map(function (r) {
        return '<div class="sg-row"><span class="sg-name">' + esc(r.name) + '</span>' +
          '<div class="sg-track"><div class="sg-fill" style="width:' + (r.v / max * 100) + '%"></div></div>' +
          '<span class="sg-amt">' + money(r.v) + '</span></div>';
      }).join('') +
      '<p class="sg-note">' + SMALL_GIFTS_NOTE + ' Shown for this election’s window.</p></section>';
  }

  function renderComingSoon(label) {
    return '<div class="soon"><h2>' + esc(label) + ' — coming soon</h2>' +
      '<p>We’re adding candidates and campaign-finance data for this race. Check back as the field fills in.</p></div>';
  }

  // Office nav (sub-tabs) + race picker chips.
  function renderOfficeNav(omVM, activeSlug) {
    var groups = omVM.groups;
    var multi = groups.length > 1;
    var nav = '';
    if (multi) {
      nav = '<nav class="offices" role="tablist" aria-label="Office section">' + groups.map(function (g) {
        var sel = g.races.some(function (r) { return r.slug === activeSlug; });
        return '<button class="office" role="tab" data-group="' + esc(g.label) + '" aria-selected="' + sel + '">' +
          esc(g.label) + (g.races.length > 1 ? ' <span class="tag">' + g.races.length + ' seats</span>' : '') + '</button>';
      }).join('') + '</nav>';
    }
    // chips for the group that owns the active race (or the first group)
    var active = null;
    for (var gi = 0; gi < groups.length; gi++) if (groups[gi].races.some(function (r) { return r.slug === activeSlug; })) active = groups[gi];
    if (!active) active = groups[0] || { races: [] };
    var chips = active.races.map(function (r) {
      return '<button class="chip" data-status="' + (r.hasFinance ? 'live' : 'soon') + '" data-slug="' + esc(r.slug) + '" ' +
        'aria-pressed="' + (r.slug === activeSlug) + '">' + esc(r.code) + (r.hasFinance ? '' : ' · soon') + '</button>';
    }).join('');
    return nav + '<div class="districts" role="group" aria-label="Race">' + chips + '</div>' +
      // BAL-169-2a: the council field is final, so the "fill in as candidates file" note is dropped there.
      (active.races.length && active.races.every(function (r) { return r.office === 'alderperson'; }) ? '' :
      '<p class="picker-note">Races with processed campaign-finance data are live; the rest fill in as candidates file.</p>');
  }

  // Global election selector (SCOPE-UI): the ratified `{year} {body}` pills. Rendered
  // only when the office has two or more elections with window-table entries; municipal
  // pages (no window table, F4) render no selector and are unchanged.
  function selectorNav(sel) {
    if (!sel || !sel.options || sel.options.length < 2) return '';
    return '<div class="subnav elect-select" role="tablist" aria-label="Election">' + sel.options.map(function (o) {
      return '<button class="subtab" role="tab" data-election="' + esc(o.id) + '" aria-selected="' + (o.id === sel.active) + '">' + esc(o.label) + '</button>';
    }).join('') + '</div>';
  }

  function masthead(office, topView, dataThrough) {
    var m = MAST[office] || MAST.school_board;
    var isByrace = topView !== 'spend' && topView !== 'methodology';
    // 120b, 121b (2026-10-22): the FinTrack mark above the title, drawn for the teal masthead.
    return '<header class="masthead"><p class="track"><svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="10.5" fill="none" stroke="#EBDAC6" stroke-width="3.2"/><path d="M8.5 21.5 L12.5 16.5 L16.5 19.5 L27 6" fill="none" stroke="#044147" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 21.5 L12.5 16.5 L16.5 19.5 L27 6" fill="none" stroke="#F6EFE9" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Fin</b>Track</span></p><p class="eyebrow"><span class="box" aria-hidden="true"></span>' + esc(m.kicker) + '</p>' +
      '<h1>' + esc(m.h1) + '</h1><p class="lede">' + m.lede + '</p>' + dataThroughLine(office, dataThrough) +
      '<div class="topnav" role="tablist" aria-label="View">' +
      '<button role="tab" data-view="byrace" aria-selected="' + isByrace + '">By race</button>' +
      '<button role="tab" data-view="spend" aria-selected="' + (topView === 'spend') + '">Election spend</button>' +
      '<button role="tab" data-view="methodology" aria-selected="' + (topView === 'methodology') + '">Methodology</button></div></header>';
  }

  function footer() {
    return '<footer><h3>How to read this</h3>' +
      '<p>The three figures for each candidate — money from contributors, independent support, and independent ' +
      'opposition — are shown <strong>separately and never added together</strong>. Money a campaign raises goes to ' +
      'that campaign. Independent spending is made by outside groups; it is reported by the group that spent it, is ' +
      'not coordinated with the candidate, and does not go to their campaign. Where a candidate has loaned or given ' +
      'money to their own campaign, that is shown apart from money raised from other people.</p>' +
      '<p>Showing who funds a candidate is not a claim about how they would act in office. This tool reports ' +
      'disclosed money; it does not draw conclusions from it.</p>' +
      '<p class="src">Source: Illinois State Board of Elections filings. Committee pages link to Illinois Sunshine (Reform for Illinois) for additional detail. ' +
      'Donor classification is in progress; uncategorized donors are shown as not-yet-categorized. Independent ' +
      'expenditures reflect filings matched to candidates in this tool.</p></footer>';
  }

  // ---- Methodology view: "How this tool is built" (approved copy 2026-07-08, verbatim). ----
  // The verification numbers (pulled date, match rate, committee count, disclosed gaps) come
  // from `verify`, which the app shell fetches at RUNTIME from the public
  // reconciliation-report.json and known-gaps.json — so this page cannot drift from the
  // artifacts it cites (they update together on push, paste-free). Fallback rule: when those
  // numbers are absent (either fetch failed), the prose stays intact and the numeric claims
  // degrade to a neutral "see the reconciliation report" construction — NEVER a stale or
  // default number. The two artifact URLs are always rendered as links.
  // W6/W7 SEAM, DISCLOSED. R9 renders the signature as `methodologyView(verify, office)` and
  // binds C4 from `index.duesExcluded`; W7 requires that value to travel on the RENDER STATE and
  // explicitly NOT on `verify` (verify is the two runtime verification artifacts, which may fail
  // independently of the data). With two parameters and no access to the index, those cannot all
  // hold: the only two-arg carrier is `verify`, which W7 forbids. A third parameter keeps W7's
  // transport rule and R9's named source intact and departs only from R9's incidental rendering
  // of the signature, so that is what this does — and it is flagged at the HALT rather than
  // quietly chosen.
  function methodologyView(verify, office, duesExcluded, otherExcluded) {
    verify = verify || {};
    var reconUrl = verify.reconUrl || '', gapsUrl = verify.gapsUrl || '';
    var reconLink = reconUrl
      ? '<a href="' + esc(reconUrl) + '" target="_blank" rel="noopener">the full reconciliation report</a>'
      : 'the full reconciliation report';
    var gapsLink = gapsUrl
      ? '<a href="' + esc(gapsUrl) + '" target="_blank" rel="noopener">the known-gaps ledger</a>'
      : 'the known-gaps ledger';
    var hasNums = verify.pulled != null && verify.matchRate != null && verify.nCommittees != null &&
      verify.nGaps != null && verify.gapsNet != null && verify.gapsGross != null &&
      verify.gapsUnder != null && verify.gapsOver != null;
    var mf = function (v) { return '<span class="mfield">' + esc(String(v)) + '</span>'; };
    // CNCL-DATA-1 P2.1 W5 — R11 as ratified (register §"CNCL-DATA-1 P2 — the verify sentence
    // (R11)"), replacing the incumbent WHOLE. The ratified text OPENS with the lead sentence that
    // used to be hardcoded at the render site below, so this string is now the entire paragraph
    // and the render site carries no copy of its own — which is the point of R14: the sentence a
    // reader sees is register text, checkable against the register by [METH/REGISTER].
    //
    // R11's RENDER GUARD: the two direction counts must account for every gap. They do not when an
    // entry sits at exactly zero — neither over nor under — and the sentence would then claim a
    // partition of the ledger it does not have. Figure posture (i): the paragraph does not render
    // at all rather than rendering a false partition. Not reachable on today's ledger (12 + 4 =
    // 16) and deliberately not conditioned on that.
    var gapsPartitioned = hasNums && (verify.gapsUnder + verify.gapsOver === verify.nGaps);
    var netFig = hasNums ? moneySigned(verify.gapsNet) : null;
    var grossFig = hasNums ? money(verify.gapsGross) : null;
    var verifyPara = null;
    if (gapsPartitioned && netFig != null && grossFig != null) {
      verifyPara = 'Every data update, we reconcile the itemized contributions we hold against each committee’s ' +
        'sworn quarterly totals — the figures the committee itself filed under oath — period by period. ' +
        'As of ' + mf(verify.pulled) + ', across all elections this tool covers, our itemized data matches ' +
        mf(verify.matchRate + '%') + ' of sworn direct-contribution dollars across ' + mf(verify.nCommittees) +
        ' candidate committees, and every divergence is individually accounted for: ' + mf(verify.nGaps) +
        ' known gaps, netting to ' + mf(netFig) + ' (' + mf(grossFig) + ' across both directions). In ' +
        mf(verify.gapsUnder) + ' of them a committee’s sworn cover total exceeds what its own itemized ' +
        'schedules account for — a divergence in the source filings themselves, which we disclose rather ' +
        'than reconstruct; ' + mf(verify.gapsOver) + ' run the other way, where itemized rows exceed the sworn ' +
        'total or the divergence arises from our own comparison window rather than from the filing, and are ' +
        'disclosed on the same terms.';
    } else if (!hasNums) {
      verifyPara = 'Every update, our itemized data is reconciled against each committee’s sworn ' +
        'direct-contribution totals, period by period, and every divergence is individually accounted for and ' +
        'disclosed — where a committee’s sworn cover total exceeds what its own itemized schedules account ' +
        'for, a divergence in the source filings themselves, which we disclose rather than reconstruct. See ' +
        reconLink + ' for the current match rate and ' + gapsLink + ' for each disclosed divergence.';
    }
    // CNCL-DATA-1 P2.1 W6 — R9 as applied (register §"CNCL-DATA-1 P2 — R8 and R9 as applied").
    // The two pieces the council branch must emit BYTE-IDENTICALLY to the school-board branch are
    // named here once and used by both, so identity holds by construction rather than by a copy
    // someone has to keep in step. That is the whole reason they are variables.
    var METH_FRAME_OPEN = '<div class="methodology">' + '<h2>How this tool is built</h2>';
    var VERIFICATION_SECTION =
      '<h3>We check our numbers against the committees’ own sworn totals</h3>' +
      // W5: the lead sentence moved INTO verifyPara, because R11's ratified text begins with it.
      // A null paragraph is figure posture (i) — the heading still stands and no half-sentence
      // ships.
      (verifyPara ? '<p>' + verifyPara + '</p>' : '');
    // D3 (ratified 2026-08-31): the artifact-links paragraph is shared too, on the same ground as
    // the frame and the verification section — one expression, both branches, so byte-identity
    // holds by construction. R9's "in order and nothing else" is amended by that ruling to admit
    // it. Without it the council methodology cited its figures while linking neither artifact the
    // figures come from, which is the one asymmetry the two branches had.
    var ARTIFACT_LINKS =
      '<p>Both verification artifacts are public: ' + reconLink + ' and ' + gapsLink + ', which records each ' +
      'disclosed divergence with its evidence. This verification covers direct contributions to candidate ' +
      'committees; independent-expenditure filings are ingested from SBE but not yet independently reconciled ' +
      'the same way.</p>';
    // AUDIT-2 M2: C7, other receipts, and C8, loans. Defined once and used by both branches, like
    // the three expressions above. The register's bytes, typographic apostrophes and quotation
    // marks included. C7 binds the page's own two figures (data.js, otherReceiptsOnPage) and renders
    // WHOLE OR NOT AT ALL (figure posture (i)), like C4.
    var orX = otherExcluded || null;
    var orAmt = orX ? moneyCents(orX.amount) : null;
    var orCnt = (orX && typeof orX.count === 'number' && isFinite(orX.count))
      ? orX.count.toLocaleString('en-US') : null;
    var C7 = (orAmt != null && orCnt != null)
      ? ('Committees also report money that is not a contribution, a transfer or a loan. The state’s form calls ' +
         'these “other receipts”: refunds, money from selling an asset or an investment, and similar amounts. We do ' +
         'not count them in what a candidate raised or in any donor list. A candidate’s card states the amount on ' +
         'its own line. Across the elections on this page they account for ' + orAmt + ' in ' + orCnt + ' receipts.')
      : null;
    var C8 = 'A loan to a committee is counted in what the candidate raised, as the committee filed it. A ' +
      'candidate’s own loans are shown with the candidate’s own money. A loan is money the committee may have to ' +
      'pay back; it is not a gift.';

    if (office === 'city_council') {
      // R9's composition as amended at M5, M2 and AUDIT-2 (R4): the frame, ten <p> carrying C1, C2, C5, C3, C4,
      // C6, C7, C8, C9, C10, then the verification section. NO <h3> precedes any C-string, and no school-board
      // section is carried across — [MUNI/SUBJ] is the guard that makes the second of those
      // structural rather than careful, since the school-board body names its own subject.
      //
      // The five strings are the register's, character for character, including their ASCII
      // apostrophes in C1 and C3 (the register's own bytes; R11's sentence beside them carries
      // U+2019, which is the incumbent's — the two differ because their sources differ, and
      // [METH/REGISTER] pins each to its own source rather than harmonising them).
      // They are NOT run through esc(): esc() maps ' to &#39;, which would make the rendered page
      // disagree with the register on a character the register chose.
      var C1 = 'This page covers campaign finance for Chicago\'s city council elections.';
      var C2 = 'Contribution data comes from committee filings with the Illinois State Board of Elections.';
      var C3 = 'Contributions are counted by date within each election\'s window, not by the cycle label a filing carries.';
      // C5 and C4 render WHOLE OR NOT AT ALL (figure posture (i)). Each is built only when every
      // field it binds is present and well-formed; a missing field drops the whole <p>, never a
      // sentence with a hole in it.
      var duesX = duesExcluded || null;
      var duesAmt = duesX ? moneyCents(duesX.amount) : null;
      var duesCnt = (duesX && typeof duesX.count === 'number' && isFinite(duesX.count))
        ? duesX.count.toLocaleString('en-US') : null;
      var C4 = (duesAmt != null && duesCnt != null)
        ? ('Transfers of member dues between political committees are excluded from all totals. ' +
           'In this dataset they account for ' + duesAmt + ' across ' + duesCnt + ' transactions.')
        : null;
      var C5 = (verify && verify.dataThrough != null && verify.pulled != null)
        ? ('Contribution data is current through ' + verify.dataThrough + ', from the Illinois ' +
           'State Board of Elections bulk export of ' + verify.pulled + '.')
        : null;
      // M5 (R3, ratified 2026-10-02): C6, the own-committee paragraph, a plain <p> after C4. The
      // register's bytes, typographic apostrophes and quotation marks included.
      var C6 = 'Some candidates move money into their campaign committee from another committee of their own, ' +
        'such as a fund for a state or federal office. We count it in the total raised and label it ' +
        '“From the candidate’s other committee.” It is not the candidate’s personal money, and it is not a ' +
        'contribution from an outside donor. We mark only committees we have confirmed belong to the same person.';
      // 168-6a (ratified 2026-10-26): who the page lists. Register text on transcription.
      var C12 = 'Candidates are those who filed nominating papers for the February 23, 2027 election, as listed by the ' +
        'Chicago Board of Election Commissioners; candidates who formed committees but did not file, or were later removed, ' +
        'are kept under ‘Not on the ballot.’';
      var paras = [C1, C12, C2, C5, C3, C4, C6, C7, C8, METH_C11, METH_C9, METH_C10];   // 74a/76b: C11 after C8   // M2: C7 and C8, plain <p>s after C6; AUDIT-2 (R4): C9 and C10 after C8
      return METH_FRAME_OPEN +
        paras.map(function (t) { return t == null ? '' : '<p>' + t + '</p>'; }).join('') +
        VERIFICATION_SECTION +
        ARTIFACT_LINKS +
        METH_CREDIT_P +   // PS-162
        '</div>';
    }

    return METH_FRAME_OPEN +
      '<h3>What it covers</h3>' +
      '<p>This tool tracks campaign finance for Chicago’s school board elections. It includes every candidate ' +
      'who formed a fundraising committee with the Illinois State Board of Elections (SBE) — including ' +
      'candidates who later withdrew, were removed from the ballot, or never qualified. Whether someone ' +
      'appears on the ballot is shown as a status on their page; it is never a filter on whose money we track. ' +
      'Committees are shown per election cycle; a candidate’s committee history is shown as their committee ' +
      'filed it.</p>' +
      '<h3>Districts were redrawn between elections</h3>' +
      '<p>Board districts were redrawn between the 2024 election (10 districts) and 2026 ' +
      '(20 districts plus an elected president); a district number does not refer to the ' +
      'same geography across cycles.</p>' +
      '<h3>Where the data comes from</h3>' +
      '<p>Everything here derives from committees’ own filings with the Illinois State Board of Elections: ' +
      'itemized receipts (Schedule A), quarterly disclosure reports (D-2), interim large-contribution reports ' +
      '(A-1), and independent-expenditure filings. We pull SBE’s published data after each quarterly filing ' +
      'deadline.</p>' +
      // SB-METH-1 (R46): the school-board view's one ratified string, composed exactly as the
      // council branch composes C5 — same literal, bare values, whole or not at all. It replaces
      // the runtime pull-date clause this branch used to carry, which was in no register and
      // bound only the pull date. [METH/REGISTER] compares this paragraph to RULINGS.md §SB-METH-1.
      ((verify && verify.dataThrough != null && verify.pulled != null)
        ? ('<p>Contribution data is current through ' + verify.dataThrough + ', from the Illinois ' +
           'State Board of Elections bulk export of ' + verify.pulled + '.</p>')
        : '') +
      '<h3>Itemization follows the filings</h3>' +
      '<p>Contribution data is pulled directly from Illinois State Board of Elections filings; itemization and ' +
      'disclosure boundaries follow the filings themselves. Every contribution a committee itemizes on its ' +
      'Schedule A appears here individually, attributed to the named donor as the committee reported it. We do ' +
      'not add donors SBE doesn’t disclose, and we do not summarize away donors it does.</p>' + '<p>' + METH_C9 + '</p>' +   // AUDIT-2 (R4): C9, a second <p>
      // AUDIT-2 M2: the council branch's C7 and C8, under this branch's own heading.
      '<h3>Other receipts and loans</h3>' +
      (C7 == null ? '' : '<p>' + C7 + '</p>') + '<p>' + C8 + '</p>' +
      '<h3>Small gifts</h3><p>' + METH_C11 + '</p>' +   // 74a/76b
      '<h3>The same donor, named two ways</h3>' +
      '<p>Illinois records the same person’s name two ways depending on the form — direct itemized ' +
      'contributions arrive as “Smith, John,” while independent-expenditure committees list funders as ' +
      '“John Smith.” When a reviewed classification or grouping refers to a donor, we honor it even if the ' +
      'two sources ordered the name differently — but only when the name tokens match exactly one existing ' +
      'donor. When more than one could match, we never guess; the case goes to human review. Original ' +
      'filings are never altered; both filed spellings remain visible, linked. ' + METH_C10 + '</p>' +   // AUDIT-2 (R4): C10, its last sentence
      '<h3>Three kinds of money, kept separate</h3>' +
      '<p>Campaign money reaches voters through distinct legal channels, and this tool never blends them:</p>' +
      '<ul>' +
      '<li><b>Direct contributions</b> — money given to a candidate’s own committee. This is what candidate ' +
      'pages, donor pages, and totals show unless explicitly labeled otherwise.</li>' +
      '<li><b>Independent expenditures supporting a candidate</b> — money spent by outside committees, legally ' +
      'barred from coordinating with the candidate.</li>' +
      '<li><b>Independent expenditures opposing a candidate</b> — outside money spent against them.</li>' +
      '</ul>' +
      '<p>These three streams are shown side by side, on shared scales, but never summed per candidate. A ' +
      'candidate does not control — and may not even welcome — money spent independently about them, so adding ' +
      'it to their fundraising would assert a relationship the law itself denies. Candidate rankings and totals ' +
      'are direct contributions only. (For the same reason, a candidate’s own committee is never treated as an ' +
      'independent spender.)</p>' + '<p>' + METH_S1 + '</p>' +   // AUDIT-2 (R4): S1, always rendered
      '<h3>Amendments and timing</h3>' +
      '<p>Committees amend their filings. When they do, we use the latest version: a later-received filing ' +
      'supersedes earlier filings covering the same or overlapping periods. ' +
      // AUDIT-2 (R4): S2 replaces the sentence that said such gifts are "marked as pending"; nothing on the page marks one.
      METH_S2 + '</p>' +
      VERIFICATION_SECTION +
      ARTIFACT_LINKS +
      '<h3>Industry tags and donor groupings are editorial</h3>' +
      '<p>SBE filings identify donors; they don’t categorize them. Industry tags, donor groupings (for example, ' +
      'connecting a person’s individual giving with their business’s), and related-donor rollups are editorial ' +
      'classifications made by our researchers, reviewed against public records. Where we group related donors, ' +
      'the grouping stands in for a set of records rather than a single identifiable donor, and such rollups are ' +
      'excluded from the donor-network and relationship views.</p>' +
      '<h3>Correlation, not causation</h3>' +
      '<p>This tool shows who gave, who spent, and how officials and candidates are positioned — side by side. ' +
      'Proximity of money and outcomes is a starting point for questions, not an answer to them. Nothing here ' +
      'asserts that any contribution caused any decision.</p>' +
      METH_CREDIT_P +   // PS-162
      '</div>';
  }

  function spendPlaceholder() {
    return '<div class="soon"><h2>Election spend — coming soon</h2>' +
      '<p>Browse donors, spend by candidate, and industry breakdowns for this office arrive in the next build.</p></div>';
  }

  // ---- Election Spend subtabs (vm computed by the data layer; render is pure) ----
  var SPEND_TABS = [['donors', 'Browse donors'], ['candidates', 'Spend by candidate'],
    ['industries', 'Industry totals'], ['industry-candidate', 'Industries by candidate']].concat(FLAGS_ON ? [['flags', 'Flag totals']] : []);

  function spendNav(active) {
    return '<div class="subnav" role="tablist" aria-label="Election spend">' + SPEND_TABS.map(function (t) {
      return '<button class="subtab" role="tab" data-spendtab="' + t[0] + '" aria-selected="' + (t[0] === active) + '">' + esc(t[1]) + '</button>';
    }).join('') + '</div>';
  }


  // Browse-Donors filter controls (E-1): search + donor-type / industry / flag, all defaulting
  // to All. The election scope comes from the GLOBAL selector (SCOPE-UI) — untouched here.
  function donorFilterControls(facets, df) {
    facets = facets || { types: [], industries: [], flags: [] };
    df = df || { search: '', type: 'All', industry: 'All', flag: 'All' };
    var opt = function (val, label, sel) { return '<option value="' + esc(val) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>'; };
    var typeSel = '<select data-donor-type>' + opt('All', 'All types', df.type === 'All') +
      facets.types.map(function (t) { return opt(t, t, df.type === t); }).join('') + '</select>';
    var indSel = '<select data-donor-industry>' + opt('All', 'All industries', df.industry === 'All') +
      facets.industries.map(function (o) { return opt(o.id, o.label || prettyTag(o.id), df.industry === o.id); }).join('') + '</select>';
    var flagSel = '<select data-donor-flag>' + opt('All', 'All flags', df.flag === 'All') +
      facets.flags.map(function (o) { return opt(o.id, o.label || prettyTag(o.id), df.flag === o.id); }).join('') + '</select>';
    return '<div class="elect-controls">' +
      '<div class="elect-field grow"><label>Search donors</label>' +
        '<input type="search" data-browse-search placeholder="e.g. Realtors, CTU, Frank" autocomplete="off" value="' + esc(df.search || '') + '"></div>' +
      '<div class="elect-field"><label>Donor type</label>' + typeSel + '</div>' +
      '<div class="elect-field"><label>Industry</label>' + indSel + '</div>' +
      (FLAGS_ON ? '<div class="elect-field"><label>Flag</label>' + flagSel + '</div>' : '') +
      '</div>';
  }

  function browseResultsNote(rows, ieCount, df, facets) {
    df = df || {}; facets = facets || {};
    var n = rows.length, bits = [];
    if (df.type && df.type !== 'All') bits.push('type: ' + df.type);
    if (df.industry && df.industry !== 'All') {
      var io = (facets.industries || []).filter(function (o) { return o.id === df.industry; })[0];
      bits.push('industry: ' + (io ? (io.label || prettyTag(io.id)) : df.industry));
    }
    if (df.flag && df.flag !== 'All') {
      var fo = (facets.flags || []).filter(function (o) { return o.id === df.flag; })[0];
      bits.push('flag: ' + (fo ? (fo.label || prettyTag(fo.id)) : df.flag));
    }
    if (df.search) bits.push('“' + df.search + '”');
    var filtSummary = bits.length
      ? ' · <b>Filtered by ' + esc(bits.join(' + ')) + '.</b> <button class="clear-filters" type="button" data-clear-filters>Clear filters</button>' : '';
    return '<p class="contrib-note">An independent-expenditure committee is an outside group that spends for or against candidates without coordinating with their campaigns. Its spending is reported by the group, not by any candidate, and is never added to what a candidate raised.</p>' + '<p class="browse-meta">' + n + (n === 1 ? ' result' : ' results') +
      (ieCount ? ' (' + ieCount + ' independent-expenditure ' + (ieCount === 1 ? 'committee' : 'committees') + ')' : '') + ' matched.' + filtSummary +
      '<span class="framing">' + BROWSE_FRAMING + ' ' +
      'Affiliated donors are combined into one group; an <span class="kind ie">IE PAC</span> opens its profile. Click any row for its footprint.</span></p>';
  }

  function browseRow(r, tagMap) {
    if (r.kind === 'ie') {
      var nm = ieNaming(r.name, r.identity);
      return '<button class="crow funder-row" type="button" data-committee="' + esc(r.committee_id) + '">' +
        '<div class="who">' + nm.primary + ' <span class="kind ie">IE PAC</span>' +
        (nm.subtitle ? '<div class="sub">' + nm.subtitle + '</div>' : '') + '</div>' +
        '<div class="amt3"><div class="v"></div><div class="v"></div><div class="v tot">' + money(r.total) + '<span class="spent">spent</span></div></div></button>';
    }
    // Front card (E-4): rollup pill + "N entities · N committees · N contributions".
    var isRollup = (r.entities || 0) > 1;
    var sub = [];
    if (isRollup) sub.push(r.entities + ' entities');
    sub.push(plural(r.committees || 0, 'committee', 'committees'));
    sub.push(plural(r.contributions || 0, 'contribution', 'contributions'));
    return '<button class="crow funder-row" type="button" data-funder="' + esc(r.parent_id) + '">' +
      '<div class="who">' + esc(r.name) + (isRollup ? ' <span class="rollup-pill">rollup</span>' : '') + ' ' + tagsHtml(r.industries, r.flags, tagMap) +
      // FIX-1 (E4, ratified): the row stays ranked at its full amount; its own-money share is marked.
      // M5 (OC-E4, ratified): a listed giver's row says what the donor is.
      (r.ownCommitteeGiver ? ' <span class="tagchip owncmte">Candidate’s other committee</span>' : '') +
      (r.selfShare >= 0.999 ? ' <span class="tagchip self">Candidate’s own money / loans</span>'
        : (r.selfShare > 0 ? ' <span class="tagchip self">Partly candidate’s own money / loans</span>' : '')) +
      '<div class="browse-counts">' + sub.join(' · ') + '</div></div>' +
      amt3(r.direct, r.independent, r.total) + '</button>';
  }

  function threeFig(f) {
    return '<span class="mini c">' + money(f.contributions.total) + ' contrib</span>' +
      '<span class="mini s">' + money(f.independentSupport) + ' support</span>' +
      '<span class="mini o">' + money(f.independentOpposition) + ' oppose</span>';
  }

  // E-7 race filter for the grouped spend-by-candidate view. AND-composes with the time control
  // 'all' = every in-guard race for the office in view; a single race degrades to one section.
  // `office` is the PAGE office, threaded from renderPage rather than read off the spend vm:
  // the label is a display decision, so it stays out of the data layer (D-21(ii)/PS-111).
  function candidateRaceFilter(raceOptions, raceFilter, office) {
    if (!raceOptions || !raceOptions.length) return '';
    var opt = function (id, label, sel) { return '<option value="' + esc(id) + '"' + (sel ? ' selected' : '') + '>' + esc(label) + '</option>'; };
    return '<div class="elect-controls"><div class="elect-field grow"><label>Race</label><select data-race-filter>' +
      opt('all', RACE_FILTER_ALL[office] || RACE_FILTER_ALL.school_board,
          raceFilter === 'all' || !raceFilter) +
      raceOptions.map(function (r) { return opt(r.id, r.label, raceFilter === r.id); }).join('') +
      '</select></div></div>';
  }

  // E-6 Level 1 — election-wide industry totals as sorted bars (Option A). Each industry is ONE
  // aggregate bar: direct industries in teal, IE-funded industries in sage ("independent"). The
  // aggregate is legitimate here because no candidate is in view — support/oppose are NOT split
  // at Level 1; that split appears only on drill into a candidate (Level 3). Click a bar to see
  // that industry's spenders (Level 2). Sorted high-to-low (industryTotals is pre-sorted by total).
  function industryChart(industries, streams) {
    var max = 1;
    for (var m = 0; m < industries.length; m++) if (industries[m].total > max) max = industries[m].total;
    var note = '<p class="contrib-note">Total money deployed by industry — direct contributions plus ' +
      'independent support and opposition, shown separately. Largest first. Click an industry to see ' +
      'who gave or spent. A donor tagged with more than one industry is listed under each; ' +
      IND_ONCE_CLAUSE + '</p>';
    var legend = '<div class="ind-legend" aria-hidden="true"><span><i class="sw third"></i>Direct contributions</span>' +
      '<span><i class="sw support"></i>Independent support</span>' +
      '<span><i class="sw oppose"></i>Independent opposition</span></div>';
    var rows = industries.map(function (x) {
      var uncat = (x.industry === 'unclassified' || x.industry === 'uncategorized');
      var drill = uncat ? 'uncategorized' : x.industry;
      var label = uncat ? 'uncategorized' : prettyTag(x.industry);
      var w = max > 0 ? Math.min(100, Math.max(1.5, x.total / max * 100)) : 0;
      // Rule (b): three streams shown as separate labeled segments + a default-visible breakdown
      // line. Only non-zero streams render (a direct-only industry shows one 'Direct' part, never
      // empty $0 segments), and the top figure is labeled 'total deployed', never 'independent'.
      var seg = function (v, cls) { return v > 0 ? '<div class="seg ' + cls + '" style="width:' + (v / x.total * 100) + '%"></div>' : ''; };
      var segs = seg(x.direct, 'third') + seg(x.support, 'support') + seg(x.oppose, 'oppose');
      // Largest-remainder apportionment so the displayed parts sum EXACTLY to the displayed total
      // (money() rounds each stream independently, which can drift by $1 against round(total)).
      var streams = [];
      if (x.direct > 0) streams.push({ lab: 'Direct', cls: 'bd-d', raw: x.direct });
      if (x.support > 0) streams.push({ lab: 'Independent support', cls: 'bd-s', raw: x.support });
      if (x.oppose > 0) streams.push({ lab: 'Independent opposition', cls: 'bd-o', raw: x.oppose });
      var disp = streams.map(function (s) { return Math.floor(s.raw); });
      var leftover = Math.round(x.total) - disp.reduce(function (a, b) { return a + b; }, 0);
      streams.map(function (s, i) { return i; })
        .sort(function (a, b) { return (streams[b].raw - Math.floor(streams[b].raw)) - (streams[a].raw - Math.floor(streams[a].raw)); })
        .slice(0, Math.max(0, leftover)).forEach(function (i) { disp[i] += 1; });
      var parts = streams.map(function (s, i) { return '<span class="bd ' + s.cls + '">' + s.lab + ' $' + disp[i].toLocaleString('en-US') + '</span>'; });
      return '<button class="indbar" type="button" data-industry-drill="' + esc(drill) + '">' +
        '<div class="indbar-top"><span class="indbar-label">' + esc(label) + '</span>' +
          '<span class="indbar-val">' + money(x.total) + ' <span class="indbar-val-lab">total deployed</span></span></div>' +
        '<div class="bartrack"><div class="barfill" style="width:' + w + '%">' + segs + '</div></div>' +
        '<div class="indbar-breakdown">' + parts.join(' <span class="bd-sep">·</span> ') + '</div></button>';
    }).join('');
    return note + legend + '<div class="indchart">' + rows + '</div>' + industryAllLine(streams);
  }

  function renderSpend(vm, office) {
    var tab = vm.tab || 'donors', body;
    if (tab === 'candidates') {
      // E-7: full roster grouped by race (President -> d01 -> d20), ranked within each race by
      // contributions.total (direct raised, single-stream). The three figures stay SEPARATE.
      body = candidateRaceFilter(vm.raceOptions, vm.raceFilter, office) +
        '<p class="contrib-note">Candidates grouped by race, ranked within each race by money raised (direct ' +
        'contributions, including small gifts reported as one total). The three figures — raised, independent support, independent opposition — are shown ' +
        'separately and never added together.</p>' +
        vm.groups.map(function (g) {
          var rows;
          if (g.candidates.length) {
            rows = g.candidates.map(function (c) {
              var f = c.figures;
              // X-2: the enriched candidate is by construction the single expanded one
              // (Stage 3 enriches exactly the id === expandedCandidateId), so slug presence
              // is the expand signal. threeFig stays visible in BOTH states (display-only).
              var isExpanded = !!c.slug;
              var inner = (c.hasCommittee ? '<span class="caret" aria-hidden="true">▸</span> ' : '') + esc(c.name) +
                (c.incumbent ? ' <span class="chip-inc">Incumbent</span>' : '') +
                (c.hasCommittee ? '' : ' <span class="badge">no committee registered</span>') +
                '<div class="rankfig">' + money(f.raised) + ' <span class="n">raised</span></div>' +
                '<div class="figrow">' + threeFig(f) + '</div>';
              // Expand affordance: its OWN element carrying ONLY data-expand-cand + aria-expanded.
              // No aria-controls (that's a dispatch attr caught by an earlier handler; the expand
              // is redraw-driven, not the in-place .open toggle). Shown only when there's a card to
              // open (hasCommittee); committee-less candidates stay flat, exactly as raceView.
              var head = c.hasCommittee
                ? '<button class="sname srow-expand" type="button" data-expand-cand="' + esc(c.id) +
                    '" aria-expanded="' + (isExpanded ? 'true' : 'false') + '">' + inner + '</button>'
                : '<div class="sname">' + inner + '</div>';
              // Inline card is a SIBLING AFTER the .srow (never a child of the affordance) — the
              // structural collision guarantee from Stage 2's trace. Rendered VERBATIM via card()
              // with the 'g-' prefix; no bar/panel markup is reproduced here.
              // BAL-170-2a: a no-itemized committee expands to the ratified line (pendingCard), not $0 bars.
              var cardHtml = isExpanded ? '<div class="srow-card">' + (c.noItemized
                ? pendingCard({ name: c.name, incumbent: c.incumbent, financeFacet: 'committee_no_itemized' })
                : card(c, g.scale, 'g-')) + '</div>' : '';
              return '<div class="srow">' + head + '</div>' + cardHtml;
            }).join('');
          } else {
            rows = '<div class="srow empty"><div class="sname">No finance reported yet.</div></div>';
          }
          // HALT-GUARD: the section names its election (the HALT-F2 shipped pattern,
          // unconditional) — under shape 3' a section's race can belong to an election
          // other than the selected scope, and the label is what keeps that honest.
          var gy = (/^(\d{4})-/.exec(g.race.election_id || '') || [])[1];
          return '<div class="racegroup"><h3 class="racehead">' + esc(g.race.label) +
            (gy ? '<span class="race-meta"> \u00b7 ' + esc(gy) + ' election</span>' : '') + '</h3>' + rows + '</div>';
        }).join('');
    } else if (tab === 'industries') {
      body = industryChart(vm.industries, vm.streams);   // E-6 Level 1: sorted-bar chart, click -> spenders (Level 2)
    } else if (tab === 'industry-candidate') {
      body = '<p class="contrib-note">Each candidate’s direct contributions by donor industry. Independent spending is not candidate money and is shown separately. ' +
        'Uncategorized shown as uncategorized.</p>' +
        vm.rows.map(function (r) {
          return '<div class="srow"><div class="sname">' + esc(r.name) + ' <span class="muted">· ' + esc(r.race) + '</span>' +
            '<div class="ixc">' + r.industries.filter(function (i) { return i.direct > 0; }).map(function (i) {
              return '<span class="tagchip ind">' + esc(prettyTag(i.industry === 'unclassified' ? 'uncategorized' : i.industry)) + ' ' + money(i.direct) + '</span>';
            }).join('') + '</div></div></div>';
        }).join('');
    } else if (tab === 'flags') {
      body = '<p class="contrib-note">Editorial flags are notes IPG attaches to a donor from public records; each flag\'s label says what it means. Each figure is the direct contributions of every donor carrying that flag, listed under each flag the donor carries. Independent spending is not included.</p>' +
        (vm.flags.length ? vm.flags.map(function (x) {
          return '<div class="srow"><div class="sname">⚑ ' + esc(prettyTag(x.flag)) +
            '<div class="figrow"><span class="mini c">' + money(x.amount) + '</span><span class="muted">· ' + x.count + ' contributions</span></div></div></div>';
        }).join('') : '<div class="soon"><p>No flags recorded for this office yet.</p></div>');
    } else { // donors
      var controls = donorFilterControls(vm.facets, vm.donorFilters);
      var note = browseResultsNote(vm.rows, vm.ieCount || 0, vm.donorFilters, vm.facets);
      if (!vm.rows.length) {
        body = controls + note + '<div class="soon"><p>No donors or spenders match these filters.</p></div>';
      } else {
        var LIMIT = 50, rows = vm.rows, top = '';
        for (var i = 0; i < Math.min(LIMIT, rows.length); i++) top += browseRow(rows[i], vm.industryTags);
        var more = '';
        if (rows.length > LIMIT) {
          var moreRows = ''; for (var j = LIMIT; j < rows.length; j++) moreRows += browseRow(rows[j], vm.industryTags);
          more = '<button class="show-more" type="button" aria-expanded="false" aria-controls="spend-donors-more">' +
            '<span class="caret" aria-hidden="true">▸</span> Show all ' + rows.length + ' donors &amp; spenders</button>' +
            '<div class="contrib tall" id="spend-donors-more"><div class="contrib-inner bare">' + moreRows + '</div></div>';
        }
        body = controls + note + browseColHead() + top + more;
      }
    }
    // The active election window rides on the container so a spender drill-down opened
    // from this tab (donor footprint OR IE-PAC profile) stays scoped to the same window
    // (winFromEl reads the nearest [data-win-end] ancestor).
    var winAttr = vm.win ? (' data-win-start="' + esc(vm.win.start || '') + '" data-win-end="' + esc(vm.win.end || '') + '"') : '';
    return '<div class="spend"' + winAttr + '>' + spendNav(tab) + '<div class="spend-body">' + body + '</div></div>';
  }

  // (Cycle/year pills removed from the election views — the This/Last/All election
  // toggle is the sole time selector. The council tool keeps its own cycle pills.)

  function officeComingSoon(office) {
    return '<div class="soon"><h2>' + esc(pageLabel(office)) + ' — coming soon</h2>' +
      '<p>Candidates are still filing for this office. Campaign-finance data appears here as committees are ' +
      'identified and processed — check back as the field fills in.</p></div>';
  }

  // Full inner HTML for the mount container — used by the browser app AND the
  // future SEO pre-render (same pure output).
  function renderPage(state) {
    var inner;
    if (state.topView === 'methodology') {
      // D-22 (PS-112): NOT tool-wide any more. The methodology describes ONE office's
      // subject and sources, so an office with no ratified methodology renders coming-soon
      // on this tab like every other tab, rather than shipping another office's copy.
      inner = METHODOLOGY_OFFICES[state.office]
        ? methodologyView(state.verify, state.office, state.duesExcluded, state.otherExcluded)
        : officeComingSoon(state.office);
      return '<div class="wrap">' + masthead(state.office, state.topView, state.dataThrough) +
        '<section>' + inner + '</section>' + footer() + '</div>';
    }
    var ready = state.officeRaces && state.officeRaces.groups.some(function (g) {
      return g.races.some(function (r) { return r.hasFinance; });
    });
    if (!ready) {
      inner = officeComingSoon(state.office);     // city_council / mayor: clean coming-soon, never a crash
    } else {
      var byrace = state.topView !== 'spend';
      var content = selectorNav(state.selector) + (byrace
        ? (renderOfficeNav(state.officeRaces, state.activeSlug) +
           '<div aria-live="polite">' + (state.raceView ? renderRaceView(state.raceView) : '') + '</div>')
        : (state.spend ? renderSpend(state.spend, state.office) : spendPlaceholder()));
      // The legacy SBE 4-year cycle pills are removed from the election views: they
      // cannot express 2024-vs-2026 (both cycle '2027') and duplicate the election
      // toggle, which is now the SOLE time selector. (Council still uses cycle pills.)
      inner = content;
    }
    return '<div class="wrap">' + masthead(state.office, state.topView, state.dataThrough) +
      '<section>' + inner + '</section>' + footer() + '</div>';
  }

  // Placed after renderPage so that no line the mechanism reference cites into this file moves.
  // AUDIT-2 M1 (ratified by Ishan 2026-10-05): a donor row states three filed figures side by side, as the
  // council voting tool's lists do (PS-138): what the donor gave candidates in these races, what it gave
  // outside-spending groups in scope (data.js ieActiveForOffice), and their sum, which ranks the row.
  var BROWSE_COLS = ['To candidates in these races', 'Via outside-spending groups', 'Total giving'];
  var BROWSE_DISCLOSE = 'Money given to an outside-spending group counts in full here once that group has spent on these races in this election, whichever other races it also spent on.';
  // The pop-up's last clause says which test its outside-spending groups passed: the election's where the
  // pop-up was opened with a window, DESIGN-1c (v)'s words where it was opened with none (data.js ieActiveForOffice).
  var FOOTPRINT_SCOPE_ELECTION = "independent-expenditure committees appear here only where they have spent on this page's races in this election.";
  var FOOTPRINT_SCOPE_OFFICE = "independent-expenditure committees appear here only where they have spent in this page's office.";
  function amt3(direct, indep, total) {
    var cell = function (i, v, cls) { return '<div class="v' + (cls ? ' ' + cls : '') + '"><span class="lab">' + BROWSE_COLS[i] + '</span>' + money(v) + '</div>'; };
    return '<div class="amt3">' + cell(0, direct) + cell(1, indep) + cell(2, total, 'tot') + '</div>';
  }
  function browseColHead() {
    return '<p class="contrib-note browse-disclose">' + BROWSE_DISCLOSE + '</p>' +
      '<div class="browse-colhead"><div>Donor</div><div class="amt3">' + BROWSE_COLS.map(function (c) { return '<div>' + c + '</div>'; }).join('') + '</div></div>';
  }

  // AUDIT-2, the elections-tool package (ratified by Ishan 2026-10-12). Placed here, with the M1 strings
  // above, for the same reason: nothing the mechanism reference cites into this file moves.
  //
  // PS-156: the data-through line, a line of its own under the lede on every view. `through` is the
  // index's two ISO dates (data.js, noteThrough). It prints whole or not at all: a date that is missing,
  // or is not a day the calendar holds, counts as missing and leaves the line off. It is not drawn on the mayor's page
  // (ruled 2026-10-11). It does not follow the election selector, because nothing here reads it.
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
  // Month, day and year from the ISO text itself: no Date object, so no time zone can move the day.
  // The day must exist: the month's length, February's in a leap year included, is tabled here.
  function longDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof iso === 'string' ? iso : '');
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3], leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    if (mo < 1 || mo > 12 || d < 1 || d > [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1]) return null;
    return MONTHS_LONG[+m[2] - 1] + ' ' + (+m[3]) + ', ' + m[1];
  }
  function dataThroughLine(office, through) {
    var q = through ? longDate(through.quarterly) : null, a = through ? longDate(through.largeGift) : null;
    if (office === 'mayor' || q == null || a == null) return '';
    return '<p class="data-through">Contributions through ' + q + ' on quarterly reports, and through ' + a +
      ' on reports of large gifts.</p>';
  }
  // PS-155: the names a grouped donor is found by ride its row, so the search box inside a card (app.js)
  // finds it by the group's name or any member's. A donor in no group has the one name it prints, and
  // its row is byte for byte what it was.
  function namesAttr(line) {
    return (line.searchNames && line.searchNames.length > 1) ? ' data-names="' + esc(line.searchNames.join('\n')) + '"' : '';
  }
  // R4 (amendment to CNCL-DATA-1 P2, R8 and R9 as applied): C9, C10, S1 and S2, the register's bytes,
  // typographic apostrophes and quotation marks included. Defined once each and used by both methodology
  // branches where they appear; like C1 to C8, never passed through esc().
  var METH_C9 = 'Some filings list the same gift more than once: the same donor, date and amount on one report. ' +
    'We keep every line as filed, because the filings can’t tell a repeated gift from a filer’s double entry.';
  var METH_C10 = 'Where we group a donor’s records, the tool shows the group’s name, and search finds the donor by ' +
    'the group’s name or by any name as filed.';
  // Rulings 74a, 76b and 82a: C11, small gifts. Draft text pending ratification as register text.
  var METH_C11 = 'Illinois reports a donor’s gifts by name once they pass $150 in a reporting period. Smaller gifts ' +
    'are reported as one total for each report, with no donor named. We count that total in what a candidate raised ' +
    'and show it as “Small gifts (unitemized),” never as a donor. Each report’s total belongs to the election whose ' +
    'window its reporting period ends in.';
  // PS-162 (rulings 143a to 148a): the design credit, the register's sentence, the last paragraph of the
  // methodology on both offices' branches. Defined once and used by both, so the two are identical by
  // construction. It carries a class, so the positional <p> counts of [METH/REGISTER] do not see it;
  // [METH/CREDIT] pins it.
  var METH_CREDIT = 'Designed and constructed by Ishan Daya and the Institute for the Public Good.';
  var METH_CREDIT_P = '<p class="meth-credit">' + METH_CREDIT + '</p>';
  var METH_S1 = 'Outside groups’ filings name the candidate they spent for or against in their own words, and we ' +
    'match each filing to a candidate in this tool. When a match needs a person’s check, the spending is marked “⚑ ' +
    'needs review” until IPG has confirmed it.';
  var METH_S2 = 'Contributions reported on interim A-1 filings (gifts of $1,000 or more, which committees report ' +
    'between quarterly reports) after a committee’s most recent quarterly report are included. The line at the top of ' +
    'the page says how far each kind of report runs.';
  // IND-MULTI-1 as amended for this tool: the Industry totals tab prints no single total, so clause (ii)'s
  // last clause is reworded and one line under the bars states the totals it speaks of. The three streams
  // are data.js streamTotals: each gift and each expenditure once, side by side, never added together.
  // A stream at zero is left out with its separator, as the bars leave it out; all three at zero, no line.
  var IND_ONCE_CLAUSE = 'the totals below count each donor’s money once.';
  function industryAllLine(s) {
    var parts = [];
    if (s && s.direct > 0) parts.push(money(s.direct) + ' in direct contributions');
    if (s && s.support > 0) parts.push(money(s.support) + ' in independent support');
    if (s && s.oppose > 0) parts.push(money(s.oppose) + ' in independent opposition');
    return parts.length
      ? '<p class="contrib-note ind-all">All industries together, each donor counted once: ' + parts.join(' · ') + '.</p>' : '';
  }

  return {
    styles: styles,
    masthead: masthead, footer: footer,
    renderOfficeNav: renderOfficeNav, renderRaceView: renderRaceView,
    renderComingSoon: renderComingSoon, spendPlaceholder: spendPlaceholder, renderSpend: renderSpend,
    methodologyView: methodologyView,
    renderFunderModal: renderFunderModal, renderCommitteeProfile: renderCommitteeProfile,
    renderPersonModal: renderPersonModal, renderPersonMissing: renderPersonMissing,
    // Ratified display strings + the methodology gate, exported for [MUNI/COPY] to pin against
    // an independently stated oracle (D-21/PS-111, D-22/PS-112). Test hook only — the render
    // paths above are the app's consumers, exactly as data.js exports OFFICE_TYPE for
    // [MUNI/TABLE] without the app ever reading it.
    _ratified: { browseFraming: BROWSE_FRAMING, browseCols: BROWSE_COLS, browseDisclose: BROWSE_DISCLOSE,
                 footprintScopeElection: FOOTPRINT_SCOPE_ELECTION, footprintScopeOffice: FOOTPRINT_SCOPE_OFFICE, raceFilterAll: RACE_FILTER_ALL,
                 personElectionNoun: PERSON_ELECTION_NOUN, methodologyOffices: METHODOLOGY_OFFICES },
    tagsHtml: tagsHtml, readableText: readableText,
    donorRow: donorRow, contributorPanel: contributorPanel, iePanel: iePanel,
    renderPage: renderPage, pageLabel: pageLabel,
    // W4/W9: the two new formatters are exported for [METH/REGISTER] to bind the register's
    // placeholders through the SAME functions the page binds them through. Binding the check
    // with its own copy would let the two drift and still agree with each other.
    _money: money, _moneySigned: moneySigned, _moneyCents: moneyCents, _esc: esc
  };
});


;
/* Elections embed — APP layer (browser-only, THIN).
 *
 * Fetch + mount + state + event wiring only. ALL view-model and render logic
 * lives in the pure data.js / render.js layers (so the SEO pre-render reuses
 * them); nothing data/render-shaped may leak in here.
 *
 * OFFICE is set per Squarespace Code Block via data-office on the mount node
 * (school_board | city_council | mayor); default school_board. data-src can
 * override the data URL (default = GitHub Pages, ruling 123, same host as the council
 * embed).
 */
(function () {
  'use strict';
  var ROOT_ID = 'ipg-elect-root';
  // The data host is GitHub Pages (ruling 123, 2026-10-22), which serves main as deployed. It
  // replaces GitHub's raw-file address, which is not built for site traffic: short
  // caching and per-IP throttling. Pages has no branch fragment, so D-5's tag-ambiguity
  // hazard, which refs/heads/main/ answered, does not arise; ruling 123 supersedes that form.
  // F-1 (rulings 128-3, 132-2): each elections page loads its own office's file; the mayor
  // bundle keeps the full file. The files are built by tools/build_office_data.js.
  // Written out in full, so [ELECT/URL] finds each address as pasted.
  var DEFAULT_SRC = 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/election-data.json';
  var OFFICE_SRC = {
    school_board: 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/election-data.school-board.json',
    city_council: 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/election-data.city-council.json',
    mayor: DEFAULT_SRC };
  var PAGES_BASE = 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/';
  // Verification artifacts, fetched at runtime from the same Pages base as the data, so
  // the methodology page's numbers can never drift from the artifacts it cites (they deploy
  // together on push, paste-free). URLs are baked; they don't drift.
  var ART_BASE = PAGES_BASE + 'elections/';
  var RECON_URL = ART_BASE + 'reconciliation-report.json';
  var GAPS_URL = ART_BASE + 'known-gaps.json';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'];
  function fmtPulled(iso) {
    var p = String(iso || '').split('-');
    return (p.length === 3 && MONTHS[+p[1] - 1]) ? (MONTHS[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0]) : null;
  }
  // Build the `verify` object for methodologyView. URLs are ALWAYS returned (baked); on any
  // fetch/parse failure the numeric fields are omitted, so the view renders its neutral
  // fallback — never a stale or default number. Isolated from the main data fetch: a failure
  // here degrades only the methodology numbers, never the candidate views.
  function loadVerify(cb) {
    var base = { reconUrl: RECON_URL, gapsUrl: GAPS_URL };
    if (typeof fetch === 'undefined') { cb(base); return; }
    var get = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); };
    Promise.all([get(RECON_URL), get(GAPS_URL)]).then(function (res) {
      var h = (res[0] && res[0].headline) || {}, run = (res[0] && res[0].run) || {};
      var glist = (res[1] && res[1].gaps) || [];
      var pulled = fmtPulled(run.pulled);
      if (pulled == null || h.dollar_weighted_match_pct == null || h.committees_with_sbe_id == null) { cb(base); return; }
      base.pulled = pulled;
      base.matchRate = h.dollar_weighted_match_pct;
      base.nCommittees = h.committees_with_sbe_id;
      base.nGaps = glist.length;
      // CNCL-DATA-1 P2.1 W3 — the signed correction (Z-1, discharged here). This line summed
      // `Math.abs(g.amount)`, which was right while every ledger entry carried the same sign and
      // wrong the moment PS-131's and PS-132's classes introduced positive amounts: abs() ADDS
      // what the arithmetic must SUBTRACT, so the page rendered $89,941 against a ledger whose
      // signed identity is -84,542.25. `validate_reconcile`'s [RECON/CLAIM] moved to signed
      // arithmetic at P1.4 and this side stayed behind on purpose, the two disagreeing in the
      // safe direction until the paste that carries the fix. This is that paste.
      //
      // Both figures are kept, because R11's sentence states both: the NET is the ledger's
      // identity and the GROSS is the magnitude a reader is being told was investigated. Losing
      // the gross would understate the disclosure work; losing the net would misstate the books.
      base.gapsNet = glist.reduce(function (s, g) { return s + (g.amount || 0); }, 0);
      base.gapsGross = glist.reduce(function (s, g) { return s + Math.abs(g.amount || 0); }, 0);
      // Counted by DIRECTION, not by class: the ledger has no `class` field (open ledger 12), so
      // sign is the only structured proxy for the four ratified classes, which is exactly why
      // R11 describes them jointly by direction rather than naming them. Entries at exactly zero
      // fall in neither count, which is what makes the render guard below meaningful.
      base.gapsUnder = glist.filter(function (g) { return (g.amount || 0) < 0; }).length;
      base.gapsOver = glist.filter(function (g) { return (g.amount || 0) > 0; }).length;
      // C5's {DATA_THROUGH}. Undefined when the artifact does not state its receipts edge, so
      // C5 does not render at all rather than rendering a half-sentence (figure posture (i)).
      base.dataThrough = fmtPulled(run.data_through) || undefined;
      cb(base);
    }).catch(function () { cb(base); });
  }

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('ipg-elect-css')) return;
    document.head.insertAdjacentHTML('beforeend',
      ElectRender.styles().replace('<style>', '<style id="ipg-elect-css">'));
  }

  // ONE modal system, two content types (donor footprint + committee profile).
  // Mounted on <body> wrapped in .ipg-elect so scoped styles apply; closed by ×,
  // backdrop, or Esc. App only mounts/unmounts and dispatches by data-attr — it
  // does NOT fork into separate handlers per content type. The modals are
  // bidirectional: a footprint's committee row opens a committee profile, whose
  // funder rows open footprints, all through the same openModal/closeModal.
  var IDX = null;  // current loaded index (set in start)
  function escClose(e) { if (e.key === 'Escape') closeModal(); }
  function closeModal() {
    var m = document.getElementById('ipg-elect-modal');
    if (m) m.parentNode.removeChild(m);
    document.removeEventListener('keydown', escClose);
  }
  function openFunder(pid, win) { if (IDX) openModal(ElectRender.renderFunderModal(ElectData.donorFootprint(IDX, pid, win))); }
  function openCommittee(key, win) { if (IDX) openModal(ElectRender.renderCommitteeProfile(ElectData.committeeProfile(IDX, key, win))); }
  // Person surface (P1D-PERSON). Takes NO window parameter — a person modal is framed by
  // its entity, never by the container it was opened from (PS-89's exemption, visible in
  // the signature). The deep-link boot path calls this same function, on which inheritance
  // is impossible by construction (no container exists at boot). Unresolvable → string 7.
  function openPerson(ref) {
    if (!IDX) return;
    var vm = ElectData.personView(IDX, ref);
    openModal(vm ? ElectRender.renderPersonModal(vm) : ElectRender.renderPersonMissing());
  }
  // A donor clicked inside a per-election panel carries a [data-win-*] ancestor; scope
  // its footprint to that election window (Gate G). Elsewhere -> null -> full footprint.
  function winFromEl(el) {
    var w = el && el.closest && el.closest('[data-win-end]');
    if (!w) return null;
    return { start: w.getAttribute('data-win-start') || null, end: w.getAttribute('data-win-end') || null };
  }
  // Shared dispatch: a clicked donor row -> footprint, a clicked committee row ->
  // committee profile, a person affordance -> person surface. Used by BOTH the page
  // handler and the in-modal handler. The person branch passes NO window (PS-89).
  function modalNav(target) {
    var pr = target.closest && target.closest('[data-person]');
    if (pr) { openPerson(pr.getAttribute('data-person')); return true; }
    var fr = target.closest && target.closest('[data-funder]');
    if (fr) { openFunder(fr.getAttribute('data-funder'), winFromEl(fr)); return true; }
    var cr = target.closest && target.closest('[data-committee]');
    if (cr) { openCommittee(cr.getAttribute('data-committee'), winFromEl(cr)); return true; }
    return false;
  }
  function openModal(html) {
    closeModal();
    var w = document.createElement('div');
    w.id = 'ipg-elect-modal'; w.className = 'ipg-elect'; w.innerHTML = html;
    w.addEventListener('click', function (e) {
      if ((e.target.closest && e.target.closest('[data-modal-close]')) ||
          (e.target.matches && e.target.matches('[data-modal-overlay]'))) { closeModal(); return; }
      modalNav(e.target);  // same dispatch as the page → bidirectional navigation
    });
    document.body.appendChild(w);
    document.addEventListener('keydown', escClose);
  }

  function notice(root, msg, coral) {
    root.innerHTML = '<div class="wrap"><p style="padding:44px 0;font-family:Poppins,system-ui,sans-serif;color:' +
      (coral ? '#B0553A' : '#6a5d4e') + '">' + msg + '</p></div>';
  }

  function firstSlug(omVM) {
    var live = null, first = null;
    for (var g = 0; g < omVM.groups.length; g++) {
      for (var i = 0; i < omVM.groups[g].races.length; i++) {
        var r = omVM.groups[g].races[i];
        if (first === null) first = r.slug;
        if (!live && r.hasFinance) live = r.slug;
      }
    }
    return live || first;
  }
  function groupFirstSlug(group) {
    var live = null;
    for (var i = 0; i < group.races.length; i++) if (!live && group.races[i].hasFinance) live = group.races[i].slug;
    return live || (group.races[0] && group.races[0].slug) || null;
  }

  function start(root, office, index) {
    IDX = index;
    var cycles = ElectData.availableCycles(index);
    // SCOPE-UI: the GLOBAL election selector. Options come from the ratified {year} {body}
    // pattern; default = newest. A read-only ?election= URL param (validated against the
    // option ids) pre-selects a scope — no history writes, absent/invalid falls back.
    var selOpts = ElectData.selectorOptions(office);
    var urlSel = null;
    try {
      if (typeof location !== 'undefined' && typeof URLSearchParams !== 'undefined') {
        var q = new URLSearchParams(location.search).get('election');
        if (q && selOpts.some(function (o) { return o.id === q; })) urlSel = q;
      }
    } catch (e0) {}
    // W7: C4's two figures ride the RENDER STATE, not `verify`. They are a field of the DATA
    // artifact this index was built from, so they cannot go missing independently of it —
    // putting them on `verify` would say otherwise. undefined/null flows through to C4 not
    // rendering at all (figure posture (i)).
    var state = { office: office, duesExcluded: (index && index.duesExcluded) || null, otherExcluded: index ? ElectData.otherReceiptsOnPage(index) : null, dataThrough: (index && index.dataThrough) || null,   // AUDIT-2 (PS-156): computed at load, like the two before it
      topView: 'byrace', activeSlug: null, cycle: null, spendTab: 'donors',
      election: urlSel || (selOpts[0] && selOpts[0].id) || null,
      donorFilters: { search: '', type: 'All', industry: 'All', flag: 'All' }, raceFilter: 'all',
      expandedCandidateId: null,   // X-2: the ONE grouped row expanded to its inline funder card (accordion-of-one)
      verify: { reconUrl: RECON_URL, gapsUrl: GAPS_URL } };   // methodology fields; numbers fill in async
    var browseSearchTimer = null;
    state.activeSlug = firstSlug(ElectData.viewModels.officeRaces(index, office, state.election));
    loadVerify(function (v) { state.verify = v; draw(); });   // runtime-plumb the methodology numbers

    function draw() {
      var omVM = ElectData.viewModels.officeRaces(index, state.office, state.election);
      var raceId = index.raceBySlug[state.activeSlug];
      var rv = raceId ? ElectData.viewModels.raceView(index, raceId, state.cycle) : null;
      var spend = state.topView === 'spend' ? ElectData.spendSubtab(index, state.office, state.spendTab, state.cycle, state.election, state.donorFilters, state.raceFilter, state.expandedCandidateId) : null;
      root.innerHTML = ElectRender.renderPage({
        office: state.office, duesExcluded: state.duesExcluded, otherExcluded: state.otherExcluded, dataThrough: state.dataThrough,
        topView: state.topView, cycles: cycles, cycle: state.cycle,
        officeRaces: omVM, activeSlug: state.activeSlug, raceView: rv, spend: spend,
        selector: { options: selOpts, active: state.election }, verify: state.verify
      });
    }

    root.addEventListener('click', function (e) {
      // donor/committee rows open a modal (shared dispatch — same as in-modal nav)
      if (modalNav(e.target)) return;
      var cl = function (sel) { return e.target.closest && e.target.closest(sel); };
      // Tier 1/2 + figure bars: any aria-controls toggle expands its panel in place
      // (no redraw → open state persists)
      var dz = cl('[aria-controls]');
      if (dz) {
        var pid = dz.getAttribute('aria-controls'), panel = pid && document.getElementById(pid);
        if (panel) { var open = panel.classList.toggle('open'); dz.setAttribute('aria-expanded', open ? 'true' : 'false'); }
        return;
      }
      // X-2: E-7 grouped row -> inline funder card. MUST sit after modalNav and the
      // aria-controls toggle: a click on a funder row (data-funder -> modalNav, line above)
      // or an internal disclosure (aria-controls) INSIDE an already-expanded card is caught
      // and returned by those handlers first, so it never collapses the card. This branch
      // fires only when neither matched. The affordance is its own element carrying ONLY
      // data-expand-cand (no data-slug/funder/committee/aria-controls), so one click never
      // satisfies two dispatch paths. Accordion-of-one: re-clicking the open row toggles off.
      var xc = cl('[data-expand-cand]');
      if (xc) {
        var cid = xc.getAttribute('data-expand-cand');
        state.expandedCandidateId = (state.expandedCandidateId === cid) ? null : cid;
        draw(); return;
      }
      var v = cl('[data-view]');
      if (v) { state.topView = v.getAttribute('data-view'); draw(); return; }
      var st = cl('[data-spendtab]');
      if (st) { state.spendTab = st.getAttribute('data-spendtab'); draw(); return; }
      // E-6 Level 1 -> 2: click an industry bar -> that industry's ranked spenders, via the
      // E-1 industry filter on Browse Donors (donors subtab). Level 3 is then the existing
      // spender modal (donor footprint / IE committee profile, dispatch-by-kind).
      var idr = cl('[data-industry-drill]');
      if (idr) {
        state.spendTab = 'donors';
        state.donorFilters = { search: '', type: 'All', industry: idr.getAttribute('data-industry-drill'), flag: 'All' };
        draw(); return;
      }
      // GLOBAL election selector (SCOPE-UI): switching scope resets the active race to the
      // new scope's first race — the 2024/2026 namespaces are disjoint, so preserving a
      // selection across a switch is impossible by construction (ruled B6 resolution).
      var es = cl('[data-election]');
      if (es) {
        var eid = es.getAttribute('data-election');
        if (eid !== state.election) {
          state.election = eid;
          state.activeSlug = firstSlug(ElectData.viewModels.officeRaces(index, state.office, state.election));
          state.expandedCandidateId = null;
        }
        draw(); return;
      }
      // Browse-Donors filters: clear-all (the search input + selects are handled by input/change).
      if (cl('[data-clear-filters]')) { state.donorFilters = { search: '', type: 'All', industry: 'All', flag: 'All' }; draw(); return; }
      // chips AND the vacating-incumbent "→" link both navigate by slug
      var ch = cl('[data-slug]');
      if (ch) { state.activeSlug = ch.getAttribute('data-slug'); state.topView = 'byrace'; draw(); return; }
      var of = cl('.office[data-group]');
      if (of) {
        var label = of.getAttribute('data-group');
        var omVM = ElectData.viewModels.officeRaces(index, state.office, state.election);
        for (var i = 0; i < omVM.groups.length; i++) {
          if (omVM.groups[i].label === label && omVM.groups[i].races.length) {
            state.activeSlug = groupFirstSlug(omVM.groups[i]); break;
          }
        }
        draw(); return;
      }
    });

    // Client-side donor search inside a drill-down panel (council behavior): filter the
    // panel's donor rows by name; reveal the collapsed remainder while a query is active.
    // Browse-Donors filter selects (E-1): re-run browseDonors through the active filters.
    root.addEventListener('change', function (e) {
      var t = e.target; if (!(t && t.matches)) return;
      if (t.matches('[data-donor-type]')) { state.donorFilters.type = t.value; draw(); return; }
      if (t.matches('[data-donor-industry]')) { state.donorFilters.industry = t.value; draw(); return; }
      if (t.matches('[data-donor-flag]')) { state.donorFilters.flag = t.value; draw(); return; }
      if (t.matches('[data-race-filter]')) { state.raceFilter = t.value; draw(); return; }   // E-7 race filter
    });

    root.addEventListener('input', function (e) {
      // Browse-Donors search (E-1): debounced redraw through browseDonors, then restore focus +
      // cursor to the search box (council behavior) so typing isn't interrupted by the rerender.
      if (e.target.matches && e.target.matches('[data-browse-search]')) {
        var val = e.target.value;
        clearTimeout(browseSearchTimer);
        browseSearchTimer = setTimeout(function () {
          state.donorFilters.search = val; draw();
          var s = root.querySelector('[data-browse-search]');
          if (s) { s.focus(); try { s.setSelectionRange(s.value.length, s.value.length); } catch (e2) {} }
        }, 180);
        return;
      }
      if (!(e.target.matches && e.target.matches('[data-donor-search]'))) return;
      var panel = e.target.closest('.contrib-inner'); if (!panel) return;
      var q = (e.target.value || '').trim().toLowerCase();
      var rows = panel.querySelectorAll('.crow');
      for (var i = 0; i < rows.length; i++) {
        var hit = !q || ((rows[i].textContent || '') + '\n' + (rows[i].getAttribute('data-names') || '')).toLowerCase().indexOf(q) >= 0;   // AUDIT-2 (PS-155): the printed text, as before, or any name of the group
        rows[i].style.display = hit ? '' : 'none';
      }
      var more = panel.querySelector('.contrib.tall');
      if (more) more.classList.toggle('open', !!q);
    });

    draw();

    // Deep link (D4): a read-only ?person= param opens the person surface after first
    // paint — the PS-89 rev 2 proof path, with no container to inherit a window from.
    // Validation is by resolution (openPerson renders string 7 for anything unresolvable);
    // no history writes, absent param is a no-op.
    try {
      if (typeof location !== 'undefined' && typeof URLSearchParams !== 'undefined') {
        var pq = new URLSearchParams(location.search).get('person');
        if (pq) openPerson(pq);
        // F-1 (131-1): a read-only ?donor= param opens that donor's pop-up in this page's
        // election window, the link the other offices' pop-ups make. A donor with no giving on
        // this page is a no-op; no history writes.
        var dq = !pq && new URLSearchParams(location.search).get('donor');
        if (dq && IDX && IDX.parentRollup.hasOwnProperty(dq)) openFunder(dq, ElectData.electionWindow(office, state.election));
      }
    } catch (e3) {}
  }

  function init() {
    var root = document.getElementById(ROOT_ID);
    if (!root) return;
    if (typeof ElectData === 'undefined' || typeof ElectRender === 'undefined') {
      notice(root, 'Election tool failed to load (scripts missing).', true); return;
    }
    var office = root.getAttribute('data-office') || (typeof window !== 'undefined' && window.IPG_OFFICE) || 'school_board';
    var src = root.getAttribute('data-src') || (typeof window !== 'undefined' && window.IPG_DATA_URL) || OFFICE_SRC[office] || DEFAULT_SRC;
    root.className = 'ipg-elect';
    injectStyles();
    notice(root, 'Loading election data…');
    fetch(src).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (json) { start(root, office, ElectData.loadData(json, { office: office })); })
      .catch(function (err) { notice(root, 'Couldn’t load election data (' + String(err && err.message || err) + ').', true); });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})();


