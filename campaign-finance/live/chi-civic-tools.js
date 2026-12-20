/* chi-civic-tools: built by campaign-finance/tools/build_live.js from homepage/homepage-embed.seo.html. Do not edit. */
(function(){var s=document.createElement("style");s.textContent="\n/* IPG civic tools homepage. Tokens from the elections embed (DESIGN-1): Georgia display\n   face, Poppins body, cream / ink / teal / coral. Scoped under #ipg-home-root. */\n#ipg-home-root{--cream:#F6EFE9;--paper:#FFFFFF;--ink:#342828;--ink-soft:#6a5d4e;--ink-muted:#7d7264;--tan:#EBDAC6;--line:#dcd2c4;--teal:#044147;--coral:#B0553A;--display:Georgia,ui-serif,serif;--body:Poppins,system-ui,-apple-system,sans-serif;--r:12px;\n  --content:1080px;--pad:max(30px,calc((100vw - var(--content))/2));\n  font-family:var(--body);color:var(--ink);background:var(--cream);line-height:1.5;font-size:16px;box-sizing:border-box;\n  /* Full-bleed, the tool pages' frame: break out of the Squarespace column so the cream body and the\n     teal band span the viewport; content sits in the 1,080 px column via --pad. */\n  width:100vw;max-width:100vw;position:relative;left:50%;right:50%;margin-left:-50vw;margin-right:-50vw;\n  padding:0 var(--pad) 48px}\n#ipg-home-root *{box-sizing:border-box}\n#ipg-home-root h1,#ipg-home-root h2{font-family:var(--display);font-weight:400;color:var(--teal);margin:0 0 8px}\n#ipg-home-root h1{font-size:clamp(28px,5vw,42px);line-height:1.15}\n#ipg-home-root h2{font-size:clamp(22px,3.5vw,30px)}\n/* Header band: teal, cream type, as on the four tools. */\n#ipg-home-root .hp-head{background:var(--teal);margin:0 calc(-1 * var(--pad)) 8px;padding:38px var(--pad) 34px}\n#ipg-home-root .hp-head h1{color:var(--cream);font-weight:700;letter-spacing:-.01em;font-size:clamp(28px,4.6vw,46px);line-height:1.04;margin:0 0 14px}\n#ipg-home-root .hp-head .hp-lede{color:#cfe0dd;font-size:15.5px;margin:0}\n#ipg-home-root a{color:var(--teal)}\n.hp-lede{color:var(--ink-soft);margin:0 0 16px}\n.hp-small{font-size:14px;color:var(--ink-muted);margin:8px 0}\n.hp-sub{display:block;font-size:12px;color:var(--ink-muted)}\n.hp-note{font-size:14px;color:var(--ink-soft);margin:12px 0 0}\n.hp-sec{margin-top:40px}\n.hp-status{padding:20px;background:var(--paper);border:1px solid var(--line);border-radius:var(--r)}\n.hp-tools{list-style:none;padding:0;margin:24px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}\n.hp-tools a{display:block;height:100%;padding:14px 16px;background:var(--paper);border:1px solid var(--line);border-radius:var(--r);text-decoration:none;color:var(--ink)}\n.hp-tools a:hover,.hp-tools a:focus-visible{border-color:var(--teal)}\n.hp-tools b{display:block;color:var(--teal);font-weight:600}\n.hp-tools span{font-size:14px;color:var(--ink-soft)}\n.hp-group+.hp-group{margin-top:28px}\n.hp-brand{display:flex;align-items:center;gap:10px;font-size:22px;line-height:1.2}\n.hp-brand b{font-weight:700}\n.hp-mark{flex:none;width:28px;height:28px}\n.hp-group .hp-tools{margin-top:12px}\n.hp-controls{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end}\n.hp-field{display:flex;flex-direction:column;font-size:13px;color:var(--ink-muted);gap:4px}\n.hp-grow{flex:1 1 240px}\n.hp-field select,.hp-field input{font:inherit;font-size:15px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);min-height:40px}\n.hp-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;background:var(--paper);border:1px solid var(--line);border-radius:var(--r);margin-top:8px}\n.hp-table{width:100%;border-collapse:collapse;font-size:14px}\n.hp-table th,.hp-table td,.hp-items th,.hp-items td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}\n.hp-table th{font-size:12px;font-weight:600;color:var(--ink-muted);text-transform:uppercase;letter-spacing:.03em}\n.hp-num{text-align:right!important;white-space:nowrap;font-variant-numeric:tabular-nums}\n.hp-rank{width:2.5em;color:var(--ink-muted)}\n.hp-total{font-weight:600}\n.hp-toggle{all:unset;cursor:pointer;color:var(--ink);font-weight:500;border-bottom:1px dotted var(--ink-muted)}\n.hp-toggle:focus-visible{outline:2px solid var(--teal);outline-offset:2px}\n.hp-donor.is-open .hp-toggle{color:var(--teal)}\n.hp-chip{display:inline-block;font-size:11px;line-height:1.6;padding:0 8px;margin:4px 6px 0 0;border-radius:999px;background:var(--tan);color:var(--ink)}\n.hp-own{background:#f1e1dc;color:#7a3523}\n.hp-key{background:var(--teal);color:#fff}\n.hp-detail{padding:4px 0 8px}\n.hp-detail .hp-scroll{max-height:420px;overflow:auto}\n.hp-items{width:100%;border-collapse:collapse;font-size:13px}\n.hp-split{list-style:none;padding:0;margin:0;max-width:420px}\n.hp-split li{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line)}\n.hp-more,.hp-retry{font:inherit;font-weight:500;margin-top:12px;padding:8px 16px;border-radius:999px;border:1px solid var(--teal);background:var(--paper);color:var(--teal);cursor:pointer}\n.hp-more:hover,.hp-retry:hover{background:var(--teal);color:#fff}\n.hp-votes{list-style:none;padding:0;margin:0}\n.hp-vote{padding:14px 0;border-bottom:1px solid var(--line)}\n.hp-meta{font-size:13px;color:var(--ink-muted);margin:0}\n.hp-vtitle{margin:4px 0;font-weight:500}\n.hp-foot{margin-top:40px;border-top:1px solid var(--line);padding-top:12px}\n@media (max-width:640px){\n  .hp-table > thead{display:none}\n  .hp-table > tbody > tr.hp-donor{display:grid;grid-template-columns:2.5em 1fr auto;padding:8px 0;border-bottom:1px solid var(--line)}\n  .hp-table > tbody > tr.hp-donor > td{border:0;padding:4px 8px}\n  .hp-table > tbody > tr.hp-donor > td[data-label]:not(.hp-total){grid-column:2 / 4;display:flex;justify-content:space-between;font-size:13px;color:var(--ink-soft);padding:0 8px}\n  .hp-table > tbody > tr.hp-donor > td[data-label]:not(.hp-total)::before{content:attr(data-label)}\n  .hp-table > tbody > tr.hp-detail-row{display:block}\n  .hp-table > tbody > tr.hp-detail-row > td{display:block;padding:0 8px}\n  .hp-table > tbody > tr.hp-detail-row > td:first-child{display:none}\n  .hp-items th,.hp-items td{padding:6px 8px}\n}\n";var a=document.getElementById("ipg-home-root");a.parentNode.insertBefore(s,a);})();
;
/* IPG civic tools homepage (/chi-civic-tools): pure rendering.
 *
 * HOMEPAGE-1, rulings of 2026-10-14: 20a (mayoral label and note), 22a (section order),
 * 23a (top 25, "Show more" to every donor at $50,000 or more, search over all donors),
 * 24a (all cycles by default, with a cycle selector), 25a (own money and loans marked),
 * 26a (loading and failure strings).
 *
 * Everything here is a pure function of the data file and a small state object, so the
 * same code renders in the browser (homepage-app.js) and in node (tools/check_homepage.js).
 * Nothing here fetches, stores or reads the page.
 */
(function (root) {
  'use strict';

  var STREAMS = [
    { i: 0, key: 'council', label: 'City Council candidates' },
    { i: 1, key: 'school_board', label: 'School board candidates' },
    { i: 2, key: 'mayor', label: 'Mayoral candidates' },
    { i: 3, key: 'groups', label: 'Outside-spending groups' }
  ];
  var OWN = 4, LOANS = 5, OWN_COMMITTEE = 6;

  var STR = {
    title: 'Who funds Chicago politics, and how they vote',
    intro: 'Tools from the Institute for the Public Good follow the money in Chicago ' +
      'elections and the votes cast by the City Council and the Board of Education. This page ' +
      'brings the largest donors, the outside-spending groups and the latest votes together.',
    loading: 'Loading campaign-finance data…',
    failed: 'The data didn’t load. Try again, or use the tools below.',
    retry: 'Try again',
    mayorNote: 'Includes gifts to the candidates’ committees for other offices, such as ' +
      'Secretary of State and Comptroller.',
    ownMoney: 'Own money',
    ownCommittee: 'Candidate’s other committee',
    groupsNote: 'Gifts to outside-spending groups count in full; some of these groups spend most of what they raise outside Chicago races.',
    showMore: 'Show more',
    search: 'Search every donor',
    allCycles: 'All cycles since 2011'
  };

  // Rulings of 2026-10-22: 118a (the intro drops its count), 119a (the mayor box links to the
  // published mayoral report; the mayoral tool is held), 120b (the tools are grouped under the
  // FinTrack and VoteTrack brands), 121b (the marks: a ring with a rising line for FinTrack, a
  // ballot square with a check for VoteTrack; inline SVG, decorative, the brand name is text).
  var GROUPS = [
    { key: 'fin', brand: 'FinTrack', tag: 'who funds Chicago politics' },
    { key: 'vote', brand: 'VoteTrack', tag: 'how they vote' }
  ];
  var TOOLS = [
    { group: 'fin', href: '/city-council', name: 'City Council elections', text: 'Who funds each alderperson and candidate.' },
    { group: 'fin', href: '/school-board-elections', name: 'School board elections', text: 'Who funds each Board of Education candidate.' },
    { group: 'fin', href: '/who-is-funding-the-27-mayoral-race', name: 'Who is funding the 2027 mayoral race', text: 'Our report on the candidates\u2019 funders, and where else they give.' },
    { group: 'vote', href: '/alder-voting-history', name: 'City Council votes', text: 'How each alderperson has voted.' },
    { group: 'vote', href: '/school-board-voting-history', name: 'School board votes', text: 'How each board member has voted.' }
  ];
  // The marks, drawn on a 32-unit grid for the page's cream ground. The halo stroke is that cream
  // (--cream), so the line reads as passing over the ring or box.
  var MARK = {
    fin: '<circle cx="16" cy="16" r="10.5" fill="none" stroke="#044147" stroke-width="3"/>' +
      '<path d="M8.5 21.5 L12.5 16.5 L16.5 19.5 L27 6" fill="none" stroke="#F6EFE9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M8.5 21.5 L12.5 16.5 L16.5 19.5 L27 6" fill="none" stroke="#B0553A" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
    vote: '<rect x="4.5" y="8" width="20" height="20" rx="4" fill="none" stroke="#B0553A" stroke-width="3"/>' +
      '<path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#F6EFE9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#044147" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function mark(k) { return '<svg class="hp-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">' + MARK[k] + '</svg>'; }

  var TYPE_LABEL = { C: 'Contribution', T: 'Transfer', K: 'In-kind', L: 'Loan', G: 'Gift to an outside group', O: 'Other' };
  var OFFICE_LABEL = { council: 'City Council', school_board: 'School board', mayor: 'Mayor', group: 'Outside-spending group' };

  var PAGE = 25;
  var ITEMIZED = 50000;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safe(u) { return typeof u === 'string' && (/^\/[A-Za-z0-9_\-.~?%=&]/.test(u) || /^https:\/\/[A-Za-z0-9]/.test(u)) && !/[\s\\]/.test(u); }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function money(n) {
    var v = Math.round(Number(n) || 0);
    return '$' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function short(n) {
    var v = Number(n) || 0;
    if (v >= 999500) return '$' + (v / 1e6).toFixed(2) + 'M';
    if (v >= 1e4) return '$' + Math.round(v / 1e3) + 'K';
    return money(v);
  }
  var MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];
  function date(iso) {
    var p = String(iso || '').split('-');
    if (p.length !== 3) return esc(iso);
    return MONTHS[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0];
  }

  // A donor's seven-figure vector for the period: one cycle, or the sum over all cycles.
  function vec(donor, cycle) {
    var out = [0, 0, 0, 0, 0, 0, 0];
    var bc = donor.by_cycle || {};
    Object.keys(bc).forEach(function (k) {
      if (cycle !== 'all' && k !== cycle) return;
      for (var j = 0; j < 7; j++) out[j] += Number(bc[k][j]) || 0;
    });
    return out;
  }
  function total(v) { return v[0] + v[1] + v[2] + v[3]; }

  function inPeriod(data, cycle, iso) {
    if (cycle === 'all') return true;
    var c = data.cycles[cycle];
    return c && iso >= c.start && iso <= c.end;
  }

  // The ranking for a period: every donor with giving in it, largest first (ties by id,
  // so the order is the same on every load).
  function ranking(data, cycle) {
    var rows = [];
    data.donors.forEach(function (d) {
      var v = vec(d, cycle), t = total(v);
      if (t > 0) rows.push({ d: d, v: v, t: t });
    });
    rows.sort(function (a, b) { return (b.t - a.t) || (a.d.id < b.d.id ? -1 : a.d.id > b.d.id ? 1 : 0); });
    return rows;
  }
  // How far "Show more" goes: every donor at $50,000 or more in the period (23a).
  function bigCount(rows) {
    var n = 0;
    while (n < rows.length && rows[n].t + 1e-9 >= ITEMIZED) n++;
    return n;
  }
  function cap(rows) { return Math.max(bigCount(rows), Math.min(PAGE, rows.length)); }

  function ownLoans(data, d, cycle) {
    var items = data.items[d.id];
    if (!items) return null;
    var s = 0;
    items.forEach(function (it) {
      if (it[3] === 'L' && it[4].indexOf('s') >= 0 && inPeriod(data, cycle, it[0])) s += it[2];
    });
    return s;
  }

  function marks(data, row, cycle) {
    var v = row.v, out = '';
    if (v[OWN] > 0) {
      out += '<span class="hp-chip hp-own">' + esc(STR.ownMoney) + ' ' + short(v[OWN]) + '</span>';
      var ol = ownLoans(data, row.d, cycle);
      // 25a. Only where the gifts are itemized does the data say how much of the own money
      // was loans; elsewhere no loans line is shown (package item 36).
      if (ol != null && ol > 0) {
        out += '<span class="hp-sub">of which ' + short(ol) + ' loans to their own committee</span>';
      }
    }
    if (v[OWN_COMMITTEE] > 0) {
      out += '<span class="hp-chip">' + esc(STR.ownCommittee) + '</span>';
    }
    return out;
  }

  function streamCells(v) {
    return STREAMS.map(function (s) {
      var x = v[s.i];
      return '<td class="hp-num" data-label="' + esc(s.label) + '">' + (x > 0 ? short(x) : '—') + '</td>';
    }).join('');
  }

  function recipientLabel(data, cid) {
    var r = data.recipients[cid] || {};
    var who = r.candidate ? clean(r.candidate) : clean(r.name || cid);
    var off = OFFICE_LABEL[r.office] || '';
    return { who: who, committee: clean(r.name || ''), office: off };
  }

  function detail(data, row, cycle) {
    var d = row.d, items = data.items[d.id];
    if (items) {
      var list = items.filter(function (it) { return inPeriod(data, cycle, it[0]); }).reverse();  // newest first
      var body = list.map(function (it) {
        var r = recipientLabel(data, it[1]);
        var m = [];
        if (it[3] !== 'C' && it[3] !== 'G') m.push(TYPE_LABEL[it[3]] || it[3]);
        if (it[4].indexOf('s') >= 0) m.push(STR.ownMoney.toLowerCase());
        if (it[4].indexOf('o') >= 0) m.push('own committee');
        return '<tr><td>' + date(it[0]) + '</td><td>' + esc(r.who) +
          (r.committee && r.committee !== r.who ? '<span class="hp-sub">' + esc(r.committee) + '</span>' : '') +
          '</td><td>' + esc(r.office) + '</td><td class="hp-num">' + money(it[2]) +
          (m.length ? '<span class="hp-sub">' + esc(m.join(' · ')) + '</span>' : '') + '</td></tr>';
      }).join('');
      if (!list.length) return '<div class="hp-detail"><p class="hp-small">No gifts in this period.</p></div>';
      return '<div class="hp-detail"><p class="hp-small">' + list.length + ' gift' + (list.length === 1 ? '' : 's') +
        ' in this period.</p><div class="hp-scroll"><table class="hp-items"><thead><tr><th>Date</th><th>To</th>' +
        '<th>Office</th><th class="hp-num">Amount</th></tr></thead><tbody>' + body + '</tbody></table></div></div>';
    }
    var v = row.v;
    return '<div class="hp-detail"><p class="hp-small">Totals by office for this period. Gifts are listed ' +
      'one by one for donors who gave $50,000 or more in all.</p><ul class="hp-split">' +
      STREAMS.map(function (s) { return '<li><span>' + esc(s.label) + '</span><b>' + money(v[s.i]) + '</b></li>'; }).join('') +
      '</ul></div>';
  }

  function donorRows(data, rows, state, from, to, numbered, label) {
    var out = '';
    for (var k = from; k < to; k++) {
      var row = rows[k], open = state.open === row.d.id;
      out += '<tr class="hp-donor' + (open ? ' is-open' : '') + '">' +
        '<td class="hp-rank">' + (numbered ? (k + 1) : (label || '')) + '</td>' +
        '<td class="hp-name"><button type="button" class="hp-toggle" data-donor="' + esc(row.d.id) +
        '" aria-expanded="' + open + '">' + esc(clean(row.d.name)) + '</button>' + marks(data, row, state.cycle) + '</td>' +
        '<td class="hp-num hp-total" data-label="Total">' + (row.t > 0 ? short(row.t) : '—') + '</td>' + streamCells(row.v) + '</tr>';
      if (open) out += '<tr class="hp-detail-row"><td></td><td colspan="6">' + detail(data, row, state.cycle) + '</td></tr>';
    }
    return out;
  }

  function cycleSelect(data, cycle) {
    var opts = '<option value="all"' + (cycle === 'all' ? ' selected' : '') + '>' + esc(STR.allCycles) + '</option>';
    Object.keys(data.cycles).sort().reverse().forEach(function (k) {
      opts += '<option value="' + esc(k) + '"' + (cycle === k ? ' selected' : '') + '>' + esc(data.cycles[k].label) + '</option>';
    });
    return '<label class="hp-field"><span>Period</span><select class="hp-cycle">' + opts + '</select></label>';
  }

  function donorsSection(data, state) {
    var rows = ranking(data, state.cycle);
    var q = clean(state.q).toLowerCase();
    var head = '<thead><tr><th class="hp-rank">#</th><th>Donor</th><th class="hp-num">Total</th>' +
      STREAMS.map(function (s) { return '<th class="hp-num">' + esc(s.label) + (s.key === 'mayor' ? '<sup>*</sup>' : '') + '</th>'; }).join('') +
      '</tr></thead>';
    var body, more = '', summary;
    if (q.length >= 2) {
      // 23a: search covers every donor, whatever the period; a donor with nothing in the period
      // is listed after those with something, unnumbered, with dashes.
      var rankOf = {}; rows.forEach(function (r, k) { rankOf[r.d.id] = k; });
      var hits = [];
      data.donors.forEach(function (d) {
        if (clean(d.name).toLowerCase().indexOf(q) < 0) return;
        var v = vec(d, state.cycle);
        hits.push({ d: d, v: v, t: total(v), k: rankOf.hasOwnProperty(d.id) ? rankOf[d.id] : Infinity });
      });
      hits.sort(function (a, b) { return (a.k - b.k) || (a.d.id < b.d.id ? -1 : 1); });
      body = hits.slice(0, 50).map(function (h) {
        return donorRows(data, [h], state, 0, 1, false, h.k === Infinity ? '' : h.k + 1);
      }).join('');
      summary = hits.length ? (hits.length + ' donor' + (hits.length === 1 ? '' : 's') + ' match' +
        (hits.length === 1 ? 'es' : '') + (hits.length > 50 ? '; the first 50 are shown' : '') + '.') :
        'No donor matches.';
    } else {
      var limit = Math.min(state.shown, cap(rows)), big = bigCount(rows);
      body = donorRows(data, rows, state, 0, limit, true);
      if (limit < cap(rows)) more = '<button type="button" class="hp-more">' + esc(STR.showMore) + '</button>';
      summary = (big >= limit ? 'Showing ' + limit + ' of the ' + big + ' donors who gave $50,000 or more in this period. ' :
        'Showing the top ' + limit + ' donors in this period. ') +
        'Search finds any of the ' + data.donors.length.toLocaleString('en-US') + ' donors who gave $1,000 or more since 2011.';
    }
    return '<section class="hp-sec" id="hp-donors"><h2>The largest donors</h2>' +
      '<p class="hp-lede">Every gift of a donor who gave $1,000 or more to Chicago candidates and ' +
      'outside-spending groups since May 17, 2011, counted once. Affiliated committees, such as a ' +
      'union’s locals, are combined. Select a donor to see where the money went.</p>' +
      '<div class="hp-controls">' + cycleSelect(data, state.cycle) +
      '<label class="hp-field hp-grow"><span>' + esc(STR.search) + '</span><input type="search" class="hp-q" value="' +
      esc(state.q) + '" placeholder="Name of a person, union or company" autocomplete="off"></label></div>' +
      '<p class="hp-small" aria-live="polite">' + esc(summary) + '</p>' +
      '<div class="hp-scroll"><table class="hp-table">' + head + '<tbody>' + body + '</tbody></table></div>' + more +
      '<p class="hp-note"><sup>*</sup> ' + esc(STR.mayorNote) + '</p><p class="hp-note">' + esc(STR.groupsNote) + '</p></section>';
  }

  function groupsSection(data, state) {
    var cycle = state.cycle, rows = [];
    data.groups.forEach(function (g) {
      var s = cycle === 'all' ? g.spent_total : (g.spent_by_cycle || {})[cycle] || 0;
      if (s > 0) rows.push({ g: g, s: s });
    });
    rows.sort(function (a, b) { return (b.s - a.s) || (a.g.id < b.g.id ? -1 : 1); });
    var body = rows.map(function (r, k) {
      return '<tr><td class="hp-rank">' + (k + 1) + '</td><td>' + esc(clean(r.g.name)) + '</td><td class="hp-num">' + money(r.s) + '</td></tr>';
    }).join('');
    return '<section class="hp-sec" id="hp-groups"><h2>Outside-spending groups</h2>' +
      '<p class="hp-lede">Groups that spend on Chicago races independently of the candidates, by what they ' +
      'spent in the period. Who funds them is in the donor list above.</p>' +
      (rows.length ? '<div class="hp-scroll"><table class="hp-table hp-narrow"><thead><tr><th class="hp-rank">#</th>' +
        '<th>Group</th><th class="hp-num">Spent</th></tr></thead><tbody>' + body + '</tbody></table></div>' :
        '<p class="hp-small">No outside spending in this period.</p>') + '</section>';
  }

  function feedSection(data) {
    var items = (data.feed || []).map(function (f) {
      var body = f.body === 'council' ? 'City Council' : 'Board of Education';
      var t = f.tally || {};
      // No result word: the council artifact records every roll call as "pass", and the school
      // board's outcome says "Split", not who won (review of 2026-10-14). The tally is labelled.
      var tally = (t.yes != null && t.no != null) ? t.yes + ' yes, ' + t.no + ' no' : '';
      var links = safe(f.link) ? '<a href="' + esc(f.link) + '">See the votes</a>' : '';
      if (f.body === 'council' && safe(f.source_url)) links += (links ? ' · ' : '') + '<a href="' + esc(f.source_url) + '" rel="noopener" target="_blank">Council record</a>';
      return '<li class="hp-vote"><p class="hp-meta">' + esc(body) + ' · ' + date(f.date) +
        (f.tag ? ' · <span class="hp-chip">' + esc(f.tag) + '</span>' : '') +
        (f.key ? ' <span class="hp-chip hp-key">Key vote</span>' : '') + '</p>' +
        '<p class="hp-vtitle">' + esc(clean(f.title)) + '</p><p class="hp-small">' + esc(tally) +
        (tally && links ? ' · ' : '') + links + '</p></li>';
    }).join('');
    return '<section class="hp-sec" id="hp-votes"><h2>The latest votes</h2>' +
      '<p class="hp-lede">The ten newest key votes, and divided votes the editors have tagged, from the City Council and the Board of Education.</p>' +
      '<ul class="hp-votes">' + items + '</ul></section>';
  }

  function toolsSection() {
    return '<section class="hp-sec" id="hp-tools">' + GROUPS.map(function (g) {
      return '<div class="hp-group"><h2 class="hp-brand">' + mark(g.key) + '<span><b>' + esc(g.brand) + '</b>: ' + esc(g.tag) + '</span></h2>' +
        '<ul class="hp-tools">' + TOOLS.filter(function (t) { return t.group === g.key; }).map(function (t) {
          return '<li><a href="' + esc(t.href) + '"><b>' + esc(t.name) + '</b><span>' + esc(t.text) + '</span></a></li>';
        }).join('') + '</ul></div>';
    }).join('') + '</section>';
  }

  function header() {
    return '<header class="hp-head"><h1>' + esc(STR.title) + '</h1><p class="hp-lede">' + esc(STR.intro) + '</p></header>';
  }

  function footer(data) {
    return '<footer class="hp-foot"><p class="hp-small">Gifts from the Illinois State Board of Elections, ' +
      'counted from May 17, 2011, through ' + date(data.data_through) + '. Each gift is counted once. Loans and ' +
      'in-kind gifts are counted; other receipts and dues transfers are not.</p></footer>';
  }

  function page(data, state) {
    return header() + toolsSection() + donorsSection(data, state) + groupsSection(data, state) + feedSection(data) + footer(data);
  }
  function loading() { return header() + '<p class="hp-status">' + esc(STR.loading) + '</p>' + toolsSection(); }
  function failed() {
    return header() + '<p class="hp-status" role="alert">' + esc(STR.failed) +
      ' <button type="button" class="hp-retry">' + esc(STR.retry) + '</button></p>' + toolsSection();
  }

  var api = { page: page, loading: loading, failed: failed, ranking: ranking, cap: cap, vec: vec,
              total: total, money: money, short: short, STR: STR, TOOLS: TOOLS, GROUPS: GROUPS, PAGE: PAGE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.IPGHome = api;
})(this);

;
/* IPG civic tools homepage (/chi-civic-tools): fetch, state and events.
 * Rendering is homepage-render.js (pure). This file only fetches the data file once, keeps the
 * page's state, and re-renders on a change. No storage, no other request.
 */
(function () {
  'use strict';
  // The data host is GitHub Pages (ruling 123, 2026-10-22), which serves main as deployed. It
  // replaces GitHub's raw-file address, which is not built for site traffic: short
  // caching and per-IP throttling. Pages has no branch fragment, so D-5's tag-ambiguity
  // hazard, which refs/heads/main/ answered, does not arise; ruling 123 supersedes that form.
  var SRC = 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/homepage-data.json';
  var R = window.IPGHome;
  var root = document.getElementById('ipg-home-root');
  if (!root || !R) return;
  var data = null;
  var state = { cycle: 'all', shown: R.PAGE, q: '', open: null };

  function draw(focusSel) {
    root.innerHTML = data ? R.page(data, state) : R.loading();
    if (focusSel) {
      var el = root.querySelector(focusSel);
      if (el) { el.focus(); if (el.setSelectionRange && el.value) el.setSelectionRange(el.value.length, el.value.length); }
    }
  }

  function load(fromRetry) {
    root.innerHTML = R.loading();
    fetch(SRC, { cache: 'default' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || !j.donors || !j.cycles) throw new Error('unexpected data');
      data = j; draw(fromRetry ? '.hp-cycle' : null);
    }).catch(function () { root.innerHTML = R.failed(); if (fromRetry) { var b = root.querySelector('.hp-retry'); if (b) b.focus(); } });
  }

  root.addEventListener('click', function (ev) {
    var t = ev.target.closest('button');
    if (!t || !root.contains(t)) return;
    if (t.classList.contains('hp-retry')) { load(true); return; }
    if (!data) return;
    if (t.classList.contains('hp-more')) {
      var first = state.shown; state.shown += R.PAGE; draw();
      var next = root.querySelectorAll('.hp-toggle')[first] || root.querySelector('.hp-more');
      if (next) next.focus();
      return;
    }
    if (t.classList.contains('hp-toggle')) {
      var id = t.getAttribute('data-donor');
      state.open = state.open === id ? null : id;
      draw('.hp-toggle[data-donor="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]');
    }
  });
  root.addEventListener('change', function (ev) {
    if (!data || !ev.target.classList.contains('hp-cycle')) return;
    state.cycle = ev.target.value; state.shown = R.PAGE; state.open = null; draw('.hp-cycle');
  });
  var timer = null;
  root.addEventListener('input', function (ev) {
    if (!data || !ev.target.classList.contains('hp-q')) return;
    var v = ev.target.value;
    clearTimeout(timer);
    timer = setTimeout(function () { state.q = v; state.open = null; draw('.hp-q'); }, 200);
  });

  load();
})();

