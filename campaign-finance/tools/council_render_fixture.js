#!/usr/bin/env node
/* council_render_fixture.js — REPAIR-AGG-1's evidentiary basis (R4).
 *
 * The council embed restores a disclosure line for a class with ZERO live instances
 * (PS-96's un-keyed money: 0 rows, 0 Aggregate-typed donors in both artifacts). A render
 * authored against nothing verifiable is what D1 called unsafe; R4's answer was this
 * fixture, so it is not test scaffolding — it is the evidence the render ships on.
 *
 * Five asserts, ratified as E1.1-E1.4 (as corrected by F1/F3) and E5's extension:
 *   1  E1.1  synthetic rows present, UNFILTERED: itemized rows + the line == headline.
 *   2  E1.2  real artifact: no line node, AND the profile renders byte-identically to the
 *            pre-restore embed at HEAD — the E7 identical-on-real-data claim, proven here
 *            rather than asserted at paste time.
 *   3  E1.3  the headline moves by exactly the synthetic amount (disclosure, not counting).
 *   4  E1.4/F3  no-writes: both source files hash-unchanged, no file created. The fixture
 *            and the [AGG/PS-96] tripwire must never share bytes; injection is in-memory
 *            ONLY, so there are no fixture bytes for any validator to read.
 *   5  E5   a synthetic undated row renders in NO view, and the curated view's total
 *            equals the pre-2011 subset exactly (D16(iii)).
 * M5 added two asserts on the other-committee line and chips. AUDIT-2 M2 added ten: the
 * other-receipts line in the current cycle, in the other views, before 2011 and on a committee
 * with nothing else; the loan chips on a constructed row and on the real data's other lists; a
 * listed pair's row filed as an other receipt; the methodology's figure; and the tool's other
 * tabs with their bite. The oracles below
 * leave other receipts out of every sum, as the page does.
 *
 * Fixture DATA is never committed; this script is. Runtime is minutes (each boot parses a
 * ~39 MB artifact in jsdom) — it is a DELIBERATE tool and is deliberately NOT wired into
 * any per-build gate. Run it when the council render changes.
 *
 *     node campaign-finance/tools/council_render_fixture.js
 */
'use strict';
var fs = require('fs'), path = require('path'), crypto = require('crypto');
var { execFileSync } = require('child_process');

// jsdom resolution (portable), mirroring elections/embed/tools/gate_bundle.js.
function resolveJSDOM() {
  var tries = ['jsdom', path.join(__dirname, 'node_modules', 'jsdom'),
    path.join(__dirname, '..', 'node_modules', 'jsdom'), '/tmp/domtest/node_modules/jsdom'];
  for (var i = 0; i < tries.length; i++) { try { return require(tries[i]).JSDOM; } catch (e) {} }
  console.error('council_render_fixture: jsdom not found. Install it (npm i jsdom) or provide /tmp/domtest/node_modules/jsdom.');
  process.exit(2);
}
var JSDOM = resolveJSDOM();

var REPO = path.join(__dirname, '..', '..');
var EMBED = path.join(REPO, 'campaign-finance/elections/reference/council-embed.html');
var DATA = path.join(REPO, 'campaign-finance/council-data.json');
var WARD = 42, TARGET = 'ward-42-brendan-reilly';   // the sampled committee: most rows, REAL quality
var SYNTH = 12345.67, SYNTH_UNDATED = 999.99;

var T = { n: 0, fail: 0, ok: function (name, cond, note) {
  this.n++; if (!cond) this.fail++;
  console.log((cond ? 'PASS  ' : 'FAIL  ') + name + (note ? '\n        ' + note : ''));
} };

function sha(p) { return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'); }
function money(s) { var m = String(s).replace(/[^0-9.]/g, ''); return m ? Number(m) : null; }
// F-1b: the page warns, by design, when the votes file or the full file fails; the fixture's boots
// take those paths on purpose. Only those three warnings are dropped; any other warning still prints.
function quietF1b(w) {
  var warn = w.console.warn.bind(w.console);
  w.console.warn = function (m) {
    if (/^IPG: (votes file failed|campaign finance data failed|data failed to load)/.test(String(m))) return;
    return warn.apply(null, arguments);
  };
}

/* Boot an embed source string over an in-memory data object and drive to a ward profile.
 * The fetch shim is the whole isolation story: nothing is written, so nothing can leak
 * into an artifact the tripwire reads. */
function boot(embedHtml, data, opts) {
  opts = opts || {};
  return new Promise(function (resolve) {
    var dom = new JSDOM('<!doctype html><html><body>' + embedHtml + '</body></html>', {
      runScripts: 'dangerously', pretendToBeVisual: true,
      beforeParse: function (w) {
        w.fetch = function (u) {
          return String(u).indexOf('council-data.json') >= 0
            ? Promise.resolve({ ok: true, json: function () { return Promise.resolve(data); } })
            : Promise.resolve({ ok: false, status: 404, json: function () { return Promise.resolve({}); } });
        };
        w.scrollTo = function () {};
        quietF1b(w);
      }
    });
    setTimeout(function () {
      var doc = dom.window.document, app = doc.getElementById('ipg-council-app');
      var ws = doc.getElementById('ipg-ward-sel');
      ws.value = String(opts.ward || WARD); ws.onchange();
      setTimeout(function () {
        if (opts.cycle) {                       // optional cycle switch
          var cs = doc.getElementById('ipg-cf-cycle-sel');
          if (cs) { cs.value = opts.cycle; cs.onchange(); }
        }
        setTimeout(function () {
          if (opts.showAll) {                   // expand the top-10 cap so ALL rows are in the DOM
            var tg = doc.getElementById('ipg-cf-toggle');
            if (tg) tg.onclick();
          }
          setTimeout(function () {
            resolve({ dom: dom, doc: doc, app: app, html: app.innerHTML, text: app.textContent || '' });
          }, 250);
        }, 250);
      }, 400);
    }, 1400);
  });
}

function withSynthetic(base, opts) {
  var d = JSON.parse(base);
  opts = opts || {};
  if (opts.aggregate !== false) {
    d.donors['_agg-fixture'] = { name: 'Small-dollar contributions (fixture)', type: 'Aggregate',
      parent_id: '_agg-fixture', industries: [], flags: [] };
    d.contributions.push({ id: 'fixture-agg-1', donor_id: '_agg-fixture', committee_id: TARGET,
      amount: SYNTH, date: '2024-06-30', cycle: '2027', contribution_type: 'Individual Contribution',
      is_aggregate: true, donor_count: 400, contribution_count: 512 });
  }
  if (opts.undated) {
    d.donors['_undated-fixture'] = { name: 'Undated donor (fixture)', type: 'Individual',
      parent_id: '_undated-fixture', industries: [], flags: [] };
    d.contributions.push({ id: 'fixture-undated-1', donor_id: '_undated-fixture',
      committee_id: TARGET, amount: SYNTH_UNDATED, date: null, cycle: 'undated',
      contribution_type: 'Individual Contribution' });
  }
  if (opts.pre2011) {
    d.donors['_pre2011-fixture'] = { name: 'Pre-2011 donor (fixture)', type: 'Individual',
      parent_id: '_pre2011-fixture', industries: [], flags: [] };
    d.contributions.push({ id: 'fixture-pre-1', donor_id: '_pre2011-fixture',
      committee_id: TARGET, amount: 4444.44, date: '2009-03-01', cycle: 'pre-2011',
      contribution_type: 'Individual Contribution' });
  }
  return d;
}

(async function () {
  // ---- E1.4 / F3: capture the no-writes baseline BEFORE anything runs ----------------
  var preEmbed = sha(EMBED), preData = sha(DATA);
  var preTree = execFileSync('git', ['status', '--porcelain'], { cwd: REPO, encoding: 'utf8' });

  var baseRaw = fs.readFileSync(DATA, 'utf8');
  var embedNow = fs.readFileSync(EMBED, 'utf8');
  var embedHead = execFileSync('git',
    ['show', 'HEAD:campaign-finance/elections/reference/council-embed.html'],
    { cwd: REPO, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

  console.log('council_render_fixture (REPAIR-AGG-1 / R4) — ward ' + WARD + ', committee ' + TARGET + '\n');

  // Rulings 74a/76b/82a: small gifts (unitemized) count in Raised as their own line. The oracle
  // restates 82a here, independently of the embed: a report's figure belongs to the cycle its
  // period END falls in, read from the artifact's own cycle table; before every cycle is
  // 'pre-2011', in no cycle is 'undated'.
  function sgCycleOf(cycles, date) {
    var earliest = null, code;
    for (code in cycles) {
      var c = cycles[code] || {};
      if (c.start && (earliest === null || c.start < earliest)) earliest = c.start;
      if ((c.start == null || date >= c.start) && (c.end == null || date <= c.end)) return code;
    }
    return (earliest !== null && date < earliest) ? 'pre-2011' : 'undated';
  }
  function sgIn(d, view) {   // view: a cycle code, 'all' (in-subject) or 'pre-2011'
    var cm = (d.committees || {})[TARGET] || {};
    return (cm.unitemized_periods || []).reduce(function (s, p) {
      var c = sgCycleOf(d.cycles || {}, p.end);
      var inView = view === 'all' ? (c !== 'pre-2011' && c !== 'undated') : c === view;
      return s + (inView ? Number(p.amount || 0) : 0);
    }, 0);
  }
  var SG_CUR = sgIn(JSON.parse(baseRaw), JSON.parse(baseRaw).current_cycle);

  // ---- assert 1 (E1.1) + assert 3 (E1.3) --------------------------------------------
  var real = await boot(embedNow, JSON.parse(baseRaw), { showAll: true });
  var synth = await boot(embedNow, withSynthetic(baseRaw), { showAll: true });

  var realRaised = money((real.text.match(/\$([\d,]+)\s*Raised/) || [])[1]);
  var synthRaised = money((synth.text.match(/\$([\d,]+)\s*Raised/) || [])[1]);

  // the line, located structurally: the one .ipg-cf-row that is NOT clickable and carries
  // no donor id — non-clickability is the E2 property, asserted rather than assumed.
  function lineNode(r) {
    var out = null;
    r.app.querySelectorAll('.ipg-cf-row').forEach(function (el) {
      if (!el.classList.contains('ipg-cf-clickable') && !el.getAttribute('data-donor-id')
          && /Small-dollar and un-itemized contributions/.test(el.textContent)) out = el;
    });
    return out;
  }
  var ln = lineNode(synth);
  var lineAmt = ln ? money(ln.querySelector('.amount').textContent) : null;

  // itemized rows visible in the DOM (show-all expanded), summed from RENDERED amounts
  function rowSum(r) {
    var s = 0, n = 0;
    r.app.querySelectorAll('.ipg-cf-row.ipg-cf-clickable[data-donor-id] .amount').forEach(function (a) {
      s += money(a.textContent); n++;
    });
    return { sum: s, n: n };
  }
  var rs = rowSum(synth);
  var reconciled = rs.sum + (lineAmt || 0);
  // Displayed dollars are per-row rounded (fmtMoney), so the reader-performable
  // reconciliation carries a rounding band of +/- 0.5 per rendered row. The EXACT identity
  // is asserted on unrounded values by the independent oracle below.
  var band = Math.ceil((rs.n + 1) / 2);

  T.ok('[E1.1] the disclosure line renders when the class is present, non-clickable and last',
    !!ln && synth.app.querySelectorAll('.ipg-cf-row')[synth.app.querySelectorAll('.ipg-cf-row').length - 1] === ln,
    'line amount ' + lineAmt + ' | rendered itemized rows ' + rs.n);

  // independent oracle: recompute the partition from the injected data, never from the DOM
  // or the embed's internals (PS-82 — a check does not consume its subject).
  var od = withSynthetic(baseRaw), cy = null;
  (function () {
    var tmp = JSON.parse(baseRaw); cy = tmp.current_cycle;
  })();
  // AUDIT-2 M2: an other receipt is in no total, unless it is a listed pair's row (PS-142). Restated
  // here, not read from the embed.
  function isOther(c) { return c.contribution_type === 'Other Receipt' && !c.is_own_committee; }
  var scoped = od.contributions.filter(function (c) {
    return c.committee_id === TARGET && c.cycle === cy && !isOther(c);
  });
  var oracleTotal = scoped.reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var oracleAgg = scoped.filter(function (c) {
    var dn = od.donors[c.donor_id]; return dn && dn.type === 'Aggregate';
  }).reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var oracleItemized = oracleTotal - oracleAgg;

  T.ok('[E1.1] EXACT identity on unrounded values: itemized + line == headline total',
    Math.abs((oracleItemized + oracleAgg) - oracleTotal) < 0.005,
    'itemized ' + oracleItemized.toFixed(2) + ' + line ' + oracleAgg.toFixed(2) +
    ' == total ' + oracleTotal.toFixed(2));
  T.ok('[E1.1] the rendered line equals the oracle residual, and the visible list reconciles to the headline within the display-rounding band',
    lineAmt === Math.round(oracleAgg) && Math.abs(reconciled + SG_CUR - synthRaised) <= band + 1,
    'rendered rows ' + rs.sum + ' + line ' + lineAmt + ' + small gifts ' + Math.round(SG_CUR) + ' = ' + Math.round(reconciled + SG_CUR) +
    ' vs headline ' + synthRaised + ' (band +/-' + band + ' over ' + (rs.n + 1) + ' rounded rows)');

  // AUDIT-2 M2: restated on the oracle. The assert compared the two rounded headlines' difference
  // to the rounded synthetic amount, which holds only when the real total's cents round the same
  // way before and after the amount is added; it held at every vintage until other receipts left
  // the total. Each headline is now compared to the oracle's own sum, rounded as the page rounds.
  T.ok('[E1.3] the headline moves by exactly the synthetic amount — disclosure, not counting',
    synthRaised === Math.round(oracleTotal + SG_CUR) && realRaised === Math.round(oracleTotal - oracleAgg + SG_CUR) &&
    Math.abs(oracleAgg - SYNTH) < 0.005,
    realRaised + ' -> ' + synthRaised + ' (oracle ' + (oracleTotal - oracleAgg).toFixed(2) + ' -> ' + oracleTotal.toFixed(2) +
    ', synthetic ' + SYNTH + ')');

  // ---- 74a/76b/83a: the small-gifts tile, its share, the bar segment, and a bite --------------
  var SG_NOTE = 'Gifts of $150 or less in a reporting period, which Illinois reports as one total, not by donor.';
  var rd0 = JSON.parse(baseRaw), indiv0 = rd0.contributions.filter(function (c) {
    var dn = rd0.donors[c.donor_id];
    return c.committee_id === TARGET && c.cycle === rd0.current_cycle && !isOther(c) && !c.is_own_committee && !c.is_self && dn && dn.type === 'Individual';
  }).reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var tileNode = real.doc.querySelector('.ipg-cf-smallgifts');
  var wantShare = (indiv0 + SG_CUR) > 0 ? Math.round(SG_CUR / (indiv0 + SG_CUR) * 100) + '% of individual giving' : null;
  T.ok('[SG/ALDER] the small-gifts tile states the current cycle\u2019s small gifts, their share of individual giving and the ruled note',
    !!tileNode && tileNode.textContent.indexOf('$' + Math.round(SG_CUR).toLocaleString('en-US')) >= 0 &&
    (!wantShare || tileNode.textContent.indexOf(wantShare) >= 0) && tileNode.textContent.indexOf(SG_NOTE) >= 0,
    tileNode ? tileNode.textContent.slice(0, 120) : 'no tile');
  var sgSeg = real.doc.querySelector('.ipg-dollarbar-static[title^="Small gifts (unitemized)"]');
  T.ok('[SG/ALDER] the bar carries a static Small gifts segment (no click, no filter) when the committee has small gifts',
    sgIn(rd0, 'all') > 0 ? (!!sgSeg && sgSeg.tagName === 'DIV' && !sgSeg.getAttribute('data-industry')) : !sgSeg);
  var sgBite = JSON.parse(baseRaw);
  sgBite.committees[TARGET].unitemized_periods = (sgBite.committees[TARGET].unitemized_periods || []).concat([
    { beg: '2026-01-01', end: (sgBite.cycles[sgBite.current_cycle] || {}).start || '2026-03-31', amount: 1000, d2_doc: 'fixture' }]);
  var bSg = await boot(embedNow, sgBite, { showAll: true });
  var bSgRaised = money((bSg.text.match(/\$([\d,]+)\s*Raised/) || [])[1]);
  T.ok('[SG/BITE] a constructed $1,000 small-gifts report in the current cycle moves Raised by exactly $1,000 and adds no donor row',
    bSgRaised === realRaised + 1000 && bSg.doc.querySelectorAll('.ipg-cf-row').length === real.doc.querySelectorAll('.ipg-cf-row').length,
    realRaised + ' -> ' + bSgRaised);

  // ---- assert 2 (E1.2) — real data: no line, and byte-identical to the pre-restore embed
  var headReal = await boot(embedHead, JSON.parse(baseRaw), { showAll: true });
  T.ok('[E1.2] on real data the line renders NOTHING — no node, no empty row, no $0 line',
    lineNode(real) === null && !/Small-dollar and un-itemized contributions/.test(real.text));
  // ruling 73a (2026-10-18): the average tile is relabelled and a note follows the tiles; both are
  // normalised away on each side so the comparison still bites on any OTHER change to the profile.
  // Rulings 74a/76b (2026-10-20): the small-gifts tile, the Raised figure that now counts them, and
  // the bar's small-gifts segment and legend row are normalised away too; the bar's other segments
  // are compared with their widths stripped, since the new segment rescales them.
  // Rulings 120b/121b (2026-10-22): the VoteTrack mark above the title is normalised away too,
  // and asserted present exactly once on its own, below, so the normalisation cannot hide its loss.
  var TRACK = /<p class="ipg-track"><svg [^>]*aria-hidden="true"[^>]*>.*?<\/svg><span><b>Vote<\/b>Track<\/span><\/p>/g;
  var norm73 = function (h) {
    return h.replace(TRACK, '').replace(/<p class="ipg-cf-meta ipg-cf-avgnote">[^<]*<\/p>/g, '').replace(/Avg\. itemized gift/g, 'Avg. gift')
      .replace(/<div class="ipg-cf-smallgifts">.*?<\/span><\/div>/g, '')
      .replace(/<div class="num serif">\$[\d,]+<\/div><div class="lab">Raised<\/div>/g, '<div class="num serif">RAISED</div><div class="lab">Raised</div>')
      .replace(/<div class="ipg-dollarbar-seg ipg-dollarbar-static"[^>]*title="Small gifts \(unitemized\)[^"]*">.*?<\/div>/g, '')
      .replace(/<div class="ipg-dollarbar-legend-item"><span class="ipg-dollarbar-legend-swatch" style="background:#D4A24C"><\/span><span class="ipg-dollarbar-legend-label">Small gifts \(unitemized\)<\/span>.*?<\/span><\/div>/g, '')
      .replace(/flex:[\d.e+-]+ 0 0/g, 'flex:W').replace(/\(\d+(\.\d)?%\)/g, '(P)').replace(/<span class="ipg-dollarbar-(?:legend-)?pct">[^<]*<\/span>/g, '');
  };
  // Ruling 127-1 (2026-10-22): votes cast before a mid-term appointment are the former alder's and carry
  // an asterisk; counts still include them. Ward 35 (Quezada, 2025-04-07) and Ward 27 (Burnett III,
  // 2025-09-25), on real data; Ward 42 (the sampled ward, no seat change) carries none.
  var seatOut = {};
  for (var sw of [35, 27]) {
    var sr = await boot(embedNow, JSON.parse(baseRaw), { ward: sw });
    seatOut[sw] = { n: sr.doc.querySelectorAll('.ipg-vote .ipg-pred').length, text: sr.text };
    sr.dom.window.close(); sr = null;
  }
  var seatBase = JSON.parse(baseRaw), seatDates = {};
  (seatBase.rollcall.votes || []).forEach(function (v) { seatDates[v.id] = v.date; });
  var seatExpect = function (since) { return seatBase.votemeta.filter(function (vm) { return seatDates[vm.vote_id] && seatDates[vm.vote_id] < since; }).length; };
  var e35 = seatExpect('2025-04-07'), e27 = seatExpect('2025-09-25'), n42 = real.doc.querySelectorAll('.ipg-vote .ipg-pred').length;
  seatBase = null;
  T.ok('[SEAT/PRED] key votes before the appointment carry the asterisk and the note names the former alder (127-1)',
    seatOut[35].n === e35 && seatOut[27].n === e27 && e35 > 0 && e27 > 0 && n42 === 0
      && /former Ald\. Carlos Ramirez-Rosa, before Anthony Quezada took the seat on April 7, 2025/.test(seatOut[35].text)
      && /former Ald\. Walter Burnett Jr\., before Walter Burnett III took the seat on September 25, 2025/.test(seatOut[27].text),
    'ward 35 ' + seatOut[35].n + '/' + e35 + ' · ward 27 ' + seatOut[27].n + '/' + e27 + ' · ward 42 ' + n42);
  T.ok('[BRAND/MARK] the VoteTrack mark renders exactly once, above the title, decorative (120b, 121b)',
    (real.html.match(TRACK) || []).length === 1 && real.html.search(TRACK) < real.html.indexOf('ipg-title'),
    'marks ' + (real.html.match(TRACK) || []).length);
  // CLERK-1 (rulings CR-1..17): the "Key Votes" heading reads "Key Positions", featured sign-on letters
  // follow the key votes as cards, and the footer names the Clerk's report and the letters. All three are
  // normalised away on each side, and asserted on their own just below, so the normalisation cannot hide them.
  var LETTER_CARD = /<div class="ipg-vote ipg-letter">.*?<div class="ipg-vote-desc">[^<]*<\/div><\/div>/g;
  var FOOT_CLERK = /\u201ckey positions\u201d are the votes and public letters that drew significant public attention\. (Positions are the factual roll-call record \u2014 Yes, No, Present, or Absent \u2014 as recorded by the City Clerk), (via DataMade\u2019s Councilmatic) or, where Councilmatic is missing a vote or records it differently, the Clerk\u2019s published roll-call report\./;
  var normClerk = function (h) {
    return norm73(h).replace(LETTER_CARD, '').replace('<div class="ipg-section-h">Key Positions</div>', '<div class="ipg-section-h">Key Votes</div>')
      .replace(FOOT_CLERK, '\u201ckey votes\u201d are the ones that drew significant public attention. $1 $2.');
  };
  var featLetters = ((JSON.parse(baseRaw).public_positions || {}).letters || []).filter(function (l) { return l.featured; });
  var cards42 = (real.html.match(LETTER_CARD) || []).length;
  T.ok('[CLERK/CARD] the profile heads its key items \u201cKey Positions\u201d once, carries one letter card per featured letter, and its footer names the Clerk\u2019s report (CLERK-1)',
    (real.html.match(/<div class="ipg-section-h">Key Positions<\/div>/g) || []).length === 1 && !/>Key Votes</.test(real.html)
      && cards42 === featLetters.length && FOOT_CLERK.test(real.html),
    'letter cards ' + cards42 + '/' + featLetters.length);
  // CLERK-1, CR-13a and CR-20a: letters on synthetic data, so the labels are proved while the live tab is
  // still empty. LX was open to the whole Council and ward 42 signed it; LY was not open and ward 1 signed it.
  var lettersRun = async function (src) {
    var d = JSON.parse(baseRaw), L = function (id, open, signer) {
      return { id: id, date: '2026-12-01', title: 'Letter ' + id, description: 'd', circulated_by: 'c', source_url: 'https://example.org/' + id,
        seal: 's', open_to_whole_council: open, featured: true, signers: [signer] };
    };
    d.public_positions = { letters: [L('LX', true, 42), L('LY', false, 1)] };
    var r = await boot(src, d), out = {};
    out.card = [].map.call(r.doc.querySelectorAll('.ipg-letter .ipg-pill'), function (e) { return e.textContent; }).join('|');
    r.doc.querySelector('.ipg-tab[data-v="ranking"]').onclick();
    var heads = [].map.call(r.doc.querySelectorAll('.ipg-matrix thead .mx-th-label'), function (e) { return e.textContent; });
    var col = function (t) {
      var i = heads.indexOf(t) + 1, n = {};
      [].forEach.call(r.doc.querySelectorAll('.ipg-matrix tbody tr'), function (tr) { var c = tr.children[i].textContent; n[c] = (n[c] || 0) + 1; });
      return Object.keys(n).sort().map(function (k) { return k + ' ' + n[k]; }).join(', ');
    };
    out.open = heads.indexOf('Letter LX') < 0 ? 'absent' : col('Letter LX');
    out.closed = heads.indexOf('Letter LY') < 0 ? 'absent' : col('Letter LY');
    r.dom.window.close();
    return out;
  };
  var lettersOk = function (o) { return o.card === 'Signed|NA' && o.open === 'Did not sign 49, Signed 1' && o.closed === 'NA 49, Signed 1'; };
  var lr = await lettersRun(embedNow);
  T.ok('[CLERK/LETTERS] a letter reads Signed, Did not sign or NA on the profile and in the Compare grid (CR-13a, CR-20a)',
    lettersOk(lr), 'card ' + lr.card + ' · open: ' + lr.open + ' · not open: ' + lr.closed);
  var lb = await lettersRun(embedNow.replace("(l.open_to_whole_council?'unsigned':'na')", "'unsigned'"));
  T.ok('[CLERK/LETTERS] bites: a page that calls every non-signer \u201cDid not sign\u201d fails it', !lettersOk(lb), 'card ' + lb.card + ' · not open: ' + lb.closed);
  T.ok('[E1.2/E7] the ward profile is BYTE-IDENTICAL to the pre-restore embed at HEAD on real data (ruling 73a\u2019s label and note, the 120b mark and CLERK-1\u2019s heading, letter cards and footer normalised)',
    normClerk(real.html) === normClerk(headReal.html),
    normClerk(real.html) === normClerk(headReal.html) ? 'profile innerHTML sha ' + crypto.createHash('sha256').update(real.html).digest('hex').slice(0, 16)
      : 'DIFFERS: post ' + real.html.length + ' chars vs pre ' + headReal.html.length);

  // ---- assert 5 (E5) — undated renders in no view; curated total == pre-2011 subset ----
  var u = withSynthetic(baseRaw, { aggregate: false, undated: true, pre2011: true });
  var uCur = await boot(embedNow, u, { showAll: true });
  var uAll = await boot(embedNow, u, { showAll: true, cycle: 'all' });
  var uPre = await boot(embedNow, u, { showAll: true, cycle: 'pre-2011' });
  var seen = function (r) { return /Undated donor \(fixture\)/.test(r.text); };
  T.ok('[E5] a synthetic undated row appears in NO view (current, all cycles, before-May-2011)',
    !seen(uCur) && !seen(uAll) && !seen(uPre),
    'current=' + seen(uCur) + ' all=' + seen(uAll) + ' curated=' + seen(uPre));
  var preSubset = u.contributions.filter(function (c) {
    return c.committee_id === TARGET && c.cycle === 'pre-2011' && !isOther(c);   // M2
  }).reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var curatedRaised = money((uPre.text.match(/\$([\d,]+)\s*Raised/) || [])[1]);
  T.ok('[E5] the curated view total equals the pre-2011 subset EXACTLY (undated excluded)',
    curatedRaised === Math.round(preSubset + sgIn(u, 'pre-2011')),
    'curated headline ' + curatedRaised + ' vs pre-2011 subset ' + preSubset.toFixed(2) +
    ' (the undated $' + SYNTH_UNDATED + ' is in neither collection)');

  // ---- M5 (PS-142) — the other-committee line and chips, on a constructed row -------------
  // A synthetic donor gives the target committee one stamped row. The stamp is what the page
  // reads; the closed list and the builder that writes the stamp are the validator's subject.
  var OWN_AMT = 7777;
  var od = JSON.parse(baseRaw);
  od.donors['_own-fixture'] = { name: 'Own-committee donor (fixture)', type: 'PAC',
    parent_id: '_own-fixture', industries: [], flags: [] };
  od.contributions.push({ id: 'fixture-own-1', donor_id: '_own-fixture', committee_id: TARGET,
    amount: OWN_AMT, date: '2024-06-30', cycle: '2027', contribution_type: 'Transfer In',
    is_own_committee: true });
  var own = await boot(embedNow, od, { showAll: true });
  var ownLine = own.app.querySelector('.ipg-cf-ownline');
  var ownChips = [].slice.call(own.app.querySelectorAll('.ipg-cf-own'));
  var ownRow = own.app.querySelector('.ipg-cf-row[data-donor-id="_own-fixture"]');
  T.ok('[M5/OWN] the line under the tiles states the stamped money in whole dollars, and Raised includes it',
    !!ownLine && ownLine.textContent === 'From the candidate\u2019s other committee: $7,777, included in Raised.' &&
    money((own.text.match(/\$([\d,]+)\s*Raised/) || [])[1]) === realRaised + OWN_AMT,
    ownLine ? ownLine.textContent : 'no line');
  T.ok('[M5/OWN] exactly the stamped donor\u2019s row carries the chip, and unstamped data renders neither line nor chip',
    ownChips.length === 1 && !!ownRow && ownRow.contains(ownChips[0]) &&
    ownChips[0].textContent === 'From the candidate\u2019s other committee' &&
    real.app.querySelectorAll('.ipg-cf-own, .ipg-cf-ownline').length === 0,
    ownChips.length + ' chip(s) on the constructed data, ' +
    real.app.querySelectorAll('.ipg-cf-own, .ipg-cf-ownline').length + ' on the real ward');

  // ---- AUDIT-2 M2 — the other-receipts line, the loan chips, and a listed pair's row --------
  // One constructed boot. Four synthetic donors give the target committee, in the current cycle:
  // an other receipt; a loan; a gift and a loan; and an other receipt stamped is_own_committee.
  // Every expectation is recomputed here from the rows, real and constructed.
  var M2_OTHER = 5555.55, M2_LOAN = 4000, M2_GIFT = 1000, M2_PART = 2500, M2_OWN = 3333;
  var md = JSON.parse(baseRaw);
  [['_m2-other', 'Other-receipt payer (fixture)', 'Business'], ['_m2-loan', 'Lender (fixture)', 'Individual'],
   ['_m2-mixed', 'Lender and donor (fixture)', 'Individual'], ['_m2-own', 'Own-committee payer (fixture)', 'PAC']].forEach(function (x) {
    md.donors[x[0]] = { name: x[1], type: x[2], parent_id: x[0], industries: [], flags: [] };
  });
  function m2row(id, donor, amount, type, extra) {
    var r = { id: id, donor_id: donor, committee_id: TARGET, amount: amount, date: '2024-06-30', cycle: cy, contribution_type: type };
    Object.keys(extra || {}).forEach(function (k) { r[k] = extra[k]; });
    md.contributions.push(r);
  }
  m2row('fixture-m2-other-1', '_m2-other', M2_OTHER, 'Other Receipt');
  m2row('fixture-m2-loan-1', '_m2-loan', M2_LOAN, 'Loan Received', { is_loan: true });
  m2row('fixture-m2-mixed-1', '_m2-mixed', M2_GIFT, 'Individual Contribution');
  m2row('fixture-m2-mixed-2', '_m2-mixed', M2_PART, 'Loan Received', { is_loan: true });
  m2row('fixture-m2-own-1', '_m2-own', M2_OWN, 'Other Receipt', { is_own_committee: true });
  var mRows = md.contributions.filter(function (c) { return c.committee_id === TARGET && c.cycle === cy; });
  var mOther = mRows.filter(isOther), mCounted = mRows.filter(function (c) { return !isOther(c); });
  var mOtherAmt = mOther.reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var mRaised = mCounted.reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var mCountedReal = JSON.parse(baseRaw).contributions.filter(function (c) { return c.committee_id === TARGET && c.cycle === cy && !isOther(c); })
    .reduce(function (s, c) { return s + (c.amount || 0); }, 0);
  var loanBy = {}, totalBy = {};
  mCounted.forEach(function (c) {
    totalBy[c.donor_id] = (totalBy[c.donor_id] || 0) + (c.amount || 0);
    if (c.is_loan) loanBy[c.donor_id] = (loanBy[c.donor_id] || 0) + (c.amount || 0);
  });
  var m2 = await boot(embedNow, md, { showAll: true });
  var oLine = m2.app.querySelector('.ipg-cf-otherline');
  var oText = oLine ? oLine.textContent : '';
  var oWant = 'Other receipts: $' + Math.round(mOtherAmt).toLocaleString() + ', not counted in Raised. Show the ' + mOther.length + ' receipts \u2193';
  var m2Raised = money((m2.text.match(/\$([\d,]+)\s*Raised/) || [])[1]);
  var payerRow = m2.app.querySelector('.ipg-cf-row[data-donor-id="_m2-other"]');
  var chipText = function (id) {
    var row = m2.app.querySelector('.ipg-cf-row[data-donor-id="' + id + '"]'), ch = row && row.querySelector('.ipg-cf-loan');
    return row ? (ch ? ch.textContent : '(no chip)') : '(no row)';
  };
  var chipRows = [].slice.call(m2.app.querySelectorAll('.ipg-cf-loan')).map(function (ch) {
    var row = ch.closest('.ipg-cf-row'); return row ? row.getAttribute('data-donor-id') : null;
  }).sort();
  var loanDonors = Object.keys(loanBy).sort();
  var ownRow2 = m2.app.querySelector('.ipg-cf-row[data-donor-id="_m2-own"]');
  var ownLine2 = m2.app.querySelector('.ipg-cf-ownline');
  var ownText2 = ownLine2 ? ownLine2.textContent : '';
  // the list the line opens: clicked last, because it re-renders the profile
  var tg2 = m2.doc.getElementById('ipg-cf-other-toggle'); if (tg2) tg2.onclick();
  var list2 = m2.app.querySelector('.ipg-cf-otherlist'), listText = list2 ? list2.textContent : '';
  var payers = {}; mOther.forEach(function (c) { payers[c.donor_id] = 1; });
  T.ok('[M2/OTHER] the line states the cycle\u2019s other receipts and their count, Raised leaves them out, and a payer is in no donor row and in the list the line opens',
    oText === oWant && m2Raised === Math.round(mRaised + SG_CUR) && !payerRow && !!list2 &&
    list2.querySelectorAll('.ipg-cf-meta').length === Object.keys(payers).length &&
    listText.indexOf('Other-receipt payer (fixture)$' + Math.round(M2_OTHER).toLocaleString() + ' \u00b7 1 receipt') >= 0 &&
    list2.querySelectorAll('.ipg-cf-clickable, [data-donor-id]').length === 0 &&
    (m2.app.querySelector('.ipg-cf-otherline') || { textContent: '' }).textContent.indexOf('Hide \u2191') >= 0,
    (oText || 'no line') + ' | Raised ' + m2Raised + ' vs oracle ' + mRaised.toFixed(2) + ' | ' +
    (list2 ? list2.querySelectorAll('.ipg-cf-meta').length : 0) + ' payer line(s) for ' + Object.keys(payers).length + ' payer(s)');
  T.ok('[M2/LOAN] a row that is all loans reads \u201cLoan\u201d, a row that is partly loans states the amount, both stay in Raised, and exactly the donors with loan money carry a chip',
    chipText('_m2-loan') === 'Loan' && chipText('_m2-mixed') === 'Includes $' + M2_PART.toLocaleString() + ' in loans' &&
    JSON.stringify(chipRows) === JSON.stringify(loanDonors) && loanDonors.length >= 2 &&
    loanDonors.every(function (id) {
      var row = m2.app.querySelector('.ipg-cf-row[data-donor-id="' + id + '"]'), ch = row && row.querySelector('.ipg-cf-loan');
      return !!ch && ch.textContent === (loanBy[id] >= totalBy[id] - 0.005 ? 'Loan' : 'Includes $' + Math.round(loanBy[id]).toLocaleString() + ' in loans');
    }),
    chipText('_m2-loan') + ' | ' + chipText('_m2-mixed') + ' | ' + chipRows.length + ' chip(s) for ' + loanDonors.length + ' donor(s) with loan money');
  T.ok('[M2/OWN] a listed pair\u2019s row filed as an other receipt is counted in Raised and marked, and is not on the other-receipts line (PS-142)',
    !!ownRow2 && !!ownRow2.querySelector('.ipg-cf-own') &&
    ownText2 === 'From the candidate\u2019s other committee: $' + M2_OWN.toLocaleString() + ', included in Raised.' &&
    mOther.every(function (c) { return c.donor_id !== '_m2-own'; }) && listText.indexOf('Own-committee payer') < 0,
    ownText2 || 'no line');

  // The line follows the view: every cycle, and the before-2011 view. Same constructed data.
  var m2All = await boot(embedNow, md, { cycle: 'all' }), m2Pre = await boot(embedNow, md, { cycle: 'pre-2011' });
  var everyRow = md.contributions.filter(function (c) { return c.committee_id === TARGET && isOther(c); });
  var allAmt = everyRow.filter(function (c) { return c.cycle !== 'pre-2011' && c.cycle !== 'undated'; });
  var preAmt = everyRow.filter(function (c) { return c.cycle === 'pre-2011'; });
  var lineOf = function (r) { var l = r.app.querySelector('.ipg-cf-otherline'); return l ? l.textContent : ''; };
  var wantLine = function (rows) {
    return 'Other receipts: $' + Math.round(rows.reduce(function (s, c) { return s + (c.amount || 0); }, 0)).toLocaleString() +
      ', not counted in Raised. Show the ' + rows.length + (rows.length === 1 ? ' receipt' : ' receipts') + ' \u2193';
  };
  T.ok('[M2/OTHER] the line follows the view: every cycle, and the before-2011 view',
    allAmt.length > mOther.length && preAmt.length > 0 && lineOf(m2All) === wantLine(allAmt) && lineOf(m2Pre) === wantLine(preAmt),
    'all cycles: ' + lineOf(m2All) + ' | before 2011: ' + lineOf(m2Pre));

  // ---- AUDIT-2 M2 — the other surfaces of the tool: one constructed other receipt moves none --
  // The donor is a real one, chosen by rule: the largest of the 150 donors Follow the money offers
  // (two or more alders, ranked by what they gave ward committees) that stands alone (its own
  // parent, in no cluster), is not a candidate or a listed own-committee giver, carries a
  // substantive industry tag, gives another ward's committee in the current cycle, and has never
  // given the target. If the row leaked into a total it would show as new money for that donor,
  // that industry and one more alder. The same row filed as a contribution is the bite.
  var base2 = JSON.parse(baseRaw), toTarget = {}, toOther = {}, relTot = {}, relWards = {}, ownGiver = {};
  base2.contributions.forEach(function (c) {
    if (c.committee_id === TARGET) toTarget[c.donor_id] = 1;
    if (c.is_own_committee) ownGiver[c.donor_id] = 1;
    var cm = base2.committees[c.committee_id] || {};
    var dn0 = base2.donors[c.donor_id];
    if (cm.ward != null && c.cycle !== 'pre-2011' && c.cycle !== 'undated' && !isOther(c) && dn0 && dn0.type !== 'Aggregate') {
      relTot[c.donor_id] = (relTot[c.donor_id] || 0) + (c.amount || 0); (relWards[c.donor_id] || (relWards[c.donor_id] = {}))[cm.ward] = 1;
    }
    if (c.committee_id !== TARGET && c.cycle === cy && cm.ward != null && !isOther(c) && c.contribution_type !== 'IE Committee Dues Transfer' && !toOther[c.donor_id]) toOther[c.donor_id] = cm.ward;
  });
  var clustered = {};
  Object.keys(base2.donor_clusters || {}).forEach(function (k) { ((base2.donor_clusters[k] || {}).members || []).forEach(function (m) { clustered[m] = 1; }); });
  var offered = Object.keys(relTot).filter(function (id) { return Object.keys(relWards[id]).length >= 2; })
    .sort(function (p, q) { return relTot[q] - relTot[p] || (p < q ? -1 : 1); }).slice(0, 150);
  var X = offered.filter(function (id) {
    var dn = base2.donors[id];
    return dn.parent_id === id && !clustered[id] && dn.type !== 'Candidate' && !ownGiver[id] && !toTarget[id] && toOther[id] != null &&
      (dn.industries || []).some(function (t) { return t !== 'unclassified' && t !== 'individual'; });
  })[0];
  var W2 = X ? toOther[X] : null, X_AMT = 6543.21;
  function withRow(type) {
    var d = JSON.parse(baseRaw);
    d.contributions.push({ id: 'fixture-m2-x-1', donor_id: X, committee_id: TARGET, amount: X_AMT, date: '2024-06-30', cycle: cy, contribution_type: type });
    return d;
  }
  function wait(r, ms) { return new Promise(function (res) { r.dom.window.setTimeout(res, ms); }); }
  async function tour(r) {      // the profile first, then the tabs a leak would reach, then the donor's own profile
    var q = function (s) { return r.doc.querySelector(s); }, o = {};
    o.raised = money((r.app.textContent.match(/\$([\d,]+)\s*Raised/) || [])[1]);
    o.line = lineOf(r); o.rowForX = !!r.app.querySelector('.ipg-cf-row[data-donor-id="' + X + '"]');
    q('.ipg-tab[data-v="lookup"]').onclick(); await wait(r, 60);
    o.flagsTab = !!q('.ipg-sub-tab[data-sub="flags"]'); for (var s of ['industries', 'alder-mix']) { q('.ipg-sub-tab[data-sub="' + s + '"]').onclick(); await wait(r, 60); o[s] = r.app.textContent; }   // no flags sub-tab: flags off (rulings 45b, 67a)
    q('.ipg-tab[data-v="relationship"]').onclick(); await wait(r, 200);
    var rd = q('#ipg-rel-donor'); if (rd) { rd.value = X; rd.onchange(); await wait(r, 200); }
    o.relPicked = !!q('#ipg-rel-donor') && q('#ipg-rel-donor').value === X; o.relationship = r.app.textContent;
    q('.ipg-tab[data-v="member"]').onclick(); await wait(r, 60);
    var ws = q('#ipg-ward-sel'); ws.value = String(W2); ws.onchange(); await wait(r, 200);
    var tg = q('#ipg-cf-toggle'); if (tg) { tg.onclick(); await wait(r, 60); }
    var row = r.app.querySelector('.ipg-cf-row[data-donor-id="' + X + '"]');
    if (row) { row.onclick(); await wait(r, 60); }
    var mod = q('#ipg-modal-overlay .ipg-modal'); o.modal = mod ? mod.textContent : '(no profile)';
    return o;
  }
  var tReal = null, tOther = null, tGift = null, SURF = ['industries', 'alder-mix', 'relationship', 'modal'];
  if (X) {
    var bOther = await boot(embedNow, withRow('Other Receipt'), { showAll: true }), bGift = await boot(embedNow, withRow('Individual Contribution'), { showAll: true });
    tOther = await tour(bOther); tGift = await tour(bGift); tReal = await tour(real);   // `real` is not read again above this point
  }
  var movedByOther = X ? SURF.filter(function (k) { return tOther[k] !== tReal[k]; }) : SURF;
  var movedByGift = X ? SURF.filter(function (k) { return tGift[k] !== tReal[k]; }) : [];
  T.ok('[M2/TABS] a constructed other receipt from a real donor moves the alder\u2019s line and nothing else: Raised, Industry totals, Industries by alder, Follow the money and the donor\u2019s own profile read as on the real data; no Flag totals sub-tab renders (flags off)',
    !!X && !tReal.flagsTab && tReal.modal !== '(no profile)' && tReal.relPicked && tOther.relPicked && movedByOther.length === 0 && tOther.raised === tReal.raised && !tOther.rowForX &&
    tOther.line !== tReal.line && /^Other receipts: \$/.test(tOther.line),
    X ? ('donor ' + X + ' (ward ' + W2 + '); moved: ' + (movedByOther.join(', ') || 'none') + ' | ' + tOther.line) : 'premise: no donor fits the rule');
  T.ok('[M2/TABS:bite] the same row filed as a contribution moves Raised, Industry totals, Industries by alder, Follow the money and the donor\u2019s profile',
    !!X && tGift.raised === Math.round(mCountedReal + X_AMT + SG_CUR) && tGift.rowForX &&
    ['industries', 'alder-mix', 'relationship', 'modal'].every(function (k) { return movedByGift.indexOf(k) >= 0; }),
    X ? ('Raised ' + tReal.raised + ' -> ' + tGift.raised + '; moved: ' + movedByGift.join(', ')) : 'premise: no donor fits the rule');

  // ---- AUDIT-2 M2 — the loan chip on the tool's other lists (OR-V2), on the REAL data --------
  // Oracle, from the rows: a donor's, a donor group's and a (committee, donor) pair's counted
  // money, and the part of it that is loans. A chip is expected exactly where that part is above
  // zero: "Loan" where it is the whole, the amount where it is not.
  var rd = JSON.parse(baseRaw), tot = { d: {}, p: {}, pair: {} }, loan = { d: {}, p: {}, pair: {} };
  rd.contributions.forEach(function (c) {
    if (c.cycle === 'pre-2011' || c.cycle === 'undated' || c.contribution_type === 'IE Committee Dues Transfer' || isOther(c)) return;
    var dn = rd.donors[c.donor_id] || {}, a = c.amount || 0;
    [['d', c.donor_id], ['p', dn.parent_id || c.donor_id], ['pair', c.committee_id + '|' + c.donor_id]].forEach(function (k) {
      tot[k[0]][k[1]] = (tot[k[0]][k[1]] || 0) + a;
      if (c.is_loan) loan[k[0]][k[1]] = (loan[k[0]][k[1]] || 0) + a;
    });
  });
  var chipFor = function (ln, t) { return ln > 0 ? (ln >= t - 0.005 ? 'Loan' : 'Includes $' + Math.round(ln).toLocaleString() + ' in loans') : null; };
  var chipOn = function (row) { var ch = row && row.querySelector('.ipg-cf-loan'); return ch ? ch.textContent : null; };
  var lb = await boot(embedNow, JSON.parse(baseRaw), {});
  var lq = function (sel) { return lb.doc.querySelector(sel); };
  // (1) Browse donors, every row of it
  lq('.ipg-tab[data-v="lookup"]').onclick(); await wait(lb, 80);
  if (lq('#ipg-cf-lookup-toggle')) { lq('#ipg-cf-lookup-toggle').onclick(); await wait(lb, 250); }
  var brRows = 0, brChips = 0, brWhole = 0, brOff = [];
  [].slice.call(lb.app.querySelectorAll('.ipg-cf-row[data-donor-id]')).forEach(function (row) {
    var id = row.getAttribute('data-donor-id'), got = chipOn(row); brRows++;
    if (got) { brChips++; if (got === 'Loan') brWhole++; }
    if (got !== chipFor(loan.p[id] || 0, tot.p[id] || 0)) brOff.push(id);
  });
  var lenders = Object.keys(loan.p).filter(function (id) { return loan.p[id] > 0; });
  // (3, read here while Browse donors is open) the profiles of the five largest lenders that stand
  // alone (their own parent, the only donor under it, in no cluster): each recipient row's chip
  var kids = {}, inCluster = {};
  Object.keys(rd.donors).forEach(function (id) { var pp = rd.donors[id].parent_id || id; kids[pp] = (kids[pp] || 0) + 1; });
  Object.keys(rd.donor_clusters || {}).forEach(function (k) { ((rd.donor_clusters[k] || {}).members || []).forEach(function (m) { inCluster[m] = 1; }); });
  var solo = lenders.filter(function (id) { return rd.donors[id] && (rd.donors[id].parent_id || id) === id && kids[id] === 1 && !inCluster[id]; })
    .sort(function (a, b) { return loan.p[b] - loan.p[a] || (a < b ? -1 : 1); }).slice(0, 5);
  var prRows = 0, prChips = 0, prOff = [];
  for (var si = 0; si < solo.length; si++) {
    var sid = solo[si], srow = lb.app.querySelector('.ipg-cf-row[data-donor-id="' + sid + '"]');
    if (!srow) { prOff.push(sid + ' (no row)'); continue; }
    srow.onclick(); await wait(lb, 80);
    var got = [].slice.call(lb.doc.querySelectorAll('#ipg-modal-overlay .ipg-cf-recipient[data-ward]')).map(function (r) { prRows++; var t = chipOn(r); if (t) prChips++; return t || '-'; }).sort();
    var want = Object.keys(tot.pair).filter(function (k) {
      var cm = rd.committees[k.split('|')[0]] || {};
      return k.split('|')[1] === sid && cm.ward != null && cm.type === 'candidate';
    }).map(function (k) { return chipFor(loan.pair[k] || 0, tot.pair[k]) || '-'; }).sort();
    if (JSON.stringify(got) !== JSON.stringify(want)) prOff.push(sid + ' (' + got.join('/') + ' vs ' + want.join('/') + ')');
    if (lq('#ipg-modal-close')) { lq('#ipg-modal-close').onclick(); await wait(lb, 40); }
  }
  // (2) every industry's donor list (its 25 largest donors)
  lq('.ipg-sub-tab[data-sub="industries"]').onclick(); await wait(lb, 80);
  var inds = [].slice.call(lb.app.querySelectorAll('.ipg-cf-industry-row[data-industry]')).map(function (r) { return r.getAttribute('data-industry'); })
    .filter(function (v, i, all) { return all.indexOf(v) === i; });
  var inRows = 0, inChips = 0, inOff = [];
  for (var ii = 0; ii < inds.length; ii++) {
    lq('.ipg-sub-tab[data-sub="industries"]').onclick(); await wait(lb, 40);
    var irow = lb.app.querySelector('.ipg-cf-industry-row[data-industry="' + inds[ii] + '"]');
    if (!irow) { inOff.push(inds[ii] + ' (no row)'); continue; }
    irow.onclick(); await wait(lb, 60);
    [].slice.call(lb.app.querySelectorAll('.ipg-cf-row.ipg-cf-clickable[data-donor-id]:not(.ipg-cf-pac-recipient)')).forEach(function (row) {
      var id = row.getAttribute('data-donor-id'), t = chipOn(row); inRows++;
      if (t) inChips++;
      if (t !== chipFor(loan.d[id] || 0, tot.d[id] || 0)) inOff.push(inds[ii] + '/' + id);
    });
  }
  T.ok('[M2/LOAN] on the real data the chip is on exactly the rows whose money includes a loan, with the text the rows give, in Browse donors, in every industry\u2019s donor list and on the recipient rows of five lenders\u2019 profiles',
    brRows > 0 && brChips === lenders.length && lenders.length > 0 && brWhole > 0 && brWhole < brChips && brOff.length === 0 &&
    inds.length > 0 && inChips > 0 && inOff.length === 0 && solo.length === 5 && prChips > 0 && prOff.length === 0,
    'Browse donors: ' + brChips + ' chips on ' + brRows + ' rows for ' + lenders.length + ' lenders, ' + brWhole + ' reading \u201cLoan\u201d' +
    (brOff.length ? ', OFF ' + brOff.slice(0, 3).join(',') : '') + ' | industries: ' + inChips + ' chips on ' + inRows + ' rows in ' + inds.length + ' lists' +
    (inOff.length ? ', OFF ' + inOff.slice(0, 3).join(',') : '') + ' | profiles: ' + prChips + ' chips on ' + prRows + ' recipient rows of ' + solo.length + ' lenders' +
    (prOff.length ? ', OFF ' + prOff.slice(0, 3).join(',') : ''));

  // ---- AUDIT-2 M2 — the before-2011 donor view, a committee with nothing but other receipts, and
  // the methodology's figure --------------------------------------------------------------------
  // Two constructed rows dated before the tool's subject, each larger than any real one: an other
  // receipt and a gift. The gift's donor must lead the before-2011 donor view and the payer must
  // not be in it; on the alder's own before-2011 view the gift is a donor row and the payer is not.
  var pd = JSON.parse(baseRaw), PRE_AMT = 98765432.1;
  pd.donors['_m2-pre-other'] = { name: 'Before-2011 payer (fixture)', type: 'Business', parent_id: '_m2-pre-other', industries: [], flags: [] };
  pd.donors['_m2-pre-gift'] = { name: 'Before-2011 donor (fixture)', type: 'Business', parent_id: '_m2-pre-gift', industries: [], flags: [] };
  pd.contributions.push({ id: 'fixture-m2-pre-1', donor_id: '_m2-pre-other', committee_id: TARGET, amount: PRE_AMT, date: '2009-06-01', cycle: 'pre-2011', contribution_type: 'Other Receipt' });
  pd.contributions.push({ id: 'fixture-m2-pre-2', donor_id: '_m2-pre-gift', committee_id: TARGET, amount: PRE_AMT, date: '2009-06-01', cycle: 'pre-2011', contribution_type: 'Individual Contribution' });
  var pb = await boot(embedNow, pd, { cycle: 'pre-2011', showAll: true });
  var preGiftRow = !!pb.app.querySelector('.ipg-cf-row[data-donor-id="_m2-pre-gift"]'), prePayerRow = !!pb.app.querySelector('.ipg-cf-row[data-donor-id="_m2-pre-other"]');
  var preLine = lineOf(pb);
  pb.doc.querySelector('.ipg-tab[data-v="lookup"]').onclick(); await wait(pb, 80);
  var preBtn = pb.doc.getElementById('ipg-cf-pre2011'); if (preBtn) { preBtn.onclick(); await wait(pb, 120); }
  var preView = pb.app.textContent;
  T.ok('[M2/OTHER] an other receipt dated before 2011 is in neither before-2011 view (the alder\u2019s, the donor list\u2019s), where a gift of the same date and size is; the alder\u2019s before-2011 line states it',
    !!preBtn && preView.indexOf('Before 2011 (outside this tool') >= 0 && preView.indexOf('Before-2011 donor (fixture)$' + Math.round(PRE_AMT).toLocaleString()) >= 0 &&
    preView.indexOf('Before-2011 payer (fixture)') < 0 && preGiftRow && !prePayerRow &&
    preLine.indexOf('Other receipts: $' + Math.round(preAmt.reduce(function (t, c) { return t + (c.amount || 0); }, 0) + PRE_AMT).toLocaleString() + ', not counted in Raised.') === 0,
    'donor list: gift ' + (preView.indexOf('Before-2011 donor (fixture)') >= 0) + ', payer ' + (preView.indexOf('Before-2011 payer (fixture)') >= 0) +
    ' | alder: gift row ' + preGiftRow + ', payer row ' + prePayerRow + ' | ' + preLine);

  // A committee whose every row was filed as an other receipt: the alder's page says there are no
  // contributions for the cycle, and still carries the line.
  var nd = JSON.parse(baseRaw), nAmt = 0, nCnt = 0;
  nd.contributions.forEach(function (c) {
    if (c.committee_id !== TARGET) return;
    c.contribution_type = 'Other Receipt'; delete c.is_own_committee;
    if (c.cycle === cy) { nAmt += c.amount || 0; nCnt++; }
  });
  var nb = await boot(embedNow, nd, {});
  T.ok('[M2/OTHER] a committee whose every row is an other receipt shows no contributions for the cycle and still carries the line',
    nCnt > 0 && nb.text.indexOf('No contributions recorded for this cycle.') >= 0 && nb.text.indexOf('Committee found but no contributions') < 0 &&
    lineOf(nb) === 'Other receipts: $' + Math.round(nAmt).toLocaleString() + ', not counted in Raised. Show the ' + nCnt + (nCnt === 1 ? ' receipt' : ' receipts') + ' \u2193',
    lineOf(nb) || 'no line');

  // The methodology's sentence (OR-V3) states the artifact's own field, which is a recount of the
  // rows; without the field the sentence is left off whole and the item stands.
  var fAmt = 0, fCnt = 0;
  rd.contributions.forEach(function (c) { if (c.cycle !== 'pre-2011' && c.cycle !== 'undated' && isOther(c) && !c.is_aggregate) { fAmt += Math.round((c.amount || 0) * 100); fCnt++; } });
  var fx = rd.other_receipts_excluded || {};
  var sentence = ' In this dataset they account for $' + (fAmt / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' across ' + fCnt.toLocaleString('en-US') + ' receipts.';
  lq('.ipg-tab[data-v="methodology"]').onclick(); await wait(lb, 80);
  var methText = lb.app.textContent;
  var xd = JSON.parse(baseRaw); delete xd.other_receipts_excluded;
  var xb = await boot(embedNow, xd, {});
  xb.doc.querySelector('.ipg-tab[data-v="methodology"]').onclick(); await wait(xb, 80);
  var xText = xb.app.textContent, itemEnd = 'states the amount on its own line and lists who paid it.';
  T.ok('[M2/OTHER] the methodology states the file\u2019s own figure, which equals a recount of the rows, after the other-receipts item; without the field the sentence is left off whole',
    fCnt > 0 && Math.round((fx.amount || 0) * 100) === fAmt && fx.count === fCnt && methText.indexOf(itemEnd + sentence) >= 0 &&
    xText.indexOf(itemEnd) >= 0 && xText.indexOf('In this dataset they account for $' + (fAmt / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) < 0,
    sentence.trim() + ' | field ' + JSON.stringify(rd.other_receipts_excluded));

  // PS-162 (rulings 143a to 148a, 146-i b): the methodology ends with the register's credit sentence,
  // once, as its last paragraph, and the byline under the title carries no date.
  var CREDIT = (function () {
    var r = fs.readFileSync(path.join(REPO, 'campaign-finance/RULINGS.md'), 'utf8').split('\n');
    var i = r.findIndex(function (l) { return /^### PS-\d+ — each tool's methodology ends with who designed and built it$/.test(l); });
    if (i < 0) return null;
    for (var j = i + 1; j < r.length && r[j].indexOf('### ') !== 0; j++) { var m = /^> "(Designed [^"]+)"$/.exec(r[j]); if (m) return m[1]; }
    return null;
  })();
  var methEl = lb.doc.querySelector('.ipg-meth');
  var lastP = methEl ? methEl.lastElementChild : null, byline = lb.doc.querySelector('.ipg-meth-updated');
  T.ok('[CREDIT/ALDER] the methodology\u2019s last paragraph is PS-162\u2019s sentence, once; the byline has no date (146-i b)',
    !!CREDIT && !!lastP && lastP.tagName === 'P' && lastP.className === 'ipg-meth-credit' && lastP.textContent === CREDIT && methText.split(CREDIT).length === 2 &&
    !!byline && byline.textContent === 'Chicago City Council Accountability Tool \u2014 Institute for the Public Good',
    JSON.stringify(CREDIT) + ' | byline ' + JSON.stringify(byline && byline.textContent));

  // ---- [VOTES/SLICE] F-1b (rulings 164a, 165-1a to 165-4a): votes first, money after -----------
  // The page fetches the small votes file (shards/council-votes.json) and council-data.json
  // together, paints from the votes file, and lets the full file replace it whole. Proved here by
  // equivalence against the same embed with votesUrl set to null (the monolith path): every view
  // once both files are in; the votes views, and Your Alder outside its money block, while the full
  // file is held back; the two failure paths. Each boot gets its own parsed copy of the data.
  var VOTES = path.join(REPO, 'campaign-finance/shards/council-votes.json');
  var votesRaw = fs.readFileSync(VOTES, 'utf8');
  var VCFG = /\n  votesUrl: "https:\/\/publicgoodpolicy\.github\.io\/chi-council-votes\/campaign-finance\/shards\/council-votes\.json",\n/;
  var monoSrc = embedNow.replace(VCFG, '\n  votesUrl: null,\n');
  var LOADING = '<div class="ipg-cf-empty">Loading campaign finance data…</div>';
  function bootVF(src, full, votes, mode) {   // mode: 'both' | 'hold' | 'full404' | 'votes404' | 'votesStall' | 'stall404'
    var release; var gate = new Promise(function (r) { release = r; });
    return new Promise(function (resolve) {
      var dom = new JSDOM('<!doctype html><html><body>' + src + '</body></html>', {
        runScripts: 'dangerously', pretendToBeVisual: true,
        beforeParse: function (w) {
          w.fetch = function (u) {
            u = String(u);
            if (u.indexOf('council-votes.json') >= 0)
              return (mode === 'votesStall' || mode === 'stall404') ? new Promise(function () {}) : Promise.resolve(mode === 'votes404' ? { ok: false, status: 404, json: function () { return Promise.resolve({}); } }
                : { ok: true, json: function () { return Promise.resolve(votes); } });
            if (u.indexOf('council-data.json') >= 0) {
              if (mode === 'full404' || mode === 'stall404') return Promise.resolve({ ok: false, status: 404, json: function () { return Promise.resolve({}); } });
              var res = { ok: true, json: function () { return Promise.resolve(full); } };
              return mode === 'hold' ? gate.then(function () { return res; }) : Promise.resolve(res);
            }
            return Promise.resolve({ ok: false, status: 404, json: function () { return Promise.resolve({}); } });
          };
          w.scrollTo = function () {};
          quietF1b(w);
        }
      });
      var doc = dom.window.document, n = 0;
      (function poll() {
        var app = doc.getElementById('ipg-council-app');
        var ready = (mode === 'stall404' && app.textContent.indexOf('Could not load Council data') >= 0) || doc.querySelector('.ipg-member-name') &&
          (mode === 'hold' || app.innerHTML.indexOf('Loading campaign finance data') < 0);
        if (ready || ++n > 600) return resolve({ dom: dom, doc: doc, app: app, release: release });
        dom.window.setTimeout(poll, 100);
      })();
    });
  }
  function walkVF(r) {   // every tab; Your Alder x every ward; the Political Spend and Follow the money sub-views; Voting Record x every alder
    var out = {}, q = function (s) { return r.doc.querySelector(s); }, html = function () { return r.app.innerHTML; };
    var tab = function (v) { q('.ipg-tab[data-v="' + v + '"]').onclick(); };
    tab('member');
    [].slice.call(r.doc.querySelectorAll('#ipg-ward-sel option')).map(function (o) { return o.value; }).forEach(function (w) {
      var s = q('#ipg-ward-sel'); s.value = w; s.onchange(); out['member:' + w] = html(); });
    tab('ranking'); out.ranking = html();
    tab('lookup'); ['donors', 'alder-spend', 'industries', 'alder-mix'].forEach(function (s) { q('.ipg-sub-tab[data-sub="' + s + '"]').onclick(); out['lookup:' + s] = html(); });
    tab('relationship'); ['donor', 'table'].forEach(function (s) { q('.ipg-rel-tab[data-relview="' + s + '"]').onclick(); out['relationship:' + s] = html(); });
    tab('record'); out['record:'] = html();
    [].slice.call(r.doc.querySelectorAll('#ipg-rec-alder option')).map(function (o) { return o.value; }).filter(Boolean).forEach(function (a) {
      var s = q('#ipg-rec-alder'); s.value = a; s.onchange(); out['record:' + a] = html(); });
    tab('methodology'); out.methodology = html();
    return out;
  }
  function sameViews(a, b) { var ks = Object.keys(a), bad = ks.filter(function (k) { return a[k] !== b[k]; }); return { n: ks.length, bad: bad, extra: Object.keys(b).filter(function (k) { return !(k in a); }) }; }
  var vfVotes = JSON.parse(votesRaw), vfFull = JSON.parse(baseRaw);
  var vfKeys = ['schema_version', 'generated_at', 'alders', 'votemeta', 'rollcall', 'council_committees', 'dues_excluded', 'other_receipts_excluded', 'public_positions'];   // CLERK-1: nine keys
  T.ok('[VOTES/SLICE] the votes file is exactly nine keys of council-data.json, each equal; the embed names it once and the monolith path is the same embed with votesUrl null',
    JSON.stringify(Object.keys(vfVotes).sort()) === JSON.stringify(vfKeys.slice().sort()) &&
    vfKeys.every(function (k) { return JSON.stringify(vfVotes[k]) === JSON.stringify(vfFull[k]); }) &&
    (embedNow.match(new RegExp(VCFG.source, 'g')) || []).length === 1 && monoSrc !== embedNow && monoSrc.indexOf('council-votes.json"') < 0,
    'keys ' + Object.keys(vfVotes).sort().join(',') + ' | votes file ' + votesRaw.length.toLocaleString('en-US') + ' B');

  var vMono = await bootVF(monoSrc, JSON.parse(baseRaw), null, 'both'), wMono = walkVF(vMono);
  var vBoth = await bootVF(embedNow, JSON.parse(baseRaw), JSON.parse(votesRaw), 'both'), wBoth = walkVF(vBoth);
  var cmp = sameViews(wMono, wBoth);
  T.ok('[VOTES/SLICE] with both files in, every view is the same as on the monolith path — ' + cmp.n + ' views',
    cmp.n > 100 && cmp.bad.length === 0 && cmp.extra.length === 0, cmp.bad.length ? 'differ: ' + cmp.bad.slice(0, 5).join(', ') : '');

  // While the full file is held back: compared against fresh monolith boots in the same state.
  async function heldVsMono(votesObj) {
    var res = { tabs: [], wards: 0, wardsOk: 0, money: [] };
    var h = await bootVF(embedNow, JSON.parse(baseRaw), votesObj, 'hold'), m = await bootVF(monoSrc, JSON.parse(baseRaw), null, 'both');
    ['ranking', 'record', 'methodology'].forEach(function (v) {
      var hm = [h, m].map(function (r) { r.doc.querySelector('.ipg-tab[data-v="' + v + '"]').onclick(); return r.app.innerHTML; });
      if (hm[0] === hm[1]) res.tabs.push(v); });
    ['lookup', 'relationship'].forEach(function (v) { h.doc.querySelector('.ipg-tab[data-v="' + v + '"]').onclick(); if (h.app.innerHTML.indexOf(LOADING) >= 0) res.money.push(v); });
    [h, m].forEach(function (r) { r.doc.querySelector('.ipg-tab[data-v="member"]').onclick(); });
    [].slice.call(m.doc.querySelectorAll('#ipg-ward-sel option')).map(function (o) { return o.value; }).forEach(function (w) {
      var hm = [h, m].map(function (r) { var s = r.doc.getElementById('ipg-ward-sel'); s.value = w; s.onchange(); return r.app.innerHTML; });
      res.wards++;
      var i = hm[0].indexOf(LOADING); if (i < 0) return;
      var pre = hm[0].slice(0, i), post = hm[0].slice(i + LOADING.length);
      if (hm[1].indexOf(pre) === 0 && hm[1].slice(-post.length) === post && hm[1].length > pre.length + post.length) res.wardsOk++;
    });
    h.release(); return res;
  }
  var held = await heldVsMono(JSON.parse(votesRaw));
  T.ok('[VOTES/SLICE] before the full file lands: Compare by Issue, Voting Record and Methodology are the monolith’s; Your Alder is the monolith’s with only its money block reading “Loading campaign finance data…”, for every ward; Political Spend and Follow the money read the same line',
    held.tabs.join() === 'ranking,record,methodology' && held.wards > 0 && held.wardsOk === held.wards && held.money.join() === 'lookup,relationship',
    'tabs ' + held.tabs.join(',') + ' | wards ' + held.wardsOk + '/' + held.wards + ' | loading line on ' + held.money.join(','));
  var biteVotes = JSON.parse(votesRaw); biteVotes.alders[0].name = biteVotes.alders[0].name + ' X';
  var heldBite = await heldVsMono(biteVotes);
  T.ok('[VOTES/SLICE:bite] a votes file with one alder’s name changed fails the before-the-full-file comparison',
    heldBite.wardsOk < heldBite.wards || heldBite.tabs.join() !== 'ranking,record,methodology', 'wards ' + heldBite.wardsOk + '/' + heldBite.wards + ' | tabs ' + heldBite.tabs.join(','));
  var biteFull = JSON.parse(baseRaw), bc = biteFull.contributions.find(function (c) { return c.committee_id === TARGET && c.cycle === biteFull.current_cycle; }) || biteFull.contributions[0];
  bc.amount = Math.round(bc.amount * 100 + 1) / 100;
  var wBite = walkVF(await bootVF(embedNow, biteFull, JSON.parse(votesRaw), 'both')), cmpBite = sameViews(wMono, wBite);
  T.ok('[VOTES/SLICE:bite] a full file one cent off on one row fails the every-view comparison', cmpBite.bad.length > 0, cmpBite.bad.length + ' views differ');

  var f404 = await bootVF(embedNow, null, JSON.parse(votesRaw), 'full404'), fMoney = [], fLink = '';
  ['member', 'lookup', 'relationship'].forEach(function (v) {
    f404.doc.querySelector('.ipg-tab[data-v="' + v + '"]').onclick();
    if (f404.app.textContent.indexOf('Could not load campaign finance data (HTTP 404)') >= 0) fMoney.push(v);
    if (v === 'member') { var a = [].slice.call(f404.app.querySelectorAll('a')).find(function (x) { return /directly/.test(x.textContent); }); fLink = a ? a.getAttribute('href') : ''; }
  });
  f404.doc.querySelector('.ipg-tab[data-v="member"]').onclick();
  var v404 = await bootVF(embedNow, JSON.parse(baseRaw), null, 'votes404'), wV404 = walkVF(v404), cmp404 = sameViews(wMono, wV404);
  var vStall = await bootVF(embedNow, JSON.parse(baseRaw), null, 'votesStall'), cmpStall = sameViews(wMono, walkVF(vStall));
  var sf = await bootVF(embedNow, null, null, 'stall404'), sfText = sf.app.textContent;
  T.ok('[VOTES/SLICE] if the full file fails, the votes stay and every money area says so, its link the data file; if the votes file fails, or never answers, every view is the monolith’s; if it never answers and the full file fails, the load error shows',
    fMoney.join() === 'member,lookup,relationship' && fLink === 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/council-data.json' &&
    !!f404.doc.querySelector('.ipg-member-name') && cmp404.bad.length === 0 && cmp404.n === cmp.n && cmpStall.bad.length === 0 && cmpStall.n === cmp.n &&
    sfText.indexOf('Could not load Council data (HTTP 404)') >= 0 && !sf.doc.querySelector('.ipg-member-name'),
    'full 404: ' + fMoney.join(',') + ' | link ' + fLink + ' | votes 404: ' + cmp404.n + ' views, ' + cmp404.bad.length + ' differ | votes never answer: ' + cmpStall.n + ' views, ' + cmpStall.bad.length + ' differ | votes never answer, full 404: ' + (sfText.indexOf('Could not load Council data (HTTP 404)') >= 0 ? 'load error shown' : 'NO load error'));

  // Someone already typing when the full file lands keeps the address box (text, cursor, status line).
  var ki = await bootVF(embedNow, JSON.parse(baseRaw), JSON.parse(votesRaw), 'hold');
  var kAddr = ki.doc.getElementById('ipg-addr'); kAddr.value = '1763 N Milwaukee Ave'; kAddr.focus(); kAddr.setSelectionRange(4, 4);
  ki.doc.getElementById('ipg-addr-status').textContent = 'Searching…';
  var kNode = kAddr; ki.release();
  for (var kw = 0; kw < 600 && ki.app.innerHTML.indexOf('Loading campaign finance data') >= 0; kw++) await wait(ki, 100);
  var kNow = ki.doc.getElementById('ipg-addr');
  T.ok('[VOTES/SLICE] when the full file lands, the address box keeps its text, its focus and cursor, and its status line',
    ki.app.innerHTML.indexOf('Loading campaign finance data') < 0 && !!kNow && kNow !== kNode && kNow.value === '1763 N Milwaukee Ave' &&
    ki.doc.activeElement === kNow && kNow.selectionStart === 4 && ki.doc.getElementById('ipg-addr-status').textContent === 'Searching…',
    'value ' + JSON.stringify(kNow && kNow.value) + ' | focused ' + (ki.doc.activeElement === kNow) + ' | cursor ' + (kNow && kNow.selectionStart) + ' | status ' + JSON.stringify(ki.doc.getElementById('ipg-addr-status').textContent));

  // ---- assert 4 (E1.4 / F3) — no-writes, measured last -------------------------------
  var postEmbed = sha(EMBED), postData = sha(DATA);
  var postTree = execFileSync('git', ['status', '--porcelain'], { cwd: REPO, encoding: 'utf8' });
  T.ok('[E1.4/F3] no-writes: both source files hash-unchanged and no file created',
    preEmbed === postEmbed && preData === postData && preTree === postTree,
    'embed ' + preEmbed.slice(0, 12) + ' | data ' + preData.slice(0, 12) +
    ' | git-status bytes ' + preTree.length + '->' + postTree.length);

  console.log('\n' + T.n + ' fixture asserts · ' + (T.fail ? ('FAILED ' + T.fail) : 'ALL PASS'));
  process.exit(T.fail ? 1 : 0);
})();
