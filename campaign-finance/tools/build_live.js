#!/usr/bin/env node
/* build_live.js — AUTO-6: pages that update themselves.
 *
 * Each page's Squarespace code block used to hold the whole page, so every code change was a
 * paste. Now the block holds a short snippet, pasted once, that loads the page from GitHub Pages:
 *   live/<page>.js            the page's styles and scripts, in their order in the paste file
 *   live/<page>.snippet.html  the block: the fonts, the PS-163 summary and JSON-LD, and one
 *                             script tag that loads live/<page>.js
 * Both are made from build_seo.js's paste files, which stay the full page in one piece.
 * If GitHub cannot be reached the reader sees the summary, not an empty page.
 *
 *   node campaign-finance/tools/build_live.js           write both files for each page
 *   node campaign-finance/tools/build_live.js --check   read-only: every live file equals a fresh
 *     build, and the snippet plus the live script render what the paste file renders (jsdom)
 * A snippet whose summary is behind the live block is harmless: it names no figure (SEO-16a).
 */
'use strict';
var fs = require('fs'), path = require('path');
var CF = path.join(__dirname, '..'), LIVE = path.join(CF, 'live');
var BASE = 'https://publicgoodpolicy.github.io/chi-council-votes/campaign-finance/';
var PAGES = [
  ['chi-civic-tools', 'homepage/homepage-embed.seo.html', 'ipg-home-root'],
  ['city-council', 'elections/embed/elections-embed.city-council.seo.html', 'ipg-elect-root'],
  ['school-board-elections', 'elections/embed/elections-embed.seo.html', 'ipg-elect-root'],
  ['alder-voting-history', 'elections/reference/council-embed.seo.html', 'ipg-council-app'],
  ['school-board-voting-history', 'school-board/school-board-embed.seo.html', 'ipg-sb-app']
];

// A paste file is a list of blocks that each open at the start of a line. A <style> or <script>
// quoted inside a script's own text never counts: the scan resumes after each block's end tag.
function blocks(src) {
  var out = [], re = /^<(style|script)( type="application\/ld\+json")?>/gm, m;
  while ((m = re.exec(src))) {
    var end = src.indexOf('</' + m[1] + '>', re.lastIndex);
    if (end < 0) throw new Error('unclosed <' + m[1] + '>');
    if (!m[2]) out.push({ kind: m[1], text: src.slice(re.lastIndex, end), at: m.index, end: end + m[1].length + 3 });
    re.lastIndex = end;
  }
  return out;
}
function build(p) {
  var src = fs.readFileSync(path.join(CF, p[1]), 'utf8'), bs = blocks(src);
  var root = src.split('\n').filter(function (l) { return l.indexOf('<script type="application/ld+json">') === 0; });
  if (root.length !== 1 || root[0].indexOf('<div id="' + p[2] + '"') < 0) throw new Error(p[0] + ': the root line was not found');
  // What is left once the blocks, the root line and the comments are out must be bare page markup.
  var rest = src; bs.slice().reverse().forEach(function (b) { rest = rest.slice(0, b.at) + rest.slice(b.end); });
  rest = rest.replace(root[0], '').replace(/<!--[\s\S]*?-->/g, '');
  var fonts = rest.match(/<link [^>]*>/g) || [];
  if (rest.replace(/<!doctype html>|<\/?html[^>]*>|<\/?head>|<\/?body[^>]*>|<meta [^>]*>|<link [^>]*>/gi, '').trim()) throw new Error(p[0] + ': markup this tool does not know');
  var js = '/* ' + p[0] + ': built by campaign-finance/tools/build_live.js from ' + p[1] + '. Do not edit. */\n';
  bs.forEach(function (b) {
    js += b.kind === 'script' ? ';' + b.text + '\n'
      : '(function(){var s=document.createElement("style");s.textContent=' + JSON.stringify(b.text) + ';var a=document.getElementById("' + p[2] + '");a.parentNode.insertBefore(s,a);})();\n';
  });
  var snip = '<!-- Institute for the Public Good: /' + p[0] + '. Paste this once, as the whole code block. The page loads its code and data from GitHub and updates itself. -->\n' +
    fonts.map(function (f) { return f + '\n'; }).join('') + root[0] + '\n<script src="' + BASE + 'live/' + p[0] + '.js"></script>\n';
  return { js: js, snippet: snip, src: src };
}

function render(html, js, root) {
  var JSDOM = require('jsdom').JSDOM;
  return new Promise(function (resolve) {
    var calls = 0, errs = [];
    var dom = new JSDOM('<!doctype html><html><body>' + (js === null ? html : html.replace(/<script src="[^"]+"><\/script>/, function () { return '<script>' + js.replace(/<\/script/g, '<\\/script').replace(/<!--/g, '<\\!--') + '</script>'; })) + '</body></html>', {
      url: 'https://www.publicgoodpolicy.org/', runScripts: 'dangerously', pretendToBeVisual: true,
      beforeParse: function (w) {
        w.fetch = function (u) {
          calls++;
          var f = path.join(CF, String(u).split('?')[0].replace(BASE, ''));
          return new Promise(function (ok, no) { fs.readFile(f, 'utf8', function (e, t) { e ? no(e) : ok({ ok: true, status: 200, headers: { get: function () { return null; } }, text: function () { return Promise.resolve(t); }, json: function () { return Promise.resolve(w.JSON.parse(t)); } }); }); });
        };
        w.scrollTo = function () {}; w.matchMedia = function () { return { matches: false, addListener: function () {}, addEventListener: function () {} }; };
        ['log', 'warn', 'error'].forEach(function (k) { w.console[k] = function () {}; });
        w.addEventListener('error', function (e) { errs.push(String(e.message)); });
      } });
    var last = '', same = 0, n = 0;
    (function poll() {   // settled: the same markup for two seconds after the data was asked for
      var d = dom.window.document, h = d.getElementById(root).innerHTML;
      same = h === last ? same + 1 : 0; last = h;
      if ((calls && same >= 20 && !/Loading/.test(h.slice(0, 3000))) || ++n > 600) {
        var css = [].slice.call(d.querySelectorAll('style')).map(function (s) { return s.textContent; }).join('\n');
        dom.window.close(); return resolve({ html: h, css: css, calls: calls, errs: errs });
      }
      setTimeout(poll, 100);
    })();
  });
}

(async function () {
  var check = process.argv.indexOf('--check') >= 0, fails = 0;
  function t(ok, msg) { if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); }
  if (!check) fs.mkdirSync(LIVE, { recursive: true });
  for (var i = 0; i < PAGES.length; i++) {
    var p = PAGES[i], b = build(p), fj = path.join(LIVE, p[0] + '.js'), fs_ = path.join(LIVE, p[0] + '.snippet.html');
    if (!check) { fs.writeFileSync(fj, b.js); fs.writeFileSync(fs_, b.snippet); console.log('wrote live/' + p[0] + '.js (' + b.js.length + ') and its snippet (' + b.snippet.length + ')'); continue; }
    var js = fs.existsSync(fj) ? fs.readFileSync(fj, 'utf8') : '', sn = fs.existsSync(fs_) ? fs.readFileSync(fs_, 'utf8') : '';
    t(js === b.js && sn === b.snippet, p[0] + ': both live files equal a fresh build');
    var want = await render(b.src, null, p[2]), got = sn ? await render(sn, js, p[2]) : { html: '', errs: [] };
    t(want.html.length > 4000 && !want.errs.length && !got.errs.length && got.html === want.html && got.calls === want.calls,
      p[0] + ': the snippet renders what the full page renders (' + want.html.length + ' characters, ' + want.calls + ' data files)' + (got.errs.concat(want.errs)[0] || ''));
    t(got.css === want.css, p[0] + ': with the same styles, in the same order');
  }
  if (check) { console.log((fails ? 'FAILED ' + fails : 'ALL PASS') + ' (check_live)'); process.exit(fails ? 1 : 0); }
})().catch(function (e) { console.error(String(e && e.stack || e)); process.exit(2); });
