/* school-board-voting-history: built by campaign-finance/tools/build_live.js from school-board/school-board-embed.seo.html. Do not edit. */
;
// ============================================================
// CONFIG
// ============================================================
const IPG_SB_CONFIG = {
  // EXACTLY TWO data fetches, enumerated. SBVOTE-1 D-5 ratified a single fetch;
  // SBFIN-1 ratification 1 deliberately reopens that as an enumerated N=2, both
  // school-board-family artifacts. The feedback endpoint is the only other network
  // target this embed has, and it is a POST the user initiates. [SBF/FETCH] asserts
  // the count, so adding a third is a gate failure and not a silent drift.
  //
  // Both are served by GitHub Pages (ruling 123, 2026-10-22), which serves main as deployed. It
  // replaces GitHub's raw-file address, which is not built for site traffic: short
  // caching and per-IP throttling. Pages has no branch fragment, so D-5's tag-ambiguity
  // hazard, which refs/heads/main/ answered, does not arise; ruling 123 supersedes that form.
  dataUrl: "https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/school-board-data.json",
  financeUrl: "https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/school-board-finance.json",
};

// Corrections inbox — the SAME mechanism the council tool uses, joined
// rather than duplicated (SBVOTE-2 D3). The only per-tool difference is the
// subject prefix, so both tools land in one inbox and sort by prefix.
// NO CREDENTIAL SHIPS: accessKey is null, and a Formspree form id is a public
// submission endpoint, not a token. It reaches an inbox and nothing else —
// in particular it cannot reach the editorial Sheet, directly or otherwise.
const IPG_SB_FEEDBACK = {
  email: 'contact@i4pg.org',
  endpoint: 'https://formspree.io/f/xjgdkkrk',
  accessKey: null,
  subjectPrefix: '[IPG School Board Tool] ',
  // Set once the methodology page exists; null renders the sentence with no link. Mirrors
  // the council's FEEDBACK_CONFIG key (SBFIN-2 F8) so the footer sentence is switchable
  // without a code edit.
  methodologyUrl: null,
  floatingButton: true,
};

(function(){var s=document.createElement("style");s.textContent="\n@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');\n#ipg-sb-app *{box-sizing:border-box;margin:0;padding:0}\n#ipg-sb-app{\n  /* IPG brand palette — the council tool's sixteen tokens at their measured\n     values. Shared PALETTE, not shared code. */\n  --cream:#F6EFE9; --sage:#508F88; --teal:#044147; --tan:#EBDAC6;\n  --ink:#342828; --white:#FFFFFF;\n  --aff:#044147;  --aff-bg:#dCEae8;\n  --opp:#B0553A;  --opp-bg:#f1e1dc;\n  --neu:#9a8e74;  --neu-bg:#efe7d8;\n  --nd:#a9a299;   --nd-bg:#e9e4dc;\n  --line:#dcd2c4;\n  /* The council's warm-grey text ramp, TOKENISED here rather than copied as\n     literals (SBVOTE-2 B.4). In the council file these five values appear\n     ~85 times as bare hex and drift the moment either tool is touched. */\n  --ink-muted:#9a8e7e;   /* muted body / empty-state text */\n  --ink-label:#7d7264;   /* uppercase labels, legends */\n  --ink-mid:#6a5d4e;     /* inactive tabs, footer emphasis, status */\n  --ink-deep:#5a5048;    /* matrix row labels, dense description text */\n  --ink-nd:#8c8479;      /* no-data / not-recorded text */\n  font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;\n  color:var(--ink); background:var(--cream);\n  line-height:1.55;\n  --content:1080px;\n  /* Full-bleed: break out of the host content column so the coloured bands\n     span the viewport, then re-centre content with padding-inline:max(...),\n     so it reads as a real site section rather than a pasted island. The\n     council tool's mechanism, copied. */\n  width:100vw; max-width:100vw;\n  position:relative; left:50%; right:50%; margin-left:-50vw; margin-right:-50vw;\n  -webkit-font-smoothing:antialiased;\n}\n/* The ONE serif stack, matching the council's post-SBVOTE-2/A normalisation. */\n#ipg-sb-app .serif{font-family:Georgia, ui-serif, serif; font-weight:700; letter-spacing:-.01em}\n#ipg-sb-app a{color:var(--sage)}\n\n/* HEADER BAND */\n#ipg-sb-app .ipg-sb-head{\n  background:var(--teal); color:var(--cream);\n  padding:38px max(30px,calc((100% - var(--content))/2)) 34px; position:relative; overflow:hidden;\n}\n#ipg-sb-app .ipg-sb-head::after{\n  /* tan + sage stepped accent echoing the brand cover */\n  content:''; position:absolute; left:0; right:0; bottom:0; height:10px;\n  background:linear-gradient(90deg,var(--sage) 0 62%,var(--tan) 62% 100%);\n}\n#ipg-sb-app .ipg-sb-track{display:flex;align-items:center;gap:8px;margin:0 0 14px;font-family:Georgia,ui-serif,serif;font-size:18px;line-height:1;color:#F6EFE9;letter-spacing:0;text-transform:none}\n#ipg-sb-app .ipg-sb-track b{font-weight:700}\n#ipg-sb-app .ipg-sb-track svg{flex:none;width:22px;height:22px}\n#ipg-sb-app h1.ipg-sb-title{\n  font-size:clamp(28px,4.6vw,46px); line-height:1.04; max-width:20ch; color:var(--cream);\n}\n#ipg-sb-app .ipg-sb-sub{margin-top:14px;font-size:15.5px;color:#cfe0dd;font-weight:400}\n\n/* TABS */\n#ipg-sb-app .ipg-sb-tabs{display:flex;background:var(--tan);border-bottom:1px solid var(--line);\n  padding-inline:max(0px,calc((100% - var(--content))/2));overflow-x:auto}\n#ipg-sb-app .ipg-sb-tab{\n  font-family:inherit;font-weight:600;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase;\n  padding:16px 22px;cursor:pointer;border:none;background:none;color:var(--ink-mid);\n  border-bottom:3px solid transparent;flex:0 0 auto;\n}\n#ipg-sb-app .ipg-sb-tab.active{color:var(--teal);border-bottom-color:var(--sage);background:var(--cream)}\n\n#ipg-sb-app .ipg-sb-body{padding:28px max(30px,calc((100% - var(--content))/2)) 8px}\n\n/* CARDS + CONTROLS */\n#ipg-sb-app .ipg-sb-card{background:var(--white);border:1px solid var(--line);border-radius:10px;\n  padding:20px;margin-bottom:18px}\n#ipg-sb-app .ipg-sb-row{display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}\n#ipg-sb-app label{font-weight:600;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-label)}\n#ipg-sb-app select,#ipg-sb-app input[type=search]{font-family:'Poppins',sans-serif;font-size:14.5px;\n  padding:11px 12px;border:1.5px solid var(--line);border-radius:8px;background:var(--white);\n  color:var(--ink);max-width:100%}\n#ipg-sb-app select:focus,#ipg-sb-app input:focus{outline:2.5px solid var(--sage);outline-offset:1px} #ipg-sb-app button:focus-visible,#ipg-sb-app .ipg-sb-tab:focus-visible,#ipg-sb-app a:focus-visible,#ipg-sb-app [tabindex]:focus-visible{outline:2px solid var(--sage);outline-offset:2px}\n\n/* MEMBER IDENTITY */\n#ipg-sb-app .ipg-sb-seat{font-size:11px;letter-spacing:.14em;text-transform:uppercase;\n  color:var(--ink-label);font-weight:600}\n#ipg-sb-app .ipg-sb-name{font-size:clamp(22px,3.4vw,30px);line-height:1.15;color:var(--teal)}\n#ipg-sb-app .ipg-sb-badge{display:inline-block;font-size:10.5px;font-weight:600;letter-spacing:.06em;\n  text-transform:uppercase;padding:3px 9px;border-radius:20px;line-height:1.4;\n  color:#fff;background:var(--teal);margin-left:9px;vertical-align:middle}\n#ipg-sb-app .ipg-sb-meta{color:var(--ink-mid);font-size:13px;margin-top:8px}\n\n/* SBV-BOARD-1 — THE BOARD (roster rows). Same clickable-row idiom as\n   .ipg-sb-spend-row, named for its own surface rather than borrowed, so a\n   change to the finance row's treatment cannot silently restyle the roster. */\n#ipg-sb-app .ipg-sb-roster-row{display:flex;gap:14px;align-items:flex-start;\n  padding:14px 0;border-bottom:1px solid var(--line);cursor:pointer}\n#ipg-sb-app .ipg-sb-roster-row:last-child{border-bottom:none}\n#ipg-sb-app .ipg-sb-roster-row:hover{background:var(--tan)}\n#ipg-sb-app .ipg-sb-roster-seat{flex:0 0 108px;font-size:11px;letter-spacing:.14em;\n  text-transform:uppercase;color:var(--ink-label);font-weight:600}\n#ipg-sb-app .ipg-sb-roster-main{flex:1 1 auto;min-width:0}\n#ipg-sb-app .ipg-sb-roster-name{font-size:16px;color:var(--teal);font-weight:600}\n#ipg-sb-app .ipg-sb-roster-row .ipg-sb-meta{margin-top:3px}\n\n/* SBV-BOARD-1 — R-BR2 vote-source attribution footer */\n#ipg-sb-app .ipg-sb-votesrc{margin:14px 0 0;padding-top:12px;border-top:1px solid var(--line);\n  color:var(--ink-mid);font-size:12px}\n#ipg-sb-app .ipg-sb-votesrc a{color:var(--teal)}\n\n/* POSITION PILLS — the tinted key-vote idiom */\n#ipg-sb-app .ipg-sb-pill{display:inline-block;font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;padding:8px 13px;\n  border-radius:20px;border:1.5px solid transparent;white-space:nowrap;line-height:1.4}\n/* Four display states, four distinct treatments. `pill-norecord` is deliberately\n   NOT the same treatment as `pill-neu`: an entered position and a missing\n   record must not read alike. */\n#ipg-sb-app .pill-aff{color:var(--aff);background:var(--aff-bg);border-color:var(--aff)}\n#ipg-sb-app .pill-opp{color:var(--opp);background:var(--opp-bg);border-color:var(--opp)}\n#ipg-sb-app .pill-neu{color:#7c6f4f;background:var(--neu-bg);border-color:var(--neu)}\n#ipg-sb-app .pill-norecord{color:var(--ink-nd);background:transparent;border-color:var(--nd);\n  border-style:dashed;font-style:italic}\n\n/* KEY-VOTE LIST (member view) */\n#ipg-sb-app .ipg-sb-vote{border-top:1px solid var(--line);padding:14px 4px}\n#ipg-sb-app .ipg-sb-vote:first-of-type{border-top:0}\n#ipg-sb-app .ipg-sb-vote h4{font-size:15px;font-weight:500;line-height:1.3;color:var(--ink);margin-bottom:3px}\n#ipg-sb-app .ipg-sb-when{font-size:12px;color:var(--ink-muted)}\n#ipg-sb-app .ipg-sb-vote p{font-size:13px;color:var(--ink-mid);margin:6px 0;line-height:1.5}\n\n/* COMPLETE RECORD — card-per-vote, the council's .rec-vote idiom */\n#ipg-sb-app .ipg-sb-rec{display:flex;flex-direction:column}\n#ipg-sb-app .ipg-sb-rec-vote{border-top:1px solid var(--line);padding:14px 4px;display:grid;\n  grid-template-columns:1fr auto;gap:6px 14px;align-items:center;transition:background .12s}\n#ipg-sb-app .ipg-sb-rec-vote:last-child{border-bottom:1px solid var(--line)}\n#ipg-sb-app .ipg-sb-rec-vote:hover{background:rgba(80,143,136,.06)}\n#ipg-sb-app .ipg-sb-rec-meta{font-size:12px;color:#8a7d6e;display:flex;gap:9px;flex-wrap:wrap;\n  align-items:center;margin-bottom:3px}\n#ipg-sb-app .ipg-sb-rec-tag{font-size:11px;font-weight:500;padding:2px 8px;border-radius:999px;\n  background:var(--tan);color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-rec-title{font-size:15px;font-weight:500;line-height:1.3;color:var(--ink)}\n/* PS-153: in Complete record a vote's title is the way into its card. A button, so it is\n   reachable by keyboard, dressed as the title it replaces. */\n#ipg-sb-app button.ipg-sb-rec-title{display:block;width:100%;background:none;border:0;padding:0;margin:0;\n  font-family:inherit;text-align:left;cursor:pointer}\n#ipg-sb-app button.ipg-sb-rec-title:hover,#ipg-sb-app button.ipg-sb-rec-title:focus-visible{color:var(--teal);text-decoration:underline}\n/* PS-152: the data-through line, once under the tab strip on every view. */\n#ipg-sb-app .ipg-sb-through{color:var(--ink-mid);font-size:12.5px;line-height:1.45;\n  padding:14px max(30px,calc((100% - var(--content))/2)) 0}\n/* PS-153: the vote card's own rows. */\n#ipg-sb-app .ipg-sb-vc-tally{font-size:14px;font-weight:600;color:var(--ink);margin:4px 0 12px}\n#ipg-sb-app .ipg-sb-vc-seat{border-top:1px solid var(--line);padding:9px 2px;font-size:14px;line-height:1.35;color:var(--ink)}\n#ipg-sb-app .ipg-sb-vc-actions{margin-top:14px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;font-size:13px}\n#ipg-sb-app .ipg-sb-vc-actions{border-top:1px solid var(--line);padding-top:14px}\n#ipg-sb-app .ipg-sb-vc-actions .ipg-sb-more{margin-top:0}\n/* \"See all votes\" is a link to the reader and a button to the page: it navigates nowhere. */\n#ipg-sb-app .ipg-sb-vc-link{background:none;border:0;padding:0;font:inherit;color:var(--teal);\n  text-decoration:underline;cursor:pointer}\n/* The card is taller than a phone's screen. The shared modal rule stretches a panel to the\n   overlay's height, which leaves a long card's foot outside its own background; the card\n   takes its content's height instead. Scoped to the card: the shared rule is untouched. */\n#ipg-sb-app #ipg-sb-vote-overlay .ipg-sb-modal{align-self:flex-start}\n/* SBV-PORT-1 G4 — the featured marker (PS-123), the cast-by asterisk and its\n   attribution (PS-121/R5a), the key-votes section and the outcome group heads\n   (PS-124). Box-sizing is inherited from the app reset, not re-declared. */\n#ipg-sb-app .ipg-sb-star{font-size:11px;font-weight:600;letter-spacing:.04em;\n  color:var(--ink-mid);white-space:nowrap;margin-left:6px}\n#ipg-sb-app .ipg-sb-castby-mark{text-decoration:none;border:0;cursor:help;\n  font-weight:700;color:var(--ink-mid);margin-left:3px}\n#ipg-sb-app .ipg-sb-castby{font-size:11.5px;color:var(--ink-mid);font-style:italic;\n  margin-top:3px;line-height:1.35}\n#ipg-sb-app .ipg-sb-keyvotes{margin-bottom:18px}\n#ipg-sb-app .ipg-sb-keyvotes h4{font-size:13px;font-weight:700;letter-spacing:.05em;\n  text-transform:uppercase;color:var(--ink-mid);margin:0 0 8px}\n/* HALT (iii): the member page's full-record button, the council's .rec-expand form. */\n#ipg-sb-app .ipg-sb-rec-expand{margin:6px 0 4px;font-size:13.5px;font-weight:600;color:var(--sage);background:none;border:none;cursor:pointer;text-decoration:underline;font-family:'Poppins',sans-serif;padding:0}\n#ipg-sb-app .ipg-sb-outcome-head{font-size:13px;font-weight:700;letter-spacing:.05em;\n  text-transform:uppercase;color:var(--ink-mid);margin:18px 0 8px}\n#ipg-sb-app .ipg-sb-rec-right{display:flex;align-items:center;gap:14px;justify-self:end}\n/* The louder solid chip the council uses on the record surface. */\n#ipg-sb-app .ipg-sb-rec-pos{font-size:12px;font-weight:700;padding:5px 12px;border-radius:8px;\n  white-space:nowrap;min-width:96px;text-align:center}\n#ipg-sb-app .ipg-sb-rec-pos.aff{background:var(--aff);color:#fff}\n#ipg-sb-app .ipg-sb-rec-pos.opp{background:var(--opp);color:#fff}\n#ipg-sb-app .ipg-sb-rec-pos.neu{background:var(--neu);color:#fff}\n#ipg-sb-app .ipg-sb-rec-pos.norecord{background:var(--nd-bg);color:var(--ink-nd);\n  border:1px dashed var(--nd);font-style:italic;font-weight:600}\n\n/* ALL-SEATS MATRIX — the council's compare-by-issue idiom, with its legend */\n#ipg-sb-app .ipg-sb-mx-legend{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;\n  color:var(--ink-label);margin:2px 0 12px}\n#ipg-sb-app .mx-key{font-weight:700;font-size:11px;letter-spacing:.03em;padding:3px 9px;border-radius:14px}\n#ipg-sb-app .mx-key.mx-aff{color:var(--aff);background:var(--aff-bg)}\n#ipg-sb-app .mx-key.mx-opp{color:var(--opp);background:var(--opp-bg)}\n#ipg-sb-app .mx-key.mx-neu{color:#7c6f4f;background:var(--neu-bg)}\n#ipg-sb-app .mx-key.mx-na{color:var(--ink-nd);background:var(--nd-bg)}\n#ipg-sb-app .ipg-sb-matrix-wrap{overflow:auto;max-height:70vh;-webkit-overflow-scrolling:touch;\n  border:1px solid var(--line);border-radius:10px}\n#ipg-sb-app table.ipg-sb-matrix{border-collapse:collapse;width:100%;font-size:12.5px}\n#ipg-sb-app .ipg-sb-matrix th,#ipg-sb-app .ipg-sb-matrix td{padding:8px 10px;\n  border-bottom:1px solid var(--line);text-align:center;white-space:nowrap}\n#ipg-sb-app .ipg-sb-matrix thead th{background:var(--cream);vertical-align:bottom;position:sticky;top:0;z-index:3}\n#ipg-sb-app .ipg-sb-matrix .seat-col{text-align:left;position:sticky;left:0;background:var(--cream);\n  z-index:2;font-weight:500;color:var(--ink-deep)}\n#ipg-sb-app .ipg-sb-matrix thead .seat-col{z-index:5}\n#ipg-sb-app .ipg-sb-matrix td.mx-aff{background:var(--aff-bg);color:var(--aff);font-weight:600}\n#ipg-sb-app .ipg-sb-matrix td.mx-opp{background:var(--opp-bg);color:var(--opp);font-weight:600}\n#ipg-sb-app .ipg-sb-matrix td.mx-neu{background:var(--neu-bg);color:#7c6f4f;font-weight:600}\n#ipg-sb-app .ipg-sb-matrix td.mx-na{color:#b3a899}\n#ipg-sb-app .ipg-sb-matrix .vacant-row .seat-col{font-style:italic;color:var(--ink-nd)}\n\n/* FILTER CHIPS */\n#ipg-sb-app .ipg-sb-chips{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}\n#ipg-sb-app .ipg-sb-chip{font-family:inherit;font-size:11px;font-weight:500;padding:2px 10px;\n  border-radius:999px;border:1px solid var(--line);background:var(--white);cursor:pointer;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-chip[aria-pressed=\"true\"]{background:var(--sage);color:var(--white);border-color:var(--sage)}\n\n/* STATES */\n#ipg-sb-app .ipg-sb-empty{padding:50px 20px;text-align:center;color:var(--ink-muted);font-size:17px}\n#ipg-sb-app .ipg-sb-err{background:var(--opp-bg);border:1px solid var(--opp);border-radius:10px;\n  padding:16px 18px;color:var(--opp);font-size:15px;line-height:1.5}\n\n/* METHODOLOGY */\n#ipg-sb-app .ipg-sb-meth h3{font-family:Georgia, ui-serif, serif;font-size:16px;margin:18px 0 6px;color:var(--ink)}\n#ipg-sb-app .ipg-sb-meth h3:first-child{margin-top:0}\n#ipg-sb-app .ipg-sb-meth p,#ipg-sb-app .ipg-sb-meth li{font-size:14.5px;margin-bottom:8px;color:var(--ink-mid);line-height:1.6}\n#ipg-sb-app .ipg-sb-meth ul{padding-left:20px}\n#ipg-sb-app .ipg-sb-meth p.ipg-sb-meth-credit{margin-top:22px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-fb-btn{display:inline-block;margin-top:12px;font-family:'Poppins',sans-serif;\n  font-weight:600;font-size:12.5px;letter-spacing:.02em;color:var(--white);background:var(--sage);\n  border:none;border-radius:8px;padding:9px 16px;cursor:pointer}\n#ipg-sb-app .ipg-sb-fb-btn:hover{background:var(--teal)}\n\n/* FOOTER */\n/* ---- SBFIN-4 C: modal chrome, aligned to the council's measured values ----\n   Every value below is transcribed from elections/reference/council-embed.html; the render\n   fixture re-reads that file and compares, so a typed or eyeballed value fails a check.\n   Scoped to `.ipg-sb-modal` on purpose: the council carries a global rule AND a\n   modal-scoped override (.ipg-modal .ipg-section-h l.589, .ipg-modal .ipg-cf-row l.593),\n   so aligning the modal must not restyle the member page or Political Spend. */\n#ipg-sb-app .ipg-sb-modal-foot{font-size:11.5px;color:#9a8e7e;margin-top:18px;\n  text-align:center;font-style:italic}\n#ipg-sb-app .ipg-sb-modal .ipg-sb-fin-sub{font-size:13px;font-weight:700;letter-spacing:.14em;\n  text-transform:uppercase;color:var(--sage);margin:24px 0 12px;padding-bottom:9px;\n  border-bottom:2px solid var(--tan)}\n/* SBFIN-5 A / D-3 — the first four declarations are copied from the council's\n   .ipg-modal .ipg-cf-row, which is the alignment target. They are NOT a fix for\n   \"the amount cannot align\": this row already resolved display:flex with\n   justify-content:space-between and gap:14px from the page rule below, so\n   single-line rows already read name-left / amount-right. The measured delta is\n   flex vs grid 1fr auto, plus align-items — this tool resolved `stretch` where the\n   council declares `flex-start` — and it shows when the NAME WRAPS: under grid the\n   amount column keeps its natural width and stays top-aligned. */\n#ipg-sb-app .ipg-sb-modal .ipg-sb-donor{display:grid;grid-template-columns:1fr auto;gap:14px;\n  align-items:flex-start;\n  background:var(--white);border:1px solid var(--line);\n  border-radius:10px;padding:13px 16px;margin-bottom:8px}\n/* SBFIN-5 A / D-4 — the in-modal stat tile goes white, matching the council's\n   .ipg-modal-summary .ipg-stat. SCOPED TO THE MODAL deliberately: the tile rule is\n   shared with the member page (SCOPE-CENSUS `both` bucket), and re-colouring it at\n   the page rule would repaint the member-page finance tiles too, which this HALT's\n   class 3 forbids. Background only — the tile's box model is untouched. */\n#ipg-sb-app .ipg-sb-modal .ipg-sb-stat{background:var(--white)}\n/* SBFIN-5 B / D-5 — the nested child set. No child idiom existed in either embed, so this\n   is new vocabulary rather than an alignment; the AFFORDANCE is not new — the parent row\n   reuses .ipg-sb-donor-click, this tool's existing clickable-row idiom (the brief named\n   council's .ipg-cf-clickable, which does not exist in this file; substitution reported).\n   Children read as subordinate by being smaller than the parent on every axis — 8px radius\n   against 10px, 9px 13px padding against 13px 16px, 13.5px amount against the parent's —\n   and by hanging off a tan left rail that carries the nesting without a connector. */\n#ipg-sb-app .ipg-sb-modal .ipg-sb-recip{align-items:center}\n#ipg-sb-app .ipg-sb-modal .ipg-sb-recip.open{border-color:var(--sage)}\n#ipg-sb-app .ipg-sb-caret{display:inline-block;width:11px;color:var(--sage);font-size:11px}\n#ipg-sb-app .ipg-sb-kids{margin:-4px 0 8px 16px;border-left:2px solid var(--tan);\n  padding-left:11px}\n#ipg-sb-app .ipg-sb-kidhead{display:flex;justify-content:space-between;gap:12px;\n  margin:8px 0 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;\n  font-weight:600;color:var(--ink-label)}\n#ipg-sb-app .ipg-sb-kidhead .a{font-variant-numeric:tabular-nums;letter-spacing:0}\n#ipg-sb-app .ipg-sb-kid{display:grid;grid-template-columns:1fr auto;gap:12px;\n  align-items:flex-start;background:var(--white);border:1px solid var(--line);\n  border-radius:8px;padding:9px 13px;margin-bottom:5px;font-size:13px}\n#ipg-sb-app .ipg-sb-kid .l{display:flex;align-items:center;gap:8px;flex-wrap:wrap;\n  color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-kid .a{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums;\n  font-size:13.5px}\n/* ---- SBFIN-3: IE rows, the three-stream industry row ---- */\n#ipg-sb-app .ipg-sb-pac-tag{display:inline-block;padding:1px 7px;border-radius:999px;\n  background:var(--neu-bg);color:var(--ink-mid);font-size:11px;font-weight:600}\n#ipg-sb-app .ipg-sb-indrow{display:block;width:100%;text-align:left;border:0;background:none;\n  font:inherit;cursor:pointer;padding:9px 6px;border-bottom:1px solid var(--line);color:var(--ink)}\n#ipg-sb-app .ipg-sb-indrow:hover{background:var(--neu-bg)}\n#ipg-sb-app .ipg-sb-indrow-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}\n#ipg-sb-app .ipg-sb-indrow-top .n{font-weight:600;font-size:14px}\n#ipg-sb-app .ipg-sb-indrow-top .a{font-weight:600;white-space:nowrap}\n#ipg-sb-app .ipg-sb-indrow-top .lab{font-weight:400;font-size:11px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-dollarbar.mini{height:12px;margin:6px 0 5px;border-radius:4px}\n#ipg-sb-app .ipg-sb-indrow-parts{font-size:12px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-indrow-parts .sep{opacity:.5;margin:0 2px}\n#ipg-sb-app .ipg-sb-streamkey{flex-direction:row;flex-wrap:wrap;gap:14px;margin:2px 0 8px}\n#ipg-sb-app .ipg-sb-streamkey span{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-streamkey i{width:11px;height:11px;border-radius:3px}\n/* ---- SBFIN-2 C: Political Spend sub-tabs, filters, mix rows ---- */\n#ipg-sb-app .ipg-sb-subtabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}\n#ipg-sb-app .ipg-sb-subtab{border:1px solid var(--line);background:var(--white);color:var(--ink-mid);\n  padding:7px 13px;border-radius:999px;font:inherit;font-size:13px;cursor:pointer}\n#ipg-sb-app .ipg-sb-subtab:hover{background:var(--neu-bg)}\n#ipg-sb-app .ipg-sb-subtab.active{background:var(--teal);border-color:var(--teal);color:#fff;font-weight:600}\n#ipg-sb-app .ipg-sb-filters{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}\n#ipg-sb-app .ipg-sb-field{display:flex;flex-direction:column;gap:4px;flex:0 1 auto}\n#ipg-sb-app .ipg-sb-field.grow{flex:2 1 240px}\n#ipg-sb-app .ipg-sb-field label{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-field input,#ipg-sb-app .ipg-sb-field select{\n  border:1px solid var(--line);border-radius:7px;padding:7px 9px;font:inherit;font-size:13px;\n  background:var(--white);color:var(--ink)}\n#ipg-sb-app .ipg-sb-mixrow{padding:10px 0;border-bottom:1px solid var(--line)}\n#ipg-sb-app .ipg-sb-mixhead{display:flex;width:100%;justify-content:space-between;gap:12px;\n  align-items:baseline;border:0;background:none;font:inherit;text-align:left;cursor:pointer;\n  color:var(--ink);padding:2px 0 6px}\n#ipg-sb-app .ipg-sb-mixhead:hover{text-decoration:underline}\n#ipg-sb-app .ipg-sb-mixhead .a{font-weight:600;white-space:nowrap}\n#ipg-sb-app .ipg-sb-bar-seg.static{cursor:default}\n#ipg-sb-app .ipg-sb-verified-pill{display:inline-block;padding:1px 7px;border-radius:999px;\n  background:var(--aff-bg);color:var(--teal);font-size:11px;font-weight:600}\n/* ---- SBFIN-2 B: labeled industry bar, donor profile, verified block ---- */\n#ipg-sb-app .ipg-sb-verified{display:inline-block;margin:10px 0 2px;padding:4px 10px;border-radius:999px;\n  background:var(--aff-bg);color:var(--teal);font-size:12px;font-weight:600;letter-spacing:.02em}\n#ipg-sb-app .ipg-sb-dollarbar{display:flex;width:100%;height:34px;border-radius:7px;overflow:hidden;\n  margin:6px 0 10px;border:1px solid var(--line)}\n#ipg-sb-app .ipg-sb-bar-seg{border:0;padding:0 6px;cursor:pointer;color:#fff;font:inherit;\n  display:flex;align-items:center;justify-content:space-between;gap:6px;overflow:hidden;min-width:0}\n#ipg-sb-app .ipg-sb-bar-seg .l{font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#ipg-sb-app .ipg-sb-bar-seg .p{font-size:11px;opacity:.85;white-space:nowrap}\n#ipg-sb-app .ipg-sb-bar-legend{display:flex;flex-direction:column;gap:2px;margin:0 0 12px}\n#ipg-sb-app .ipg-sb-legend-item{display:flex;align-items:center;gap:8px;padding:5px 6px;border:0;\n  background:none;font:inherit;text-align:left;cursor:pointer;border-radius:6px;color:var(--ink)}\n#ipg-sb-app .ipg-sb-legend-item:hover{background:var(--neu-bg)}\n#ipg-sb-app .ipg-sb-legend-item.dim{opacity:.42}\n#ipg-sb-app .ipg-sb-legend-item i{width:11px;height:11px;border-radius:3px;flex:0 0 auto}\n#ipg-sb-app .ipg-sb-legend-item .l{flex:1 1 auto;font-size:13px}\n#ipg-sb-app .ipg-sb-legend-item .p{font-size:12px;color:var(--ink-mid);width:48px;text-align:right}\n#ipg-sb-app .ipg-sb-legend-item .a{font-size:13px;font-weight:600;width:96px;text-align:right}\n#ipg-sb-app .ipg-sb-filterbar{margin:12px 0 8px;padding:9px 12px;background:var(--neu-bg);\n  border-radius:8px;font-size:13px;color:var(--ink)}\n#ipg-sb-app .ipg-sb-donor-click{display:flex;width:100%;text-align:left;border:0;background:none;\n  font:inherit;cursor:pointer;border-radius:6px}\n#ipg-sb-app .ipg-sb-donor-click:hover{background:var(--neu-bg)}\n#ipg-sb-app .ipg-sb-chip-ind{display:inline-block;padding:2px 8px;border-radius:999px;color:#fff;\n  font-size:11px;font-weight:600;margin-right:4px}\n#ipg-sb-app .ipg-sb-dtype,#ipg-sb-app .ipg-sb-dscope{font-size:12px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-role{font-size:11px;color:var(--ink-mid);font-weight:400}\n#ipg-sb-app .ipg-sb-item{display:flex;justify-content:space-between;gap:12px;padding:7px 2px;\n  border-bottom:1px solid var(--line);font-size:13px}\n#ipg-sb-app .ipg-sb-item .l{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n#ipg-sb-app .ipg-sb-item .a{font-weight:600;white-space:nowrap}\n#ipg-sb-app .ipg-sb-ichip{display:inline-block;padding:1px 7px;border-radius:999px;font-size:11px;\n  background:var(--neu-bg);color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-feedback-bar{margin-top:22px;padding:16px 18px;background:var(--white);\n  border:1px solid var(--line);border-radius:10px;font-size:13.5px;line-height:1.55;color:var(--ink)}\n#ipg-sb-app .ipg-sb-fb-inline{border:0;background:none;padding:0;font:inherit;color:var(--teal);\n  text-decoration:underline;cursor:pointer}\n#ipg-sb-app .ipg-sb-foot{margin-top:26px;padding:22px max(30px,calc((100% - var(--content))/2)) 30px;\n  border-top:1px solid var(--line);font-size:12.5px;line-height:1.65;color:#8a7e70;background:var(--tan)}\n#ipg-sb-app .ipg-sb-foot strong{color:var(--ink-mid)}\n\n/* FEEDBACK — FAB, modal. Unprefixed like the council's, because the modal\n   mounts outside the app subtree; the palette is re-declared on .ipg-sb-modal\n   so tokens resolve there (the council's scoping decision, copied). */\n.ipg-sb-fb-fab{position:fixed;right:20px;bottom:20px;z-index:9990;font-family:'Poppins',sans-serif;\n  font-weight:600;font-size:12.5px;color:#fff;background:#044147;border:none;border-radius:30px;\n  padding:11px 16px;cursor:pointer;display:flex;align-items:center;gap:7px;\n  box-shadow:0 6px 18px -4px rgba(4,65,71,.45)}\n.ipg-sb-fb-fab:hover{background:#0a5a5e}\n.ipg-sb-fb-fab svg{width:15px;height:15px}\n.ipg-sb-modal-overlay{position:fixed;inset:0;z-index:9995;background:rgba(52,40,40,.55);\n  display:flex;align-items:flex-start;justify-content:center;padding:40px 20px;overflow-y:auto;\n  font-family:'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}\n.ipg-sb-modal{\n  background:#F6EFE9;border-radius:14px;max-width:min(680px,calc(100vw - 40px));width:100%;\n  box-shadow:0 24px 48px -10px rgba(4,65,71,.35),0 0 0 1px #dcd2c4;\n  padding:32px 32px 26px;position:relative;\n  --cream:#F6EFE9; --sage:#508F88; --teal:#044147; --tan:#EBDAC6;\n  --ink:#342828; --white:#FFFFFF; --line:#dcd2c4; --neu-bg:#efe7d8;\n  --ink-muted:#9a8e7e; --ink-label:#7d7264; --ink-mid:#6a5d4e;\n  color:var(--ink);\n}\n/* SBFIN-5 A — the padding above is DEAD without these two rules. `#ipg-sb-app *`\n   (l.94) declares padding at specificity (1,0,0); the two rules above are (0,1,0),\n   so the reset won and both computed to 0px: the overlay had no gutter and the\n   panel no interior padding. Re-declared here at (1,1,0) so the authored values\n   actually reach the element.\n   The box model is deliberately NOT touched. The panel stays border-box from the\n   l.94 reset, which is what `max-width:min(680px,calc(100vw - 40px))` above, and\n   `max-width:100vw` and `calc(50% - 10px)` in the mobile block, were each written\n   for. See the mobile block for the specificity that keeps those rules winning. */\n#ipg-sb-app .ipg-sb-modal-overlay{padding:40px 20px}\n#ipg-sb-app .ipg-sb-modal{padding:32px 32px 26px}\n.ipg-sb-modal-close{position:absolute;top:14px;right:18px;font-size:28px;font-weight:300;line-height:1;\n  width:32px;height:32px;border:none;background:none;cursor:pointer;color:var(--ink-muted)}\n.ipg-sb-modal-close:hover{color:var(--teal)}\n.ipg-sb-modal-head{margin-bottom:18px;padding-right:30px}\n.ipg-sb-modal-kicker{font-weight:600;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;\n  color:var(--sage);margin-bottom:6px}\n.ipg-sb-modal-name{font-size:clamp(22px,3.4vw,30px);line-height:1.15;color:var(--teal);\n  font-family:Georgia, ui-serif, serif;font-weight:700;letter-spacing:-.01em;margin-bottom:10px}\n.ipg-sb-modal-meta{font-size:13px;color:var(--ink-mid);line-height:1.5}\n.ipg-sb-fb-field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}\n.ipg-sb-fb-field label{font-weight:600;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-label)}\n.ipg-sb-fb-field input,.ipg-sb-fb-field select,.ipg-sb-fb-field textarea{\n  font-family:'Poppins',sans-serif;font-size:14.5px;padding:11px 12px;border:1.5px solid var(--line);\n  border-radius:8px;background:#fff;color:var(--ink)}\n.ipg-sb-fb-field textarea{min-height:96px;resize:vertical;line-height:1.5}\n.ipg-sb-fb-field input:focus,.ipg-sb-fb-field select:focus,.ipg-sb-fb-field textarea:focus{\n  outline:2.5px solid var(--sage);outline-offset:1px}\n.ipg-sb-fb-hint{font-size:11.5px;color:var(--ink-muted);font-weight:400;text-transform:none;letter-spacing:0}\n.ipg-sb-fb-context{font-size:11.5px;color:var(--ink-label);background:var(--neu-bg);border-radius:8px;\n  padding:9px 11px;margin-bottom:16px;line-height:1.45}\n.ipg-sb-fb-actions{display:flex;gap:12px;align-items:center;margin-top:6px;flex-wrap:wrap}\n.ipg-sb-fb-submit{font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;color:#fff;\n  background:var(--teal);border:none;border-radius:9px;padding:11px 20px;cursor:pointer}\n.ipg-sb-fb-submit:hover{background:#0a5a5e}\n.ipg-sb-fb-submit:disabled{opacity:.55;cursor:default}\n.ipg-sb-fb-status{font-size:12.5px;color:var(--ink-mid)}\n.ipg-sb-fb-status.err{color:#B0553A}\n.ipg-sb-fb-done{text-align:center;padding:22px 6px}\n.ipg-sb-fb-done .big{font-size:36px;line-height:1;color:var(--sage)}\n.ipg-sb-fb-done p{margin-top:12px;font-size:14.5px;color:var(--ink);line-height:1.5}\n\n/* ---- SBFIN-1: finance section + spend-by-member ------------------------\n   Reuses the warm-grey ramp and the tokenised properties from SBVOTE-2 B; no\n   new colour is introduced except the two IE stream colours, which are the\n   council's own values carried across so the two tools read alike. */\n#ipg-sb-app .ipg-sb-fin-h{font-size:13px;letter-spacing:.09em;text-transform:uppercase;\n  color:var(--ink-mid);font-weight:600;margin-bottom:14px}\n#ipg-sb-app .ipg-sb-fin-sub{margin:18px 0 8px;font-weight:600;color:var(--ink);font-size:14px}\n#ipg-sb-app .ipg-sb-stats{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 4px}\n#ipg-sb-app .ipg-sb-stat{flex:1 1 120px;background:var(--tan);border:1px solid var(--line);\n  border-radius:10px;padding:12px 14px}\n#ipg-sb-app .ipg-sb-stat .v{font-size:20px;font-weight:600;color:var(--ink);\n  font-variant-numeric:tabular-nums}\n#ipg-sb-app .ipg-sb-stat .l{font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;\n  color:var(--ink-mid);margin-top:3px}\n#ipg-sb-app .ipg-sb-smallgifts{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:4px 0 16px;padding:10px 14px;border-radius:10px;background:#F7EBD3;border-left:4px solid #D4A24C}\n#ipg-sb-app .ipg-sb-smallgifts .k{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#6a5d4e}\n#ipg-sb-app .ipg-sb-smallgifts .v{font-family:Georgia,ui-serif,serif;font-size:20px;font-weight:700;color:#342828}\n#ipg-sb-app .ipg-sb-smallgifts .s{font-size:13px;color:#6a5d4e}\n#ipg-sb-app .ipg-sb-smallgifts .n{flex-basis:100%;font-size:11.5px;color:#7d7264}\n#ipg-sb-app .ipg-sb-bar-static{cursor:default;color:#fff;padding:0 6px}\n#ipg-sb-app .ipg-sb-selffund{display:flex;gap:12px;align-items:center;flex-wrap:wrap;\n  margin:12px 0 0;padding:10px 12px;background:var(--cream);border:1px dashed var(--line);\n  border-radius:10px}\n#ipg-sb-app .ipg-sb-selffund .ipg-sb-stat{flex:0 0 auto;background:transparent;border:0;padding:0}\n#ipg-sb-app .ipg-sb-selffund .ipg-sb-meta{flex:1 1 220px}\n#ipg-sb-app .ipg-sb-note{margin:12px 0 0;font-size:12.5px;line-height:1.55;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-bar{display:flex;height:26px;border-radius:7px;overflow:hidden;\n  background:var(--tan);margin:2px 0 8px}\n#ipg-sb-app .ipg-sb-bar-seg{display:block;height:100%}\n#ipg-sb-app .ipg-sb-bar-key,#ipg-sb-app .ipg-sb-spend-key{display:flex;flex-wrap:wrap;gap:14px;\n  font-size:12px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-bar-key i,#ipg-sb-app .ipg-sb-spend-key i{display:inline-block;width:10px;\n  height:10px;border-radius:2px;margin-right:5px;vertical-align:-1px}\n#ipg-sb-app .ipg-sb-donor{display:flex;justify-content:space-between;gap:14px;\n  padding:10px 0;border-bottom:1px solid var(--line)}\n#ipg-sb-app .ipg-sb-donor .n{font-weight:600;color:var(--ink);font-size:14px}\n#ipg-sb-app .ipg-sb-donor .s{font-size:12px;color:var(--ink-mid);margin-top:2px}\n#ipg-sb-app .ipg-sb-donor .a{font-weight:600;color:var(--ink);white-space:nowrap;\n  font-variant-numeric:tabular-nums}\n#ipg-sb-app .ipg-sb-more{margin-top:12px;background:transparent;border:1px solid var(--line);\n  border-radius:8px;padding:8px 14px;font:inherit;font-size:13px;color:var(--teal);cursor:pointer}\n#ipg-sb-app .ipg-sb-meta-sub{display:block;margin-top:5px;color:var(--ink-nd)}\n#ipg-sb-app .ipg-sb-howto{margin:10px 0;padding:9px 11px;background:var(--tan);\n  border-radius:8px;font-size:12.5px;line-height:1.55;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-spend-row{display:flex;gap:14px;align-items:flex-start;\n  padding:14px 0;border-bottom:1px solid var(--line);cursor:pointer}\n#ipg-sb-app .ipg-sb-spend-row:hover{background:var(--tan)}\n#ipg-sb-app .ipg-sb-spend-main{flex:1 1 auto;min-width:0}\n#ipg-sb-app .ipg-sb-spend-main .n{font-weight:600;color:var(--ink);font-size:14px;margin-bottom:2px}\n#ipg-sb-app .ipg-sb-spend-amt{flex:0 0 auto;font-weight:600;color:var(--ink);\n  white-space:nowrap;font-variant-numeric:tabular-nums}\n#ipg-sb-app .ipg-sb-barline{display:flex;align-items:center;gap:8px;margin:5px 0 0}\n#ipg-sb-app .ipg-sb-barline .lab{flex:0 0 148px;font-size:11.5px;color:var(--ink-mid)}\n#ipg-sb-app .ipg-sb-barline .track{flex:1 1 auto;height:8px;border-radius:4px;\n  background:var(--tan);overflow:hidden;max-width:340px}\n#ipg-sb-app .ipg-sb-barline .track span{display:block;height:100%}\n#ipg-sb-app .ipg-sb-barline .amt{flex:0 0 auto;font-size:11.5px;color:var(--ink-mid);\n  font-variant-numeric:tabular-nums}\n#ipg-sb-app .ipg-sb-noie{font-size:11.5px;color:var(--ink-nd);margin:5px 0 0}\n\n/* RESPONSIVE — one breakpoint scale (the council carries three that disagree;\n   normalised here to its dominant ≤600px, per SBVOTE-2 B.4). */\n@media(max-width:600px){\n  #ipg-sb-app .ipg-sb-barline .lab{flex-basis:110px}\n  #ipg-sb-app .ipg-sb-spend-row{flex-wrap:wrap}\n  #ipg-sb-app .ipg-sb-head,#ipg-sb-app .ipg-sb-body,#ipg-sb-app .ipg-sb-through{padding-left:18px;padding-right:18px}\n  #ipg-sb-app .ipg-sb-foot{padding-left:18px;padding-right:18px}\n  #ipg-sb-app .ipg-sb-rec-vote{grid-template-columns:1fr}\n  #ipg-sb-app .ipg-sb-rec-right{justify-self:start}\n  .ipg-sb-fb-fab{right:14px;bottom:14px;padding:10px 13px;font-size:12px}\n  /* SBFIN-5 A — raised from (0,1,0) to (1,1,0). The base rules added above are\n     (1,1,0); at (0,1,0) these would lose to them and mobile full-bleed would break\n     (the panel would take the desktop 40px/32px padding at phone widths). At EQUAL\n     specificity source order decides, and this block is later in the file, so these\n     win. Declarations are unchanged — only the selector moved. */\n  #ipg-sb-app .ipg-sb-modal-overlay{padding:0;align-items:stretch}\n  #ipg-sb-app .ipg-sb-modal{border-radius:0;min-height:100vh;padding:24px 18px 20px;max-width:100vw}\n  /* The council's THIRD mobile modal rule, absent from this embed until now: it halves the\n     stat tiles so two fit a phone row. A fifth measured difference, found while applying\n     R.4's four. */\n  #ipg-sb-app .ipg-sb-modal .ipg-sb-stat{min-width:0;flex:1 1 calc(50% - 10px)}\n}\n";var a=document.getElementById("ipg-sb-app");a.parentNode.insertBefore(s,a);})();
;
(function(){
  var app = document.getElementById('ipg-sb-app');
  var D = null;
  // F is the finance artifact. It loads INDEPENDENTLY of D: a finance failure must
  // degrade only the finance section, never the voting record, so finStatus is its
  // own state and the votes views never consult it.
  var F = null;
  var state = { view:'member', seat:null, tag:'All', memberRecOpen:false, recQuery:'', recTag:'All',
                status:'loading', error:null,
                finStatus:'loading', finError:null,
                // PS-153 — the vote whose card is showing (a vote id, or null), and whether
                // its link was just copied. Set from the address once at load, or by a click
                // on a title in Complete record; never written back to the address.
                voteCard:null, voteCopied:false,
                finElection:null, finShowAllDonors:false, spendElection:null,
                finIndustry:'All', finDonor:null,
                spendSub:'members', spendSearch:'', spendType:'All', spendIndustry:'All',
                spendIndustryDetail:null, spendShowAll:false, spendIE:null,
                // SBFIN-5 B — which recipient rows are expanded, keyed by seat. Reset
                // whenever the donor or the election scope changes, so an open row never
                // carries over onto a different subject.
                finOpenRecip:{} };

  // ==========================================================
  // THE RENDER BOUNDARY — D-1's four-value map, declared as data.
  // Four pairs, visible in one place, serving EVERY view.
  // ==========================================================
  var POSITION_DISPLAY = {
    'Affirmative':  { label:'Yes',          cls:'pill-aff',      rec:'aff',      mx:'mx-aff', recorded:true  },
    'Oppositional': { label:'No',           cls:'pill-opp',      rec:'opp',      mx:'mx-opp', recorded:true  },
    'Neutral':      { label:'Present',      cls:'pill-neu',      rec:'neu',      mx:'mx-neu', recorded:true  },
    '-':            { label:'Not recorded', cls:'pill-norecord', rec:'norecord', mx:'mx-na',  recorded:false }
  };
  var NOT_RECORDED = '-';

  // ==========================================================
  // THE RATIFIED STRINGS — register entry `SBVOTE-1 G1+G3 — display
  // strings 1–5`, verbatim. Editorial text; do not reword in code.
  // ==========================================================
  var S = {
    emptyTool: 'Voting records for the Chicago Board of Education begin with the board seated in January 2025. Votes will appear here as they are recorded.',
    appointed: 'Appointed',
    noVotesForMember: 'No recorded votes yet for this member.',
    // AMENDED at SBV-BOARD-1 G1b (R-BR3): string 4 now names the Board Rule voting
    // data file as the origin and the Board of Education records as what it compiles.
    // Register: §"SBVOTE-1 G1+G3 — display strings 1–5", amendment block.
    methodology: 'Vote positions are entered from the Board Rule voting data file, which compiles public Board of Education records and meeting minutes; each vote links to its source.',
    vacant: 'Vacant'
  };

  // ==========================================================
  // SBV-PORT-1 RATIFIED STRINGS — transcribed verbatim from the register:
  // `SBV-PORT-1 — display strings R5a and R6` (castBy, president),
  // PS-125 (notRecorded), and `SBV-PORT-1 G2R — key-votes methodology
  // strings` (keyVotes1, keyVotes2). The register is the authority these
  // must match, not the package files. Editorial text; do not reword in code.
  // The register hard-wraps its quoted prose; these are the unwrapped forms,
  // which is what the fixture joins-and-compares against.
  // ==========================================================
  var SV = {
    castBy: 'Vote cast by {name}, who held this seat at the time.',
    president: 'The Board President votes only to break ties.',
    notRecorded: 'A position shown as Not recorded means no vote is recorded for that seat — the member may have been absent, not yet seated, or the seat may have been vacant at the time.',
    keyVotes1: 'Some votes carry a key vote designation. A key vote is one that drew significant public attention — through community or advocacy pressure, sustained media coverage, or because it was novel or precedent-setting.',
    keyVotes2: 'The key-vote label is an editorial judgment about prominence, not a different way of counting the vote. A key vote is recorded with the exact same factual Yes / No / Present / Not recorded positions as every other vote; it is simply surfaced more prominently.',
    // PS-162: the design credit.
    credit: 'Designed and constructed by Ishan Daya and the Institute for the Public Good.'
  };

  // Ratified display strings — the key-votes heading and its show-empty state,
  // ratified as written by Ishan 2026-08-16 with the show-empty form. Editorial
  // text; do not reword in code. Carried here rather than in SV because they are
  // this gate's ratification, not a register transcription.
  var SPF = {
    keyVotesHeading: 'Key votes', memberIntro: 'This member\'s recorded position on each vote the Board took, key votes first. A position shown as Not recorded means no vote is recorded for that seat.', recordIntro: 'Every recorded vote of this seat, newest first. Search by title, or filter by the issue tags IPG assigns.', matrixIntro: 'Each row is a seat and each column a vote; hover a vote\'s title for its summary. Yes and No don\'t carry the same meaning across votes \u2014 read each one.',
    keyVotesEmpty: 'No votes are currently marked as key votes.'
  };

  // Ratified display string — SBV-BOARD-1 D-R2d, register entry
  // §"SBV-BOARD-1 — display decisions D-R2a–D-R2d". The designation the
  // President's roster row carries IN PLACE OF a seat code. D-R2a's tab label
  // lives in TABS as a literal, matching the incumbent pattern for tab labels,
  // and is deliberately not duplicated here — one source, not two.
  var SBD = {
    presidentDesignation: 'Board President',  // D-R2d — the roster row's seat slot
    presidentHeading: 'The Board President',  // D-R2b — the President page's heading
    // R-BR2, register entry §"SBV-BOARD-1 — Board Rule vote-surface attribution
    // footer". Held WHOLE rather than split around the link, so the ratified
    // sentence is one checkable string; the link is applied to the `Board Rule`
    // token at render. Editorial text; do not reword in code.
    voteFooter: 'Vote data from the Board Rule voting data file.',
    boardRuleName: 'Board Rule',
    boardRuleUrl: 'https://board-rule.ghost.io/',
    // R-BR1, register entry §"SBV-BOARD-1 — Board Rule methodology attribution".
    // Held whole for the same reason as the footer; the link is applied to the
    // `Board Rule` token at render.
    attribution: 'All vote data in this tool is drawn from the voting data file maintained by Board Rule, a newsletter covering the Chicago Board of Education.'
  };

  // ==========================================================
  // SBV-BOARD-1 G4 — R4's funding methodology, register entry
  // §"SBV-BOARD-1 — funding methodology heading and strings F1–F6", with R4a's
  // {DUES} scope. Editorial text; do not reword in code.
  //
  // F2 does NOT retype the all-elections disclosure: R4 rules it re-emitted
  // verbatim FROM ITS EXISTING STRING-TABLE ENTRY, so it reads SF.allElections-
  // Disclosure at render. One string, two surfaces — the same discipline that
  // keeps SV.president single-sourced across three.
  //
  // {DUES} is the ONLY figure in this copy and it renders from the artifact's
  // `dues_excluded.amount`, never written into the string — the open-ledger
  // constraint the council's methodology violates with a hard-coded total.
  // ==========================================================
  var SFM = {
    heading: 'How the money figures work',
    f1: 'Campaign finance figures are computed from committee filings with the State Board of Elections.',
    f3: 'Direct contributions to a candidate\'s committee and independent spending supporting or opposing a candidate are different kinds of money. Each is totaled within its own stream, and no combined figure of the two is shown for any member.',
    // PS-151 (d) — PS-145's sentence, as written there; it follows F3.
    currentOnly: 'Independent spending here covers current Board members only.',
    f4: 'Transfers of member dues between political committees are excluded from all totals. In this dataset they account for {DUES}.',
    // PS-152 — other receipts, after F4, on F4's model: {OTHER} is the only figure and it
    // renders from the artifact's `other_receipts_excluded.amount`, to the cent, at $0.00 too.
    otherReceipts: 'A committee’s other receipts (refunds, sales of assets and other money its filings don’t report as contributions, transfers or loans) are left out of all totals. For the members on this page they account for {OTHER}.',
    // PS-152 — the disclosure sentence PS-137 calls for. No figure.
    repeatedLines: 'Some filings list the same gift more than once: the same donor, date and amount on one report. We keep every line as filed, because the filings can’t tell a repeated gift from a filer’s double entry.',
    // Rulings 74a, 76b, 82a (draft text pending ratification): small gifts.
    smallGifts: 'Illinois reports a donor’s gifts by name once they pass $150 in a reporting period. Smaller gifts are reported as one total for each report, with no donor named. We count that total in Raised and show it as “Small gifts (unitemized),” never as a donor. Each report’s total belongs to the election whose window its reporting period ends in.',
    f5: 'Industry classification of donors is an editorial layer and is always in progress. Each chart states how much of the money it shows carries a substantive industry tag, and money without itemized donor detail remains in a member\'s totals even where a chart cannot break it down.',
    f6: 'These figures place money and votes side by side. They do not assert that one caused the other.'
  };

  // ==========================================================
  // SBFIN-1 FINANCE STRINGS — states 1–4, ratified at HALT-B review.
  // String 4 is the PRIMARY bar-section state, not a fallback: measured at
  // HALT-A, 8 of the 13 donor-detail pages render below threshold and only 5
  // render the bar. It carries the member's own measured share so the page is
  // honest about magnitude rather than merely declining to chart.
  // ==========================================================
  var SF = {
    noRecord: 'No campaign finance records are on file with the State Board of Elections for this member.',
    thinness: 'Itemized donor detail for this campaign is not yet ingested; totals are computed from state filings.',
    // {N} is the member's precomputed substantive_share — rendered from the
    // artifact, NEVER recomputed here.
    belowThreshold: 'Industry classification of this member’s donors is still in progress — {N}% of donor dollars are classified so far, not yet enough to chart reliably.',

    // ---- SBFIN-2 B strings. DRAFTED for ratification at B's diff review; the four
    // above are the SBFIN-1 ratified set and are unchanged except barDisclosure, whose
    // replacement is flagged below.
    //
    // barDisclosure REPLACES the SBFIN-1 string, which read: 'This chart classifies {N}%
    // of this member’s donor dollars by industry; individual donors and not-yet-classified
    // contributions are excluded.' Under B.2 the bar charts every industry tag — including
    // `Individual Donor` and `Not Yet Classified`, which ARE tags in the vocabulary and
    // render as their own labeled segments (the council's renderDollarBar behaviour that
    // exit 1 mirrors). The old sentence would have become false the moment those segments
    // appeared. The >=50% threshold still gates the bar; what the sentence now reports is
    // what the number actually measures.
    barDisclosure: '{N}% of these donor dollars carry a substantive industry tag; the rest are individual donors or not yet classified, and appear as their own segments.',
    barHead: 'Where this member’s money comes from',
    barSub: 'Each segment is one industry; width is its share of direct contributions in this view. Click a segment to filter the donor list below.',
    barSegmentHint: 'Click to filter the donor list below.',
    // Exit 1, stated in the view's own sentence rather than left to a gate.
    barDirectOnly: 'Independent spending is not included here — this chart is direct contributions only.',
    // F11. The industry TAG and the is_self STREAM are different classifiers sharing one
    // word. The live case: a member's spouse can carry the self-funding tag while not
    // being the candidate, so her money is inside Raised and belongs in this chart.
    selfTagVsStream: 'A “Self-Funding / Candidate Loan” segment is an industry tag on the donor, not the candidate’s own money: contributions the candidate made to their own committee are excluded from this chart and shown in the Self-funding tile above.',

    // Ratification 4 — the All-elections label and the disclosure that must accompany it.
    allElections: 'All elections',
    allElectionsDisclosure: 'Combined across every school board election this member has run in, including runs for a different seat.',

    filtered: 'Donor list filtered to {N}',
    clearFilter: 'Clear filter',
    filterEmpty: 'No donors in this category for this view.',

    verified: 'Verified · Illinois State Board of Elections',
    // PS-152 — the `updated` string (the word Updated and a date) is RETIRED: it printed the day the file was last
    // ingested, which a reader takes for the day the data runs to. The data-through line
    // replaces it, once under the tab strip. {Q} and {A} render from the finance artifact's
    // `data_through`; {V} is the latest vote date in the votes artifact. No date is written
    // into this string or anywhere else in the page.
    dataThrough: 'Contributions through {Q} on quarterly reports, and through {A} on reports of large gifts. Votes through {V}.',

    profileKicker: 'Donor profile',
    profileFoot: 'Press Esc, click outside, or use × to close.',
    recipientsHead: 'Board members funded',
    itemsHead: 'Contributions',
    familyHead: 'Donor family',
    familyNote: 'This donor is part of {N}. Amounts below are what each entity gave inside this tool.',
    familyNoneHere: 'No school board contributions in this view.',
    chipLoan: 'loan · not a gift',
    chipInKind: 'in-kind',
    chipAggregate: 'aggregate of {N}'
  };

  // Spend-by-Member copy — the council's Spend-by-alder strings transcribed
  // VERBATIM (G1b S2), with exactly two ratified substitutions: the ward's
  // council race -> the Board seat's race, and alder -> member. Nothing else moves.
  var SP = {
    header: 'Money in each Board seat’s race, shown as <strong>three separate streams</strong> — direct contributions to the member’s committee, plus independent spending <strong>for</strong> and <strong>against</strong> them.',
    headerNeverSummed: ' Opposition spending is made <em>against</em> a candidate, so the three streams are shown separately and never added together.',
    headerSub: 'Ranked by direct fundraising (shown at right). Click a seat to open that member’s page. Independent spending is made without coordinating with the candidate; correlation is not causation.',
    howToRead: '<strong>How to read the bars:</strong> Each stream has its own scale — direct bars are sized against the top-fundraising seat, independent-spending bars against the seat with the most independent spending. Compare bar <em>length</em> only within the same stream; the dollar amount on each bar gives its true size.',
    labDirect: 'Direct contributions',
    labFor: 'Independent — for',
    labAgainst: 'Independent — against',
    legDirect: 'direct',
    legFor: 'independent — for',
    legAgainst: 'independent — against',
    emptySurface: 'No spending data for this election.',
    emptyRowIE: 'No independent spending recorded.'
  };

  // ==========================================================
  // SBFIN-2 C — Political Spend sub-tab copy. The council's Browse-donors /
  // Industry-totals / Industries-by-alder strings adapted, with `alder` -> `member` and
  // `ward` -> `seat`. DRAFTED for ratification at C's diff review.
  //
  // Two council sentences are deliberately DROPPED, not adapted: the
  // "contributions from the city council term seated in May 2011 onward" coverage
  // statement and the "See contributions before May 2011" affordance. Both are about the
  // council's own cycle floor and would be false here — the school-board universe has no
  // pre-2011 rows and no such view to point at.
  //
  // Exit 1: each industry surface states its own direct-only scope in its OWN sentence,
  // not by inheritance from the member page's bar.
  // ==========================================================
  var SPC = {
    browseIntro: 'Every donor to a seated Board member’s committee in this election, ranked by total given.',
    // PS-151 (a): All elections has its own wording, in three sentences; (b): the rank note,
    // directly after the introduction in both scopes.
    browseIntroAll: 'Every donor to a seated Board member’s committee across every school board election this tool covers, ranked by total given.',
    rankNote: 'Outside-spending groups are ranked by what they deployed for and against current Board members.',
    browseSub: 'Click any row to see that donor’s full footprint.',
    browseRollupNote: 'Affiliated donors are combined into one group.',
    browseEmpty: 'No donors match these filters.',
    searchPlaceholder: 'e.g. CTU, SEIU, Realtors',
    filteredBy: 'Filtered by {N}.',
    clearFilters: 'Clear filters',
    rollupPill: 'rollup',
    // Browse donors is a donor list, so it is direct by construction; saying so keeps a
    // reader from reading the absence of the IE committees as an omission.
    directOnlyDonors: 'These are direct contributions to members’ own committees. Independent spending is not shown here — it appears in Spend by member, as its own two streams.',

    indIntro: 'Industries ranked by total dollars deployed across all Board committees in this election.',
    indIntroAll: 'Industries ranked by total dollars deployed across all Board committees, in every school board election this tool covers.',
    indSub: 'Click an industry to see who its donors are and which members they funded.',
    // PS-151 (c): reworded, and moved from the head of an industry's detail view to directly
    // under the donor list it describes.
    directOnlyIndustries: 'Independent spending is not included in this list — these are direct contributions only.',
    indBarHead: 'Where each dollar comes from',
    // PS-151: the old wording called a width a share of the whole, which it is not — the
    // widths are shares of the industry rows combined. The count-once sentence that closes each is IND-MULTI-1's, in
    // that entry's own bytes. The All form differs in its first sentence only (PS-151 (a)).
    indBarSub: 'Total deployed across all Board committees in this election: {N}. Each segment below is one industry; width is its share of all industry rows combined, which list a donor with more than one industry under each. A donor tagged with more than one industry is listed under each; the total counts each donor\'s money once.',
    indBarSubAll: 'Total deployed across all Board committees in every school board election this tool covers: {N}. Each segment below is one industry; width is its share of all industry rows combined, which list a donor with more than one industry under each. A donor tagged with more than one industry is listed under each; the total counts each donor\'s money once.',
    onceNote: 'A donor tagged with more than one industry is listed under each; the total counts each donor\'s money once.',
    indListHead: 'Industry breakdown',
    indEmpty: 'No industry data yet.',
    indBack: '← All industries',
    indDonorsHead: 'Donors in this industry',
    indMembersHead: 'Members they funded',
    indSpendersHead: 'Independent spenders in this industry', indSpendersNote: 'Each figure covers that committee’s spending for or against current Board members only. All of its school board spending is on the ',

    // SBFIN-3 B.1: the direct-only sentence was REMOVED from Browse donors — with IE
    // spenders in the list it is false. `directOnlyDonors` is retired with it.
    // SBFIN-3 C: the BOARD-WIDE all-elections disclosure. Deliberately not the member
    // card's ratified string, which is written about one member's own runs ("every school
    // board election this member has run in") and would be false on a board-wide surface.
    allElectionsBoard: 'Every school board election this tool covers, combined. Direct contributions and independent spending are each summed within their own stream and are never added together.',
    mixedListNote: 'This list mixes two kinds of money: direct contributions to a member’s own committee, and independent spending by committees tagged IE PAC, which is made without coordinating with the candidate. An IE row’s amount is what that committee deployed for and against current Board members only, shown separately on the row and on click. All of its school board spending is on the ',
    // SBFIN-3 B.3: this REPLACES the direct-only sentence on Industry Totals, which is now
    // false there. It says the thing the old sentence never did — that two different
    // classifiers produced the segments in one bar.
    twoClassifier: 'Direct segments are attributed by the donor’s own industry tag; independent-spending segments by the tag on the committee that did the spending. Two different classifiers appear in one bar, so an industry’s independent segment says who deployed the money, not who gave it. Independent spending here covers current Board members only.',
    mixIntro: 'Where each member’s direct contributions come from, by industry, shown as a 100% bar — independent spending is not included here.',
    mixSub: 'Bars in seat order. Click any row to open that member’s page.',
    mixEmpty: 'No campaign-finance data yet for this election.',
    verifiedPill: 'Verified'
  };

  // ==========================================================
  // SBFIN-3 — independent-expenditure copy. The council's IE strings adapted (`alder` ->
  // `member`, ward -> seat); the stream labels are the elections tool's ratified FW-1 set,
  // and `total deployed` is its ratified fused label — never "independent".
  // DRAFTED for ratification at B's diff review.
  // ==========================================================
  var SPI = {
    kicker: 'Independent-expenditure committee',
    pacTag: 'IE PAC',
    caution: 'Independent spending is made without coordinating with the candidate — the candidate need not know about it, approve it, or receive any of it. It is even more attenuated from a vote than a direct contribution. This shows correlation, not causation.',
    deployedLabel: 'total deployed', spenderDeployedLabel: 'total deployed on current members',
    supportLabel: 'Spent to support',
    opposeLabel: 'Spent to oppose',
    forWord: 'for',
    againstWord: 'against',
    targetsHead: 'Spending on current Board members',
    targetsNote: 'Support and opposition are shown separately for every member and are never added together.', scopeNote: 'These figures cover this committee’s spending for or against current Board members only. All of its school board spending is on the ', scopeLinkHtml: '<a href="https://www.publicgoodpolicy.org/school-board-elections" target="_blank" rel="noopener">School Board Elections page</a>',
    segDirect: 'Direct',
    segSupport: 'Independent support',
    segOppose: 'Independent opposition'
  };

  // ==========================================================
  // PS-153 — THE VOTE CARD. Strings V1 to V8 as ratified 2026-10-10 and entered at PS-153;
  // V4's second form is not carried (PS-121 and PS-125 stand). Editorial text; do not
  // reword in code. The closing line is the donor pop-up's own (SF.profileFoot), read from
  // its one declaration rather than retyped.
  // ==========================================================
  var SVC = {
    heading: 'Board vote',
    tally: '{Y} Yes · {N} No · {P} Present · {R} not recorded',
    seatLine: 'Seat {SEAT} · {MEMBER} · ',
    source: 'Meeting record at the Chicago Board of Education',
    copy: 'Copy link to this vote',
    copied: 'Link copied',
    notFound: 'No vote with the id {ID} is in this tool’s records. Vote ids come from the Board’s own records and can change when those records are corrected.',
    seeAll: 'See all votes'
  };

  // Feedback copy — the council's set transcribed verbatim (SBVOTE-2 G1 census),
  // with exactly three ratified deltas: the subject prefix (in IPG_SB_FEEDBACK),
  // the placeholder, and the context disclosure.
  var FB = {
    fab: 'Feedback',
    trigger: 'Report a correction or bug',
    kicker: 'Help us keep this accurate',
    title: 'Report a correction or bug',
    intro: 'Tell us what looks wrong or what we’re missing — the more specific, the faster we can fix it.',
    contextLabel: 'What you’re viewing:',
    disclosure: "Sending this report includes what you’re viewing — the seat, member, and vote on screen — so we can find the issue faster.",
    typeLabel: 'Type',
    types: ['Data correction','Missing data / addition','Bug or display issue','General comment'],
    commentLabel: 'What’s wrong / what to add',
    required: '(required)',
    optional: '(optional)',
    placeholder: "e.g. Seat 3B’s vote on the budget is shown as Yes, but the Board minutes show No.",
    linkLabel: 'Source / link with the correct info',
    shots: 'Have a screenshot? After sending this, email it to ',
    shotsTail: ' and mention what you reported — we’ll match it to this report.',
    nameLabel: 'Your name',
    emailLabel: 'Your email',
    emailHint: '(optional — only if you’d like a reply)',
    submit: 'Send to IPG',
    needComment: 'Please add a short description first.',
    sending: 'Sending…',
    thanks: 'Thank you — your report reached the IPG team. We review every submission. Have a screenshot? Email it to ',
    failed: 'Couldn’t send just now — ',
    failedLink: 'email it instead',
    mailtoDone: 'Your email app should have opened with the details filled in. (No mail app? Email '
  };

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function display(v){
    var d = POSITION_DISPLAY[v];
    // An unmapped value is a defect, not a fifth state: show it rather than
    // silently bucketing it (the council tool's posKey folds unknowns into
    // "absent", which is exactly how a mis-mapped value hides).
    if(!d) return { label:'Unrecognised value: '+String(v), cls:'pill-norecord',
                    rec:'norecord', mx:'mx-na', recorded:false };
    return d;
  }
  function pill(v){ var d=display(v); return '<span class="ipg-sb-pill '+d.cls+'">'+esc(d.label)+'</span>'; }
  function recPos(v){ var d=display(v); return '<span class="ipg-sb-rec-pos '+d.rec+'">'+esc(d.label)+'</span>'; }

  // ---- roster helpers -------------------------------------------------
  // A row describes a MEMBER iff `name` is non-blank — the same predicate the
  // artifact's own validation uses (D-2 as amended). Vacancy semantics are not
  // re-derived here.
  function isMember(m){ return !!String(m && m.name || '').trim(); }
  function members(){ return (D && D.members || []).filter(isMember); }
  function seatRow(seat){ return (D && D.members || []).filter(function(m){ return m.seat===seat; })[0] || null; }
  function memberLabel(m){ return isMember(m) ? m.name : S.vacant; }

  function voteTags(v){
    if(!v) return [];
    var t = (v.tags!=null ? v.tags : v.tag);
    if(Array.isArray(t)) return t.map(function(s){return String(s).trim();}).filter(Boolean);
    return String(t||'').split(',').map(function(s){return s.trim();}).filter(Boolean);
  }
  function allTags(){
    var s = {};
    (D && D.votemeta || []).forEach(function(vm){ voteTags(vm).forEach(function(t){ s[t]=1; }); });
    return Object.keys(s).sort();
  }
  function rollcallById(id){
    if(!D || !id) return null;
    var list = ((D.rollcall||{}).votes)||[];
    for(var i=0;i<list.length;i++){ if(list[i].id===id) return list[i]; }
    return null;
  }
  // The join, seat-keyed. The referential key is the SEAT, not the member id —
  // a real seat can have no member (D-4), and a position column exists for it.
  function seatPosition(vm, seat){
    var rc = rollcallById(vm && vm.vote_id);
    if(!rc || !rc.positions) return NOT_RECORDED;
    var p = rc.positions[String(seat)];
    return (p==null || p==='') ? NOT_RECORDED : p;
  }
  function hasAnyRecordedPosition(seat){
    return (D && D.votemeta || []).some(function(vm){
      return display(seatPosition(vm, seat)).recorded; });
  }
  function voteCount(){ return ((D && D.rollcall || {}).votes || []).length; }
  function votesSorted(){
    return (((D&&D.rollcall||{}).votes)||[]).slice().sort(function(a,b){
      return String(b.date||'').localeCompare(String(a.date||'')); });
  }
  function metaByVoteId(){
    var m={}; (D&&D.votemeta||[]).forEach(function(vm){ if(vm.vote_id) m[vm.vote_id]=vm; }); return m;
  }

  // ---- SBV-PORT-1 G4 helpers -------------------------------------------
  // The roster's spelling of the presiding seat. It is the seat label, not a
  // display string — the artifact, the Sheet column and this must agree.
  var PRESIDENT_SEAT = 'President';
  var EM_DASH = '—';

  // PS-125: the President column renders only when it carries at least one
  // RECORDED position. While all-blank it is omitted from every view, and R6's
  // methodology sentence carries its meaning instead. Derived from the data on
  // every call — nothing pins "the President never votes"; a single tie-break
  // surfaces the seat everywhere, automatically.
  function presidentRenders(){
    return (((D&&D.rollcall||{}).votes)||[]).some(function(v){
      var p = v.positions && v.positions[PRESIDENT_SEAT];
      return p!=null && p!=='' && display(p).recorded;
    });
  }
  // Every seat-iterating surface goes through this, so the omission cannot be
  // implemented in one view and forgotten in another.
  function visibleRoster(){
    var pres = presidentRenders();
    return (D&&D.members||[]).filter(function(m){
      return pres || m.seat !== PRESIDENT_SEAT; });
  }
  function seatVisible(seat){
    return seat !== PRESIDENT_SEAT || presidentRenders();
  }
  // ==========================================================
  // SBV-BOARD-1 — PS-127 (i): THE DELIBERATE, SOLE EXCEPTION.
  //
  // The roster surface enumerates EVERY roster row — all members, the vacancy,
  // and the President — regardless of whether any President position is
  // recorded. This function is that exception to visibleRoster()'s PS-125
  // filter, and it is the only one the ruling grants.
  //
  // NO OTHER SURFACE MAY CALL IT. boardView() is its sole caller. A second
  // caller would resurrect the President on a vote-enumerating surface, which
  // PS-125 still governs unchanged under PS-127 (ii) — the failure would be
  // silent, because the President's row renders perfectly well anywhere. That
  // is why the constraint is asserted by [C2] rather than left to this comment.
  // ==========================================================
  function fullRoster(){
    return (D&&D.members||[]).slice();
  }
  // ==========================================================
  // SBV-BOARD-1 — R-BR2: the vote-surface attribution footer.
  //
  // ONE EMISSION SITE, several render sites — the SV.president shape. Every
  // surface that represents votes calls this; none builds the sentence itself,
  // so the ratified string exists once and the link cannot drift between
  // surfaces.
  //
  // The ratified sentence is held whole in SBD.voteFooter and the anchor is
  // applied to its `Board Rule` token after escaping, so the string stays one
  // checkable unit rather than three fragments concatenated around a link.
  // ==========================================================
  // ONE link-application helper, shared by the footer (R-BR2) and the methodology
  // attribution (R-BR1): both rulings require `Board Rule` to carry the same link,
  // and two copies of the anchor is how they would come to differ.
  function linkBoardRule(sentence){
    var link = '<a href="'+esc(SBD.boardRuleUrl)+'" target="_blank" rel="noopener">'
             + esc(SBD.boardRuleName)+'</a>';
    return esc(sentence).replace(esc(SBD.boardRuleName), link);
  }
  function voteSourceFooter(){
    return '<div class="ipg-sb-votesrc">'+linkBoardRule(SBD.voteFooter)+'</div>';
  }
  // PS-125: if the column DOES render, its blanks are an em dash, never the
  // not-recorded label — the blanks are structural under R6, not a gap.
  function displayAt(seat, v){
    var d = display(v);
    if(seat === PRESIDENT_SEAT && !d.recorded)
      return { label: EM_DASH, cls: d.cls, rec: d.rec, mx: d.mx, recorded: false };
    return d;
  }
  function pillAt(seat, v){
    var d = displayAt(seat, v);
    return '<span class="ipg-sb-pill '+d.cls+'">'+esc(d.label)+'</span>';
  }
  function recPosAt(seat, v){
    var d = displayAt(seat, v);
    return '<span class="ipg-sb-rec-pos '+d.rec+'">'+esc(d.label)+'</span>';
  }

  // PS-121: a cast-by attribution for a (vote, seat), or null. Seat-keyed,
  // reading the same key `seatPosition` uses.
  function castByFor(voteId, seat){
    var rc = rollcallById(voteId);
    var cb = rc && rc.cast_by;
    return (cb && cb[String(seat)]) || null;
  }
  // The asterisk is the embed's; the name is the artifact's (R5a).
  function castByMark(name){
    return name ? '<abbr class="ipg-sb-castby-mark" title="'
      + esc(SV.castBy.replace('{name}', name)) + '">*</abbr>' : '';
  }
  function castByNote(name){
    return name ? '<div class="ipg-sb-castby">'
      + esc(SV.castBy.replace('{name}', name)) + '</div>' : '';
  }

  // PS-123: the flag rides the votemeta entry and only when true.
  function isFeatured(vm){ return !!(vm && vm.featured); }
  function featuredVotes(){
    return (D&&D.votemeta||[]).filter(isFeatured);
  }
  // The council's measured marker form: star + short code.
  function featuredMark(vm){
    return isFeatured(vm)
      ? '<span class="ipg-sb-star">★ '+esc(vm.code||'')+'</span>' : '';
  }

  // PS-124: the ratified group order. Votes carry `outcome` on the rollcall
  // record (PS-122); the header renders the outcome name verbatim.
  var OUTCOME_ORDER = ['Split', 'Unanimous with Abstentions', 'Withdrawn', 'Unanimous'];
  function groupByOutcome(rows){
    var by = {}, out = [];
    rows.forEach(function(v){ (by[v.outcome] = by[v.outcome] || []).push(v); });
    OUTCOME_ORDER.forEach(function(k){ if(by[k] && by[k].length) out.push({outcome:k, votes:by[k]}); });
    // An outcome outside the ratified order would otherwise vanish silently;
    // PS-122 makes that unreachable at ingest, and this keeps it visible if it
    // ever becomes reachable by another path.
    Object.keys(by).sort().forEach(function(k){
      if(OUTCOME_ORDER.indexOf(k) < 0) out.push({outcome:k, votes:by[k]});
    });
    return out;
  }
  // PS-124: the member page moves from sheet row order to date-descending.
  function votemetaSorted(){
    return (D&&D.votemeta||[]).slice().sort(function(a,b){
      return String(b.date||'').localeCompare(String(a.date||'')); });
  }

  // ---- finance helpers ------------------------------------------------
  // Everything below reads school-board-finance.json ONLY. No figure is derived
  // here: the artifact carries election-labeled streams and precomputed coverage
  // shares precisely so the render layer does no arithmetic that a gate cannot see.
  function finMember(seat){
    if(!F || !F.members) return null;
    for(var i=0;i<F.members.length;i++){ if(F.members[i].seat===seat) return F.members[i]; }
    return null;
  }
  function money(n){
    n = Number(n||0);
    return '$' + Math.round(n).toLocaleString('en-US');
  }
  // R4a's {DUES} renders with CENTS. money() rounds to whole dollars, which is right
  // for headline figures and wrong here: both R4 and R4a name the $0.00 case
  // explicitly, so this figure must be able to show one, and a dues total is an exact
  // sum of filed amounts rather than a headline.
  function moneyCents(n){
    return '$' + Number(n||0).toLocaleString('en-US',
      { minimumFractionDigits:2, maximumFractionDigits:2 });
  }
  // The figure comes from the ARTIFACT, never from copy — the open-ledger constraint.
  // Returns null when the finance artifact is not yet readable, so the caller renders
  // a loading state rather than the ratified sentence carrying a fabricated number.
  function duesFigure(){
    var d = F && F.dues_excluded;
    return (d && typeof d.amount === 'number') ? moneyCents(d.amount) : null;
  }
  // PS-152 — the other-receipts figure, on duesFigure's model: from the artifact, to the cent.
  function otherFigure(){
    var d = F && F.other_receipts_excluded;
    return (d && typeof d.amount === 'number') ? moneyCents(d.amount) : null;
  }
  // PS-152 — the data-through line. A date prints as month, day and year. The line prints
  // once BOTH artifacts have loaded and all three dates are there; with any one missing it
  // is left off whole — the page holds no date of its own to fall back on.
  var MONTHS = ['January','February','March','April','May','June','July','August',
                'September','October','November','December'];
  function longDate(iso){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso==null?'':iso));
    if(!m) return null;
    var mo = MONTHS[Number(m[2])-1], day = Number(m[3]);
    if(!mo || day < 1 || day > 31) return null;
    return mo + ' ' + day + ', ' + m[1];
  }
  function votesThrough(){
    var last = '';
    (((D && D.rollcall || {}).votes) || []).forEach(function(v){
      var d = String(v.date || '');
      if(/^\d{4}-\d{2}-\d{2}$/.test(d) && d > last) last = d; });
    return last || null;
  }
  function dataThroughLine(){
    if(state.status !== 'ready' || state.finStatus !== 'ready') return '';
    var dt = F && F.data_through;
    if(!dt) return '';
    var q = longDate(dt.quarterly), a = longDate(dt.large_gift), v = longDate(votesThrough());
    if(!q || !a || !v) return '';
    return '<div class="ipg-sb-through">'
      + esc(SF.dataThrough.replace('{Q}', q).replace('{A}', a).replace('{V}', v)) + '</div>';
  }
  function pct(share){ return Math.round(Number(share||0)*1000)/10; }
  function fill(tpl, n){ return String(tpl).replace('{N}', String(n)); }
  // Election keys, most recent first, for a member's own elections object.
  function finElections(fm){
    return Object.keys((fm && fm.elections) || {}).sort().reverse();
  }
  // Scope resolution reads finScopeKeys, NOT finElections: the All-elections option is a
  // selectable scope, and resolving against the raw election list silently dropped it back
  // to the most recent election. Caught by [SBF2/ALL] at B.6.
  function pickElection(fm, chosen){
    var keys = finScopeKeys(fm);
    if(!keys.length) return null;
    return (chosen && keys.indexOf(chosen)>=0) ? chosen : keys[0];
  }
  function statTile(val, lab){
    return '<div class="ipg-sb-stat"><div class="v">'+esc(val)+'</div><div class="l">'+esc(lab)+'</div></div>';
  }

  // ---- chrome ---------------------------------------------------------
  // D-R2a ratifies the label `The Board`; Ishan ratified its POSITION as first,
  // leftmost, 2026-08-17, with the incumbents keeping their relative order after
  // it. Order here is presentation only: nothing derives the landing view from
  // this array — `state.view` is initialised to the literal 'member' below, TABS
  // is never indexed, and the embed has no hash, history or storage routing. (PS-153
  // reads `?vote=` once at load to open a card OVER the landing view; it selects no
  // view and writes nothing back.)
  // Moving this entry therefore changes the strip and nothing else.
  var TABS = [['board','The Board'],
              ['member','By member'],['record','Complete record'],
              ['matrix','All seats'],['spend','Political Spend'],
              ['methodology','Methodology']];

  function head(){
    // 120b, 121b (2026-10-22): the VoteTrack mark above the title, drawn for the teal header.
    return '<div class="ipg-sb-head">'
      + '<p class="ipg-sb-track"><svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" focusable="false"><rect x="4.5" y="8" width="20" height="20" rx="4" fill="none" stroke="#EBDAC6" stroke-width="3.2"/><path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#044147" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 17 L14.5 21.5 L27 6" fill="none" stroke="#F6EFE9" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Vote</b>Track</span></p>'
      + '<h1 class="ipg-sb-title serif">How is your Chicago Board of Education member voting?</h1>'
      + '<p class="ipg-sb-sub">Recorded votes of the seated Board, by member and by seat.</p></div>'
      + '<div class="ipg-sb-tabs">' + TABS.map(function(p){
          return '<button type="button" class="ipg-sb-tab'+(state.view===p[0]?' active':'')
               + '" data-view="'+p[0]+'">'+p[1]+'</button>'; }).join('') + '</div>'
      + dataThroughLine();
  }

  // Empty state at the whole-tool grain — string 1. This is the BORN STATE:
  // a roster with zero votes renders this, never an error and never a blank.
  function emptyToolCard(){
    return '<div class="ipg-sb-card"><div class="ipg-sb-empty">'+esc(S.emptyTool)+'</div></div>';
  }
  function seatSelector(){
    var h = '<div class="ipg-sb-card"><div class="ipg-sb-row"><label for="ipg-sb-seat-sel">Seat</label>'
          + '<select id="ipg-sb-seat-sel">';
    // The vacancy APPEARS in the selector — the seat is a real fact about the
    // board — and selecting it reaches a seat notice, not a member page. The
    // President does NOT, while its column is all-blank (PS-125): one filter,
    // shared by every seat-iterating surface.
    visibleRoster().forEach(function(m){
      h += '<option value="'+esc(m.seat)+'"'+(m.seat===state.seat?' selected':'')+'>'
         + esc(m.seat)+' — '+esc(memberLabel(m))+'</option>';
    });
    return h + '</select></div></div>';
  }

  function memberView(){
    var roster = (D.members||[]);
    if(!roster.length) return '<div class="ipg-sb-card"><div class="ipg-sb-empty">No roster is available yet.</div></div>';
    if(state.seat==null) state.seat = (visibleRoster().filter(isMember)[0]||roster[0]).seat;
    var row = seatRow(state.seat);
    // ==========================================================
    // PS-127 as amended (R1a): the President's page renders NO seat selector
    // while no recorded President position exists. Clause (ii) forbids listing
    // the President in the selector in that state, so the control has no
    // truthful state on this page and is omitted rather than rendered false —
    // before this amendment it displayed `1A` above a page headed
    // `The Board President`.
    //
    // ONE PREDICATE. seatVisible() is the same test that governs the vote table
    // below and every other PS-125 surface; when a tie-break vote makes it true
    // the President joins the selector under clause (ii) and this page carries
    // the selector as any member page does, in the same instant. Every other
    // page's selector is untouched, because `President` is the only seat that
    // can fail seatVisible().
    // ==========================================================
    var h = (row && !seatVisible(row.seat)) ? '' : seatSelector(); h += '<div class="ipg-sb-note">'+esc(SPF.memberIntro)+'</div>';   // D10 #3
    if(!row) return h + '<div class="ipg-sb-card"><div class="ipg-sb-empty">That seat is not in the roster.</div></div>';
    // ==========================================================
    // SBV-BOARD-1 — PS-127 (iii): THE PRESIDENT HAS A PAGE.
    //
    // The guard that used to stand here returned R6's sentence IN PLACE OF a
    // page whenever seatVisible() was false. PS-127 (iii) supersedes it: the
    // President's member page exists and is reachable from the roster tab. The
    // guard is not repealed for any other seat — it governed only this one,
    // because `President` is the only seat visibleRoster() ever filters.
    //
    // R1(ii) is untouched by this: the seat selector still reads
    // visibleRoster(), so while the column is all-blank the President is not
    // SELECTABLE — the page is reached from the roster tab, and only there.
    // ==========================================================
    var isPresident = (row.seat === PRESIDENT_SEAT);

    // ---- string 5: the vacancy renders as a SEAT, with NO member page ----
    if(!isMember(row)){
      return h + '<div class="ipg-sb-card">'
        + '<div class="ipg-sb-seat">Seat '+esc(row.seat)+'</div>'
        + '<div class="ipg-sb-name serif">'+esc(S.vacant)+'</div>'
        + '<div class="ipg-sb-meta">This seat is currently vacant. There is no member page for a seat with no member.</div>'
        + '</div>';
    }

    h += '<div class="ipg-sb-card">'
       // D-R2b gives the President page its own heading, in place of the seat
       // label every other member page carries.
       + '<div class="ipg-sb-seat">'
       + esc(isPresident ? SBD.presidentHeading : 'Seat '+row.seat)+'</div>'
       // ---- string 2: the badge marks the EXCEPTION; elected carry none ----
       + '<div class="ipg-sb-name serif">'+esc(row.name)
       + (row.seat_type==='appointed' ? '<span class="ipg-sb-badge">'+esc(S.appointed)+'</span>' : '')
       + '</div>';
    var meta = [];
    if(row.term_start) meta.push('Term began '+esc(row.term_start));
    if(row.source_url) meta.push('<a href="'+esc(row.source_url)+'" target="_blank" rel="noopener">Source</a>');
    if(meta.length) h += '<div class="ipg-sb-meta">'+meta.join(' &middot; ')+'</div>';
    h += '</div>';

    // ==========================================================
    // PS-127 (iii) and (iv): the President's vote table is conditional, and the
    // condition is seatVisible() — THE SAME PREDICATE every other PS-125 surface
    // consumes, never a second one. While no President position is recorded the
    // page carries R6's sentence and no vote table; on the first recorded
    // position this branch stops firing and the page renders votes exactly as
    // any member's does, at the same instant the seat resurfaces on the selector
    // and the matrix. One predicate, so the surfaces cannot disagree.
    // ==========================================================
    if(isPresident && !seatVisible(row.seat))
      return h + '<div class="ipg-sb-card"><div class="ipg-sb-empty">'+esc(SV.president)+'</div></div>'
             + financeSection(row);

    // The finance section is INDEPENDENT of the voting record: a member with no
    // recorded votes still has campaign finance, and the born state (zero votes)
    // must not suppress it. So every real-member return below carries it.
    if(!voteCount()) return h + emptyToolCard() + financeSection(row);
    // string 3 — roster present, no recorded position on anything
    if(!hasAnyRecordedPosition(row.seat))
      return h + '<div class="ipg-sb-card"><div class="ipg-sb-empty">'+esc(S.noVotesForMember)+'</div></div>'
             + financeSection(row);

    var tags = allTags();
    h += '<div class="ipg-sb-card">';
    if(tags.length){
      h += '<div class="ipg-sb-chips">';
      ['All'].concat(tags).forEach(function(t){
        h += '<button type="button" class="ipg-sb-chip" data-tag="'+esc(t)+'" aria-pressed="'+(state.tag===t)+'">'+esc(t)+'</button>';
      });
      h += '</div>';
    }
    // PS-124: date-descending. This list previously rendered in sheet row order
    // — the ingest imposes none, so the artifact's array order was the Sheet's.
    var shown = votemetaSorted().filter(function(vm){
      return state.tag==='All' || voteTags(vm).indexOf(state.tag)>=0; });
    if(!shown.length){
      h += '<div class="ipg-sb-empty">No votes carry the tag &ldquo;'+esc(state.tag)+'&rdquo;.</div>';
    } else {
      // HALT (iii), ruled 2026-09-28 — the alder tool's shape. The member's key votes
      // stand open under the ratified heading; the complete record (date-descending,
      // key votes still starred) sits behind one button, closed by default. The tag
      // chips above filter both parts.
      var card = function(vm){
        var cbName = castByFor(vm.vote_id, row.seat);
        return '<div class="ipg-sb-vote">'
           + '<h4>'+esc(vm.full || vm.code)+' '+featuredMark(vm)+' '
           + pillAt(row.seat, seatPosition(vm, row.seat))+castByMark(cbName)+'</h4>'
           + castByNote(cbName)
           + (vm.date ? '<div class="ipg-sb-when">'+esc(vm.date)+'</div>' : '')
           + (vm.desc ? '<p>'+esc(vm.desc)+'</p>' : '')
           + (vm.source_url ? '<div class="ipg-sb-when"><a href="'+esc(vm.source_url)+'" target="_blank" rel="noopener">Source</a></div>' : '')
           + '</div>';
      };
      var keyShown = shown.filter(isFeatured);
      h += '<div class="ipg-sb-keyvotes"><h4>'+esc(SPF.keyVotesHeading)+'</h4>';
      if(keyShown.length) keyShown.forEach(function(vm){ h += card(vm); });
      else if(!featuredVotes().length) h += '<div class="ipg-sb-empty">'+esc(SPF.keyVotesEmpty)+'</div>';
      else h += '<div class="ipg-sb-empty">No votes carry the tag &ldquo;'+esc(state.tag)+'&rdquo;.</div>';
      h += '</div>';
      h += '<button type="button" class="ipg-sb-rec-expand" id="ipg-sb-rec-expand" aria-expanded="'+(state.memberRecOpen?'true':'false')+'">'
         + (state.memberRecOpen ? 'Hide full record \u2191' : 'Show all '+shown.length+' votes for this member \u2193')
         + '</button>';
      if(state.memberRecOpen) shown.forEach(function(vm){ h += card(vm); });
    }
    // R-BR2: the footer sits at the foot of the VOTE surface — after the vote
    // list, BEFORE the finance section. Below the finance figures it would read
    // as attributing those to Board Rule too, and they are SBE filings.
    return h + voteSourceFooter() + '</div>' + financeSection(row);
  }

  // ==========================================================
  // B.1 — the member page's finance section. DIRECT-ONLY, by ratification 2.
  // Independent expenditure does not appear here at all; it lives on Spend by
  // member. This mirrors the council, whose member page likewise renders no IE
  // (G1 R1-a) — the separation is achieved by absence, and the three-stream view
  // is where the streams meet, side by side and never summed.
  // ==========================================================
  // ==========================================================
  // SBFIN-2 B.1 — the election scope, and the ALL-ELECTIONS view.
  //
  // F1's repair lives here. Before SBFIN-2 the tiles were election-scoped while the
  // Donors tile, coverage bar and donor list read one all-elections, self-funding-
  // inclusive list, so a self-funder rendered both as a top donor and as the tile that
  // says it is "not included in Raised". Every surface below now reads ONE scope object,
  // so the two bases cannot drift apart again: there is only one.
  //
  // The all-elections view is DERIVED here and never stored (SBFIN-2 A). Summing one
  // stream across a member's own elections is not a stream fusion — the four streams stay
  // in their own fields and nothing adds two of them together, which is what
  // [SBF/NEVERSUM] asserts.
  // ==========================================================
  var ALL_ELECTIONS = 'all';
  var STREAM_KEYS = ['direct', 'self_funding', 'ie_support', 'ie_oppose'];

  function round2(n){ return Math.round(Number(n||0)*100)/100; }

  // Scope options: the member's elections, plus All elections where there is more than
  // one. A single-election member gets no selector and no All option — there would be
  // nothing to combine.
  function finScopeKeys(fm){
    var keys = finElections(fm);
    return keys.length > 1 ? keys.concat([ALL_ELECTIONS]) : keys;
  }

  // One row per donor across elections: amounts and counts summed, itemized rows
  // concatenated and re-sorted by date. A donor who gave in both elections is ONE donor,
  // which is why the Donors tile cannot just add the per-election counts.
  function mergeDonorRows(map){
    var by = {}, order = [];
    Object.keys(map || {}).forEach(function(ek){
      (map[ek] || []).forEach(function(d){
        var e = by[d.donor_id];
        if(!e){
          e = by[d.donor_id] = { donor_id:d.donor_id, name:d.name, type:d.type,
                                 industries:(d.industries||[]).slice(),
                                 industry_class:d.industry_class, cluster_id:d.cluster_id,
                                 amount:0, count:0, items:[] };
          order.push(d.donor_id);
        }
        e.amount = round2(e.amount + Number(d.amount||0));
        e.count += Number(d.count||0);
        e.items = e.items.concat(d.items || []);
      });
    });
    var out = order.map(function(id){ return by[id]; });
    out.forEach(function(d){ d.items.sort(function(a,b){
      return String(a.date||'').localeCompare(String(b.date||'')); }); });
    out.sort(function(a,b){ return b.amount - a.amount ||
      String(a.donor_id).localeCompare(String(b.donor_id)); });
    return out;
  }

  // Mirrors build_sb_finance.coverage_for EXACTLY, and is used ONLY for the derived
  // all-elections view. Every stored scope reads its precomputed coverage from the
  // artifact — the render still does no arithmetic a gate cannot reproduce, and the
  // fixture reproduces this one.
  function coverageFrom(rows){
    var d = { substantive:0, individual_only:0, unclassified:0 }, tot = 0;
    rows.forEach(function(r){
      var k = r.industry_class || 'unclassified';
      d[k] = round2(d[k] + Number(r.amount||0));
      tot = round2(tot + Number(r.amount||0));
    });
    var share = tot ? d.substantive / tot : 0;
    return { donor_total:tot, donor_count:rows.length, dollars:d,
             substantive_share:share,
             meets_industry_threshold: share >= Number((F && F.industry_threshold) || 0.5) };
  }

  function finScope(fm, key){
    if(!fm) return null;
    if(key === ALL_ELECTIONS){
      var acc = {};
      STREAM_KEYS.forEach(function(s){ acc[s] = { amount:0, count:0 }; });
      finElections(fm).forEach(function(k){
        var e = (fm.elections||{})[k] || {};
        STREAM_KEYS.forEach(function(s){
          var v = e[s] || {};
          acc[s].amount = round2(acc[s].amount + Number(v.amount||0));
          acc[s].count += Number(v.count||0);
        });
      });
      // 74a/76b: small gifts summed across the elections, like the streams (never a stream).
      acc.unitemized = { amount:0, reports:0, individual_itemized:0 };
      finElections(fm).forEach(function(k){
        var u = ((fm.elections||{})[k] || {}).unitemized || {};
        acc.unitemized.amount = round2(acc.unitemized.amount + Number(u.amount||0));
        acc.unitemized.reports += Number(u.reports||0);
        acc.unitemized.individual_itemized = round2(acc.unitemized.individual_itemized + Number(u.individual_itemized||0));
      });
      var rows = mergeDonorRows(fm.donors_by_election);
      acc.key = ALL_ELECTIONS; acc.isAll = true; acc.label = SF.allElections;
      acc.donors = rows; acc.coverage = rows.length ? coverageFrom(rows) : null;
      return acc;
    }
    var e2 = (fm.elections||{})[key];
    if(!e2) return null;
    var out = { key:key, isAll:false, label:(e2.label || key),
                donors: ((fm.donors_by_election||{})[key]) || [],
                coverage: ((fm.coverage_by_election||{})[key]) || null };
    STREAM_KEYS.forEach(function(s){ out[s] = e2[s] || { amount:0, count:0 }; });
    out.unitemized = e2.unitemized || { amount:0, reports:0, individual_itemized:0 };   // 74a/76b
    return out;
  }

  // ==========================================================
  // SBFIN-2 B.2 — the labeled, clickable industry bar. Exit 1: DIRECT-ONLY, and the view
  // says so in its own sentence rather than leaving it to a gate (the council's
  // alderMixSubView idiom). Mechanics mirror the council's renderDollarBar: one segment
  // per industry, segment AND legend row both clickable on the same data-industry,
  // toggle-to-clear, dimming, and filtering IN PLACE — no scroll, no navigation.
  // ==========================================================
  var SMALL_GIFTS_NOTE = 'Gifts of $150 or less in a reporting period, which Illinois reports as one total, not by donor.';
  function indMeta(key){
    if(key === '_small-gifts') return { label:'Small gifts (unitemized)', color:'#D4A24C' };   // 76b
    var t = (F && F.industry_tags || {})[key];
    return t || { label:key, color:'#a9a299' };
  }
  function industryTotals(rows){
    var by = {}, order = [];
    rows.forEach(function(d){
      var inds = (d.industries && d.industries.length) ? d.industries : ['unclassified'];
      inds.forEach(function(i){
        if(!by[i]){ by[i] = { industry:i, amount:0, donors:0, donorIds:{} }; order.push(i); }
        by[i].amount = round2(by[i].amount + Number(d.amount||0));
        // IND-MULTI-1: a donor counts once under an industry, however many rows it has there.
        by[i].donorIds[String(d.donor_id || d.name || '')] = 1;
        by[i].donors = Object.keys(by[i].donorIds).length;
      });
    });
    return order.map(function(k){ return by[k]; }).sort(function(a,b){
      return b.amount - a.amount || a.industry.localeCompare(b.industry); });
  }
  function dollarBar(inds, active){
    var grand = inds.reduce(function(s,x){ return s + Number(x.amount||0); }, 0);
    if(grand <= 0) return '';
    var isFiltered = !!(active && active !== 'All');
    var h = '<div class="ipg-sb-dollarbar">';
    inds.forEach(function(x){
      var meta = indMeta(x.industry);
      var p = (x.amount / grand) * 100;
      if(p < 0.3) return;
      var pstr = p >= 10 ? Math.round(p)+'%' : p.toFixed(1)+'%';
      var dim = (isFiltered && active !== x.industry) ? ';opacity:.32' : '';
      h += (x.static ? '<div class="ipg-sb-bar-seg ipg-sb-bar-static"' : '<button type="button" class="ipg-sb-bar-seg" data-industry="'+esc(x.industry)+'"')
         + ' style="flex:'+p+' 0 0;background:'+esc(meta.color)+dim+'"'
         + ' title="'+esc(meta.label+' — '+money(x.amount)+' ('+pstr+'). '+(x.static ? SMALL_GIFTS_NOTE : SF.barSegmentHint))+'">'
         + (p >= 8 ? '<span class="l">'+esc(meta.label)+'</span><span class="p">'+esc(pstr)+'</span>' : '')
         + (x.static ? '</div>' : '</button>');
    });
    h += '</div><div class="ipg-sb-bar-legend">';
    inds.forEach(function(x){
      if(Number(x.amount||0) <= 0) return;
      var meta = indMeta(x.industry);
      var p = (x.amount / grand) * 100;
      var pstr = p >= 10 ? Math.round(p)+'%' : p.toFixed(1)+'%';
      var dim = (isFiltered && active !== x.industry) ? ' dim' : '';
      h += (x.static ? '<div class="ipg-sb-legend-item'+dim+'">' : '<button type="button" class="ipg-sb-legend-item'+dim+'" data-industry="'+esc(x.industry)+'">')
         + '<i style="background:'+esc(meta.color)+'"></i>'
         + '<span class="l">'+esc(meta.label)+'</span>'
         + '<span class="p">'+esc(pstr)+'</span>'
         + '<span class="a">'+esc(money(x.amount))+'</span>' + (x.static ? '</div>' : '</button>');
    });
    return h + '</div>';
  }

  // ==========================================================
  // SBFIN-2 B.3 — the donor profile. Reads the artifact's itemized dated rows; scopes to
  // the active election filter, so what the panel shows and what the page shows are the
  // same money.
  // ==========================================================
  function scopeKeysFor(fm, scopeKey){
    return scopeKey === ALL_ELECTIONS ? finElections(fm) : [scopeKey];
  }
  // Every seated member this donor gave to, within the school-board universe and the
  // active scope. Thin by construction — 16 committees — and that is not a defect.
  // SBFIN-5 B — the parent total and its children come out of ONE walk.
  //
  // MODAL-NEST-1 refuted H4: an item carries date, amount and its flags and NO member,
  // donor, election or stream key. Member identity existed at spendDonorAggregate and was
  // dropped in the concat, so the flat list below the recipient rows could not be
  // attributed to any of them — for the 59 donors spanning more than one member, no
  // recipient figure was reconstructible from what was on screen.
  //
  // Identity is threaded HERE rather than downstream because this is the loop that already
  // sums the parent. Children are the same `d` rows the total adds, grouped by the election
  // key the loop is already iterating, so children sum to their parent BY CONSTRUCTION and
  // not by a second agreeing computation. Guard 3 asserts it anyway. One resolution passed
  // down (scopeKey, in), nothing re-derived downstream — the SBFIN-4 A convention.
  //
  // The amount/count arithmetic is UNCHANGED: same addends, same order, same round2 points.
  // The election grouping is additive.
  function donorRecipients(donorId, scopeKey){
    var out = [];
    ((F && F.members) || []).forEach(function(fm){
      if(!fm.donors_by_election) return;
      var amt = 0, cnt = 0, hit = false, groups = [];
      scopeKeysFor(fm, scopeKey).forEach(function(k){
        var gAmt = 0, gCnt = 0, gItems = [], gHit = false;
        (fm.donors_by_election[k] || []).forEach(function(d){
          if(d.donor_id !== donorId) return;
          hit = true; amt = round2(amt + Number(d.amount||0)); cnt += Number(d.count||0);
          gHit = true; gAmt = round2(gAmt + Number(d.amount||0)); gCnt += Number(d.count||0);
          gItems = gItems.concat(d.items || []);
        });
        if(gHit) groups.push({ ek:k, label:((F && F.election_labels)||{})[k] || k,
                               amount:gAmt, count:gCnt, items:gItems });
      });
      // D-8 — most recent election first, the order the board-wide selector already uses.
      groups.sort(function(a,b){ return String(b.ek).localeCompare(String(a.ek)); });
      groups.forEach(function(g){ g.items.sort(function(a,b){
        return String(a.date||'').localeCompare(String(b.date||'')); }); });
      if(hit) out.push({ seat:fm.seat, name:fm.name, amount:amt, count:cnt, elections:groups });
    });
    out.sort(function(a,b){ return b.amount - a.amount; });
    return out;
  }
  // A family member's giving inside THIS tool. The artifact deliberately carries no
  // cluster totals — those are elections-wide and would describe a universe the reader is
  // not looking at — so the figure shown is summed from the same rows as everything else.
  function familyAmount(donorId, scopeKey){
    var amt = 0;
    ((F && F.members) || []).forEach(function(fm){
      if(!fm.donors_by_election) return;
      scopeKeysFor(fm, scopeKey).forEach(function(k){
        (fm.donors_by_election[k] || []).forEach(function(d){
          if(d.donor_id === donorId) amt = round2(amt + Number(d.amount||0));
        });
      });
    });
    return amt;
  }
  function itemChips(it){
    var out = '';
    // No `self-funding` chip can ever render here: the candidate's own contributions are
    // dropped at donor grain upstream, so no itemized row in this artifact is one. The
    // vocabulary keeps the other three.
    if(it.is_loan) out += '<span class="ipg-sb-ichip loan">'+esc(SF.chipLoan)+'</span>';
    if(it.is_in_kind) out += '<span class="ipg-sb-ichip inkind">'+esc(SF.chipInKind
      + (it.in_kind_description ? ' · '+it.in_kind_description : ''))+'</span>';
    if(it.is_aggregate) out += '<span class="ipg-sb-ichip agg">'
      + esc(fill(SF.chipAggregate, String(it.contribution_count || '?')))+'</span>';
    return out;
  }
  function fmtItemDate(s){
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s||''));
    if(!m) return esc(String(s||'—'));
    var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return esc((MON[Number(m[2])-1]||'') + ' ' + Number(m[3]) + ', ' + m[1]);
  }
  function findDonorRow(donorId, fm, scope){
    for(var i=0;i<scope.donors.length;i++){
      if(scope.donors[i].donor_id === donorId) return scope.donors[i];
    }
    return null;
  }
  // ONE profile renderer. The member page passes the row it found in its own scope; the
  // Political Spend sub-tabs pass a row aggregated across members. Both render the same
  // panel, so a donor looks the same wherever the reader reached them from.
  // The same donor, summed across every member for one election — the Political Spend
  // profile's subject. Items are concatenated and re-sorted so the contribution list reads
  // chronologically regardless of which member each row was filed against.
  function spendDonorAggregate(donorId, ek){
    var out = null;
    spendDonorRows(ek).forEach(function(x){
      if(x.d.donor_id !== donorId) return;
      if(!out) out = { donor_id: x.d.donor_id, name: x.d.name, type: x.d.type,
                       industries: (x.d.industries || []).slice(), cluster_id: x.d.cluster_id,
                       amount: 0, count: 0, items: [] };
      out.amount = round2(out.amount + Number(x.d.amount || 0));
      out.count += Number(x.d.count || 0);
      out.items = out.items.concat(x.d.items || []);
    });
    if(out) out.items.sort(function(a, b){
      return String(a.date || '').localeCompare(String(b.date || '')); });
    return out;
  }

  function donorProfileHtml(fm, scope){
    var d = fm ? findDonorRow(state.finDonor, fm, scope) : spendDonorAggregate(state.finDonor, scope.key);
    if(!d) return '';
    var inds = (d.industries||[]).map(function(i){
      var meta = indMeta(i);
      return '<span class="ipg-sb-chip-ind" style="background:'+esc(meta.color)+'">'
           + esc(meta.label)+'</span>'; }).join('');
    var h = '<div class="ipg-sb-modal-overlay" id="ipg-sb-donor-overlay">'
      + '<div class="ipg-sb-modal" role="dialog" aria-modal="true" aria-label="'+esc(SF.profileKicker)+'">'
      + '<button class="ipg-sb-modal-close" id="ipg-sb-donor-close" aria-label="Close">×</button>'
      + '<div class="ipg-sb-modal-head">'
      + '<div class="ipg-sb-modal-kicker">'+esc(SF.profileKicker)+'</div>'
      + '<div class="ipg-sb-modal-name serif">'+esc(d.name || d.donor_id)+'</div>'
      + '<div class="ipg-sb-modal-meta">'+inds
      + (d.type ? ' <span class="ipg-sb-dtype">'+esc(d.type)+'</span>' : '')
      + ' <span class="ipg-sb-dscope">'+esc(scope.label)+'</span></div></div>';

    h += '<div class="ipg-sb-stats">'
       + statTile(money(d.amount), 'Given in this view')
       + statTile(String(d.count), d.count===1 ? 'Contribution' : 'Contributions')
       + '</div>';

    // Donor family (rollup), where one exists.
    var fam = d.cluster_id ? ((F && F.donor_clusters || {})[d.cluster_id]) : null;
    if(fam){
      h += '<div class="ipg-sb-fin-sub">'+esc(SF.familyHead)+'</div>'
         + '<div class="ipg-sb-note">'+esc(fill(SF.familyNote, esc(fam.name||'')))+'</div>';
      (fam.members||[]).forEach(function(mm){
        var amt = familyAmount(mm.donor_id, scope.key);
        h += '<div class="ipg-sb-donor"><div><div class="n">'+esc(mm.name || mm.donor_id)
           + (mm.role ? ' <span class="ipg-sb-role">'+esc(mm.role)+'</span>' : '')+'</div>'
           + (amt > 0 ? '' : '<div class="s">'+esc(SF.familyNoneHere)+'</div>')
           + '</div><div class="a">'+esc(amt > 0 ? money(amt) : '—')+'</div></div>';
      });
    }

    // SBFIN-5 B / D-5 — the contributions nest under the recipient they were given to.
    // The flat "Contributions" table that used to sit below this list is GONE: it listed
    // every item this donor gave anywhere in scope, under a set of per-recipient totals it
    // could not be attributed to. D-5b scopes children to the (donor, recipient) pair, so
    // expanding a row shows that row's money and never the donor's whole footprint.
    var recs = donorRecipients(d.donor_id, scope.key);
    h += '<div class="ipg-sb-fin-sub">'+esc(SF.recipientsHead)+'</div>';
    recs.forEach(function(r){
      var open = !!state.finOpenRecip[r.seat];
      var nEl = (r.elections || []).length;
      // D-5a — collapsed by default, and the parent says what is inside it before you open
      // it: how many contributions, and across how many elections. The election count is
      // load-bearing under the All-elections landing scope (SBFIN-3 C), where a parent can
      // span cycles; without it a reader cannot tell a one-cycle row from a two-cycle one.
      var sub = r.count + (r.count===1 ? ' contribution' : ' contributions')
              + (nEl > 1 ? ' · ' + nEl + ' elections' : '');
      h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click ipg-sb-recip'
         + (open ? ' open' : '') + '" data-recip="'+esc(r.seat)+'" aria-expanded="'+(open?'true':'false')+'">'
         + '<div><div class="n"><span class="ipg-sb-caret" aria-hidden="true">'+(open?'▾':'▸')+'</span> '
         + 'Seat '+esc(r.seat)+' — '+esc(r.name)+'</div>'
         + '<div class="s">'+esc(sub)+'</div></div>'
         + '<div class="a">'+esc(money(r.amount))+'</div></button>';
      if(!open) return;
      // money() rounds each figure independently, so summing rounded children drifts against
      // the rounded parent — measured at up to $3 across a 38-item group before this. The
      // remedy is the one already ratified in this file for the industry bar (apportion, the
      // elections tool's largest-remainder): apportion the subtotals to the parent, then each
      // group's children to ITS apportioned subtotal, so the chain is exact at both levels.
      // The parent keeps its own rounded true value; only the parts are allocated.
      var subs = apportion((r.elections || []).map(function(g){ return { raw:g.amount }; }), r.amount);
      h += '<div class="ipg-sb-kids">';
      (r.elections || []).forEach(function(g, gi){
        // D-8 — an election sub-header carrying its own subtotal. Children may not mix
        // elections undifferentiated; no ruling permitting that was sought or given.
        h += '<div class="ipg-sb-kidhead"><span>'+esc(g.label)+'</span>'
           + '<span class="a">'+esc(fmtWhole(subs[gi]))+'</span></div>';
        var kids = apportion(g.items.map(function(it){ return { raw:Number(it.amount||0) }; }), subs[gi]);
        g.items.forEach(function(it, ii){
          h += '<div class="ipg-sb-kid"><div class="l">'+fmtItemDate(it.date)
             + '<span class="c">'+itemChips(it)+'</span></div>'
             + '<div class="a">'+esc(fmtWhole(kids[ii]))+'</div></div>';
        });
      });
      h += '</div>';
    });
    h += '<div class="ipg-sb-modal-foot">'+esc(SF.profileFoot)+'</div>';
    return h + '</div></div>';
  }

  function financeSection(row){
    var h = '<div class="ipg-sb-card ipg-sb-fin">'
          + '<div class="ipg-sb-fin-h">Campaign finance</div>';
    if(state.finStatus==='loading')
      return h + '<div class="ipg-sb-empty">Loading campaign finance data&hellip;</div></div>';
    if(state.finStatus==='error')
      return h + '<div class="ipg-sb-err">Could not load campaign finance data ('
        + esc(state.finError||'unknown error')+'). The voting record above is unaffected.</div></div>';

    var fm = finMember(row.seat);
    if(!fm) return h + '<div class="ipg-sb-empty">'+esc(SF.noRecord)+'</div></div>';
    // The four ratified states. no_record and vacancy are terminal.
    if(fm.finance_state==='no_record' || fm.finance_state==='vacancy')
      return h + '<div class="ipg-sb-empty">'+esc(SF.noRecord)+'</div></div>';

    var keys = finScopeKeys(fm);
    if(!keys.length) return h + '<div class="ipg-sb-empty">'+esc(SF.noRecord)+'</div></div>';
    var ek = pickElection(fm, state.finElection);
    var scope = finScope(fm, ek);
    if(!scope) return h + '<div class="ipg-sb-empty">'+esc(SF.noRecord)+'</div></div>';

    // ---- B.4: the Verified / ISBE block. Banner + filed committee name + source date.
    // NO Sunshine link: the committee route errors for these committees (G2 R0 measured
    // 500 on a real school-board committee against 200 on a council one), so the link is
    // held. The block renders without it rather than not at all — the provenance is the
    // point, and the link was only ever one way of showing it.
    (fm.committees||[]).forEach(function(cm){
      if(cm.data_quality === 'REAL')
        h += '<div class="ipg-sb-verified">'+esc(SF.verified)+'</div>';
      var bits = [];
      if(cm.name) bits.push('<strong>'+esc(cm.name)+'</strong>');
      // PS-152: no "Updated" date here — see SF.dataThrough.
      if(bits.length) h += '<div class="ipg-sb-meta">'+bits.join(' &middot; ')+'</div>';
    });

    // ---- Election scope. `All elections` is an explicit option (ratification 4), never
    // the default: the most recent election leads, as it did before.
    if(keys.length>1){
      h += '<div class="ipg-sb-row"><label for="ipg-sb-fin-el">Election</label>'
         + '<select id="ipg-sb-fin-el">';
      keys.forEach(function(k){
        var lab = (k===ALL_ELECTIONS) ? SF.allElections : ((fm.elections[k]||{}).label || k);
        h += '<option value="'+esc(k)+'"'+(k===ek?' selected':'')+'>'+esc(lab)+'</option>';
      });
      h += '</select></div>';
      if(scope.isAll) h += '<div class="ipg-sb-note">'+esc(SF.allElectionsDisclosure)+'</div>';
    } else {
      h += '<div class="ipg-sb-meta">'+esc(scope.label)+'</div>';
    }

    // ---- Stat tiles. Every one reads the SAME scope object as the donor list below it,
    // which is the whole of F1's repair. Avg. gift is the only derived figure and is a
    // ratio of two displayed numbers, never a sum of streams.
    var direct = Number(scope.direct.amount||0), ncontrib = Number(scope.direct.count||0);
    // Rulings 74a/76b: small gifts (unitemized) are counted in Raised as their own line, never a
    // donor (PS-96); Avg. itemized gift stays the itemized stream alone (73a).
    var sgU = scope.unitemized || { amount:0, individual_itemized:0 };
    var sgAmt = Number(sgU.amount||0), sgInd = Number(sgU.individual_itemized||0);
    var sgShare = (sgInd + sgAmt) > 0 ? sgAmt/(sgInd + sgAmt) : null;
    var avg = ncontrib ? direct/ncontrib : 0;
    h += '<div class="ipg-sb-stats">';
    h += statTile(money(round2(direct + sgAmt)), 'Raised');
    // Donor count is knowable only where donor detail exists. For a totals-only member it
    // is NOT derivable from contribution counts, so the tile is omitted rather than filled
    // with a number that would silently mean something else. Under All elections it is the
    // DISTINCT donor count, not the sum of the per-election counts.
    if(scope.coverage) h += statTile(String(scope.coverage.donor_count), 'Donors');
    h += statTile(money(avg), 'Avg. itemized gift');   // ruling 73a
    h += statTile(String(ncontrib), 'Contributions');
    h += '</div><div class="ipg-sb-note">Itemized gifts only. Illinois reports a donor\u2019s gifts by name once they pass $150 in a reporting period; smaller gifts are reported as one total.</div>';   // ruling 73a
    // 76b (1): the small-gifts tile.
    h += '<div class="ipg-sb-smallgifts"><span class="k">Small gifts (unitemized)</span>'
       + '<span class="v">'+esc(money(sgAmt))+'</span>'
       + (sgShare!=null ? '<span class="s">\u00b7 '+Math.round(sgShare*100)+'% of individual giving</span>' : '')
       + '<span class="n">'+esc(SMALL_GIFTS_NOTE)+' Counted in Raised.</span></div>';

    // Self-funding: its OWN tile, never folded into Raised (ratification 8), and never a
    // donor row (SBFIN-2 A dropped those donors upstream, which is why the two figures
    // beside each other are now on the same basis).
    var self = Number((scope.self_funding||{}).amount||0);
    if(self>0){
      h += '<div class="ipg-sb-selffund">'
         + '<div class="ipg-sb-stat"><div class="v">'+esc(money(self))+'</div>'
         + '<div class="l">Self-funding</div></div>'
         + '<div class="ipg-sb-meta">Money the candidate put into their own committee. '
         + 'Shown separately and not included in the Raised figure above.</div></div>';
    }

    // The ratified thinness state, carried as data by the artifact.
    if(fm.finance_state==='totals_only')
      h += '<div class="ipg-sb-note">'+esc(SF.thinness)+'</div>';

    // ---- B.2: the labeled, clickable industry bar. Still gated at the ratified >=50%
    // substantive share; what changed is what the bar CHARTS — industries, labeled and
    // clickable, rather than three coverage classes.
    var rows = scope.donors || [];
    var filter = state.finIndustry;
    if(scope.coverage && rows.length){
      var n = pct(scope.coverage.substantive_share);
      if(scope.coverage.meets_industry_threshold){
        var inds = industryTotals(rows);
        // 76b (2): the small-gifts segment — static, not a donor class, never a filter.
        if(sgAmt > 0){
          inds.push({ industry:'_small-gifts', amount:sgAmt, static:true });
          inds.sort(function(a,b){ return b.amount - a.amount || a.industry.localeCompare(b.industry); });
        }
        h += '<div class="ipg-sb-fin-sub">'+esc(SF.barHead)+'</div>'
           + '<div class="ipg-sb-meta">'+esc(SF.barSub)+'</div>'
           // PS-151: IND-MULTI-1's count-once sentence, on a line of its own under the sub-line.
           + '<div class="ipg-sb-note">'+esc(SPC.onceNote)+'</div>'
           + dollarBar(inds, filter)
           + '<div class="ipg-sb-note">'+esc(SF.barDirectOnly)+'</div>'
           + '<div class="ipg-sb-note">'+esc(fill(SF.barDisclosure, n))+'</div>';
        // F11: the word `self-funding` is an industry TAG on a donor, and it is not the
        // is_self stream that has its own tile above. Rendered only when the tag is
        // actually present, so the page explains a distinction it is currently drawing.
        var hasSelfTag = inds.some(function(x){ return x.industry === 'self-funding'; });
        if(hasSelfTag) h += '<div class="ipg-sb-note">'+esc(SF.selfTagVsStream)+'</div>';
      } else {
        h += '<div class="ipg-sb-note">'+esc(fill(SF.belowThreshold, n))+'</div>';
      }
    }

    // ---- Industry filter, applied in place. No scroll, no navigation.
    var shownRows = rows;
    if(filter && filter !== 'All'){
      shownRows = rows.filter(function(d){
        var di = (d.industries && d.industries.length) ? d.industries : ['unclassified'];
        return di.indexOf(filter) >= 0;
      });
      h += '<div class="ipg-sb-filterbar">'
         + esc(fill(SF.filtered, indMeta(filter).label)) + ' &middot; '
         + esc(shownRows.length + (shownRows.length===1 ? ' donor' : ' donors'))
         + ' <button type="button" class="ipg-sb-more" id="ipg-sb-fin-clear">'
         + esc(SF.clearFilter)+'</button></div>';
    }

    // ---- Itemized donors — top 10 + toggle. Rows are clickable into the profile.
    if(rows.length){
      var all = shownRows, show = state.finShowAllDonors ? all.length : Math.min(10, all.length);
      h += '<div class="ipg-sb-fin-sub">Top donors</div>';
      if(!all.length){
        h += '<div class="ipg-sb-empty">'+esc(SF.filterEmpty)+'</div>';
      }
      for(var i=0;i<show;i++){
        var dn = all[i];
        var indLabels = (dn.industries||[]).map(function(x){ return indMeta(x).label; });
        h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click" data-donor="'+esc(dn.donor_id)+'">'
           + '<div><div class="n">'+esc(dn.name||dn.donor_id)+'</div>'
           + '<div class="s">'+esc(dn.count + (dn.count===1?' contribution':' contributions'))
           + (indLabels.length ? ' &middot; '+esc(indLabels.join(', ')) : '')
           + '</div></div><div class="a">'+esc(money(dn.amount))+'</div></button>';
      }
      if(all.length>10)
        h += '<button type="button" class="ipg-sb-more" id="ipg-sb-fin-more">'
           + (state.finShowAllDonors ? 'Show top 10 only' : 'Show all '+all.length+' donors')+'</button>';
    }

    // Un-itemized disclosure — the council's REPAIR-AGG-1 component, present and
    // DORMANT-CORRECT: PS-96 measured the un-keyed class absent from the elections
    // artifact, so this renders nothing at all rather than a $0 line ([E1.2]).
    if(fm.unitemized && Number(fm.unitemized.amount||0) > 0){
      h += '<div class="ipg-sb-donor"><div><div class="n">Small-dollar and un-itemized contributions</div>'
         + '<div class="s">Contributions reported to the state in aggregate, without individual donor '
         + 'identities. Counted in this member’s totals; not attributable to any listed donor.</div></div>'
         + '<div class="a">'+esc(money(fm.unitemized.amount))+'</div></div>';
    }
    h += '</div>';
    if(state.finDonor) h += donorProfileHtml(fm, scope);
    return h;
  }

  // ==========================================================
  // B.2 — Spend by member. The council's Spend-by-alder form, mirrored: three
  // streams, INDEPENDENT SCALES disclosed, sorted by direct, and the row's
  // right-hand amount is DIRECT ALONE. No expression in this function adds any
  // two streams together, and [SBF/NEVERSUM] asserts that structurally — the
  // check the council's own surface does not have.
  // Self-funding is deliberately absent here: it lives on the member page, and
  // mirror fidelity means this view carries exactly the council's three streams.
  // ==========================================================
  // SBFIN-2 C: the body only. Chrome (sub-tabs + election selector) moved to spendView,
  // and the row markup below is UNCHANGED — [SBF/NEVERSUM] walks these rows, and a check
  // that has to be taught a new path is a check that stopped proving the old one.
  function spendByMemberBody(ek){
    var rows = [];
    F.members.forEach(function(m){
      var e = (m.elections||{})[ek];
      if(!e) return;
      var direct = Number(e.direct.amount||0),
          sup    = Number(e.ie_support.amount||0),
          opp    = Number(e.ie_oppose.amount||0);
      if(!direct && !sup && !opp) return;
      rows.push({ seat:m.seat, name:m.name||m.display_name||m.seat,
                  direct:direct, sup:sup, opp:opp });
    });
    rows.sort(function(a,b){ return b.direct - a.direct; });   // by DIRECT alone

    var h = '';
    if(!rows.length) return '<div class="ipg-sb-empty">'+esc(SP.emptySurface)+'</div>';

    var anyIE = rows.some(function(r){ return r.sup || r.opp; });
    h += '<div class="ipg-sb-meta">' + SP.header + (anyIE ? SP.headerNeverSummed : '')
       + '<span class="ipg-sb-meta-sub">' + SP.headerSub + '</span></div>';
    if(anyIE){
      h += '<div class="ipg-sb-howto">'+SP.howToRead+'</div>';
      h += '<div class="ipg-sb-spend-key">'
         + '<span><i style="background:var(--teal)"></i>'+esc(SP.legDirect)+'</span>'
         + '<span><i style="background:#3f9d78"></i>'+esc(SP.legFor)+'</span>'
         + '<span><i style="background:#c0563a"></i>'+esc(SP.legAgainst)+'</span></div>';
    }

    // TWO independent scales, exactly as the council: direct against the top
    // direct, both IE streams against the top IE. Never a shared denominator.
    var maxDirect = Math.max.apply(null, [1].concat(rows.map(function(r){ return r.direct; })));
    var maxIE = Math.max.apply(null, [1].concat(rows.map(function(r){ return Math.max(r.sup,r.opp); })));
    function bar(lab, frac, color, amt){
      var w = Math.max(amt>0?2:0, Math.min(100, frac*100)).toFixed(2);
      return '<div class="ipg-sb-barline"><span class="lab">'+esc(lab)+'</span>'
           + '<span class="track"><span style="width:'+w+'%;background:'+color+'"></span></span>'
           + '<span class="amt">'+esc(money(amt))+'</span></div>';
    }
    rows.forEach(function(r){
      h += '<div class="ipg-sb-spend-row" data-spend-seat="'+esc(r.seat)+'">'
         + '<div class="ipg-sb-spend-main"><div class="n">Seat '+esc(r.seat)+' &middot; '+esc(r.name)+'</div>'
         + bar(SP.labDirect, r.direct/maxDirect, 'var(--teal)', r.direct)
         + ((r.sup||r.opp)
             ? ((r.sup ? bar(SP.labFor, r.sup/maxIE, '#3f9d78', r.sup) : '')
              + (r.opp ? bar(SP.labAgainst, r.opp/maxIE, '#c0563a', r.opp) : ''))
             : '<div class="ipg-sb-noie">'+esc(SP.emptyRowIE)+'</div>')
         + '</div>'
         // The row amount is DIRECT ALONE — never a combined figure.
         + '<div class="ipg-sb-spend-amt">'+esc(money(r.direct))+'</div></div>';
    });
    return h;
  }

  // ==========================================================
  // SBFIN-2 C — Political Spend. Four sub-tabs over ONE election scope.
  //
  // Every view below is a RENDER-TIME DERIVATION of donors_by_election. No artifact byte
  // was added for any of them (census R6 rows 1-4): the member pages already carry every
  // donor row, and these are re-groupings of the same rows.
  //
  // Spend by member is the LANDING sub-tab, deliberately: it is the surface that already
  // shipped, and [SBF/NEVERSUM] walks its rows. Keeping it where the check finds it means
  // the check keeps passing unadapted rather than being taught a new path.
  //
  // NOT built here, both ratified: Flag totals (banked — 4 SB donors carry a flag and the
  // flag vocabulary is broken, census F2), and the council's IE-PAC row kind in Browse
  // donors, whose headline is a fused support+oppose figure. Exit 1 declines that; IE
  // stays in Spend by member's three-stream form.
  // ==========================================================
  var SPEND_SUBS = [['members', 'Spend by member'], ['donors', 'Browse donors'],
                    ['industries', 'Industry totals'], ['mix', 'Industries by member']];

  // Board-wide election keys, most recent first.
  // SBFIN-3 B.4 — the label fix. `elections[].label` is a PER-MEMBER label: build_rollups
  // writes a returner's prior window as "2024: District N", the member's own prior race,
  // which is correct and ruled on a member page. Assigning it in a roster loop made the
  // BOARD-WIDE selector read whatever the last member happened to carry — "2024: District
  // 10". The election-wide label is now minted in the artifact from election-windows.json,
  // the file that defines the buckets, and cross-member views read only that.
  function spendElectionKeys(){
    var keys = {};
    ((F && F.members) || []).forEach(function(m){
      Object.keys(m.elections || {}).forEach(function(k){ keys[k] = 1; }); });
    var labels = {};
    Object.keys(keys).forEach(function(k){
      labels[k] = ((F && F.election_labels) || {})[k] || k; });
    return { keys: Object.keys(keys).sort().reverse(), labels: labels };
  }
  // Every donor row on the board, for one election. The single source all four views group.
  function spendDonorRows(ek){
    var out = [];
    var eks = spendElectionsFor(ek);
    ((F && F.members) || []).forEach(function(m){
      eks.forEach(function(k){
        ((m.donors_by_election || {})[k] || []).forEach(function(d){ out.push({ m: m, d: d }); });
      });
    });
    return out;
  }
  // Rollup-first, as the council's Browse donors is: a donor inside a family groups under
  // the family, so the list ranks households and affiliated PACs as one giver rather than
  // scattering them. Dollars are summed from THESE rows — the artifact carries no family
  // totals, deliberately (they would be elections-wide).
  function browseRows(ek){
    var by = {}, order = [];
    spendDonorRows(ek).forEach(function(x){
      var fam = x.d.cluster_id ? ((F.donor_clusters || {})[x.d.cluster_id]) : null;
      var key = x.d.cluster_id || ('d:' + x.d.donor_id);
      var e = by[key];
      if(!e){
        e = by[key] = { key: key, donor_id: x.d.donor_id, cluster_id: x.d.cluster_id || null,
                        name: fam ? (fam.name || x.d.name) : x.d.name,
                        type: x.d.type, industries: {}, amount: 0, count: 0,
                        entities: {}, members: {} };
        order.push(key);
      }
      e.amount = round2(e.amount + Number(x.d.amount || 0));
      e.count += Number(x.d.count || 0);
      e.entities[x.d.donor_id] = 1;
      e.members[x.m.seat] = 1;
      ((x.d.industries && x.d.industries.length) ? x.d.industries : ['unclassified'])
        .forEach(function(i){ e.industries[i] = 1; });
    });
    return order.map(function(k){
      var e = by[k];
      e.industryList = Object.keys(e.industries);
      e.entityCount = Object.keys(e.entities).length;
      e.memberCount = Object.keys(e.members).length;
      return e;
    }).sort(function(a, b){ return b.amount - a.amount || String(a.name||'').localeCompare(String(b.name||'')); });
  }
  // Board-wide industry totals. A donor with several tags counts in EACH, which is the
  // council's behaviour and is disclosed in the view's own sentence rather than hidden.
  // SBFIN-3 B.3 — three streams per industry. `direct` is attributed by the DONOR's tag;
  // `support`/`oppose` by the SPENDING COMMITTEE's tag. Two different classifiers in one
  // bar, which is why the view carries the two-classifier disclosure rather than leaving a
  // reader to assume one rule produced both.
  //
  // `amount` here is the fused deployment — carve (a), an ELECTION-WIDE aggregate, where
  // no candidate is in view. Nothing per-member is fused anywhere.
  function spendIndustryTotals(ek){
    var by = {}, order = [];
    function slot(i){
      if(!by[i]){ by[i] = { industry: i, amount: 0, direct: 0, support: 0, oppose: 0,
                            donors: {}, members: {} }; order.push(i); }
      return by[i];
    }
    spendDonorRows(ek).forEach(function(x){
      ((x.d.industries && x.d.industries.length) ? x.d.industries : ['unclassified'])
        .forEach(function(i){
          var e = slot(i);
          e.direct = round2(e.direct + Number(x.d.amount || 0));
          e.donors[x.d.donor_id] = 1;
          e.members[x.m.seat] = 1;
        });
    });
    ieSpenders(ek).forEach(function(sp){
      ((sp.industries && sp.industries.length) ? sp.industries : ['unclassified'])
        .forEach(function(i){
          var e = slot(i);
          e.support = round2(e.support + Number(sp.support.amount || 0));
          e.oppose = round2(e.oppose + Number(sp.oppose.amount || 0));
          (sp.targets || []).forEach(function(t){ e.members[t.seat] = 1; });
        });
    });
    return order.map(function(k){
      var e = by[k];
      e.amount = round2(e.direct + e.support + e.oppose);
      e.donorCount = Object.keys(e.donors).length;
      e.memberCount = Object.keys(e.members).length;
      return e;
    }).sort(function(a, b){ return b.amount - a.amount || a.industry.localeCompare(b.industry); });
  }
  // IND-MULTI-1: the count-once total for the industry view — every donor row once and every
  // spender once, so a donor tagged with more than one industry is never counted twice. The
  // per-industry rows above keep the full amount under each industry the donor carries.
  function spendCountOnceTotal(ek){
    var direct = spendDonorRows(ek).reduce(function(s, x){ return s + Number(x.d.amount || 0); }, 0);
    var ie = ieSpenders(ek).reduce(function(s, sp){
      return s + Number(sp.support.amount || 0) + Number(sp.oppose.amount || 0); }, 0);
    return round2(direct + ie);
  }

  // ==========================================================
  // SBFIN-3 B — independent expenditure enters the spend family.
  //
  // THE SCOPED [SBF/NEVERSUM] AMENDMENT, verbatim and in force:
  //
  //   Fusion of money streams is FORBIDDEN on any per-member or per-candidate surface,
  //   without exception. It is permitted in exactly two scopes: (a) election-wide
  //   aggregates and (b) a single spender's own spend. Where permitted, every part must
  //   be separately labeled and the fused label must name deployment ("total deployed"),
  //   never "independent". The per-member prohibition is asserted per member per election,
  //   by figure; the two carves are asserted to occur only on the surfaces that own them.
  //
  // The amendment TIGHTENS the per-member case and carves exactly two holes with a stated
  // rule. Any future request to widen it is a finding, not an edit.
  //
  // What went wrong before it (planner error 48): exit 1 was ratified about INDUSTRY
  // surfaces and applied to the whole spend family, so the two IE committees were excluded
  // from Browse donors — hiding $1,185,635.74, about a quarter of the 2024 money, from the
  // one view whose purpose is who spent the most.
  //
  // NO FUSED FIGURE IS STORED. The artifact carries support and oppose as separate keys;
  // every fused figure below is computed here, on a surface entitled to it.
  // ==========================================================
  // Per election, or merged across every election. Merging sums support and oppose WITHIN
  // their own streams — the two are never added here, only where a surface owns carve (b).
  // Targets merge per seat and their rows concatenate, so the detail view reads the same
  // whether one election is in scope or all of them.
  function ieSpenders(ek){
    var byE = (F && F.ie_spenders) || {};
    if(ek !== ALL_ELECTIONS) return byE[ek] || [];
    var by = {}, order = [];
    spendElectionsFor(ek).forEach(function(k){
      (byE[k] || []).forEach(function(sp){
        var e = by[sp.committee_id];
        if(!e){
          e = by[sp.committee_id] = { committee_id: sp.committee_id, name: sp.name,
                sbe_committee_id: sp.sbe_committee_id,
                industries: (sp.industries || []).slice(),
                support: { amount: 0, count: 0 }, oppose: { amount: 0, count: 0 },
                _t: {}, targets: [] };
          order.push(sp.committee_id);
        }
        ['support', 'oppose'].forEach(function(st){
          e[st].amount = round2(e[st].amount + Number(sp[st].amount || 0));
          e[st].count += Number(sp[st].count || 0);
        });
        (sp.targets || []).forEach(function(t){
          var g = e._t[t.seat];
          if(!g){
            g = e._t[t.seat] = { seat: t.seat, member_id: t.member_id, name: t.name,
                  candidacy_id: t.candidacy_id,
                  support: { amount: 0, count: 0 }, oppose: { amount: 0, count: 0 }, rows: [] };
          }
          ['support', 'oppose'].forEach(function(st){
            g[st].amount = round2(g[st].amount + Number(t[st].amount || 0));
            g[st].count += Number(t[st].count || 0);
          });
          g.rows = g.rows.concat(t.rows || []);
        });
      });
    });
    return order.map(function(id){
      var e = by[id];
      e.targets = Object.keys(e._t).map(function(k){ return e._t[k]; });
      e.targets.forEach(function(t){ t.rows.sort(function(a, b){
        return String(a.date || '').localeCompare(String(b.date || '')); }); });
      e.targets.sort(function(a, b){
        return -(a.support.amount + a.oppose.amount) + (b.support.amount + b.oppose.amount); });
      delete e._t;
      return e;
    }).sort(function(a, b){
      return (b.support.amount + b.oppose.amount) - (a.support.amount + a.oppose.amount); });
  }
  function ieDeployed(sp){            // carve (b): a single spender's own spend
    return round2(Number(sp.support.amount || 0) + Number(sp.oppose.amount || 0));
  }
  function ieSpenderById(ek, id){
    var l = ieSpenders(ek);
    for(var i = 0; i < l.length; i++) if(l[i].committee_id === id) return l[i];
    return null;
  }
  // Largest-remainder, the elections tool's ratified remedy (render.js:1131): money()
  // rounds each part independently, which can drift a dollar against round(total). The
  // displayed parts must sum to the displayed whole.
  function apportion(parts, total){
    var floors = parts.map(function(p){ return Math.floor(p.raw); });
    var left = Math.round(total) - floors.reduce(function(a, b){ return a + b; }, 0);
    parts.map(function(p, i){ return i; })
      .sort(function(a, b){ return (parts[b].raw - Math.floor(parts[b].raw))
                                 - (parts[a].raw - Math.floor(parts[a].raw)); })
      .slice(0, Math.max(0, left)).forEach(function(i){ floors[i] += 1; });
    return floors;
  }
  function fmtWhole(n){ return '$' + Number(n).toLocaleString('en-US'); }

  // ---- B.2 — the IE detail view, the school-board equivalent of the council's ----
  function ieDetailHtml(ek, ekLabel){
    var sp = ieSpenderById(ek, state.spendIE);
    if(!sp) return '';
    var chips = (sp.industries || []).map(function(i){
      var m = indMeta(i);
      return '<span class="ipg-sb-chip-ind" style="background:' + esc(m.color) + '">'
           + esc(m.label) + '</span>'; }).join('');
    var h = '<div class="ipg-sb-modal-overlay" id="ipg-sb-ie-overlay">'
      + '<div class="ipg-sb-modal" role="dialog" aria-modal="true" aria-label="' + esc(SPI.kicker) + '">'
      + '<button class="ipg-sb-modal-close" id="ipg-sb-ie-close" aria-label="Close">×</button>'
      + '<div class="ipg-sb-modal-head">'
      + '<div class="ipg-sb-modal-kicker">' + esc(SPI.kicker) + '</div>'
      + '<div class="ipg-sb-modal-name serif">' + esc(sp.name)
      + ' <span class="ipg-sb-pac-tag">' + esc(SPI.pacTag) + '</span></div>'
      + '<div class="ipg-sb-modal-meta">' + chips
      + ' <span class="ipg-sb-dscope">' + esc(ekLabel) + '</span></div></div>';
    h += '<div class="ipg-sb-note">' + esc(SPI.caution) + '</div>' + '<div class="ipg-sb-note">' + esc(SPI.scopeNote) + SPI.scopeLinkHtml + '.</div>';
    // Carve (b). The fused figure is this spender's own deployment, every part labeled,
    // and the fused label names DEPLOYMENT, never "independent".
    h += '<div class="ipg-sb-stats">'
       + statTile(money(ieDeployed(sp)), SPI.spenderDeployedLabel)
       + statTile(money(sp.support.amount), SPI.supportLabel)
       + statTile(money(sp.oppose.amount), SPI.opposeLabel)
       + '</div>';
    h += '<div class="ipg-sb-fin-sub">' + esc(SPI.targetsHead) + '</div>';
    (sp.targets || []).forEach(function(t){
      var bits = [];
      if(Number(t.support.amount || 0) > 0)
        bits.push(esc(money(t.support.amount) + ' ' + SPI.forWord));
      if(Number(t.oppose.amount || 0) > 0)
        bits.push(esc(money(t.oppose.amount) + ' ' + SPI.againstWord));
      var n = (t.rows || []).length;
      bits.push(esc(n + (n === 1 ? ' expenditure' : ' expenditures')));
      // Per-member row: the amounts are the two streams SEPARATELY. No fused per-member
      // figure renders here — the prohibition has no carve on a per-member figure, and
      // this row is per-member even though the panel it sits in is per-spender.
      h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click" data-spend-seat="'
         + esc(t.seat) + '"><div><div class="n">Seat ' + esc(t.seat) + ' — ' + esc(t.name)
         + '</div><div class="s">' + bits.join(' &middot; ') + '</div></div>'
         + '<div class="a">' + esc(money(t.support.amount)) + ' / ' + esc(money(t.oppose.amount))
         + '</div></button>';
    });
    h += '<div class="ipg-sb-note">' + esc(SPI.targetsNote) + '</div>';
    h += '<div class="ipg-sb-modal-foot">' + esc(SF.profileFoot) + '</div>';
    return h + '</div></div>';
  }

  function spendChrome(ek, keys, labels){
    var h = '<div class="ipg-sb-card">';
    h += '<div class="ipg-sb-subtabs">' + SPEND_SUBS.map(function(p){
      return '<button type="button" class="ipg-sb-subtab'
           + (state.spendSub === p[0] ? ' active' : '') + '" data-spendsub="' + esc(p[0]) + '">'
           + esc(p[1]) + '</button>'; }).join('') + '</div>';
    h += '<div class="ipg-sb-row"><label for="ipg-sb-spend-el">Election</label><select id="ipg-sb-spend-el">';
    keys.forEach(function(k){
      var lab = (k === ALL_ELECTIONS) ? SF.allElections : labels[k];
      h += '<option value="' + esc(k) + '"' + (k === ek ? ' selected' : '') + '>'
         + esc(lab) + '</option>'; });
    h += '</select></div>';
    // The board-wide All-elections disclosure. NOT the member card's string, which is
    // written about one member's own runs and would be false here.
    if(ek === ALL_ELECTIONS) h += '<div class="ipg-sb-note">' + esc(SPC.allElectionsBoard) + '</div>';
    return h;
  }

  // ==========================================================
  // SBFIN-3 C — the all-elections LANDING scope, Political Spend only.
  //
  // Browse donors, Industry Totals and Industries by member open on All elections, so the
  // IE money is on screen rather than one selector away: all school-board IE is 2024-only
  // and the most-recent election is 2026, so a most-recent default showed none of it.
  //
  // SPEND BY MEMBER IS DELIBERATELY EXCLUDED. It keeps its most-recent default and is not
  // offered the All-elections option. The MEMBER PAGE is untouched entirely — SBFIN-2
  // ratification 4 stands, All elections is an option there and never its default.
  //
  // Everything below is derived at render from the per-election artifact. Nothing is
  // minted: direct sums exactly as the member card's existing derivation does, and IE
  // support and oppose sum across elections WITHIN their own streams — never with each
  // other, never with direct. The amendment's carves are unchanged in kind, only in
  // extent: a spender's row amount is still support+oppose (carve b) and Industry Totals'
  // headline is still `total deployed` (carve a), now over every election.
  // ==========================================================
  var SPEND_ALL_SUBS = { donors: 1, industries: 1, mix: 1 };

  function spendScopeOptions(sub){
    var el = spendElectionKeys();
    var keys = el.keys.slice();
    if(SPEND_ALL_SUBS[sub]) keys.unshift(ALL_ELECTIONS);
    return { keys: keys, labels: el.labels };
  }
  function spendScope(sub){
    var el = spendElectionKeys();
    if(SPEND_ALL_SUBS[sub]){
      if(state.spendElection === ALL_ELECTIONS) return ALL_ELECTIONS;
      if(state.spendElection && el.keys.indexOf(state.spendElection) >= 0) return state.spendElection;
      return ALL_ELECTIONS;                 // the landing scope
    }
    if(state.spendElection && el.keys.indexOf(state.spendElection) >= 0) return state.spendElection;
    return el.keys[0];                      // Spend by member: most recent, as before
  }
  // The concrete elections a scope covers. One key, or every key.
  function spendElectionsFor(ek){
    return ek === ALL_ELECTIONS ? spendElectionKeys().keys : [ek];
  }

  function spendView(ekIn){
    if(state.finStatus==='loading')
      return '<div class="ipg-sb-card"><div class="ipg-sb-empty">Loading campaign finance data&hellip;</div></div>';
    if(state.finStatus==='error')
      return '<div class="ipg-sb-card"><div class="ipg-sb-err">Could not load campaign finance data ('
        + esc(state.finError||'unknown error')+').</div></div>';
    if(!F || !F.members) return '<div class="ipg-sb-card"><div class="ipg-sb-empty">'+esc(SP.emptySurface)+'</div></div>';

    var sub = state.spendSub || 'members';
    var el = spendScopeOptions(sub);
    if(!el.keys.length) return '<div class="ipg-sb-card"><div class="ipg-sb-empty">'+esc(SP.emptySurface)+'</div></div>';
    // The scope is resolved ONCE, by render(), and passed in. Two call sites resolving it
    // independently is precisely what produced F-C1: they agreed until SBFIN-3 C changed one
    // of them. A caller that forgets to pass it still gets the right answer, but the body and
    // the modals can no longer disagree by construction.
    var ek = (ekIn != null) ? ekIn : spendScope(sub);
    var h = spendChrome(ek, el.keys, el.labels);
    if(state.spendSub === 'donors')          h += browseDonorsBody(ek);
    else if(state.spendSub === 'industries') h += (state.spendIndustryDetail
                                                   ? industryDetailBody(ek) : industryTotalsBody(ek));
    else if(state.spendSub === 'mix')        h += industriesByMemberBody(ek);
    else                                     h += spendByMemberBody(ek);
    return h + '</div>';
  }

  // ---- C.1 Browse donors -------------------------------------------------
  function browseDonorsBody(ek){
    var rows = browseRows(ek);
    var types = {}; rows.forEach(function(r){ if(r.type) types[r.type] = 1; });
    var inds = {}; rows.forEach(function(r){ r.industryList.forEach(function(i){ inds[i] = 1; }); });
    // PS-151 (a) and (b): the introduction follows the scope, and the rank note follows the
    // introduction directly in both scopes.
    var h = '<div class="ipg-sb-meta">'
          + esc(ek === ALL_ELECTIONS ? SPC.browseIntroAll : SPC.browseIntro)
          + ' ' + esc(SPC.rankNote)
          + '<span class="ipg-sb-meta-sub">' + esc(SPC.browseSub) + '</span></div>'
          // The SBFIN-2 C direct-only sentence was REMOVED here: with IE spenders in the
          // list it is false. Its replacement says what the mixed list contains, so a
          // reader can tell a contribution from an independent expenditure at a glance.
          + '<div class="ipg-sb-note">' + esc(SPC.mixedListNote) + SPI.scopeLinkHtml + '.</div>';

    h += '<div class="ipg-sb-filters">'
       + '<div class="ipg-sb-field grow"><label for="ipg-sb-bd-q">Search donors</label>'
       + '<input type="text" id="ipg-sb-bd-q" placeholder="' + esc(SPC.searchPlaceholder) + '" value="'
       + esc(state.spendSearch || '') + '" autocomplete="off"></div>'
       + '<div class="ipg-sb-field"><label for="ipg-sb-bd-type">Donor type</label>'
       + '<select id="ipg-sb-bd-type"><option value="All">All types</option>';
    Object.keys(types).sort().forEach(function(t){
      h += '<option value="' + esc(t) + '"' + (state.spendType === t ? ' selected' : '') + '>'
         + esc(t) + '</option>'; });
    h += '</select></div>'
       + '<div class="ipg-sb-field"><label for="ipg-sb-bd-ind">Industry</label>'
       + '<select id="ipg-sb-bd-ind"><option value="All">All industries</option>';
    Object.keys(inds).sort(function(a,b){ return indMeta(a).label.localeCompare(indMeta(b).label); })
      .forEach(function(i){
        h += '<option value="' + esc(i) + '"' + (state.spendIndustry === i ? ' selected' : '') + '>'
           + esc(indMeta(i).label) + '</option>'; });
    h += '</select></div></div>';
    // No Flag filter: Flag totals is banked, and a filter over a vocabulary the tool does
    // not carry would offer a control that cannot be honoured.

    // B.1 — IE spenders join the SAME ranked list as direct givers, so the reader sees who
    // spent most regardless of channel. The row amount is support + oppose: carve (b), a
    // single spender's own deployment. It is the ordering key AND the displayed figure,
    // mirroring the council (cfIESpenders sorts on total).
    ieSpenders(ek).forEach(function(sp){
      rows.push({ key: 'ie:' + sp.committee_id, ie: true, committee_id: sp.committee_id,
                  name: sp.name, type: 'PAC',
                  industryList: (sp.industries || []).slice(),
                  amount: ieDeployed(sp),
                  support: Number(sp.support.amount || 0), oppose: Number(sp.oppose.amount || 0),
                  count: (sp.targets || []).reduce(function(a, t){
                    return a + ((t.rows || []).length); }, 0),
                  entityCount: 1,
                  memberCount: (sp.targets || []).length });
    });
    rows.sort(function(a, b){ return b.amount - a.amount
      || String(a.name || '').localeCompare(String(b.name || '')); });

    var q = String(state.spendSearch || '').toLowerCase();
    var shown = rows.filter(function(r){
      if(q && String(r.name || '').toLowerCase().indexOf(q) < 0) return false;
      if(state.spendType && state.spendType !== 'All' && r.type !== state.spendType) return false;
      if(state.spendIndustry && state.spendIndustry !== 'All'
         && r.industryList.indexOf(state.spendIndustry) < 0) return false;
      return true;
    });
    var bits = [];
    if(state.spendType && state.spendType !== 'All') bits.push('type: ' + state.spendType);
    if(state.spendIndustry && state.spendIndustry !== 'All')
      bits.push('industry: ' + indMeta(state.spendIndustry).label);
    if(q) bits.push('search: ' + state.spendSearch);
    h += '<div class="ipg-sb-meta">' + esc(shown.length + (shown.length === 1 ? ' result' : ' results'))
       + esc(' matched.')
       + (bits.length ? ' ' + esc(fill(SPC.filteredBy, bits.join(' + ')))
          + ' <button type="button" class="ipg-sb-more" id="ipg-sb-bd-clear">'
          + esc(SPC.clearFilters) + '</button>' : '')
       + '<span class="ipg-sb-meta-sub">' + esc(SPC.browseRollupNote) + '</span></div>';
    if(!shown.length) return h + '<div class="ipg-sb-empty">' + esc(SPC.browseEmpty) + '</div>';

    var n = state.spendShowAll ? shown.length : Math.min(25, shown.length);
    for(var i = 0; i < n; i++){
      var r = shown[i];
      var sub = [];
      if(!r.ie){
        if(r.entityCount > 1) sub.push(r.entityCount + ' entities');
        sub.push(r.memberCount + (r.memberCount === 1 ? ' member' : ' members'));
        sub.push(r.count + (r.count === 1 ? ' contribution' : ' contributions'));
      }
      if(r.ie){
        // Split visible on the row itself AND on click (ratification 2). Both parts are
        // labeled; the fused figure is the row amount, which this surface owns.
        var ieSub = [];
        if(r.support > 0) ieSub.push(money(r.support) + ' ' + SPI.forWord);
        if(r.oppose > 0) ieSub.push(money(r.oppose) + ' ' + SPI.againstWord);
        ieSub.push(r.count + (r.count === 1 ? ' expenditure' : ' expenditures'));
        h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click ipg-sb-ie-row" data-ie="'
           + esc(r.committee_id) + '"><div><div class="n">' + esc(r.name)
           + ' <span class="ipg-sb-pac-tag">' + esc(SPI.pacTag) + '</span></div>'
           + '<div class="s">' + esc(ieSub.join(' · ')) + '</div></div>'
           + '<div class="a">' + esc(money(r.amount)) + '</div></button>';
      } else {
      h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click" data-donor="'
         + esc(r.donor_id) + '"><div><div class="n">' + esc(r.name || r.donor_id)
         + (r.entityCount > 1 ? ' <span class="ipg-sb-role">' + esc(SPC.rollupPill) + '</span>' : '')
         + '</div><div class="s">' + esc(sub.join(' · ')) + '</div></div>'
         + '<div class="a">' + esc(money(r.amount)) + '</div></button>';
      }
    }
    if(shown.length > 25)
      h += '<button type="button" class="ipg-sb-more" id="ipg-sb-bd-more">'
         + (state.spendShowAll ? 'Show top 25 only' : 'Show all ' + shown.length + ' results') + '</button>';
    return h;
  }

  // ---- C.2 Industry totals ----------------------------------------------
  function industryTotalsBody(ek){
    var inds = spendIndustryTotals(ek);
    var isAll = (ek === ALL_ELECTIONS);     // PS-151 (a)
    var h = '<div class="ipg-sb-meta">' + esc(isAll ? SPC.indIntroAll : SPC.indIntro)
          + '<span class="ipg-sb-meta-sub">' + esc(SPC.indSub) + '</span></div>'
          // The SBFIN-2 C direct-only sentence was REPLACED here: this surface now carries
          // independent spending, so it was false. The two-classifier disclosure takes its
          // place and says something the old sentence never did.
          + '<div class="ipg-sb-note">' + esc(SPC.twoClassifier) + '</div>';
    if(!inds.length) return h + '<div class="ipg-sb-empty">' + esc(SPC.indEmpty) + '</div>';
    var grand = spendCountOnceTotal(ek);   // IND-MULTI-1: count once, list under both
    h += '<div class="ipg-sb-fin-sub">' + esc(SPC.indBarHead) + '</div>'
       + '<div class="ipg-sb-meta">' + esc(fill(isAll ? SPC.indBarSubAll : SPC.indBarSub, money(grand))) + '</div>'
       + '<div class="ipg-sb-bar-legend ipg-sb-streamkey">'
       + '<span><i style="background:var(--teal)"></i>' + esc(SPI.segDirect) + '</span>'
       + '<span><i style="background:#3f9d78"></i>' + esc(SPI.segSupport) + '</span>'
       + '<span><i style="background:#c0563a"></i>' + esc(SPI.segOppose) + '</span></div>'
       + dollarBar(inds, 'All')
       + '<div class="ipg-sb-fin-sub">' + esc(SPC.indListHead) + '</div>';
    inds.forEach(function(x){
      var meta = indMeta(x.industry);
      // Carve (a): election-wide, so the fused figure is permitted — and it is labeled
      // `total deployed`, never "independent". Every part is separately labeled below it,
      // and largest-remainder makes the displayed parts sum EXACTLY to the displayed total.
      var streams = [];
      if(x.direct > 0)  streams.push({ lab: SPI.segDirect,  cls: 'bd-d', raw: x.direct });
      if(x.support > 0) streams.push({ lab: SPI.segSupport, cls: 'bd-s', raw: x.support });
      if(x.oppose > 0)  streams.push({ lab: SPI.segOppose,  cls: 'bd-o', raw: x.oppose });
      var disp = apportion(streams, x.amount);
      var parts = streams.map(function(st, i){
        return '<span class="ipg-sb-bd ' + st.cls + '">' + esc(st.lab) + ' '
             + esc(fmtWhole(disp[i])) + '</span>'; });
      var segs = streams.map(function(st, i){
        var w = x.amount > 0 ? (st.raw / x.amount * 100) : 0;
        return '<span class="ipg-sb-bar-seg static" style="flex:' + w + ' 0 0;background:'
             + (st.cls === 'bd-d' ? 'var(--teal)' : st.cls === 'bd-s' ? '#3f9d78' : '#c0563a')
             + '"></span>'; }).join('');
      h += '<button type="button" class="ipg-sb-indrow ipg-sb-donor-click" data-industry-drill="'
         + esc(x.industry) + '">'
         + '<div class="ipg-sb-indrow-top"><span class="n">' + esc(meta.label) + '</span>'
         + '<span class="a">' + esc(money(x.amount)) + ' <span class="lab">'
         + esc(SPI.deployedLabel) + '</span></span></div>'
         + '<div class="ipg-sb-dollarbar mini">' + segs + '</div>'
         + '<div class="ipg-sb-indrow-parts">' + parts.join(' <span class="sep">·</span> ')
         + '</div></button>';
    });
    return h;
  }

  function industryDetailBody(ek){
    var key = state.spendIndustryDetail, meta = indMeta(key);
    var rows = spendDonorRows(ek).filter(function(x){
      return ((x.d.industries && x.d.industries.length) ? x.d.industries : ['unclassified'])
             .indexOf(key) >= 0; });
    // IND-MULTI-1: an industry's money can be independent spending alone, so the drill lists
    // the spenders carrying this industry as well as its donors — a bar is never a dead click.
    var sps = ieSpenders(ek).filter(function(sp){
      return ((sp.industries && sp.industries.length) ? sp.industries : ['unclassified'])
             .indexOf(key) >= 0; });
    var h = '<div class="ipg-sb-fin-sub">' + esc(meta.label)
          + ' <button type="button" class="ipg-sb-more" id="ipg-sb-ind-back">'
          + esc(SPC.indBack) + '</button></div>';
    if(!rows.length && !sps.length) return h + '<div class="ipg-sb-empty">' + esc(SPC.indEmpty) + '</div>';

    if(rows.length){
      var byDonor = {}, dorder = [], byMember = {}, morder = [];
      rows.forEach(function(x){
        if(!byDonor[x.d.donor_id]){
          byDonor[x.d.donor_id] = { name: x.d.name, donor_id: x.d.donor_id, amount: 0, count: 0 };
          dorder.push(x.d.donor_id); }
        byDonor[x.d.donor_id].amount = round2(byDonor[x.d.donor_id].amount + Number(x.d.amount || 0));
        byDonor[x.d.donor_id].count += Number(x.d.count || 0);
        if(!byMember[x.m.seat]){
          byMember[x.m.seat] = { seat: x.m.seat, name: x.m.name, amount: 0 };
          morder.push(x.m.seat); }
        byMember[x.m.seat].amount = round2(byMember[x.m.seat].amount + Number(x.d.amount || 0));
      });
      h += '<div class="ipg-sb-fin-sub">' + esc(SPC.indDonorsHead) + '</div>';
      dorder.map(function(k){ return byDonor[k]; })
        .sort(function(a, b){ return b.amount - a.amount; })
        .forEach(function(d){
          h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click" data-donor="'
             + esc(d.donor_id) + '"><div><div class="n">' + esc(d.name || d.donor_id) + '</div>'
             + '<div class="s">' + esc(d.count + (d.count === 1 ? ' contribution' : ' contributions'))
             + '</div></div><div class="a">' + esc(money(d.amount)) + '</div></button>';
        });
      // PS-151 (c): the direct-only note, directly under the donor list it describes.
      h += '<div class="ipg-sb-note">' + esc(SPC.directOnlyIndustries) + '</div>';
      h += '<div class="ipg-sb-fin-sub">' + esc(SPC.indMembersHead) + '</div>';
      morder.map(function(k){ return byMember[k]; })
        .sort(function(a, b){ return b.amount - a.amount; })
        .forEach(function(m){
          h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click" data-spend-seat="'
             + esc(m.seat) + '"><div><div class="n">Seat ' + esc(m.seat) + ' — ' + esc(m.name)
             + '</div></div><div class="a">' + esc(money(m.amount)) + '</div></button>';
        });
    }
    if(sps.length){
      h += '<div class="ipg-sb-fin-sub">' + esc(SPC.indSpendersHead) + '</div>' + '<div class="ipg-sb-note">' + esc(SPC.indSpendersNote) + SPI.scopeLinkHtml + '.</div>';
      sps.slice().sort(function(a, b){ return ieDeployed(b) - ieDeployed(a); }).forEach(function(sp){
        var ieSub = [];
        if(Number(sp.support.amount || 0) > 0) ieSub.push(money(sp.support.amount) + ' ' + SPI.forWord);
        if(Number(sp.oppose.amount || 0) > 0) ieSub.push(money(sp.oppose.amount) + ' ' + SPI.againstWord);
        h += '<button type="button" class="ipg-sb-donor ipg-sb-donor-click ipg-sb-ie-row" data-ie="'
           + esc(sp.committee_id) + '"><div><div class="n">' + esc(sp.name || sp.committee_id)
           + ' <span class="ipg-sb-pac-tag">' + esc(SPI.pacTag) + '</span></div>'
           + '<div class="s">' + esc(ieSub.join(' · ')) + '</div></div>'
           + '<div class="a">' + esc(money(ieDeployed(sp))) + '</div></button>';
      });
    }
    return h;
  }

  // ---- C.3 Industries by member -----------------------------------------
  function industriesByMemberBody(ek){
    // Exit 1's sentence is the FIRST thing this view says, as the council's does.
    var h = '<div class="ipg-sb-meta">' + esc(SPC.mixIntro)
          + '<span class="ipg-sb-meta-sub">' + esc(SPC.mixSub) + '</span></div>'
          + '<div class="ipg-sb-note">' + esc(SPC.onceNote) + '</div>';
    var any = false, body = '';
    // Roster order, which is the board's own seat order — never a string sort, which
    // would put seat 10A before seat 2A.
    ((F && F.members) || []).forEach(function(m){
      var rows;
      if(ek === ALL_ELECTIONS){
        // Same derivation the member card uses for its own All-elections view: one row per
        // donor, amounts summed. A donor who gave in two elections is one donor.
        var sub = {};
        spendElectionsFor(ek).forEach(function(k){
          if((m.donors_by_election || {})[k]) sub[k] = m.donors_by_election[k]; });
        rows = mergeDonorRows(sub);
      } else {
        rows = (m.donors_by_election || {})[ek] || [];
      }
      if(!rows.length) return;
      var inds = industryTotals(rows);
      var tot = rows.reduce(function(s, d){ return s + Number(d.amount || 0); }, 0);   // IND-MULTI-1: each donor row once
      if(tot <= 0) return;
      any = true;
      var cm = (m.committees || [])[0];
      var badge = (cm && cm.data_quality === 'REAL')
        ? '<span class="ipg-sb-verified-pill">' + esc(SPC.verifiedPill) + '</span>' : '';
      body += '<div class="ipg-sb-mixrow">'
            + '<button type="button" class="ipg-sb-mixhead" data-spend-seat="' + esc(m.seat) + '">'
            + '<span class="n"><strong>Seat ' + esc(m.seat) + '</strong> — ' + esc(m.name) + ' ' + badge + '</span>'
            + '<span class="a">' + esc(money(tot)) + '</span></button>'
            + dollarBarStatic(inds) + '</div>';
    });
    if(!any) return h + '<div class="ipg-sb-empty">' + esc(SPC.mixEmpty) + '</div>';
    return h + body;
  }
  // A STATIC bar: no data-industry, so nothing here is clickable into a filter that would
  // belong to a different member's page. The row itself navigates; the segments do not.
  function dollarBarStatic(inds){
    var grand = inds.reduce(function(s, x){ return s + Number(x.amount || 0); }, 0);
    if(grand <= 0) return '';
    var h = '<div class="ipg-sb-dollarbar">';
    inds.forEach(function(x){
      var meta = indMeta(x.industry);
      var p = (x.amount / grand) * 100;
      if(p < 0.3) return;
      var pstr = p >= 10 ? Math.round(p) + '%' : p.toFixed(1) + '%';
      h += '<span class="ipg-sb-bar-seg static" style="flex:' + p + ' 0 0;background:'
         + esc(meta.color) + '" title="' + esc(meta.label + ' — ' + money(x.amount) + ' (' + pstr + ')') + '">'
         + (p >= 12 ? '<span class="l">' + esc(meta.label) + '</span>' : '') + '</span>';
    });
    return h + '</div>';
  }


  // Complete record — CARD-PER-VOTE for the selected seat, the council's
  // .rec-vote idiom (SBVOTE-2 B.3). Not a matrix; the all-seats grid is its
  // own view, exactly as the council splits them.
  function recordView(){
    if(!voteCount()) return emptyToolCard();
    if(state.seat==null) state.seat = (members()[0]||(D.members||[])[0]).seat;
    var row = seatRow(state.seat);
    var h = seatSelector();
    if(row && !isMember(row)){
      return h + '<div class="ipg-sb-card"><div class="ipg-sb-empty">'
        + esc(S.vacant)+' — this seat has no member, so it has no voting record.</div></div>';
    }
    var meta = metaByVoteId(), tags = allTags();
    h += '<div class="ipg-sb-card">'
       + '<div class="ipg-sb-row"><label for="ipg-sb-rec-q">Search</label>'
       + '<input id="ipg-sb-rec-q" type="search" placeholder="Title or description" value="'+esc(state.recQuery)+'"/></div>';
    if(tags.length){
      h += '<div class="ipg-sb-chips">';
      ['All'].concat(tags).forEach(function(t){
        h += '<button type="button" class="ipg-sb-chip" data-rectag="'+esc(t)+'" aria-pressed="'+(state.recTag===t)+'">'+esc(t)+'</button>';
      });
      h += '</div>';
    } h += '<div class="ipg-sb-note">'+esc(SPF.recordIntro)+'</div>';   // D10 #4
    var q = state.recQuery.trim().toLowerCase();
    var rows = votesSorted().filter(function(v){
      var vm = meta[v.id]||{};
      if(state.recTag!=='All' && voteTags(vm).indexOf(state.recTag)<0) return false;
      if(!q) return true;
      return (String(v.title||'')+' '+String(vm.desc||'')).toLowerCase().indexOf(q)>=0;
    });
    // One row renderer, so the markers and the attribution cannot be applied to
    // the key-votes section and forgotten in the grouped list below it.
    function recRow(v){
      var vm = meta[v.id]||{}, tag = vm.tag||v.tag;
      var p = (v.positions && v.positions[String(state.seat)]);
      var cbName = castByFor(v.id, state.seat);
      return '<div class="ipg-sb-rec-vote"><div>'
         + '<div class="ipg-sb-rec-meta">'+(v.date?esc(v.date):'')
         + (tag?'<span class="ipg-sb-rec-tag">'+esc(tag)+'</span>':'')
         + featuredMark(vm)+'</div>'
         // PS-153: the title is the way into the vote's card.
         + '<button type="button" class="ipg-sb-rec-title" data-vote="'+esc(v.id)+'">'
         + esc(v.title||vm.full||v.id)+'</button>'
         + castByNote(cbName)+'</div>'
         + '<div class="ipg-sb-rec-right">'
         + recPosAt(state.seat, p==null||p===''?NOT_RECORDED:p)+castByMark(cbName)+'</div>'
         + '</div>';
    }

    // PS-123's key-votes surface, in the SHOW-EMPTY form ratified at G4: the
    // heading and an empty state render even when nothing is flagged, so the
    // feature is never invisible. Sits above the full record.
    var featIds = {};
    featuredVotes().forEach(function(vm){ if(vm.vote_id) featIds[vm.vote_id]=1; });
    var featRows = rows.filter(function(v){ return featIds[v.id]; });
    h += '<div class="ipg-sb-keyvotes"><h4>'+esc(SPF.keyVotesHeading)+'</h4>';
    if(!featRows.length){
      h += '<div class="ipg-sb-empty">'+esc(SPF.keyVotesEmpty)+'</div>';
    } else {
      h += '<div class="ipg-sb-rec">';
      featRows.forEach(function(v){ h += recRow(v); });
      h += '</div>';
    }
    h += '</div>';

    if(!rows.length) return h + '<div class="ipg-sb-empty">No votes match these filters.</div></div>';
    // PS-124: grouped by outcome in the ratified order, date-descending WITHIN
    // each group (`rows` is already date-descending and grouping is stable), the
    // header carrying the outcome name verbatim.
    groupByOutcome(rows).forEach(function(g){
      h += '<h4 class="ipg-sb-outcome-head">'+esc(g.outcome)+'</h4>'
         + '<div class="ipg-sb-rec">';
      g.votes.forEach(function(v){ h += recRow(v); });
      h += '</div>';
    });
    // R-BR2: one footer at the foot of the complete record, below both the
    // key-votes surface and the grouped record — the key-votes block renders
    // inside this view, so this foot is its foot too.
    return h + voteSourceFooter() + '</div>';
  }

  // All-seats matrix — the council's compare-by-issue idiom WITH its legend.
  function matrixView(){
    if(!voteCount()) return emptyToolCard();
    // PS-124 leaves matrix ORDERING untouched; PS-125 governs PRESENCE, so the
    // all-blank President seat is omitted here too (ratified 2026-08-16).
    var roster = visibleRoster(), votes = votesSorted();
    var h = '<div class="ipg-sb-card">';
    h += '<div class="ipg-sb-note">'+esc(SPF.matrixIntro)+'</div>'; h += '<div class="ipg-sb-mx-legend"><strong>Key:</strong>';   // D10 #5
    ['Affirmative','Oppositional','Neutral','-'].forEach(function(k){
      var d = display(k);
      h += '<span class="mx-key '+d.mx+'">'+esc(d.label)+'</span>';
    });
    h += '</div>';
    h += '<div class="ipg-sb-matrix-wrap"><table class="ipg-sb-matrix"><thead><tr>'
       + '<th class="seat-col">Seat</th>';
    var mxMeta = metaByVoteId();
    votes.forEach(function(v){
      h += '<th>'+esc(v.title||v.id)+featuredMark(mxMeta[v.id])+'</th>'; });
    h += '</tr></thead><tbody>';
    roster.forEach(function(m){
      h += '<tr'+(isMember(m)?'':' class="vacant-row"')+'>'
         + '<td class="seat-col">'+esc(m.seat)+' — '+esc(memberLabel(m))+'</td>';
      votes.forEach(function(v){
        var p = (v.positions && v.positions[String(m.seat)]);
        var d = displayAt(m.seat, p==null||p===''?NOT_RECORDED:p);
        var cbName = castByFor(v.id, m.seat);
        h += '<td class="'+d.mx+'">'+esc(d.label)+castByMark(cbName)+'</td>';
      });
      h += '</tr>';
    });
    return h + '</tbody></table></div>' + voteSourceFooter() + '</div>';
  }

  // ==========================================================
  // SBV-BOARD-1 — THE BOARD. PS-127 (i) and (v); D-R2c and D-R2d.
  //
  // (i)  Every roster row, always — via fullRoster(), the ruling's sole
  //      exception to the PS-125 filter. This is that function's only caller.
  // (v)  NO per-seat vote or position counts render here, deliberately: seat
  //      10B is the vacancy and its position column holds its PREDECESSOR's
  //      votes, which PS-121's cast-by attribution explains on the surfaces
  //      that show them. A count on a roster row would carry the number with
  //      none of that attribution, so the roster's job is people and
  //      click-through and nothing arithmetic.
  // D-R2c  name, seat code, the appointed designation, term start where
  //      present — the same facts the member page renders today, no more. The
  //      appointed/elected designation is rendered as the member page renders
  //      it: appointed carries the badge, elected carries none, which is
  //      ratified string 2's rule (the exception is what gets labeled).
  // D-R2d  the President's row carries `Board President` in the seat slot.
  // ==========================================================
  function boardView(){
    var roster = fullRoster();
    if(!roster.length)
      return '<div class="ipg-sb-card"><div class="ipg-sb-empty">No roster is available yet.</div></div>';
    var h = '<div class="ipg-sb-card">';
    roster.forEach(function(m){
      var slot = (m.seat === PRESIDENT_SEAT)
        ? SBD.presidentDesignation
        : ('Seat ' + m.seat);
      h += '<div class="ipg-sb-roster-row" data-board-seat="'+esc(m.seat)+'">'
         + '<div class="ipg-sb-roster-seat">'+esc(slot)+'</div>'
         + '<div class="ipg-sb-roster-main">'
         + '<div class="ipg-sb-roster-name">'+esc(memberLabel(m))
         + (isMember(m) && m.seat_type==='appointed'
              ? '<span class="ipg-sb-badge">'+esc(S.appointed)+'</span>' : '')
         + '</div>'
         + (isMember(m) && m.term_start
              ? '<div class="ipg-sb-meta">Term began '+esc(m.term_start)+'</div>' : '')
         + '</div></div>';
    });
    return h + '</div>';
  }

  function methodologyView(){
    var h = '<div class="ipg-sb-card ipg-sb-meth">';
    h += '<h3>How this tool works</h3>';
    // ---- string 4, verbatim (as amended by R-BR3) ----
    h += '<p>'+esc(S.methodology)+'</p>';
    // ---- R-BR1's attribution sentence, verbatim, adjacent to the sources
    // sentence above and before the funding section below, per the ruling ----
    h += '<p>'+linkBoardRule(SBD.attribution)+'</p>';
    h += '<h3>How to read a position</h3><ul>';
    Object.keys(POSITION_DISPLAY).forEach(function(k){
      var d = POSITION_DISPLAY[k];
      h += '<li>'+pill(k)+' &mdash; '
         + (d.recorded ? 'a position recorded in the source record.'
                       : 'no position has been recorded for this member on this vote &mdash; '
                         + 'distinct from '+pill('Neutral')+', which is an entered position.')
         + '</li>';
    });
    h += '</ul>';
    // ---- PS-125's methodology sentence, verbatim ----
    h += '<p>'+esc(SV.notRecorded)+'</p>';
    // ---- R6's president sentence, verbatim ----
    h += '<h3>The Board President</h3>';
    h += '<p>'+esc(SV.president)+'</p>';
    // ---- PS-123's two key-votes strings, verbatim ----
    h += '<h3>'+esc(SPF.keyVotesHeading)+'</h3>';
    h += '<p>'+esc(SV.keyVotes1)+'</p>';
    h += '<p>'+esc(SV.keyVotes2)+'</p>';
    // ==========================================================
    // R4's funding methodology — after the votes items, before seats-and-members,
    // per the package's placement note. F2 re-emits the ratified all-elections
    // disclosure from its own string-table entry rather than a second copy.
    // F4's {DUES} renders from the artifact (R4a); it is the only figure here.
    // ==========================================================
    h += '<h3>'+esc(SFM.heading)+'</h3>';
    h += '<p>'+esc(SFM.f1)+'</p>';
    h += '<p>'+esc(SF.allElectionsDisclosure)+'</p>';
    h += '<p>'+esc(SFM.f3)+'</p>';
    h += '<p>'+esc(SFM.currentOnly)+'</p>';              // PS-151 (d)
    var duesFig = duesFigure();
    h += duesFig
      ? '<p>'+esc(SFM.f4).replace('{DUES}', esc(duesFig))+'</p>'
      : '<p class="ipg-sb-meta">Loading campaign finance data&hellip;</p>';
    // PS-152: other receipts beside dues, then repeated line items. The other-receipts
    // sentence carries a figure and prints only with it (at $0.00 too); F4's loading line
    // above already says the finance data has not arrived.
    var otherFig = otherFigure();
    if(otherFig) h += '<p>'+esc(SFM.otherReceipts).replace('{OTHER}', esc(otherFig))+'</p>';
    h += '<p>'+esc(SFM.repeatedLines)+'</p>';
    h += '<p>'+esc(SFM.smallGifts)+'</p>';   // 74a/76b
    h += '<p>'+esc(SFM.f5)+'</p>';
    h += '<p>'+esc(SFM.f6)+'</p>';
    h += '<h3>Seats and members</h3>';
    h += '<p>Appointed members are labelled; elected members are not, because election is the '
       + 'default this tool exists to track. A seat with no member is shown as '
       + esc(S.vacant)+' and has no member page.</p>';
    h += '<h3>Spotted something wrong?</h3>';
    h += '<p>We rely on readers to help us keep this accurate.<br>'
       + '<button type="button" class="ipg-sb-fb-btn">'+esc(FB.trigger)+'</button></p>';
    // PS-162: the design credit, the register's sentence, the methodology's last paragraph.
    h += '<p class="ipg-sb-meth-credit">'+esc(SV.credit)+'</p>';
    return h + '</div>';
  }

  function render(){
    var h = head() + '<div class="ipg-sb-body">';
    if(state.status==='loading'){
      h += '<div class="ipg-sb-card"><div class="ipg-sb-empty">Loading Board voting data&hellip;</div></div>';
    } else if(state.status==='error'){
      // A stated error, never a blank page — the council embed's idiom.
      h += '<div class="ipg-sb-card"><div class="ipg-sb-err"><strong>Could not load Board voting data.</strong><br/>'
         + esc(state.error||'unknown error')
         + '<br/>The data file may be temporarily unavailable. Please try again shortly.</div></div>';
    } else if(state.view==='member'){    h += memberView();
    } else if(state.view==='record'){    h += recordView();
    } else if(state.view==='matrix'){    h += matrixView();
    } else if(state.view==='spend'){
      // SBFIN-4 A.1 — F-C1's fix. These two modals resolved the election with the PRE-SBFIN-3-C
      // rule (`state.spendElection || most-recent`) while the body resolved through
      // spendScope(sub). At the ratified All-elections landing state.spendElection is null, so
      // the body rendered every election's rows while the modals looked in 2026 alone — and
      // every 2024-only row's lookup returned nothing, so the modal rendered as an empty
      // string. The click fired, the state set, the render ran, and nothing appeared.
      // Measured before the fix: 13 of the 25 rendered rows dead, and they were exactly the
      // 13 with no 2026 money. ONE resolver now, the same one the body uses.
      var _sub = state.spendSub || 'members';
      var _ek = spendScope(_sub);
      var _lab = (_ek === ALL_ELECTIONS) ? SF.allElections
                                         : (spendElectionKeys().labels[_ek] || _ek);
      h += spendView(_ek);
      if(state.finDonor) h += donorProfileHtml(null, { key:_ek, label:_lab });
      if(state.spendIE)  h += ieDetailHtml(_ek, _lab);
    } else if(state.view==='board'){     h += boardView();
    } else {                             h += methodologyView(); }
    h += voteCardHtml();                                   // PS-153
    h += '</div>' + feedbackBarHtml()
       + '<div class="ipg-sb-foot"><strong>Institute for the Public Good</strong> &middot; '
       + 'Vote positions are entered from public Board of Education records.</div>';
    app.innerHTML = h;
    wire();
    mountFab();
  }

  // ==========================================================
  // SBFIN-2 B.5 — the ratified footer, VERBATIM, on every tab.
  //
  // The string is the council's composed feedbackBarHtml text on its
  // methodologyUrl === null branch, ratified verbatim at SBFIN-2's charter. It renders
  // from render(), outside the per-view branch, so no tab can be missed by construction.
  //
  // F8: `methodologyUrl` is a real key on IPG_SB_FEEDBACK, mirroring the council's
  // FEEDBACK_CONFIG, rather than the branch being hardcoded — so the sentence can be
  // switched to a real link later without a code edit.
  //
  // F9, flagged not silently resolved: the ratified sentence says a methodology page is
  // "on the way" while this tool already ships a Methodology tab. The string is ratified
  // and is NOT altered here; the tension is recorded for a later re-ratification.
  // ==========================================================
  function feedbackBarHtml(){
    var m = IPG_SB_FEEDBACK.methodologyUrl;
    var meth = m
      ? 'If you have questions about our data sources and methodology, see our <a href="'
        + esc(m) + '" target="_blank" rel="noopener">methodology page</a>. '
      : 'If you have questions about our data sources and methodology, a full methodology page is on the way. ';
    return '<div class="ipg-sb-feedback-bar">'
      + '<strong>We\u2019re committed to keeping this data as accurate as possible.</strong> '
      + meth
      + 'If you spot an error in the data or a visualization, have something to add, or hit a bug, '
      + '<button class="ipg-sb-fb-inline ipg-sb-fb-btn" type="button">click here to let us know</button>.'
      + '</div>';
  }

  // ==========================================================
  // PS-153 — the vote card. One card over whatever view is showing, for the vote in
  // `state.voteCard`. Its seats are the All seats view's (visibleRoster, so PS-125 and
  // PS-127 (ii) govern it: no President line while no President position is recorded); a
  // position prints through displayAt, the same boundary every vote view uses; a vote cast
  // by an earlier holder carries the page's own note (PS-121). The tally is counted over the
  // lines shown, and a President blank — an em dash, never Not recorded — is not counted.
  // ==========================================================
  function voteLink(id){
    var loc = window.location;
    return String(loc.origin || '') + String(loc.pathname || '') + '?vote=' + encodeURIComponent(id);
  }
  function voteCardHtml(){
    var id = state.voteCard;
    if(id == null || state.status !== 'ready') return '';
    var rc = rollcallById(id), vm = metaByVoteId()[id] || {};
    var h = '<div class="ipg-sb-modal-overlay" id="ipg-sb-vote-overlay">'
      + '<div class="ipg-sb-modal" role="dialog" aria-modal="true" aria-label="'+esc(SVC.heading)+'">'
      + '<button class="ipg-sb-modal-close" id="ipg-sb-vote-close" aria-label="Close">×</button>'
      + '<div class="ipg-sb-modal-head">'
      + '<div class="ipg-sb-modal-kicker">'+esc(SVC.heading)+'</div>';
    if(!rc){
      // split/join, not replace: an id is a reader's text, and `$` in a replacement string
      // is a pattern.
      h += '</div><p class="ipg-sb-vc-missing">'+esc(SVC.notFound.split('{ID}').join(String(id)))+'</p>'
         + '<div class="ipg-sb-vc-actions"><button type="button" class="ipg-sb-vc-link" id="ipg-sb-vote-all">'
         + esc(SVC.seeAll)+'</button></div>'
         + '<div class="ipg-sb-modal-foot">'+esc(SF.profileFoot)+'</div></div></div>';
      return h;
    }
    var title = rc.title || vm.full || rc.id, desc = String(vm.desc || '');
    // Where the description repeats the title, the line under the title is the date alone.
    var under = [];
    if(rc.date) under.push(esc(rc.date));
    if(desc && desc !== title) under.push(esc(desc));
    h += '<div class="ipg-sb-modal-name serif">'+esc(title)+'</div>'
       + '<div class="ipg-sb-modal-meta">'+under.join(' · ')+'</div></div>';
    var tally = { Affirmative:0, Oppositional:0, Neutral:0, none:0 }, lines = '';
    visibleRoster().forEach(function(m){
      var p = (rc.positions && rc.positions[String(m.seat)]);
      var raw = (p==null || p==='') ? NOT_RECORDED : p;
      var d = displayAt(m.seat, raw), cbName = castByFor(rc.id, m.seat);
      if(raw === 'Affirmative' || raw === 'Oppositional' || raw === 'Neutral') tally[raw]++;
      else if(m.seat !== PRESIDENT_SEAT) tally.none++;       // his blanks are never counted
      lines += '<div class="ipg-sb-vc-seat">'
            + esc(SVC.seatLine.split('{SEAT}').join(String(m.seat)).split('{MEMBER}').join(memberLabel(m)))
            + '<span class="ipg-sb-rec-pos '+d.rec+'">'+esc(d.label)+'</span>'+castByMark(cbName)
            + castByNote(cbName)+'</div>';
    });
    h += '<div class="ipg-sb-vc-tally">'
       + esc(SVC.tally.replace('{Y}', tally.Affirmative).replace('{N}', tally.Oppositional)
                      .replace('{P}', tally.Neutral).replace('{R}', tally.none))
       + '</div>' + lines;
    var src = rc.source_url || vm.source_url;
    h += '<div class="ipg-sb-vc-actions">'
       + (src ? '<a href="'+esc(src)+'" target="_blank" rel="noopener">'+esc(SVC.source)+'</a>' : '')
       + '<button type="button" class="ipg-sb-more" id="ipg-sb-vote-copy">'
       + esc(state.voteCopied ? SVC.copied : SVC.copy)+'</button></div>'
       + '<div class="ipg-sb-modal-foot">'+esc(SF.profileFoot)+'</div></div></div>';
    return h;
  }
  // Copies without leaving the page: the Clipboard API where the browser offers it, a
  // selected off-screen field where it does not or where it refuses. Neither path navigates
  // or writes the address. `failed` is called when NEITHER copied, so the button never says
  // a link was copied when none was.
  function copyText(text, failed){
    function legacy(){
      var ta = null, done = false;
      try {
        ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        done = !!document.execCommand('copy');
      } catch(e2) { done = false; }
      try { if(ta && ta.parentNode) ta.parentNode.removeChild(ta); } catch(e3) {}
      // select() took the focus and the field is gone: hand it back to the button.
      if(!done) failed(); else focusId('ipg-sb-vote-copy');
    }
    try {
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){}, legacy); return; }
    } catch(e) {}
    legacy();
  }
  var voteEsc = null;     // the card's one Esc listener, replaced rather than stacked
  // Which title opened the card, by its place among the titles: a key vote's title is in
  // Complete record twice, and focus must go back to the one that was used, not the first.
  var voteFrom = -1;
  // Keyboard focus follows the card: into it when it opens, back to the title that opened
  // it when it closes. Best-effort — a node that is gone is simply not focused.
  function focusId(id){ try { var el = document.getElementById(id); if(el) el.focus(); } catch(e) {} }
  function focusVoteTitle(id){
    try {
      var all = app.querySelectorAll('[data-vote]');
      if(all[voteFrom] && all[voteFrom].getAttribute('data-vote') === id){ all[voteFrom].focus(); return; }
      for(var i=0;i<all.length;i++){ if(all[i].getAttribute('data-vote') === id){ all[i].focus(); return; } }
    } catch(e) {}
  }

  function wire(){
    // PS-153 — the vote card: a title in Complete record opens it; Esc, a click outside
    // it, or × closes it; "See all votes" closes it and opens Complete record.
    app.querySelectorAll('[data-vote]').forEach(function(b){
      b.onclick = function(){ voteFrom = Array.prototype.indexOf.call(app.querySelectorAll('[data-vote]'), b);
                              state.voteCard = b.getAttribute('data-vote');
                              state.voteCopied = false; render(); focusId('ipg-sb-vote-close'); }; });
    // Capture phase, on add and on remove: another pop-up's Esc listener may re-render
    // during the same key press, and this one must already have run.
    if(voteEsc){ document.removeEventListener('keydown', voteEsc, true); voteEsc = null; }
    var vov = document.getElementById('ipg-sb-vote-overlay');
    if(vov){
      var vclose = function(){ var was = state.voteCard;
                               state.voteCard = null; state.voteCopied = false; render();
                               focusVoteTitle(was); };
      voteEsc = function(e){ if(e.key === 'Escape') vclose(); };
      document.addEventListener('keydown', voteEsc, true);
      vov.onclick = function(e){ if(e.target === vov) vclose(); };
      var vcb = document.getElementById('ipg-sb-vote-close');
      if(vcb) vcb.onclick = vclose;
      var vall = document.getElementById('ipg-sb-vote-all');
      if(vall) vall.onclick = function(){ state.voteCard = null; state.voteCopied = false;
                                          state.view = 'record'; render(); };
      var vcp = document.getElementById('ipg-sb-vote-copy');
      if(vcp) vcp.onclick = function(){
        var idc = state.voteCard;
        state.voteCopied = true; render(); focusId('ipg-sb-vote-copy');
        copyText(voteLink(idc), function(){
          // Nothing was copied: take the claim back, if this card is still the one showing.
          if(state.voteCard === idc && state.voteCopied){
            state.voteCopied = false; render(); focusId('ipg-sb-vote-copy'); } });
      };
    }
    app.querySelectorAll('[data-view]').forEach(function(b){
      b.onclick = function(){ state.view = b.getAttribute('data-view'); render(); }; });
    var sel = document.getElementById('ipg-sb-seat-sel');
    if(sel) sel.onchange = function(){ state.seat = sel.value; state.tag='All'; render(); };
    app.querySelectorAll('[data-tag]').forEach(function(b){
      b.onclick = function(){ state.tag = b.getAttribute('data-tag'); render(); }; });
    var rx = document.getElementById('ipg-sb-rec-expand');
    if(rx) rx.onclick = function(){ state.memberRecOpen = !state.memberRecOpen; render(); };
    app.querySelectorAll('[data-rectag]').forEach(function(b){
      b.onclick = function(){ state.recTag = b.getAttribute('data-rectag'); render(); }; });
    var q = document.getElementById('ipg-sb-rec-q');
    if(q) q.oninput = function(){ state.recQuery = q.value; var p=q.selectionStart; render();
      var n=document.getElementById('ipg-sb-rec-q'); if(n){ n.focus(); n.setSelectionRange(p,p);} };
    app.querySelectorAll('.ipg-sb-fb-btn').forEach(function(b){ b.onclick = openFeedback; });
    var fe = document.getElementById('ipg-sb-fin-el');
    // SBFIN-5 B — an election change re-scopes every recipient total, so the expanded rows
    // are cleared with it: a row left open across a scope change would redraw with different
    // children under a different parent figure, which reads as the disclosure changing under
    // the reader rather than the scope changing.
    if(fe) fe.onchange = function(){ state.finElection = fe.value; state.finShowAllDonors=false;
                                     state.finOpenRecip = {}; render(); };
    var fm = document.getElementById('ipg-sb-fin-more');
    if(fm) fm.onclick = function(){ state.finShowAllDonors = !state.finShowAllDonors; render(); };
    var se = document.getElementById('ipg-sb-spend-el');
    if(se) se.onchange = function(){ state.spendElection = se.value;
                                     state.spendShowAll = false;
                                     state.finOpenRecip = {}; render(); };

    // C: sub-tabs. Switching sub-tab clears the sub-tab-local state (filters, drill,
    // paging) so a control left set on one view cannot silently scope another.
    app.querySelectorAll('[data-spendsub]').forEach(function(b){
      b.onclick = function(){
        state.spendSub = b.getAttribute('data-spendsub');
        state.spendSearch=''; state.spendType='All'; state.spendIndustry='All';
        state.spendIndustryDetail=null; state.spendShowAll=false; state.finDonor=null;
        state.spendIE=null;
        // Reset the scope too: each sub-tab lands on its OWN default (All elections for
        // the three, most-recent for Spend by member). Carrying a chosen election across a
        // sub-tab switch would mean a sub-tab never lands where it was ratified to land.
        state.spendElection=null;
        render();
      };
    });
    var bq = document.getElementById('ipg-sb-bd-q');
    if(bq) bq.oninput = function(){ state.spendSearch = bq.value; state.spendShowAll=false;
      var pos = bq.selectionStart; render();
      var nq = document.getElementById('ipg-sb-bd-q');
      if(nq){ nq.focus(); nq.setSelectionRange(pos,pos); } };
    var bt = document.getElementById('ipg-sb-bd-type');
    if(bt) bt.onchange = function(){ state.spendType = bt.value; state.spendShowAll=false; render(); };
    var bi = document.getElementById('ipg-sb-bd-ind');
    if(bi) bi.onchange = function(){ state.spendIndustry = bi.value; state.spendShowAll=false; render(); };
    var bc = document.getElementById('ipg-sb-bd-clear');
    if(bc) bc.onclick = function(){ state.spendSearch=''; state.spendType='All';
      state.spendIndustry='All'; state.spendShowAll=false; render(); };
    var bm = document.getElementById('ipg-sb-bd-more');
    if(bm) bm.onclick = function(){ state.spendShowAll = !state.spendShowAll; render(); };
    app.querySelectorAll('[data-industry-drill]').forEach(function(b){
      b.onclick = function(){ state.spendIndustryDetail = b.getAttribute('data-industry-drill');
                              render(); }; });
    var ib = document.getElementById('ipg-sb-ind-back');
    if(ib) ib.onclick = function(){ state.spendIndustryDetail = null; render(); };

    // B.2 — the IE detail view.
    app.querySelectorAll('[data-ie]').forEach(function(b){
      b.onclick = function(){ state.spendIE = b.getAttribute('data-ie'); render(); }; });
    var iov = document.getElementById('ipg-sb-ie-overlay');
    if(iov){
      var iclose = function(){ state.spendIE = null;
        document.removeEventListener('keydown', iesc); render(); };
      var iesc = function(e){ if(e.key === 'Escape') iclose(); };
      document.addEventListener('keydown', iesc);
      iov.onclick = function(e){ if(e.target === iov) iclose(); };
      var icb = document.getElementById('ipg-sb-ie-close');
      if(icb) icb.onclick = iclose;
    }
    // SBV-BOARD-1 — the roster's click-through. A PARALLEL attribute, not a
    // reuse of `data-spend-seat`: that one's handler additionally clears three
    // finance-state keys, which is right when arriving from Political Spend and
    // meaningless from a roster, and reusing it would tie the roster's
    // behaviour to the finance view's reset policy. The existing attribute is
    // untouched. Tag reset mirrors the seat selector's own handler, which is
    // the incumbent "you are now looking at a different member" transition.
    app.querySelectorAll('[data-board-seat]').forEach(function(r){
      r.onclick = function(){ state.seat = r.getAttribute('data-board-seat');
                              state.tag='All'; state.view='member'; render(); }; });
    app.querySelectorAll('[data-spend-seat]').forEach(function(r){
      r.onclick = function(){ state.seat = r.getAttribute('data-spend-seat');
                              state.view='member'; state.finElection=null;
                              state.finIndustry='All'; state.finDonor=null; render(); }; });

    // B.2 — segment AND legend row carry the same data-industry and the same handler.
    // Toggle-to-clear, and the filter applies IN PLACE: no scroll, no navigation.
    app.querySelectorAll('[data-industry]').forEach(function(b){
      b.onclick = function(e){
        e.preventDefault(); e.stopPropagation();
        var k = b.getAttribute('data-industry');
        state.finIndustry = (state.finIndustry === k) ? 'All' : k;
        state.finShowAllDonors = false;
        render();
      };
    });
    var fc = document.getElementById('ipg-sb-fin-clear');
    if(fc) fc.onclick = function(){ state.finIndustry='All'; render(); };

    // B.3 — the donor profile. Opening a DIFFERENT donor clears the expanded rows, so an
    // open seat never carries over onto a subject it was not opened against (SBFIN-5 B).
    app.querySelectorAll('[data-donor]').forEach(function(b){
      b.onclick = function(){
        var id = b.getAttribute('data-donor');
        if(id !== state.finDonor) state.finOpenRecip = {};
        state.finDonor = id; render(); }; });
    // SBFIN-5 B / D-5a — expand-collapse on the recipient row. Toggle only: it moves no
    // other state, so the row's money and the modal's scope are unchanged by opening it.
    app.querySelectorAll('[data-recip]').forEach(function(b){
      b.onclick = function(){
        var k = b.getAttribute('data-recip');
        if(state.finOpenRecip[k]) delete state.finOpenRecip[k];
        else state.finOpenRecip[k] = 1;
        render(); }; });
    var ov = document.getElementById('ipg-sb-donor-overlay');
    if(ov){
      var close = function(){ state.finDonor = null; state.finOpenRecip = {};
        document.removeEventListener('keydown', escFn); render(); };
      var escFn = function(e){ if(e.key === 'Escape') close(); };
      document.addEventListener('keydown', escFn);
      ov.onclick = function(e){ if(e.target === ov) close(); };
      var cb = document.getElementById('ipg-sb-donor-close');
      if(cb) cb.onclick = close;
    }
  }

  // ---- feedback -------------------------------------------------------
  function fbContext(){
    var bits = [];
    // R3: this map is a SECOND declaration of the tab labels and had already
    // drifted — `spend` was missing, so a report filed from Political Spend
    // recorded the raw view id. The new tab and the pre-existing omission are
    // repaired together, in the commit that adds the tab.
    var name = ({member:'By member',record:'Complete record',matrix:'All seats',
                 spend:'Political Spend',board:'The Board',
                 methodology:'Methodology'})[state.view] || state.view;
    bits.push('View: '+name);
    if(state.seat){
      var r = seatRow(state.seat);
      bits.push('Seat '+state.seat+(r && isMember(r) ? ' — '+r.name : ' — '+S.vacant));
    }
    if(state.tag && state.tag!=='All') bits.push('Tag: '+state.tag);
    if(state.recTag && state.recTag!=='All') bits.push('Record tag: '+state.recTag);
    return bits.join(' · ');
  }

  function mountFab(){
    if(IPG_SB_FEEDBACK.floatingButton===false) return;
    if(document.getElementById('ipg-sb-fb-fab')) return;
    var fab = document.createElement('button');
    fab.id='ipg-sb-fb-fab'; fab.className='ipg-sb-fb-fab'; fab.type='button';
    fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
      +'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
      +'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
      +'<span>'+esc(FB.fab)+'</span>';
    fab.onclick = openFeedback;
    document.body.appendChild(fab);
  }

  function openFeedback(){
    if(document.getElementById('ipg-sb-fb-overlay')) return;
    var o = document.createElement('div');
    o.className='ipg-sb-modal-overlay'; o.id='ipg-sb-fb-overlay';
    o.innerHTML =
      '<div class="ipg-sb-modal" role="dialog" aria-modal="true" aria-label="'+esc(FB.title)+'">'
      + '<button class="ipg-sb-modal-close" id="ipg-sb-fb-close" aria-label="Close">×</button>'
      + '<div class="ipg-sb-modal-head"><div class="ipg-sb-modal-kicker">'+esc(FB.kicker)+'</div>'
      + '<div class="ipg-sb-modal-name">'+esc(FB.title)+'</div>'
      + '<div class="ipg-sb-modal-meta">'+esc(FB.intro)+'</div></div>'
      + '<div id="ipg-sb-fb-body">'
      + '<div class="ipg-sb-fb-context"><strong>'+esc(FB.contextLabel)+'</strong> '+esc(fbContext())
      // ---- ratified delta 3: the context capture is disclosed ----
      + '<br>'+esc(FB.disclosure)+'</div>'
      + '<div class="ipg-sb-fb-field"><label for="ipg-sb-fb-type">'+esc(FB.typeLabel)+'</label>'
      + '<select id="ipg-sb-fb-type">'
      + FB.types.map(function(t){ return '<option>'+esc(t)+'</option>'; }).join('')
      + '</select></div>'
      + '<div class="ipg-sb-fb-field"><label for="ipg-sb-fb-comment">'+esc(FB.commentLabel)
      + ' <span class="ipg-sb-fb-hint">'+esc(FB.required)+'</span></label>'
      // ---- ratified delta 2: the placeholder, re-authored for seats ----
      + '<textarea id="ipg-sb-fb-comment" placeholder="'+esc(FB.placeholder)+'"></textarea></div>'
      + '<div class="ipg-sb-fb-field"><label for="ipg-sb-fb-link">'+esc(FB.linkLabel)
      + ' <span class="ipg-sb-fb-hint">'+esc(FB.optional)+'</span></label>'
      + '<input type="url" id="ipg-sb-fb-link" placeholder="https://…"></div>'
      + '<div class="ipg-sb-fb-field"><label>Screenshots</label><div class="ipg-sb-fb-hint">'
      + esc(FB.shots)+'<a href="mailto:'+esc(IPG_SB_FEEDBACK.email)+'">'+esc(IPG_SB_FEEDBACK.email)+'</a>'
      + esc(FB.shotsTail)+'</div></div>'
      + '<div class="ipg-sb-fb-field"><label for="ipg-sb-fb-name">'+esc(FB.nameLabel)
      + ' <span class="ipg-sb-fb-hint">'+esc(FB.optional)+'</span></label><input type="text" id="ipg-sb-fb-name"></div>'
      + '<div class="ipg-sb-fb-field"><label for="ipg-sb-fb-email">'+esc(FB.emailLabel)
      + ' <span class="ipg-sb-fb-hint">'+esc(FB.emailHint)+'</span></label><input type="email" id="ipg-sb-fb-email"></div>'
      + '<div class="ipg-sb-fb-actions"><button class="ipg-sb-fb-submit" id="ipg-sb-fb-submit">'+esc(FB.submit)+'</button>'
      + '<span class="ipg-sb-fb-status" id="ipg-sb-fb-status"></span></div>'
      + '</div></div>';
    document.body.appendChild(o);
    document.getElementById('ipg-sb-fb-close').onclick = closeFeedback;
    o.onclick = function(e){ if(e.target===o) closeFeedback(); };
    document.getElementById('ipg-sb-fb-submit').onclick = submitFeedback;
  }
  function closeFeedback(){
    var o = document.getElementById('ipg-sb-fb-overlay'); if(o) o.remove();
  }
  function fbMailto(type,comment,link,name,email,ctx){
    return 'mailto:'+encodeURIComponent(IPG_SB_FEEDBACK.email)
      + '?subject='+encodeURIComponent(IPG_SB_FEEDBACK.subjectPrefix+type)
      + '&body='+encodeURIComponent(comment+'\n\n'+(link?('Source: '+link+'\n'):'')
        + (name?('From: '+name+'\n'):'')+(email?('Reply to: '+email+'\n'):'')+'\n'+ctx);
  }
  function fbDone(msg){
    var b = document.getElementById('ipg-sb-fb-body');
    if(b) b.innerHTML = '<div class="ipg-sb-fb-done"><div class="big">✓</div><p>'+esc(msg)+'</p></div>';
  }
  function submitFeedback(){
    var g = function(id){ return document.getElementById(id); };
    var comment = (g('ipg-sb-fb-comment').value||'').trim();
    var status = g('ipg-sb-fb-status');
    if(!comment){ status.className='ipg-sb-fb-status err'; status.textContent=FB.needComment; return; }
    var type=g('ipg-sb-fb-type').value, link=(g('ipg-sb-fb-link').value||'').trim();
    var name=(g('ipg-sb-fb-name').value||'').trim(), email=(g('ipg-sb-fb-email').value||'').trim();
    var ctx=fbContext();
    if(IPG_SB_FEEDBACK.endpoint){
      var btn=g('ipg-sb-fb-submit'); btn.disabled=true;
      status.className='ipg-sb-fb-status'; status.textContent=FB.sending;
      var fd=new FormData();
      if(IPG_SB_FEEDBACK.accessKey) fd.append('access_key',IPG_SB_FEEDBACK.accessKey);
      // The per-tool identifier: both voting tools share one inbox and sort by prefix.
      fd.append('subject', IPG_SB_FEEDBACK.subjectPrefix+type);
      fd.append('from_name', name||'IPG tool visitor');
      if(email) fd.append('email',email);
      fd.append('type',type);
      fd.append('comment',comment);
      if(link) fd.append('link',link);
      fd.append('context',ctx);
      fetch(IPG_SB_FEEDBACK.endpoint,{method:'POST',headers:{'Accept':'application/json'},body:fd})
        .then(function(r){ return r.json().catch(function(){ return {}; })
          .then(function(j){ return r.ok && j.success!==false && j.ok!==false; }); })
        .then(function(ok){
          if(!ok) throw new Error('bad response');
          fbDone(FB.thanks+IPG_SB_FEEDBACK.email+'.');
        })
        .catch(function(){
          btn.disabled=false; status.className='ipg-sb-fb-status err'; status.textContent=FB.failed;
          var a=document.createElement('a');
          a.href=fbMailto(type,comment,link,name,email,ctx); a.textContent=FB.failedLink;
          a.style.color='var(--sage)'; status.appendChild(a);
        });
    } else {
      window.location.href=fbMailto(type,comment,link,name,email,ctx);
      fbDone(FB.mailtoDone+IPG_SB_FEEDBACK.email+' directly.)');
    }
  }

  function loadData(){
    return fetch(IPG_SB_CONFIG.dataUrl, {cache:'no-cache'})
      .then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
      .then(function(j){ D = j; state.status='ready'; })
      .catch(function(e){ state.status='error'; state.error=e && e.message || String(e); });
  }

  // The second of the two enumerated fetches. Isolated by construction: its failure
  // sets finStatus only, so a member page still renders its votes with a stated
  // finance notice rather than the whole tool erroring.
  function loadFinance(){
    return fetch(IPG_SB_CONFIG.financeUrl, {cache:'no-cache'})
      .then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
      .then(function(j){ F = j; state.finStatus='ready'; })
      .catch(function(e){ state.finStatus='error'; state.finError=e && e.message || String(e); });
  }

  // PS-153 — the address is read ONCE, here, as the elections tool reads `?person=`. It is
  // never written: no history call, no assignment to the address, no storage.
  (function(){
    try {
      var v = new URLSearchParams(window.location.search || '').get('vote');
      if(v != null && String(v) !== '') state.voteCard = String(v);
    } catch(e) {}
  })();

  render();
  Promise.all([loadData(), loadFinance()]).then(function(){
    render();
    // A card opened from the address takes keyboard focus, as one opened from a title does.
    if(state.voteCard != null) focusId('ipg-sb-vote-close');
  });
})();

