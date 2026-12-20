/* alder-voting-history: built by campaign-finance/tools/build_live.js from elections/reference/council-embed.seo.html. Do not edit. */
;
// ============================================================
// CONFIG — edit these when you publish your data file
// ============================================================
const IPG_CONFIG = {
  // URL to council-data.json. Left null, the embed shows a "Configure data source" message.
  // The data host is GitHub Pages (ruling 123, 2026-10-22), which serves main as deployed. It
  // replaces GitHub's raw-file address, which is not built for site traffic: short
  // caching and per-IP throttling. Pages has no branch fragment, so D-5's tag-ambiguity
  // hazard, which refs/heads/main/ answered, does not arise; ruling 123 supersedes that form.
  dataUrl: "https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/council-data.json",
  // SHARDED MODE (optional, recommended for faster first paint): if indexUrl is
  // set, the embed loads the small index first and streams contributions after.
  // Leave both null to use the single dataUrl monolith above (backward compatible).
  //   indexUrl: 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/shards/council-index.json',
  //   contributionsUrl: '.../shards/council-contributions.json',
  indexUrl: null,
  contributionsUrl: null,
  // F-1b (rulings 164a, 165, P17-1a, 2026-10-26): votes first, money after. The small votes file
  // (alders, votemeta, rollcall, council_committees and the methodology's two exclusion figures;
  // written by build_shards.py) paints Your Alder's bio and votes, Compare by Issue, Voting Record
  // and Methodology at once; dataUrl then loads unchanged and replaces it whole, so every view reads
  // exactly the monolith once it lands. Null = monolith only.
  votesUrl: "https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/shards/council-votes.json",
};

// ============================================================
// FEEDBACK — where "report a correction" submissions go
// ============================================================
const FEEDBACK_CONFIG = {
  // The IPG inbox that should receive corrections / bug reports.
  email: 'contact@i4pg.org',                    // IPG inbox (mailto fallback + reply-to)

  // To receive screenshots in-page (no redirect), create a free form endpoint
  // (Web3Forms or Formspree) and paste its URL here. Leave null to use the
  // mailto fallback, which opens the visitor's own email app (text only — a
  // mail app can't attach the screenshot for them).
  endpoint: 'https://formspree.io/f/xjgdkkrk',  // Formspree form endpoint
  accessKey: null,                              // Web3Forms only: your access key

  // Set once the methodology page exists; null renders the sentence with no link.
  methodologyUrl: null,                         // e.g. 'https://www.publicgoodpolicy.org/methodology'

  // Small always-visible "Feedback" button in the corner. false = rely only on
  // the footer link/button.
  floatingButton: true,
};

(function(){var s=document.createElement("style");s.textContent="\n@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');\n#ipg-council-app *{box-sizing:border-box;margin:0;padding:0}\n#ipg-council-app{\n  /* IPG brand palette */\n  --cream:#F6EFE9; --sage:#508F88; --teal:#044147; --tan:#EBDAC6;\n  --ink:#342828; --white:#FFFFFF;\n  --aff:#044147;  --aff-bg:#dCEae8;\n  --opp:#B0553A;  --opp-bg:#f1e1dc;\n  --neu:#9a8e74;  --neu-bg:#efe7d8;\n  --nd:#a9a299;   --nd-bg:#e9e4dc;\n  --line:#dcd2c4;\n  font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n  color:var(--ink); background:var(--cream);\n  line-height:1.55;\n  /* width of the centered, readable content column inside the full-bleed band */\n  --content:1080px;\n  /* Full-bleed: break out of Squarespace's content column so the colored bands\n     span the whole viewport. The bands keep their content centered via the\n     padding-inline:max(...) rules below, so it reads as a real site section\n     rather than a pasted island. */\n  width:100vw; max-width:100vw;\n  position:relative; left:50%; right:50%; margin-left:-50vw; margin-right:-50vw;\n  -webkit-font-smoothing:antialiased;\n}\n/* DISPLAY FACE — Georgia, and this is the intended face rather than a fallback.\n   A Recoleta @font-face used to sit here. It never loaded: the source it pointed at\n   (a third-party font CDN) returns 404, measured at SBVOTE-2 G1 on 2026-08-08 with a\n   browser User-Agent, a Referer and an Accept: font/woff2 — the host root 404s too. So\n   every display heading this tool has ever rendered was already Georgia, and the\n   @font-face only cost a failed request per page load. Ishan ratified Georgia as the\n   intended display face and the dead declaration was removed (SBVOTE-2/A). Removing it\n   changes nothing visually, by construction.\n   The stack below is the ONE serif stack in this file; four slightly different ones had\n   drifted apart, and they were normalised to this in the same commit. */\n#ipg-council-app .serif{\n  font-family:Georgia, ui-serif, serif; font-weight:700; letter-spacing:-.01em;\n}\n#ipg-council-app a{color:var(--sage)}\n\n/* HEADER */\n#ipg-council-app .ipg-head{\n  background:var(--teal); color:var(--cream);\n  padding:38px max(30px,calc((100% - var(--content))/2)) 34px; position:relative; overflow:hidden;\n}\n#ipg-council-app .ipg-head::after{\n  /* tan + sage stepped accent echoing the brand cover */\n  content:''; position:absolute; left:0; right:0; bottom:0; height:10px;\n  background:linear-gradient(90deg,var(--sage) 0 62%,var(--tan) 62% 100%);\n}\n#ipg-council-app .ipg-brand{display:flex;align-items:center;gap:12px;margin-bottom:26px}\n#ipg-council-app .ipg-brand svg{width:34px;height:34px;flex:none}\n#ipg-council-app .ipg-brand .wm{\n  font-weight:700;font-size:15px;letter-spacing:.16em;line-height:1.05;text-transform:uppercase;\n}\n#ipg-council-app .ipg-brand .wm small{display:block;font-size:11px;letter-spacing:.22em;opacity:.85;font-weight:500}\n#ipg-council-app .ipg-track{display:flex;align-items:center;gap:8px;margin:0 0 14px;font-family:Georgia,ui-serif,serif;font-size:18px;line-height:1;color:#F6EFE9;letter-spacing:0;text-transform:none}\n#ipg-council-app .ipg-track b{font-weight:700}\n#ipg-council-app .ipg-track svg{flex:none;width:22px;height:22px}\n#ipg-council-app h1.ipg-title{\n  font-size:clamp(28px,4.6vw,46px); line-height:1.04; max-width:20ch; color:var(--cream);\n}\n#ipg-council-app .ipg-sub{margin-top:14px;font-size:15.5px;color:#cfe0dd;font-weight:400}\n\n/* TABS */\n#ipg-council-app .ipg-tabs{display:flex;background:var(--tan);border-bottom:1px solid var(--line);padding-inline:max(0px,calc((100% - var(--content))/2));overflow-x:auto}\n#ipg-council-app .ipg-tab{\n  font-weight:600;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase;\n  padding:16px 22px;cursor:pointer;border:none;background:none;color:#6a5d4e;\n  border-bottom:3px solid transparent;flex:0 0 auto;\n}\n#ipg-council-app .ipg-tab.active{color:var(--teal);border-bottom-color:var(--sage);background:var(--cream)}\n\n#ipg-council-app .ipg-body{padding:28px max(30px,calc((100% - var(--content))/2)) 8px}\n\n/* CONTROLS */\n#ipg-council-app .ipg-controls{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start;margin-bottom:24px}\n#ipg-council-app .ipg-field{position:relative;display:flex;flex-direction:column;gap:0;min-width:210px;flex:1 1 210px}\n#ipg-council-app .ipg-field label{\n  font-weight:600;font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#7d7264;\n  /* fixed two-line height so every input starts at the same y, whether the label wraps or not */\n  display:flex;align-items:flex-end;min-height:32px;line-height:1.25;margin-bottom:8px;\n}\n#ipg-council-app select,#ipg-council-app input[type=text]{\n  font-family:'Poppins',sans-serif;font-size:15px;padding:12px 13px;height:48px;\n  border:1.5px solid var(--teal);background:var(--white);color:var(--ink);\n  border-radius:9px;appearance:none;width:100%;\n}\n#ipg-council-app select:focus,#ipg-council-app input:focus{outline:2.5px solid var(--sage);outline-offset:1px} #ipg-council-app button:focus-visible,#ipg-council-app .ipg-tab:focus-visible,#ipg-council-app a:focus-visible,#ipg-council-app [tabindex]:focus-visible{outline:2px solid var(--sage);outline-offset:2px}\n/* status sits below the field without pushing the input up or misaligning the row */\n#ipg-council-app .ipg-addr-status{position:absolute;top:100%;left:0;font-size:12.5px;color:#7d7264;margin-top:6px}\n\n/* MEMBER CARD */\n#ipg-council-app .ipg-member-top{\n  display:flex;flex-wrap:wrap;gap:18px;align-items:center;margin:24px 0 6px;\n}\n#ipg-council-app .ipg-member-photo{\n  width:74px;height:74px;border-radius:50%;object-fit:cover;\n  border:3px solid var(--cream);box-shadow:0 2px 10px rgba(4,65,71,.12);\n  background:var(--neu-bg);\n}\n#ipg-council-app .ipg-ward-badge{\n  font-weight:700;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;\n  background:var(--sage);color:var(--white);padding:9px 14px;border-radius:8px;\n}\n#ipg-council-app .ipg-member-name{font-size:clamp(26px,4vw,38px);line-height:1.05;color:var(--teal)}\n#ipg-council-app .ipg-bio{\n  background:var(--white);border:1px solid var(--line);border-left:5px solid var(--sage);\n  border-radius:10px;padding:16px 18px;margin:16px 0 8px;font-size:14.5px;color:#4a4038;\n}\n#ipg-council-app .ipg-pred{font-weight:700;margin-left:2px}\n#ipg-council-app .ipg-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n#ipg-council-app .ipg-pred-note{font-size:12.5px;color:#6a5d4e;margin:8px 0 0;line-height:1.45}\n#ipg-council-app .ipg-tenure-note{\n  font-size:12.5px;color:#8a7d3f;background:var(--neu-bg);border-radius:7px;\n  padding:8px 12px;margin-top:10px;display:inline-block;\n}\n#ipg-council-app .ipg-bio-grid{\n  display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));\n  gap:12px;margin:18px 0 8px;\n}\n#ipg-council-app .ipg-bio-cell{background:var(--white);border:1px solid var(--line);border-radius:10px;padding:14px 15px}\n#ipg-council-app .ipg-bio-cell .k{font-weight:600;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:#9a8e7e;margin-bottom:6px}\n#ipg-council-app .ipg-bio-cell .v{font-size:16px;color:var(--ink)}\n#ipg-council-app .ipg-bio-cell .v.empty{color:#b3aa9d;font-style:italic;font-size:13.5px}\n\n/* SUMMARY STATS */\n#ipg-council-app .ipg-summary{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0 4px}\n#ipg-council-app .ipg-stat{\n  flex:1;min-width:118px;background:var(--white);border:1px solid var(--line);\n  border-radius:10px;padding:15px 16px;\n}\n#ipg-council-app .ipg-stat .num{font-size:30px;line-height:1;color:var(--teal);white-space:nowrap}\n#ipg-council-app .ipg-stat .num.serif{font-family:Georgia, ui-serif, serif}\n#ipg-council-app .ipg-stat .lab{font-weight:600;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#9a8e7e;margin-top:8px}\n\n/* SECTION HEADER */\n#ipg-council-app .ipg-section-h{\n  font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);\n  margin:32px 0 14px;padding-bottom:9px;border-bottom:2px solid var(--tan);\n}\n\n/* VOTE CARDS */\n#ipg-council-app .ipg-vote{\n  background:var(--white);border:1px solid var(--line);border-radius:12px;\n  padding:17px 18px;margin-bottom:12px;\n}\n#ipg-council-app .ipg-vote-head{display:flex;justify-content:space-between;gap:14px;align-items:flex-start}\n#ipg-council-app .ipg-vote-name{font-size:17.5px;color:var(--teal);font-weight:600;line-height:1.25}\n#ipg-council-app .ipg-vote-meta{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}\n#ipg-council-app .ipg-vote-tag{font-weight:600;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6a5d4e;background:var(--tan);padding:4px 9px;border-radius:20px}\n#ipg-council-app .ipg-vote-year{font-size:12px;color:#9a8e7e}\n#ipg-council-app .ipg-vote-desc{font-size:13.5px;color:#5a5048;margin-top:11px;line-height:1.6}\n#ipg-council-app .ipg-pill{\n  font-weight:700;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;\n  padding:8px 13px;white-space:nowrap;border-radius:20px;border:1.5px solid;flex:none;\n}\n#ipg-council-app .pill-nd{color:#8c8479;background:var(--nd-bg);border-color:var(--nd)}\n#ipg-council-app .pill-yes{color:var(--aff);background:var(--aff-bg);border-color:var(--aff)}\n#ipg-council-app .pill-no{color:var(--opp);background:var(--opp-bg);border-color:var(--opp)}\n#ipg-council-app .pill-present{color:#7c6f4f;background:var(--neu-bg);border-color:var(--neu)}\n#ipg-council-app .pill-absent{color:#8c8479;background:var(--nd-bg);border-color:var(--nd)}\n#ipg-council-app .pill-letter-signed{color:var(--aff);background:var(--aff-bg);border-color:var(--aff)}\n#ipg-council-app .pill-letter-unsigned{color:#7c6f4f;background:var(--neu-bg);border-color:var(--neu)}\n#ipg-council-app .pill-letter-na{color:#8c8479;background:var(--nd-bg);border-color:var(--nd)}\n\n/* COMPARE-BY-ISSUE MATRIX */\n#ipg-council-app .ipg-mx-legend{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;color:#7d7264;margin:2px 0 12px}\n#ipg-council-app .mx-key{font-weight:700;font-size:11px;letter-spacing:.03em;padding:3px 9px;border-radius:14px}\n#ipg-council-app .mx-key.mx-yes{color:var(--aff);background:var(--aff-bg)}\n#ipg-council-app .mx-key.mx-no{color:var(--opp);background:var(--opp-bg)}\n#ipg-council-app .mx-key.mx-na{color:#8c8479;background:var(--nd-bg)}\n#ipg-council-app .mx-hint{flex:1 1 220px;min-width:180px;font-style:italic}\n#ipg-council-app .ipg-matrix-wrap{overflow:auto;max-height:70vh;-webkit-overflow-scrolling:touch;border:1px solid var(--line);border-radius:10px}\n#ipg-council-app table.ipg-matrix{border-collapse:collapse;width:100%;font-size:12.5px}\n#ipg-council-app .ipg-matrix th,#ipg-council-app .ipg-matrix td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:center;white-space:nowrap}\n#ipg-council-app .ipg-matrix thead th{background:var(--cream);vertical-align:bottom;position:sticky;top:0;z-index:3}\n#ipg-council-app .ipg-matrix th.mx-head{cursor:help}\n/* Custom hover tooltip (the native title attribute was unreliable — showing the\n   help cursor but no text). This floats above all scroll containers so it is\n   never clipped by the matrix's overflow box. */\n#ipg-tip{\n  position:fixed;z-index:99999;max-width:300px;pointer-events:none;\n  background:var(--ink,#342828);color:#F6EFE9;font-family:'Poppins',sans-serif;\n  font-size:12px;line-height:1.45;padding:8px 11px;border-radius:8px;\n  box-shadow:0 6px 24px rgba(0,0,0,.22);opacity:0;transition:opacity .12s ease;\n  transform:translateY(2px);\n}\n#ipg-tip.show{opacity:1}\n#ipg-council-app .ipg-matrix th.mx-head .mx-th-label{display:block;font-weight:600;color:var(--teal);max-width:130px;white-space:normal;line-height:1.2}\n#ipg-council-app .ipg-matrix th.mx-head .mx-th-tally{display:block;font-weight:400;color:#9a8e7e;font-size:11px;margin-top:3px}\n#ipg-council-app .ipg-matrix .alder-col{text-align:left;position:sticky;left:0;background:var(--cream);z-index:2;font-weight:500;color:#5a5048}\n#ipg-council-app .ipg-matrix thead .alder-col{z-index:5}\n#ipg-council-app .ipg-matrix tr.me-row .alder-col{font-weight:700;color:var(--teal)}\n#ipg-council-app .ipg-matrix td.mx-yes{background:var(--aff-bg);color:var(--aff);font-weight:600}\n#ipg-council-app .ipg-matrix td.mx-no{background:var(--opp-bg);color:var(--opp);font-weight:600}\n#ipg-council-app .ipg-matrix td.mx-na{color:#b3a899}\n#ipg-council-app .ipg-mx-desc-h{font-family:Georgia, ui-serif, serif;font-size:14px;color:var(--ink);margin:22px 0 8px}\n#ipg-council-app .ipg-mx-desc{font-size:13px;color:#5a5048;line-height:1.55;padding:9px 0;border-bottom:1px solid var(--line)}\n#ipg-council-app .ipg-mx-desc strong{color:var(--teal)}\n#ipg-council-app .ipg-mx-desc .mx-th-tally{color:#9a8e7e;font-weight:400;font-size:11.5px}\n\n/* PLACEHOLDER */\n#ipg-council-app .ipg-placeholder{\n  border:1.5px dashed var(--sage);background:#e8f0ee;color:#3c5e58;\n  padding:18px 20px;border-radius:12px;font-size:14px;\n}\n#ipg-council-app .ipg-placeholder strong{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px;color:var(--sage)}\n\n/* CONTRIBUTORS */\n#ipg-council-app .ipg-cf-quality{\n  font-size:11.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;\n  padding:4px 9px;border-radius:20px;display:inline-block;margin-bottom:14px;\n}\n#ipg-council-app .ipg-cf-quality.q-REAL{background:#dCEae8;color:var(--aff);border:1px solid var(--aff)}\n#ipg-council-app .ipg-cf-quality.q-DEMO{background:#f6e8c8;color:#7a5a1a;border:1px solid #c89a3a}\n#ipg-council-app .ipg-cf-quality.q-PARTIAL{background:var(--neu-bg);color:#7c6f4f;border:1px solid var(--neu)}\n#ipg-council-app .ipg-cf-meta{font-size:13px;color:#6a5d4e;margin-bottom:14px;line-height:1.55}\n#ipg-council-app .ipg-cf-meta a{color:var(--sage)}\n#ipg-council-app .ipg-cf-cycle-bar{\n  display:flex;align-items:center;gap:10px;margin:14px 0 18px;flex-wrap:wrap;\n}\n#ipg-council-app .ipg-cf-cycle-bar label{\n  font-weight:600;font-size:11px;letter-spacing:.13em;text-transform:uppercase;color:#7d7264;\n}\n#ipg-council-app .ipg-cf-cycle-bar select{\n  font-family:'Poppins',sans-serif;font-size:14px;padding:9px 12px;\n  border:1.5px solid var(--teal);background:var(--white);color:var(--ink);\n  border-radius:8px;appearance:none;max-width:320px;flex:1 1 220px;\n}\n#ipg-council-app .ipg-cf-summary{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px}\n#ipg-council-app .ipg-cf-summary .ipg-stat{flex:1;min-width:130px}\n#ipg-council-app .ipg-cf-summary .ipg-stat-cash{\n  background:linear-gradient(135deg,var(--teal) 0%,#0a5a5e 100%); color:var(--cream);\n  border-color:var(--teal); flex:1.4; min-width:170px;\n}\n#ipg-council-app .ipg-cf-summary .ipg-stat-cash .num{color:var(--cream);font-size:32px;white-space:nowrap}\n#ipg-council-app .ipg-cf-summary .ipg-stat-cash .lab{color:#b9d4d2}\n#ipg-council-app .ipg-stat-sub{font-size:11px;color:#a8c2bf;margin-top:6px;line-height:1.3}\n#ipg-council-app .ipg-cf-row{\n  display:grid;grid-template-columns:1fr auto;gap:14px;align-items:flex-start;\n  background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:13px 16px;margin-bottom:8px;\n}\n#ipg-council-app .ipg-cf-row.ipg-cf-agg{\n  background:var(--tan);border-style:dashed;margin-top:16px;\n}\n#ipg-council-app .ipg-cf-row.ipg-cf-agg .name{color:#6a5d4e;font-weight:500}\n#ipg-council-app .ipg-cf-row .name{font-size:15.5px;color:var(--ink);font-weight:600;line-height:1.3}\n#ipg-council-app .ipg-cf-row .sub{font-size:12.5px;color:#9a8e7e;margin-top:3px;font-weight:400}\n#ipg-council-app .ipg-cf-row .amount{font-size:17px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n#ipg-council-app .ipg-cf-tags{margin-top:7px;display:flex;gap:6px;flex-wrap:wrap}\n/* PS-138 (E2): three giving figures per row, under one header row */\n#ipg-council-app .ipg-cf-amt3{display:grid;grid-template-columns:repeat(3,116px);gap:10px;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}\n#ipg-council-app .ipg-cf-amt3 .v{font-size:14px;color:#6a5d4e;font-weight:500}\n#ipg-council-app .ipg-cf-amt3 .v.tot{font-size:17px;color:var(--teal);font-weight:600}\n#ipg-council-app .ipg-cf-amt3 .lab{display:none}\n#ipg-council-app .ipg-cf-amt3 .spent{display:block;font-size:10.5px;color:#9a8e7e;font-weight:500;letter-spacing:.04em}\n#ipg-council-app .ipg-cf-amt3 .note{grid-column:1 / -1;font-size:13px;color:#6a5d4e;font-weight:500;white-space:normal}\n#ipg-council-app .ipg-cf-colhead{display:grid;grid-template-columns:1fr auto;gap:14px;align-items:end;padding:10px 17px 6px;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#7d7264}\n#ipg-council-app .ipg-cf-colhead .ipg-cf-amt3{white-space:normal;line-height:1.3}\n#ipg-council-app .ipg-cf-disclose{font-size:12.5px;color:#7d7264;margin:0 0 10px;padding:0 17px}\n#ipg-council-app .ipg-cf-chip{\n  display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;\n  letter-spacing:.04em;padding:3px 9px;border-radius:20px;color:#fff;\n  line-height:1.4;\n}\n#ipg-council-app .ipg-cf-flag{\n  display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;\n  letter-spacing:.04em;padding:3px 9px;border-radius:20px;line-height:1.4;\n  cursor:help;border:1px solid;\n}\n#ipg-council-app .ipg-cf-flag.sev-watch{background:#fbeed0;color:#7a5a1a;border-color:#c89a3a}\n#ipg-council-app .ipg-cf-flag.sev-alert{background:#f5dccf;color:#7a3a1a;border-color:#a23a2e}\n#ipg-council-app .ipg-cf-flag.sev-critical{background:var(--opp);color:#fff;border-color:var(--opp)}\n#ipg-council-app .ipg-cf-flag::before{content:\"⚑\";font-size:11px}\n#ipg-council-app .ipg-cf-flag a{color:inherit;text-decoration:underline}\n#ipg-council-app .ipg-cf-toggle{\n  display:inline-block;margin-top:10px;font-size:13px;font-weight:600;color:var(--sage);\n  background:none;border:none;cursor:pointer;text-decoration:underline;\n  font-family:'Poppins',sans-serif;padding:0;\n}\n#ipg-council-app .ipg-cf-empty{\n  padding:18px 20px;background:var(--white);border:1px solid var(--line);\n  border-radius:12px;font-size:14px;color:#6a5d4e;\n}\n/* Dollar-bill stacked bar: each segment is one industry; width = its share of total */\n#ipg-council-app .ipg-dollarbar{\n  display:flex;width:100%;height:54px;border-radius:10px;overflow:hidden;\n  border:1px solid var(--line);background:var(--white);\n  font-family:'Poppins',sans-serif;\n}\n#ipg-council-app .ipg-dollarbar-seg{\n  border:none;padding:0 8px;display:flex;flex-direction:column;align-items:flex-start;\n  justify-content:center;color:#fff;cursor:pointer;\n  border-right:1px solid rgba(255,255,255,0.35);\n  text-align:left;font-family:'Poppins',sans-serif;\n  transition:filter .15s ease;overflow:hidden;min-width:0;\n}\n#ipg-council-app .ipg-dollarbar-seg:last-child{border-right:none}\n#ipg-council-app .ipg-dollarbar-seg:hover{filter:brightness(1.08)}\n#ipg-council-app .ipg-dollarbar-seg:focus{outline:2px solid var(--cream);outline-offset:-2px}\n#ipg-council-app .ipg-dollarbar-label{\n  font-size:11px;font-weight:600;letter-spacing:.02em;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;\n}\n#ipg-council-app .ipg-dollarbar-pct{\n  font-size:11px;font-weight:500;opacity:.85;margin-top:1px;\n}\n/* Legend below the dollar bar — full list of segments with chip + label + $ + % */\n#ipg-council-app .ipg-dollarbar-legend{\n  display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));\n  gap:6px 14px;margin:10px 0 4px;\n}\n#ipg-council-app .ipg-dollarbar-legend-item{\n  display:grid;grid-template-columns:12px 1fr auto auto;align-items:center;\n  gap:8px;padding:5px 8px;border-radius:6px;text-align:left;\n  background:none;border:1px solid transparent;\n  font-family:'Poppins',sans-serif;font-size:12.5px;color:var(--ink);\n  cursor:pointer;transition:background .12s,border-color .12s,opacity .15s;\n}\n#ipg-council-app .ipg-dollarbar-legend-item:hover{background:var(--neu-bg);border-color:var(--line)}\n#ipg-council-app .ipg-dollarbar-legend-item.ipg-legend-dim{opacity:.42}\n#ipg-council-app .ipg-dollarbar-legend-swatch{\n  width:12px;height:12px;border-radius:3px;flex-shrink:0;\n}\n#ipg-council-app .ipg-dollarbar-legend-label{\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-weight:500;\n}\n#ipg-council-app .ipg-dollarbar-legend-pct{\n  font-size:11.5px;color:#7d7264;font-variant-numeric:tabular-nums;white-space:nowrap;\n}\n#ipg-council-app .ipg-dollarbar-legend-amt{\n  font-size:12px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;\n}\n#ipg-council-app .ipg-cf-committee-row{cursor:pointer}\n#ipg-council-app .ipg-cf-committee-row:hover .name{color:var(--sage)}\n/* Industries by alder rows */\n#ipg-council-app .ipg-mix-row{\n  background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:14px 16px;margin-bottom:10px;cursor:pointer;transition:border-color .15s;\n}\n#ipg-council-app .ipg-mix-row:hover{border-color:var(--sage)}\n#ipg-council-app .ipg-mix-head{\n  display:flex;justify-content:space-between;align-items:center;\n  gap:14px;margin-bottom:10px;\n}\n#ipg-council-app .ipg-mix-name{font-size:14.5px;color:var(--ink);font-weight:500}\n#ipg-council-app .ipg-mix-name strong{font-weight:700}\n#ipg-council-app .ipg-mix-amt{font-size:16px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n#ipg-council-app .ipg-mix-badge{\n  display:inline-block;font-size:10px;font-weight:700;letter-spacing:.05em;\n  text-transform:uppercase;padding:2px 7px;border-radius:4px;margin-left:6px;\n  vertical-align:middle;\n}\n#ipg-council-app .ipg-mix-real{background:var(--sage);color:var(--white)}\n#ipg-council-app .ipg-mix-demo{background:#e3d6c2;color:#6a5d4e}\n#ipg-council-app .ipg-mix-row .ipg-dollarbar{height:32px;border-radius:6px;pointer-events:none}\n#ipg-council-app .ipg-mix-row .ipg-dollarbar-seg{cursor:inherit}\n/* Funding-correlation cards under Compare by Issue */\n#ipg-council-app .ipg-vote-card{\n  background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:18px 20px;margin-bottom:16px;\n}\n#ipg-council-app .ipg-vote-card-head{margin-bottom:10px}\n#ipg-council-app .ipg-vote-card-head .ipg-vote-name{\n  font-weight:600;font-size:16px;color:var(--teal);margin-bottom:4px;\n}\n#ipg-council-app .ipg-vote-card-head .ipg-vote-meta{\n  display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;color:#7d7264;\n}\n#ipg-council-app .ipg-vote-card .ipg-vote-desc{\n  font-size:13.5px;color:#4a4038;line-height:1.55;margin-bottom:10px;\n}\n#ipg-council-app .ipg-vote-counts{\n  display:flex;gap:18px;font-size:12.5px;color:#7d7264;\n  padding:8px 0;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line);\n  margin-bottom:14px;\n}\n#ipg-council-app .ipg-vote-counts strong{color:var(--ink)}\n#ipg-council-app .ipg-correlation{\n  display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:12px 0;\n}\n@media (max-width: 700px){\n  #ipg-council-app .ipg-correlation{grid-template-columns:1fr}\n}\n#ipg-council-app .ipg-correlation-side{min-width:0}\n#ipg-council-app .ipg-correlation-side .ipg-dollarbar{height:44px;border-radius:8px;pointer-events:none}\n#ipg-council-app .ipg-correlation-label{\n  font-size:12.5px;color:var(--ink);margin-bottom:8px;line-height:1.4;\n}\n#ipg-council-app .ipg-correlation-sub{\n  font-size:11.5px;color:#9a8e7e;font-weight:400;\n}\n#ipg-council-app .ipg-correlation-empty{\n  background:var(--neu-bg);border-radius:8px;padding:14px 16px;\n  font-size:13px;color:#6a5d4e;margin-top:8px;\n}\n#ipg-council-app .ipg-correlation-gaps{\n  background:var(--neu-bg);border-radius:8px;padding:12px 14px;margin-top:14px;\n}\n#ipg-council-app .ipg-correlation-gaps-h{\n  font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;\n  color:var(--sage);margin-bottom:8px;\n}\n#ipg-council-app .ipg-correlation-gap{\n  display:flex;align-items:center;gap:10px;padding:5px 0;\n  font-size:12.5px;color:#4a4038;flex-wrap:wrap;\n}\n#ipg-council-app .ipg-correlation-gap-text{flex:1;min-width:0}\n\n/* STAGE 2 — Clickable contributor rows */\n#ipg-council-app .ipg-cf-clickable{cursor:pointer;transition:transform .08s,box-shadow .08s,border-color .08s}\n#ipg-council-app .ipg-cf-clickable:hover{transform:translateY(-1px);box-shadow:-3px 3px 0 var(--tan);border-color:var(--sage)}\n#ipg-council-app .ipg-cf-clickable:hover .name{color:var(--teal)}\n#ipg-council-app .ipg-cf-chip-more{background:#cfc5b5;color:#5a5048;cursor:help}\n#ipg-council-app #ipg-cf-clear-filters{font-size:12.5px;color:var(--sage);font-weight:600}\n\n/* STAGE 3 — Follow the money (donor ↔ alder ↔ vote relationships) */\n#ipg-council-app .ipg-rel-disclaimer{\n  border:1.5px dashed var(--opp);background:var(--opp-bg);color:#5e352c;\n  padding:14px 16px;border-radius:12px;font-size:13px;line-height:1.55;margin:6px 0 18px;\n}\n#ipg-council-app .ipg-rel-disclaimer strong{color:var(--opp)}\n#ipg-council-app .ipg-rel-controls{display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end;margin-bottom:14px}\n#ipg-council-app .ipg-rel-field{display:flex;flex-direction:column;gap:5px}\n#ipg-council-app .ipg-rel-field label{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#7d7264;font-weight:600}\n#ipg-council-app .ipg-rel-tab{\n  font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;letter-spacing:.04em;\n  padding:8px 16px;border:none;background:none;cursor:pointer;color:#7d7264;border-radius:7px;\n}\n#ipg-council-app .ipg-rel-tab.active{background:var(--sage);color:var(--white)}\n#ipg-council-app .ipg-rel-caption{font-size:13.5px;color:#5a5048;line-height:1.55;margin:0 0 12px}\n#ipg-council-app .ipg-rel-caption strong{color:var(--teal)}\n#ipg-council-app .ipg-rel-svg-wrap{background:var(--white);border:1px solid var(--line);border-radius:12px;padding:8px;overflow-x:auto}\n#ipg-council-app .ipg-rel-svg-wrap svg{display:block;width:100%;height:auto;min-width:320px}\n#ipg-council-app .ipg-rel-legend{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:12px;color:#6f6358}\n#ipg-council-app .ipg-rel-legend span{display:inline-flex;align-items:center;gap:6px}\n#ipg-council-app .ipg-rel-sw{width:13px;height:13px;border-radius:4px;flex:none;border:1px solid rgba(0,0,0,.12)}\n#ipg-council-app .ipg-rel-note{font-size:12px;color:#9a8e7e;margin-top:8px;line-height:1.5}\n#ipg-council-app .ipg-rel-tbl-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--white)}\n#ipg-council-app .ipg-rel-tbl{border-collapse:collapse;font-size:11.5px;min-width:520px}\n#ipg-council-app .ipg-rel-tbl th,#ipg-council-app .ipg-rel-tbl td{padding:6px 5px;text-align:center;white-space:nowrap}\n#ipg-council-app .ipg-rel-tbl .rowh{text-align:left;position:sticky;left:0;background:var(--white);padding-right:12px;font-weight:600;color:var(--ink);z-index:1}\n#ipg-council-app .ipg-rel-tbl .rowh small{display:block;font-weight:400;color:#8a7d6e;font-size:10px}\n#ipg-council-app .ipg-rel-tbl .grp{font-size:10px;letter-spacing:.05em;text-transform:uppercase;font-weight:700}\n#ipg-council-app .ipg-rel-tbl .wh{font-weight:600;color:#6f6358;cursor:pointer}\n#ipg-council-app .ipg-rel-tbl td.cell{color:#2a2018;font-weight:600;border-radius:4px}\n#ipg-council-app .ipg-rel-div{border-left:2px solid var(--tan)}\n#ipg-council-app .ipg-rel-node{cursor:pointer}\n#ipg-council-app .ipg-rel-tbl.rel-bloc th,#ipg-council-app .ipg-rel-tbl.rel-bloc td{padding:8px 10px;text-align:center}\n#ipg-council-app .ipg-rel-tbl.rel-bloc .rowh{min-width:150px;text-align:left}\n#ipg-council-app .ipg-rel-tbl.rel-bloc td.reltot{font-weight:600;color:var(--teal)}\n#ipg-council-app .ipg-rel-tbl.rel-bloc td.cell{color:#fff;border-radius:5px;text-shadow:0 1px 2px rgba(0,0,0,.45)}\n#ipg-council-app .ipg-rel-tbl.rel-bloc td.cell small{display:block;font-size:9.5px;font-weight:500;opacity:.9}\n#ipg-council-app .ipg-rel-tbl.rel-bloc td.relempty{color:#cfc4b4}\n#ipg-council-app .rel-bar{display:inline-flex;width:128px;height:13px;border-radius:7px;overflow:hidden;border:1px solid var(--line);background:var(--cream);vertical-align:middle}\n#ipg-council-app .rel-bar span{display:block;height:100%}\n#ipg-council-app .ipg-rel-tbl.rel-bloc tbody tr{cursor:pointer}\n#ipg-council-app .ipg-rel-tbl.rel-bloc tbody tr:hover{outline:2px solid var(--sage);outline-offset:-2px}\n#ipg-council-app .ipg-rel-recipient .amount{font-weight:600;color:var(--teal);white-space:nowrap}\n\n/* STAGE 2 — Sub-toggle inside \"Compare by Donor\" */\n#ipg-council-app .ipg-sub-toggle{display:inline-flex;gap:0;background:var(--white);border:1px solid var(--line);border-radius:10px;padding:4px;margin-bottom:18px}\n#ipg-council-app .ipg-sub-tab{\n  font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;letter-spacing:.04em;\n  padding:8px 16px;border:none;background:none;cursor:pointer;color:#7d7264;border-radius:7px;\n}\n#ipg-council-app .ipg-sub-tab.active{background:var(--sage);color:var(--white)}\n\n/* STAGE 2 — Industry row styling */\n#ipg-council-app .ipg-cf-industry-row{background:var(--white)}\n\n/* STAGE 2 — Donor detail modal */\n#ipg-council-app ~ .ipg-modal-overlay,\n.ipg-modal-overlay{\n  position:fixed;inset:0;background:rgba(52,40,40,.55);z-index:9999;\n  display:flex;align-items:flex-start;justify-content:center;\n  padding:40px 20px;overflow-y:auto;\n  font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n  -webkit-font-smoothing:antialiased;\n  animation:ipg-fade-in .14s ease-out;\n}\n.ipg-modal{\n  background:var(--cream,#F6EFE9);border-radius:14px;\n  max-width:min(680px,calc(100vw - 40px));width:100%;\n  box-shadow:0 24px 48px -10px rgba(4,65,71,.35),0 0 0 1px var(--line,#dcd2c4);\n  padding:32px 32px 26px;position:relative;\n  --cream:#F6EFE9; --sage:#508F88; --teal:#044147; --tan:#EBDAC6;\n  --ink:#342828; --white:#FFFFFF; --line:#dcd2c4;\n  color:var(--ink);\n}\n.ipg-modal-close{\n  position:absolute;top:14px;right:18px;\n  font-size:28px;font-weight:300;line-height:1;width:32px;height:32px;\n  border:none;background:none;cursor:pointer;color:#9a8e7e;\n}\n.ipg-modal-close:hover{color:var(--teal)}\n.ipg-modal-head{margin-bottom:18px;padding-right:30px}\n.ipg-modal-kicker{font-weight:600;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--sage);margin-bottom:6px}\n.ipg-modal-name{font-size:clamp(22px,3.4vw,30px);line-height:1.15;color:var(--teal);font-family:Georgia, ui-serif, serif;font-weight:700;letter-spacing:-.01em;margin-bottom:10px}\n.ipg-modal-meta{font-size:13px;color:#6a5d4e;display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.ipg-modal-meta .ipg-cf-chip{\n  display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;\n  letter-spacing:.04em;padding:3px 9px;border-radius:20px;color:#fff;line-height:1.4;\n}\n/* M5: the own-committee chip. One self-contained rule, so it reads the same in a list row and in the modal. */\n.ipg-cf-own{display:inline-flex;align-items:center;font-size:10.5px;font-weight:600;letter-spacing:.04em;padding:3px 9px;border-radius:20px;background:#DDEBEA;color:#1F5D5A;line-height:1.4}\n.ipg-cf-ownline{margin:-6px 0 18px;font-size:13.5px;color:#4d4439}\n#ipg-council-app .ipg-cf-smallgifts{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:0 0 18px;padding:10px 14px;border-radius:10px;background:#F7EBD3;border-left:4px solid #D4A24C}\n#ipg-council-app .ipg-cf-smallgifts .k{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#6a5d4e}\n#ipg-council-app .ipg-cf-smallgifts .v{font-family:Georgia,ui-serif,serif;font-size:20px;font-weight:700;color:#342828}\n#ipg-council-app .ipg-cf-smallgifts .s{font-size:13px;color:#6a5d4e}\n#ipg-council-app .ipg-cf-smallgifts .n{flex-basis:100%;font-size:11.5px;color:#7d7264}\n/* AUDIT-2 M2: the loan chip and the other-receipts line. Self-contained, like the own-committee chip. */\n.ipg-cf-loan{display:inline-flex;align-items:center;font-size:10.5px;font-weight:600;letter-spacing:.04em;padding:3px 9px;border-radius:20px;background:#EBDAC6;color:#342828;line-height:1.4}\n.ipg-cf-otherline{margin:-6px 0 18px;font-size:13.5px;color:#4d4439}\n.ipg-cf-ownline + .ipg-cf-otherline{margin-top:-12px}\n.ipg-cf-otherlist{margin:-8px 0 18px;padding:2px 0 2px 14px;border-left:3px solid #EBDAC6}\n.ipg-cf-otherlist .ipg-cf-meta{display:flex;justify-content:space-between;gap:12px;margin:6px 0}\n.ipg-modal-type{font-weight:600;color:#6a5d4e}\n.ipg-modal-city{color:#9a8e7e}\n.ipg-modal-flags{margin-top:10px;display:flex;gap:6px;flex-wrap:wrap}\n.ipg-modal-flags .ipg-cf-flag{\n  display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;\n  letter-spacing:.04em;padding:3px 9px;border-radius:20px;line-height:1.4;border:1px solid;\n}\n.ipg-modal-flags .ipg-cf-flag::before{content:\"⚑\";font-size:11px}\n.ipg-modal-flags .ipg-cf-flag.sev-watch{background:#fbeed0;color:#7a5a1a;border-color:#c89a3a}\n.ipg-modal-flags .ipg-cf-flag.sev-alert{background:#f5dccf;color:#7a3a1a;border-color:#a23a2e}\n.ipg-modal-flags .ipg-cf-flag.sev-critical{background:#B0553A;color:#fff;border-color:#B0553A}\n.ipg-modal-flags .ipg-cf-flag a{color:inherit;text-decoration:underline}\n\n.ipg-modal-summary{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px}\n.ipg-modal-summary .ipg-stat{\n  flex:1;min-width:120px;background:var(--white);border:1px solid var(--line);\n  border-radius:10px;padding:13px 14px;\n}\n.ipg-modal-summary .ipg-stat .num{font-size:24px;line-height:1;color:var(--teal)}\n.ipg-modal-summary .ipg-stat .num.serif{font-family:Georgia, ui-serif, serif;font-weight:700}\n.ipg-modal-summary .ipg-stat .lab{font-weight:600;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#9a8e7e;margin-top:6px}\n\n.ipg-modal .ipg-section-h{\n  font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);\n  margin:24px 0 12px;padding-bottom:9px;border-bottom:2px solid var(--tan);\n}\n.ipg-modal .ipg-cf-row{\n  display:grid;grid-template-columns:1fr auto;gap:14px;align-items:flex-start;\n  background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:13px 16px;margin-bottom:8px;\n}\n.ipg-modal .ipg-cf-clickable{cursor:pointer;transition:transform .08s,box-shadow .08s,border-color .08s}\n.ipg-modal .ipg-cf-clickable:hover{transform:translateY(-1px);box-shadow:-3px 3px 0 var(--tan);border-color:var(--sage)}\n.ipg-modal .ipg-cf-row .name{font-size:15.5px;color:var(--ink);font-weight:600;line-height:1.3}\n.ipg-modal .ipg-cf-row .sub{font-size:12.5px;color:#9a8e7e;margin-top:3px;font-weight:400}\n.ipg-modal .ipg-cf-row .amount{font-size:17px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n.ipg-modal .ipg-cf-pac-recipient{border-left:4px solid #508F88;background:#eef4f3;padding-left:11px;border-radius:6px}\n.ipg-modal .ipg-cf-pac-recipient .name{color:#044147}\n.ipg-modal .ipg-cf-pac-recipient.ipg-cf-clickable{cursor:pointer}\n.ipg-cf-pac-tag{display:inline-block;font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;padding:1px 5px;border-radius:4px;margin-left:5px;vertical-align:middle;background:#dceae8;color:#044147}\n.ipg-cf-paclink,a.ipg-cf-paclink{color:#044147;font-weight:600;text-decoration:underline}\n.ipg-modal-foot{font-size:11.5px;color:#9a8e7e;margin-top:18px;text-align:center;font-style:italic}\n/* ===== FEEDBACK / REPORT-A-CORRECTION ===== */\n#ipg-council-app .ipg-feedback-bar{background:var(--tan);border-top:1px solid var(--line);padding:18px max(30px,calc((100% - var(--content))/2)) 28px;font-size:12.5px;line-height:1.65;color:#6a5d4e}\n#ipg-council-app .ipg-feedback-bar strong{color:#5a4f43}\n#ipg-council-app .ipg-feedback-bar a{color:var(--sage);text-decoration:underline}\n#ipg-council-app .ipg-fb-trigger{font-family:'Poppins',sans-serif;font-weight:600;color:var(--sage);background:none;border:none;padding:0;cursor:pointer;text-decoration:underline;font-size:inherit}\n#ipg-council-app .ipg-fb-trigger:hover{color:var(--teal)}\n#ipg-council-app .ipg-fb-btn{display:inline-block;margin-top:12px;font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;letter-spacing:.02em;color:var(--white);background:var(--sage);border:none;border-radius:9px;padding:10px 16px;cursor:pointer}\n#ipg-council-app .ipg-fb-btn:hover{background:var(--teal)}\n.ipg-fb-fab{position:fixed;right:20px;bottom:20px;z-index:9990;font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;color:#fff;background:var(--teal,#044147);border:none;border-radius:30px;padding:11px 16px;cursor:pointer;box-shadow:0 6px 18px -4px rgba(4,65,71,.45);display:inline-flex;align-items:center;gap:7px}\n.ipg-fb-fab:hover{background:#0a5a5e}\n.ipg-fb-fab svg{width:15px;height:15px}\n@media(max-width:600px){.ipg-fb-fab{right:14px;bottom:14px;padding:10px 13px;font-size:12px}}\n.ipg-fb .ipg-fb-field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}\n.ipg-fb label{font-weight:600;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#7d7264}\n.ipg-fb input[type=text],.ipg-fb input[type=email],.ipg-fb input[type=url],.ipg-fb select,.ipg-fb textarea{font-family:'Poppins',sans-serif;font-size:14.5px;padding:11px 12px;border:1.5px solid var(--teal,#044147);background:#fff;color:var(--ink,#342828);border-radius:9px;width:100%;appearance:none}\n.ipg-fb textarea{min-height:96px;resize:vertical;line-height:1.5}\n.ipg-fb input[type=file]{font-family:'Poppins',sans-serif;font-size:13px;color:#6a5d4e;border:none;padding:0}\n.ipg-fb input:focus,.ipg-fb select:focus,.ipg-fb textarea:focus{outline:2.5px solid var(--sage,#508F88);outline-offset:1px}\n.ipg-fb .ipg-fb-hint{font-size:11.5px;color:#9a8e7e;font-weight:400;text-transform:none;letter-spacing:0}\n.ipg-fb .ipg-fb-context{font-size:11.5px;color:#7d7264;background:var(--neu-bg,#efe7d8);border-radius:8px;padding:9px 11px;margin-bottom:16px;line-height:1.45}\n.ipg-fb-actions{display:flex;gap:12px;align-items:center;margin-top:6px;flex-wrap:wrap}\n.ipg-fb-submit{font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;color:#fff;background:var(--teal,#044147);border:none;border-radius:9px;padding:11px 20px;cursor:pointer}\n.ipg-fb-submit:hover{background:#0a5a5e}\n.ipg-fb-submit:disabled{opacity:.55;cursor:default}\n.ipg-fb-status{font-size:12.5px;color:#6a5d4e}\n.ipg-fb-status.err{color:#B0553A}\n.ipg-fb-done{text-align:center;padding:22px 6px}\n.ipg-fb-done .big{font-size:36px;line-height:1;color:var(--sage,#508F88)}\n.ipg-fb-done p{margin-top:12px;font-size:14.5px;color:var(--ink,#342828);line-height:1.5}\n\n/* ROLLUPS — donor family panel inside the donor modal. Lives outside #ipg-council-app\n   like the other .ipg-modal rules, so these are unprefixed; vars resolve from .ipg-modal. */\n.ipg-rollup{background:var(--white);border:1px solid var(--line);border-left:5px solid var(--sage);border-radius:10px;padding:14px 16px;margin:4px 0 16px}\n.ipg-rollup-kicker{font-weight:600;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);margin-bottom:6px}\n.ipg-rollup-total{font-family:Georgia, ui-serif, serif;font-weight:700;font-size:27px;line-height:1;color:var(--teal)}\n.ipg-rollup-sub{font-size:12.5px;color:#7d7264;margin-top:5px}\n.ipg-rollup-details{margin-top:12px}\n.ipg-rollup-details summary{cursor:pointer;font-size:13px;font-weight:600;color:var(--sage);list-style:none;user-select:none}\n.ipg-rollup-details summary::-webkit-details-marker{display:none}\n.ipg-rollup-details summary::before{content:\"\\25B8  \"}\n.ipg-rollup-details[open] summary::before{content:\"\\25BE  \"}\n.ipg-rollup-member{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);cursor:pointer}\n.ipg-rollup-member:last-of-type{border-bottom:none}\n.ipg-rollup-member:hover .ipg-rollup-name{color:var(--sage)}\n.ipg-rollup-name{font-size:14.5px;color:var(--ink);font-weight:600}\n.ipg-rollup-amt{font-size:14.5px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}\n.ipg-rollup-role{display:inline-block;font-size:9px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:20px;margin-left:4px;vertical-align:middle;border:1px solid}\n.ipg-rollup-role.role-parent{background:#dCEae8;color:#044147;border-color:#044147}\n.ipg-rollup-role.role-affiliated-pac{background:#efe7d8;color:#7c6f4f;border-color:#9a8e74}\n.ipg-rollup-role.role-alt-name{background:#e6eef0;color:#044147;border-color:#508F88}\n.ipg-rollup-role.role-subsidiary{background:#ece4f1;color:#6d4c91;border-color:#9a7bbf}\n.ipg-rollup-role.role-related{background:#e9e4dc;color:#8c8479;border-color:#a9a299}\n/* Donor-card rollup pill: same box recipe as .ipg-cf-chip (padding/radius/line-height/\n   weight) so it reads as a sibling of the classification tags, just solid teal. */\n#ipg-council-app .ipg-cf-rollup-pill{\n  display:inline-flex;align-items:center;font-size:10.5px;font-weight:600;\n  letter-spacing:.06em;text-transform:uppercase;padding:3px 9px;border-radius:20px;\n  line-height:1.4;color:#fff;background:var(--teal,#044147);\n  margin-left:9px;vertical-align:middle;\n}\n.ipg-rollup-note{font-size:11.5px;color:#9a8e7e;font-style:italic;margin-top:10px}\n.ipg-rollup-child .ipg-rollup-childline{font-size:13.5px;color:#4a4038;line-height:1.6}\n.ipg-rollup-link{background:none;border:none;padding:0;color:var(--sage);cursor:pointer;font:inherit;text-decoration:underline}\n\n@keyframes ipg-fade-in{from{opacity:0}to{opacity:1}}\n\n@media(max-width:640px){\n  .ipg-modal-overlay{padding:0;align-items:stretch}\n  .ipg-modal{border-radius:0;min-height:100vh;padding:24px 18px 20px;max-width:100vw}\n  .ipg-modal-summary .ipg-stat{min-width:0;flex:1 1 calc(50% - 10px)}\n  /* PS-138: the three-figure grid's phone layout (one 640px block; sb_render_fixture reads its first) */\n  #ipg-council-app .ipg-cf-colhead{display:none}\n  #ipg-council-app .ipg-cf-disclose{padding:0}\n  #ipg-council-app .ipg-cf-row.ipg-cf-row3{grid-template-columns:1fr}\n  #ipg-council-app .ipg-cf-amt3{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.25fr);gap:8px;text-align:left}\n  #ipg-council-app .ipg-cf-amt3 .v{font-size:13px}\n  #ipg-council-app .ipg-cf-amt3 .v.tot{font-size:14.5px}\n  #ipg-council-app .ipg-cf-amt3 .lab{display:block;font-size:10.5px;color:#9a8e7e;font-weight:500;white-space:normal;line-height:1.25;margin-bottom:2px}\n}\n\n/* RANKING */\n#ipg-council-app .ipg-legend{display:flex;gap:18px;flex-wrap:wrap;font-size:13px;color:#6a5d4e;margin:6px 0 18px}\n#ipg-council-app .ipg-legend span{display:inline-flex;align-items:center;gap:7px}\n#ipg-council-app .ipg-legend i{width:13px;height:13px;border-radius:3px;display:inline-block}\n#ipg-council-app .ipg-rank{\n  display:grid;grid-template-columns:38px 1fr 130px 58px;gap:14px;align-items:center;\n  background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:12px 15px;margin-bottom:9px;cursor:pointer;transition:transform .08s,box-shadow .08s;\n}\n#ipg-council-app .ipg-rank:hover{transform:translateX(3px);box-shadow:-3px 3px 0 var(--tan)}\n#ipg-council-app .ipg-rank-num{font-size:15px;color:#b3aa9d;font-weight:600}\n#ipg-council-app .ipg-rank-name{font-size:16px;color:var(--ink);font-weight:600;line-height:1.2}\n#ipg-council-app .ipg-rank-name span{display:block;font-size:12px;color:#9a8e7e;font-weight:400;margin-top:3px}\n#ipg-council-app .ipg-bar-track{height:11px;background:var(--cream);border:1px solid var(--line);border-radius:20px;overflow:hidden}\n#ipg-council-app .ipg-bar-fill{height:100%;background:var(--sage);border-radius:20px}\n#ipg-council-app .ipg-rank-pct{text-align:right;font-size:17px;color:var(--teal);font-weight:600;font-variant-numeric:tabular-nums}\n\n/* METHODOLOGY */\n#ipg-council-app .ipg-meth{padding:4px 0 12px}\n#ipg-council-app .ipg-meth-kicker{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--sage);margin-bottom:10px}\n#ipg-council-app .ipg-meth h2.ipg-meth-doctitle{font-size:clamp(25px,3.6vw,33px);line-height:1.08;color:var(--teal);margin-bottom:8px}\n#ipg-council-app .ipg-meth-updated{font-size:12.5px;color:#8a7e70;margin-bottom:26px}\n#ipg-council-app .ipg-meth p.ipg-meth-credit{margin-top:32px;padding-top:14px;border-top:1px solid var(--line);font-size:13px;color:#8a7e70}\n#ipg-council-app .ipg-meth-toc{background:var(--tan);border:1px solid var(--line);border-radius:12px;padding:15px 18px;margin-bottom:30px}\n#ipg-council-app .ipg-meth-toc .lbl{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#7d7264;margin-bottom:11px}\n#ipg-council-app .ipg-meth-toc .links{display:flex;flex-wrap:wrap;gap:8px}\n#ipg-council-app .ipg-meth-toc button{font-family:'Poppins',sans-serif;font-size:12.5px;font-weight:500;color:var(--teal);background:var(--white);border:1px solid var(--line);border-radius:999px;padding:6px 13px;cursor:pointer;transition:background .12s,color .12s,border-color .12s}\n#ipg-council-app .ipg-meth-toc button:hover{background:var(--sage);color:var(--white);border-color:var(--sage)}\n#ipg-council-app .ipg-meth h3.ipg-meth-h{font-size:clamp(19px,2.4vw,23px);line-height:1.18;color:var(--teal);margin:36px 0 12px;padding-top:24px;border-top:1px solid var(--line);scroll-margin-top:16px}\n#ipg-council-app .ipg-meth h3.ipg-meth-h.first{border-top:none;padding-top:4px;margin-top:6px}\n#ipg-council-app .ipg-meth h4.ipg-meth-sub{font-size:15.5px;color:var(--ink);margin:22px 0 8px;font-weight:600}\n#ipg-council-app .ipg-meth p{font-size:15px;line-height:1.7;color:var(--ink);margin-bottom:14px}\n#ipg-council-app .ipg-meth ul{margin:2px 0 18px;padding-left:0;list-style:none;display:flex;flex-direction:column;gap:11px}\n#ipg-council-app .ipg-meth ul li{position:relative;padding-left:22px;font-size:15px;line-height:1.62;color:var(--ink)}\n#ipg-council-app .ipg-meth ul li::before{content:'';position:absolute;left:3px;top:9px;width:7px;height:7px;border-radius:50%;background:var(--sage)}\n#ipg-council-app .ipg-meth strong{color:var(--teal);font-weight:600}\n#ipg-council-app .ipg-meth em{font-style:italic;color:#5b5048}\n#ipg-council-app .ipg-meth a{color:var(--sage);font-weight:500}\n#ipg-council-app .ipg-meth-callout{background:#e8f0ee;border-left:4px solid var(--sage);border-radius:0 12px 12px 0;padding:17px 20px;margin:0 0 22px}\n#ipg-council-app .ipg-meth-callout p{margin-bottom:10px}\n#ipg-council-app .ipg-meth-callout p:last-child{margin-bottom:0}\n#ipg-council-app .ipg-meth-fb{font-family:'Poppins',sans-serif;font-size:inherit;color:var(--sage);font-weight:600;background:none;border:none;padding:0;cursor:pointer;text-decoration:underline}\n@media(max-width:600px){#ipg-council-app .ipg-meth{padding-left:0;padding-right:0}}\n\n/* FOOTER */\n#ipg-council-app .ipg-foot{\n  margin-top:26px;padding:22px max(30px,calc((100% - var(--content))/2)) 30px;border-top:1px solid var(--line);\n  font-size:12.5px;line-height:1.65;color:#8a7e70;background:var(--tan);\n}\n#ipg-council-app .ipg-foot strong{color:#6a5d4e}\n#ipg-council-app .ipg-empty{padding:50px 20px;text-align:center;color:#9a8e7e;font-size:17px}\n\n@media(max-width:600px){\n  #ipg-council-app .ipg-head,#ipg-council-app .ipg-body{padding-left:18px;padding-right:18px}\n  #ipg-council-app .ipg-foot{padding-left:18px;padding-right:18px}\n  #ipg-council-app .ipg-vote-head{flex-direction:column}\n  #ipg-council-app .ipg-rank{grid-template-columns:30px 1fr 56px}\n  #ipg-council-app .ipg-rank .ipg-bar-track{display:none}\n}\n/* ===== COMPLETE VOTING RECORD (Tier 2 rollcall) ===== */\n#ipg-council-app .rec-tags{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0 14px}\n#ipg-council-app .rec-tag{font-size:12px;font-weight:500;padding:5px 11px;border-radius:999px;border:1px solid var(--line);background:var(--white);color:#6a5d4e;cursor:pointer;font-family:'Poppins',sans-serif}\n#ipg-council-app .rec-tag.on{background:var(--teal);color:var(--cream);border-color:var(--teal)}\n#ipg-council-app .rec-summary{display:flex;gap:8px 16px;flex-wrap:wrap;align-items:baseline;margin:10px 0 14px;font-size:13px;color:#6f635a}\n#ipg-council-app .rec-summary .pill{display:inline-flex;align-items:center;gap:6px;font-weight:600;color:var(--ink)}\n#ipg-council-app .rec-list{display:flex;flex-direction:column}\n#ipg-council-app .rec-vote{border-top:1px solid var(--line);padding:14px 4px;display:grid;grid-template-columns:1fr auto;gap:6px 14px;align-items:center;cursor:pointer;transition:background .12s}\n#ipg-council-app .rec-vote:last-child{border-bottom:1px solid var(--line)}\n#ipg-council-app .rec-vote:hover{background:rgba(80,143,136,.06)}\n#ipg-council-app .rec-meta{font-size:12px;color:#8a7d6e;display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-bottom:3px}\n#ipg-council-app .rec-star{color:var(--opp);font-weight:600}\n#ipg-council-app .rec-vtag{font-size:11px;font-weight:500;padding:2px 8px;border-radius:999px;background:var(--tan);color:#6a5d4e}\n#ipg-council-app .rec-vtype{font-size:10.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;padding:2px 8px;border-radius:999px;border:1px solid var(--sage);color:var(--sage);background:transparent}\n#ipg-council-app .rec-vtitle{font-size:15px;font-weight:500;line-height:1.3;color:var(--ink)}\n#ipg-council-app .rec-right{display:flex;align-items:center;gap:14px;justify-self:end}\n#ipg-council-app .rec-tally{font-size:12px;color:#6f635a;font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}\n#ipg-council-app .rec-tally .res{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.05em;color:#a89a8a}\n#ipg-council-app .rec-pos{font-size:12px;font-weight:700;padding:5px 12px;border-radius:8px;white-space:nowrap;min-width:80px;text-align:center}\n#ipg-council-app .rec-pos.yes{background:var(--aff);color:#fff}\n#ipg-council-app .rec-pos.no{background:var(--opp);color:#fff}\n#ipg-council-app .rec-pos.present{background:var(--neu);color:#fff}\n#ipg-council-app .rec-pos.absent{background:var(--nd-bg);color:#8c8479}\n#ipg-council-app .rec-detail{grid-column:1/-1;margin-top:10px;padding:14px;background:var(--white);border:1px solid var(--line);border-radius:10px}\n#ipg-council-app .rec-detail .full{font-size:13px;color:#6f635a;margin:0 0 12px;line-height:1.5}\n#ipg-council-app .rec-detail .full a{color:var(--sage)}\n#ipg-council-app .rec-roll{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}\n#ipg-council-app .rec-roll h5{font-size:12.5px;margin:0 0 7px;display:flex;align-items:center;gap:7px;color:var(--ink)}\n#ipg-council-app .rec-roll ul{list-style:none;margin:0;padding:0;font-size:12.5px;color:#5a5048;line-height:1.7}\n#ipg-council-app .rec-roll li.me{font-weight:700;color:var(--teal)}\n#ipg-council-app .rec-dot{width:10px;height:10px;border-radius:50%;display:inline-block}\n#ipg-council-app .rec-dot.yes{background:var(--aff)}\n#ipg-council-app .rec-dot.no{background:var(--opp)}\n#ipg-council-app .rec-dot.present{background:var(--neu)}\n#ipg-council-app .rec-dot.absent{background:var(--nd)}\n#ipg-council-app .rec-expand{margin:6px 0 4px;font-size:13.5px;font-weight:600;color:var(--sage);background:none;border:none;cursor:pointer;text-decoration:underline;font-family:'Poppins',sans-serif;padding:0}\n@media(max-width:600px){#ipg-council-app .rec-vote{grid-template-columns:1fr}#ipg-council-app .rec-right{justify-self:start}}\n";var a=document.getElementById("ipg-council-app");a.parentNode.insertBefore(s,a);})();
;
(function(){
  const app=document.getElementById('ipg-council-app');
  // D and tagList get populated after data loads. state.data is the authoritative
  // store; D is kept as a name-compatible alias so existing code paths still read.
  let D = null;
  let tagList = [];
  let _rcIndex = null; const FLAGS_ON = false;   // donor flags not rendered (launch ruling); Sheet flags column unaffected
  let state={view:'member',ward:null,tagFilter:'All',rankTag:'All',
             data:null,dataStatus:'idle',dataError:null,
             cf:null,cfStatus:'idle',cfShowAll:false,cfShowOther:false,cfCycle:'current',
             cfAlderInd:'All',
             cfInclUnclassified:false,cfInclIndividual:false,
             cfLookupSub:'donors',cfSearch:'',cfTypeFilter:'All',cfIndustryFilter:'All',cfFlagFilter:'All',cfShowAllLookup:false,cfPre2011View:false,
             cfIndustryDetail:null,
             cfModalDonorId:null,cfModalAggregate:true,cfModalCommitteeId:null,contribStatus:'idle',
             relView:'donor',relDonorId:null,relVoteCode:'BCH',relDetailId:null,_relIndex:null,
             recTag:'All',recType:'All',recSearch:'',recOpen:null,memberRecOpen:false};

  function applyData(j){
    j.contributions=j.contributions||[];
    state.data=j; state.cf=j;             // legacy alias — campaign-finance fields live in the same object
    D=j;                                   // legacy alias — D.alders, D.votemeta still work
    _rcIndex=null;
    tagList=[...new Set((j.votemeta||[]).flatMap(v=>voteTags(v)))].sort();
    if(!state.ward && j.alders && j.alders.length){
      state.ward = j.alders.slice().sort((a,b)=>a.ward-b.ward)[0].ward;
    }
  }
  // F-1b: when the full file lands under a page someone is already using, re-render without losing
  // what they typed or where they were: the address box (its text, its status line and its cursor)
  // and the Voting Record search keep their state, and focus returns to the control that had it when
  // that control has an id (the selects and text boxes; a tab or a link loses it).
  function renderKeepingInputs(){
    const keep=['ipg-addr','ipg-rec-search'].map(id=>{const el=document.getElementById(id);
      return el?{id,value:el.value,focus:document.activeElement===el,s:el.selectionStart,e:el.selectionEnd}:null;}).filter(Boolean);
    const ae=document.activeElement, focusId=(ae&&ae.id&&app.contains(ae))?ae.id:null;
    const st=document.getElementById('ipg-addr-status'), stText=st?st.textContent:'';
    renderBody();
    keep.forEach(k=>{const el=document.getElementById(k.id); if(!el) return; el.value=k.value;
      if(k.focus){ el.focus(); try{ el.setSelectionRange(k.s,k.e); }catch(_){} }});
    if(focusId && !keep.some(k=>k.focus)){ const el=document.getElementById(focusId); if(el) el.focus(); }
    const st2=document.getElementById('ipg-addr-status'); if(st2&&stText) st2.textContent=stText;
  }
  async function loadData(){
    const cfg=IPG_CONFIG||{};
    if(!cfg.dataUrl && !cfg.indexUrl){state.dataStatus='unconfigured'; state.cfStatus='unconfigured'; return}
    state.dataStatus='loading'; state.cfStatus='loading';
    if(cfg.votesUrl && cfg.dataUrl && !cfg.indexUrl){
      // F-1b (164a): votes first, money after. Both downloads start together; the small votes file
      // paints first, and the full file replaces it whole when it lands. If the votes file fails,
      // or the full file lands first, the page waits for the full file, exactly as without votesUrl.
      let full=null;
      const fullP=fetch(cfg.dataUrl,{cache:'no-cache'})
        .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
        .then(j=>{ full=j; return j; });
      fullP.catch(()=>{});   // handled below; this keeps an early failure from reading as unhandled
      const votesP=fetch(cfg.votesUrl,{cache:'no-cache'})
        .then(r=>{ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); });
      try{
        // A votes file that stalls never holds back a full file that has landed. If the full file
        // fails, the page waits up to 3 s more for the votes file, so the votes can show without the
        // money; after that it shows the load error, as the monolith does.
        const v=await Promise.race([votesP, fullP.then(()=>null,
          ()=>Promise.race([votesP, new Promise(r=>setTimeout(()=>r(null),3000))]))]);
        if(v && !full){ applyData(v); state.dataStatus='loaded'; state.cfStatus='loading'; state.contribStatus='loading'; }
      }catch(e){ console.warn('IPG: votes file failed, waiting for the full file:',e); }
      if(state.dataStatus==='loaded'){
        fullP.then(j=>{
            applyData(j);   // the full file replaces the votes file whole
            state._cfDonorIndex=null; state._cfClusterIndex=null; state._cfIESpenders=null; state._cfOwn=null; state._cfLoans=null; state._relIndex=null;
            state.cfStatus='loaded'; state.contribStatus='loaded'; renderKeepingInputs();
          }, e=>{   // a load failure only: an error thrown while rendering is not reported as one
            state.cfStatus='error'; state.contribStatus='error';
            state.cfError=e.message||String(e); console.warn('IPG: campaign finance data failed to load:',e); renderKeepingInputs();
          });
        return;
      }
      try{
        applyData(await fullP);
        state.dataStatus='loaded'; state.cfStatus='loaded'; state.contribStatus='loaded';
      }catch(e){
        state.dataStatus='error'; state.cfStatus='error';
        state.dataError=e.message||String(e); state.cfError=state.dataError;
        console.warn('IPG: data failed to load:',e);
      }
      return;
    }
    try{
      if(cfg.indexUrl){
        // Sharded: load the small index first (fast first paint), then stream contributions.
        const r=await fetch(cfg.indexUrl,{cache:'no-cache'});
        if(!r.ok) throw new Error('HTTP '+r.status);
        applyData(await r.json());
        state.dataStatus='loaded'; state.cfStatus='loaded';
        if(cfg.contributionsUrl){
          state.contribStatus='loading';
          fetch(cfg.contributionsUrl,{cache:'no-cache'})
            .then(rr=>{ if(!rr.ok) throw new Error('HTTP '+rr.status); return rr.json(); })
            .then(cj=>{
              state.cf.contributions = Array.isArray(cj)?cj:((cj&&cj.contributions)||[]);
              state._cfDonorIndex=null; state._cfClusterIndex=null; state._cfIESpenders=null; state._cfOwn=null; state._cfLoans=null;   // rebuild memoized indexes with real data
              state.contribStatus='loaded'; renderBody();
            })
            .catch(e=>{ state.contribStatus='error'; console.warn('IPG: contributions shard failed:',e); renderBody(); });
        } else { state.contribStatus='loaded'; }
      } else {
        // Monolith (backward compatible): one fetch, contributions included.
        const r=await fetch(cfg.dataUrl,{cache:'no-cache'});
        if(!r.ok) throw new Error('HTTP '+r.status);
        applyData(await r.json());
        state.dataStatus='loaded'; state.cfStatus='loaded'; state.contribStatus='loaded';
      }
    }catch(e){
      state.dataStatus='error'; state.cfStatus='error';
      state.dataError=e.message||String(e); state.cfError=state.dataError;
      console.warn('IPG: data failed to load:',e);
    }
  }
  // Find this ward's committee in CF data (committee_id is the linking key).
  function cfCommitteeForWard(w){
    if(!state.cf||!state.cf.committees) return null;
    return Object.values(state.cf.committees).find(c=>c.ward===w)||null;
  }
  function cfContributionsForCommittee(cid){
    if(!state.cf) return [];
    return state.cf.contributions.filter(c=>c.committee_id===cid);
  }
  // M5 (ratified 2026-10-02): transfers from a candidate's other committee. build_rollups stamps
  // is_own_committee on the rows of the closed list's pairs and on no other row; this page only
  // reads the stamp. OWN_FROM marks the money on the candidate's own page, OWN_GIVER names the
  // giver in a list of donors across recipients, OWN_ROW marks the pair's row in a donor profile.
  const OWN_FROM='<span class="ipg-cf-own">From the candidate\u2019s other committee</span>';
  const OWN_GIVER='<span class="ipg-cf-own">Candidate\u2019s other committee</span>';
  const OWN_ROW='<span class="ipg-cf-own">candidate\u2019s other committee</span>';
  function cfOwnCommittee(){
    if(state._cfOwn) return state._cfOwn;
    const pairs=new Set(), givers=new Set();
    ((state.cf&&state.cf.contributions)||[]).forEach(c=>{
      if(c.is_own_committee){ pairs.add(c.committee_id+'|'+c.donor_id); givers.add(c.donor_id); }
    });
    state._cfOwn={pairs,givers};
    return state._cfOwn;
  }
  // AUDIT-2 M2 (OR-V2): a loan stays counted and its row is marked. A row whose money is all loans
  // reads "Loan"; a row that is partly loans states the amount. The sums are over the rows every
  // total counts (cfCountable), so the chip and the figure beside it read the same rows.
  function cfLoanChip(loan,total){
    if(!(loan>0)) return '';
    return '<span class="ipg-cf-loan">'+(loan>=total-0.005?'Loan':'Includes '+fmtMoney(loan)+' in loans')+'</span>';
  }
  function cfLoans(){
    if(state._cfLoans) return state._cfLoans;
    const byDonor=new Map(), byParent=new Map(), byPair=new Map();
    const donors=(state.cf&&state.cf.donors)||{};
    ((state.cf&&state.cf.contributions)||[]).forEach(c=>{
      if(!c.is_loan||!cfCountable(c)) return;
      const d=donors[c.donor_id]; const pid=(d&&d.parent_id)||c.donor_id;
      byDonor.set(c.donor_id,(byDonor.get(c.donor_id)||0)+c.amount);
      byParent.set(pid,(byParent.get(pid)||0)+c.amount);
      const k=c.committee_id+'|'+c.donor_id; byPair.set(k,(byPair.get(k)||0)+c.amount);
    });
    state._cfLoans={byDonor,byParent,byPair};
    return state._cfLoans;
  }
  // Aggregate by donor for a given list of contributions.
  function aggregateByDonor(contribs){
    const m=new Map();
    contribs.forEach(c=>{
      const cur=m.get(c.donor_id)||{donor_id:c.donor_id,total:0,count:0,latest:null,earliest:null,own:false,loan:0};
      cur.total+=c.amount; cur.count++;
      if(c.is_own_committee) cur.own=true;
      if(c.is_loan) cur.loan+=c.amount;   // M2
      if(!cur.latest||c.date>cur.latest) cur.latest=c.date;
      if(!cur.earliest||c.date<cur.earliest) cur.earliest=c.date;
      m.set(c.donor_id,cur);
    });
    return Array.from(m.values()).sort((a,b)=>b.total-a.total);
  }

  const BURST='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    +'<g fill="currentColor">'
    +'<rect x="47" y="12" width="6" height="76" transform="rotate(0 50 50)"/>'
    +'<rect x="47" y="12" width="6" height="76" transform="rotate(45 50 50)"/>'
    +'<rect x="47" y="12" width="6" height="76" transform="rotate(90 50 50)"/>'
    +'<rect x="47" y="12" width="6" height="76" transform="rotate(135 50 50)"/>'
    +'<circle cx="50" cy="14" r="8"/><circle cx="86" cy="50" r="6"/>'
    +'<circle cx="50" cy="86" r="5"/><circle cx="14" cy="50" r="7"/>'
    +'<circle cx="75" cy="25" r="5"/><circle cx="75" cy="75" r="4"/>'
    +'<circle cx="25" cy="75" r="6"/><circle cx="25" cy="25" r="5"/>'
    +'<circle cx="50" cy="50" r="9"/></g></svg>';

  async function lookupWardByAddress(addr){
    const gURL='https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address='
      +encodeURIComponent(addr+', Chicago, IL')+'&benchmark=Public_AR_Current&format=json';
    const gj=await (await fetch(gURL)).json();
    const m=gj.result&&gj.result.addressMatches&&gj.result.addressMatches[0];
    if(!m) throw new Error('Address not found — try adding a ZIP code.');
    const lng=m.coordinates.x,lat=m.coordinates.y;
    const wURL='https://gisapps.chicago.gov/arcgis/rest/services/ExternalApps/Boundaries/MapServer/13/query'
      +'?geometry='+lng+','+lat+'&geometryType=esriGeometryPoint&inSR=4326'
      +'&spatialRel=esriSpatialRelIntersects&outFields=*&returnGeometry=false&f=json';
    const wj=await (await fetch(wURL)).json();
    const f=wj.features&&wj.features[0];
    if(!f) throw new Error('Found the address but could not match a ward.');
    const at=f.attributes;
    const wardNum=at.WARD||at.ward||at.Ward||at.WARD_ID||Object.values(at).find(v=>!isNaN(parseInt(v)));
    return parseInt(wardNum);
  }

  const POS_LBL={yes:'Yes',no:'No',present:'Present',absent:'Absent'};
  function posKey(p){return (p==='yes'||p==='no'||p==='present')?p:'absent';}
  function pill(v){const k=posKey(v);return '<span class="ipg-pill pill-'+k+'">'+POS_LBL[k]+'</span>';}
  // tags: tolerate a single string, a comma-separated string, or an array
  function voteTags(v){if(!v)return[];const t=(v.tags!=null?v.tags:v.tag);if(Array.isArray(t))return t.map(s=>String(s).trim()).filter(Boolean);return String(t||'').split(',').map(s=>s.trim()).filter(Boolean);}
  // join a key vote (votemeta) to its factual roll-call positions
  function rollcallById(id){if(!id)return null;if(!_rcIndex){_rcIndex={};((((D||{}).rollcall)||{}).votes||[]).forEach(v=>{_rcIndex[v.id]=v;});}return _rcIndex[id]||null;}
  function keyVotePos(vm,ward){const rc=rollcallById(vm&&vm.vote_id);if(!rc||!rc.positions)return null;return rc.positions[String(ward)]||null;}
  // Ruling 127-1 (2026-10-22): seats that changed hands mid-term. A ward's record is the ward's, so a
  // vote dated before the appointment was cast by the former alder: it is marked with an asterisk
  // wherever a ward's position is shown, and every count still includes it. On the appointment date
  // itself the seat's votes are the appointee's: Ward 35 is vacant on its 2025-04-07 confirmation roll call and
  // votes after it; Ward 27 votes on every roll call of 2025-09-25, the day Burnett III was confirmed unanimously.
  const SEAT_CHANGES={
    35:{since:'2025-04-07',sinceLabel:'April 7, 2025',former:'Carlos Ramirez-Rosa',current:'Anthony Quezada'},
    27:{since:'2025-09-25',sinceLabel:'September 25, 2025',former:'Walter Burnett Jr.',current:'Walter Burnett III'}
  };
  function predCast(ward,date){const c=SEAT_CHANGES[+ward];return !!(c&&date&&date<c.since);}
  function keyVoteDate(vm){const rc=rollcallById(vm&&vm.vote_id);return rc?rc.date:null;}
  function predMark(ward){const c=SEAT_CHANGES[+ward];return c?'<span class="ipg-pred" aria-hidden="true">*</span><span class="ipg-sr"> (cast by former Ald. '+c.former+')</span>':'';}
  function predNote(ward){const c=SEAT_CHANGES[+ward];return c?'* Vote cast by former Ald. '+c.former+', before '+c.current+' took the seat on '+c.sinceLabel+'.':'';}
  // factual Yes/No/Present/Absent counts across the key votes (optionally one issue tag)
  function memberVoteCounts(a,tag){const c={yes:0,no:0,present:0,absent:0};(D.votemeta||[]).forEach(vm=>{if(tag&&tag!=='All'&&!voteTags(vm).includes(tag))return;c[posKey(keyVotePos(vm,a.ward))]++;});return c;}
  const alderByWard=w=>D.alders.find(a=>a.ward===w);
  // CLERK-1 (rulings 70a, CR-9a, CR-13a, CR-14a): Clerk-record votes and public letters.
  function isClerk(id){const rc=rollcallById(id);return !!(rc&&rc.source==='clerk');}
  function srcLinkHtml(vm,label){if(!vm.source_url)return '';return ' \u00b7 <a href="'+vm.source_url+'" target="_blank" rel="noopener" style="color:var(--sage);font-size:11.5px">'+(isClerk(vm.vote_id)?'From the City Clerk\u2019s record':label)+' \u2197</a>';}
  function featuredLetters(){return ((((D||{}).public_positions)||{}).letters||[]).filter(l=>l.featured);}
  function letterStatus(l,ward){return (l.signers||[]).includes(+ward)?'signed':(l.open_to_whole_council?'unsigned':'na');}
  const LETTER_LBL={signed:'Signed',unsigned:'Did not sign',na:'NA'};
  function letterPill(l,ward){const s=letterStatus(l,ward);return '<span class="ipg-pill pill-letter-'+s+'">'+LETTER_LBL[s]+'</span>';}
  function letterYear(l){return String(l.date||'').slice(0,4);}

  function render(){
    // 120b, 121b (2026-10-22): the VoteTrack mark above the title, drawn for the teal header.
    let h='<div class="ipg-head">'
      +'<p class="ipg-track"><svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><rect x="4.5" y="8" width="20" height="20" rx="4" fill="none" stroke="#EBDAC6" stroke-width="3.2"/><path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#044147" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#F6EFE9" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Vote</b>Track</span></p>'
      +'<h1 class="ipg-title serif">How is your Chicago City Council member voting?</h1>'
      +'<p class="ipg-sub">Find your alder by ward or address, see how they voted on key ordinances and why each vote mattered, '
      +'and compare how the whole Council voted, by issue area.</p></div>';
    // Until data is loaded we can't render the tabs or body usefully
    if(state.dataStatus!=='loaded'){
      h+='<div class="ipg-body" id="ipg-body">';
      if(state.dataStatus==='loading' || state.dataStatus==='idle'){
        h+='<div class="ipg-cf-empty" style="text-align:center;padding:60px 20px"><strong style="display:block;color:var(--sage);font-size:11px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px">Loading</strong>Fetching the latest Council data…</div>';
      } else if(state.dataStatus==='unconfigured'){
        h+='<div class="ipg-placeholder"><strong>Configure data source</strong>'
          +'This embed is not yet pointed at a data file. Edit <code>IPG_CONFIG.dataUrl</code> at the top of the embed and paste the GitHub Pages URL of your <code>council-data.json</code> file. '
          +'See the data pipeline README for setup instructions.</div>';
      } else if(state.dataStatus==='error'){
        h+='<div class="ipg-cf-empty">Could not load Council data ('+(state.dataError||'unknown error')+'). '
          +'<a href="'+IPG_CONFIG.dataUrl+'" target="_blank" rel="noopener">Try opening the data file directly ↗</a></div>';
      }
      h+='</div>';
      app.innerHTML=h;
      mountFeedback();
      return;
    }
    h+='<div class="ipg-tabs">'+tab('member','Your Alder')+tab('ranking','Compare by Issue')+tab('lookup','Political Spend')+tab('relationship','Follow the money')+tab('record','Voting Record')+tab('methodology','Methodology')+'</div>';
    h+='<div class="ipg-body" id="ipg-body"></div>';
    h+='<div class="ipg-foot"><strong>About this data.</strong> This tool shows every divided (non-unanimous) roll-call vote of the 2023\u20132027 Council term; \u201ckey positions\u201d are the votes and public letters that drew significant public attention. '
      +'Positions are the factual roll-call record \u2014 Yes, No, Present, or Absent \u2014 as recorded by the City Clerk, via DataMade\u2019s Councilmatic or, where Councilmatic is missing a vote or records it differently, the Clerk\u2019s published roll-call report. Present folds \u201cnot voting\u201d and \u201cabstain\u201d; Absent folds \u201cexcused.\u201d '
      +'Tenure, party, and neighborhood details come from public records (Chicago City Council roster). Campaign-contributor data is from Illinois SBE filings. '
      +'Address lookup is best-effort, using U.S. Census geocoding and City of Chicago ward boundaries — verify your ward at chicago.gov if results look off.</div>';
    h+=feedbackBarHtml();
    app.innerHTML=h;
    app.querySelectorAll('.ipg-tab').forEach(t=>t.onclick=()=>{state.view=t.dataset.v;render()});
    mountFeedback();
    renderBody();
  }
  const tab=(v,l)=>'<button class="ipg-tab'+(state.view===v?' active':'')+'" data-v="'+v+'">'+l+'</button>';

  function renderBody(){
    document.getElementById('ipg-body').innerHTML =
      state.view==='member'  ? memberView()  :
      state.view==='ranking' ? rankingView() :
      state.view==='lookup'  ? donorLookupView() :
      state.view==='relationship' ? relationshipView() :
      state.view==='record' ? recordView() :
      state.view==='methodology' ? methodologyView() :
      memberView();
    if(state.cfModalDonorId) renderModal();
    if(state.cfModalCommitteeId) renderIECommitteeModal();
    if(state.relDetailId) relDetailModal();
    wireBody();
  }

  function memberView(){
    let h='<div class="ipg-controls">';
    h+='<div class="ipg-field"><label>Select your alder or ward</label><select id="ipg-ward-sel">';
    D.alders.slice().sort((a,b)=>a.ward-b.ward).forEach(a=>{
      h+='<option value="'+a.ward+'"'+(a.ward===state.ward?' selected':'')+'>Ward '+a.ward+' — '+a.name+'</option>';});
    h+='</select></div>';
    h+='<div class="ipg-field"><label>…or find by address</label>'
      +'<input type="text" id="ipg-addr" placeholder="e.g. 1763 N Milwaukee Ave 60647"/>'
      +'<div class="ipg-addr-status" id="ipg-addr-status"></div></div>';
    h+='<div class="ipg-field"><label>Filter votes by tag</label><select id="ipg-tag-sel">';
    h+='<option value="All"'+(state.tagFilter==='All'?' selected':'')+'>All issues</option>';
    tagList.forEach(t=>h+='<option value="'+t+'"'+(state.tagFilter===t?' selected':'')+'>'+t+'</option>');
    h+='</select></div></div>';

    const a=alderByWard(state.ward); if(!a)return h+'<div class="ipg-empty">Select a ward.</div>';
    // Photo (optional). If photoUrl is set in the Sheet, show a circular avatar.
    // Errors loading (broken URL etc) hide the photo cleanly via onerror.
    const photoHtml = a.photoUrl
      ? '<img class="ipg-member-photo" src="'+a.photoUrl+'" alt="'+a.name.replace(/"/g,'&quot;')+'" onerror="this.style.display=\'none\'"/>'
      : '';
    h+='<div class="ipg-member-top">'+photoHtml
      +'<span class="ipg-ward-badge">Ward '+a.ward+'</span>'
      +'<span class="ipg-member-name serif">'+a.name+'</span></div>';
    h+='<div class="ipg-bio">'+a.bio+(a.tenureNote?'<div class="ipg-tenure-note">'+a.tenureNote+'</div>':'')+'</div>';

    h+='<div class="ipg-bio-grid">';
    h+=bioCell('Tenure', a.tenureNote? null : 'Since '+a.firstElected+' · '+(2026-a.firstElected)+' yrs');
    h+=bioCell('Party', a.party);
    h+=bioCell('Neighborhoods', a.neighborhoods);
    h+=bioCell('Committees', a.committees);
    h+='</div>';

    h+='<div class="ipg-section-h">Key Positions'+(state.tagFilter!=='All'?' · '+state.tagFilter:'')+'</div>';
    const rows=D.votemeta.filter(vm=>state.tagFilter==='All'||voteTags(vm).includes(state.tagFilter));
    if(!rows.length)h+='<div class="ipg-empty">No votes in this category.</div>';
    rows.forEach(vm=>{
      const srcLink = srcLinkHtml(vm,'Roll-call source');
      const tagChips = voteTags(vm).map(t=>'<span class="ipg-vote-tag">'+t+'</span>').join('');
      h+='<div class="ipg-vote"><div class="ipg-vote-head">'
        +'<div><div class="ipg-vote-name">'+vm.full+'</div>'
        +'<div class="ipg-vote-meta">'+tagChips
        +'<span class="ipg-vote-year">'+vm.year+'</span>'+srcLink+'</div></div>'
        +(predCast(a.ward,keyVoteDate(vm))?'<span>'+pill(keyVotePos(vm,a.ward))+predMark(a.ward)+'</span>':pill(keyVotePos(vm,a.ward)))+'</div>'
        +'<div class="ipg-vote-desc">'+(vm.desc||vm.description||'')+'</div></div>';
    });

    if(state.tagFilter==='All') featuredLetters().forEach(l=>{
      h+='<div class="ipg-vote ipg-letter"><div class="ipg-vote-head">'
        +'<div><div class="ipg-vote-name">'+relEsc(l.title)+'</div>'
        +'<div class="ipg-vote-meta"><span class="ipg-vote-tag">Public letter</span><span class="ipg-vote-year">'+letterYear(l)+'</span>'
        +(l.circulated_by?' · '+relEsc(l.circulated_by):'')
        +(l.source_url?' · <a href="'+relEscAttr(l.source_url)+'" target="_blank" rel="noopener" style="color:var(--sage);font-size:11.5px">Read the letter ↗</a>':'')+'</div></div>'
        +letterPill(l,a.ward)+'</div>'
        +'<div class="ipg-vote-desc">'+relEsc(l.description||'')+'</div></div>';
    });
    {const np=rows.filter(vm=>predCast(a.ward,keyVoteDate(vm))).length;
     if(np)h+='<p class="ipg-pred-note">'+predNote(a.ward)+' '+np+' of the '+rows.length+' key votes shown were cast before '+SEAT_CHANGES[a.ward].sinceLabel+'.</p>';}
    if(D.rollcall && D.rollcall.votes && D.rollcall.votes.length){
      h+='<div class="ipg-section-h">Complete Voting Record</div>';
      h+='<button class="rec-expand" id="ipg-rec-expand">'+(state.memberRecOpen?'Hide full record \u2191':'Show all '+D.rollcall.votes.length+' divided votes for this alder \u2193')+'</button>';
      if(state.memberRecOpen){ h+=recSummary(true)+'<div class="rec-list">'+recVoteRows(state.ward,true)+'</div>'; }
    }
    h+='<div class="ipg-section-h">Campaign Contributors</div>';
    h+=renderContributors(a);
    return h;
  }

  function fmtMoney(n){return '$'+Math.round(n).toLocaleString()}
  // PS-93 (EXCL-UNIFORM): out-of-subject rows (pre-2011/undated cycles) never enter an
  // unchosen figure -- build_rollups' EXCLUDED_CYCLES, applied at every raw-row consumer.
  // The deliberate before-May-2011 surfaces read the separate accumulators, never this.
  function cfInSubject(c){return c.cycle!=='pre-2011'&&c.cycle!=='undated';}
  // PS-95 (HALT-DUES): dues transfers are excluded from every published total and kept in
  // the substrate, typed distinctly (rule c of the FW-1 firewall set; text of record now
  // in RULINGS.md). PS-94: the FULL exclusion set binds every row-aggregating consumer,
  // through ONE shared predicate -- a repeated condition is how the last gap happened.
  function cfDuesRow(c){return c.contribution_type==='IE Committee Dues Transfer';}
  // AUDIT-2 M2: a committee's "other receipts" (the filing's own category for money that is not a
  // contribution, a transfer in or a loan) leave every published total, with the dues, through the same
  // shared predicate. A row on the own-committee list keeps its M5 treatment whatever its filed type.
  function cfOtherReceipt(c){return c.contribution_type==='Other Receipt'&&!c.is_own_committee;}
  function cfCountable(c){return !cfDuesRow(c)&&!cfOtherReceipt(c)&&cfInSubject(c);}
  function cycleKey(c){var s=String(c),pre=/^pre-?(\d{4})/i.exec(s);if(pre)return (+pre[1])-0.5;var y=/(\d{4})/.exec(s);return y?+y[1]:1e9;}
  function sortCycles(arr){return arr.slice().sort(function(a,b){return cycleKey(a)-cycleKey(b);});}
  function fmtMoneyExact(n){return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
  // ELEC-FIGURE-1 R3 — the dues-exclusion disclosure renders FROM the artifact, never from
  // copy. Open ledger 25: the figure lived as a literal here with no checker binding it to
  // the data, so it could go stale silently on a live page. build_rollups now emits
  // dues_excluded {amount, count} and the artifact validator pins both to an independent
  // recount, to the cent.
  //   * every magnitude renders, $0.00 across 0 included — PS-101 attaches the disclosure
  //     obligation at zero, and a missing sentence would read as "no exclusion applies";
  //   * absent or non-numeric field renders NOTHING — no partial sentence, no fallback
  //     literal. A half-rendered disclosure is worse than none, and a fallback literal
  //     would reintroduce exactly the defect this repair removes.
  // M2: the magnitude of the other-receipts exclusion, from the artifact, on the dues model: it
  // renders whole or not at all.
  function otherReceiptsDisclosure(){
    const d=state.cf&&state.cf.other_receipts_excluded;
    if(!d||typeof d.amount!=='number'||typeof d.count!=='number') return '';
    return ' In this dataset they account for '+fmtMoneyExact(d.amount)+' across '+d.count.toLocaleString('en-US')+' receipts.';
  }
  function duesDisclosure(){
    var d=state.cf&&state.cf.dues_excluded;
    if(!d||typeof d.amount!=='number'||typeof d.count!=='number') return '';
    return '<p>Transfers of member dues between political committees are excluded from all totals. '
      +'In this dataset they account for '+fmtMoneyExact(d.amount)+' across '+d.count+' transactions.</p>';
  }
  function fmtDate(s){if(!s)return '';const d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-US',{month:'short',year:'numeric'})}
  function fmtDateLong(s){if(!s)return '';const d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}

  function renderContributors(alder){
    // State variants for the Campaign Contributors section.
    if(state.cfStatus==='loading')
      return '<div class="ipg-cf-empty">Loading campaign finance data…</div>';
    if(state.cfStatus==='unconfigured')
      return '<div class="ipg-placeholder"><strong>Coming soon</strong>'
        +'Campaign-contributor data will appear here once the IPG team publishes '
        +'<code>campaign-finance.json</code> and sets <code>IPG_CONFIG.campaignFinanceUrl</code>. '
        +'Data is pulled quarterly from the Illinois State Board of Elections.</div>';
    if(state.cfStatus==='error')
      return '<div class="ipg-cf-empty">Could not load campaign finance data ('+state.cfError+'). '
        +'<a href="'+IPG_CONFIG.dataUrl+'" target="_blank" rel="noopener">Try opening the data file directly ↗</a></div>';   // F-1b: was the retired campaignFinanceUrl
    if(state.contribStatus==='loading' && (!state.cf.contributions || !state.cf.contributions.length))
      return '<div class="ipg-cf-empty">Loading contribution details…</div>';

    const cm=cfCommitteeForWard(alder.ward);
    if(!cm||cm.data_quality==='EMPTY')
      return '<div class="ipg-cf-empty"><strong style="display:block;margin-bottom:6px;color:#6a5d4e">No data yet</strong>'
        +'Campaign-finance data for Ward '+alder.ward+' has not been ingested yet. '
        +'The IPG team is researching this committee.</div>';

    // AUDIT-2 M2 (OR-V1): other receipts are set aside before anything is counted; they are stated on their own line below.
    const everyRow=cfContributionsForCommittee(cm.id);
    const allContribs=everyRow.filter(c=>!cfOtherReceipt(c));
    const otherRows=everyRow.filter(cfOtherReceipt);
    if(!everyRow.length)
      return '<div class="ipg-cf-empty">Committee found but no contributions in the current dataset.</div>';

    // Cycle filtering. state.cfCycle: 'current' (default), specific cycle key, 'all',
    // or 'pre-2011' (the deliberate out-of-subject view).
    // PS-93 (EXCL-UNIFORM): out-of-subject rows (pre-2011/undated) leave the unchosen
    // views ('all' and the enumerated cycle options) and are offered ONLY as the
    // deliberate, named option below (E2a: curated, present when nonempty), never
    // aggregated with in-subject money in any shared total.
    const currentCycle=state.cf.current_cycle;
    const cycleDefs=state.cf.cycles||{};
    // D16(iii) / PS-93 as amended: `undated` leaves the curated view too. The two halves of
    // EXCLUDED_CYCLES are excluded for DIFFERENT reasons and are not interchangeable -- a
    // date-less row is not "before May 2011", so strings 3/4/5/6 would name it as something
    // it is not. It therefore renders in NO view. NOTE the asymmetry is deliberate: the next
    // line keeps BOTH clauses, so undated falls into neither collection. Symmetrising it
    // would put undated money back into the in-subject views -- the inverse of the ruling.
    const preContribs=allContribs.filter(c=>c.cycle==='pre-2011');
    const inContribs=allContribs.filter(c=>c.cycle!=='pre-2011'&&c.cycle!=='undated');
    let effectiveCycle=state.cfCycle;
    if(effectiveCycle==='current') effectiveCycle=currentCycle;
    const contribs = effectiveCycle==='all'
      ? inContribs
      : (effectiveCycle==='pre-2011' ? preContribs : inContribs.filter(c=>c.cycle===effectiveCycle));

    const cyclesInData=[...new Set(inContribs.map(c=>c.cycle))].sort().reverse();

    let h='';
    // Data-quality banner
    if(cm.data_quality==='DEMO')
      h+='<div class="ipg-cf-quality q-DEMO">⚠ Demo data — illustrative only</div>';
    else if(cm.data_quality==='REAL')
      h+='<div class="ipg-cf-quality q-REAL">Verified · Illinois State Board of Elections</div>';
    else if(cm.data_quality==='PARTIAL')
      h+='<div class="ipg-cf-quality q-PARTIAL">Partial data</div>';

    // Meta line
    let metaBits=[];
    if(cm.committee_name) metaBits.push('<strong>'+cm.committee_name+'</strong>');
    if(cm.last_updated) metaBits.push('Updated '+fmtDate(cm.last_updated));
    if(cm.il_sunshine_url) metaBits.push('<a href="'+cm.il_sunshine_url+'" target="_blank" rel="noopener">View on Illinois Sunshine ↗</a>');
    if(metaBits.length) h+='<div class="ipg-cf-meta">'+metaBits.join(' · ')+'</div>';
    if(cm.notes) h+='<div class="ipg-cf-meta" style="font-style:italic">'+cm.notes+'</div>';

    // Cycle filter -- show when more than one in-subject cycle exists, or when the
    // deliberate before-May-2011 option (E2a) has rows to offer.
    if(cyclesInData.length>1 || preContribs.length){
      h+='<div class="ipg-cf-cycle-bar"><label>Cycle:</label><select id="ipg-cf-cycle-sel">';
      h+='<option value="current"'+(state.cfCycle==='current'?' selected':'')+'>Current cycle ('+(cycleDefs[currentCycle]?cycleDefs[currentCycle].label.replace("Current cycle (","").replace(/\)$/,""):currentCycle)+')</option>';
      cyclesInData.filter(cy=>cy!==currentCycle).forEach(cy=>{
        const lbl=cycleDefs[cy]?cycleDefs[cy].label:cy+' cycle';
        h+='<option value="'+cy+'"'+(state.cfCycle===cy?' selected':'')+'>'+lbl+'</option>';
      });
      h+='<option value="all"'+(state.cfCycle==='all'?' selected':'')+'>All cycles ('+cyclesInData.length+')</option>';
      // E2a: the curated out-of-subject option -- string 3, appended by design (never an
      // enumeration artifact), present only when this committee has such rows.
      if(preContribs.length)
        h+='<option value="pre-2011"'+(state.cfCycle==='pre-2011'?' selected':'')+'>Before 2011 (outside this tool\'s cycles)</option>';
      h+='</select></div>';
    }
    // String 4: the explainer on the deliberate view, visible whenever it is selected.
    if(effectiveCycle==='pre-2011')
      h+='<div class="ipg-cf-meta">Contributions before the city council term seated in May 2011 are outside the cycles this tool covers.</div>';

    // M2: the other receipts of the same view (the selected cycle, every cycle, or before 2011).
    const otherView = effectiveCycle==='all'
      ? otherRows.filter(c=>c.cycle!=='pre-2011'&&c.cycle!=='undated')
      : otherRows.filter(c=>c.cycle===effectiveCycle);
    const otherAmt=otherView.reduce((s,c)=>s+c.amount,0);
    function otherLine(){
      if(!otherView.length) return '';
      let o='<p class="ipg-cf-otherline">Other receipts: <strong>'+fmtMoney(otherAmt)+'</strong>, not counted in Raised. '
        +'<button class="ipg-cf-toggle" id="ipg-cf-other-toggle">'+(state.cfShowOther?'Hide \u2191':'Show the '+otherView.length+(otherView.length===1?' receipt':' receipts')+' \u2193')+'</button></p>';
      if(state.cfShowOther){
        o+='<div class="ipg-cf-otherlist">';
        aggregateByDonor(otherView).forEach(a=>{
          const d=state.cf.donors[a.donor_id];
          const when=(a.earliest&&a.latest&&fmtDate(a.earliest)!==fmtDate(a.latest))?fmtDate(a.earliest)+' \u2013 '+fmtDate(a.latest):(a.latest?fmtDate(a.latest):'');
          o+='<div class="ipg-cf-meta"><span>'+relEsc(d?d.name:a.donor_id)+'</span><span><strong>'+fmtMoney(a.total)+'</strong> &middot; '
            +a.count+(a.count===1?' receipt':' receipts')+(when?' &middot; '+when:'')+'</span></div>';
        });
        o+='</div>';
      }
      return o;
    }
    if(!contribs.length){
      h+='<div class="ipg-cf-empty">No contributions recorded for this cycle.</div>'+otherLine();
      return h;
    }

    const agg=aggregateByDonor(contribs);
    const itemized=agg.filter(a=>{const d=state.cf.donors[a.donor_id];return d && d.type!=='Aggregate'});
    const aggregates=agg.filter(a=>{const d=state.cf.donors[a.donor_id];return d && d.type==='Aggregate'});
    const total=contribs.reduce((s,c)=>s+c.amount,0);

    // Counts that include the small-dollar tail
    const aggDonorTotal = contribs.filter(c=>c.is_aggregate)
                                  .reduce((s,c)=>s+(c.donor_count||0),0);
    const aggContribTotal = contribs.filter(c=>c.is_aggregate)
                                    .reduce((s,c)=>s+(c.contribution_count||c.donor_count||0),0);
    const itemizedContribCount = contribs.filter(c=>!c.is_aggregate).length;
    const totalDonors = itemized.length + aggDonorTotal;
    const totalContribs = itemizedContribCount + aggContribTotal;
    const avgGift = totalContribs ? total / totalContribs : 0;   // itemized only (73a): small gifts stay out
    // Rulings 74a, 76b, 82a, 83a: small gifts (unitemized), counted in Raised as their own line,
    // never a donor (PS-96). Each report's figure belongs to the cycle its period ends in (82a).
    const sgPeriods=cfSmallGiftPeriods(cm, cycleDefs);
    const sgInView=sgPeriods.filter(p=> effectiveCycle==='all' ? (p.cycle!=='pre-2011'&&p.cycle!=='undated')
      : (effectiveCycle==='pre-2011' ? p.cycle==='pre-2011' : p.cycle===effectiveCycle));
    const sgAmt=sgInView.reduce((s,p)=>s+p.amount,0);
    const indivItemized=contribs.reduce((s,c)=>{ if(c.is_self||c.is_own_committee) return s;
      const d=state.cf.donors[c.donor_id]; return s+((d&&d.type==='Individual')?c.amount:0); },0);
    const sgShare=(indivItemized+sgAmt)>0 ? sgAmt/(indivItemized+sgAmt) : null;

    // Summary stats — cash on hand gets a special tile when available
    h+='<div class="ipg-cf-summary">';
    if(cm.cash_on_hand!=null){
      h+=statCash(fmtMoney(cm.cash_on_hand),'Cash on hand', cm.cash_on_hand_as_of?'as of '+fmtDateLong(cm.cash_on_hand_as_of):null, cm.cash_on_hand_investments>0?'plus '+fmtMoney(cm.cash_on_hand_investments)+' in investments':null);
    }
    h+=stat(fmtMoney(total+sgAmt),'Raised',true);   // 74a: small gifts counted in Raised
    h+=stat(totalDonors.toLocaleString(),'Donors');
    h+=stat(fmtMoney(avgGift),'Avg. itemized gift',true);   // ruling 73a
    h+=stat(totalContribs.toLocaleString(),'Contributions');
    h+='</div><p class="ipg-cf-meta ipg-cf-avgnote">Itemized gifts only. Illinois reports a donor\u2019s gifts by name once they pass $150 in a reporting period; smaller gifts are reported as one total.</p>';   // ruling 73a
    // M5 (OC-V1): the other-committee line, in the tiles' whole-dollar form; the money stays in Raised.
    const ownAmt=contribs.reduce((s,c)=>s+(c.is_own_committee?c.amount:0),0);
    if(ownAmt>0) h+='<p class="ipg-cf-ownline">From the candidate\u2019s other committee: <strong>'+fmtMoney(ownAmt)+'</strong>, included in Raised.</p>';
    h+=smallGiftsTile(sgAmt, sgShare);   // 76b (1)
    h+=otherLine();   // M2

    // Per-alder industry breakdown (dollar-bill stacked bar).
    // Skip if no industries (very early data or no real contributions yet).
    const alderInds = cfIndustryTotalsForCommittee(cm.id);
    // 76b (2): the small-gifts segment, on the bar's own scope (every in-subject row of the
    // committee, so every in-subject report's small gifts).
    const sgAll=sgPeriods.filter(p=>p.cycle!=='pre-2011'&&p.cycle!=='undated').reduce((s,p)=>s+p.amount,0);
    if(alderInds.length && sgAll>0){
      alderInds.push({industry:'_small-gifts', total:sgAll, static:true, note:SMALL_GIFTS_NOTE,
                      meta:{label:'Small gifts (unitemized)', color:'#D4A24C'}});
      alderInds.sort((a,b)=>b.total-a.total);
    }
    if(alderInds.length){
      h+='<div class="ipg-cf-meta" style="margin:18px 0 6px;color:var(--ink);font-weight:600">Where this alder\u2019s money comes from</div>'
        +'<div class="ipg-cf-meta" style="margin:0 0 12px;color:#7d7264;font-size:12.5px">Each segment is one industry; width is its share of total raised. Click a segment to filter the donor list below.</div>';
      h+=renderDollarBar(alderInds, {clickAction:'filter-alder', inlineLabelPct:8, legend:true, activeFilter:state.cfAlderInd});
    }

    // Apply optional industry filter to itemized donors
    const indFilter = state.cfAlderInd;
    const filteredItemized = (indFilter && indFilter !== 'All')
      ? itemized.filter(x => {
          const d = state.cf.donors[x.donor_id]; if(!d) return false;
          return donorIndustries(d).includes(indFilter);
        })
      : itemized;

    if(indFilter && indFilter !== 'All'){
      const indMeta = state.cf.industry_tags[indFilter] || {label:indFilter};
      h += '<div class="ipg-cf-meta" style="margin:14px 0 8px;padding:9px 12px;background:var(--neu-bg);border-radius:8px">'
        + 'Donor list filtered to <strong>'+indMeta.label+'</strong> \u00b7 '+filteredItemized.length+' donor'+(filteredItemized.length===1?'':'s')+' '
        + '<button class="ipg-cf-toggle" id="ipg-cf-alder-clear" style="margin-left:8px">Clear filter</button>'
        + '</div>';
    }

    // Itemized donors (named, ≥ disclosure threshold)
    const showCount=state.cfShowAll?filteredItemized.length:Math.min(10,filteredItemized.length);
    for(let i=0;i<showCount;i++){
      h+=renderDonorRow(filteredItemized[i]);
    }
    if(filteredItemized.length>10){
      h+='<button class="ipg-cf-toggle" id="ipg-cf-toggle">'
        +(state.cfShowAll?'Show top 10 only \u2191':'Show all '+filteredItemized.length+' itemized donors \u2193')
        +'</button>';
    }
    if(!filteredItemized.length && indFilter !== 'All'){
      h += '<div class="ipg-cf-empty">No itemized donors in this category for this committee.</div>';
    }

    // Small-dollar aggregate rows: the render line was REMOVED at HALT-MIG-1 (the SBE-bulk
    // source itemizes every receipt, so no Aggregate-typed donors remained to render) while
    // its money kept counting in the headline above -- PS-96's one named standing
    // non-conformance. RESTORED at REPAIR-AGG-1 (authorization sha256 26cbc371eba48c14d4a944
    // f5979db2f844280009d95d2d3425889b6a4522e641) as the residual-disclosure clause requires:
    // the reader can reconcile the visible list against the headline. Amount only (F1); the
    // donor-type partition is exhaustive over `agg`, so itemized + this line == the headline
    // total exactly. Renders ONLY when the class is present (E1.2) -- zero rows render nothing
    // at all, never a $0 line, so today's real data is byte-identical to the pre-restore page.
    // Non-clickable by construction: the click delegation binds `.ipg-cf-clickable
    // [data-donor-id]` and this row carries neither -- a residual is not a donor, there is no
    // profile to open.
    if(aggregates.length){
      const aggResidual=aggregates.reduce((s,a)=>s+a.total,0);
      h+='<div class="ipg-cf-row">'
        +'<div><div class="name">Small-dollar and un-itemized contributions</div>'
        +'<div class="sub">Contributions reported to the state in aggregate, without individual donor identities. Counted in this committee\'s totals; not attributable to any listed donor.</div>'
        +'</div>'
        +'<div class="amount">'+fmtMoney(aggResidual)+'</div></div>';
    }

    return h;
  }

  function renderDonorRow(a){
    const d=state.cf.donors[a.donor_id];
    if(!d) return '';
    const indChips=renderIndustryChips(d);
    const flagChips=(FLAGS_ON?(d.flags||[]):[]).map(f=>{
      const ft=state.cf.flag_types[f.type];
      if(!ft) return '';
      const inner=f.source_url
        ?'<a href="'+f.source_url+'" target="_blank" rel="noopener" title="'+(f.note||'')+'">'+ft.label+'</a>'
        :'<span title="'+(f.note||'')+'">'+ft.label+'</span>';
      return '<span class="ipg-cf-flag sev-'+ft.severity+'">'+inner+'</span>';
    }).join('');
    // Sub-line: contributions count, date range, occupation/city for individuals
    let subBits=[a.count+(a.count===1?' contribution':' contributions')];
    if(a.earliest&&a.latest&&a.earliest!==a.latest) subBits.push(fmtDate(a.earliest)+' – '+fmtDate(a.latest));
    else if(a.latest) subBits.push(fmtDate(a.latest));
    if(d.occupation) subBits.push(d.occupation);
    if(d.employer) subBits.push(d.employer);
    if(d.city) subBits.push(d.city);
    return '<div class="ipg-cf-row ipg-cf-clickable" data-donor-id="'+a.donor_id+'">'
      +'<div><div class="name">'+d.name+'</div>'
      +'<div class="sub">'+subBits.join(' · ')+'</div>'
      +'<div class="ipg-cf-tags">'+indChips+flagChips+(a.own?OWN_FROM:'')+cfLoanChip(a.loan,a.total)+'</div>'   // M5 (OC-V2); M2
      +'</div>'
      +'<div class="amount">'+fmtMoney(a.total)+'</div></div>';
  }
  function bioCell(k,v){
    const val=(v===null||v===undefined||v==='')?'<span class="v empty">Not yet added</span>':'<span class="v">'+v+'</span>';
    return '<div class="ipg-bio-cell"><div class="k">'+k+'</div>'+val+'</div>';
  }
  // Rulings 74a/76b: small gifts (unitemized). The committee carries one figure per final D-2
  // report (apply_unitemized.py); 82a assigns each to the cycle its period ends in.
  const SMALL_GIFTS_NOTE='Gifts of $150 or less in a reporting period, which Illinois reports as one total, not by donor.';
  function cfCycleOfDate(defs, date){
    if(!date) return 'undated';
    let earliest=null;
    for(const code of Object.keys(defs||{})){
      const cy=defs[code]||{};
      if(cy.start && (earliest==null || cy.start<earliest)) earliest=cy.start;
      if((cy.start==null || date>=cy.start) && (cy.end==null || date<=cy.end)) return code;
    }
    return (earliest!=null && date<earliest) ? 'pre-2011' : 'undated';
  }
  function cfSmallGiftPeriods(cm, defs){
    return (cm && cm.unitemized_periods || []).map(p=>({end:p.end, amount:Number(p.amount||0), cycle:cfCycleOfDate(defs,p.end)}));
  }
  function smallGiftsTile(amt, share){
    return '<div class="ipg-cf-smallgifts"><span class="k">Small gifts (unitemized)</span>'
      +'<span class="v">'+fmtMoney(amt)+'</span>'
      +(share!=null?'<span class="s">\u00b7 '+Math.round(share*100)+'% of individual giving</span>':'')
      +'<span class="n">'+SMALL_GIFTS_NOTE+' Counted in Raised.</span></div>';
  }
  function stat(n,l,ser){return '<div class="ipg-stat"><div class="num'+(ser?' serif':'')+'">'+n+'</div><div class="lab">'+l+'</div></div>'}
  function statCash(n,l,sub,sub2){return '<div class="ipg-stat ipg-stat-cash"><div class="num serif">'+n+'</div><div class="lab">'+l+'</div>'+(sub?'<div class="ipg-stat-sub">'+sub+'</div>':'')+(sub2?'<div class="ipg-stat-sub">'+sub2+'</div>':'')+'</div>'}

  // ============================================================
  // STAGE 2.5 — Multi-tag helpers (schema v1.4)
  // ============================================================
  // Donors can carry multiple industry tags (e.g. an Individual who is also
  // tagged 'aipac-aligned' from editorial overrides). The first tag is the
  // "primary" — used for legacy single-chip displays. We support legacy
  // `donor.industry` (string) and new `donor.industries` (array).
  function donorIndustries(d){
    if(!d) return ['unclassified'];
    if(Array.isArray(d.industries) && d.industries.length) return d.industries;
    if(d.industry) return [d.industry];
    return ['unclassified'];
  }
  // Renders one or more industry chips for a donor. Pass {compact:true} to
  // condense to "Primary tag +N more" when there are several.
  function readableText(hex){
    var h=String(hex||'').replace('#','');
    if(h.length!==6) return '#fff';
    function ch(c){c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);}
    var L=0.2126*ch(parseInt(h.slice(0,2),16))+0.7152*ch(parseInt(h.slice(2,4),16))+0.0722*ch(parseInt(h.slice(4,6),16));
    var cWhite=1.05/(L+0.05), cInk=(L+0.05)/(0.0331+0.05);
    return cWhite>=cInk?'#fff':'#342828';
  }
  function renderIndustryChips(d, opts){
    opts=opts||{};
    const inds=donorIndustries(d);
    if(opts.compact && inds.length>2){
      const meta0=state.cf.industry_tags[inds[0]]||state.cf.industry_tags['unclassified'];
      return '<span class="ipg-cf-chip" style="background:'+meta0.color+';color:'+readableText(meta0.color)+'">'+meta0.label+'</span>'
        +'<span class="ipg-cf-chip ipg-cf-chip-more" title="'+inds.slice(1).map(k=>(state.cf.industry_tags[k]||{label:k}).label).join(', ')+'">+'+(inds.length-1)+' more</span>';
    }
    return inds.map(k=>{
      const m=state.cf.industry_tags[k]||state.cf.industry_tags['unclassified'];
      return '<span class="ipg-cf-chip" style="background:'+m.color+';color:'+readableText(m.color)+'">'+m.label+'</span>';
    }).join('');
  }

  // ============================================================
  // STAGE 2 — DONOR LOOKUP HELPERS
  // ============================================================
  // One-time, memoized index of contributions grouped by donor_id (single O(n)
  // pass over contributions[]). Mirrors relBuildIndex's pattern. Replaces the old
  // per-donor full-scan of contributions[] that made cfAllDonors O(donors x
  // contributions) ~= 1.4B ops (~27s) on the unfiltered default render.
  function cfBuildDonorIndex(){
    if(state._cfDonorIndex) return state._cfDonorIndex;
    const byDonor=new Map();
    state.cf.contributions.forEach(c=>{
      // Internal union-dues transfers into a committee's own PAC are funding, not
      // Council spend — excluded from donor totals/rollup aggregates (matches build_rollups).
      if(c.contribution_type==='IE Committee Dues Transfer') return;
      if(cfOtherReceipt(c)) return;   // M2: before the cycle split, so the before-2011 view follows too
      let e=byDonor.get(c.donor_id);
      if(!e){ e={total:0,contribCount:0,committees:new Set(),cycles:new Set(),pre:0,preCount:0,byCmte:new Map()}; byDonor.set(c.donor_id,e); }
      // PS-93 (EXCL-UNIFORM): out-of-subject rows (pre-2011/undated cycles) never enter
      // the unchosen totals below -- this index previously matched build_rollups on dues
      // but not on EXCLUDED_CYCLES. They accumulate separately for the deliberate,
      // named before-May-2011 view (E2a); never summed with in-subject money.
      if(c.cycle==='pre-2011'||c.cycle==='undated'){ e.pre+=c.amount; e.preCount++; return; }
      e.total+=c.amount; e.contribCount++; e.committees.add(c.committee_id); e.cycles.add(c.cycle);
      let cm=e.byCmte.get(c.committee_id);
      if(!cm){ cm={committee_id:c.committee_id,total:0,count:0,cycles:new Set()}; e.byCmte.set(c.committee_id,cm); }
      cm.total+=c.amount; cm.count++; cm.cycles.add(c.cycle);
    });
    state._cfDonorIndex={byDonor};
    return state._cfDonorIndex;
  }
  // Aggregate one donor's giving across all committees they touch. Reads from the
  // memoized index above (O(1) lookup) instead of re-scanning contributions[].
  function cfDonorTotals(donorId){
    if(!state.cf) return null;
    const e=cfBuildDonorIndex().byDonor.get(donorId);
    // A donor whose every row is out-of-subject still resolves (pre/preCount populated),
    // so their profile renders the ratified empty state instead of vanishing (E3/E4).
    if(!e || (!e.contribCount && !e.preCount)) return null;
    return {total:e.total, committeeCount:e.committees.size, contribCount:e.contribCount,
            cycles:[...e.cycles].sort(), pre:e.pre, preCount:e.preCount};
  }
  // List of recipient committees for a donor, with per-committee totals. Reads the
  // per-committee breakdown straight from the memoized index (no rescan).
  function cfDonorRecipients(donorId){
    if(!state.cf) return [];
    const e=cfBuildDonorIndex().byDonor.get(donorId);
    if(!e) return [];
    return Array.from(e.byCmte.values()).sort((a,b)=>b.total-a.total);
  }
  // Recipients merged across several donor ids (a rollup family): one row per
  // recipient committee, totals/counts summed and cycles unioned across members.
  function cfAggregateRecipients(memberIds){
    if(!state.cf) return [];
    const idx=cfBuildDonorIndex();
    const map=new Map();
    (memberIds||[]).forEach(id=>{
      const e=idx.byDonor.get(id); if(!e||!e.byCmte) return;
      e.byCmte.forEach((rec,cmteId)=>{
        let m=map.get(cmteId);
        if(!m){ m={committee_id:cmteId,total:0,count:0,cycles:new Set()}; map.set(cmteId,m); }
        m.total+=rec.total||0; m.count+=rec.count||0;
        (rec.cycles||[]).forEach(c=>m.cycles.add(c));
      });
    });
    return Array.from(map.values()).sort((a,b)=>b.total-a.total);
  }
  // Ranked list of all donors across the dataset, with optional filters.
  function cfAllDonors(opts){
    opts=opts||{};
    if(!state.cf) return [];
    const out=[];
    Object.values(state.cf.donors).forEach(d=>{
      if(opts.type && opts.type!=='All' && d.type!==opts.type) return;
      if(opts.industry && opts.industry!=='All' && !donorIndustries(d).includes(opts.industry)) return;
      if(opts.flag && opts.flag!=='All'){
        const flagTypes=(d.flags||[]).map(f=>f.type);
        if(!flagTypes.includes(opts.flag)) return;
      }
      if(opts.search){
        const q=opts.search.toLowerCase();
        if(!d.name.toLowerCase().includes(q)) return;
      }
      const t=cfDonorTotals(d.id);
      if(!t) return;
      out.push({donor:d, ...t});
    });
    return out.sort((a,b)=>b.total-a.total);
  }
  // PS-138 (E2): the donor, industry and flag lists state three figures side by side --
  // money to alder campaigns, money via outside-spending groups, and the two together --
  // and rank by the third. The total is a donor's giving across every committee; it is
  // never a figure about a candidate, so the FW-1 firewall does not reach it. A gift counts
  // as outside-spending money when its recipient is an independent-expenditure committee.
  const CF_COLS=['To alder campaigns','Via outside-spending groups','Total giving'];
  const CF_DISCLOSE='Money given to outside-spending groups counts in full here, whichever races those groups then spent on.';
  function cfToIE(c){const cm=state.cf.committees&&state.cf.committees[c.committee_id];return !!cm&&cm.type==='independent_expenditure';}
  function cfAmt3(direct,indep,total){
    const cell=(i,v,cls)=>'<div class="v'+(cls?' '+cls:'')+'"><span class="lab">'+CF_COLS[i]+'</span>'+(v==null?'\u2014':fmtMoney(v))+'</div>';
    return '<div class="ipg-cf-amt3">'+cell(0,direct)+cell(1,indep)+cell(2,total,'tot')+'</div>';
  }
  function cfColHead(first){
    return '<div class="ipg-cf-colhead"><div>'+first+'</div><div class="ipg-cf-amt3">'+CF_COLS.map(c=>'<div>'+c+'</div>').join('')+'</div></div>';
  }
  // PS-139: the three ranked lists add up every cycle, so each says so. The cycle count and the
  // end date render FROM the artifact -- the latest countable contribution -- never from copy, so
  // the line cannot go stale at a data refresh (the ELEC-FIGURE-1 R3 lesson). With no dated row
  // or no cycles it renders nothing rather than a partial sentence.
  const CF_NUMWORD=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
  function cfTimeframeLine(){
    if(!state.cf) return '';
    let last=''; (state.cf.contributions||[]).forEach(c=>{ if(cfCountable(c)&&c.date&&c.date>last) last=c.date; });
    const n=Object.keys(state.cf.cycles||{}).length;
    if(!last||!n) return '';
    const d=new Date(last+'T00:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
    return '<div class="ipg-cf-meta ipg-cf-timeframe" style="margin-top:6px">Totals add up all '+(CF_NUMWORD[n]||n)+' council election cycles, from May 2011 through '+d+', the latest contribution in this data.</div>';
  }
  // Rollup-first donor list. Prefers precomputed rollups.by_parent (no client
  // re-scan); falls back to grouping cfAllDonors by parent_id, then to per-donor,
  // so the embed still works against older data files without rollups.
  function cfAllParents(opts){
    opts=opts||{};
    if(!state.cf) return [];
    const donors=state.cf.donors||{};
    function passes(pid,name,type,industries){
      if(opts.type && opts.type!=='All' && type!==opts.type) return false;
      if(opts.industry && opts.industry!=='All' && !(industries||[]).includes(opts.industry)) return false;
      if(opts.flag && opts.flag!=='All'){
        const d=donors[pid]; const ft=((d&&d.flags)||[]).map(f=>f.type);
        if(!ft.includes(opts.flag)) return false;
      }
      if(opts.search && !String(name||'').toLowerCase().includes(opts.search.toLowerCase())) return false;
      return true;
    }
    const bp=state.cf.rollups && state.cf.rollups.by_parent;
    if(bp){
      const out=[];
      Object.keys(bp).forEach(pid=>{
        const r=bp[pid];
        const ind=r.industries||donorIndustries(donors[pid]||{});
        if(!passes(pid,r.name,r.type,ind)) return;
        out.push({id:pid, donor:donors[pid]||{id:pid,name:r.name,type:r.type,industries:ind},
          name:r.name, direct:r.direct||0, independent:r.independent||0, total:r.total||0, count:r.count||0,
          committees:r.committees||0, members:r.members||1});
      });
      return out.sort((a,b)=>b.total-a.total);
    }
    // Fallback for legacy data: group by parent_id (or treat each donor as its own parent).
    const groups=new Map();
    cfAllDonors({type:opts.type,industry:opts.industry,flag:opts.flag}).forEach(x=>{
      const pid=x.donor.parent_id||x.donor.id;
      let g=groups.get(pid);
      if(!g){ const pd=donors[pid]||x.donor; g={id:pid,donor:pd,name:pd.name,direct:null,independent:null,total:0,count:0,committees:0,members:0}; groups.set(pid,g); }
      g.total+=x.total; g.count+=x.contribCount; g.members++;
      g.committees=Math.max(g.committees,x.committeeCount||0);
    });
    let arr=Array.from(groups.values());
    if(opts.search){ const q=opts.search.toLowerCase(); arr=arr.filter(g=>String(g.name||'').toLowerCase().includes(q)); }
    return arr.sort((a,b)=>b.total-a.total);
  }
  // Industry rollups across the entire dataset.
  // When a donor carries multiple industry tags, their dollars are counted in
  // EACH category they belong to. This is by design — overlap is expected and
  // accurate (an "AIPAC-aligned individual" contributes to both the Individual
  // total and the AIPAC-aligned total). Note: this means sum-of-industries
  // can exceed total raised, which is correct semantics.
  function cfIndustryTotals(){
    if(!state.cf) return [];
    const byInd=new Map();
    state.cf.contributions.forEach(c=>{
      if(!cfCountable(c)) return;
      const d=state.cf.donors[c.donor_id]; if(!d) return;
      donorIndustries(d).forEach(ind=>{
        const cur=byInd.get(ind)||{industry:ind,direct:0,independent:0,total:0,donors:new Set(),committees:new Set()};
        cur.total+=c.amount; if(cfToIE(c)) cur.independent+=c.amount; else cur.direct+=c.amount;
        cur.donors.add(c.donor_id);
        cur.committees.add(c.committee_id);
        byInd.set(ind,cur);
      });
    });
    return Array.from(byInd.values()).map(x=>({...x,donorCount:x.donors.size,committeeCount:x.committees.size}))
      .sort((a,b)=>b.total-a.total);
  }
  // Industry rollup for one committee (per-alder view). Same multi-tag logic
  // as the global rollup.
  function cfIndustryTotalsForCommittee(committeeId){
    if(!state.cf) return [];
    const byInd=new Map();
    state.cf.contributions.forEach(c=>{
      if(c.committee_id !== committeeId) return;
      if(!cfCountable(c)) return;
      const d=state.cf.donors[c.donor_id]; if(!d) return;
      donorIndustries(d).forEach(ind=>{
        const cur=byInd.get(ind)||{industry:ind,total:0,donors:new Set()};
        cur.total+=c.amount;
        cur.donors.add(c.donor_id);
        byInd.set(ind,cur);
      });
    });
    return Array.from(byInd.values()).map(x=>({...x,donorCount:x.donors.size}))
      .sort((a,b)=>b.total-a.total);
  }
  // Shared "dollar bill" stacked-bar renderer. Returns HTML.
  //   inds:   array of {industry, total, ...} sorted by total desc
  //   opts.clickAction: 'industry-detail' (default), 'filter-alder', or 'none'
  //   opts.minPct: hide segments below this percent (default 0.3%)
  //   opts.inlineLabelPct: minimum pct to show inline label (default 6%)
  //   opts.legend: if true, render a full legend listing every industry below the bar
  //   opts.activeFilter: industry key currently filtered (highlights/dims segments)
  function renderDollarBar(inds, opts){
    opts=opts||{};
    const minPct = opts.minPct ?? 0.3;
    const inlinePct = opts.inlineLabelPct ?? 6;
    const action = opts.clickAction || 'industry-detail';
    const grandTotal = inds.reduce((s,x)=>s+x.total,0);
    if(grandTotal <= 0) return '';
    // The bar
    let h = '<div class="ipg-dollarbar">';
    inds.forEach(x=>{
      const meta = x.meta || state.cf.industry_tags[x.industry] || {label:x.industry, color:'#cfc5b5'};
      const pct = (x.total / grandTotal) * 100;
      if(pct < minPct) return;
      const showLabel = pct >= inlinePct;
      const pctStr = pct >= 10 ? Math.round(pct)+'%' : pct.toFixed(1)+'%';
      let cls, dataAttr;
      if(action === 'industry-detail'){
        cls = 'ipg-dollarbar-seg ipg-cf-industry-row';
        dataAttr = ' data-industry="'+x.industry+'"';
      } else if(action === 'filter-alder'){
        cls = 'ipg-dollarbar-seg ipg-cf-alder-filter';
        dataAttr = ' data-industry="'+x.industry+'"';
      } else {
        cls = 'ipg-dollarbar-seg ipg-dollarbar-static';
        dataAttr = '';
      }
      // 76b: a segment that is not a donor class (small gifts) is static: no click, no filter.
      if(x.static){ cls = 'ipg-dollarbar-seg ipg-dollarbar-static'; dataAttr = ''; }
      // Dim segments not matching the active filter
      const isActive = opts.activeFilter && opts.activeFilter !== 'All';
      const isMe = opts.activeFilter === x.industry;
      const dimStyle = isActive && !isMe ? ';opacity:.32' : '';
      const tag = (action === 'none' || x.static) ? 'div' : 'button';
      h += '<'+tag+' class="'+cls+'"'+dataAttr+' '
        + 'style="background:'+meta.color+';flex:'+pct+' 0 0'+dimStyle+';" '
        + 'title="'+meta.label+' \u2014 '+fmtMoney(x.total)+' ('+pctStr+'). '+(x.static?(x.note||''):(action==='filter-alder'?'Click to filter donors below.':'Click to drill in.'))+'">'
        + (showLabel ? '<span class="ipg-dollarbar-label">'+meta.label+'</span><span class="ipg-dollarbar-pct">'+pctStr+'</span>' : '')
        + '</'+tag+'>';
    });
    h += '</div>';
    // Optional legend — full list of segments with chip, label, $, %
    if(opts.legend){
      h += '<div class="ipg-dollarbar-legend">';
      inds.forEach(x=>{
        if(x.total <= 0) return;
        const meta = x.meta || state.cf.industry_tags[x.industry] || {label:x.industry, color:'#cfc5b5'};
        const pct = (x.total / grandTotal) * 100;
        const pctStr = pct >= 10 ? Math.round(pct)+'%' : pct.toFixed(1)+'%';
        const isActive = opts.activeFilter && opts.activeFilter !== 'All';
        const isMe = opts.activeFilter === x.industry;
        const dimCls = isActive && !isMe ? ' ipg-legend-dim' : '';
        let tag, cls, dataAttr;
        if(action === 'industry-detail'){
          tag = 'button'; cls = 'ipg-dollarbar-legend-item ipg-cf-industry-row'+dimCls;
          dataAttr = ' data-industry="'+x.industry+'"';
        } else if(action === 'filter-alder'){
          tag = 'button'; cls = 'ipg-dollarbar-legend-item ipg-cf-alder-filter'+dimCls;
          dataAttr = ' data-industry="'+x.industry+'"';
        } else {
          tag = 'div'; cls = 'ipg-dollarbar-legend-item'+dimCls; dataAttr = '';
        }
        if(x.static){ tag = 'div'; cls = 'ipg-dollarbar-legend-item'+dimCls; dataAttr = ''; }   // 76b
        h += '<'+tag+' class="'+cls+'"'+dataAttr+'>'
          + '<span class="ipg-dollarbar-legend-swatch" style="background:'+meta.color+'"></span>'
          + '<span class="ipg-dollarbar-legend-label">'+meta.label+'</span>'
          + '<span class="ipg-dollarbar-legend-pct">'+pctStr+'</span>'
          + '<span class="ipg-dollarbar-legend-amt">'+fmtMoney(x.total)+'</span>'
          + '</'+tag+'>';
      });
      h += '</div>';
    }
    return h;
  }
  // Flag rollups across the entire dataset.
  // A donor carrying flag X contributes their total dollars to flag X's total.
  // Multiple flags per donor = donor counted in multiple flag totals (same as
  // industry rollups). Useful for "how much money tagged anti-BCH flowed to
  // the Council" or "what's the AIPAC-affiliated giving footprint."
  function cfFlagTotals(){
    if(!state.cf) return [];
    const byFlag=new Map();
    // PS-95's flag clause: a flag row is SEEDED from flagged donors, so a flag whose every
    // dollar is excluded renders $0 and never disappears -- the zero is informative, and a
    // non-zero on a dues-coextensive flag is a tell worth keeping visible.
    Object.values(state.cf.donors).forEach(d=>{
      (d.flags||[]).forEach(f=>{
        if(!byFlag.has(f.type)) byFlag.set(f.type,{flag:f.type,direct:0,independent:0,total:0,donors:new Set(),committees:new Set()});
        byFlag.get(f.type).donors.add(d.id);
      });
    });
    state.cf.contributions.forEach(c=>{
      if(!cfCountable(c)) return;
      const d=state.cf.donors[c.donor_id]; if(!d) return;
      (d.flags||[]).forEach(f=>{
        const cur=byFlag.get(f.type);
        cur.total+=c.amount; if(cfToIE(c)) cur.independent+=c.amount; else cur.direct+=c.amount;
        cur.committees.add(c.committee_id);
      });
    });
    return Array.from(byFlag.values()).map(x=>({...x,donorCount:x.donors.size,committeeCount:x.committees.size}))
      .sort((a,b)=>b.total-a.total);
  }

  // ============================================================
  // INDEPENDENT-EXPENDITURE COMMITTEES ("political spenders")
  // ============================================================
  // An IE committee both RECEIVES money (its funders, in contributions[]) and
  // SPENDS money independently for/against candidates (independent_expenditures[],
  // keyed by spender_committee_id). It is not a donor to a campaign, so it never
  // appeared in Browse donors and could not be opened. These helpers surface it.
  //
  // Memoized roll-up of every IE committee's independent spend (support + oppose).
  function cfIESpenders(){
    if(state._cfIESpenders) return state._cfIESpenders;
    const ies=(state.cf&&state.cf.independent_expenditures)||[];
    const cmts=(state.cf&&state.cf.committees)||{};
    const by=new Map();
    ies.forEach(e=>{
      const cid=e.spender_committee_id; if(!cid) return;
      // PS-93 (EXCL-UNIFORM): out-of-subject IE rows leave these spender totals too --
      // this sum previously included pre-2011 expenditures that build_rollups excludes.
      if(e.cycle==='pre-2011'||e.cycle==='undated') return;
      let m=by.get(cid);
      if(!m){ const cm=cmts[cid]||{}; m={committee_id:cid, name:cm.committee_name||cm.name||cid,
        committee:cm, support:0, oppose:0, total:0, count:0,
        industries:(cm.industry_tags&&cm.industry_tags.length)?cm.industry_tags:['unclassified']}; by.set(cid,m); }
      const amt=+e.amount||0;
      if(e.stance==='oppose') m.oppose+=amt; else m.support+=amt;
      m.total+=amt; m.count++;
    });
    const out=Array.from(by.values()).sort((a,b)=>b.total-a.total);
    state._cfIESpenders=out;
    return out;
  }
  function cfIESpender(committeeId){ return cfIESpenders().find(s=>s.committee_id===committeeId)||null; }
  // One IE committee's spend grouped by target ward (for / against), name-resolved.
  function cfIESpendByTarget(committeeId){
    const ies=(state.cf&&state.cf.independent_expenditures)||[];
    const wn={}; (state.cf.alders||[]).forEach(a=>{wn[String(a.ward)]=a.name;});
    Object.values(state.cf.committees||{}).forEach(c=>{ if(c&&c.ward!=null&&c.alder_name&&!wn[String(c.ward)]) wn[String(c.ward)]=(alderByWard(c.ward)?.name)||c.alder_name; /* D13: roster name first */ });
    const by=new Map();
    ies.forEach(e=>{
      if(e.spender_committee_id!==committeeId) return;
      const w=String(e.target_ward);
      let m=by.get(w);
      if(!m){ m={ward:w, name:wn[w]||('Ward '+w), support:0, oppose:0, total:0, count:0}; by.set(w,m); }
      const amt=+e.amount||0;
      if(e.stance==='oppose') m.oppose+=amt; else m.support+=amt;
      m.total+=amt; m.count++;
    });
    return Array.from(by.values()).sort((a,b)=>b.total-a.total);
  }
  // Who funds one IE committee: contributions INTO it, by donor, dues excluded
  // (same editorial rule as everywhere else — self-funding dues are not giving).
  function cfIEFunders(committeeId){
    if(!state.cf) return [];
    const by=new Map();
    state.cf.contributions.forEach(c=>{
      if(c.committee_id!==committeeId) return;
      if(c.contribution_type==='IE Committee Dues Transfer') return;
      if(cfOtherReceipt(c)) return;   // M2
      if(!cfInSubject(c)) return;
      let m=by.get(c.donor_id);
      if(!m){ m={donor_id:c.donor_id, donor:state.cf.donors[c.donor_id]||{id:c.donor_id,name:c.donor_id}, total:0, count:0}; by.set(c.donor_id,m); }
      m.total+=(+c.amount||0); m.count++;
    });
    return Array.from(by.values()).sort((a,b)=>b.total-a.total);
  }

  // ============================================================
  // STAGE 2 — "COMPARE BY DONOR" VIEW
  // ============================================================
  function donorLookupView(){
    if(state.cfStatus==='loading') return '<div class="ipg-cf-empty">Loading campaign finance data…</div>';
    if(state.cfStatus==='unconfigured')
      return '<div class="ipg-placeholder"><strong>Coming soon</strong>'
        +'Donor lookup will appear here once <code>IPG_CONFIG.campaignFinanceUrl</code> is set. '
        +'See the data pipeline README for setup.</div>';
    if(state.cfStatus==='error')
      return '<div class="ipg-cf-empty">Could not load campaign finance data ('+state.cfError+').</div>';
    if(!state.cf) return '<div class="ipg-cf-empty">No data loaded.</div>';

    // Sub-toggle: Donors / Industries / Industries by Alder / Flags
    let h='<div class="ipg-sub-toggle">'
      +'<button class="ipg-sub-tab'+(state.cfLookupSub==='donors'?' active':'')+'" data-sub="donors">Browse donors</button>'
      +'<button class="ipg-sub-tab'+(state.cfLookupSub==='alder-spend'?' active':'')+'" data-sub="alder-spend">Spend by alder</button>'
      +'<button class="ipg-sub-tab'+(state.cfLookupSub==='industries'?' active':'')+'" data-sub="industries">Industry totals</button>'
      +'<button class="ipg-sub-tab'+(state.cfLookupSub==='alder-mix'?' active':'')+'" data-sub="alder-mix">Industries by alder</button>'
      +(FLAGS_ON?'<button class="ipg-sub-tab'+(state.cfLookupSub==='flags'?' active':'')+'" data-sub="flags">Flag totals</button>':'')
      +'</div>';

    if(state.cfLookupSub==='industries') h+=industriesSubView();
    else if(state.cfLookupSub==='industry-detail') h+=industryDetailView();
    else if(state.cfLookupSub==='alder-spend') h+=alderSpendSubView();
    else if(state.cfLookupSub==='alder-mix') h+=alderMixSubView();
    else if(FLAGS_ON&&state.cfLookupSub==='flags') h+=flagsSubView();
    else h+=donorsSubView();
    return h;
  }

  // The deliberate before-May-2011 view (E2a; string 6's target). Named per string 3,
  // explained per string 4, ranked by out-of-subject giving from the donor index's
  // separate accumulator -- never aggregated with any in-subject figure (PS-93 carve-out).
  // Rows are display-only: a pre-2011-only donor's profile shows in-subject zeros by
  // design, and hopping there from this view would read as the money vanishing.
  function pre2011SubView(){
    const idx=cfBuildDonorIndex().byDonor;
    const rows=[];
    idx.forEach((e,did)=>{
      if(e.pre>0){ const d=state.cf.donors[did]; rows.push({name:d?d.name:did,total:e.pre,count:e.preCount}); }
    });
    rows.sort((a,b)=>b.total-a.total);
    let h='<div class="ipg-section-h">Before 2011 (outside this tool\'s cycles)'
      +' <button class="ipg-cf-toggle" id="ipg-cf-pre2011-back" style="margin-left:8px;text-decoration:underline" aria-label="close">&#8592;</button></div>';
    h+='<div class="ipg-cf-meta">Contributions before the city council term seated in May 2011 are outside the cycles this tool covers.</div>';
    if(!rows.length) return h+'<div class="ipg-cf-empty">No contributions recorded.</div>';
    rows.forEach(r=>{
      h+='<div class="ipg-cf-meta" style="display:flex;justify-content:space-between;gap:12px">'
        +'<span>'+r.name+'</span><span><strong>'+fmtMoney(r.total)+'</strong> &middot; '
        +r.count+(r.count===1?' contribution':' contributions')+'</span></div>';
    });
    return h;
  }

  function donorsSubView(){
    if(state.cfPre2011View) return pre2011SubView();
    const types=['All','PAC','Individual','Aggregate','Corporation','Union','Other'];
    const industries=['All',...Object.keys(state.cf.industry_tags||{})];
    // Use the same flag set (and order) as the "Flag totals" tab — i.e. flags that
    // actually appear on donors with giving — instead of the full vocabulary, so the
    // dropdown and the Flag totals tab can never diverge.
    const flagTypes=['All',...cfFlagTotals().map(f=>f.flag)];
    let h='<div class="ipg-controls">';
    h+='<div class="ipg-field" style="flex:2 1 280px"><label>Search donors</label>'
      +'<input type="text" id="ipg-cf-search" placeholder="e.g. Realtors, CTU, JPMorgan" value="'+(state.cfSearch||'').replace(/"/g,'&quot;')+'" autocomplete="off"/></div>';
    h+='<div class="ipg-field"><label>Donor type</label><select id="ipg-cf-type-sel">';
    types.forEach(t=>h+='<option value="'+t+'"'+(state.cfTypeFilter===t?' selected':'')+'>'+t+'</option>');
    h+='</select></div>';
    h+='<div class="ipg-field"><label>Industry</label><select id="ipg-cf-ind-sel">';
    industries.forEach(t=>{
      const lbl=t==='All'?'All industries':(state.cf.industry_tags[t]?state.cf.industry_tags[t].label:t);
      h+='<option value="'+t+'"'+(state.cfIndustryFilter===t?' selected':'')+'>'+lbl+'</option>';
    });
    h+='</select></div>';
    if(FLAGS_ON){h+='<div class="ipg-field"><label>Flag</label><select id="ipg-cf-flag-sel">';
    flagTypes.forEach(t=>{
      const lbl=t==='All'?'All flags':(state.cf.flag_types[t]?state.cf.flag_types[t].label:t);
      h+='<option value="'+t+'"'+(state.cfFlagFilter===t?' selected':'')+'>'+lbl+'</option>';
    });
    h+='</select></div>';}
    h+='</div>';

    const list=cfAllParents({search:state.cfSearch,type:state.cfTypeFilter,industry:state.cfIndustryFilter,flag:state.cfFlagFilter});

    // Independent-expenditure committees ("political spenders") are not donors to a
    // campaign, so cfAllParents never returns them. Surface them here as their own
    // rows, ranked by independent spend, honouring the same filters. They open the
    // IE-committee detail (who they spent for/against + who funds them).
    const q=(state.cfSearch||'').toLowerCase();
    const ieRows=cfIESpenders().filter(s=>{
      if(state.cfTypeFilter!=='All' && state.cfTypeFilter!=='PAC') return false; // committee, PAC-like
      if(state.cfIndustryFilter!=='All' && !(s.industries||[]).includes(state.cfIndustryFilter)) return false;
      if(state.cfFlagFilter!=='All') return false; // IE committees don't carry donor flags
      if(q && !String(s.name||'').toLowerCase().includes(q)) return false;
      return s.total>0;
    }).map(s=>({_ie:true, id:s.committee_id, name:s.name, total:s.total,
                support:s.support, oppose:s.oppose, count:s.count, industries:s.industries}));

    // Merge donors + IE spenders into one ranking by dollar size.
    const merged=list.map(x=>({_ie:false, ...x})).concat(ieRows).sort((a,b)=>b.total-a.total);

    // Active-filter summary line
    let filtBits=[];
    if(state.cfTypeFilter!=='All') filtBits.push('type: '+state.cfTypeFilter);
    if(state.cfIndustryFilter!=='All') filtBits.push('industry: '+(state.cf.industry_tags[state.cfIndustryFilter]?state.cf.industry_tags[state.cfIndustryFilter].label:state.cfIndustryFilter));
    if(state.cfFlagFilter!=='All') filtBits.push('flag: '+(state.cf.flag_types[state.cfFlagFilter]?state.cf.flag_types[state.cfFlagFilter].label:state.cfFlagFilter));
    const filtSummary = filtBits.length
      ? ' <span style="color:#7d7264;font-weight:500">·</span> <span style="color:#7d7264">Filtered by '+filtBits.join(' + ')+'.</span>'
        +' <button class="ipg-cf-toggle" id="ipg-cf-clear-filters" style="margin-left:6px;text-decoration:underline">Clear filters</button>'
      : '';
    h+='<div class="ipg-cf-meta" style="margin-top:8px">Independent spending is money an outside group spends for or against a candidate without coordinating with the campaign. It is reported by that group, never added to what the candidate raised.</div>'+'<div class="ipg-cf-meta" style="margin-top:8px">'+merged.length+(merged.length===1?' result':' results')
      +(ieRows.length?' ('+ieRows.length+' independent-expenditure '+(ieRows.length===1?'committee':'committees')+')':'')+' matched.'+filtSummary
      +' <span style="color:#9a8e7e;display:block;margin-top:4px">Affiliated donors are combined into one group. Independent-expenditure committees (political spenders) appear here too, tagged <span class="ipg-cf-pac-tag">IE PAC</span>. Click any row to see its full footprint.</span></div>';
    // E4's list-level coverage statement (string 5) + the pointer to the deliberate
    // before-May-2011 view (string 6). Ship WITH the ranked-list scope, never after it:
    // donors who gave only before the covered cycles are absent from this list, and a
    // per-row label cannot explain an absence.
    h+='<div class="ipg-cf-meta" style="margin-top:6px">This tool covers contributions from the city council term seated in May 2011 onward. Donors who gave only before then are not listed.'
      +' <button class="ipg-cf-toggle" id="ipg-cf-pre2011" style="text-decoration:underline">See contributions before May 2011</button></div>';

    if(!merged.length) return h+'<div class="ipg-cf-empty">No donors or spenders match these filters.</div>';
    const showN=state.cfShowAllLookup?merged.length:Math.min(25,merged.length);
    h+=cfTimeframeLine()+cfColHead('Donor')+'<div class="ipg-cf-disclose">'+CF_DISCLOSE+'</div>';
    for(let i=0;i<showN;i++){
      const x=merged[i];
      if(x._ie){
        const sub=[];
        sub.push(fmtMoney(x.support)+' for');
        sub.push(fmtMoney(x.oppose)+' against');
        sub.push(x.count+(x.count===1?' expenditure':' expenditures'));
        const chips=(x.industries||[]).map(k=>{const m=state.cf.industry_tags[k]||{label:k,color:'#cfc5b5'};return '<span class="ipg-cf-chip" style="background:'+m.color+';color:'+readableText(m.color)+'">'+m.label+'</span>';}).join('');
        h+='<div class="ipg-cf-row ipg-cf-row3 ipg-cf-ie-clickable" data-ie-id="'+relEscAttr(x.id)+'">'
          +'<div><div class="name">'+relEsc(x.name)+' <span class="ipg-cf-pac-tag">IE PAC</span></div>'
          +'<div class="sub">Independent spending \u00b7 '+sub.join(' \u00b7 ')+'</div>'
          +'<div class="ipg-cf-tags">'+chips+'</div>'
          +'</div>'
          +'<div class="ipg-cf-amt3"><div class="v"></div><div class="v"></div><div class="v tot">'+fmtMoney(x.total)+'<span class="spent">spent</span></div></div></div>';
      } else {
        const sub=[];
        if(x.members>1) sub.push(x.members+' entities');
        sub.push(x.committees+(x.committees===1?' committee':' committees'));
        sub.push(x.count+(x.count===1?' contribution':' contributions'));
        h+='<div class="ipg-cf-row ipg-cf-row3 ipg-cf-clickable" data-donor-id="'+x.id+'">'
          +'<div><div class="name">'+x.name
          +(x.members>1?' <span class="ipg-cf-rollup-pill">rollup</span>':'')+'</div>'
          +'<div class="sub">'+sub.join(' \u00b7 ')+'</div>'
          +'<div class="ipg-cf-tags">'+renderIndustryChips(x.donor,{compact:true})+(cfOwnCommittee().givers.has(x.id)?OWN_GIVER:'')+cfLoanChip(cfLoans().byParent.get(x.id)||0,x.total)+'</div>'   // M5 (OC-V2); M2
          +'</div>'
          +cfAmt3(x.direct,x.independent,x.total)+'</div>';
      }
    }
    if(merged.length>25){
      h+='<button class="ipg-cf-toggle" id="ipg-cf-lookup-toggle">'
        +(state.cfShowAllLookup?'Show top 25 only \u2191':'Show all '+merged.length+' results \u2193')+'</button>';
    }
    return h;
  }

  // Political Spend — "Spend by alder": each ward's race ranked by total money,
  // split into direct contributions + independent support/opposition. Reads the
  // precomputed rollups.by_alder (independent segments stay empty until IE lands).
  function alderSpendSubView(){
    const R=(state.cf.rollups&&state.cf.rollups.by_alder)||{};
    const cyc=state.cfSpendCycle||'all';
    const wardName={}; (state.cf.alders||[]).forEach(a=>{wardName[String(a.ward)]=a.name;});
    Object.values(state.cf.committees||{}).forEach(c=>{ if(c&&c.ward!=null&&c.alder_name&&!wardName[String(c.ward)]) wardName[String(c.ward)]=(alderByWard(c.ward)?.name)||c.alder_name; /* D13: roster name first */ });
    const pick=o=> !o?{}:(cyc==='all'?(o.all||{}):((o.by_cycle&&o.by_cycle[cyc])||{}));
    const rows=Object.keys(R).map(w=>{
      const v=pick(R[w]); const direct=v.direct||0, sup=v.ie_support||0, opp=v.ie_oppose||0;
      return {ward:w, name:wardName[w]||('Ward '+w), direct:direct, sup:sup, opp:opp};
    }).filter(r=>r.direct||r.sup||r.opp).sort((a,b)=>b.direct-a.direct);
    const anyIE=rows.some(r=>r.sup||r.opp);
    const maxDirect=Math.max(1,...rows.map(r=>r.direct));
    const maxIE=Math.max(1,...rows.map(r=>Math.max(r.sup,r.opp)));
    const cycles=state.cf.cycles||{};
    let h='<div class="ipg-controls"><div class="ipg-field"><label>Cycle</label><select id="ipg-spend-cycle">';
    h+='<option value="all"'+(cyc==='all'?' selected':'')+'>All cycles</option>';
    sortCycles(Object.keys(cycles)).forEach(k=>{ h+='<option value="'+k+'"'+(cyc===k?' selected':'')+'>'+(cycles[k].label||k)+'</option>'; });
    h+='</select></div></div>';
    h+='<div class="ipg-cf-meta" style="margin-top:8px">Money in each ward\u2019s council race, shown as <strong>three separate streams</strong> \u2014 direct contributions to the alder\u2019s committee'+(anyIE?', plus independent spending <strong>for</strong> and <strong>against</strong> them':'')+'.'
      +(anyIE?' Opposition spending is made <em>against</em> a candidate, so the three streams are shown separately and never added together.':'')
      +' <span style="color:#9a8e7e;display:block;margin-top:4px">Ranked by direct fundraising (shown at right). Click a ward to open that alder\u2019s full profile. Independent spending is made without coordinating with the candidate; correlation is not causation.</span></div>';
    if(!rows.length) return h+'<div class="ipg-cf-empty">No spending data for this cycle.</div>';
    if(anyIE){
      h+='<div class="ipg-cf-meta" style="margin:8px 0;padding:9px 11px;background:#f6f1e9;border-radius:8px;font-size:.85em;color:#6a5d4e"><strong>How to read the bars:</strong> Each stream has its own scale \u2014 direct bars are sized against the top-fundraising ward, independent-spending bars against the ward with the most independent spending. Compare bar <em>length</em> only within the same stream; the dollar amount on each bar gives its true size.</div>';
      h+='<div class="ipg-cf-meta" style="margin:0 0 8px;font-size:.85em">'
        +'<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--teal);vertical-align:-1px;margin-right:4px"></span>direct &nbsp; '
        +'<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#3f9d78;vertical-align:-1px;margin-right:4px"></span>independent \u2014 for &nbsp; '
        +'<span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#c0563a;vertical-align:-1px;margin-right:4px"></span>independent \u2014 against</div>';
    }
    const barTrack=(frac,color,amt)=>{
      const w=Math.max(amt>0?2:0, Math.min(100, frac*100)).toFixed(2);
      return '<span style="flex:1 1 auto;height:8px;border-radius:4px;background:#ece7df;overflow:hidden;max-width:340px"><span style="display:block;height:100%;width:'+w+'%;background:'+color+'"></span></span>';
    };
    const barLine=(lab,frac,color,amt)=> '<div style="display:flex;align-items:center;gap:8px;margin:5px 0 0">'
        +'<span style="flex:0 0 132px;font-size:11.5px;color:#6a5d4e">'+lab+'</span>'
        +barTrack(frac,color,amt)
        +'<span style="flex:0 0 auto;font-size:11.5px;color:#6a5d4e;font-variant-numeric:tabular-nums">'+fmtMoney(amt)+'</span></div>';
    rows.forEach(r=>{
      h+='<div class="ipg-cf-row ipg-cf-clickable ipg-alder-spend-row" data-ward="'+r.ward+'">'
        +'<div style="flex:1 1 auto;min-width:0">'
        +'<div class="name">Ward '+r.ward+' \u00b7 '+r.name+'</div>'
        +barLine('Direct contributions', r.direct/maxDirect, 'var(--teal)', r.direct)
        +((r.sup||r.opp)
            ? (r.sup?barLine('Independent \u2014 for', r.sup/maxIE, '#3f9d78', r.sup):'')
              +(r.opp?barLine('Independent \u2014 against', r.opp/maxIE, '#c0563a', r.opp):'')
            : '<div style="font-size:11.5px;color:#9a8e7e;margin:5px 0 0">No independent spending recorded.</div>')
        +'</div>'
        +'<div class="amount">'+fmtMoney(r.direct)+'</div></div>';
    });
    return h;
  }

  function industriesSubView(){
    const inds=cfIndustryTotals();
    let h='<div class="ipg-cf-meta" style="margin:8px 0 16px">Industries ranked by total dollars given across all committees in the dataset. '
      +'<span style="color:#9a8e7e">Click an industry to see who its donors are and which alders they\u2019ve funded.</span></div>';
    if(!inds.length) return h+'<div class="ipg-cf-empty">No industry data yet.</div>';
    h+=cfTimeframeLine();

    // Dollar-bill visualization: horizontal stacked bar where each segment is one
    // industry, width proportional to its share of total. Hover shows label;
    // segments wide enough also show inline label.
    const grandTotal = inds.reduce((s,x)=>s+x.total, 0);
    // PS-139: the headline is the money actually given, each countable row once. grandTotal (the
    // bar's denominator) sums the industries, and a donor with several tags counts in each of them,
    // so it is larger; the copy says which figure the widths and percentages are shares of.
    let givenTotal=0;
    state.cf.contributions.forEach(c=>{ if(cfCountable(c)&&state.cf.donors[c.donor_id]) givenTotal+=c.amount; });
    if(grandTotal > 0){
      h+='<div class="ipg-cf-meta" style="margin:18px 0 6px;color:var(--ink);font-weight:600">Where each dollar comes from</div>';
      h+='<div class="ipg-cf-meta" style="margin:0 0 12px;color:#7d7264;font-size:12.5px">Total given across all committees in this data: <strong>'+fmtMoney(givenTotal)+'</strong>. '
        +'Each segment below is one industry; its width is that industry\u2019s share of '+fmtMoney(grandTotal)+', the sum of every industry\u2019s total. That sum is larger than the total given because a donor with several industry tags counts in each of them.</div>';
      h+=renderDollarBar(inds, {clickAction:'industry-detail', legend:true});
    }

    // The ranked-list section header
    h+='<div class="ipg-section-h" style="margin-top:24px">Industry breakdown</div>';
    h+='<div class="ipg-cf-disclose">'+CF_DISCLOSE+'</div>'+cfColHead('Industry');

    inds.forEach(x=>{
      const meta=state.cf.industry_tags[x.industry]||{label:x.industry,color:'#cfc5b5'};
      const pct = grandTotal > 0 ? (x.total / grandTotal) * 100 : 0;
      h+='<div class="ipg-cf-row ipg-cf-row3 ipg-cf-clickable ipg-cf-industry-row" data-industry="'+x.industry+'">'
        +'<div><div class="name">'+meta.label+'</div>'
        +'<div class="sub">'+x.donorCount+(x.donorCount===1?' donor':' donors')+' \u00b7 funded '+x.committeeCount+(x.committeeCount===1?' committee':' committees')
        +(pct ? ' \u00b7 <strong>'+(pct>=1?Math.round(pct):pct.toFixed(1))+'% of the industry sum</strong>' : '')+'</div>'
        +'<div class="ipg-cf-tags"><span class="ipg-cf-chip" style="background:'+meta.color+';color:'+readableText(meta.color)+'">'+meta.label+'</span></div>'
        +'</div>'
        +cfAmt3(x.direct,x.independent,x.total)+'</div>';
    });
    return h;
  }

  // -----------------------------------------------------------
  // Industry detail view: drill into one industry to see donors
  // AND the committees those donors funded.
  // -----------------------------------------------------------
  function industryDetailView(){
    const ind = state.cfIndustryDetail;
    if(!ind) return '<div class="ipg-cf-empty">No industry selected.</div>';
    const meta=state.cf.industry_tags[ind]||{label:ind,color:'#cfc5b5'};

    // Find all donors in this industry
    const donorsInIndustry = Object.values(state.cf.donors).filter(d => donorIndustries(d).includes(ind));
    const donorIds = new Set(donorsInIndustry.map(d => d.id));

    // All contributions from these donors
    const contribs = state.cf.contributions.filter(c => donorIds.has(c.donor_id) && cfCountable(c));
    const totalAmount = contribs.reduce((s,c)=>s+c.amount, 0);

    // Group contributions by committee
    const byCommittee = new Map();
    contribs.forEach(c => {
      if(!byCommittee.has(c.committee_id)) byCommittee.set(c.committee_id, {total:0, count:0, donors:new Set()});
      const e = byCommittee.get(c.committee_id);
      e.total += c.amount;
      e.count += 1;
      e.donors.add(c.donor_id);
    });
    const committeeRows = Array.from(byCommittee.entries())
      .map(([cmt_id, e]) => ({cmt_id, ...e, donorCount: e.donors.size}))
      .sort((a,b) => b.total - a.total);

    // Donor totals (within this industry)
    const donorTotals = donorsInIndustry.map(d => {
      const ds = contribs.filter(c => c.donor_id === d.id);
      return {donor:d, total: ds.reduce((s,c)=>s+c.amount,0), count: ds.length};
    }).filter(x => x.total > 0).sort((a,b)=>b.total-a.total);

    let h = '';
    // Header with back button
    h += '<button class="ipg-cf-toggle" id="ipg-industry-back" style="margin-bottom:14px">\u2190 Back to all industries</button>';
    h += '<div style="margin-bottom:18px">'
      + '<span class="ipg-cf-chip" style="background:'+meta.color+';color:'+readableText(meta.color)+';font-size:13px;padding:6px 14px">'+meta.label+'</span>'
      + '</div>';

    // Top-line stats card row
    h += '<div class="ipg-cf-summary" style="margin-bottom:18px">';
    h += '<div class="ipg-stat ipg-stat-cash"><div class="num">'+fmtMoney(totalAmount)+'</div><div class="lab">Total Raised</div></div>';
    h += '<div class="ipg-stat"><div class="num">'+donorTotals.length+'</div><div class="lab">Donors</div></div>';
    h += '<div class="ipg-stat"><div class="num">'+committeeRows.length+'</div><div class="lab">Committees Funded</div></div>';
    h += '<div class="ipg-stat"><div class="num">'+contribs.length+'</div><div class="lab">Contributions</div></div>';
    h += '</div>';

    // Committees this industry funded (the new accountability view)
    h += '<div class="ipg-section-h">Where this industry\u2019s money went</div>';
    h += '<div class="ipg-cf-meta" style="margin-bottom:12px;color:#7d7264">Alders ranked by how much they received from '+meta.label.toLowerCase()+' donors. Click an alder to see their full profile.</div>';
    if(!committeeRows.length){
      h += '<div class="ipg-cf-empty">No committees funded by this industry yet.</div>';
    } else {
      committeeRows.forEach(row => {
        const cmt = state.cf.committees[row.cmt_id];
        if(!cmt) return;
        const pct = totalAmount > 0 ? (row.total / totalAmount) * 100 : 0;
        const pctStr = pct ? ' \u00b7 <strong>'+(pct>=1?Math.round(pct):pct.toFixed(1))+'% of '+meta.label.toLowerCase()+' money</strong>' : '';
        const countStr = row.count+(row.count===1?' contribution':' contributions')+' from '+row.donorCount+(row.donorCount===1?' donor':' donors')+pctStr;
        const isWardRow=(cmt.ward!=null && cmt.type==='candidate');
        if(isWardRow){
          const ward=cmt.ward;
          const alderName = alderByWard(ward)?.name || cmt.alder_name || ('Ward '+ward);   // D13: roster name first
          h += '<div class="ipg-cf-row ipg-cf-clickable ipg-cf-committee-row" data-ward="'+ward+'">'
            + '<div><div class="name">Ward '+ward+' \u2014 '+relEsc(alderName)+'</div>'
            + '<div class="sub">'+countStr+'</div></div>'
            + '<div class="amount">'+fmtMoney(row.total)+'</div></div>';
        } else {
          const cmName=relEsc(cmt.committee_name||cmt.name||'Political committee');
          const isIE=(cmt.type==='independent_expenditure');
          const tag='<span class="ipg-cf-pac-tag">'+(isIE?'IE PAC':'PAC')+'</span>';
          if(isIE){
            h += '<div class="ipg-cf-row ipg-cf-pac-recipient ipg-cf-ie-clickable" data-ie-id="'+relEscAttr(row.cmt_id)+'">'
              + '<div><div class="name"><span class="ipg-cf-paclink">'+cmName+'</span> '+tag+'</div>'
              + '<div class="sub">Independent-expenditure committee \u00b7 '+countStr+'</div></div>'
              + '<div class="amount">'+fmtMoney(row.total)+'</div></div>';
          } else {
            const intId=(cmt.donor_id && state.cf.donors[cmt.donor_id])?cmt.donor_id:null;
            const extUrl=(!intId && cmt.sbe_committee_id)?('https://illinoissunshine.org/committees/'+encodeURIComponent(cmt.sbe_committee_id)+'/'):null;
            let nameHtml;
            if(intId){ nameHtml='<span class="ipg-cf-paclink">'+cmName+'</span>'; }
            else if(extUrl){ nameHtml='<a class="ipg-cf-paclink" href="'+extUrl+'" target="_blank" rel="noopener">'+cmName+' \u2197</a>'; }
            else { nameHtml=cmName; }
            const cls='ipg-cf-row ipg-cf-pac-recipient'+(intId?' ipg-cf-clickable':'');
            const dataAttr=intId?(' data-donor-id="'+relEscAttr(intId)+'"'):'';
            h += '<div class="'+cls+'"'+dataAttr+'>'
              + '<div><div class="name">'+nameHtml+' '+tag+'</div>'
              + '<div class="sub">Political committee \u00b7 '+countStr+'</div></div>'
              + '<div class="amount">'+fmtMoney(row.total)+'</div></div>';
          }
        }
      });
    }

    // Donors in this industry
    h += '<div class="ipg-section-h" style="margin-top:28px">Donors in this category</div>';
    h += '<div class="ipg-cf-meta" style="margin-bottom:12px;color:#7d7264">Click a donor row to see their full footprint across the Council.</div>';
    if(!donorTotals.length){
      h += '<div class="ipg-cf-empty">No donors yet.</div>';
    } else {
      donorTotals.slice(0,25).forEach(({donor, total, count})=>{
        h += '<div class="ipg-cf-row ipg-cf-clickable" data-donor-id="'+donor.id+'">'
          + '<div><div class="name">'+donor.name+'</div>'
          + '<div class="sub">'+count+(count===1?' contribution':' contributions')+'</div>'
          + '<div class="ipg-cf-tags">'+renderIndustryChips(donor,{compact:true})+(cfOwnCommittee().givers.has(donor.id)?OWN_GIVER:'')+cfLoanChip(cfLoans().byDonor.get(donor.id)||0,total)+'</div></div>'   // M5 (OC-V2); M2
          + '<div class="amount">'+fmtMoney(total)+'</div></div>';
      });
      if(donorTotals.length > 25){
        h += '<div class="ipg-cf-meta" style="margin-top:10px;color:#9a8e7e">Showing top 25 of '+donorTotals.length+' donors. '
          + '<button class="ipg-cf-toggle" id="ipg-industry-see-all" style="margin-left:8px;text-decoration:underline">See all in Browse Donors \u2192</button></div>';
      }
    }
    return h;
  }

  // -----------------------------------------------------------
  // "Industries by Alder" sub-view
  // -----------------------------------------------------------
  // For each alder with campaign data, show a normalized stacked bar of their
  // industry mix. Side-by-side comparison reveals patterns: progressive caucus
  // with heavy labor bands, moderates with heavy real-estate, etc.
  function alderMixSubView(){
    if(!state.cf || !state.cf.committees) return '<div class="ipg-cf-empty">No data loaded.</div>';

    let h = '<div class="ipg-cf-meta" style="margin:8px 0 16px">Where each alder\u2019s <strong>direct contributions</strong> come from, by industry, shown as a 100% bar \u2014 independent spending is not included here. '
      + '<span style="color:#9a8e7e">Bars sorted by ward. Click any bar to see that alder\u2019s full profile.</span></div>';

    // Build a list of (ward, committee_id, total, inds) for every alder with contribs
    const rows = [];
    Object.values(state.cf.committees).forEach(cm => {
      const ward = cm.ward;
      if(!ward) return;
      const inds = cfIndustryTotalsForCommittee(cm.id);
      const total = inds.reduce((s,x)=>s+x.total, 0);
      if(total <= 0) return;
      const alder = alderByWard(ward);
      rows.push({
        ward,
        cm_id: cm.id,
        alder_name: (alder && alder.name) || cm.alder_name || ('Ward '+ward),   // D13: roster name first
        total,
        inds,
        data_quality: cm.data_quality,
      });
    });
    rows.sort((a,b) => a.ward - b.ward);

    if(!rows.length) return h + '<div class="ipg-cf-empty">No campaign-finance data yet.</div>';

    rows.forEach(row => {
      const badge = row.data_quality === 'REAL'
        ? '<span class="ipg-mix-badge ipg-mix-real">Verified</span>'
        : '<span class="ipg-mix-badge ipg-mix-demo">Demo</span>';
      h += '<div class="ipg-mix-row ipg-cf-clickable" data-ward="'+row.ward+'">'
        + '<div class="ipg-mix-head">'
        + '<div class="ipg-mix-name"><strong>Ward '+row.ward+'</strong> \u2014 '+row.alder_name+' '+badge+'</div>'
        + '<div class="ipg-mix-amt">'+fmtMoney(row.total)+'</div>'
        + '</div>'
        + renderDollarBar(row.inds, {clickAction:'none', inlineLabelPct:12})
        + '</div>';
    });
    return h;
  }

  function flagsSubView(){
    const flags=cfFlagTotals();
    let h='<div class="ipg-cf-meta" style="margin:8px 0 16px">Flags ranked by total dollars given by donors carrying that flag. '
      +'<span style="color:#9a8e7e">Flags are sourced editorial assertions about giving patterns or alignments (e.g., AIPAC-affiliated giving, funded BCH opposition). '
      +'Click a flag to filter the donor list to everyone carrying it.</span></div>';
    if(!flags.length) return h+'<div class="ipg-cf-empty">No flagged donors yet. Editors add flags via the Donor Overrides sheet.</div>';
    h+=cfTimeframeLine()+cfColHead('Flag');
    flags.forEach(x=>{
      const meta=state.cf.flag_types[x.flag]||{label:x.flag,severity:'watch'};
      // String 7 (HALT-DUES, ratified): the dues-disclosure flag's structural zero explains
      // itself -- the row stays rendered (PS-95's flag clause), its amount cell carries the
      // ratified line instead of a bare figure.
      const amt=(x.flag==='pac_dues_funding'&&x.total===0)
        ?'<div class="ipg-cf-amt3"><div class="note">$0 &mdash; dues transfers are excluded from all totals</div></div>'
        :cfAmt3(x.direct,x.independent,x.total);
      h+='<div class="ipg-cf-row ipg-cf-row3 ipg-cf-clickable ipg-cf-flag-row" data-flag="'+x.flag+'">'
        +'<div><div class="name">'+meta.label+'</div>'
        +'<div class="sub">'+x.donorCount+(x.donorCount===1?' donor':' donors')+' &middot; funded '+x.committeeCount+(x.committeeCount===1?' committee':' committees')+'</div>'
        +'<div class="ipg-cf-tags"><span class="ipg-cf-flag sev-'+meta.severity+'"><span>'+meta.label+'</span></span></div>'
        +'</div>'
        +amt+'</div>';
    });
    return h;
  }

  // ============================================================
  // ROLLUPS — donor families (parent + members) for display
  // ============================================================
  // Consumes the donor_clusters shape written by sync_overrides.py:
  //   donor_clusters[cid] = {name, relationship, canonical_id,
  //                          members:[ids], roles:{id:role}, ...}
  // Dollars are computed from the embed's own contribution index (cfDonorTotals)
  // so they match the rest of the tool and degrade gracefully if the precomputed
  // totals aren't present. If donor_clusters is absent (pipeline not run yet),
  // every function no-ops and the modal renders exactly as before.
  function cfBuildClusterIndex(){
    if(state._cfClusterIndex) return state._cfClusterIndex;
    const byDonor=new Map();
    const clusters=(state.cf&&state.cf.donor_clusters)||{};
    Object.keys(clusters).forEach(cid=>{
      const c=clusters[cid];
      (c.members||[]).forEach(m=>{
        const mid=(typeof m==='string')?m:(m&&m.id);
        if(mid&&!byDonor.has(mid)) byDonor.set(mid,cid);
      });
    });
    state._cfClusterIndex={byDonor,clusters};
    return state._cfClusterIndex;
  }
  function cfClusterForDonor(donorId){
    const idx=cfBuildClusterIndex();
    const cid=idx.byDonor.get(donorId);
    if(!cid) return null;
    const c=idx.clusters[cid];
    return c?Object.assign({cid:cid},c):null;
  }
  function cfClusterMemberIds(cluster){
    return (cluster.members||[]).map(m=>typeof m==='string'?m:(m&&m.id)).filter(Boolean);
  }
  function cfClusterRole(cluster,memberId){
    if(cluster.canonical_id===memberId) return 'parent';
    if(cluster.roles&&cluster.roles[memberId]) return cluster.roles[memberId];
    const arr=cluster.members||[];
    for(let i=0;i<arr.length;i++){ const m=arr[i]; if(m&&typeof m==='object'&&m.id===memberId&&m.role) return m.role; }
    return 'related';
  }
  function cfRoleLabel(r){
    return ({parent:'Parent','alt-name':'Alternate name','affiliated-pac':'Affiliated PAC',subsidiary:'Subsidiary',related:'Related'})[r]||r;
  }
  function cfRollupTotals(cluster){
    const ids=cfClusterMemberIds(cluster);
    let total=0;
    const members=ids.map(id=>{
      const d=state.cf.donors[id];
      const t=cfDonorTotals(id);
      const amt=t?t.total:0;
      total+=amt;
      return {id:id,donor:d,name:d?d.name:id,role:cfClusterRole(cluster,id),amount:amt};
    });
    members.sort((a,b)=>{
      if(a.role==='parent'&&b.role!=='parent') return -1;
      if(b.role==='parent'&&a.role!=='parent') return 1;
      return b.amount-a.amount;
    });
    return {total:total,members:members};
  }
  // Rollup panel for the donor modal. Parent -> family total + breakdown;
  // child -> a banner linking up to the parent. Returns '' when not in a rollup.
  function rollupPanelHtml(donorId){
    const cluster=cfClusterForDonor(donorId);
    if(!cluster) return '';
    const ids=cfClusterMemberIds(cluster);
    if(ids.length<2) return '';
    const roll=cfRollupTotals(cluster);
    const parentId=cluster.canonical_id||(roll.members[0]&&roll.members[0].id);
    const isParent=(donorId===parentId);
    const rel=cluster.relationship||'affiliated entities';
    const parentName=((state.cf.donors[parentId]||{}).name)||cluster.name||'parent';
    if(isParent){
      let h='<div class="ipg-rollup">'
        +'<div class="ipg-rollup-kicker">Rollup \u00b7 '+relEsc(rel)+'</div>'
        +'<div class="ipg-rollup-total">'+fmtMoney(roll.total)+'</div>'
        +'<div class="ipg-rollup-sub">combined across '+roll.members.length+' affiliated '+(roll.members.length===1?'entity':'entities')+'</div>'
        +'<details class="ipg-rollup-details"'+(roll.members.length<=6?' open':'')+'>'
        +'<summary>Show the '+roll.members.length+' entities in this rollup</summary>';
      roll.members.forEach(m=>{
        h+='<div class="ipg-rollup-member ipg-cf-clickable" data-donor-id="'+relEscAttr(m.id)+'">'
          +'<div><span class="ipg-rollup-name">'+relEsc(m.name)+'</span> '
          +'<span class="ipg-rollup-role role-'+m.role+'">'+cfRoleLabel(m.role)+'</span></div>'
          +'<div class="ipg-rollup-amt">'+fmtMoney(m.amount)+'</div></div>';
      });
      h+='<div class="ipg-rollup-note">Each entity stays a distinct, source-traceable donor; the total is their sum, not a merged record.</div>'
        +'</details></div>';
      return h;
    }
    const myRole=cfClusterRole(cluster,donorId);
    return '<div class="ipg-rollup ipg-rollup-child">'
      +'<div class="ipg-rollup-kicker">Part of a rollup</div>'
      +'<div class="ipg-rollup-childline">This entity '
      +'<span class="ipg-rollup-role role-'+myRole+'">'+cfRoleLabel(myRole)+'</span> '
      +'rolls up into <button class="ipg-rollup-link ipg-cf-clickable" data-donor-id="'+relEscAttr(parentId)+'"><strong>'+relEsc(parentName)+'</strong></button>, '
      +'which gave <strong>'+fmtMoney(roll.total)+'</strong> across '+roll.members.length+' affiliated entities.</div>'
      +'</div>';
  }

  // ============================================================
  // STAGE 2 — DONOR DETAIL MODAL
  // ============================================================
  function renderModal(){
    // Remove any existing modal node first
    const existing=document.getElementById('ipg-modal-overlay');
    if(existing) existing.remove();
    if(!state.cfModalDonorId || !state.cf) return;
    const donor=state.cf.donors[state.cfModalDonorId];
    if(!donor){ state.cfModalDonorId=null; return; }
    // Rollup scope: landing on a rollup parent shows the WHOLE family's giving
    // (every entity's recipients, summed per committee). Drilling into a single
    // entity (state.cfModalAggregate===false) shows just that entity's giving.
    const _cluster=cfClusterForDonor(donor.id);
    const _memberIds=_cluster?cfClusterMemberIds(_cluster):[];
    const _isParentRollup=!!(_cluster && _cluster.canonical_id===donor.id && _memberIds.length>=2);
    const aggregate=_isParentRollup && state.cfModalAggregate!==false;
    let totals, recipients;
    if(aggregate){
      recipients=cfAggregateRecipients(_memberIds);
      const fam=cfRollupTotals(_cluster);
      const cyc=new Set(); recipients.forEach(r=>r.cycles.forEach(c=>cyc.add(c)));
      totals={total:fam.total, committeeCount:recipients.length,
              contribCount:recipients.reduce((s,r)=>s+r.count,0), cycles:[...cyc].sort()};
    } else {
      totals=cfDonorTotals(donor.id);
      recipients=cfDonorRecipients(donor.id);
    }

    let h='<div class="ipg-modal-overlay" id="ipg-modal-overlay"><div class="ipg-modal" role="dialog" aria-modal="true">'
      +'<button class="ipg-modal-close" id="ipg-modal-close" aria-label="Close">×</button>'
      +'<div class="ipg-modal-head">'
      +'<div class="ipg-modal-kicker">Donor profile</div>'
      +'<div class="ipg-modal-name serif">'+donor.name+'</div>'
      +'<div class="ipg-modal-meta">'
      +renderIndustryChips(donor)
      +' <span class="ipg-modal-type">'+donor.type+'</span>'
      +(donor.city?' <span class="ipg-modal-city">· '+donor.city+'</span>':'')
      +(donor.occupation?' <span class="ipg-modal-city">· '+donor.occupation+'</span>':'')
      +(donor.employer?' <span class="ipg-modal-city">· '+donor.employer+'</span>':'')
      +'</div>';

    // Flags if any
    if(FLAGS_ON&&donor.flags && donor.flags.length){
      h+='<div class="ipg-modal-flags">';
      donor.flags.forEach(f=>{
        const ft=state.cf.flag_types[f.type]; if(!ft) return;
        const inner=f.source_url
          ?'<a href="'+f.source_url+'" target="_blank" rel="noopener" title="'+(f.note||'')+'">'+ft.label+' ↗</a>'
          :'<span title="'+(f.note||'')+'">'+ft.label+'</span>';
        h+='<span class="ipg-cf-flag sev-'+ft.severity+'">'+inner+'</span>';
      });
      h+='</div>';
    }
    h+='</div>'; // /modal-head

    // Rollup context (donor family): family total + breakdown, or child banner.
    h+=rollupPanelHtml(donor.id);

    // Summary stats. The total's basis label is string 1 (PS-93: a non-window figure
    // states what it covers); a donor whose giving is entirely out-of-subject renders
    // the ratified empty state (string 2) instead of an unexplained zero.
    if(totals){
      h+='<div class="ipg-modal-summary">';
      h+=stat(fmtMoney(totals.total),'Total since the 2011 city council term',true);
      h+=stat(totals.committeeCount.toLocaleString(),'Committees funded');
      h+=stat(totals.contribCount.toLocaleString(),'Contributions');
      h+=stat(totals.cycles.join(' · '),'Cycles');
      h+='</div>';
      if(!totals.contribCount && totals.preCount)
        h+='<div class="ipg-cf-meta">No contributions in the cycles this tool covers.</div>';
    }

    // Recipient list
    h+='<div class="ipg-section-h" style="margin-top:18px">Recipients across the Council'+(aggregate?' <span style="font-weight:400;color:#9a8e7e;font-size:.8em">· combined across all '+_memberIds.length+' entities</span>':'')+'</div>';
    if(aggregate){ h+='<div class="ipg-cf-meta" style="margin:-4px 0 10px;color:#9a8e7e;font-size:12px">Every recipient this rollup gave to, summed across its entities. Click an entity in the rollup above to see just its giving.</div>'; }
    if(!recipients.length){
      h+='<div class="ipg-cf-empty">No contributions recorded.</div>';
    } else {
      recipients.forEach(r=>{
        const cm=state.cf.committees[r.committee_id];
        if(!cm) return;
        const cycleList=sortCycles(Array.from(r.cycles)).join(', ');
        const countStr=r.count+(r.count===1?' contribution':' contributions')+' · cycles: '+cycleList;
        const isWardRow=(cm.ward!=null && cm.type==='candidate');
        if(isWardRow){
          h+='<div class="ipg-cf-row ipg-cf-clickable ipg-cf-recipient" data-ward="'+cm.ward+'">'
            +'<div><div class="name">Ward '+cm.ward+' \u2014 '+relEsc(alderByWard(cm.ward)?.name||cm.alder_name||'')+'</div>'   // D13: roster name first
            +'<div class="sub">'+relEsc(cm.committee_name||'Committee')+' · '+countStr+'</div>'
            +(function(){   // M5 (OC-V3); M2: the loan chip, summed over the entities this profile shows
               const ids=aggregate?_memberIds:[donor.id]; let ln=0; ids.forEach(id=>{ ln+=cfLoans().byPair.get(r.committee_id+'|'+id)||0; });
               const chips=(cfOwnCommittee().pairs.has(r.committee_id+'|'+donor.id)?OWN_ROW:'')+cfLoanChip(ln,r.total);
               return chips?'<div class="ipg-cf-tags">'+chips+'</div>':'';
             })()
            +'</div>'
            +'<div class="amount">'+fmtMoney(r.total)+'</div></div>';
        } else {
          // Recipient is a political / independent-expenditure committee, not a
          // ward-mapped alder committee — render its name (not "Ward null"), tag it.
          const cmName=relEsc(cm.committee_name||cm.name||'Political committee');
          const isIE=(cm.type==='independent_expenditure');
          const tag='<span class="ipg-cf-pac-tag">'+(isIE?'IE PAC':'PAC')+'</span>';
          if(isIE){
            // IE committees open their own in-tool detail (spend for/against + funders).
            h+='<div class="ipg-cf-row ipg-cf-pac-recipient ipg-cf-ie-clickable" data-ie-id="'+relEscAttr(r.committee_id)+'">'
              +'<div><div class="name"><span class="ipg-cf-paclink">'+cmName+'</span> '+tag+'</div>'
              +'<div class="sub">Independent-expenditure committee \u00b7 '+countStr+'</div>'
              +'</div>'
              +'<div class="amount">'+fmtMoney(r.total)+'</div></div>';
          } else {
            const intId=(cm.donor_id && state.cf.donors[cm.donor_id])?cm.donor_id:null;
            const extUrl=(!intId && cm.sbe_committee_id)?('https://illinoissunshine.org/committees/'+encodeURIComponent(cm.sbe_committee_id)+'/'):null;
            let nameHtml;
            if(intId){ nameHtml='<span class="ipg-cf-paclink">'+cmName+'</span>'; }
            else if(extUrl){ nameHtml='<a class="ipg-cf-paclink" href="'+extUrl+'" target="_blank" rel="noopener">'+cmName+' \u2197</a>'; }
            else { nameHtml=cmName; }
            const cls='ipg-cf-row ipg-cf-pac-recipient'+(intId?' ipg-cf-clickable':'');
            const dataAttr=intId?(' data-donor-id="'+relEscAttr(intId)+'"'):'';
            h+='<div class="'+cls+'"'+dataAttr+'>'
              +'<div><div class="name">'+nameHtml+' '+tag+'</div>'
              +'<div class="sub">Political committee \u00b7 '+countStr+'</div>'
              +'</div>'
              +'<div class="amount">'+fmtMoney(r.total)+'</div></div>';
          }
        }
      });
    }

    h+='<div class="ipg-modal-foot">Press Esc, click outside, or use × to close.</div>';
    h+='</div></div>'; // /modal /overlay
    document.body.insertAdjacentHTML('beforeend',h);
    wireModal();
  }

  function wireModal(){
    const ov=document.getElementById('ipg-modal-overlay'); if(!ov) return;
    const closeFn=()=>{ state.cfModalDonorId=null; const e=document.getElementById('ipg-modal-overlay'); if(e) e.remove(); document.removeEventListener('keydown',escFn); };
    const escFn=e=>{ if(e.key==='Escape') closeFn(); };
    document.addEventListener('keydown',escFn);
    ov.addEventListener('click',e=>{ if(e.target===ov) closeFn(); });
    const closeBtn=document.getElementById('ipg-modal-close');
    if(closeBtn) closeBtn.onclick=closeFn;
    // Recipient rows: jump to that alder's view
    ov.querySelectorAll('.ipg-cf-recipient').forEach(r=>r.onclick=()=>{
      const w=parseInt(r.dataset.ward);
      closeFn();
      state.ward=w; state.view='member'; state.cfShowAll=false;state.cfShowOther=false; state.cfCycle='current'; render();
      window.scrollTo({top:0,behavior:'smooth'});
    });
    // PAC / IE-committee recipient rows that bridge to an in-tool donor profile.
    ov.querySelectorAll('.ipg-cf-pac-recipient[data-donor-id]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      state.cfModalDonorId=el.dataset.donorId; state.cfModalAggregate=true;
      renderModal();
    });
    // IE-committee recipient rows → open the IE-committee detail (spend + funders).
    ov.querySelectorAll('.ipg-cf-ie-clickable[data-ie-id]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      state.cfModalDonorId=null;
      const o=document.getElementById('ipg-modal-overlay'); if(o) o.remove();
      state.cfModalCommitteeId=el.dataset.ieId; state.cfIEFundersAll=false;
      renderIECommitteeModal();
    });
    // Rollup breakdown: clicking a single entity shows just its giving…
    ov.querySelectorAll('.ipg-rollup-member[data-donor-id]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      state.cfModalDonorId=el.dataset.donorId; state.cfModalAggregate=false;
      renderModal();
    });
    // …while a child's "rolls up into <parent>" link opens the full family view.
    ov.querySelectorAll('.ipg-rollup-link[data-donor-id]').forEach(el=>el.onclick=(e)=>{
      e.stopPropagation();
      state.cfModalDonorId=el.dataset.donorId; state.cfModalAggregate=true;
      renderModal();
    });
  }

  // ============================================================
  // INDEPENDENT-EXPENDITURE COMMITTEE DETAIL MODAL
  // ============================================================
  // Opened from any "IE PAC" row (Browse donors) or from an IE recipient inside a
  // donor's profile. Shows what the committee spent for/against (independent of the
  // candidates) and who funds it.
  function renderIECommitteeModal(){
    const existing=document.getElementById('ipg-ie-overlay');
    if(existing) existing.remove();
    if(!state.cfModalCommitteeId || !state.cf) return;
    const cid=state.cfModalCommitteeId;
    const cm=state.cf.committees[cid];
    const sp=cfIESpender(cid);
    if(!cm && !sp){ state.cfModalCommitteeId=null; return; }
    const name=(cm&&(cm.committee_name||cm.name))||(sp&&sp.name)||cid;
    const inds=(cm&&cm.industry_tags&&cm.industry_tags.length)?cm.industry_tags:(sp?sp.industries:['unclassified']);
    const targets=cfIESpendByTarget(cid);
    const funders=cfIEFunders(cid);
    const support=sp?sp.support:0, oppose=sp?sp.oppose:0, total=sp?sp.total:0, count=sp?sp.count:0;
    const fundTotal=funders.reduce((s,f)=>s+f.total,0);
    const sbe=cm&&cm.sbe_committee_id;
    const chips=(inds||[]).map(k=>{const m=state.cf.industry_tags[k]||{label:k,color:'#cfc5b5'};return '<span class="ipg-cf-chip" style="background:'+m.color+';color:'+readableText(m.color)+'">'+m.label+'</span>';}).join('');

    let h='<div class="ipg-modal-overlay" id="ipg-ie-overlay"><div class="ipg-modal" role="dialog" aria-modal="true">'
      +'<button class="ipg-modal-close" id="ipg-ie-close" aria-label="Close">\u00d7</button>'
      +'<div class="ipg-modal-head">'
      +'<div class="ipg-modal-kicker">Independent-expenditure committee</div>'
      +'<div class="ipg-modal-name serif">'+relEsc(name)+' <span class="ipg-cf-pac-tag">IE PAC</span></div>'
      +'<div class="ipg-modal-meta">'+chips
      +(sbe?' <a class="ipg-cf-paclink" href="https://illinoissunshine.org/committees/'+encodeURIComponent(sbe)+'/" target="_blank" rel="noopener" style="font-size:12px">View on Illinois Sunshine \u2197</a>':'')
      +'</div></div>';

    h+='<div class="ipg-rollup" style="border-color:var(--line)"><div class="ipg-rollup-childline" style="font-size:12.5px;color:#6a5d4e">'
      +'<strong>Independent spending</strong> is made <em>without</em> coordinating with the candidate \u2014 the candidate need not know about it, approve it, or receive any of it. It is even more attenuated from a vote than a direct contribution. This shows correlation, not causation.</div></div>';

    h+='<div class="ipg-modal-summary">';
    h+=stat(fmtMoney(total),'Total independent spend',true);
    h+=stat(fmtMoney(support),'Spent to support');
    h+=stat(fmtMoney(oppose),'Spent to oppose');
    h+=stat(targets.length.toLocaleString(),targets.length===1?'Alder targeted':'Alders targeted');
    h+='</div>';

    // Who it spent for / against
    h+='<div class="ipg-section-h" style="margin-top:18px">What it spent on</div>';
    if(!targets.length){ h+='<div class="ipg-cf-empty">No itemized independent expenditures recorded.</div>'; }
    else {
      targets.forEach(t=>{
        const bits=[];
        if(t.support) bits.push('<span style="color:var(--aff)">'+fmtMoney(t.support)+' for</span>');
        if(t.oppose) bits.push('<span style="color:var(--opp)">'+fmtMoney(t.oppose)+' against</span>');
        h+='<div class="ipg-cf-row ipg-cf-clickable ipg-cf-ie-target" data-ward="'+relEscAttr(t.ward)+'">'
          +'<div><div class="name">Ward '+relEsc(t.ward)+' \u2014 '+relEsc(t.name)+'</div>'
          +'<div class="sub">'+bits.join(' \u00b7 ')+' \u00b7 '+t.count+(t.count===1?' expenditure':' expenditures')+'</div></div>'
          +'<div class="amount">'+fmtMoney(t.total)+'</div></div>';
      });
    }

    // Who funds it
    h+='<div class="ipg-section-h" style="margin-top:18px">Who funds this committee'
      +' <span style="font-weight:400;color:#9a8e7e;font-size:.8em">\u00b7 '+fmtMoney(fundTotal)+' from '+funders.length+(funders.length===1?' funder':' funders')+'</span></div>';
    h+='<div class="ipg-cf-meta" style="margin:-4px 0 10px;color:#9a8e7e;font-size:12px">Internal dues transfers (a committee funding its own affiliated PAC) are excluded \u2014 only outside money is shown.</div>';
    if(!funders.length){ h+='<div class="ipg-cf-empty">No outside funding recorded.</div>'; }
    else {
      const showF=state.cfIEFundersAll?funders.length:Math.min(15,funders.length);
      for(let i=0;i<showF;i++){
        const f=funders[i];
        const known=!!(state.cf.donors[f.donor_id]);
        const cls='ipg-cf-row'+(known?' ipg-cf-clickable':'');
        const da=known?(' data-donor-id="'+relEscAttr(f.donor_id)+'"'):'';
        h+='<div class="'+cls+'"'+da+'>'
          +'<div><div class="name">'+relEsc(f.donor.name||f.donor_id)+'</div>'
          +'<div class="sub">'+f.count+(f.count===1?' contribution':' contributions')+'</div></div>'
          +'<div class="amount">'+fmtMoney(f.total)+'</div></div>';
      }
      if(funders.length>15){
        h+='<button class="ipg-cf-toggle" id="ipg-ie-funders-toggle">'
          +(state.cfIEFundersAll?'Show top 15 only \u2191':'Show all '+funders.length+' funders \u2193')+'</button>';
      }
    }

    h+='<div class="ipg-modal-foot">Press Esc, click outside, or use \u00d7 to close.</div>';
    h+='</div></div>';
    document.body.insertAdjacentHTML('beforeend',h);
    wireIEModal();
  }

  function wireIEModal(){
    const ov=document.getElementById('ipg-ie-overlay'); if(!ov) return;
    const closeFn=()=>{ state.cfModalCommitteeId=null; state.cfIEFundersAll=false; const e=document.getElementById('ipg-ie-overlay'); if(e) e.remove(); document.removeEventListener('keydown',escFn); };
    const escFn=e=>{ if(e.key==='Escape') closeFn(); };
    document.addEventListener('keydown',escFn);
    ov.addEventListener('click',e=>{ if(e.target===ov) closeFn(); });
    const cb=document.getElementById('ipg-ie-close'); if(cb) cb.onclick=closeFn;
    // Target rows → that alder's profile
    ov.querySelectorAll('.ipg-cf-ie-target[data-ward]').forEach(r=>r.onclick=()=>{
      const w=parseInt(r.dataset.ward,10); closeFn();
      state.ward=w; state.view='member'; state.cfShowAll=false;state.cfShowOther=false; state.cfCycle='current'; render();
      window.scrollTo({top:0,behavior:'smooth'});
    });
    // Funder rows → that donor's profile (hand off to the donor modal)
    ov.querySelectorAll('.ipg-cf-clickable[data-donor-id]').forEach(r=>r.onclick=(e)=>{
      e.stopPropagation(); closeFn();
      state.cfModalDonorId=r.dataset.donorId; state.cfModalAggregate=true; renderModal();
    });
    const ft=document.getElementById('ipg-ie-funders-toggle');
    if(ft) ft.onclick=()=>{ state.cfIEFundersAll=!state.cfIEFundersAll; renderIECommitteeModal(); };
  }
// ===== inserted into the embed IIFE: Complete Voting Record (Tier 2) =====
const RC_LBL={yes:'Yes',no:'No',present:'Present',absent:'Absent'};
function recPosKey(p){return RC_LBL[p]?p:'absent';}
function recVotesSorted(){return ((D.rollcall||{}).votes||[]).slice().sort((a,b)=>(b.date||'').localeCompare(a.date||''));}
function recFeatured(){const m={};(D.votemeta||[]).forEach(v=>{if(v.vote_id)m[v.vote_id]=v;});return m;}
function recVoteTag(v,f){return v.tag||(f[v.id]&&f[v.id].tag)||null;}
function recTags(){const f=recFeatured(),s={};recVotesSorted().forEach(v=>{const t=recVoteTag(v,f);if(t)s[t]=1;});return Object.keys(s).sort();}
function recTypes(){const s={};recVotesSorted().forEach(v=>{if(v.type)s[v.type]=1;});return Object.keys(s).sort();}
function recTypeLabel(t){let x=t;try{x=JSON.parse(t);}catch(e){}return (Array.isArray(x)?x.join(', '):String(t||'')).replace(/\b\w/g,c=>c.toUpperCase());}
function recTallyStr(t){t=t||{};const out=[];['yes','no','present','absent'].forEach(k=>{if(t[k])out.push(t[k]+' '+RC_LBL[k]);});Object.keys(t).forEach(k=>{if(['yes','no','present','absent'].indexOf(k)<0)out.push(t[k]+' '+k);});return out.join(' \u00b7 ');}
function recFilter(v,f){
  if(state.recTag&&state.recTag!=='All'&&recVoteTag(v,f)!==state.recTag)return false;
  if(state.recType&&state.recType!=='All'&&v.type!==state.recType)return false;
  if(state.recSearch){const q=state.recSearch.toLowerCase();if(((v.title||'')+' '+(v.bill||'')).toLowerCase().indexOf(q)<0)return false;}
  return true;
}
function recDetail(v,ward,feat){
  const groups={yes:[],no:[],present:[],absent:[]},pos=v.positions||{};
  Object.keys(pos).forEach(w=>{const k=recPosKey(pos[w]);const a=alderByWard(parseInt(w,10));const pc=predCast(w,v.date);groups[k].push({w:w,name:pc?SEAT_CHANGES[+w].former:(a?a.name:('Ward '+w)),pc:pc});});
  function col(k){const arr=groups[k].slice().sort((x,y)=>(+x.w)-(+y.w));if(!arr.length)return'';
    return '<div><h5><span class="rec-dot '+k+'"></span>'+RC_LBL[k]+' ('+arr.length+')</h5><ul>'
      +arr.map(m=>{const me=ward&&String(m.w)===String(ward);return '<li class="'+(me?'me':'')+'">'+relEsc(m.name)+(m.pc?predMark(m.w):'')+' \u00b7 W'+m.w+(me?' \u2190':'')+'</li>';}).join('')+'</ul></div>';}
  let lead='';
  if(feat)lead='<p class="full"><strong>'+relEsc(feat.full||feat.code)+'</strong>'+(feat.desc?' \u2014 '+relEsc(feat.desc):'')+'</p>';
  const src=v.source_url?'<p class="full">'+(v.source==='clerk'?'':'Source: ')+'<a href="'+relEscAttr(v.source_url)+'" target="_blank" rel="noopener">'+(v.source==='clerk'?'From the City Clerk\u2019s record':'official record')+' \u2192</a></p>':'';
  const pn=Object.keys(SEAT_CHANGES).filter(w=>predCast(w,v.date)&&pos[w]!=null).map(w=>'<p class="ipg-pred-note">'+predNote(w)+'</p>').join('');
  return '<div class="rec-detail" onclick="event.stopPropagation()">'+lead+'<div class="rec-roll">'+col('yes')+col('no')+col('present')+col('absent')+'</div>'+pn+src+'</div>';
}
function recVoteRows(ward,raw){
  const f=recFeatured();
  const rows=recVotesSorted().filter(v=>raw?true:recFilter(v,f));
  if(!rows.length)return '<div class="ipg-empty">No votes match these filters.</div>';
  return rows.map(v=>{
    const feat=f[v.id],tag=recVoteTag(v,f);
    let posHtml='';
    if(ward){const p=(v.positions||{})[ward];posHtml='<span class="rec-pos '+recPosKey(p)+'">'+(RC_LBL[p]||'\u2014')+(predCast(ward,v.date)?predMark(ward):'')+'</span>';}
    const meta='<div class="rec-meta">'+(feat?'<span class="rec-star">\u2605 '+relEsc(feat.code||'Featured')+'</span>':'')
      +'<span>'+fmtDateLong(v.date)+'</span><span>'+relEsc(v.bill||'')+'</span>'
      +(v.type?'<span class="rec-vtype">'+relEsc(recTypeLabel(v.type))+'</span>':'')
      +(tag?'<span class="rec-vtag">'+relEsc(tag)+'</span>':'')+'</div>';
    return '<div class="rec-vote" data-id="'+relEscAttr(v.id)+'"><div>'+meta+'<div class="rec-vtitle">'+relEsc(v.title||'(untitled measure)')+'</div></div>'
      +'<div class="rec-right"><div class="rec-tally">'+recTallyStr(v.tally)+'<span class="res">'+relEsc(v.result||'')+'</span></div>'+posHtml+'</div>'
      +(state.recOpen===v.id?recDetail(v,ward,feat):'')+'</div>';
  }).join('');
}
function recSummary(raw){
  const f=recFeatured();
  const rows=recVotesSorted().filter(v=>raw?true:recFilter(v,f));
  if(!state.ward)return '<div class="rec-summary"><span><b>'+rows.length+'</b> divided votes'+(!raw&&state.recTag&&state.recTag!=='All'?' tagged \u201c'+relEsc(state.recTag)+'\u201d':'')+(!raw&&state.recType&&state.recType!=='All'?' \u00b7 '+relEsc(recTypeLabel(state.recType)):'')+' this term.</span></div>';
  const a=alderByWard(state.ward),c={yes:0,no:0,present:0,absent:0};
  rows.forEach(v=>{const p=(v.positions||{})[state.ward];c[recPosKey(p)]++;});
  return '<div class="rec-summary"><span><b>'+relEsc(a?a.name:('Ward '+state.ward))+'</b> \u00b7 Ward '+state.ward+'</span>'
    +'<span class="pill"><span class="rec-dot yes"></span>'+c.yes+' Yes</span>'
    +'<span class="pill"><span class="rec-dot no"></span>'+c.no+' No</span>'
    +'<span class="pill"><span class="rec-dot present"></span>'+c.present+' Present</span>'
    +'<span class="pill"><span class="rec-dot absent"></span>'+c.absent+' Absent</span>'
    +'<span>of <b>'+rows.length+'</b> votes</span></div>'
    +(function(){const n=rows.filter(v=>predCast(state.ward,v.date)&&(v.positions||{})[state.ward]!=null).length;return n?'<p class="ipg-pred-note">'+predNote(state.ward)+' '+n+' of these '+rows.length+' votes were cast before '+SEAT_CHANGES[state.ward].sinceLabel+'; the counts above include them.</p>':'';})();
}
function recTagChips(){
  const tags=recTags();if(!tags.length)return'';
  let h='<div class="rec-tags"><button class="rec-tag'+((!state.recTag||state.recTag==='All')?' on':'')+'" data-rectag="All">All topics</button>';
  tags.forEach(t=>{h+='<button class="rec-tag'+(state.recTag===t?' on':'')+'" data-rectag="'+relEscAttr(t)+'">'+relEsc(t)+'</button>';});
  return h+'</div>';
}
  // ===== METHODOLOGY (static editorial page) =====
  function methodologyView(){
    return `<div class="ipg-meth">
      <div class="ipg-meth-kicker">Methodology &amp; data sources</div>
      <h2 class="ipg-meth-doctitle serif">How this tool is built</h2>
      <div class="ipg-meth-updated">Chicago City Council Accountability Tool &mdash; Institute for the Public Good</div>

      <div class="ipg-meth-toc">
        <div class="lbl">On this page</div>
        <div class="links">
          <button type="button" data-meth-target="meth-overview">What this tool does</button>
          <button type="button" data-meth-target="meth-voting">The voting record</button>
          <button type="button" data-meth-target="meth-finance">Campaign finance</button>
          <button type="button" data-meth-target="meth-donors">Identifying donors</button>
          <button type="button" data-meth-target="meth-ie">Independent expenditures</button>
          ${SHOW_VOTE_FUNDING?'<button type="button" data-meth-target="meth-moneyvotes">Money &amp; votes together</button>':''}
          <button type="button" data-meth-target="meth-ward">Finding your ward</button>
          <button type="button" data-meth-target="meth-current">Keeping data current</button>
          <button type="button" data-meth-target="meth-limits">Limitations</button>
          <button type="button" data-meth-target="meth-corrections">Corrections &amp; bugs</button>
        </div>
      </div>

      <h3 class="ipg-meth-h first" id="meth-overview">What this tool does</h3>
      <p>This tool brings together two public records that usually sit far apart: <strong>how each of Chicago's 50 alderpersons votes</strong> on the contested (divided) measures that come before the Council, and <strong>who funds their campaigns</strong>. Our goal is to make both legible to any resident, side by side, without requiring a subscription, a FOIA request, or a background in campaign-finance law.</p>
      <p>One principle shapes every design choice on this site, and we want to state it plainly before anything else:</p>
      <div class="ipg-meth-callout">
        <p><strong>Association is not causation.</strong> When this tool shows that a member voted a certain way and also received money from a particular industry or donor, it is showing two facts that are both true. It is <strong>not</strong> claiming that the money caused the vote. Campaign contributions, shared ideology, district interests, party, and constituent pressure all travel together and are difficult to disentangle. We present the patterns and let you draw your own conclusions; we deliberately avoid language that asserts a contribution &ldquo;bought&rdquo; a vote.</p>
        <p>You will see this caveat repeated wherever money and votes are shown together. That repetition is intentional.</p>
      </div>

      <h3 class="ipg-meth-h" id="meth-voting">The voting record</h3>
      <h4 class="ipg-meth-sub">Where the positions come from</h4>
      <p>Chicago's City Council does not record a per-member position on every item it passes. Most routine business &mdash; permits, honorifics, omnibus packages &mdash; passes by voice vote, with no individual record of who voted how. A member-by-member roll call exists <strong>only when a vote is divided</strong> (non-unanimous) and a roll call is taken.</p>
      <p>This tool therefore records <strong>every divided roll-call vote of the current (2023&ndash;2027) Council term</strong>. The positions are the factual roll-call record as published by the <strong>Chicago City Clerk</strong> (through the Council's Legistar system) and accessed via <strong>DataMade's Councilmatic</strong>, which mirrors the Clerk's data in the Open Civic Data standard. We refresh from that source on a regular automated schedule, so newly recorded divided votes appear here as the City Clerk's data is updated. Members' tenure, party, and neighborhood details come from public records, including the Chicago City Council roster.</p>
      <p><strong>Seats that changed hands mid-term.</strong> A few wards changed representatives during the 2023&ndash;2027 term, and a ward's voting record reflects whoever held the seat at the time of each vote &mdash; we do not split it into a separate per-person record. In Ward 27, the record spans Walter Burnett Jr.'s tenure and continues under Walter Burnett III, who was appointed on September 25, 2025; in Ward 35 it spans Carlos Ramirez-Rosa's tenure and continues under Anthony Quezada, who was appointed on April 7, 2025. Wherever a ward's vote is shown, a vote cast before the appointment is marked with an asterisk and names the former alder, and every count still includes it.</p>
      <p>Because only divided votes generate a per-member record, this is a <strong>complete record of the contested votes</strong> &mdash; not of all Council activity. We think that's the right scope for an accountability tool: unanimous, uncontested business reveals little about how a member weighs a hard choice, while divided votes are exactly where members had to take a side.</p>
      <h4 class="ipg-meth-sub">How positions are labeled</h4>
      <p>We report the <strong>factual roll-call position</strong> for each member on each vote. We do not reinterpret, translate, or re-code votes &mdash; the label is simply what the Clerk's record shows, normalized into four plain values:</p>
      <ul>
        <li><strong>Yes</strong> &mdash; voted in favor of the measure as it appeared on the floor.</li>
        <li><strong>No</strong> &mdash; voted against it.</li>
        <li><strong>Present</strong> &mdash; was present but cast no Yes/No. This folds together <em>present</em>, <em>not voting</em>, and <em>abstain</em>.</li>
        <li><strong>Absent</strong> &mdash; has no recorded vote. This folds together <em>absent</em> and <em>excused</em>.</li>
      </ul>
      <p>That is the entire scheme. We do <strong>not</strong> restate a vote as &ldquo;support&rdquo; or &ldquo;opposition&rdquo; for a cause, and we do <strong>not</strong> reverse-code any vote. A &ldquo;Yes&rdquo; means the member voted yes on the measure on the floor &mdash; nothing more, nothing less. To understand what a Yes or No <em>did</em> in substance, read the plain-language description attached to each vote, which explains what the measure was.</p>
      <h4 class="ipg-meth-sub">Votes from the City Clerk&rsquo;s record</h4>
      <p>When DataMade&rsquo;s Councilmatic is missing a divided vote, or records it differently from the City Clerk&rsquo;s published <em>Attendance and Divided Roll Call Vote</em> report, we use the Clerk&rsquo;s report and mark the vote <strong>From the City Clerk&rsquo;s record</strong>, with a link to that report. That report is our source even where the Clerk&rsquo;s website shows something different. The only exceptions are votes where the report itself appears to contain an error; for those we use the website&rsquo;s record and link to it instead. Before it is shown we check that every ward has exactly one position and that the counts equal the Clerk&rsquo;s tally.</p>
      <h4 class="ipg-meth-sub">Key positions</h4>
      <p>Within the full set of divided votes, some carry a <strong>key vote</strong> designation. A key vote is one that drew significant public attention &mdash; through community or advocacy pressure, sustained media coverage, or because it was novel or precedent-setting.</p>
      <p>The key-vote label is an <strong>editorial judgment about prominence, not a different way of counting the vote.</strong> A key vote is recorded with the exact same factual Yes / No / Present / Absent positions as every other divided vote; it is simply surfaced more prominently, given a plain-language description, and grouped by topic so readers can quickly find the votes that drew the most attention.</p>
      <p>Key positions also include <strong>public sign-on letters</strong> that alders chose to sign. A signature is a public position, not a vote, so letters are never counted with Yes / No / Present / Absent. An alder who signed shows <strong>Signed</strong>. Where a letter was open to every member of the Council, an alder who did not sign shows <strong>Did not sign</strong>; where it was not, the alder shows <strong>NA</strong>, because not being asked to sign is not a position. Each letter links to its text.</p>

      <h3 class="ipg-meth-h" id="meth-finance">The campaign-finance data</h3>
      <h4 class="ipg-meth-sub">Source</h4>
      <p>All contribution data comes from <strong>campaign-finance disclosure reports filed with the Illinois State Board of Elections (SBE)</strong>. These are the same public filings that candidates and committees are legally required to submit. We ingest the raw filings and attribute them to the relevant member's campaign committee.</p>
      <p>The data shown covers contributions reported for all of the current council members. The tool also lets you switch between a current-cycle view and an all-time view.</p>
      <h4 class="ipg-meth-sub">What counts as a contribution shown here</h4>
      <p>We include itemized contributions as reported to the SBE. A few handling notes:</p>
      <ul>
        <li><strong>Itemization follows the SBE record.</strong> Contribution data is pulled directly from Illinois State Board of Elections filings, and our itemization and disclosure boundaries follow the filings themselves &mdash; every contribution the SBE itemizes, we itemize and attribute to the named donor. (Donor-cluster roll-up totals &mdash; which stand in for a group of related records rather than a single identifiable donor &mdash; remain excluded from the donor-network and &ldquo;Follow the money&rdquo; relationship views.)</li>
        <li>Amounts and dates reflect what was reported in the filings. Filers occasionally amend, misreport, or duplicate entries; see <em>Limitations</em> below.</li>
        <li>This tool also excludes contributions with no usable date. Because their date is unknown, they cannot be placed in any cycle and are not shown in any view.</li>
        <li><strong>Transfers from a candidate&rsquo;s other committee.</strong> Some candidates move money into their campaign committee from another committee of their own, such as a fund for a state or federal office. We count it in the total raised and label it &ldquo;From the candidate&rsquo;s other committee.&rdquo; It is not the candidate&rsquo;s personal money, and it is not a contribution from an outside donor. We mark only committees we have confirmed belong to the same person.</li>
        <li><strong>Small gifts.</strong> Illinois reports a donor&rsquo;s gifts by name once they pass $150 in a reporting period. Smaller gifts are reported as one total for each report, with no donor named. We count that total in the total raised and show it as &ldquo;Small gifts (unitemized),&rdquo; never as a donor. Each report&rsquo;s total belongs to the cycle its reporting period ends in.</li>
        <li><strong>Loans.</strong> A loan to a committee is counted in the total raised, as the committee filed it, and the lender&rsquo;s row says so. A loan is money the committee may have to pay back; it is not a gift.</li>
        <li><strong>Other receipts.</strong> Committees also report money that is not a contribution, a transfer or a loan. The state&rsquo;s form calls these &ldquo;other receipts&rdquo;: refunds, money from selling an asset or an investment, and similar amounts. We do not count them in the total raised or in any donor, industry or flag total. Each alder&rsquo;s page states the amount on its own line and lists who paid it.${otherReceiptsDisclosure()}</li>
      </ul>

      <h3 class="ipg-meth-h" id="meth-donors">How we identify and group donors</h3>
      <p>Raw campaign-finance data is messy: the same union, firm, or person can appear under a dozen slightly different names. To make donor totals meaningful, we do careful, editor-reviewed <strong>entity resolution</strong>. We use exactly three operations, and the distinction between them is central to our integrity:</p>
      <ul>
        <li><strong>Tagging</strong> &mdash; we attach an industry classification and editorial notes to a donor. This adds context; it changes no totals.</li>
        <li><strong>Merging</strong> &mdash; used <strong>only</strong> when two records are genuinely the <em>same</em> filing recorded twice (a re-ingested report, a trailing space, an encoding artifact). In that narrow case we combine them into one record. This is the only operation that removes a record, and it is reserved for true duplicates.</li>
        <li><strong>Rolling up</strong> &mdash; used to group an organization's <em>related</em> entities &mdash; for example, a union and its political action committee, or a company and its affiliated PAC &mdash; under a single parent for display. <strong>A rollup never deletes anything.</strong> Every underlying record stays in the data, individually traceable to its original SBE filing. The parent shows an aggregate total, and that total can always be expanded to the role-tagged breakdown of the members that compose it.</li>
      </ul>
      <p>When we show that an organization &ldquo;gave $X,&rdquo; that figure is <strong>auditable, not asserted</strong>: you can open it and see the specific SBE-sourced records that sum to it, each labeled by its role (the organization itself, an affiliated PAC, a subsidiary, an alternate name, or a related entity). We chose this design precisely <em>because</em> it keeps the receipts.</p>
      <h4 class="ipg-meth-sub">Industry classifications</h4>
      <p>Donors are classified into industry categories (for example, real estate, labor, finance, healthcare) drawn from a <strong>controlled, published vocabulary</strong> maintained by our editors. Classifications are <strong>editorial judgments</strong>, applied by hand against a fixed vocabulary; reasonable people may disagree with a given call, and we welcome correction (see below).</p>

      <h3 class="ipg-meth-h" id="meth-ie">Independent expenditures and who funds them</h3>
      <p>Not all political money flows directly to a candidate's campaign. A significant share is spent <em>independently</em> &mdash; by committees that support or oppose a candidate without coordinating with them. This tool surfaces that money too, and because it behaves differently from a direct contribution, we handle and label it with particular care.</p>
      <h4 class="ipg-meth-sub">What an independent expenditure is</h4>
      <p>An independent expenditure (IE) is money a committee spends to support or oppose a candidate <em>without</em> giving it to, or coordinating with, that candidate's campaign &mdash; a mailer, an ad buy, a field operation for or against someone. By law it is independent: the candidate need not know about it, approve it, or receive a cent of it. We draw IEs from the State Board of Elections' expenditure filings, counting only those the filer marked as supporting or opposing a specific candidate, and we match each one by candidate name (using ward to disambiguate) to the current 50 alderpersons, shown as <strong>support</strong> or <strong>opposition</strong> spending. Spending that named a <em>former</em> officeholder is out of scope, as pre-2011 contributions are. Because filers re-report the same expenditure across quarterly filings, we collapse exact duplicates so each is counted once.</p>
      ${duesDisclosure()}
      <div class="ipg-meth-callout">
        <p><strong>IE spending <em>for</em> a member is not a contribution <em>to</em> that member.</strong> It means an outside committee spent money on that race &mdash; not that the member solicited, received, or controlled it. Because independent expenditures are by definition made without the candidate's involvement, any association between IE activity and a member's vote is <strong>even more attenuated</strong> than for a direct contribution. The association-is-not-causation principle applies here with extra force.</p>
      </div>
      <h4 class="ipg-meth-sub">Who funds these committees</h4>
      <p>An independent-expenditure committee is itself funded by someone &mdash; and that funding is often the more revealing fact. So alongside the spending, we surface the <strong>money flowing into the IE committees</strong>: the donors and organizations that bankroll them. When a person or company puts large sums into a committee that then spends to support or oppose Council candidates, that link is exactly what this tool exists to make visible.</p>
      <h4 class="ipg-meth-sub">What we exclude: an organization funding its own committee</h4>
      <p>One category of money flowing into these committees is <strong>not</strong> outside money and <strong>not</strong> spending on a Council race &mdash; it is an organization moving its own money into its own political fund. The clearest example is a union transferring a portion of its members' <strong>dues</strong> into its own affiliated PAC. That transfer capitalizes the PAC; it is the organization filling its own account, not giving to a candidate or spending on an election. Counting these internal transfers as &ldquo;giving&rdquo; would badly overstate what an organization actually directed toward Council politics &mdash; in some cases by tens of millions of dollars. So we identify these dues-and-membership transfers (the filings label them as such) and <strong>exclude them from giving and spending totals.</strong></p>
      <p>We are deliberately narrow about this. We exclude <strong>only</strong> an organization's transfers into its <em>own</em> fund. Money from a genuine third party into an IE committee &mdash; a person or company funding a committee they do not control &mdash; is <strong>kept</strong>, because that is real outside money and exactly what should be shown. And consistent with everything else here, <strong>nothing is deleted.</strong> A dues transfer is reclassified, not removed: the underlying record stays in the data, individually traceable to its SBE filing and labeled for what it is. You can always see that the money exists and where it went &mdash; we have simply declined to count an organization's self-funding as political giving.</p>

      ${SHOW_VOTE_FUNDING?`<h3 class="ipg-meth-h" id="meth-moneyvotes">Showing money and votes together</h3>
      <p>Some views let you see how members who voted a given way on a measure were funded &mdash; for instance, the contribution patterns among members who voted Yes versus No on a measure.</p>
      <p>Two safeguards apply to every such view:</p>
      <ul>
        <li><strong>The association-is-not-causation caveat is shown alongside it.</strong> These views describe a correlation in the data, nothing more.</li>
        <li><strong>We suppress comparisons that are too thin to be meaningful.</strong> We only display a funding-versus-voting comparison when there are <strong>at least five members with real campaign-finance data on each side of the vote.</strong> Below that threshold, a &ldquo;pattern&rdquo; would be noise, so we don't show one.</li>
      </ul>`:''}

      <h3 class="ipg-meth-h" id="meth-ward">Finding your ward (address lookup)</h3>
      <p>The address lookup is <strong>best-effort</strong>. It uses <strong>U.S. Census geocoding</strong> to turn an address into coordinates and <strong>City of Chicago ward boundaries</strong> to map those coordinates to a ward. Geocoding can misplace some addresses, and ward boundaries change with redistricting. If a result looks wrong, verify your ward directly at <strong>chicago.gov</strong>. Nothing you type into the lookup is stored.</p>

      <h3 class="ipg-meth-h" id="meth-current">How the data is kept current</h3>
      <p>The tool reads from a single underlying dataset that is <strong>rebuilt and republished on a regular schedule</strong> &mdash; votes are refreshed nightly, and campaign-finance data is updated periodically as new SBE filings are processed. Divided votes are pulled fresh from the City Clerk's data each cycle, and editorial changes &mdash; key-vote designations, vote descriptions, donor classifications, corrections &mdash; are made in a reviewed editorial system and flow into the published data on that schedule. Because the dataset is rebuilt from the raw sources each time and our edits are re-applied on top, corrections are durable and the underlying records remain traceable.</p>

      <h3 class="ipg-meth-h" id="meth-limits">Limitations</h3>
      <p>We think transparency about what this tool <em>can't</em> tell you is part of doing it honestly:</p>
      <ul>
        <li><strong>It covers divided votes only.</strong> Unanimous and voice votes leave no per-member record, so they cannot be included. This is a complete record of the <em>contested</em> votes, not of all Council activity.</li>
        <li><strong>Correlation only.</strong> Co-occurrence of a contribution and a vote is not evidence that one caused the other.</li>
        <li><strong>Reported data inherits its source's errors.</strong> SBE filings can be late, amended, duplicated, or misreported by the filer; roll-call records can contain clerical errors. We correct what we catch, but we cannot guarantee the source was perfect.</li>
        <li><strong>Entity resolution involves judgment.</strong> Deciding that two differently-named records are the same organization, or that a PAC should roll up under a parent, is an editorial call. We err toward keeping records distinct and traceable, but reasonable people may group them differently.</li>
        <li><strong>Independent expenditures are matched and classified by hand.</strong> Tying an IE to the right current alder is a name-and-ward match against the filings, and deciding that a transfer into a committee is an organization's own self-funding (and so excluded from totals) is an editorial judgment against how the filing is labeled. We keep every underlying record traceable, but these calls are open to good-faith disagreement.</li>
        <li><strong>Industry tags and key-vote designations are editorial.</strong> They reflect our classification and prominence judgments, applied by people, and are open to good-faith disagreement.</li>
        <li><strong>Address lookup is approximate</strong> (see above).</li>
        <li><strong>Timing.</strong> There is a lag between when a filing or vote occurs and when it appears here.</li>
      </ul>

      <h3 class="ipg-meth-h" id="meth-corrections">Corrections, additions, and bug reports</h3>
      <p>We are committed to keeping this data as accurate as possible, and we rely on readers to help. If you spot an error in the data or a visualization, have something to add, or hit a bug, use the <button type="button" class="ipg-meth-fb">Report a correction or bug</button> button in the tool &mdash; it captures what you were viewing so we can act on it quickly. You can also email us directly at <a href="mailto:contact@i4pg.org">contact@i4pg.org</a>; if you have a screenshot, sending it to that address (mentioning what you reported) helps us a great deal.</p>
      <p>Every submission is reviewed.</p>

      <p class="ipg-meth-credit">Designed and constructed by Ishan Daya and the Institute for the Public Good.</p>
    </div>`;
  }

function recordView(){
  if(!D.rollcall||!D.rollcall.votes||!D.rollcall.votes.length)
    return '<div class="ipg-cf-empty">The complete roll-call record hasn\u2019t been published yet. It appears here once the vote pipeline has run.</div>';
  const types=recTypes();
  let h='<div class="ipg-controls">';
  h+='<div class="ipg-field"><label>Select an alder</label><select id="ipg-rec-alder">';
  h+='<option value="">All alders \u2014 tallies only</option>';
  D.alders.slice().sort((a,b)=>a.ward-b.ward).forEach(a=>{h+='<option value="'+a.ward+'"'+(a.ward===state.ward?' selected':'')+'>Ward '+a.ward+' \u2014 '+a.name+'</option>';});
  h+='</select></div>';
  if(types.length){
    h+='<div class="ipg-field" style="flex:1 1 170px"><label>Vote type</label><select id="ipg-rec-type">';
    h+='<option value="All"'+((!state.recType||state.recType==='All')?' selected':'')+'>All types</option>';
    types.forEach(t=>{h+='<option value="'+relEscAttr(t)+'"'+(state.recType===t?' selected':'')+'>'+relEsc(recTypeLabel(t))+'</option>';});
    h+='</select></div>';
  }
  h+='<div class="ipg-field" style="flex:2 1 260px"><label>Search votes</label><input type="text" id="ipg-rec-search" placeholder="bill title or number\u2026" value="'+(state.recSearch||'').replace(/"/g,'&quot;')+'" autocomplete="off"/></div>';
  h+='</div>';
  h+=recTagChips();
  h+=recSummary(false);
  h+='<div class="rec-list">'+recVoteRows(state.ward,false)+'</div>';
  return h;
}

  function shortVoteLabel(vm){return vm.code||vm.full||'';}
  function mxTally(vm){const rc=rollcallById(vm.vote_id);const t=(rc&&rc.tally)||{};return (t.yes||0)+'\u2013'+(t.no||0);}
  // Compare-by-issue: a factual position matrix over the key votes carrying an issue tag.
  function issueMatrix(tag){
    const votes=(D.votemeta||[]).filter(vm=>tag==='All'||voteTags(vm).includes(tag));
    const letters=tag==='All'?featuredLetters():[];
    if(!votes.length&&!letters.length) return '<div class="ipg-empty">No key positions in this issue yet.</div>';
    const alders=D.alders.slice().sort((a,b)=>a.ward-b.ward);
    let h='<div class="ipg-section-h">How each alder voted'+(tag!=='All'?' \u00b7 '+tag:'')+'</div>';
    h+='<div class="ipg-mx-legend"><span class="mx-key mx-yes">Yes</span><span class="mx-key mx-no">No</span><span class="mx-key mx-na">\u2014 Present / Absent</span>'
      +'<span class="mx-hint">Hover a vote\u2019s name for a quick summary; full descriptions are below. Yes and No don\u2019t carry the same meaning across votes \u2014 read each one.</span></div>';
    h+='<div class="ipg-matrix-wrap"><table class="ipg-matrix"><thead><tr><th class="alder-col">Alder</th>';
    votes.forEach(vm=>{const desc=(vm.desc||vm.description||'').replace(/\s+/g,' ').trim();
      h+='<th class="mx-head"'+(desc?' data-tip="'+relEscAttr(desc)+'"':'')+'><span class="mx-th-label">'+relEsc(shortVoteLabel(vm))+'</span><span class="mx-th-tally">'+mxTally(vm)+'</span></th>';});
    letters.forEach(l=>{const desc=(l.description||'').replace(/\s+/g,' ').trim();
      h+='<th class="mx-head"'+(desc?' data-tip="'+relEscAttr(desc)+'"':'')+'><span class="mx-th-label">'+relEsc(l.title)+'</span><span class="mx-th-tally">'+(l.signers||[]).length+' signed</span></th>';});
    h+='</tr></thead><tbody>';
    alders.forEach(a=>{const me=a.ward===state.ward;
      h+='<tr'+(me?' class="me-row"':'')+'><td class="alder-col">Ward '+a.ward+' \u00b7 '+relEsc(a.name)+'</td>';
      votes.forEach(vm=>{const p=keyVotePos(vm,a.ward);const k=(p==='yes'||p==='no')?p:'na';const pc=predCast(a.ward,keyVoteDate(vm));
        h+='<td class="mx-'+k+'">'+(k==='yes'?'Yes':k==='no'?'No':'\u2014')+(pc?predMark(a.ward):'')+'</td>';});
      letters.forEach(l=>{const st=letterStatus(l,a.ward);h+='<td class="mx-'+(st==='signed'?'yes':'na')+'">'+LETTER_LBL[st]+'</td>';});
      h+='</tr>';});
    h+='</tbody></table></div>';
    {const pw=Object.keys(SEAT_CHANGES).filter(w=>votes.some(vm=>predCast(w,keyVoteDate(vm))));
     if(pw.length)h+='<p class="ipg-pred-note">* Cast by the ward\u2019s former alder: '+pw.map(w=>'Ward '+w+', '+SEAT_CHANGES[w].former+', before '+SEAT_CHANGES[w].sinceLabel).join('; ')+'.</p>';}
    h+='<div class="ipg-mx-desc-h">What these votes were</div>';
    letters.forEach(l=>{const src=l.source_url?' \u00b7 <a href="'+relEscAttr(l.source_url)+'" target="_blank" rel="noopener" style="color:var(--sage)">letter \u2197</a>':'';
      h+='<div class="ipg-mx-desc"><strong>'+relEsc(l.title)+'</strong> <span class="mx-th-tally">'+(l.signers||[]).length+' signed</span>'+src
        +'<div>'+relEsc(l.description||'\u2014')+'</div></div>';});
    votes.forEach(vm=>{const src=vm.source_url?' \u00b7 <a href="'+vm.source_url+'" target="_blank" rel="noopener" style="color:var(--sage)">'+(isClerk(vm.vote_id)?'City Clerk\u2019s record':'source')+' \u2197</a>':'';
      h+='<div class="ipg-mx-desc"><strong>'+relEsc(vm.full||vm.code)+'</strong> <span class="mx-th-tally">'+mxTally(vm)+'</span>'+src
        +'<div>'+relEsc(vm.desc||vm.description||'\u2014')+'</div></div>';});
    return h;
  }
  const SHOW_VOTE_FUNDING = false;   // HALT (iii), ruled 2026-09-28: the "Funding patterns by vote" cards (rankingView) and their methodology subsection are hidden, not removed; true restores both.
  function rankingView(){
    let h='<div class="ipg-controls"><div class="ipg-field" style="max-width:340px">'
      +'<label>Compare the Council by issue area</label><select id="ipg-rank-sel">';
    h+='<option value="All"'+(state.rankTag==='All'?' selected':'')+'>All key positions</option>';
    tagList.forEach(t=>h+='<option value="'+t+'"'+(state.rankTag===t?' selected':'')+'>'+t+'</option>');
    h+='</select></div></div>';
    h+=issueMatrix(state.rankTag);

    // -----------------------------------------------------------
    // Funding-pattern correlation cards: for each key vote, show
    // how the funding mix of Yes voters differs from
    // No voters. Only renders cards where ≥5 alders in
    // each position have real (not demo) campaign-finance data.
    // -----------------------------------------------------------
    if(SHOW_VOTE_FUNDING && state.cf && state.cf.committees){
      // Count how many alders have real CF data
      const aldersWithReal = new Set();
      Object.values(state.cf.committees).forEach(cm => {
        if(cm.data_quality === 'REAL' && cm.ward) aldersWithReal.add(cm.ward);
      });

      h += '<div class="ipg-section-h" style="margin-top:36px">Funding patterns by vote</div>';
      h += '<div class="ipg-cf-meta" style="margin-bottom:18px;color:#7d7264">'
        + 'For each key vote, compare the average funding mix of alders who voted Yes vs. those who voted No. '
        + '<strong>'+aldersWithReal.size+' of '+D.alders.length+' alders</strong> have real campaign-finance data ingested so far; '
        + 'patterns become clearer with more wards. Votes without enough data in either position show "Not enough data yet." '
        + 'This shows correlation only \u2014 not that money caused a vote.'
        + '</div>';

      h += '<div class="ipg-cf-toggles" style="margin:-8px 0 18px;display:flex;gap:18px;flex-wrap:wrap;font-size:12.5px;color:#5a5048">'
        + '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="ipg-incl-unclass"'+(state.cfInclUnclassified?' checked':'')+'> Include unclassified donors</label>'
        + '<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="ipg-incl-indiv"'+(state.cfInclIndividual?' checked':'')+'> Include individual donors</label>'
        + '</div>';

      const votes = D.votemeta.filter(vm => state.rankTag === 'All' || voteTags(vm).includes(state.rankTag));
      votes.forEach(vm => { h += renderVoteCorrelationCard(vm); });
    }
    return h;
  }

  // Compute the funding-correlation analysis for one vote.
  // Returns { aff, opp, gaps } if both groups have ≥5 alders with real
  // CF data; returns { insufficient: true, ... } otherwise.
  function computeVoteFundingCorrelation(vm){
    const MIN_GROUP_SIZE = 5;
    if(!state.cf || !state.cf.committees) return { insufficient: true, reason: 'no-cf-data' };

    // Build per-position arrays of alders with REAL CF data
    const groups = { yes: [], no: [] };
    D.alders.forEach(a => {
      const pos = keyVotePos(vm, a.ward);
      if(pos !== 'yes' && pos !== 'no') return;
      // Find this alder's committee record by ward
      const cm = Object.values(state.cf.committees).find(c => c.ward === a.ward);
      if(!cm || cm.data_quality !== 'REAL') return;
      // Get their industry totals
      const inds = cfIndustryTotalsForCommittee(cm.id);
      const total = inds.reduce((s,x)=>s+x.total, 0);
      if(total <= 0) return;
      groups[pos].push({ alder: a, committee: cm, inds, total });
    });

    if(groups.yes.length < MIN_GROUP_SIZE || groups.no.length < MIN_GROUP_SIZE){
      return {
        insufficient: true,
        affCount: groups.yes.length,
        oppCount: groups.no.length,
        needed: MIN_GROUP_SIZE,
      };
    }

    // Aggregate one group: sum industry $ across alders, compute pcts.
    // Honors the include-unclassified / include-individual toggles by hiding
    // those buckets and renormalizing the remaining shares to 100%.
    function aggregateGroup(group){
      const totals = new Map();
      let grandTotal = 0;
      group.forEach(({inds, total}) => {
        grandTotal += total;
        inds.forEach(x => totals.set(x.industry, (totals.get(x.industry) || 0) + x.total));
      });
      const hide = new Set();
      if(!state.cfInclUnclassified) hide.add('unclassified');
      if(!state.cfInclIndividual) hide.add('individual');
      let excluded = 0;
      totals.forEach((amt, ind) => { if(hide.has(ind)) excluded += amt; });
      const includedTotal = grandTotal - excluded;
      const result = [];
      totals.forEach((amount, industry) => {
        if(hide.has(industry)) return;
        result.push({ industry, total: amount, pct: includedTotal > 0 ? (amount/includedTotal)*100 : 0 });
      });
      result.sort((a,b) => b.total - a.total);
      return { rows: result, grandTotal: includedTotal, fullTotal: grandTotal,
               excludedPct: grandTotal > 0 ? (excluded/grandTotal)*100 : 0, alderCount: group.length };
    }

    const aff = aggregateGroup(groups.yes);
    const opp = aggregateGroup(groups.no);

    // Compute per-industry gap (in percentage points)
    const allInds = new Set([...aff.rows.map(x=>x.industry), ...opp.rows.map(x=>x.industry)]);
    const gaps = [];
    allInds.forEach(industry => {
      const affRow = aff.rows.find(x => x.industry === industry);
      const oppRow = opp.rows.find(x => x.industry === industry);
      const affPct = affRow ? affRow.pct : 0;
      const oppPct = oppRow ? oppRow.pct : 0;
      const gap = affPct - oppPct;
      gaps.push({ industry, affPct, oppPct, gap, absGap: Math.abs(gap) });
    });
    gaps.sort((a,b) => b.absGap - a.absGap);

    return { aff, opp, gaps };
  }

  // Render one vote's correlation card (or insufficient-data message).
  function renderVoteCorrelationCard(vm){
    const correlation = computeVoteFundingCorrelation(vm);

    // Vote header + description + counts
    let h = '<div class="ipg-vote-card">';
    h += '<div class="ipg-vote-card-head">';
    h += '<div class="ipg-vote-name">' + vm.full + '</div>';
    h += '<div class="ipg-vote-meta">' + voteTags(vm).map(t=>'<span class="ipg-vote-tag">'+t+'</span>').join('');
    h += '<span class="ipg-vote-year">' + vm.year + '</span>';
    h += srcLinkHtml(vm,'Roll-call source');
    h += '</div></div>';
    h += '<div class="ipg-vote-desc">' + (vm.desc || vm.description || '');
    h += '</div>';

    // Vote count summary (factual roll-call positions)
    const counts = { yes: 0, no: 0, present: 0 };
    D.alders.forEach(a => {
      const pos = keyVotePos(vm, a.ward);
      if(counts.hasOwnProperty(pos)) counts[pos]++;
    });
    h += '<div class="ipg-vote-counts">';
    h += '<span><strong>' + counts.yes + '</strong> Yes</span>';
    h += '<span><strong>' + counts.no + '</strong> No</span>';
    if(counts.present > 0) h += '<span><strong>' + counts.present + '</strong> Present</span>';
    h += '</div>';

    // Correlation analysis
    if(correlation.insufficient){
      const aff = correlation.affCount ?? 0;
      const opp = correlation.oppCount ?? 0;
      h += '<div class="ipg-correlation-empty">'
        + '<strong>Not enough data yet.</strong> '
        + 'Need at least ' + (correlation.needed || 5) + ' alders with real campaign-finance data in each position. '
        + 'Currently: ' + aff + ' Yes \u00b7 ' + opp + ' No voters have data.'
        + '</div>';
    } else {
      h += '<div class="ipg-correlation">';
      h += '<div class="ipg-correlation-side">';
      h += '<div class="ipg-correlation-label"><strong>Yes voters\u2019 funding mix</strong><br>'
        + '<span class="ipg-correlation-sub">' + correlation.aff.alderCount + ' alders \u00b7 ' + fmtMoney(correlation.aff.grandTotal) + ' total</span></div>';
      h += renderDollarBar(correlation.aff.rows, { clickAction: 'none', inlineLabelPct: 12 });
      h += '</div>';
      h += '<div class="ipg-correlation-side">';
      h += '<div class="ipg-correlation-label"><strong>No voters\u2019 funding mix</strong><br>'
        + '<span class="ipg-correlation-sub">' + correlation.opp.alderCount + ' alders \u00b7 ' + fmtMoney(correlation.opp.grandTotal) + ' total</span></div>';
      h += renderDollarBar(correlation.opp.rows, { clickAction: 'none', inlineLabelPct: 12 });
      h += '</div>';
      h += '</div>';

      const exNote = [];
      if(!state.cfInclUnclassified) exNote.push('unclassified');
      if(!state.cfInclIndividual) exNote.push('individual');
      if(exNote.length){
        h += '<div class="ipg-correlation-note" style="font-size:11.5px;color:#9a8e7e;font-style:italic;margin-top:8px">'
          + 'Excludes ' + exNote.join(' &amp; ') + ' donors \u2014 '
          + Math.round(correlation.aff.excludedPct) + '% of Yes / ' + Math.round(correlation.opp.excludedPct)
          + '% of No giving \u2014 to compare interest-group mix. Toggle above to include.</div>';
      }

      // Standout gaps — top 4 with at least 2-point absolute gap
      const topGaps = correlation.gaps.filter(g => g.absGap >= 2).slice(0, 4);
      if(topGaps.length){
        h += '<div class="ipg-correlation-gaps">';
        h += '<div class="ipg-correlation-gaps-h">Biggest funding-pattern gaps</div>';
        topGaps.forEach(g => {
          const meta = state.cf.industry_tags[g.industry] || { label: g.industry, color: '#cfc5b5' };
          const heavier = g.gap > 0 ? 'Yes' : 'No';
          h += '<div class="ipg-correlation-gap">';
          h += '<span class="ipg-cf-chip" style="background:' + meta.color + ';font-size:11px;padding:3px 9px;flex-shrink:0">' + meta.label + '</span>';
          h += '<span class="ipg-correlation-gap-text">';
          h += 'Yes: <strong>' + g.affPct.toFixed(1) + '%</strong>'
            + ' \u00b7 No: <strong>' + g.oppPct.toFixed(1) + '%</strong>'
            + ' \u00b7 <strong style="color:var(--teal)">' + g.absGap.toFixed(1) + '-pt gap</strong>'
            + ' (heavier among ' + heavier + ' voters)';
          h += '</span>';
          h += '</div>';
        });
        h += '</div>';
      }
    }

    h += '</div>'; // close ipg-vote-card
    return h;
  }

  // Lightweight hover tooltip for [data-tip] elements (vote-matrix headers, etc.).
  // The native title attribute showed the help cursor but no text on many setups;
  // this delegates off the persistent app container (so it survives re-renders)
  // and positions a body-level node that escapes the matrix's overflow clipping.
  function ensureTooltip(){
    if(state._tipWired) return;
    state._tipWired=true;
    let tip=document.getElementById('ipg-tip');
    if(!tip){ tip=document.createElement('div'); tip.id='ipg-tip'; document.body.appendChild(tip); }
    let cur=null;
    function place(e){
      const pad=14, w=tip.offsetWidth, h=tip.offsetHeight;
      let x=e.clientX+pad, y=e.clientY+pad;
      if(x+w>window.innerWidth-8) x=e.clientX-w-pad;
      if(y+h>window.innerHeight-8) y=e.clientY-h-pad;
      tip.style.left=Math.max(8,x)+'px'; tip.style.top=Math.max(8,y)+'px';
    }
    app.addEventListener('mouseover',e=>{
      if(!e.target||!e.target.closest) return;
      const t=e.target.closest('[data-tip]'); if(!t||!app.contains(t)) return;
      cur=t; tip.textContent=t.getAttribute('data-tip')||''; tip.classList.add('show'); place(e);
    });
    app.addEventListener('mousemove',e=>{ if(cur) place(e); });
    app.addEventListener('mouseout',e=>{
      if(!cur) return;
      const to=e.relatedTarget;
      if(to && cur.contains(to)) return;
      cur=null; tip.classList.remove('show');
    });
  }

  function wireBody(){
    ensureTooltip();
    app.querySelectorAll('.ipg-meth-toc button[data-meth-target]').forEach(b=>{
      b.onclick=()=>{const t=document.getElementById(b.dataset.methTarget); if(t)t.scrollIntoView({behavior:'smooth',block:'start'});};
    });
    app.querySelectorAll('.ipg-meth-fb').forEach(b=>{ b.onclick=openFeedback; });
    const recAlder=document.getElementById('ipg-rec-alder'); if(recAlder)recAlder.onchange=()=>{state.ward=parseInt(recAlder.value)||null;state.recOpen=null;renderBody()};
    const recType=document.getElementById('ipg-rec-type'); if(recType)recType.onchange=()=>{state.recType=recType.value;state.recOpen=null;renderBody()};
    const recSearchEl=document.getElementById('ipg-rec-search'); if(recSearchEl){let rt;recSearchEl.oninput=()=>{clearTimeout(rt);rt=setTimeout(()=>{state.recSearch=recSearchEl.value;state.recOpen=null;renderBody();const s=document.getElementById('ipg-rec-search');if(s){s.focus();s.setSelectionRange(s.value.length,s.value.length);}},180);} }
    app.querySelectorAll('.rec-tag[data-rectag]').forEach(b=>b.onclick=()=>{state.recTag=b.dataset.rectag;state.recOpen=null;renderBody()});
    const recExp=document.getElementById('ipg-rec-expand'); if(recExp)recExp.onclick=()=>{state.memberRecOpen=!state.memberRecOpen;renderBody()};
    app.querySelectorAll('.rec-vote[data-id]').forEach(r=>r.onclick=()=>{state.recOpen=(state.recOpen===r.dataset.id?null:r.dataset.id);renderBody()});
    const ws=document.getElementById('ipg-ward-sel'); if(ws)ws.onchange=()=>{state.ward=parseInt(ws.value);state.cfShowAll=false;state.cfShowOther=false;state.cfCycle='current';state.cfAlderInd="All";renderBody()};
    const ts=document.getElementById('ipg-tag-sel'); if(ts)ts.onchange=()=>{state.tagFilter=ts.value;renderBody()};
    const rs=document.getElementById('ipg-rank-sel'); if(rs)rs.onchange=()=>{state.rankTag=rs.value;renderBody()};
    const iu=document.getElementById('ipg-incl-unclass'); if(iu)iu.onchange=()=>{state.cfInclUnclassified=iu.checked;renderBody()};
    const ii=document.getElementById('ipg-incl-indiv'); if(ii)ii.onchange=()=>{state.cfInclIndividual=ii.checked;renderBody()};
    app.querySelectorAll('.ipg-rank').forEach(r=>r.onclick=()=>{state.ward=parseInt(r.dataset.ward);state.view='member';state.cfShowAll=false;state.cfShowOther=false;state.cfCycle='current';state.cfAlderInd="All";render()});
    const cfO=document.getElementById('ipg-cf-other-toggle');   // M2
    if(cfO)cfO.onclick=()=>{state.cfShowOther=!state.cfShowOther;renderBody()};
    const cfT=document.getElementById('ipg-cf-toggle');
    if(cfT)cfT.onclick=()=>{state.cfShowAll=!state.cfShowAll;renderBody()};
    const cfCy=document.getElementById('ipg-cf-cycle-sel');
    if(cfCy)cfCy.onchange=()=>{state.cfCycle=cfCy.value;state.cfShowAll=false;state.cfShowOther=false;renderBody()};

    // Stage 2: clicks on any donor row anywhere → open modal
    app.querySelectorAll('.ipg-cf-clickable[data-donor-id]').forEach(r=>{
      r.onclick=()=>{ state.cfModalDonorId=r.dataset.donorId; state.cfModalAggregate=true; renderModal(); };
    });
    // IE-committee ("political spender") rows → open the IE detail modal
    app.querySelectorAll('.ipg-cf-ie-clickable[data-ie-id]').forEach(r=>{
      r.onclick=()=>{ state.cfModalCommitteeId=r.dataset.ieId; state.cfIEFundersAll=false; renderIECommitteeModal(); };
    });
    // Stage 2: industry row → open the industry detail view (donors + funded committees)
    app.querySelectorAll('.ipg-cf-industry-row[data-industry]').forEach(r=>{
      r.onclick=()=>{
        state.cfIndustryDetail = r.dataset.industry;
        state.cfLookupSub = 'industry-detail';
        state.cfShowAllLookup = false;
        renderBody();
        window.scrollTo({top:0, behavior:'smooth'});
      };
    });
    // Per-alder dollar-bar segment OR legend item → filter the alder's donor list
    // (does NOT scroll or navigate — stays right where the user is)
    app.querySelectorAll('.ipg-cf-alder-filter[data-industry]').forEach(r=>{
      r.onclick=(e)=>{
        e.preventDefault();
        e.stopPropagation();
        const clicked = r.dataset.industry;
        // Toggle: clicking the currently-active filter clears it
        state.cfAlderInd = (state.cfAlderInd === clicked) ? 'All' : clicked;
        state.cfShowAll = false;
        renderBody();
      };
    });
    // Clear-filter button for the per-alder filter
    const alderClear = document.getElementById('ipg-cf-alder-clear');
    if(alderClear) alderClear.onclick = ()=>{
      state.cfAlderInd = 'All';
      state.cfShowAll = false;
      renderBody();
    };
    // Back button from industry detail → return to industry totals
    const indBack = document.getElementById('ipg-industry-back');
    if(indBack) indBack.onclick = ()=>{
      state.cfLookupSub='industries';
      state.cfIndustryDetail=null;
      renderBody(); window.scrollTo({top:0,behavior:'smooth'});
    };
    // "See all in Browse Donors" from industry detail
    const indSeeAll = document.getElementById('ipg-industry-see-all');
    if(indSeeAll) indSeeAll.onclick = ()=>{
      state.cfIndustryFilter = state.cfIndustryDetail;
      state.cfLookupSub = 'donors';
      state.cfIndustryDetail = null;
      state.cfShowAllLookup = false;
      renderBody(); window.scrollTo({top:0,behavior:'smooth'});
    };
    // Committee row (in industry detail) → jump to that alder's profile
    app.querySelectorAll('.ipg-cf-committee-row[data-ward]').forEach(r=>{
      r.onclick=()=>{
        state.ward=parseInt(r.dataset.ward);
        state.view='member';
        state.cfShowAll=false;state.cfShowOther=false;
        state.cfCycle='current';
        render();
      };
    });
    // "Industries by alder" row → jump to alder profile
    app.querySelectorAll('.ipg-mix-row[data-ward]').forEach(r=>{
      r.onclick=()=>{
        state.ward=parseInt(r.dataset.ward);
        state.view='member';
        state.cfShowAll=false;state.cfShowOther=false;
        state.cfCycle='current';
        render();
      };
    });
    // Stage 2.5: flag row → filter donor list to that flag
    app.querySelectorAll('.ipg-cf-flag-row[data-flag]').forEach(r=>{
      r.onclick=()=>{ state.cfFlagFilter=r.dataset.flag; state.cfLookupSub='donors'; state.cfShowAllLookup=false; renderBody(); window.scrollTo({top:0,behavior:'smooth'}); };
    });
    // Stage 2: sub-tab toggle inside "Compare by Donor"
    app.querySelectorAll('.ipg-sub-tab').forEach(t=>{
      t.onclick=()=>{ state.cfLookupSub=t.dataset.sub; state.cfShowAllLookup=false; renderBody(); };
    });
    // Stage 2: search box + filters in donors sub-view
    const srch=document.getElementById('ipg-cf-search');
    if(srch){
      let timer; srch.oninput=()=>{ clearTimeout(timer); timer=setTimeout(()=>{ state.cfSearch=srch.value; state.cfShowAllLookup=false; renderBody(); const s2=document.getElementById('ipg-cf-search'); if(s2){s2.focus();s2.setSelectionRange(s2.value.length,s2.value.length);} },180); };
    }
    const typeSel=document.getElementById('ipg-cf-type-sel');
    if(typeSel)typeSel.onchange=()=>{ state.cfTypeFilter=typeSel.value; state.cfShowAllLookup=false; renderBody(); };
    const indSel=document.getElementById('ipg-cf-ind-sel');
    if(indSel)indSel.onchange=()=>{ state.cfIndustryFilter=indSel.value; state.cfShowAllLookup=false; renderBody(); };
    const flagSel=document.getElementById('ipg-cf-flag-sel');
    if(flagSel)flagSel.onchange=()=>{ state.cfFlagFilter=flagSel.value; state.cfShowAllLookup=false; renderBody(); };
    const clearBtn=document.getElementById('ipg-cf-clear-filters');
    if(clearBtn)clearBtn.onclick=()=>{ state.cfTypeFilter='All'; state.cfIndustryFilter='All'; state.cfFlagFilter='All'; state.cfSearch=''; state.cfShowAllLookup=false; renderBody(); };
    // E2a: enter/leave the deliberate before-May-2011 view (strings 6 / 3).
    const preBtn=document.getElementById('ipg-cf-pre2011');
    if(preBtn)preBtn.onclick=()=>{ state.cfPre2011View=true; renderBody(); };
    const preBack=document.getElementById('ipg-cf-pre2011-back');
    if(preBack)preBack.onclick=()=>{ state.cfPre2011View=false; renderBody(); };
    const lookupT=document.getElementById('ipg-cf-lookup-toggle');
    if(lookupT)lookupT.onclick=()=>{ state.cfShowAllLookup=!state.cfShowAllLookup; renderBody(); };
    const spendCyc=document.getElementById('ipg-spend-cycle');
    if(spendCyc)spendCyc.onchange=()=>{ state.cfSpendCycle=spendCyc.value; renderBody(); };
    app.querySelectorAll('.ipg-alder-spend-row[data-ward]').forEach(n=>{
      n.onclick=()=>{ const w=parseInt(n.dataset.ward,10); state.view='member'; state.ward=w; state.cfShowOther=false; render(); window.scrollTo({top:0,behavior:'smooth'}); };
    });

    // Stage 3: Follow-the-money view toggle
    app.querySelectorAll('.ipg-rel-tab').forEach(t=>{
      t.onclick=()=>{ state.relView=t.dataset.relview; renderBody(); };
    });
    const relVote=document.getElementById('ipg-rel-vote');
    if(relVote)relVote.onchange=()=>{ state.relVoteCode=relVote.value; renderBody(); };
    const relDonor=document.getElementById('ipg-rel-donor');
    if(relDonor)relDonor.onchange=()=>{ state.relDonorId=relDonor.value; renderBody(); };
    app.querySelectorAll('.ipg-rel-node[data-relward]').forEach(n=>{
      n.onclick=()=>{ const w=parseInt(n.dataset.relward,10); state.view='member'; state.ward=w; state.cfShowOther=false; render(); window.scrollTo({top:0,behavior:'smooth'}); };
    });
    app.querySelectorAll('.ipg-rel-node[data-reldonor]').forEach(n=>{
      n.onclick=()=>{ state.cfModalDonorId=state.relDonorId; renderBody(); };
    });
    app.querySelectorAll('.rel-row[data-reldonor2]').forEach(n=>{
      n.onclick=()=>{ state.relDetailId=n.dataset.reldonor2; renderBody(); };
    });
    const addr=document.getElementById('ipg-addr');
    if(addr)addr.addEventListener('keydown',async e=>{
      if(e.key!=='Enter')return;
      const st=document.getElementById('ipg-addr-status'),q=addr.value.trim();
      if(!q){st.textContent='';return}
      st.textContent='Searching…';
      const stNow=()=>document.getElementById('ipg-addr-status')||st;   // F-1b: the page may have re-rendered meanwhile
      try{const w=await lookupWardByAddress(q);
        if(alderByWard(w)){state.ward=w;state.cfShowAll=false;state.cfShowOther=false;state.cfCycle='current';state.cfAlderInd="All";stNow().textContent='\u2713 Ward '+w+' found.';renderBody();
          const ws2=document.getElementById('ipg-ward-sel');if(ws2)ws2.value=w;}
        else stNow().textContent='Matched Ward '+w+', not in dataset.';
      }catch(err){stNow().textContent=err.message||'Lookup failed — use the dropdown.'}
    });
  }
  /* ===================================================================
     STAGE 3 — Follow the money (donor ↔ alder ↔ vote relationships)
     • Donor view — donor-anchored hub-and-spoke showing EVERY alder the
       donor funded; bubble + line size scale with amount; layout fans
       across multiple rings as the count grows. Photo-ready: if an alder
       has photoUrl, the bubble shows the photo with a vote-colored ring.
     • Table view — donor × voting-bloc matrix; shading is scaled WITHIN
       each column. Click a row for a vote-aware breakdown of who that
       donor funded and by how much. Doubles as the mobile layout.
     Reuses alderByWard, fmtMoney, pill, stat, and the --aff/--opp/--neu
     position colors. Honors the rule that this shows association, NOT
     causation.
     =================================================================== */
  const REL_POS_FILL={yes:'var(--aff)',no:'var(--opp)',present:'var(--neu)',absent:'var(--nd)'};
  const REL_POS_LABEL={yes:'Voted Yes',no:'Voted No',present:'Present',absent:'No recorded vote'};
  const REL_POS_SHORT={yes:'Yes',no:'No',present:'Present',absent:'No vote'};
  const REL_POS=['yes','no','present','absent'];
  const REL_MAX_ROWS=15;

  function relEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function relEscAttr(s){return relEsc(s).replace(/"/g,'&quot;');}
  function relTrunc(s,n){s=String(s);return s.length>n?s.slice(0,n-1)+'\u2026':s;}
  function relShortAmt(a){return a>=1000?Math.round(a/1000)+'k':String(Math.round(a));}
  function relVoteMeta(code){return D.votemeta.find(v=>v.code===code);}
  function relPosOf(a,vm){return a?posKey(keyVotePos(vm,a.ward)):'absent';}

  function relBuildIndex(){
    if(state._relIndex) return state._relIndex;
    const cidWard={};
    Object.entries(state.cf.committees).forEach(([cid,c])=>{ cidWard[cid]=c.ward; });
    const byDonor=new Map();
    state.cf.contributions.forEach(c=>{
      if(!cfInSubject(c)||cfOtherReceipt(c)) return;   // M2
      const w=cidWard[c.committee_id]; if(w==null) return;
      const dn=state.cf.donors[c.donor_id]; if(!dn||dn.type==='Aggregate') return;
      let m=byDonor.get(c.donor_id); if(!m){m=new Map();byDonor.set(c.donor_id,m);}
      m.set(w,(m.get(w)||0)+c.amount);
    });
    const all=[];
    byDonor.forEach((m,id)=>{ let total=0; m.forEach(v=>total+=v); all.push({id,nAlders:m.size,total}); });
    const multiByDollar=all.filter(r=>r.nAlders>=2).sort((a,b)=>b.total-a.total);
    state._relIndex={cidWard,byDonor,all,multiByDollar};
    return state._relIndex;
  }

  function relationshipView(){
    if(state.cfStatus==='loading') return '<div class="ipg-cf-empty">Loading campaign finance data…</div>';   // F-1b (164a)
    if(state.cfStatus==='error') return '<div class="ipg-cf-empty">Could not load campaign finance data ('+state.cfError+').</div>';
    if(!state.cf||!state.cf.contributions) return '<div class="ipg-cf-empty">No data loaded.</div>';
    const idx=relBuildIndex();
    const multi=idx.multiByDollar;
    if(!state.relDonorId && multi.length) state.relDonorId=multi[0].id;
    if(!relVoteMeta(state.relVoteCode)) state.relVoteCode=D.votemeta[0].code;
    const vm=relVoteMeta(state.relVoteCode);

    let h='<div class="ipg-section-h">Follow the money</div>';
    h+='<div class="ipg-rel-disclaimer"><strong>How to read this.</strong> This view places two public facts side by side \u2014 who gave money to an alder\u2019s campaign committee, and how that alder voted on a key ordinance. It is <strong>not</strong> a claim that the money caused the vote, and nothing here is deterministic. Correlation is not causation: a vote reflects many factors, and any alignment shown may be coincidental, may reflect shared values, or may run the other way around. Treat it as a map of relationships worth investigating \u2014 not a verdict.</div>';

    h+='<div class="ipg-sub-toggle" role="tablist">'
      +'<button class="ipg-rel-tab'+(state.relView==='donor'?' active':'')+'" data-relview="donor">Donor view</button>'
      +'<button class="ipg-rel-tab'+(state.relView==='table'?' active':'')+'" data-relview="table">Table view</button>'
      +'</div>';

    h+='<div class="ipg-rel-controls">';
    h+='<div class="ipg-rel-field"><label for="ipg-rel-vote">Key vote</label><select id="ipg-rel-vote">';
    D.votemeta.forEach(v=>{ h+='<option value="'+v.code+'"'+(v.code===state.relVoteCode?' selected':'')+'>'+relEsc(v.full)+' ('+relEsc(v.year)+')</option>'; });
    h+='</select></div>';
    if(state.relView==='donor'){
      const opts=multi.slice(0,150);
      h+='<div class="ipg-rel-field"><label for="ipg-rel-donor">Donor (largest first)</label><select id="ipg-rel-donor" style="min-width:320px">';
      if(!opts.find(r=>r.id===state.relDonorId)){
        const cur=state.cf.donors[state.relDonorId], cr=idx.all.find(r=>r.id===state.relDonorId);
        if(cur) h+='<option value="'+relEscAttr(state.relDonorId)+'" selected>'+relEsc(cur.name)+(cr?' \u2014 '+fmtMoney(cr.total):'')+'</option>';
      }
      opts.forEach(r=>{const d=state.cf.donors[r.id]; if(!d)return;
        h+='<option value="'+relEscAttr(r.id)+'"'+(r.id===state.relDonorId?' selected':'')+'>'+relEsc(d.name)+' \u2014 '+fmtMoney(r.total)+' ('+r.nAlders+' alders)</option>';});
      h+='</select></div>';
    }
    h+='</div>';

    h+= state.relView==='donor' ? relDonorView(idx,vm) : relTableView(idx,vm);

    h+='<div class="ipg-rel-legend">';
    REL_POS.forEach(p=>{ h+='<span><span class="ipg-rel-sw" style="background:'+REL_POS_FILL[p]+'"></span>'+REL_POS_LABEL[p]+'</span>'; });
    h+=(state.relView==='donor')
      ? '<span style="color:#9a8e7e">Bubble &amp; line size \u2248 contribution amount \u00b7 tap an alder to open their record</span>'
      : '<span style="color:#9a8e7e">Cell shade compares donors <em>within each column</em> \u00b7 tap a row for the full breakdown</span>';
    h+='</div>';
    return h;
  }

  function relDonorView(idx,vm){
    const did=state.relDonorId, d=state.cf.donors[did];
    if(!d) return '<div class="ipg-cf-empty">Select a donor to see who they funded.</div>';
    const wardMap=idx.byDonor.get(did)||new Map();
    let spokes=[];
    wardMap.forEach((amt,w)=>{ const a=alderByWard(w); if(!a)return; spokes.push({w,amt,a,pos:relPosOf(a,vm)}); });
    spokes.sort((x,y)=>y.amt-x.amt);
    const N=spokes.length, totalAll=spokes.reduce((s,x)=>s+x.amt,0);
    const cnt={yes:0,no:0,present:0,absent:0}; spokes.forEach(s=>{cnt[s.pos]++;});

    const aWord=N+' alder'+(N===1?'':'s');
    // Lead with the neutral fact (who gave how much, to how many), then state the
    // vote outcome as a separate sentence, then a short association-not-causation
    // reminder \u2014 so the caption never reads as "paid them to vote this way."
    let cap='<strong>'+relEsc(d.name)+'</strong> '+(d.type?'('+relEsc(d.type)+') ':'')
      +'gave '+fmtMoney(totalAll)+' '+(N===1?'to ':'across ')+aWord+'. '
      +'Here\u2019s how '+(N===1?'that alder':'those '+aWord)+' voted on <strong>'+relEsc(vm.full)+'</strong>: '
      +cnt.yes+' Yes, '+cnt.no+' No'
      +(cnt.present?', '+cnt.present+' Present':'')+(cnt.absent?', '+cnt.absent+' with no recorded vote':'')+'.';
    let h='<div class="ipg-rel-caption">'+cap+'</div>'
      +'<div class="ipg-rel-note">Donations and votes are two separate public facts shown side by side \u2014 not evidence that one caused the other.</div>';
    if(N<2) return h+'<div class="ipg-placeholder">This donor gave to only one alder, so there\u2019s no funding network to draw. Pick a donor who funded two or more alders.</div>';

    const sq=Math.sqrt;
    const amts=spokes.map(s=>s.amt), maxAmt=Math.max.apply(null,amts), minAmt=Math.min.apply(null,amts);
    const frac=a=> maxAmt>minAmt ? (sq(a)-sq(minAmt))/(sq(maxAmt)-sq(minAmt)) : 0.6;
    const rMax = N<=10?32 : N<=18?25 : N<=28?20 : 16;
    const rMin = Math.max(9, rMax*0.42);
    const rOf=a=> rMin + frac(a)*(rMax-rMin);
    const ringCount = N<=8?2 : N<=18?3 : N<=30?4 : 5;
    const ringGap = rMax*1.9 + 16;
    const Rbase = N<=8?120 : N<=18?152 : N<=30?196 : 214;
    const Router = Rbase + ((ringCount-1)/2)*ringGap + rMax;
    const tier = N<=16?'full' : N<=26?'last' : 'ward';
    const maxLabelW = tier==='full'?164 : tier==='last'?112 : 28;
    const W = Math.ceil((Router+maxLabelW)*2+36);
    const H = Math.ceil(Router*2 + (tier==='full'?86:62));
    const cx=W/2, cy=H/2;
    const ewOf=a=> 1.2 + sq(a/maxAmt)*(N>20?3.6:5.0);
    const place=i=>{ const ang=(-90+i*(360/N))*Math.PI/180, ring=i%ringCount, rr=Rbase+(ring-(ringCount-1)/2)*ringGap; return {ang,co:Math.cos(ang),si:Math.sin(ang),rr}; };

    let defs='', body='';
    spokes.forEach((sp,i)=>{ const p=place(i), x=cx+p.rr*p.co, y=cy+p.rr*p.si;
      body+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="'+REL_POS_FILL[sp.pos]+'" stroke-width="'+ewOf(sp.amt).toFixed(1)+'" stroke-opacity="'+(N>20?0.38:0.45)+'" stroke-linecap="round"></line>';
    });
    spokes.forEach((sp,i)=>{ const p=place(i), x=cx+p.rr*p.co, y=cy+p.rr*p.si, nr=rOf(sp.amt), col=REL_POS_FILL[sp.pos];
      const photo=sp.a.photoUrl;
      if(photo){ const cid='relph'+did.replace(/[^a-z0-9]/gi,'')+'-'+sp.w;
        defs+='<clipPath id="'+cid+'"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(nr-2).toFixed(1)+'"/></clipPath>';
        body+='<g class="ipg-rel-node" data-relward="'+sp.w+'">'
          +'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+nr.toFixed(1)+'" fill="'+col+'"></circle>'
          +'<image href="'+relEscAttr(photo)+'" x="'+(x-nr+2).toFixed(1)+'" y="'+(y-nr+2).toFixed(1)+'" width="'+(2*(nr-2)).toFixed(1)+'" height="'+(2*(nr-2)).toFixed(1)+'" clip-path="url(#'+cid+')" preserveAspectRatio="xMidYMid slice"></image>'
          +'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+nr.toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="3.5"><title>'+relEscAttr(sp.a.name)+' \u2014 '+REL_POS_LABEL[sp.pos]+(predCast(sp.w,keyVoteDate(vm))?' (cast by former Ald. '+SEAT_CHANGES[+sp.w].former+')':'')+' \u00b7 '+fmtMoney(sp.amt)+'</title></circle>';
      } else {
        body+='<g class="ipg-rel-node" data-relward="'+sp.w+'">'
          +'<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+nr.toFixed(1)+'" fill="'+col+'" stroke="var(--white)" stroke-width="2"><title>'+relEscAttr(sp.a.name)+' \u2014 '+REL_POS_LABEL[sp.pos]+(predCast(sp.w,keyVoteDate(vm))?' (cast by former Ald. '+SEAT_CHANGES[+sp.w].former+')':'')+' \u00b7 '+fmtMoney(sp.amt)+'</title></circle>';
      }
      const lr=p.rr+nr+(tier==='ward'?6:10), lx=cx+lr*p.co, ly=cy+lr*p.si;
      let anc; if(p.co>0.34)anc='start'; else if(p.co<-0.34)anc='end'; else anc='middle';
      if(tier==='ward'){
        let yy=(Math.abs(p.co)<=0.34)?(p.si<0?ly-2:ly+8):ly+3;
        body+='<text x="'+lx.toFixed(1)+'" y="'+yy.toFixed(1)+'" text-anchor="'+anc+'" font-size="10" font-weight="600" fill="var(--ink)">W'+sp.w+'</text>';
      } else {
        const lbl = tier==='full' ? ('Ward '+sp.w+' \u00b7 '+sp.a.name) : ('W'+sp.w+' '+sp.a.name.split(' ').slice(-1)[0]);
        let n1,n2; if(anc==='middle'){ if(p.si<0){n1=ly-12;n2=ly+1;} else {n1=ly+4;n2=ly+17;} } else { n1=ly-3; n2=ly+10; }
        body+='<text x="'+lx.toFixed(1)+'" y="'+n1.toFixed(1)+'" text-anchor="'+anc+'" font-size="'+(tier==='full'?12:11)+'" font-weight="600" fill="var(--ink)">'+relEsc(relTrunc(lbl,tier==='full'?23:16))+'</text>'
          +'<text x="'+lx.toFixed(1)+'" y="'+n2.toFixed(1)+'" text-anchor="'+anc+'" font-size="10.5" fill="#8a7d6e">'+fmtMoney(sp.amt)+'</text>';
      }
      body+='</g>';
    });
    body+='<g class="ipg-rel-node" data-reldonor="1">'
      +'<rect x="'+(cx-99).toFixed(1)+'" y="'+(cy-29).toFixed(1)+'" width="198" height="58" rx="13" fill="var(--sage)"></rect>'
      +'<text x="'+cx+'" y="'+(cy-5).toFixed(1)+'" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--cream)">'+relEsc(relTrunc(d.name,26))+'</text>'
      +'<text x="'+cx+'" y="'+(cy+14).toFixed(1)+'" text-anchor="middle" font-size="11" fill="#e3efeb">'+fmtMoney(totalAll)+' \u00b7 '+N+' alders</text>'
      +'</g>';
    const s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+relEscAttr(d.name)+' funding map">'+(defs?'<defs>'+defs+'</defs>':'')+body+'</svg>';
    h+='<div class="ipg-rel-svg-wrap">'+s+'</div>';
    if(tier!=='full') h+='<div class="ipg-rel-note">Every alder '+relEsc(d.name)+' funded is shown. Labels are abbreviated to fit \u2014 hover a bubble for the name and amount, or open Table view for the full list.</div>';
    return h;
  }

  function relTableView(idx,vm){
    const rows=idx.multiByDollar.slice(0,REL_MAX_ROWS);
    if(!rows.length) return '<div class="ipg-cf-empty">No donors in the dataset funded two or more alders.</div>';
    const data=rows.map(r=>{ const m=idx.byDonor.get(r.id), agg={yes:{a:0,n:0},no:{a:0,n:0},present:{a:0,n:0},absent:{a:0,n:0}};
      m.forEach((amt,w)=>{ const al=alderByWard(w); const p=relPosOf(al,vm); agg[p].a+=amt; agg[p].n++; });
      return {r,d:state.cf.donors[r.id],agg}; }).filter(x=>x.d);
    const colMax={yes:0,no:0,present:0,absent:0};
    data.forEach(x=>REL_POS.forEach(p=>{ if(x.agg[p].a>colMax[p])colMax[p]=x.agg[p].a; }));

    let h='<div class="ipg-rel-caption">The '+data.length+' donors who put the most money into council races, and <strong>which way their money\u2019s recipients voted</strong> on <strong>'+relEsc(vm.full)+'</strong>. Each row splits a donor\u2019s giving across alders who voted Yes, No, were Present, or had no recorded vote \u2014 shading compares donors within each column. Tap a row to see exactly who they funded.</div>';
    h+='<div class="ipg-rel-tbl-wrap"><table class="ipg-rel-tbl rel-bloc"><thead><tr><th class="rowh">Donor</th><th>Total</th>';
    REL_POS.forEach(p=>{ h+='<th style="color:'+REL_POS_FILL[p]+'">'+REL_POS_SHORT[p]+'</th>'; });
    h+='<th>Where the money went</th></tr></thead><tbody>';
    data.forEach(x=>{ const d=x.d, tot=REL_POS.reduce((s,p)=>s+x.agg[p].a,0)||1;
      h+='<tr class="rel-row" data-reldonor2="'+relEscAttr(x.r.id)+'">';
      h+='<td class="rowh" title="'+relEscAttr(d.name)+'">'+relEsc(relTrunc(d.name,30))+'<small>'+relEsc(d.type||'')+' \u00b7 '+x.r.nAlders+' alders</small></td>';
      h+='<td class="reltot">'+fmtMoney(x.r.total)+'</td>';
      REL_POS.forEach(p=>{ const c=x.agg[p];
        if(c.a>0){ const op=Math.max(0.30,Math.min(0.95,c.a/(colMax[p]||1)));
          h+='<td class="cell" style="background:'+REL_POS_FILL[p]+';opacity:'+op.toFixed(2)+'" title="'+fmtMoney(c.a)+' to '+c.n+' alder'+(c.n===1?'':'s')+' who voted '+REL_POS_SHORT[p]+'">'+relShortAmt(c.a)+'<small>'+c.n+'</small></td>';
        } else h+='<td class="relempty">\u00b7</td>'; });
      h+='<td><span class="rel-bar" title="'+REL_POS.map(p=>REL_POS_SHORT[p]+' '+fmtMoney(x.agg[p].a)).join(' \u00b7 ')+'">';
      REL_POS.forEach(p=>{ const w=x.agg[p].a/tot*100; if(w>0.01) h+='<span style="width:'+w.toFixed(1)+'%;background:'+REL_POS_FILL[p]+'"></span>'; });
      h+='</span></td></tr>';
    });
    h+='</tbody></table></div>';
    return h;
  }

  // Vote-aware breakdown modal: who a donor funded, grouped by how they voted.
  function relDetailModal(){
    const ex=document.getElementById('ipg-rel-modal-overlay'); if(ex) ex.remove();
    if(!state.relDetailId || !state.cf) return;
    const idx=relBuildIndex(), did=state.relDetailId, d=state.cf.donors[did];
    if(!d){ state.relDetailId=null; return; }
    const vm=relVoteMeta(state.relVoteCode)||D.votemeta[0];
    const m=idx.byDonor.get(did)||new Map();
    let recips=[]; m.forEach((amt,w)=>{ const a=alderByWard(w); if(a) recips.push({w,a,amt,pos:relPosOf(a,vm)}); });
    const total=recips.reduce((s,r)=>s+r.amt,0);

    let h='<div class="ipg-modal-overlay" id="ipg-rel-modal-overlay"><div class="ipg-modal" role="dialog" aria-modal="true">'
      +'<button class="ipg-modal-close" id="ipg-rel-modal-close" aria-label="Close">\u00d7</button>'
      +'<div class="ipg-modal-head"><div class="ipg-modal-kicker">Follow the money \u00b7 '+relEsc(vm.full)+'</div>'
      +'<div class="ipg-modal-name serif">'+relEsc(d.name)+'</div>'
      +'<div class="ipg-modal-meta"><span class="ipg-modal-type">'+relEsc(d.type||'')+'</span>'
      +(d.city?' <span class="ipg-modal-city">\u00b7 '+relEsc(d.city)+'</span>':'')+'</div></div>';
    h+='<div class="ipg-modal-summary">'+stat(fmtMoney(total),'Total to these alders',true)+stat(recips.length.toLocaleString(),'Alders funded')+'</div>';
    h+='<div class="ipg-rel-note" style="margin:2px 0 6px">How that giving breaks down by how each alder voted on this ordinance \u2014 two separate public facts side by side, not evidence one caused the other.</div>';
    REL_POS.forEach(p=>{ const g=recips.filter(r=>r.pos===p).sort((a,b)=>b.amt-a.amt); if(!g.length) return;
      const sub=g.reduce((s,r)=>s+r.amt,0);
      h+='<div class="ipg-section-h" style="margin-top:16px;color:'+REL_POS_FILL[p]+'">'+REL_POS_LABEL[p]+' \u2014 '+fmtMoney(sub)+' to '+g.length+' alder'+(g.length===1?'':'s')+'</div>';
      g.forEach(r=>{ h+='<div class="ipg-cf-row ipg-cf-clickable ipg-rel-recipient" data-ward="'+r.w+'">'
        +'<div><div class="name">Ward '+r.w+' \u2014 '+relEsc(r.a.name)+'</div>'
        +'<div class="sub" style="margin-top:5px">'+pill(r.pos)+(predCast(r.w,keyVoteDate(vm))?' <span style="font-size:12px;color:#6a5d4e">* cast by former Ald. '+relEsc(SEAT_CHANGES[+r.w].former)+'</span>':'')+'</div></div>'
        +'<div class="amount">'+fmtMoney(r.amt)+'</div></div>'; });
    });
    h+='<div class="ipg-modal-foot">Press Esc, click outside, or use \u00d7 to close.</div></div></div>';
    document.body.insertAdjacentHTML('beforeend',h);
    wireRelModal();
  }

  function wireRelModal(){
    const ov=document.getElementById('ipg-rel-modal-overlay'); if(!ov) return;
    const escFn=e=>{ if(e.key==='Escape') closeFn(); };
    const closeFn=()=>{ state.relDetailId=null; const e=document.getElementById('ipg-rel-modal-overlay'); if(e) e.remove(); document.removeEventListener('keydown',escFn); };
    document.addEventListener('keydown',escFn);
    ov.addEventListener('click',e=>{ if(e.target===ov) closeFn(); });
    const cb=document.getElementById('ipg-rel-modal-close'); if(cb) cb.onclick=closeFn;
    ov.querySelectorAll('.ipg-rel-recipient').forEach(r=>r.onclick=()=>{ const w=parseInt(r.dataset.ward,10); closeFn(); state.ward=w; state.view='member'; state.cfShowAll=false;state.cfShowOther=false; state.cfCycle='current'; render(); window.scrollTo({top:0,behavior:'smooth'}); });
  }

  // ============================================================
  // FEEDBACK — report a correction / addition / bug
  // ============================================================
  function fbEsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

  // A human-readable snapshot of what the user is looking at, so a report is
  // actionable without guesswork. Pulled straight from app state.
  function fbContext(){
    const bits=[];
    const viewName={member:'Your Alder',ranking:'Compare by Issue',lookup:'Political Spend',relationship:'Follow the money',record:'Voting Record'}[state.view]||state.view;
    bits.push('View: '+viewName);
    if(state.ward){ const a=(D&&D.alders)?alderByWard(state.ward):null; bits.push('Ward '+state.ward+(a?' \u2014 '+a.name:'')); }
    if(state.view==='relationship'){
      const vm=(D&&D.votemeta)?relVoteMeta(state.relVoteCode):null; if(vm) bits.push('Vote: '+vm.full);
      if(state.relDonorId && state.cf && state.cf.donors[state.relDonorId]) bits.push('Donor: '+state.cf.donors[state.relDonorId].name);
    }
    if(state.cfModalDonorId && state.cf && state.cf.donors[state.cfModalDonorId]) bits.push('Donor: '+state.cf.donors[state.cfModalDonorId].name);
    if(state.view==='lookup') bits.push('Sub-view: '+state.cfLookupSub);
    try{ bits.push('Page: '+location.href); }catch(e){}
    return bits.join(' \u00b7 ');
  }

  function feedbackBarHtml(){
    const m=FEEDBACK_CONFIG.methodologyUrl;
    const methSentence = m
      ? 'If you have questions about our data sources and methodology, see our <a href="'+fbEsc(m)+'" target="_blank" rel="noopener">methodology page</a>. '
      : 'If you have questions about our data sources and methodology, a full methodology page is on the way. ';
    return '<div class="ipg-feedback-bar">'
      +'<strong>We\u2019re committed to keeping this data as accurate as possible.</strong> '
      +methSentence
      +'If you spot an error in the data or a visualization, have something to add, or hit a bug, '
      +'<button class="ipg-fb-trigger" type="button">click here to let us know</button>.'
      +'<br><button class="ipg-fb-btn" type="button">Report a correction or bug</button>'
      +'</div>';
  }

  function mountFeedback(){
    document.querySelectorAll('.ipg-fb-trigger, .ipg-fb-btn').forEach(b=>{ b.onclick=openFeedback; });
    if(FEEDBACK_CONFIG.floatingButton!==false && !document.getElementById('ipg-fb-fab')){
      const fab=document.createElement('button');
      fab.id='ipg-fb-fab'; fab.className='ipg-fb-fab'; fab.type='button';
      fab.setAttribute('aria-label','Report a correction or bug');
      fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Feedback</span>';
      fab.onclick=openFeedback;
      document.body.appendChild(fab);
    }
  }

  function openFeedback(){
    const ex=document.getElementById('ipg-fb-overlay'); if(ex) ex.remove();
    const ctx=fbContext();
    const types=['Data correction','Missing data / addition','Bug or display issue','General comment'];
    const h='<div class="ipg-modal-overlay ipg-fb" id="ipg-fb-overlay"><div class="ipg-modal" role="dialog" aria-modal="true" aria-label="Report a correction">'
      +'<button class="ipg-modal-close" id="ipg-fb-close" aria-label="Close">\u00d7</button>'
      +'<div class="ipg-modal-head"><div class="ipg-modal-kicker">Help us keep this accurate</div>'
      +'<div class="ipg-modal-name serif">Report a correction or bug</div>'
      +'<div class="ipg-modal-meta">Tell us what looks wrong or what we\u2019re missing \u2014 the more specific, the faster we can fix it.</div></div>'
      +'<div id="ipg-fb-body">'
      +'<div class="ipg-fb-context"><strong>What you\u2019re viewing:</strong> '+fbEsc(ctx)+'</div>'
      +'<div class="ipg-fb-field"><label>Type</label><select id="ipg-fb-type">'+types.map(t=>'<option>'+t+'</option>').join('')+'</select></div>'
      +'<div class="ipg-fb-field"><label>What\u2019s wrong / what to add <span class="ipg-fb-hint">(required)</span></label>'
      +'<textarea id="ipg-fb-comment" placeholder="e.g. Ward 12\u2019s vote on the budget is shown as Yes, but the roll call shows No."></textarea></div>'
      +'<div class="ipg-fb-field"><label>Source / link with the correct info <span class="ipg-fb-hint">(optional)</span></label><input type="url" id="ipg-fb-link" placeholder="https://\u2026"></div>'
      +'<div class="ipg-fb-field"><label>Screenshots</label><div class="ipg-fb-hint" style="font-size:12.5px;line-height:1.5">Have a screenshot? After sending this, email it to <a href="mailto:'+fbEsc(FEEDBACK_CONFIG.email)+'" style="color:var(--sage,#508F88)">'+fbEsc(FEEDBACK_CONFIG.email)+'</a> and mention what you reported \u2014 we\u2019ll match it to this report.</div></div>'
      +'<div class="ipg-fb-field"><label>Your name <span class="ipg-fb-hint">(optional)</span></label><input type="text" id="ipg-fb-name"></div>'
      +'<div class="ipg-fb-field"><label>Your email <span class="ipg-fb-hint">(optional \u2014 only if you\u2019d like a reply)</span></label><input type="email" id="ipg-fb-email"></div>'
      +'<div class="ipg-fb-actions"><button class="ipg-fb-submit" id="ipg-fb-submit">Send to IPG</button><span class="ipg-fb-status" id="ipg-fb-status"></span></div>'
      +'</div></div></div>';
    document.body.insertAdjacentHTML('beforeend',h);
    wireFeedback();
  }

  function wireFeedback(){
    const ov=document.getElementById('ipg-fb-overlay'); if(!ov) return;
    const escFn=e=>{ if(e.key==='Escape') closeFn(); };
    const closeFn=()=>{ const e=document.getElementById('ipg-fb-overlay'); if(e) e.remove(); document.removeEventListener('keydown',escFn); };
    document.addEventListener('keydown',escFn);
    ov.addEventListener('click',e=>{ if(e.target===ov) closeFn(); });
    const cb=document.getElementById('ipg-fb-close'); if(cb) cb.onclick=closeFn;
    const btn=document.getElementById('ipg-fb-submit'); if(btn) btn.onclick=submitFeedback;
  }

  function fbDone(msg){
    const body=document.getElementById('ipg-fb-body'); if(!body) return;
    body.innerHTML='<div class="ipg-fb-done"><div class="big">\u2713</div><p>'+fbEsc(msg)+'</p></div>';
  }

  function fbMailto(type,comment,link,name,email,ctx){
    const lines=['Type: '+type,'','Comment:',comment,''];
    if(link) lines.push('Source / link: '+link,'');
    lines.push('Context: '+ctx);
    if(name||email) lines.push('','From: '+[name,email].filter(Boolean).join(' / '));
    return 'mailto:'+encodeURIComponent(FEEDBACK_CONFIG.email)
      +'?subject='+encodeURIComponent('[IPG Council Tool] '+type)
      +'&body='+encodeURIComponent(lines.join('\n'));
  }

  async function submitFeedback(){
    const g=id=>document.getElementById(id);
    const comment=(g('ipg-fb-comment').value||'').trim();
    const status=g('ipg-fb-status');
    if(!comment){ status.className='ipg-fb-status err'; status.textContent='Please add a short description first.'; return; }
    const type=g('ipg-fb-type').value, link=(g('ipg-fb-link').value||'').trim();
    const name=(g('ipg-fb-name').value||'').trim(), email=(g('ipg-fb-email').value||'').trim();
    const ctx=fbContext();

    if(FEEDBACK_CONFIG.endpoint){
      const btn=g('ipg-fb-submit'); btn.disabled=true; status.className='ipg-fb-status'; status.textContent='Sending\u2026';
      try{
        const fd=new FormData();
        if(FEEDBACK_CONFIG.accessKey) fd.append('access_key',FEEDBACK_CONFIG.accessKey);
        fd.append('subject','[IPG Council Tool] '+type);
        fd.append('from_name', name||'IPG tool visitor');
        if(email) fd.append('email',email);
        fd.append('type',type);
        fd.append('comment',comment);
        if(link) fd.append('link',link);
        fd.append('context',ctx);
        const r=await fetch(FEEDBACK_CONFIG.endpoint,{method:'POST',headers:{'Accept':'application/json'},body:fd});
        let ok=r.ok; try{ const j=await r.json(); ok = ok && (j.success!==false && j.ok!==false); }catch(e){}
        if(ok){ fbDone('Thank you \u2014 your report reached the IPG team. We review every submission. Have a screenshot? Email it to '+FEEDBACK_CONFIG.email+'.'); return; }
        throw new Error('bad response');
      }catch(e){
        btn.disabled=false; status.className='ipg-fb-status err'; status.textContent='Couldn\u2019t send just now \u2014 ';
        const a=document.createElement('a'); a.href=fbMailto(type,comment,link,name,email,ctx); a.textContent='email it instead'; a.style.color='var(--sage)';
        status.appendChild(a);
      }
    } else {
      window.location.href=fbMailto(type,comment,link,name,email,ctx);
      fbDone('Your email app should have opened with the details filled in. (No mail app? Email '+FEEDBACK_CONFIG.email+' directly.)');
    }
  }

  // Initial render shows a loading skeleton, then fetch populates everything.
  render();
  loadData().then(()=>{ render(); });
})();

