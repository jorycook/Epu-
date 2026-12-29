// Platform checks for the built Epu'ã app (docs/), the way an iPhone meets it, and an Android phone: fitting the
// 390x844 design to each phone (and the note for a phone held sideways), the install page in each browser (Safari,
// Chrome and Firefox on Android, Samsung Internet with progress to take to Chrome, a page inside another app) and the
// Home Screen app skipping it, the page's own first paint, the offline copy (every file stored under its own hash,
// each downloaded once; of the sound, once there is a plan, the file of the unit in use, of the unit after it and of
// the speaking game, each downloaded once and nothing more; a cold start and every screen offline, the two whose
// sound is fetched only when they open going without it), picking up a new build (only the files that changed
// are downloaded), the manifest and the icons (the maskable pair an Android launcher cuts to its shape),
// the typefaces (served by the app itself, every Guarani letter in the app's own faces, never a fallback), each
// screen's frame (390x844, nothing out of it, taps of 44x44 or more), its headings (a screen opens on an <h1>), no
// request leaving the app's address, the licences, and the page's languages (lang="es", lang="gn" on the Guarani).
// The screens are looked at fresh, with a learner part way through unit 1, and with a second learner in the last
// written week (found from the course itself), whose longer words, titles and explanations unit 1 does not have.
// The states of «saying it yourself, and the good moments» (the drill's round and answer sheets, every written day
// sealed with its mission, the week path's mission row, Progreso's «Acerca de», the unit whole, the first thread) are
// looked at the same way and then measured on the small phone (375x667) too, where the design's top zone gives way.
// With them, what an independent test found there: the day's page with the round left for later, measured on every
// written day (a review row or none, both phones), the week test's result with the unit whole and weak areas, the
// exam result's «Avisar» on its last row, and the goal screen after the progress was erased.
// The states of «exams and the clock» are looked at with them, on both phones: the exam-style runner's band when the
// learner is back from having put the page aside, the level exam's briefing with its line on the clocks, the pause
// sheet over a part of the level exam that was put aside, the exam tab with what each part takes once the exam's
// audio is in, the tab's card of a sitting with nothing handed in yet, a part opened again with the line about
// the time that was left, and a week test and a mini exam left under way: the week test's first page and the tab's
// card with the line that says where the test stands, and the runner opened again. A running part of the level exam
// has no heading of its own, so its two states are reported with the states reached inside a screen; what can still
// be wrong with their headings is an error there (a heading that is not an <h1> first, a sheet with no heading).
// The states of a week test's question that is heard are looked at with them, on both phones: the first such question
// of the first written week test as it opens (the player between the question and its replies) and with its line
// opened to read, each with no clip recorded and with its clip in (this check makes both worlds on any build: it
// serves the unit's sound file without the questions' clips, and with a clip of the file under the question's id);
// the question heard twice and met again with the voice turned off, whose round button still leads to reading; its
// clip on its way (this check holds the unit's sound file back: the band and the timer say that the clock waits),
// and the leave sheet over it, which says that the clock waits; and the result page's rows that print what was said.
// The test's first page says what is heard in one line over its button: alone, over the line about a test left
// under way, and with the voice turned off. And the test's result with questions that were read: the bar of their
// area says «sin audio» after its score, or «2 sin audio» over «Punto débil», on one line.
// Two kinds of small target are reported as warnings, not failures: words in running text that are as tall as their
// line (44) and reached by a tap in the gap beside them (checked), and the keys of a keyboard's ten-key rows. The
// course's own Spanish strings that quote Guarani (the content format has no markup for it yet) are reported apart
// from the screens' own text, which must tag its Guarani.
//
// usage: node check/platform-test.js [site folder]       (default: docs/, which is only read, never changed)
//   It serves the folder itself, as GitHub Pages serves https://jorycook.github.io/Epu-/ (under /Epu-/, with
//   GitHub's headers: max-age=600, ETag, 304s), three ways:
//     L  http://localhost:<port>/Epu-/   the app's test hooks work here (?gntest&screen=…, ?sw)
//     P  https://127.0.0.2:<port>/Epu-/  the production path: not "local" for gn-app.js, so no test hooks, and the
//                                         offline worker registers by itself, as on GitHub Pages (self-signed
//                                         certificate, made with openssl at start)
//     U  https://127.0.0.2:<port>/Epu-/  a copy of the folder in a temporary directory, for the update checks
//   Chromium stands in for Safari (WebKit cannot run here).
// env: PLATFORM_OUT  where screenshots go (default check/out/platform), taken at deviceScaleFactor 1
//      ONLY          a comma list of sections: static,fit,install,standalone,offline,update,manifest,fonts,screens
//      CRAWL         controls tapped per screen for the deeper screen inspection (default 8, 0 for none)
//      WALK          taps of a random walk (fixed seed) into each screen, inspecting each state (default 10, 0 for none)
//      FAR_DAY       which day of the last written week the second learner has open, 1 to 6 (default 2). A new unit is
//                    looked at with each of its days open in turn: for d in 1 2 3 4 5 6; do ONLY=screens FAR_DAY=$d … ; done
// Exit code 1 when a check fails; WARN lines do not fail the run.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const https = require('https');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const REPO = path.resolve(__dirname, '..');
const SITE = path.resolve(process.argv[2] || path.join(REPO, 'docs'));
const OUT = path.resolve(process.env.PLATFORM_OUT || path.join(__dirname, 'out', 'platform'));
const ONLY = (process.env.ONLY || '').split(',').map((s) => s.trim()).filter(Boolean);
const CRAWL = process.env.CRAWL === undefined ? 8 : +process.env.CRAWL;
const WALK = process.env.WALK === undefined ? 10 : +process.env.WALK;
const FAR_DAY = Math.min(6, Math.max(1, Math.round(+process.env.FAR_DAY) || 2));
const PREFIX = '/Epu-/';
/* saved progress is kept per folder the app is served from */
const KEY = 'epua.v1:' + PREFIX;
const SCREENS = ['Goal', 'Placement', 'Main', 'Today', 'Levels', 'Progress', 'Teach', 'Compare', 'Drill', 'Exam', 'Words', 'Reading', 'Listening', 'WeekTest', 'Notebook', 'Review', 'ExamTab', 'LevelExam', 'Leer', 'Escribir', 'Hablar'];
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const IPAD = 'Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const MAC_IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15';
/* an Android phone in Chrome (a Galaxy A15), and in Firefox, which never offers to install through the page */
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; SM-A155M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
const ANDROID_FIREFOX = 'Mozilla/5.0 (Android 14; Mobile; rv:131.0) Gecko/131.0 Firefox/131.0';
/* and in Samsung Internet, the browser most Android phones in Paraguay open a link with */
const ANDROID_SAMSUNG = 'Mozilla/5.0 (Linux; Android 14; SAMSUNG SM-A155M) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/26.0 Chrome/122.0.0.0 Mobile Safari/537.36';
/* a page opened inside another app: a link tapped in Instagram, on Android (a WebView says "wv") and on an iPhone (such
   a page does not name Safari) */
const ANDROID_INAPP = 'Mozilla/5.0 (Linux; Android 14; SM-A155M Build/UP1A.231005.007; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0.6723.58 Mobile Safari/537.36 Instagram 331.0.0.37.90 Android (34/14; 450dpi; 1080x2340; samsung; SM-A155M; a15; mt6789; es_US; 598808576)';
const IPHONE_INAPP = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 331.0.2.26.86 (iPhone15,2; iOS 18_5; es_LA; es; scale=3.00; 1179x2556; 599297333)';
/* Android phones: from the Home Screen (the screen less the status bar; less the three-button bar too on the second),
   and in Chrome with its bars */
const DROIDS = [['Galaxy A15 from the Home Screen', 360, 776], ['Galaxy A15, three-button bar', 360, 728], ['Pixel 8 from the Home Screen', 412, 867]];
const DROID_TABS = [['Galaxy A15 in Chrome', 360, 648], ['Pixel 8 in Chrome', 412, 784], ['a small Android phone in Chrome', 360, 560]];
/* the phones, full screen in CSS pixels */
const PHONES = [['iPhone SE', 375, 667], ['iPhone 13 mini', 375, 812], ['iPhone 14', 390, 844], ['iPhone 15/16', 393, 852], ['iPhone 16 Pro', 402, 874], ['iPhone 11', 414, 896], ['iPhone 14 Plus', 428, 926], ['iPhone 15 Pro Max', 430, 932], ['iPhone 16 Pro Max', 440, 956]];
/* from the Home Screen, with apple-mobile-web-app-status-bar-style "default", the system keeps the status bar's strip */
const STRIPS = [['iPhone SE', 375, 667, 20], ['iPhone 13 mini', 375, 812, 50], ['iPhone 14', 390, 844, 47], ['iPhone 15/16', 393, 852, 59], ['iPhone 16 Pro', 402, 874, 62], ['iPhone 11', 414, 896, 48], ['iPhone 14 Plus', 428, 926, 47], ['iPhone 15 Pro Max', 430, 932, 59], ['iPhone 16 Pro Max', 440, 956, 62]];
/* Safari with its bars (about): the install page is what shows there */
const SAFARI = [['iPhone SE in Safari', 375, 553], ['iPhone 14 in Safari', 390, 664], ['iPhone 16 Pro in Safari', 402, 692], ['iPhone 16 Pro Max in Safari', 440, 774]];
/* the Guarani letters the app must draw in its own faces, and the puso; then letters typed answers can hold */
const GLYPHS = ['ã', 'ẽ', 'ĩ', 'õ', 'ũ', 'ỹ', 'g̃', 'G̃', 'Ã', 'Ẽ', 'Ĩ', 'Õ', 'Ũ', 'Ỹ', 'ñ', 'Ñ', "'"];
const EXTRA = ['á', 'é', 'í', 'ó', 'ú', 'ý', 'Á', 'É', 'Í', 'Ó', 'Ú', 'Ý', 'ch', 'rr', 'mb', 'nd', 'ng', 'nt', '’', 'ʼ'];
const FACES = [['Nunito', 500, 'Nunito-Medium', 'nunito-500.woff2'], ['Nunito', 700, 'Nunito-Bold', 'nunito-700.woff2'], ['Nunito', 800, 'Nunito-ExtraBold', 'nunito-800.woff2'], ['EpuaText', 400, 'EpuaText-Regular', 'epuatext-400.woff2'], ['EpuaText', 700, 'EpuaText-Bold', 'epuatext-700.woff2']];

/* a learner part way through A1 unit 1, dated from today (as the builder's check has it) */
const day = (n) => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const FULL = { g: 3, k: 1, r: 1 };
const SAMPLE = { level: 'A1', plan: { start: day(-3), target: day(60), pace: 'fit', minutes: 30 }, done: { a1u01d1: FULL, a1u01d2: FULL, a1u01d3: FULL, a1u01d4: { g: 1 } }, m: [{ src: 'a1u01d2.d1', wrong: 'ore', at: Date.now() - 864e5, step: 0, due: day(0) }], cur: 'a1u01d4', placement: { comp: 'A2', prod: 'A1', start: 'A1', measured: true } };
const address = (o) => Object.keys(o).map((k) => '&' + k + '=' + encodeURIComponent(typeof o[k] === 'string' ? o[k] : JSON.stringify(o[k]))).join('');
/* the same learner as progress saved on the phone (what a normal start reads back), in the form this build writes */
const FORM = 2;
const SAVED = { v: FORM, started: true, level: 'A1', plan: SAMPLE.plan, plans: {}, cur: SAMPLE.cur, done: SAMPLE.done, tests: {}, exams: {}, mistakes: SAMPLE.m, tp: 0, set: 'day', placement: SAMPLE.placement, typed: [], profile: null, exposure: null };

/* ---------- results ---------- */
let fails = 0;
let warns = 0;
let SECTION = '';
const FAILS = [];
const ok = (cond, what, evidence) => {
  if (cond) return true;
  fails += 1;
  FAILS.push(SECTION + ': ' + what);
  console.log('  FAIL ' + what + (evidence !== undefined ? ' | ' + (typeof evidence === 'string' ? evidence : JSON.stringify(evidence)) : ''));
  return false;
};
const warn = (what, evidence) => { warns += 1; console.log('  WARN ' + what + (evidence !== undefined ? ' | ' + (typeof evidence === 'string' ? evidence : JSON.stringify(evidence)) : '')); };
const pass = (what) => console.log('  ok   ' + what);
const note = (what) => console.log('  ..   ' + what);
const section = (name) => { SECTION = name; console.log('\n== ' + name); };
const want = (name) => !ONLY.length || ONLY.includes(name);
const r1 = (n) => Math.round(n * 10) / 10;

/* ---------- a static server, as GitHub Pages serves the folder ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
function serve(dir, opts = {}) {
  return new Promise((resolve, reject) => {
    const hits = [];
    /* srv.down = true: the network is gone; every connection is dropped (Playwright's offline mode covers the pages,
       not the browser's own check of sw.js) */
    const srv = { down: false, refused: [] };
    const handler = (req, res) => {
      const url = new URL(req.url, 'http://x');
      const p = decodeURIComponent(url.pathname);
      if (srv.down) { srv.refused.push(p + url.search); req.socket.destroy(); return; }
      hits.push({ path: p, search: url.search, at: Date.now() });
      const send = () => {
        if (p === PREFIX.slice(0, -1)) { res.writeHead(301, { Location: PREFIX + url.search }); res.end(); return; }
        let rel = p.startsWith(PREFIX) ? p.slice(PREFIX.length) : null;
        if (rel !== null && (rel === '' || rel.endsWith('/'))) rel += 'index.html';
        const f = rel === null ? null : path.join(dir, rel);
        if (!f || !f.startsWith(dir + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); res.end('<!doctype html><title>404</title><h1>404</h1>'); return; }
        const body = fs.readFileSync(f);
        const etag = 'W/"' + crypto.createHash('sha1').update(body).digest('hex').slice(0, 20) + '"';
        const headers = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'max-age=600', ETag: etag, 'Last-Modified': fs.statSync(f).mtime.toUTCString(), 'Access-Control-Allow-Origin': '*' };
        if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); res.end(); return; }
        res.writeHead(200, { ...headers, 'Content-Length': body.length });
        res.end(req.method === 'HEAD' ? undefined : body);
      };
      const wait = opts.slow ? opts.slow(p, url.search) : 0;
      if (wait) setTimeout(send, wait); else send();
    };
    const server = opts.tls ? https.createServer(opts.tls, handler) : http.createServer(handler);
    server.on('error', reject);
    const host = opts.tls ? '127.0.0.2' : '127.0.0.1';
    server.listen(0, host, () => {
      const port = server.address().port;
      const origin = (opts.tls ? 'https://127.0.0.2:' : 'http://localhost:') + port;
      resolve(Object.assign(srv, { server, port, origin, base: origin + PREFIX, hits, dir }));
    });
  });
}
function makeCert(dir) {
  try {
    execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', path.join(dir, 'key.pem'), '-out', path.join(dir, 'cert.pem'), '-days', '2', '-subj', '/CN=127.0.0.2', '-addext', 'subjectAltName=IP:127.0.0.2'], { stdio: 'ignore' });
    return { key: fs.readFileSync(path.join(dir, 'key.pem')), cert: fs.readFileSync(path.join(dir, 'cert.pem')) };
  } catch (e) { return null; }
}

/* ---------- what every page asks for, and what goes wrong on it ---------- */
const REQUESTS = [];
const BAD = [];
let ORIGINS = [];
/* the answer fields' own styles, read from screens.js (static section), for the typed-letters check (fonts section) */
let INPUT_STYLES = null;
let expect404 = false;
function track(ctx, label) {
  ctx.on('request', (r) => REQUESTS.push({ url: r.url(), label, type: r.resourceType() }));
  ctx.on('response', (r) => { if (r.status() >= 400 && !expect404) BAD.push(label + ': ' + r.status() + ' ' + r.url()); });
  ctx.on('requestfailed', (r) => { if (!ctx.__offline) BAD.push(label + ': failed ' + r.url() + ' ' + ((r.failure() && r.failure().errorText) || '')); });
  return ctx;
}
/* each line says where the page was when the browser spoke (the address after the folder), so that a warning of one
   screen out of a section's hundred can be found.
   Chromium's line «… was preloaded using link preload but not used within a few seconds from the window's load
   event» is a clock, not a fault: a page that takes that long to draw its first word, as on a machine busy with
   something else, gets it for each of the four faces. Those lines are kept apart from a section's console problems
   and reported once at the end, as a warning with the pages they came from. That each preloaded face is asked for
   at the address fonts.css uses and draws the first paint is checked by the static and the fonts sections, and the
   screens section fails when a face that was late on one of its pages drew no glyph in the whole section */
const LATE = [];
const LATE_LINE = /was preloaded using link preload but not used within a few seconds/;
const watch = (page, logs) => {
  const at = () => { try { const u = new URL(page.url()); return ' at ' + ((u.pathname.split('/').pop() || '') + u.search + u.hash || '/'); } catch (e) { return ''; } };
  page.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    const text = m.text();
    if (LATE_LINE.test(text)) { LATE.push({ face: (text.match(/fonts\/([\w-]+)\.woff2/) || [])[1] || '', at: at().slice(4), section: SECTION }); return; }
    logs.push(m.type() + at() + ': ' + text.slice(0, 240));
  });
  page.on('pageerror', (e) => logs.push('pageerror' + at() + ': ' + String(e).slice(0, 240)));
  page.on('dialog', (d) => d.dismiss().catch(() => {}));
};
async function phone(browser, w, h, o = {}) {
  const { label, standalone, displayMode, ua, touchPoints, ...rest } = o;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: ua || IPHONE, ignoreHTTPSErrors: true, ...rest });
  track(ctx, label || `${w}x${h}`);
  /* opened from the Home Screen: Safari's navigator.standalone */
  if (standalone) await ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true, configurable: true }); });
  /* the other sign of a Home Screen app, (display-mode: standalone): Chromium's media emulation ignores display-mode,
     so the page's matchMedia answers it */
  if (displayMode) {
    await ctx.addInitScript(() => {
      const real = window.matchMedia.bind(window);
      window.matchMedia = (q) => (/display-mode\s*:\s*standalone/.test(q) ? { matches: true, media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false; } } : real(q));
    });
  }
  if (touchPoints) await ctx.addInitScript((n) => { Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => n, configurable: true }); }, touchPoints);
  return ctx;
}
async function ready(page, wait = 300) {
  await page.waitForSelector('#gn-stage > .sc-host', { timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(wait);
}
const screenName = (page) => page.evaluate(() => { const h = document.querySelector('#gn-stage > .sc-host'); const inner = h && h.querySelector('.sc-host'); return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null; });
const logicErrors = (page) => page.evaluate(() => [...document.querySelectorAll('.sc-logic-error,.sc-placeholder-error')].map((e) => e.textContent.slice(0, 200)));
const stageText = async (page) => ((await page.locator('#gn-stage').textContent()) || '').replace(/\s+/g, ' ').trim();
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
/* a contact sheet of screenshots, to look at many at once */
async function sheet(browser, name, items, cols = 7, thumb = 195) {
  const page = await browser.newPage({ viewport: { width: cols * (thumb + 10) + 10, height: 600 }, deviceScaleFactor: 1 });
  const cells = items.map(([label, file]) => `<figure><img src="data:image/png;base64,${fs.readFileSync(file).toString('base64')}"><figcaption>${label}</figcaption></figure>`).join('');
  await page.setContent(`<style>body{margin:0;padding:10px;display:flex;flex-wrap:wrap;gap:10px;background:#888;font:12px sans-serif}figure{margin:0;width:${thumb}px}img{width:${thumb}px;display:block;background:#fff}figcaption{color:#fff;padding:2px 0}</style>${cells}`);
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true });
  await page.close();
}

/* ---------- in-page measurements (run with page.evaluate) ---------- */
/* where the design sits: the stage's box, its transform, and whether the page itself could scroll */
const PLACE = () => {
  const stage = document.querySelector('#gn-stage');
  const view = document.querySelector('#gn-view');
  const b = stage.getBoundingClientRect();
  const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)\s*scale\(([-\d.]+),\s*([-\d.]+)\)/.exec(stage.style.transform || '');
  const sc = document.scrollingElement;
  const before = [b.left, b.top];
  window.scrollTo(0, 600);
  view.scrollTop = 600;
  view.scrollLeft = 600;
  stage.scrollTop = 600;
  const a = stage.getBoundingClientRect();
  const scrolled = { doc: [window.scrollX, window.scrollY], view: [view.scrollLeft, view.scrollTop], stage: stage.scrollTop, moved: Math.abs(a.left - before[0]) > 0.5 || Math.abs(a.top - before[1]) > 0.5 };
  window.scrollTo(0, 0);
  view.scrollTop = 0;
  view.scrollLeft = 0;
  stage.scrollTop = 0;
  const cls = document.documentElement.classList;
  return { x: b.left, y: b.top, w: b.width, h: b.height, right: b.right, bottom: b.bottom, t: m ? { tx: +m[1], ty: +m[2], sx: +m[3], sy: +m[4] } : null, vw: innerWidth, vh: innerHeight, docW: sc.scrollWidth, docH: sc.scrollHeight, scrolled, boxed: cls.contains('gn-boxed'), sideways: cls.contains('gn-sideways'), fluid: cls.contains('gn-fluid') };
};
/* what a learner can see of the screen that the phone's screen cuts off: text, controls, icons and pictures whose
   visible part (inside every box of the screen that clips) runs past the window. Two things a learner cannot see are
   left out, as the screens' own inspection (INSPECT) leaves the first out: text kept for screen readers only (a box
   of a pixel that hides what overflows it, at the screen's corner: a verdict's live line), and a control that draws
   nothing at all (no text, no picture, no ground, no edge: the scrim of a sheet, which starts at the design's top,
   in the empty zone a small phone leaves out) */
const CUT = ([vw, vh]) => {
  const host = document.querySelector('#gn-stage > .sc-host');
  const rootEl = host && host.firstElementChild;
  if (!rootEl) return ['no root'];
  const out = [];
  const shown = (el) => { for (let p = el; p && p !== rootEl.parentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; } return true; };
  const srOnly = (el) => { for (let p = el; p && p !== rootEl; p = p.parentElement) { const cs = getComputedStyle(p); const r = p.getBoundingClientRect(); if ((cs.clip && cs.clip !== 'auto' && cs.position === 'absolute') || (r.width <= 1.5 && r.height <= 1.5 && cs.overflow !== 'visible')) return true; } return false; };
  const clear = (c) => !c || c === 'transparent' || /^rgba\(\d+, \d+, \d+, 0\)$/.test(c);
  const draws = (el) => { const cs = getComputedStyle(el); return !!el.textContent.trim() || !!el.querySelector('svg, img') || !clear(cs.backgroundColor) || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' || ['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(cs['border' + k + 'Width']) > 0 && cs['border' + k + 'Style'] !== 'none' && !clear(cs['border' + k + 'Color'])); };
  const seen = (from, r) => {
    let l = r.left; let t = r.top; let rr = r.right; let bb = r.bottom;
    for (let p = from; p && p !== rootEl.parentElement; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      const q = p.getBoundingClientRect();
      if (cs.overflowX !== 'visible') { l = Math.max(l, q.left); rr = Math.min(rr, q.right); }
      if (cs.overflowY !== 'visible') { t = Math.max(t, q.top); bb = Math.min(bb, q.bottom); }
    }
    return { l, t, r: rr, b: bb, empty: rr - l < 0.5 || bb - t < 0.5 };
  };
  const check = (what, from, r) => {
    const s = seen(from, r);
    if (s.empty) return;
    const cut = [];
    if (s.t < -1) cut.push('top by ' + (-s.t).toFixed(1));
    if (s.b > vh + 1) cut.push('bottom by ' + (s.b - vh).toFixed(1));
    if (s.l < -1) cut.push('left by ' + (-s.l).toFixed(1));
    if (s.r > vw + 1) cut.push('right by ' + (s.r - vw).toFixed(1));
    if (cut.length) out.push(what + ' cut off at the ' + cut.join(', ') + ' px');
  };
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.nodeValue.trim();
    if (!text || !shown(n.parentElement) || srOnly(n.parentElement)) continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    for (const r of range.getClientRects()) if (r.width > 0.5 && r.height > 0.5) check('text "' + text.slice(0, 32) + '"', n.parentElement, r);
  }
  for (const el of rootEl.querySelectorAll('button, a, input, textarea, select, svg, img')) {
    if (!shown(el) || ((el.tagName === 'BUTTON' || el.tagName === 'A') && !draws(el))) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0.5 && r.height > 0.5) check(el.tagName.toLowerCase() + ' "' + (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32) + '"', el.parentElement, r);
  }
  return [...new Set(out)];
};
/* one screen at 390x844: its root, what leaves the frame outside a scrolling box, text a box cuts off, text cut short,
   and every tap target under 44x44 */
const INSPECT = (name) => {
  const res = { errors: [], root: null, shell: null, out: [], deco: [], clip: [], hidden: [], trunc: [], small: [], breaks: [], orphans: [], targets: 0 };
  res.errors = [...document.querySelectorAll('#gn-stage .sc-logic-error, #gn-stage .sc-placeholder-error')].map((e) => e.textContent.trim().slice(0, 200));
  const shellRoot = document.querySelector('#gn-stage > .sc-host > div');
  if (shellRoot) res.shell = { w: shellRoot.offsetWidth, h: shellRoot.offsetHeight, sw: shellRoot.scrollWidth, sh: shellRoot.scrollHeight };
  const host = document.querySelector('#gn-stage .sc-host[data-sc-name="' + name + '"]');
  const rootEl = host && host.firstElementChild;
  if (!rootEl) { res.errors.push('no root element for ' + name); return res; }
  const R = rootEl.getBoundingClientRect();
  res.root = { tag: rootEl.tagName.toLowerCase(), w: rootEl.offsetWidth, h: rootEl.offsetHeight, sw: rootEl.scrollWidth, sh: rootEl.scrollHeight, cw: rootEl.clientWidth, ch: rootEl.clientHeight, x: R.left, y: R.top, kids: host.children.length };
  const label = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || el.getAttribute('placeholder') || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 48);
  /* Preact keeps a node's listeners in node.l */
  const handlers = (el) => { const l = el.l; return l ? Object.keys(l).filter((k) => l[k] && /^(click|pointerdown|pointerup|touchstart|touchend|mousedown|mouseup)/.test(k)) : []; };
  const shown = (el) => { for (let p = el; p && p !== rootEl.parentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } return true; };
  /* text kept for screen readers only: a box of a pixel or so that hides what overflows it, or one clipped away */
  const srOnly = (el) => { for (let p = el; p && p !== rootEl; p = p.parentElement) { const cs = getComputedStyle(p); const r = p.getBoundingClientRect(); if ((cs.clip && cs.clip !== 'auto' && cs.position === 'absolute') || (r.width <= 1.5 && r.height <= 1.5 && cs.overflow !== 'visible')) return true; } return false; };
  const NATIVE = /^(button|a|input|textarea|select)$/;
  function* ancestorsOf(el) { for (let p = el.parentElement; p && p !== rootEl.parentElement; p = p.parentElement) yield p; }
  const inGame = (el) => !!el.closest('[aria-hidden="true"]');
  for (const el of rootEl.querySelectorAll('*')) {
    const tag = el.tagName.toLowerCase();
    if (el.closest('svg') && tag !== 'svg') continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || !shown(el) || srOnly(el)) continue;
    let sx = false;
    let sy = false;
    for (let p = el.parentElement; p && p !== rootEl.parentElement; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (/auto|scroll/.test(cs.overflowY)) sy = true;
      if (/auto|scroll/.test(cs.overflowX)) sx = true;
    }
    const l = r.left - R.left;
    const t = r.top - R.top;
    const rr = r.right - R.left;
    const b = r.bottom - R.top;
    /* in a scrolling box, what sits above (or left of) where its scrolling starts can never be scrolled to */
    for (let p = el.parentElement; p && p !== rootEl.parentElement; p = p.parentElement) {
      const cs = getComputedStyle(p);
      const ys = /auto|scroll/.test(cs.overflowY);
      const xs = /auto|scroll/.test(cs.overflowX);
      if (!ys && !xs) continue;
      const q = p.getBoundingClientRect();
      const above = q.top + p.clientTop - p.scrollTop - r.top;
      const before = q.left + p.clientLeft - p.scrollLeft - r.left;
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim()) || NATIVE.test(tag);
      if (own && ((ys && above > 1) || (xs && before > 1))) res.out.push(`${tag} "${label(el).slice(0, 30)}" starts ${Math.round(Math.max(above, before))} px before its scrolling box can scroll to it`);
      break;
    }
    if ((!sx && (rr > 390.5 || l < -0.5)) || (!sy && (b > 844.5 || t < -0.5))) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
      const line = `${tag} "${label(el).slice(0, 30)}" l=${Math.round(l)} r=${Math.round(rr)} t=${Math.round(t)} b=${Math.round(b)}`;
      /* a game's window (aria-hidden, clipping what moves in and out of it) is animation, not content; and so is a
         game's world, a box drawn through a camera (scaled as a whole) inside one that clips it: what comes next
         waits above the frame's edge and comes in over it (the pairs that fall in Hablar, which are buttons) */
      const clipped = [...ancestorsOf(el)].some((p) => getComputedStyle(p).overflow === 'hidden' && p !== rootEl);
      const world = clipped && [...ancestorsOf(el)].some((p) => { if (p === rootEl) return false; const m = /^matrix\(([-\d.e]+), [-\d.e]+, [-\d.e]+, ([-\d.e]+),/.exec(getComputedStyle(p).transform || ''); return !!m && (Math.abs(+m[1] - 1) > 0.01 || Math.abs(+m[2] - 1) > 0.01); });
      const game = (!!el.closest('[aria-hidden="true"]') && clipped) || world;
      (!game && (own || NATIVE.test(tag) || handlers(el).length || tag === 'img') ? res.out : res.deco).push(line + (game ? ' (in a game window)' : ''));
    }
    const target = NATIVE.test(tag) || el.getAttribute('role') === 'button' || handlers(el).length > 0;
    if (target && !(tag === 'input' && el.type === 'hidden')) {
      res.targets += 1;
      if (r.width < 43.5 || r.height < 43.5) {
        /* two kinds of small target are known and handled apart (see the summary): a word or phrase inside running
           Guarani text (an inline button in a text block), and a key of a full row of an on-screen keyboard */
        const parent = el.parentElement;
        const inText = /^inline/.test(getComputedStyle(el).display) && !!(parent && parent.closest('[lang="gn"]')) && !/flex|grid/.test(getComputedStyle(parent).display);
        const keyRow = !!el.closest('[role="group"][aria-label^="Teclado"]') && !!parent && parent.querySelectorAll(':scope > button').length >= 9;
        res.small.push({ tag: NATIVE.test(tag) ? tag : tag + '(tap)', label: label(el), w: r1w(r.width), h: r1w(r.height), disabled: !!el.disabled || el.getAttribute('aria-disabled') === 'true', kind: inText ? 'text' : keyRow ? 'key' : '' });
      }
    }
    const cs = getComputedStyle(el);
    if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1) res.trunc.push(`${tag} "${label(el).slice(0, 40)}" (ellipsis, ${el.scrollWidth - el.clientWidth} px too wide)`);
    /* a line clamp cuts text only when the text, unclamped, would be taller (a tall face can overflow its lines anyway) */
    if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none' && el.scrollHeight > el.clientHeight + 1) {
      const copy = el.cloneNode(true);
      copy.style.webkitLineClamp = 'none';
      copy.style.display = 'block';
      copy.style.overflow = 'visible';
      copy.style.height = 'auto';
      copy.style.maxHeight = 'none';
      copy.style.width = el.getBoundingClientRect().width + 'px';
      el.parentElement.appendChild(copy);
      const full = copy.getBoundingClientRect().height;
      copy.remove();
      if (full > r.height + 1) res.trunc.push(`${tag} "${label(el).slice(0, 40)}" (line clamp ${cs.webkitLineClamp}: ${Math.round(full)} px of text in ${Math.round(r.height)})`);
    }
  }
  function r1w(n) { return Math.round(n * 10) / 10; }
  /* Guarani split by a line break inside a word: never at the puso (BRIEF-core: "Never break a line at the puso"),
     and elsewhere only when a word is too long for its line (overflow-wrap: anywhere) */
  {
    const GNTEXT = /[ãẽĩõũỹÃẼĨÕŨỸ']|[gG]̃/;
    const w2 = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    for (let n = w2.nextNode(); n; n = w2.nextNode()) {
      const s = n.nodeValue;
      const el = n.parentElement;
      if (s.trim().length < 3 || !shown(el) || srOnly(el)) continue;
      const holder = el.closest('[lang]');
      /* text in a language of its own that is not the page's Spanish (the licences' English): an apostrophe there is
         that language's (app's, exam's) and a hyphenated word may break at its hyphen; only the letters no such word
         has say Guarani */
      const other = !!holder && !/^(gn|es)\b/i.test(holder.getAttribute('lang'));
      if (!(holder && /^gn/.test(holder.getAttribute('lang'))) && !(other ? /[ãẽĩõũỹÃẼĨÕŨỸ]|[gG]̃/ : GNTEXT).test(s)) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      if (range.getClientRects().length < 2) continue;
      let prev = null;
      for (let i = 0; i < s.length; i++) {
        if (/\s/.test(s[i]) || /[̀-ͯ]/.test(s[i])) continue;
        range.setStart(n, i);
        range.setEnd(n, i + 1);
        const q = range.getBoundingClientRect();
        if (!q.height) continue;
        if (prev && q.top > prev.top + prev.height * 0.5 && i > 0 && !/\s/.test(s[i - 1])) {
          const before = s.slice(0, i).split(/\s/).pop();
          const after = s.slice(i).split(/\s/)[0];
          res.breaks.push({ word: before + '‸' + after, puso: /['’ʼ]$/.test(before) || /^['’ʼ]/.test(after), box: Math.round(el.getBoundingClientRect().width) });
        }
        prev = q;
      }
    }
  }
  /* a closing sign that starts a line by itself: the stop, the comma, the colon or the closing quote that belongs to
     the word before it and went down to the next line without it. Text does not break there by itself; it happens
     when the word before is a box of its own in the line (a word of a reading passage that can be tapped), since a
     line may break at a box's edge: the timetable of unit 5 day 3 showed «mbo'ehao» and then a line with only its
     stop. Looked for where a piece of text opens with such a sign right after another piece of the same block */
  {
    const CLOSE = /^[.,;:!?»)…]/;
    const blockOf = (e) => { for (let p = e; p && p !== rootEl.parentElement; p = p.parentElement) { const d = getComputedStyle(p).display; if (!/^inline/.test(d) && d !== 'contents') return p; } return null; };
    const w3 = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
    let prev = null;
    for (let n = w3.nextNode(); n; n = w3.nextNode()) {
      const s = n.nodeValue;
      const el = n.parentElement;
      if (!s || !shown(el) || srOnly(el)) continue;
      if (CLOSE.test(s) && prev && !/\s$/.test(prev.nodeValue) && blockOf(prev.parentElement) === blockOf(el)) {
        const a = document.createRange();
        const t = prev.nodeValue;
        a.setStart(prev, t.length - 1);
        a.setEnd(prev, t.length);
        const b = document.createRange();
        b.setStart(n, 0);
        b.setEnd(n, 1);
        const qa = a.getBoundingClientRect();
        const qb = b.getBoundingClientRect();
        if (qa.height && qb.height && qb.top > qa.top + qa.height * 0.5) res.orphans.push('«' + t.trim().split(/\s/).pop() + '» and, a line below, «' + s.trim().slice(0, 12) + '»');
      }
      if (s.trim()) prev = n;
    }
  }
  /* text that a box with overflow hidden cuts off (a scrolling box does not count: what is beyond it can be scrolled
     to). The text's line box is taller than its letters, so it counts from the em box, centred in the line box */
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.nodeValue.trim();
    const el = n.parentElement;
    if (!text || !shown(el) || srOnly(el)) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize) || 16;
    const range = document.createRange();
    range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter((q) => q.width > 0.5 && q.height > 0.5).map((q) => { const pad = Math.max(0, (q.height - fs) / 2); return { left: q.left, right: q.right, top: q.top + pad, bottom: q.bottom - pad }; });
    for (let p = el; p && p !== rootEl.parentElement; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      if (/auto|scroll/.test(cs.overflowY) || /auto|scroll/.test(cs.overflowX)) break;
      const q = p.getBoundingClientRect();
      const bl = q.left + p.clientLeft;
      const bt = q.top + p.clientTop;
      const br = bl + p.clientWidth;
      const bb = bt + p.clientHeight;
      const cut = rects.find((x) => (x.left < bl - 1 || x.right > br + 1 || x.top < bt - 1 || x.bottom > bb + 1));
      if (cut) {
        const by = Math.max(bl - cut.left, cut.right - br, bt - cut.top, cut.bottom - bb);
        /* half in the box is a cut a learner sees; wholly outside it is content the box hides */
        const partly = rects.some((x) => x.right > bl + 0.5 && x.left < br - 0.5 && x.bottom > bt + 0.5 && x.top < bb - 0.5);
        const line = `"${text.slice(0, 40)}" ${partly ? 'cut' : 'hidden'} by ${by.toFixed(1)} px in a ${p.tagName.toLowerCase()} of ${Math.round(p.clientWidth)}x${Math.round(p.clientHeight)} (overflow ${cs.overflowX}/${cs.overflowY}${cs.maxHeight !== 'none' ? ', max-height ' + cs.maxHeight : ''})`;
        if (inGame(el)) res.deco.push(line + ' (in a game window)');
        else if (partly) res.clip.push(line);
        else res.hidden.push(line);
        break;
      }
    }
  }
  return res;
};
/* the screen's languages: how many lang="gn" elements, which lang values, and Guarani-looking text outside lang="gn" */
const LANG = (name) => {
  const host = document.querySelector('#gn-stage .sc-host[data-sc-name="' + name + '"]');
  const rootEl = host && host.firstElementChild;
  const out = { gn: 0, langs: [], untagged: [], labels: [] };
  if (!rootEl) return out;
  out.gn = rootEl.querySelectorAll('[lang="gn"]').length;
  out.langs = [...new Set([...rootEl.querySelectorAll('[lang]')].map((e) => e.getAttribute('lang')))];
  /* letters Spanish never writes (the nasal vowels, ý, g̃) or the puso inside a word */
  const GN = /[ãẽĩõũỹÃẼĨÕŨỸýÝ]|[gG]̃|[a-zñáéíóúý]['’ʼ][a-zñáéíóúýãẽĩõũỹ]/i;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = n.nodeValue;
    if (!GN.test(text)) continue;
    const el = n.parentElement;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const holder = el.closest('[lang]');
    if (holder && /^gn\b/i.test(holder.getAttribute('lang'))) continue;
    /* inside text marked as another language than the page's Spanish (the licences, lang="en") an apostrophe in a
       word is that language's own (app's, exam's), not a puso: there only the letters no such word has count */
    if (holder && !/^es\b/i.test(holder.getAttribute('lang')) && !/[ãẽĩõũỹÃẼĨÕŨỸýÝ]|[gG]̃/.test(text)) continue;
    out.untagged.push(text.trim().replace(/\s+/g, ' ').slice(0, 60));
  }
  for (const el of rootEl.querySelectorAll('[aria-label]')) if (GN.test(el.getAttribute('aria-label'))) out.labels.push(el.getAttribute('aria-label').slice(0, 60));
  /* a piece that is (part of) one of the course's own strings (gn-course-*.js, gn-extra.js): the content's Spanish
     explanations quote Guarani with no markup for it, so a screen cannot tag it; those are reported apart */
  const C = window.gnCourse;
  if (!window.__contentStrings) {
    const all = [];
    /* down to an example's parts ([level].units[].days[].grammar.points[].examples[].parts[][], thirteen steps) */
    const visit = (v, d) => { if (typeof v === 'string') { all.push(v); if (C && C.plain) all.push(C.plain(v)); } else if (v && typeof v === 'object' && d < 16) Object.keys(v).forEach((k) => visit(v[k], d + 1)); };
    visit(window.__gnCourses || {}, 0);
    visit(window.__gnExtra || {}, 0);
    window.__contentStrings = all;
  }
  out.content = out.untagged.filter((t) => { const x = t.trim().replace(/\s+/g, ' '); return x.length >= 12 && window.__contentStrings.some((c) => c.replace(/\s+/g, ' ').includes(x)); });
  out.untagged = [...new Set(out.untagged)];
  out.labels = [...new Set(out.labels)];
  return out;
};
/* the controls a crawl may tap on a screen: visible, enabled, not the tab bar, one per label */
const CONTROLS = (max) => {
  const all = [...document.querySelectorAll('#gn-stage button, #gn-stage a')];
  const out = [];
  const seen = new Set();
  all.forEach((el, i) => {
    if (out.length >= max || el.closest('nav') || el.disabled) return;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width < 1 || r.height < 1 || cs.visibility === 'hidden' || cs.pointerEvents === 'none') return;
    const lab = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    if (!lab || seen.has(lab) || /^(Volver|Cerrar|Salir)\b/.test(lab)) return;
    seen.add(lab);
    out.push({ i, label: lab });
  });
  return out;
};

/* ---------- the states that finding one's way and the words lesson add ----------
   The week path moved by its arrows (a week ahead, a week behind), its callout on the week test's day with a review
   waiting (the days it covers named at its foot), the level's map over Progreso, the notebook's «Mis palabras» (and a
   word that says why it is silent) and «Reglas», a rule looked up from there and from the review, and the round of
   the words lesson that asks the scene's words back (a prompt, a wrong answer, the round over). Each is reached from
   the test hook by a tap or two, with a learner two days into the second whole week of A1 (whichever week that is:
   read from the course), and is looked at twice: in the fit section (the smallest iPhone and the design's own size:
   nothing cut off by the screen's edge) and in the screens section (frame, taps, cut text, fonts, languages).
   → [{ scr, label, url, taps, says, sel }]: `says` is text the state must show, `sel` an element it must have;
   [] when the course has fewer than two whole weeks at its start */
async function wayStates(page) {
  const k = await page.evaluate(() => {
    const C = window.gnCourse;
    const S = window.gnSpell;
    C.setLevel('A1');
    const ss = C.sessions();
    const units = C.units().map((u) => u.n);
    const whole = units.filter((n) => ss.filter((s) => s.unit === n).every((s) => s.ready));
    if (whole.length < 2 || whole[0] !== units[0] || whole[1] !== units[1]) return null;
    const P = whole[0];
    const U = whole[1];
    const rules = [];
    ss.filter((s) => s.unit === P && s.kind === 'study').forEach((s) => (C.day(s.id).grammar.drill || []).forEach((x) => { const it = typeof x === 'string' ? C.item(x) : x; if (it && it.kind === 'choice' && C.ruleOf && C.ruleOf(it.id) && rules.length < 2) rules.push({ src: it.id, wrong: C.plain(it.options[it.answer % it.options.length]) }); }));
    const d2 = C.sid(P, 2);
    const list = ((C.day(d2).words || {}).words || []).filter((w) => w && w.id && w.es);
    const asks = list.length < 2 ? [] : S.shuffle(list, d2 + '|recall').map((w) => ({ gn: w.gn, es: C.plain(w.es) }));
    return { P, U, X: units[units.indexOf(U) + 1] || 0, sessions: ss.length, laid: (function () { const w = C.written('A1'); return w.part ? w.sessions : w.of; })(), rules, d1: C.sid(P, 1), d2, asks, before: ss.filter((s) => s.unit < U && s.kind !== 'test').map((s) => s.id), lastBefore: ss.filter((s) => s.unit < U && s.kind !== 'test').pop().day, missions: ss.filter((s) => s.ready && s.kind !== 'test' && C.mission && C.mission(s.id, null)).map((s) => s.id), tests: ss.filter((s) => s.unit < U && s.kind === 'test').map((s) => s.id), week: ss.filter((s) => s.unit === U && s.kind !== 'test').map((s) => s.id) };
  });
  if (!k || k.rules.length < 2) return [];
  const whole = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
  const fill = (ids) => { const d = {}; ids.forEach((id) => { d[id] = whole; }); return d; };
  const tests = {};
  k.tests.forEach((id) => { tests[id] = { id, score: 17, of: 20, used: 700, areas: { vocab: { right: 5, of: 6 }, grammar: { right: 7, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 2, of: 3 } }, at: Date.now() - 2 * 864e5 }; });
  const m = [{ src: k.rules[0].src, wrong: k.rules[0].wrong, at: Date.now() - 2 * 864e5, step: 0, due: day(0) }, { src: k.rules[1].src, wrong: k.rules[1].wrong, at: Date.now() - 864e5, step: 1, due: day(3), last: 'right' }];
  const plan = { start: day(-9), target: day(60), pace: 'fit', minutes: 30 };
  const WAY = { level: 'A1', plan, done: fill(k.before.concat(k.week.slice(0, 2))), tests, m, seen: [day(-1)] };
  const TEST = Object.assign({}, WAY, { done: fill(k.before.concat(k.week)) });
  const at = (scr, o) => '?gntest&screen=' + scr + address(o);
  /* a day sealed today, its mission not marked as used */
  const MISSION = (id) => ({ sealed: { id, on: day(0) }, seen: [day(-1), day(0)] });
  const round = (kq, kc, km) => at('Words', { level: 'A1', plan, done: Object.assign(fill([k.d1]), { [k.d2]: km ? { kq, kc, km } : { kq, kc } }), cur: k.d2 });
  /* the week path's callout at its fullest: the level data served with the titles of the learner's week made long
     (two lines each in a row of the callout), its first day next, two sessions a day and a review waiting: the
     review's door then stands beside the button (what gives way for a day's name). No week of the course needs it
     today, so the state is made here; `edit` is what enterWay does to the level data on its way to the page */
  const LONG = ['Decir lo que sabés y lo que querés hoy', 'Contar qué hacés cada día de la semana', 'La hora y los días se dicen en castellano', 'Preguntar dónde queda y cuándo abre', 'Decir a quién le das cada cosa'];
  const longTitles = (js) => js.replace(/(window\.__gnCourses\.A1 = )([\s\S]*);\s*$/, (m0, pre, json) => { const data = JSON.parse(json); data.units.filter((x) => x.n === k.U)[0].days.forEach((d, i) => { if (i < LONG.length) d.title = LONG[i]; }); return pre + JSON.stringify(data) + ';\n'; });
  /* (two a day over the sessions the plan lays out: the written ones, while the level is written in part) */
  const twoADay = { start: day(-2), target: day(Math.round(k.laid / 2) + 7), pace: 'fit', minutes: 30 };
  const out = [
    { scr: 'Main', label: 'a week behind, by the arrows', url: at('Main', WAY), taps: [{ aria: 'Semana anterior: semana ' + k.P }], says: 'Semana ' + k.P + ' de ', sel: '[aria-label^="Volver a tu semana"]' },
    { scr: 'Main', label: 'the week test next, a review waiting: the days named in the callout', url: at('Main', TEST), taps: [], says: 'para repasar', sel: '[role="list"][aria-label="También en esta semana"] [role="listitem"]' },
    { scr: 'Main', label: 'a week of long titles, two sessions a day, a review waiting: the review beside the button', url: at('Main', Object.assign({}, WAY, { plan: twoADay, done: fill(k.before) })), edit: longTitles, taps: [], says: 'Repasar ' + m.filter((x) => x.due <= day(0)).length, sel: '[role="list"][aria-label="También en esta semana"] [role="listitem"]' },
    /* the mission of a day sealed today in that callout (the week's last day, the week test next): its row gives way
       last, so in the week of long titles its door stands beside the button, and with a review waiting the three
       doors stand in one row; and, in the course as it is, on the path of the week after its day's, where the row
       names that week on a line of its own */
    { scr: 'Main', label: 'a week of long titles, the test next, the mission of a day sealed today: its door beside the button', url: at('Main', Object.assign({}, TEST, MISSION(k.week[k.week.length - 1]), { m: [] })), edit: longTitles, needs: k.week[k.week.length - 1], taps: [], says: 'Misión de hoy', sel: 'a[aria-label^="Misión de hoy: usar con alguien una frase del día ' + k.week.length + '."] + a[href="WeekTest.dc.html"]' },
    { scr: 'Main', label: 'a week of long titles, the test next, a review waiting, the mission of a day sealed today: three doors in one row', url: at('Main', Object.assign({}, TEST, MISSION(k.week[k.week.length - 1]))), edit: longTitles, needs: k.week[k.week.length - 1], taps: [], says: 'Repasar ' + m.filter((x) => x.due <= day(0)).length, sel: 'a[href="Review.dc.html"] + a[aria-label^="Misión de hoy: usar con alguien una frase del día ' + k.week.length + '."] + a[href="WeekTest.dc.html"]' },
    { scr: 'Main', label: 'the first day of a week next, the mission of the last day of the week before: the row names that week', url: at('Main', Object.assign({}, WAY, MISSION(k.before[k.before.length - 1]), { done: fill(k.before), m: [] })), needs: k.before[k.before.length - 1], taps: [], says: 'de la semana ' + k.P, sel: 'a[aria-label="Misión de hoy: usar con alguien una frase del día ' + k.lastBefore + ' de la semana ' + k.P + '. Abrir ese día"]' },
    { scr: 'Progress', label: 'the map of the level', url: at('Progress', WAY), taps: [{ sel: 'button[aria-haspopup="dialog"][aria-label$="Abrir el mapa del nivel"]' }], says: 'El mapa del nivel A1', sel: '[role="dialog"] [role="group"] a' },
    { scr: 'Notebook', label: 'Mis palabras', url: at('Notebook', WAY), taps: [{ text: 'Mis palabras' }], says: 'SEMANA ' + k.U, sel: 'button[aria-labelledby^="gn-nb-escuchar "]' },
    { scr: 'Notebook', label: 'Mis palabras, the voice off, a word tapped', url: at('Notebook', Object.assign({}, WAY, { voice: 'off' })), taps: [{ text: 'Mis palabras' }, { sel: 'button[aria-labelledby^="gn-nb-escuchar "]' }], says: 'Apagaste la voz sintética', sel: '[role="status"]' },
    { scr: 'Notebook', label: 'Reglas', url: at('Notebook', WAY), taps: [{ text: 'Reglas' }], says: 'SEMANA ' + k.U, sel: 'a[href="Teach.dc.html"] [lang="gn"]' },
    { scr: 'Teach', label: 'a rule looked up from the notebook', url: at('Notebook', WAY), taps: [{ text: 'Reglas' }, { sel: 'a[href="Teach.dc.html"]' }], says: 'LA REGLA', sel: '[aria-label="Volver al cuaderno"]' },
    { scr: 'Review', label: 'the rule offered under a verdict', url: at('Review', WAY), taps: [{ sel: 'button[aria-pressed]' }], says: 'Ver la regla', sel: 'a[href="Teach.dc.html"]' },
  ];
  if (k.X) out.unshift({ scr: 'Main', label: 'a week ahead, by the arrows', url: at('Main', WAY), taps: [{ aria: 'Semana siguiente: semana ' + k.X }], says: '· más adelante', sel: '[aria-label^="Volver a tu semana"]' });
  if (k.asks.length > 3) {
    const n = k.asks.length;
    /* a word that is wrong for the third prompt: another meaning, and not one that holds the meaning asked among its own */
    const senses = (es) => (/[¿?¡!]/.test(es) ? [] : es.split(/\s*[,;]\s*/).map((x) => x.trim().toLowerCase()));
    const other = k.asks.filter((w) => w.es !== k.asks[2].es && senses(w.es).indexOf(k.asks[2].es.trim().toLowerCase()) < 0)[0];
    out.push({ scr: 'Words', label: 'the words asked back, a prompt', url: round(2, 1), taps: [], says: '¿CÓMO SE DICE?', sel: '[role="img"][aria-label="Palabra 3 de ' + n + '"]' });
    out.push({ scr: 'Words', label: 'the words asked back, a wrong word tapped', url: round(2, 1), taps: [{ text: other.gn }], says: 'Casi. Se dice', sel: '[role="img"][aria-label="No era esta"]' });
    out.push({ scr: 'Words', label: 'the words asked back, the round over', url: round(n, n - 1), taps: [], says: 'Recordaste ' + (n - 1) + ' de ' + n + '.', sel: 'button' });
    /* two words missed (the second and the fourth prompt: their marks are kept with the round's place) */
    out.push({ scr: 'Words', label: 'the words asked back, the round over, two missed and marked', url: round(n, n - 2, 10), taps: [], says: 'Las que faltaron tienen el borde punteado', sel: 'button' });
  }
  /* (a state with the mission of a day is looked at only while the engine gives that day one) */
  return out.filter((x) => !x.needs || k.missions.indexOf(x.needs) >= 0);
}
/* into one of those states: its address, then its taps (a control by its accessible name, by a selector, or a
   button by its whole text). → what is wrong, or '' */
async function enterWay(page, base, st) {
  /* a state that needs other level data than the course has (st.edit): the file is changed on its way to the page */
  const file = '**/assets/gn-course-a1.js';
  if (st.edit) await page.route(file, async (route) => { const res = await route.fetch(); await route.fulfill({ response: res, headers: Object.assign({}, res.headers(), { 'cache-control': 'no-store' }), body: st.edit(await res.text()) }); });
  await page.goto(base + st.url);
  await ready(page, 250);
  if (st.edit) await page.unroute(file);
  for (const t of st.taps) {
    const c = t.aria ? page.locator('#gn-stage [aria-label="' + t.aria + '"]') : t.sel ? page.locator('#gn-stage ' + t.sel) : page.locator('#gn-stage button').filter({ hasText: new RegExp('^\\s*' + t.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$') });
    try { await c.first().click({ timeout: 4000 }); } catch (e) { return 'no control to tap: ' + JSON.stringify(t); }
    await page.waitForTimeout(500);
  }
  if ((await screenName(page)) !== st.scr) return 'on ' + (await screenName(page)) + ', not ' + st.scr;
  if (st.says && !(await stageText(page)).includes(st.says)) return 'it does not say «' + st.says + '»: ' + (await stageText(page)).slice(0, 160);
  if (st.sel && !(await page.locator('#gn-stage ' + st.sel).count())) return 'it has no ' + st.sel;
  return '';
}

/* ---------- small helpers in Node ---------- */
function pngInfo(file) {
  const b = fs.readFileSync(file);
  if (b.slice(0, 8).toString('hex') !== '89504e470d0a1a0a') return { png: false };
  const chunks = [];
  for (let off = 8; off + 8 <= b.length;) { const len = b.readUInt32BE(off); chunks.push({ type: b.slice(off + 4, off + 8).toString('ascii'), data: b.slice(off + 8, off + 8 + len) }); off += 12 + len; }
  const ihdr = chunks.find((c) => c.type === 'IHDR').data;
  return { png: true, w: ihdr.readUInt32BE(0), h: ihdr.readUInt32BE(4), depth: ihdr[8], colorType: ihdr[9], interlace: ihdr[12], trns: chunks.some((c) => c.type === 'tRNS'), size: b.length };
}
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
/* the screens' code: the first file (the shell, the install page, the screens a visit starts on) and the later one */
const SCREEN_FILES = ['assets/screens.js', 'assets/screens-more.js'];
const screensJs = () => SCREEN_FILES.map((f) => fs.readFileSync(path.join(SITE, f), 'utf8')).join('\n');
const definedIn = (file) => [...fs.readFileSync(path.join(SITE, file), 'utf8').matchAll(/YK\.define\(("(?:[^"\\]|\\.)*"), /g)].map((m) => JSON.parse(m[1]));
/* the answer fields as the screens' templates in screens.js and screens-more.js write them */
function answerFields() {
  const js = screensJs();
  const fields = [];
  for (const m of js.matchAll(/YK\.define\(("(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*"), function/g)) {
    const name = JSON.parse(m[1]);
    const tpl = JSON.parse(m[2]);
    for (const f of tpl.matchAll(/<(input|textarea|select)\b([^>]*)>/g)) {
      const attr = (a) => { const x = new RegExp('\\b' + a + '="([^"]*)"').exec(f[2]); return x ? x[1] : null; };
      fields.push({ name, tag: f[1], type: attr('type'), lang: attr('lang'), style: attr('style') || '', autocorrect: attr('autocorrect'), spellcheck: attr('spellcheck'), autocapitalize: attr('autocapitalize'), autocomplete: attr('autocomplete') });
    }
  }
  return fields;
}
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const swInfo = (dir) => {
  const sw = fs.readFileSync(path.join(dir, 'sw.js'), 'utf8');
  return { files: JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1]), version: sw.match(/const VERSION = '([0-9a-f]+)'/)[1], hashes: JSON.parse((sw.match(/const HASH = (\{[\s\S]*?\});/) || [, '{}'])[1]), lazy: JSON.parse((sw.match(/const LAZY = (\{[\s\S]*?\});/) || [, '{}'])[1]) };
};
/* the hash the build gives a file: the first ten hex digits of the SHA-256 of its content (./ is the page) */
const hashOfFile = (dir, f) => sha(fs.readFileSync(path.join(dir, f === './' ? 'index.html' : f))).slice(0, 10);
/* the font files' character maps, names and layout features (fontTools) */
const FONT_PY = `
import sys, json
from fontTools.ttLib import TTFont
out = {}
for f in sys.argv[1:]:
    t = TTFont(f)
    names = {}
    for r in t['name'].names:
        try:
            names.setdefault(str(r.nameID), set()).add(r.toUnicode())
        except Exception:
            pass
    feats = lambda tag: sorted({fr.FeatureTag for fr in t[tag].table.FeatureList.FeatureRecord}) if tag in t else []
    out[f] = {'cmap': sorted(t.getBestCmap().keys()), 'names': {k: sorted(v) for k, v in names.items()}, 'gpos': feats('GPOS'), 'gsub': feats('GSUB'), 'flavor': t.flavor, 'upm': t['head'].unitsPerEm, 'asc': t['hhea'].ascent, 'desc': t['hhea'].descent}
print(json.dumps(out))
`;
function fontFacts() {
  const files = FACES.map((f) => path.join(SITE, 'assets/fonts', f[3]));
  try {
    const res = JSON.parse(execFileSync('python3', ['-I', '-c', FONT_PY, ...files], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
    const by = {};
    FACES.forEach((f, i) => { by[f[0] + '|' + f[1]] = { ...res[files[i]], cmapSet: new Set(res[files[i]].cmap), file: f[3] }; });
    return by;
  } catch (e) { return null; }
}
/* the face the browser picks for a family and weight among the app's (CSS font matching, no synthesis) */
function faceFor(family, weight) {
  const ws = FACES.filter((f) => f[0] === family).map((f) => f[1]);
  if (!ws.length) return null;
  let pick;
  if (weight >= 400 && weight <= 500) pick = ws.filter((w) => w >= weight && w <= 500).sort((a, b) => a - b)[0] || ws.filter((w) => w < weight).sort((a, b) => b - a)[0] || ws.filter((w) => w > 500).sort((a, b) => a - b)[0];
  else if (weight < 400) pick = ws.filter((w) => w <= weight).sort((a, b) => b - a)[0] || ws.sort((a, b) => a - b)[0];
  else pick = ws.filter((w) => w >= weight).sort((a, b) => a - b)[0] || ws.sort((a, b) => b - a)[0];
  return family + '|' + pick;
}

/* the fonts Chromium used for every piece of text now on the page (CSS.getPlatformFontsForNode); any font that is not
   one of the app's own is a fallback */
async function fontsUsed(page, cdp, facts) {
  const count = await page.evaluate(() => {
    document.querySelectorAll('[data-pt]').forEach((e) => e.removeAttribute('data-pt'));
    let i = 0;
    for (const el of document.querySelectorAll('#gn-stage *, #gn-sideways *')) if ([...el.childNodes].some((c) => c.nodeType === 3 && c.nodeValue.trim())) el.setAttribute('data-pt', String(i++));
    return i;
  });
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const doc = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: doc.root.nodeId, selector: '[data-pt]' });
  const used = {};
  const fallbackAt = [];
  for (const id of nodeIds) {
    let fonts = [];
    try { ({ fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id })); } catch (e) { continue; }
    let bad = null;
    for (const f of fonts) {
      const k = (f.isCustomFont ? '' : 'SYSTEM ') + (f.postScriptName || f.familyName);
      used[k] = (used[k] || 0) + f.glyphCount;
      if (!f.isCustomFont) bad = (bad || []).concat(f.familyName + ' ×' + f.glyphCount);
    }
    if (bad) {
      let attrs = [];
      try { ({ attributes: attrs } = await cdp.send('DOM.getAttributes', { nodeId: id })); } catch (e) {}
      const at = attrs.indexOf('data-pt');
      if (at >= 0) fallbackAt.push({ i: attrs[at + 1], fonts: bad });
    }
  }
  const details = fallbackAt.length ? await page.evaluate((list) => list.map(({ i, fonts }) => {
    const el = document.querySelector('[data-pt="' + i + '"]');
    const cs = getComputedStyle(el);
    const text = [...el.childNodes].filter((c) => c.nodeType === 3).map((c) => c.nodeValue).join('').trim();
    return { text, family: cs.fontFamily, weight: +cs.fontWeight, fonts };
  }), fallbackAt) : [];
  for (const d of details) {
    const first = d.family.split(',')[0].trim().replace(/^['"]|['"]$/g, '');
    const face = faceFor(first, d.weight);
    const cmap = facts && face && facts[face] ? facts[face].cmapSet : null;
    d.face = face || first;
    d.missing = cmap ? [...new Set([...d.text].filter((ch) => !/\s/.test(ch) && !cmap.has(ch.codePointAt(0))))].map((ch) => ch + ' U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')) : null;
  }
  return { count, used, fallback: details };
}

/* ---------- the run ---------- */
(async () => {
  if (!fs.existsSync(path.join(SITE, 'index.html'))) throw new Error('no app in ' + SITE);
  fs.mkdirSync(OUT, { recursive: true });
  const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'epua-platform-'));
  const tls = makeCert(TMP);
  const L = await serve(SITE);
  const P = tls ? await serve(SITE, { tls }) : null;
  ORIGINS = [L.origin, P && P.origin].filter(Boolean);
  const browser = await chromium.launch({ args: ['--ignore-certificate-errors'] });
  const build = (fs.readFileSync(path.join(SITE, 'assets/build.js'), 'utf8').match(/__gnBuild = "([^"]*)"/) || [])[1];
  const { files: FILES, version: VERSION, hashes: HASHES, lazy: LAZY } = swInfo(SITE);
  /* the sound of the sample learner's level (A1: its units' files, its exam's, and the placement check's and the
     speaking game's, which belong to no level): shipped but not installed. The worker stores a file when it is first
     used and, once there is a plan, the few the app names ahead of time: the unit in use, the unit after it and the
     speaking game (gn-app.js keepSound, gn-course.js soundAhead), never the whole level. soundAhead(page) asks the
     engine which those are for the learner saved on the page, with the files the screens themselves have asked for;
     soundKept(page, n) waits until n files are in the store, then a little longer, so that a file fetched behind
     the learner's back would be seen */
  const SOUND = Object.keys(LAZY).filter((f) => /\/gn-sound-(?:a1-[a-z0-9]+|pl|sp)\.js$/.test(f)).sort();
  const soundAhead = (page) => page.evaluate((key) => {
    const state = JSON.parse(localStorage.getItem(key) || '{}');
    const ahead = window.gnCourse.soundAhead(state);
    const asked = [...document.querySelectorAll('script[src*="gn-sound-"]')].map((x) => x.getAttribute('src').split('/').pop()).filter((f) => f !== 'gn-sound-index.js');
    return [...new Set(ahead.concat(asked))].sort();
  }, KEY);
  const soundKept = async (page, n, ms = 60000) => {
    const t0 = Date.now();
    const read = () => page.evaluate(async () => { const out = []; for (const k of await caches.keys()) for (const r of await (await caches.open(k)).keys()) if (/[?&]h=/.test(r.url)) out.push(r.url); return out; }).catch(() => []);
    let got = [];
    for (;;) {
      got = await read();
      if (got.length >= n || Date.now() - t0 > ms) break;
      await page.waitForTimeout(300);
    }
    await page.waitForTimeout(2500);
    return (await read()).sort();
  };
  /* the screens whose sound the offline copy does not hold by design: the placement check's and the level exam's
     files are fetched the first time their screen opens with a connection. Opened without one, such a screen asks
     for its file once, goes without it and says so; that one failed request is the browser's to report */
  const NOT_KEPT = { Placement: /gn-sound-pl\.js/, ExamTab: /gn-sound-a1-x\.js/, LevelExam: /gn-sound-a1-x\.js/ };
  console.log(`platform checks: ${SITE} (${build}), sw version ${VERSION}, ${FILES.length} files listed`);
  console.log(`served at ${L.base} (test hooks) and ${P ? P.base + ' (production path)' : '(no https: openssl missing)'}; screenshots in ${OUT}`);
  if (!P) warn('openssl is missing, so the production-path checks (https, no test hooks) are skipped');
  const facts = fontFacts();
  INPUT_STYLES = answerFields().filter((f) => f.type !== 'date').map((f) => ({ name: f.name, tag: f.tag, style: f.style.replace(/\{\{[^}]*\}\}/g, '2px solid #1B2440') }));
  const html = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  let manifest = null;

  // ---------- 1. the files as built ----------
  if (want('static')) {
    section('static: the page, the manifest, the icons, the offline list, the typefaces, the licences');
    ok(/<html[^>]*\blang="es"/.test(html), 'index.html should have <html lang="es">', html.match(/<html[^>]*>/)[0]);
    const metas = { viewport: /<meta name="viewport" content="([^"]*)"/.exec(html), theme: /<meta name="theme-color" content="([^"]*)"/.exec(html), capable: /<meta name="apple-mobile-web-app-capable" content="yes"/.test(html), title: /<meta name="apple-mobile-web-app-title" content="([^"]*)"/.exec(html), bar: /<meta name="apple-mobile-web-app-status-bar-style" content="([^"]*)"/.exec(html), touch: /<link rel="apple-touch-icon" href="([^"]*)"/.exec(html), man: /<link rel="manifest" href="([^"]*)"/.exec(html) };
    ok(metas.viewport && /width=device-width/.test(metas.viewport[1]) && /viewport-fit=cover/.test(metas.viewport[1]), 'the viewport should be device-width with viewport-fit=cover', metas.viewport && metas.viewport[1]);
    ok(metas.viewport && !/user-scalable|maximum-scale/.test(metas.viewport[1]), 'the viewport should not forbid zoom: a learner who needs larger text pinches the screen', metas.viewport && metas.viewport[1]);
    /* the page's own first paint, there before any script: the icon, the name and a word, inside the page itself */
    const splash = /<div id="gn-splash">([\s\S]*?)<\/noscript><\/div>/.exec(html);
    ok(splash && /<svg\b/.test(splash[1]) && /lang="gn">Epu'ã</.test(splash[1]) && /Cargando…/.test(splash[1]) && html.indexOf('id="gn-splash"') < html.indexOf('<script'), 'index.html should carry its own first paint (the icon drawn in the page, the name, a word) before any script', splash ? splash[1].replace(/<svg[\s\S]*?<\/svg>/, '<svg…>').slice(0, 200) : 'no #gn-splash');
    ok(/<main id="gn-stage">/.test(html), 'the stage should be the page\'s main landmark (<main id="gn-stage">)');
    /* the four faces the first screen waits for are asked for at once, not after every script */
    const preloads = [...html.matchAll(/<link rel="preload" href="([^"]+)" as="font" type="font\/woff2" crossorigin>/g)].map((m) => m[1]);
    ok(['nunito-800', 'nunito-500', 'epuatext-700', 'epuatext-400'].every((f) => preloads.includes('./assets/fonts/' + f + '.woff2')) && html.indexOf('rel="preload"') < html.indexOf('rel="stylesheet"'), 'index.html should preload the four faces the first screen is drawn with, ahead of the style sheets', preloads.join(', '));
    ok(metas.capable && metas.title && metas.title[1] === "Epu'ã" && metas.bar && metas.touch && metas.man, 'index.html should carry the Home Screen tags (capable, title, status bar, apple-touch-icon, manifest)', JSON.stringify({ capable: metas.capable, title: metas.title && metas.title[1], bar: metas.bar && metas.bar[1], touch: metas.touch && metas.touch[1], manifest: metas.man && metas.man[1] }));
    const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
    const absolute = refs.filter((u) => /^(\/|[a-z]+:)/i.test(u));
    ok(absolute.length === 0, 'every address in index.html should be relative (the app lives under /Epu-/ on GitHub Pages)', absolute.join(', '));
    const missing = refs.filter((u) => !/^(\/|[a-z]+:)/i.test(u)).filter((u) => !fs.existsSync(path.join(SITE, u.split('?')[0])));
    ok(missing.length === 0, 'every file index.html loads should exist', missing.join(', '));

    try { manifest = JSON.parse(fs.readFileSync(path.join(SITE, 'manifest.webmanifest'), 'utf8')); } catch (e) { ok(false, 'manifest.webmanifest should be valid JSON', e.message); }
    if (manifest) {
      const mURL = 'https://jorycook.github.io/Epu-/manifest.webmanifest';
      const start = new URL(manifest.start_url || '.', mURL).href;
      const scope = new URL(manifest.scope || '.', mURL).href;
      ok(manifest.name && manifest.short_name && manifest.short_name.length <= 12, 'the manifest should have a name and a short name of 12 characters at most', JSON.stringify([manifest.name, manifest.short_name]));
      ok(start === 'https://jorycook.github.io/Epu-/' && scope === 'https://jorycook.github.io/Epu-/', 'start_url and scope should both be the app folder', JSON.stringify([start, scope]));
      ok(['standalone', 'fullscreen'].includes(manifest.display), 'display should be standalone', manifest.display);
      ok(manifest.lang === 'es', 'the manifest lang should be es', manifest.lang);
      ok(/^#[0-9A-Fa-f]{6}$/.test(manifest.theme_color || '') && /^#[0-9A-Fa-f]{6}$/.test(manifest.background_color || '') && metas.theme && manifest.theme_color.toUpperCase() === metas.theme[1].toUpperCase(), 'theme_color and background_color should be colours, theme_color the page\'s theme-color', JSON.stringify([manifest.theme_color, manifest.background_color, metas.theme && metas.theme[1]]));
      const icons = Array.isArray(manifest.icons) ? manifest.icons : [];
      const sizes = [];
      const masked = [];
      for (const ic of icons) {
        const file = path.join(SITE, decodeURIComponent(new URL(ic.src, 'https://x/Epu-/manifest.webmanifest').pathname.slice('/Epu-/'.length)));
        const info = fs.existsSync(file) ? pngInfo(file) : null;
        ok(info && info.png, `manifest icon ${ic.src} should exist and be a PNG`, info ? JSON.stringify(info) : 'missing');
        if (!info || !info.png) continue;
        ok(ic.type === 'image/png' && ic.sizes === `${info.w}x${info.h}`, `manifest icon ${ic.src} should be what it says: ${ic.sizes} ${ic.type}`, `${info.w}x${info.h}`);
        /* one use each: an icon drawn for a launcher's mask (its art smaller, inside the safe zone) is not the icon for any use */
        const use = (ic.purpose || 'any').split(/\s+/);
        ok(use.length === 1 && ['any', 'maskable'].includes(use[0]), `manifest icon ${ic.src} should be for one use, any or maskable`, ic.purpose);
        (use[0] === 'maskable' ? masked : sizes).push(info.w);
        if (info.colorType === 4 || info.colorType === 6 || info.trns) note(`${ic.src} has an alpha channel (colour type ${info.colorType}); its pixels are checked below`);
      }
      ok(sizes.includes(192) && sizes.includes(512), 'the manifest should list a 192 and a 512 icon for any use', sizes.join(', '));
      ok(masked.includes(192) && masked.includes(512), 'the manifest should list a 192 and a 512 maskable icon: without one Android puts the icon on a white disc, or cuts its ear and snout', masked.join(', '));
      pass(`manifest: ${icons.length} icons, start ${start}`);
    }
    const touch = metas.touch ? pngInfo(path.join(SITE, metas.touch[1])) : null;
    ok(touch && touch.png && touch.w === 180 && touch.h === 180, 'apple-touch-icon should be a 180x180 PNG', touch && `${touch.w}x${touch.h}`);
    ok(touch && (touch.colorType === 2 || touch.colorType === 0) && !touch.trns, 'apple-touch-icon should have no alpha channel (iOS draws see-through pixels black)', touch && `colour type ${touch.colorType}, tRNS ${touch.trns}`);
    const fav = /<link rel="icon"[^>]*sizes="(\d+)x(\d+)"[^>]*href="([^"]+)"/.exec(html);
    const favInfo = fav ? pngInfo(path.join(SITE, fav[3])) : null;
    ok(favInfo && favInfo.w === +fav[1] && favInfo.h === +fav[2], 'the favicon should be the size it says', favInfo && `${favInfo.w}x${favInfo.h}`);

    /* the sound files (stored when first used, listed apart in sw.js under their own hash) and the studio (estudio/, not the app) are not installed */
    const lazyFiles = Object.keys(JSON.parse((fs.readFileSync(path.join(SITE, 'sw.js'), 'utf8').match(/const LAZY = (\{[\s\S]*?\});/) || [, '{}'])[1]));
    const onDisk = walk(SITE).map((f) => './' + path.relative(SITE, f).split(path.sep).join('/')).filter((f) => !['./sw.js', './.nojekyll'].includes(f) && !f.startsWith('./estudio/'));
    const unlisted = onDisk.filter((f) => !FILES.includes(f) && !lazyFiles.includes(f));
    const ghost = FILES.filter((f) => f !== './' && !onDisk.includes(f)).concat(lazyFiles.filter((f) => !onDisk.includes(f)));
    ok(FILES[0] === './' && unlisted.length === 0 && ghost.length === 0, 'sw.js should list exactly the files of the build (plus ./; the sound files apart)', JSON.stringify({ unlisted, ghost }));
    /* each listed file with the hash of its content: the worker stores a file under it and checks what it downloads against it */
    const wrongHash = FILES.filter((f) => HASHES[f] !== hashOfFile(SITE, f));
    ok(Object.keys(HASHES).length === FILES.length && wrongHash.length === 0, 'sw.js should give every listed file the hash of its content (the first ten hex digits of its SHA-256)', JSON.stringify(wrongHash.slice(0, 5)));
    /* the screens are two files: the first holds the shell, the install page and the screens a visit starts on */
    {
      const first = definedIn(SCREEN_FILES[0]);
      const more = definedIn(SCREEN_FILES[1]);
      const sizes2 = SCREEN_FILES.map((f) => fs.statSync(path.join(SITE, f)).size);
      ok(['Shell', 'Install', 'Goal', 'Main', 'Today'].every((n) => first.includes(n)) && first.length === 5, 'screens.js should hold the shell, the install page and the three screens a visit starts on', first.join(', '));
      ok(SCREENS.every((n) => first.includes(n) || more.includes(n)) && more.includes('Spell') && !more.some((n) => first.includes(n)), 'screens-more.js should hold every other screen, each defined once', more.join(', '));
      ok(/<script src="\.\/assets\/screens\.js"><\/script>/.test(html) && !/screens-more/.test(html) && sizes2[0] * 3 < sizes2[1], 'the page should load the first file only (the later one, several times its size, is fetched once the page is up)', JSON.stringify(sizes2));
      note(`screens.js ${first.length} screens, ${Math.round(sizes2[0] / 1024)} kB; screens-more.js ${more.length} screens, ${Math.round(sizes2[1] / 1024)} kB`);
    }
    ok(fs.existsSync(path.join(SITE, '.nojekyll')), 'the site should have .nojekyll (GitHub Pages serves the files as they are)');

    const fontsCss = fs.readFileSync(path.join(SITE, 'assets/fonts.css'), 'utf8');
    const srcs = [...fontsCss.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/['"]/g, ''));
    ok(srcs.length === 5 && srcs.every((u) => /^\.\/fonts\/[\w-]+\.woff2$/.test(u) && fs.existsSync(path.join(SITE, 'assets', u))), 'fonts.css should load five woff2 files of the app\'s own, by relative address', srcs.join(', '));
    ok(preloads.every((u) => srcs.includes(u.replace('./assets/', './'))), 'each preloaded face should be asked for at the very address fonts.css uses (or the browser fetches it twice)', preloads.join(', '));
    ok(!/local\(|@import|googleapis|gstatic/.test(fontsCss), 'fonts.css should not use local(), @import or a font service');
    /* every absolute address in what the app ships: only XML namespaces (not requests) and the licence texts may hold one */
    const external = [];
    for (const f of walk(SITE).filter((x) => /\.(html|js|css|webmanifest)$/.test(x))) {
      const t = fs.readFileSync(f, 'utf8');
      for (const m of t.matchAll(/(?:https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}[^\s"'`)<>\\]*/gi)) if (!/^https?:\/\/www\.w3\.org\//.test(m[0]) && !/^\/\/[a-z0-9.-]*\.(js|css|html)$/i.test(m[0])) external.push(path.relative(SITE, f) + ': ' + m[0].slice(0, 80));
    }
    ok(external.length === 0, 'the app\'s files should hold no address of another site (no font service, no CDN)', [...new Set(external)].slice(0, 12).join(' ; '));
    ok(!/fonts\.googleapis|fonts\.gstatic|cdn\.|unpkg|jsdelivr/i.test(screensJs()), 'screens.js and screens-more.js should not mention a font service or a CDN');

    /* the answer fields as the screens write them: an input does not take the page's typeface, so each must name the
       app's own; 16 px or more (iOS zooms into a smaller field on focus); no autocorrect or spell check on Guarani */
    {
      const fields = answerFields();
      ok(fields.length > 0, 'the screens should have answer fields to check');
      for (const f of fields) {
        const family = (/font-family:\s*([^;]+)/.exec(f.style) || [])[1] || '';
        const size = +((/font-size:\s*(\d+(?:\.\d+)?)px/.exec(f.style) || [])[1] || 0);
        const where = `${f.name}: <${f.tag}${f.type ? ' type=' + f.type : ''}>`;
        ok(/^'?(EpuaText|Nunito)'?/.test(family.trim()), `${where} should name the app's own typeface (a field does not inherit the page's)`, family || '(none)');
        ok(size >= 16, `${where} should be 16 px or more, or iOS zooms in when it is tapped`, size + ' px');
        if (f.lang === 'gn' && f.type !== 'date') ok(f.autocorrect === 'off' && f.spellcheck === 'false' && f.autocomplete === 'off', `${where} (Guarani) should turn off autocorrect, spell check and autocomplete`, JSON.stringify({ autocorrect: f.autocorrect, spellcheck: f.spellcheck, autocomplete: f.autocomplete, autocapitalize: f.autocapitalize }));
      }
      note('answer fields in the screens: ' + fields.map((f) => `${f.name} ${f.tag}${f.type ? '/' + f.type : ''}${f.lang ? ' lang=' + f.lang : ''}`).join(', '));
    }

    if (facts) {
      for (const [fam, w, ps, file] of FACES) {
        const ff = facts[fam + '|' + w];
        const need = [...GLYPHS, ...EXTRA].join('').normalize('NFC');
        const lack = [...new Set([...need].filter((ch) => !ff.cmapSet.has(ch.codePointAt(0))))].map((ch) => ch + ' U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'));
        ok(lack.length === 0, `${file}: the character map should hold every Guarani letter, the combining tilde (U+0303), the puso and the apostrophes typed answers can hold`, lack.join(' '));
        ok(ff.flavor === 'woff2', `${file} should be woff2`, ff.flavor);
        ok(ff.gpos.includes('mark') && ff.gsub.includes('ccmp'), `${file} should keep ccmp and mark (they put the tilde of g̃ on its letter)`, JSON.stringify([ff.gpos, ff.gsub]));
        const shown = ['1', '3', '4', '6', '16', '17', '18', '21', '22', '25'].flatMap((id) => ff.names[id] || []);
        ok(ps === (ff.names['6'] || [])[0], `${file}: its PostScript name should be ${ps}`, (ff.names['6'] || []).join());
        if (fam === 'EpuaText') {
          ok(!shown.some((n) => /andika|\bsil\b/i.test(n)), `${file}: no name shown to users may be a Reserved Font Name (Andika, SIL)`, shown.filter((n) => /andika|\bsil\b/i.test(n)).join(' ; '));
          ok((ff.names['0'] || []).some((n) => /SIL International/.test(n)) && (ff.names['13'] || []).some((n) => /Open Font License/.test(n)), `${file} should keep its copyright and licence names`);
        }
      }
      const arrows = ['←', '↑', '→', '↓'].filter((ch) => !facts['Nunito|700'].cmapSet.has(ch.codePointAt(0)));
      if (arrows.length) note(`Nunito lacks ${arrows.join(' ')} (where the screens show them, the fallback check in "screens" names them)`);
      pass('font files: ' + FACES.map((f) => `${f[3]} ${facts[f[0] + '|' + f[1]].cmap.length} characters`).join(', '));
    } else warn('python3 with fontTools is not available: the font files\' character maps are not checked');

    const lic = fs.existsSync(path.join(SITE, 'licenses.txt')) ? fs.readFileSync(path.join(SITE, 'licenses.txt'), 'utf8') : '';
    ok(/Preact 10\.29\.8 \(MIT\)/.test(lic) && /Copyright \(c\) 2015-present Jason Miller/.test(lic) && /Permission is hereby granted, free of charge/.test(lic) && /THE SOFTWARE IS PROVIDED "AS IS"/.test(lic), 'licenses.txt should name Preact 10.29.8 with its MIT licence text');
    /* the shipped Preact is npm's preact 10.29.8, byte for byte (when the app's node_modules is there to compare) */
    const npmPreact = path.join(REPO, 'epua-app/node_modules/preact');
    if (fs.existsSync(path.join(npmPreact, 'package.json'))) {
      const v = JSON.parse(fs.readFileSync(path.join(npmPreact, 'package.json'), 'utf8')).version;
      ok(v === '10.29.8' && sha(fs.readFileSync(path.join(npmPreact, 'dist/preact.min.js'))) === sha(fs.readFileSync(path.join(SITE, 'assets/preact.min.js'))), 'assets/preact.min.js should be preact 10.29.8\'s dist/preact.min.js', v);
    }
    ok(/Nunito[^\n]*Copyright 2014 The Nunito Project Authors/.test(lic), 'licenses.txt should name Nunito with its copyright line');
    ok(/Andika[^\n]*Copyright \(c\) 2004-2022 SIL International[^\n]*Reserved Font Names "Andika" and "SIL"/.test(lic) && /renamed EpuaText/.test(lic) && /epuatext-400\.woff2/.test(lic), 'licenses.txt should name Andika, its Reserved Font Names, and the renamed subset EpuaText and its files');
    const OFL_PARTS = ['SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007', 'PREAMBLE', 'DEFINITIONS', '"Reserved Font Name" refers to any names specified as such', 'PERMISSION & CONDITIONS', '1) Neither the Font Software nor any of its individual components', '2) Original or Modified Versions of the Font Software may be bundled', '3) No Modified Version of the Font Software may use the Reserved Font', '4) The name(s) of the Copyright Holder(s)', '5) The Font Software, modified or unmodified', 'TERMINATION', 'DISCLAIMER', 'OTHER DEALINGS IN THE FONT SOFTWARE.'];
    const lackOfl = OFL_PARTS.filter((s) => !lic.includes(s));
    ok(lackOfl.length === 0, 'licenses.txt should hold the whole SIL Open Font License 1.1', lackOfl.join(' ; '));
    for (const dir of ['nunito', 'andika']) {
      const src = path.join(REPO, 'fonts-src', dir, 'OFL.txt');
      if (!fs.existsSync(src)) continue;
      const t = fs.readFileSync(src, 'utf8').replace(/\r\n?/g, '\n');
      const body = t.slice(t.indexOf('This Font Software is licensed')).replace(/\s+/g, ' ').trim();
      ok(lic.replace(/\s+/g, ' ').includes(body), `licenses.txt should hold ${dir}'s OFL.txt word for word`);
    }
    if (facts) for (const [fam, w, , file] of FACES) { const c = (facts[fam + '|' + w].names['0'] || [])[0]; ok(c && lic.includes(c.replace(/\s+/g, ' ').trim()), `licenses.txt should carry ${file}'s copyright line as the font has it`, c); }
    /* the synthetic voice's credit: where the build ships clips of a voice model, licenses.txt carries the attribution
       its licence asks for (CC BY-NC 4.0: the maker, the licence and its address, where the models are, that the audio
       was changed) and says what non-commercial means for the app; a build without sound says that no recording exists */
    {
      const idx = fs.existsSync(path.join(SITE, 'assets/gn-sound-index.js')) ? fs.readFileSync(path.join(SITE, 'assets/gn-sound-index.js'), 'utf8') : '';
      let voices = {};
      try { voices = JSON.parse((/__gnSoundVoices = (\{[\s\S]*?\});/.exec(idx) || [, '{}'])[1]); } catch (e) { voices = {}; }
      const models = [...new Set(Object.values(voices).filter((v) => v && v.kind === 'synthetic' && v.model).map((v) => v.model))].sort();
      const shipsSound = fs.readdirSync(path.join(SITE, 'assets')).some((f) => /^gn-sound-(?!index)[a-z0-9-]+\.js$/.test(f));
      const flat = lic.replace(/\s+/g, ' ');
      if (shipsSound && models.length) {
        ok(models.every((m) => flat.includes('https://huggingface.co/' + m)) && /Voz sintética: MMS-TTS/.test(flat) && /de Meta AI/.test(flat) && /Pratap et al\./.test(flat) && /Licencia CC BY-NC 4\.0, solo para uso no comercial: https:\/\/creativecommons\.org\/licenses\/by-nc\/4\.0\//.test(flat) && /modificado \(recortes, tono\)/.test(flat), 'licenses.txt should carry the synthetic voice\'s attribution: the models and where they are, the licence and its address, and that the audio was changed', models.join(', '));
        ok(/not CC BY 4\.0/.test(flat) && /free app without advertising/.test(flat) && /sold, sits behind a subscription or carries advertising/.test(flat) && /must replace them first/.test(flat), 'licenses.txt should say the clips are CC BY-NC 4.0, not CC BY 4.0, and what that means: a free app without ads may use them, one that is sold or carries ads must replace them first');
        pass('licenses.txt: the synthetic voice (' + models.join(', ') + ') is credited, under CC BY-NC 4.0, non-commercial');
      } else if (!shipsSound) ok(/No recordings exist yet/.test(flat), 'licenses.txt of a build without sound should say that no recordings exist yet');
    }
    pass('licenses.txt: ' + lic.length + ' characters');
  }

  // ---------- 2. the design fits every phone ----------
  if (want('fit')) {
    section('fit: the design on each phone, no scroll, no cut-off, no stretch beyond Yaoki\'s rules');
    /* Yaoki's rules (yk-app.js fit), worked out here on their own to compare with what the app does */
    const rule = (vw, vh) => {
      const W = 390; const H = 844; const TOP = 50; const GAP = 8;
      const s = vw / W; const need = H * s;
      if (Math.abs(vh / need - 1) <= 0.02) return { kind: 'stretch', sx: s, sy: vh / H, tx: 0, ty: 0, crop: 0 };
      if (need > vh && (need - vh) / s <= TOP - GAP + 0.03 * H) { const crop = Math.min(TOP - GAP, (need - vh) / s); const sy = vh / (H - crop); return { kind: 'strip', sx: s, sy, tx: 0, ty: -crop * sy, crop }; }
      if (need > vh && vw <= 520) { const k = vh / (H - (TOP - GAP)); return { kind: 'shrink', sx: k, sy: k, tx: (vw - W * k) / 2, ty: -(TOP - GAP) * k, crop: TOP - GAP }; }
      const k = Math.min(s, vh / H);
      return { kind: 'boxed', sx: k, sy: k, tx: (vw - W * k) / 2, ty: (vh - H * k) / 2, crop: 0 };
    };
    const placeOk = (label, r, e, vw, vh) => {
      const t = r.t || {};
      const near = (a, b, d) => Math.abs(a - b) <= d;
      ok(near(t.sx, e.sx, 0.0002) && near(t.sy, e.sy, 0.0002) && near(t.tx, e.tx, 0.02) && near(t.ty, e.ty, 0.02), `${label}: the stage should be placed by Yaoki's ${e.kind} rule`, `got ${JSON.stringify(t)} want sx=${e.sx.toFixed(5)} sy=${e.sy.toFixed(5)} tx=${e.tx.toFixed(2)} ty=${e.ty.toFixed(2)}`);
      const stretch = t.sy / t.sx - 1;
      const allowed = e.kind === 'stretch' ? 0.02 : e.kind === 'strip' ? 0.03 : 0.0001;
      ok(Math.abs(stretch) <= allowed + 0.0005 && (e.kind !== 'strip' || stretch <= 0.0005), `${label}: the design may be stretched by ${(allowed * 100).toFixed(0)}% at most (${e.kind})`, `${(stretch * 100).toFixed(2)}%`);
      if (e.kind === 'stretch') ok(near(r.x, 0, 0.5) && near(r.y, 0, 0.5) && near(r.w, vw, 0.5) && near(r.h, vh, 0.5), `${label}: the design should fill the screen exactly`, JSON.stringify([r.x, r.y, r.w, r.h]));
      else if (e.kind === 'strip') ok(near(r.x, 0, 0.5) && near(r.w, vw, 0.5) && near(r.bottom, vh, 0.6) && r.y < 0 && r.y >= -42 * (vw / 390) - 0.5, `${label}: full width, the bottom at the bottom edge, only the empty top zone left out`, JSON.stringify([r.x, r.y, r.w, r.bottom]));
      else if (e.kind === 'shrink') ok(near(r.bottom, vh, 0.6) && near(r.x * 2 + r.w, vw, 1) && near(r.w / r.h, 390 / 844, 0.002), `${label}: in proportion, centred, the bottom at the bottom edge`, JSON.stringify([r.x, r.y, r.w, r.h]));
      ok(r.docW <= vw + 0.5 && r.docH <= vh + 0.5 && !r.scrolled.moved && r.scrolled.doc[1] === 0 && r.scrolled.view[1] === 0 && r.scrolled.stage === 0, `${label}: the page should not scroll`, JSON.stringify({ docW: r.docW, docH: r.docH, scrolled: r.scrolled }));
      return { stretch, kind: e.kind };
    };
    const summary = [];
    for (const [name, w, h] of PHONES) {
      const ctx = await phone(browser, w, h, { label: 'fit ' + w + 'x' + h, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      const e = rule(w, h);
      let cuts = 0;
      let first = null;
      for (const scr of SCREENS) {
        await page.goto(L.base + '?gntest&screen=' + scr + address(SAMPLE));
        await ready(page, 200);
        const r = await page.evaluate(PLACE);
        if (!first) first = placeOk(`${name} ${w}x${h}`, r, e, w, h);
        else if (Math.abs((r.t || {}).sy - e.sy) > 0.0002 || r.scrolled.moved || r.docH > h + 0.5) placeOk(`${name} ${w}x${h} ${scr}`, r, e, w, h);
        const cut = await page.evaluate(CUT, [w, h]);
        cuts += cut.length;
        ok(cut.length === 0, `${name} ${w}x${h} ${scr}: nothing a learner sees may be cut off by the screen's edge`, cut.slice(0, 6).join(' ; '));
        if (scr === 'Main' || (w === 375 && h === 667)) await shot(page, `fit-${w}x${h}-${scr}`);
      }
      /* a swipe on the page moves nothing */
      await page.goto(L.base + '?gntest&screen=Main' + address(SAMPLE));
      await ready(page, 200);
      const b0 = await page.evaluate(() => document.querySelector('#gn-stage').getBoundingClientRect().top);
      await page.mouse.move(8, 8);
      await page.mouse.wheel(0, 400);
      await page.waitForTimeout(150);
      const b1 = await page.evaluate(() => [document.querySelector('#gn-stage').getBoundingClientRect().top, scrollY]);
      ok(Math.abs(b1[0] - b0) < 0.5 && b1[1] === 0, `${name} ${w}x${h}: a wheel or swipe on the page should move nothing`, JSON.stringify([b0, b1]));
      ok(logs.length === 0, `${name} ${w}x${h}: console problems`, logs.slice(0, 3).join(' ; '));
      summary.push(`${w}x${h} ${e.kind} stretch ${(first.stretch * 100).toFixed(2)}%${e.crop ? ' top ' + e.crop + ' design px left out' : ''}${e.kind === 'shrink' ? ` scale ${e.sx.toFixed(4)}, ${e.tx.toFixed(1)} px each side` : ''}, ${cuts} cut-offs`);
      await ctx.close();
    }
    for (const s of summary) note(s);
    const items = SCREENS.map((s) => [s + ' 375x667', path.join(OUT, `fit-375x667-${s}.png`)]);
    await sheet(browser, 'sheet-fit-375x667', items);
    await sheet(browser, 'sheet-fit-main', PHONES.map(([n, w, h]) => [`${n} ${w}x${h}`, path.join(OUT, `fit-${w}x${h}-Main.png`)]), 9, 150);

    /* the states the arrows, the map, the notebook's segments, a rule looked up and the words asked back add (see
       wayStates): on the smallest iPhone and on the design's own size, nothing a learner sees is cut off */
    {
      let ways = [];
      for (const [name, w, h] of [['iPhone SE', 375, 667], ['iPhone 14', 390, 844]]) {
        const ctx = await phone(browser, w, h, { label: 'fit way ' + w + 'x' + h, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        const logs = [];
        watch(page, logs);
        await page.goto(L.base + '?gntest&screen=Main');
        await ready(page, 200);
        ways = await wayStates(page);
        const e = rule(w, h);
        const cuts = [];
        for (let i = 0; i < ways.length; i++) {
          const st = ways[i];
          const wrong = await enterWay(page, L.base, st);
          ok(!wrong, `${name} ${w}x${h} ${st.scr} (${st.label}): the screen should be in that state`, wrong);
          const r = await page.evaluate(PLACE);
          if (Math.abs((r.t || {}).sy - e.sy) > 0.0002 || r.scrolled.moved || r.docH > h + 0.5) placeOk(`${name} ${w}x${h} ${st.scr} (${st.label})`, r, e, w, h);
          const cut = await page.evaluate(CUT, [w, h]);
          if (cut.length) cuts.push(`${st.scr} (${st.label}): ` + cut.slice(0, 3).join(' ; '));
          await shot(page, `fit-way-${w}x${h}-${String(i + 1).padStart(2, '0')}-${st.scr}`);
        }
        ok(cuts.length === 0, `${name} ${w}x${h}: in the ${ways.length} states of finding one's way and of the words asked back, nothing a learner sees may be cut off by the screen's edge`, cuts.slice(0, 6).join(' | '));
        ok(logs.length === 0, `${name} ${w}x${h}, those states: console problems`, logs.slice(0, 3).join(' ; '));
        await ctx.close();
      }
      if (ways.length) {
        for (const [w, h] of [[375, 667], [390, 844]]) await sheet(browser, `sheet-fit-way-${w}x${h}`, ways.map((st, i) => [`${st.scr}: ${st.label}`, path.join(OUT, `fit-way-${w}x${h}-${String(i + 1).padStart(2, '0')}-${st.scr}.png`)]), 6, 230);
        pass(`fit: ${ways.length} more states (the week arrows, the callout's names, the level's map, the notebook's segments, a rule looked up, the words asked back) on 375x667 and 390x844`);
      } else note('fewer than two whole weeks open the level: the states of finding one\'s way are not looked at');
    }

    /* from the Home Screen the status bar keeps its strip: the empty top zone gives way, every screen stays clear */
    for (const [name, w, full, bar] of STRIPS) {
      const h = full - bar;
      const ctx = await phone(browser, w, h, { label: 'strip ' + w + 'x' + h, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const e = rule(w, h);
      const all = (w === 393 && h === 793) || (w === 375 && h === 647);
      let cuts = [];
      let first = null;
      for (const scr of all ? SCREENS : ['Main']) {
        await page.goto(L.base + '?gntest&screen=' + scr + address(SAMPLE));
        await ready(page, 200);
        const r = await page.evaluate(PLACE);
        if (!first) first = placeOk(`${name} under a ${bar} px status bar (${w}x${h})`, r, e, w, h);
        const cut = await page.evaluate(CUT, [w, h]);
        if (cut.length) cuts.push(scr + ': ' + cut.slice(0, 3).join(' ; '));
      }
      ok(cuts.length === 0, `${name} ${w}x${h} (Home Screen, status bar ${bar} px): nothing may be cut off`, cuts.slice(0, 6).join(' | '));
      note(`${w}x${h} (${name} from the Home Screen): ${e.kind}, stretch ${(first.stretch * 100).toFixed(2)}%${all ? ', all 21 screens' : ''}`);
      await shot(page, `strip-${w}x${h}-Main`);
      await ctx.close();
    }

    /* an Android phone from the Home Screen: the same rules place the design; every screen at the commonest size (a
       Galaxy A15 with gesture navigation), the week path at the others */
    for (const [name, w, h] of DROIDS) {
      const ctx = await phone(browser, w, h, { label: 'android ' + w + 'x' + h, ua: ANDROID, displayMode: true, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const e = rule(w, h);
      const all = w === 360 && h === 776;
      const cuts = [];
      let first = null;
      for (const scr of all ? SCREENS : ['Main']) {
        await page.goto(L.base + '?gntest&screen=' + scr + address(SAMPLE));
        await ready(page, 200);
        const r = await page.evaluate(PLACE);
        if (!first) first = placeOk(`${name} (${w}x${h})`, r, e, w, h);
        const cut = await page.evaluate(CUT, [w, h]);
        if (cut.length) cuts.push(scr + ': ' + cut.slice(0, 3).join(' ; '));
        if (scr === 'Main') await shot(page, `android-${w}x${h}-Main`);
      }
      ok(cuts.length === 0, `${name} ${w}x${h}: nothing may be cut off`, cuts.slice(0, 6).join(' | '));
      note(`${w}x${h} (${name}): ${e.kind}, stretch ${(first.stretch * 100).toFixed(2)}%${e.kind === 'shrink' ? `, scale ${e.sx.toFixed(4)}, ${e.tx.toFixed(1)} px each side` : ''}${all ? ', all 21 screens' : ''}`);
      await ctx.close();
    }

    /* a phone held sideways: the note, in the app's own face, and the app back once it is upright */
    const sideways = [['iPhone SE', 667, 375], ['iPhone 14', 844, 390], ['iPhone 16 Pro', 874, 402], ['iPhone 16 Pro Max', 956, 440]];
    for (const [name, w, h] of sideways) {
      const ctx = await phone(browser, w, h, { label: 'sideways ' + w + 'x' + h });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await page.goto(L.base + '?gntest&screen=Main' + address(SAMPLE));
      await ready(page);
      const side = await page.evaluate(() => { const n = document.querySelector('#gn-sideways'); const cs = getComputedStyle(n); const kids = [...n.children].map((c) => c.getBoundingClientRect()); return { cls: document.documentElement.classList.contains('gn-sideways'), display: cs.display, view: getComputedStyle(document.querySelector('#gn-view')).visibility, text: n.textContent.trim().replace(/\s+/g, ' '), inside: kids.every((r) => r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight), gn: n.querySelectorAll('[lang="gn"]').length, font: getComputedStyle(n).fontFamily }; });
      ok(side.cls && side.display === 'flex' && side.view === 'hidden' && /Girá el celular/.test(side.text) && side.inside, `${name} held sideways (${w}x${h}): the note should show instead of the app`, JSON.stringify(side));
      ok(side.gn >= 1, `${name} sideways: Epu'ã in the note should be lang="gn"`);
      const f = await fontsUsed(page, cdp, facts);
      ok(f.fallback.length === 0, `${name} sideways: the note should be drawn in the app's own faces`, JSON.stringify(f.fallback.slice(0, 3)));
      await shot(page, `sideways-${w}x${h}`);
      await page.setViewportSize({ width: h, height: w });
      await page.waitForTimeout(500);
      const up = await page.evaluate(PLACE);
      const e = rule(h, w);
      ok(!up.sideways && Math.abs(up.t.sy - e.sy) < 0.0003 && Math.abs(up.t.sx - e.sx) < 0.0003, `${name}: turned upright again, the app should fit as for ${h}x${w}`, JSON.stringify(up.t));
      await ctx.close();
    }
    /* a window wider than tall without a touch screen (a laptop) shows the design whole, not the note */
    {
      const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 });
      track(ctx, 'wide window');
      const page = await ctx.newPage();
      await page.goto(L.base + '?gntest&screen=Main');
      await ready(page);
      const r = await page.evaluate(PLACE);
      ok(r.boxed && !r.sideways && Math.abs(r.h - 390) < 0.6, 'a wide window with no touch screen should show the whole design in a frame, not the sideways note', JSON.stringify(r));
      await ctx.close();
    }
    pass('fit: ' + PHONES.length + ' phones x ' + SCREENS.length + ' screens, ' + STRIPS.length + ' status-bar strips, ' + DROIDS.length + ' Android phones, ' + sideways.length + ' sideways');
  }

  // ---------- 3. the first-visit page on each phone (Safari, production path) ----------
  if (want('install') && P) {
    section('install: the Add to Home Screen page on each phone in Safari');
    for (const [name, w, h] of [...PHONES, ...SAFARI]) {
      const ctx = await phone(browser, w, h, { label: 'install ' + w + 'x' + h, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      const scr = await screenName(page);
      const r = await page.evaluate(() => {
        const root = document.querySelector('#gn-stage .sc-host[data-sc-name="Install"] > div');
        const btn = [...document.querySelectorAll('#gn-stage button')].find((b) => /Seguir en el navegador/.test(b.textContent));
        const b = btn && btn.getBoundingClientRect();
        return root ? { sh: root.scrollHeight, ch: root.clientHeight, sw: root.scrollWidth, cw: root.clientWidth, oy: getComputedStyle(root).overflowY, btn: b ? { top: b.top, bottom: b.bottom, h: b.height } : null, vh: innerHeight, html: document.documentElement.lang } : null;
      });
      ok(scr === 'Install' && r, `${name} ${w}x${h}: Safari on an iPhone should get the install page`, scr);
      if (!r) { await ctx.close(); continue; }
      const scrolls = r.sh > r.ch + 1;
      ok(r.sw <= r.cw + 1, `${name} ${w}x${h}: the install page should not run past the screen's sides`, JSON.stringify(r));
      ok(!scrolls || r.oy === 'auto' || r.oy === 'scroll', `${name} ${w}x${h}: when the install page is taller than the screen it should scroll`, JSON.stringify(r));
      const cut = await page.evaluate(CUT, [w, h]);
      ok(scrolls || cut.length === 0, `${name} ${w}x${h}: nothing on the install page may be cut off`, cut.slice(0, 4).join(' ; '));
      note(`${w}x${h} ${name}: install page ${scrolls ? 'scrolls (' + r.sh + ' in ' + r.ch + ')' : 'fits'}, the button ${r.btn && r.btn.bottom <= r.vh + 0.5 ? 'in view' : 'below the fold'}`);
      ok(logs.length === 0, `${name} ${w}x${h}: console problems on the install page`, logs.slice(0, 3).join(' ; '));
      if ((w === 375 && h === 553) || (w === 390 && h === 664) || (w === 440 && h === 956)) await shot(page, `install-${w}x${h}`);
      await ctx.close();
    }
    /* an Android phone in its browser: the page says how to install there. With the browser's offer in hand
       (beforeinstallprompt, here made by the check: headless Chromium offers nothing) one button puts its question;
       accepted, the page says the app is installed; and going on in the browser stays possible throughout */
    const offer = () => { window.__asked = 0; const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.__asked += 1; }; e.userChoice = new Promise((r) => { window.__choose = r; }); window.dispatchEvent(e); return e.defaultPrevented; };
    const fits = async (page, label, w, h) => {
      const r = await page.evaluate(() => { const root = document.querySelector('#gn-stage .sc-host[data-sc-name="Install"] > div'); const b = [...document.querySelectorAll('#gn-stage button')].map((x) => x.getBoundingClientRect()); return root ? { sh: root.scrollHeight, ch: root.clientHeight, sw: root.scrollWidth, cw: root.clientWidth, low: Math.max(...b.map((x) => x.bottom)), vh: innerHeight } : null; });
      const scrolls = r && r.sh > r.ch + 1;
      ok(r && r.sw <= r.cw + 1, `${label}: the install page should not run past the screen's sides`, JSON.stringify(r));
      const cut = await page.evaluate(CUT, [w, h]);
      ok(scrolls || cut.length === 0, `${label}: nothing on the install page may be cut off`, cut.slice(0, 4).join(' ; '));
      return scrolls ? 'scrolls (' + r.sh + ' in ' + r.ch + ')' : 'fits';
    };
    for (const [name, w, h] of DROID_TABS) {
      const ctx = await phone(browser, w, h, { label: 'install android ' + w + 'x' + h, ua: ANDROID, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      let t = await stageText(page);
      ok((await screenName(page)) === 'Install' && /Instalá Epu'ã en tu celular/.test(t) && /Abrí el menú del navegador/.test(t) && /«Instalar app»/.test(t) && !/Compartir|Safari/.test(t), `${name} ${w}x${h}: Chrome on Android should get the install page, with its menu's steps`, t.slice(0, 200));
      ok(/tu progreso es el mismo|Tu progreso es el mismo/.test(t) && !/no lo ve|no ve el progreso/.test(t), `${name}: the page should say the installed app and the browser share the progress`, t.slice(-200));
      /* where Chrome's bars leave the screens under 0.85 of the design's size (0.81 on a Galaxy A15, against 0.92 from
         its icon), the page says the app looks smaller in the browser; on a taller phone it does not */
      const scale = await page.evaluate(() => window.gnApp.appScale());
      ok((scale < 0.85) === /se ve más chica/.test(t) && (scale < 0.85) === /más grande/.test(t), `${name}: the page should say the app looks smaller in the browser exactly where it does (drawn at ${scale.toFixed(2)} of its size)`, t.slice(-220));
      const how = [await fits(page, `${name} ${w}x${h} (menu steps)`, w, h)];
      if (w === 360 && h === 648) await shot(page, `install-android-${w}x${h}-steps`);
      const kept = await page.evaluate(offer);
      await page.waitForTimeout(300);
      t = await stageText(page);
      const btn = page.locator('#gn-stage button').filter({ hasText: 'Instalar Epu' }).first();
      const box = await btn.boundingBox().catch(() => null);
      ok(kept && /Tocá Instalar, acá abajo/.test(t) && box && box.height >= 43.5 && box.y + box.height <= h + 0.5, `${name}: with the browser's offer in hand the page should show one button, Instalar, in view (and keep the browser's own strip away)`, JSON.stringify({ kept, box, text: t.slice(0, 160) }));
      how.push(await fits(page, `${name} ${w}x${h} (the offer in hand)`, w, h));
      if (w === 360 && h === 648) await shot(page, `install-android-${w}x${h}-offer`);
      await btn.tap();
      await page.waitForTimeout(150);
      ok((await page.evaluate(() => window.__asked)) === 1, `${name}: the button should put the browser's own question, once`);
      await page.evaluate(() => window.__choose({ outcome: 'accepted' }));
      await page.waitForTimeout(300);
      t = await stageText(page);
      ok(/ya está instalada/.test(t) && /Buscá su ícono/.test(t) && !(await btn.count()), `${name}: once accepted, the page should say the app is installed and where to find it`, t.slice(0, 220));
      how.push(await fits(page, `${name} ${w}x${h} (installed)`, w, h));
      if (w === 360 && h === 648) await shot(page, `install-android-${w}x${h}-done`);
      await page.locator('#gn-stage button').filter({ hasText: 'Seguir en el navegador' }).first().tap();
      await page.waitForTimeout(600);
      ok((await screenName(page)) === 'Goal', `${name}: Seguir en el navegador should open the app`, await screenName(page));
      note(`${w}x${h} ${name}: install page ${how.join(', ')}`);
      ok(logs.length === 0, `${name} ${w}x${h}: console problems on the install page`, logs.slice(0, 3).join(' ; '));
      await ctx.close();
    }
    /* a browser that never makes the offer (Firefox): the menu's steps, and where to go if the menu has no such entry;
       an offer turned down leaves the steps too. (On a Pixel 8's screen: on a shorter one the line that names the
       browser says instead that the app looks smaller there, which is checked above) */
    {
      const ctx = await phone(browser, 412, 784, { label: 'install android firefox', ua: ANDROID_FIREFOX, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(P.base);
      await ready(page);
      const t = await stageText(page);
      ok((await screenName(page)) === 'Install' && /Abrí el menú del navegador/.test(t) && /Abrí primero esta página en Chrome/.test(t) && /en Firefox: tu progreso es el mismo/.test(t), 'Firefox on Android should get the menu\'s steps, a way out if the entry is missing, and its own name', t.slice(0, 300));
      await page.evaluate(offer);
      await page.waitForTimeout(250);
      await page.locator('#gn-stage button').filter({ hasText: 'Instalar Epu' }).first().tap();
      await page.evaluate(() => window.__choose({ outcome: 'dismissed' }));
      await page.waitForTimeout(300);
      ok(/Abrí el menú del navegador/.test(await stageText(page)) && !(await page.locator('#gn-stage button').filter({ hasText: 'Instalar Epu' }).count()), 'an offer turned down should leave the menu\'s steps, with no button that does nothing', (await stageText(page)).slice(0, 200));
      await ctx.close();
    }
    /* An Android browser other than Chrome that already holds progress (Samsung Internet, the default on most phones
       in Paraguay): the page still says «¿No aparece? Abrí primero esta página en Chrome», but Chrome keeps its own
       storage, so the app installed from there starts empty. The promise that the progress is the same is made for an
       install from this browser, and the code is offered for the other way */
    {
      const ctx = await phone(browser, 360, 648, { label: 'install android samsung', ua: ANDROID_SAMSUNG, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      let t = await stageText(page);
      ok((await screenName(page)) === 'Install' && (await page.evaluate(() => window.gnApp.browser)) === 'Samsung Internet' && /Abrí primero esta página en Chrome/.test(t) && /Tu progreso es el mismo de acá/.test(t) && !/Copiar mi progreso/.test(t), 'Samsung Internet with no progress yet should get the menu\'s steps and the way to Chrome, and no code to copy', t.slice(0, 300));
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
      await page.reload();
      await ready(page);
      t = await stageText(page);
      ok(/Abrí primero esta página en Chrome/.test(t) && /Instalada desde Samsung Internet, tu progreso es el mismo/.test(t) && !/Tu progreso es el mismo de acá/.test(t), 'with progress in Samsung Internet, the page should promise the same progress only for an install made from that browser', t.slice(0, 400));
      ok(/Desde Chrome la app empieza vacía: llevá tu progreso con este código/.test(t) && /Copiar mi progreso/.test(t), 'and it should say that the app installed from Chrome starts empty, and offer the code that takes the progress there', t.slice(-300));
      note(`360x648 Samsung Internet with progress: install page ${await fits(page, 'Samsung Internet 360x648 (with progress)', 360, 648)}`);
      await shot(page, 'install-android-samsung-progress-360x648');
      ok(logs.length === 0, 'Samsung Internet: console problems on the install page', logs.slice(0, 3).join(' ; '));
      await ctx.close();
    }
    /* a page opened inside another app (a link tapped in Instagram): it cannot be installed from there, and what it
       saves stays inside that app. The steps start with the way out of that app: Chrome on Android (and nothing says
       the progress is the same), Safari on an iPhone (such a page has no Share menu of Safari's, so the three steps
       of Safari alone would lead nowhere; nothing is said of what Safari deletes). With progress made there, the
       code is offered */
    for (const [name, ua, w, h] of [['an Android phone, inside another app', ANDROID_INAPP, 360, 648], ['an iPhone, inside another app', IPHONE_INAPP, 390, 664]]) {
      const ctx = await phone(browser, w, h, { label: 'install in-app ' + w + 'x' + h, ua, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      let t = await stageText(page);
      const flags = await page.evaluate(() => ({ inApp: window.gnApp.inApp, apart: window.gnApp.apart, browser: window.gnApp.browser }));
      ok((await screenName(page)) === 'Install' && flags.inApp === true && flags.apart === true && flags.browser === 'el navegador', `${name}: the app should know the page is inside another app, which keeps what it saves to itself`, JSON.stringify(flags));
      ok(/queda dentro de esta app/.test(t) && !/es el mismo|Safari borra|Copiar mi progreso/.test(t), `${name}: the page should say the progress stays inside that app (and nothing of a shared progress, or of Safari)`, t.slice(-260));
      if (/Android/.test(ua)) ok(/Abrí esta página en Chrome/.test(t) && /«Instalar app»/.test(t) && /lo que hagas acá no pasa a la app/.test(t), `${name}: the steps should start with opening the page in Chrome`, t.slice(0, 300));
      else ok(/1\s*Abrí esta página en Safari/.test(t) && /«Abrir en Safari»/.test(t) && /2\s*En Safari, tocá Compartir/.test(t) && /3\s*Abrí Epu'ã desde su ícono/.test(t) && !/Abrí primero esta página en Safari|Tocá Compartir/.test(t), `${name}: the steps should start with opening the page in Safari, then Safari's Share menu`, t.slice(0, 400));
      const how = [await fits(page, `${name} ${w}x${h}`, w, h)];
      await shot(page, `install-inapp-${/Android/.test(ua) ? 'android' : 'iphone'}-${w}x${h}`);
      /* with progress made inside that app, the code to take it along */
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
      await page.reload();
      await ready(page);
      t = await stageText(page);
      ok(/¿Ya avanzaste acá\? Llevá tu progreso a la app/.test(t) && /Copiar mi progreso/.test(t), `${name}: with progress made there, the page should offer its code`, t.slice(-300));
      how.push(await fits(page, `${name} ${w}x${h} (with progress)`, w, h));
      note(`${w}x${h} ${name}: install page ${how.join(', ')}`);
      ok(logs.length === 0, `${name}: console problems on the install page`, logs.slice(0, 3).join(' ; '));
      await ctx.close();
    }
  }

  // ---------- 4. the Home Screen app skips the install page ----------
  if (want('standalone') && P) {
    section('standalone: opened from the Home Screen, the app starts at once');
    const cases = [
      ['Safari on an iPhone (control)', { }, 'Install'],
      ['iPhone, navigator.standalone', { standalone: true }, 'Goal'],
      ['iPhone, display-mode standalone', { displayMode: true }, 'Goal'],
      ['iPad in Safari (control)', { ua: IPAD }, 'Install'],
      ['iPad, navigator.standalone', { ua: IPAD, standalone: true }, 'Goal'],
      ['iPad with a desktop address (Macintosh, touch)', { ua: MAC_IPAD, touchPoints: 5 }, 'Install'],
      ['iPad with a desktop address, display-mode standalone', { ua: MAC_IPAD, touchPoints: 5, displayMode: true }, 'Goal'],
      ['Chrome on an Android phone (control)', { ua: ANDROID }, 'Install'],
      ['Android phone, display-mode standalone', { ua: ANDROID, displayMode: true }, 'Goal'],
    ];
    for (const [label, o, want2] of cases) {
      const ctx = await phone(browser, 390, 844, { label, ...o });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      const scr = await screenName(page);
      const t = await stageText(page);
      const flags = await page.evaluate(() => ({ standalone: navigator.standalone === true, mode: matchMedia('(display-mode: standalone)').matches, device: window.gnApp && window.gnApp.device, apart: window.gnApp && window.gnApp.apart }));
      if (/Android/.test(label)) ok(flags.device === 'celular' && flags.apart === false, `${label}: the app should know an Android phone, whose installed app and browser share what is saved`, JSON.stringify(flags));
      ok(scr === want2, `${label}: should open ${want2}`, `opened ${scr} (${JSON.stringify(flags)})`);
      if (want2 !== 'Install') ok(!/Seguir en el navegador|pantalla de inicio/.test(t), `${label}: no word of the install page`);
      if (want2 === 'Install' && /iPad/.test(label)) ok(/en este iPad/.test(t), `${label}: the install page should say iPad`, t.slice(0, 160));
      ok(logs.length === 0, `${label}: console problems`, logs.slice(0, 3).join(' ; '));
      if (label.startsWith('iPhone, navigator')) await shot(page, 'standalone-navigator');
      if (label.startsWith('iPhone, display-mode')) await shot(page, 'standalone-display-mode');
      if (label.startsWith('Safari on an iPhone')) await shot(page, 'install-browser');
      await ctx.close();
    }
    /* the page's own first paint: with every script held back, the icon, the name and a word are on the screen, in the
       app's face; once the app is up it is gone */
    {
      const ctx = await phone(browser, 390, 844, { label: 'first paint, scripts held', standalone: true });
      const page = await ctx.newPage();
      let release;
      const held = new Promise((r) => { release = r; });
      await page.route('**/assets/*.js', async (route) => { await held; route.continue().catch(() => {}); });
      await page.goto(P.base, { waitUntil: 'commit' });
      await page.waitForSelector('#gn-splash svg', { state: 'visible', timeout: 8000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300);
      const before = await page.evaluate(() => {
        const s = document.querySelector('#gn-splash');
        const art = s && s.querySelector('svg') ? s.querySelector('svg').getBoundingClientRect() : null;
        return { shown: !!s && getComputedStyle(s).display !== 'none', text: s ? s.innerText.replace(/\s+/g, ' ').trim() : '', art: art ? [Math.round(art.width), Math.round(art.height), art.left >= 0 && art.right <= innerWidth && art.top >= 0 && art.bottom <= innerHeight] : null, app: typeof window.gnApp, ground: getComputedStyle(s).backgroundColor, faces: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/['"]/g, '') + ' ' + f.weight) };
      });
      ok(before.shown && before.app === 'undefined' && before.text === "Epu'ã Cargando…" && before.art && before.art[0] === 96 && before.art[1] === 96 && before.art[2] && before.ground === 'rgb(244, 245, 249)', 'before any script has run the page should show its own first paint: the icon, the name and «Cargando…» on the ground colour', JSON.stringify(before));
      ok(before.faces.includes('Nunito 800'), 'the first paint should be in the app\'s face (Nunito 800 is preloaded)', before.faces.join(', '));
      await shot(page, 'first-paint-splash');
      release();
      await ready(page);
      const after = await page.evaluate(() => getComputedStyle(document.querySelector('#gn-splash')).display);
      ok(after === 'none' && (await screenName(page)) === 'Goal', 'once the app is up its first paint should be gone', after + ' ' + (await screenName(page)));
      await ctx.close();
    }
    /* the phone in dark mode: the app keeps its light design (color-scheme light), native controls included */
    {
      const ctx = await phone(browser, 390, 844, { label: 'dark mode', standalone: true, colorScheme: 'dark' });
      const page = await ctx.newPage();
      await page.goto(P.base);
      await ready(page);
      const dark = await page.evaluate(() => { const date = document.querySelector('#gn-stage input[type="date"]'); return { media: matchMedia('(prefers-color-scheme: dark)').matches, body: getComputedStyle(document.body).backgroundColor, stage: getComputedStyle(document.querySelector('#gn-stage')).backgroundColor, scheme: getComputedStyle(document.documentElement).colorScheme, date: date ? getComputedStyle(date).colorScheme + ' ' + getComputedStyle(date).backgroundColor : null }; });
      ok(dark.media && dark.body === 'rgb(244, 245, 249)' && dark.stage === 'rgb(244, 245, 249)' && /light/.test(dark.scheme), 'with the phone in dark mode the app should keep its light ground', JSON.stringify(dark));
      await shot(page, 'dark-mode-goal');
      await ctx.close();
    }
    /* a first visit: the first screen is shown once Nunito is in (gn-app.js waits for it, 900 ms at most); the
       Guarani face is not waited for, so when it comes a little later the Guarani text first shows in the next face
       of its stack and then changes */
    {
      const S = await serve(SITE, { tls, slow: (p) => (/epuatext-\d+\.woff2$/.test(p) ? 600 : 0) });
      ORIGINS.push(S.origin);
      const ctx = await phone(browser, 390, 844, { label: 'first paint', standalone: true });
      await ctx.addInitScript(() => {
        const iv = setInterval(() => {
          const h = document.documentElement;
          if (h && h.classList.contains('gn-ready')) { clearInterval(iv); window.__atReveal = { t: Math.round(performance.now()), faces: [...document.fonts].map((f) => f.family.replace(/['"]/g, '') + ' ' + f.weight + ' ' + f.status) }; }
        }, 4);
      });
      await ctx.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [KEY, JSON.stringify(SAVED)]);
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await page.goto(S.base);
      await page.waitForFunction(() => !!window.__atReveal, null, { timeout: 4000 }).catch(() => {});
      await page.screenshot({ path: path.join(OUT, 'first-paint-early.png') });
      const early = await page.evaluate(() => window.__atReveal);
      await ready(page);
      const used = await fontsUsed(page, cdp, facts);
      /* the faces the first screen draws with (PostScript names), and those of them not in when it was shown */
      const usedFaces = Object.keys(used.used);
      const waiting = (early && early.faces || []).filter((f) => {
        const [family, weight, status] = f.split(' ');
        const face = FACES.find((x) => x[0] === family && String(x[1]) === weight);
        return face && status !== 'loaded' && usedFaces.includes(face[2]);
      });
      if (waiting.length) warn(`first visit (the Guarani face 600 ms behind): the first screen (${await screenName(page)}) is shown at ${early.t} ms while faces it uses are not in yet, so its text changes face after it appears`, waiting.join(', '));
      else note(`first visit: the first screen is shown at ${early && early.t} ms with the faces it uses in (${(early && early.faces || []).join(', ')})`);
      await shot(page, 'first-paint-late');
      /* and opened again from the stored copy, five times: is the Guarani face in when the screen is shown? */
      await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 }).catch(() => {});
      const warm = [];
      for (let i = 0; i < 5; i++) {
        await page.reload();
        await page.waitForFunction(() => !!window.__atReveal, null, { timeout: 4000 }).catch(() => {});
        const at = await page.evaluate(() => window.__atReveal);
        warm.push(at ? at.t + ' ms ' + at.faces.filter((f) => /EpuaText 700/.test(f)).join() : 'no reveal');
      }
      const late = warm.filter((w) => !/EpuaText 700 loaded$/.test(w)).length;
      if (late) warn(`opened from the stored copy, the week path was shown ${late} times of 5 before its Guarani face (EpuaText 700) was in`, warm.join(' ; '));
      else note('opened from the stored copy 5 times: EpuaText 700 was in each time the screen was shown (' + warm.join(' ; ') + ')');
      await ctx.close();
      S.server.close();
    }
    /* with progress saved, the Home Screen app opens on the week path at once */
    {
      const ctx = await phone(browser, 390, 797, { label: 'standalone saved', standalone: true });
      await ctx.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [KEY, JSON.stringify(SAVED)]);
      const page = await ctx.newPage();
      await page.goto(P.base);
      await ready(page);
      ok((await screenName(page)) === 'Main', 'from the Home Screen with progress saved, the app should open on the week path', await screenName(page));
      await shot(page, 'standalone-saved-390x797');
      await ctx.close();
    }
    pass('standalone: ' + cases.length + ' ways of opening');
  }

  // ---------- 5. the offline copy ----------
  if (want('offline')) {
    section('offline: the worker installs, stores every file, and the app works with no connection');
    const STORED = async () => {
      const out = {};
      for (const k of await caches.keys()) {
        const c = await caches.open(k);
        out[k] = [];
        for (const req of await c.keys()) {
          const res = await c.match(req);
          const buf = await res.clone().arrayBuffer();
          const h = await crypto.subtle.digest('SHA-256', buf);
          out[k].push({ url: req.url, status: res.status, type: res.headers.get('content-type'), size: buf.byteLength, sha: [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('') });
        }
      }
      return out;
    };
    const checkStore = (label, stored, base, dir, version, files) => {
      const keys = Object.keys(stored);
      ok(keys.length === 1 && keys[0] === 'epua:' + PREFIX + ':' + version, `${label}: one store, named after the folder and the version`, JSON.stringify(keys));
      /* the sound files, stored when first used under their own hash (?h=), are not part of the install */
      const list = (stored[keys[0]] || []).filter((e) => !/[?&]h=/.test(e.url));
      const wantUrls = files.map((f) => new URL(f + '?v=' + hashOfFile(dir, f), base).href).sort();
      const got = list.map((e) => e.url).sort();
      ok(JSON.stringify(got) === JSON.stringify(wantUrls), `${label}: the store should hold exactly sw.js's ${files.length} files, each under the hash of its content`, JSON.stringify({ missing: wantUrls.filter((u) => !got.includes(u)), extra: got.filter((u) => !wantUrls.includes(u)) }));
      const wrong = [];
      for (const e of list) {
        const rel = new URL(e.url).pathname.slice(PREFIX.length) || 'index.html';
        const disk = path.join(dir, rel.endsWith('/') || rel === '' ? 'index.html' : rel);
        if (!fs.existsSync(disk)) { wrong.push(rel + ' not on disk'); continue; }
        const buf = fs.readFileSync(disk);
        if (e.status !== 200 || e.sha !== sha(buf)) wrong.push(`${rel} status ${e.status} ${e.size} bytes, on disk ${buf.length}`);
        if ((TYPES[path.extname(disk)] || '') !== e.type) wrong.push(`${rel} stored as ${e.type}`);
      }
      ok(wrong.length === 0, `${label}: every stored file should be the file on disk, byte for byte, with its type`, wrong.slice(0, 6).join(' ; '));
      return list.length;
    };

    /* a: the worker on the test-hook address (?sw), then every screen with no connection */
    {
      const ctx = await phone(browser, 390, 844, { label: 'offline L', standalone: true });
      const page = await ctx.newPage();
      const logs = [];
      watch(page, logs);
      const firstHit = L.hits.length;
      await page.goto(L.base + '?sw');
      await ready(page);
      await page.evaluate(() => navigator.serviceWorker.ready);
      await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 });
      const n = checkStore('test address', await page.evaluate(STORED), L.base, SITE, VERSION, FILES);
      /* a first visit downloads the app once: the worker stores what the browser has just fetched for the page (the
         web host lets the browser keep a file for ten minutes, as GitHub Pages does) and downloads only the rest. (On
         this address the page is opened as ./?sw, so the page itself is fetched once more as ./; and this is checked
         here, not on the production path, because Chromium keeps nothing from a host whose certificate it was told
         to overlook.) */
      {
        const count = {};
        for (const h of L.hits.slice(firstHit)) if (h.path !== PREFIX + 'sw.js') count[h.path + h.search] = (count[h.path + h.search] || 0) + 1;
        const asked = Object.keys(count);
        const twice = asked.filter((k) => count[k] > 1);
        const size = (k) => { const f = path.join(SITE, k.split('?')[0].slice(PREFIX.length) || 'index.html'); return fs.existsSync(f) ? fs.statSync(f).size : 0; };
        ok(twice.length === 0 && asked.filter((k) => /[?&]v=/.test(k)).length === 0, 'on a first visit every file of the app should be downloaded once, at the address the page uses, not once for the page and again for the offline copy', JSON.stringify({ twice: twice.map((k) => k + ' ×' + count[k]), again: asked.filter((k) => /[?&]v=/.test(k)) }));
        note(`a first visit: ${asked.length} requests to the web host for ${Math.round(asked.reduce((s, k) => s + size(k), 0) / 1024)} kB of files as they are on disk; none asked for twice`);
      }
      const reg = await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return { scope: r.scope, script: r.active && r.active.scriptURL, via: r.updateViaCache }; });
      ok(reg.scope === L.base && reg.script === L.base + 'sw.js', 'the worker\'s scope should be the app folder', JSON.stringify(reg));
      note(`stored ${n} files under epua:${PREFIX}:${VERSION}; worker scope ${reg.scope}, updateViaCache ${reg.via}`);
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
      /* A learner with a plan: the app has the worker keep, in the background, the sound of the unit in use, of the
         unit after it and of the speaking game, and nothing else of the level: the level exam's, the placement
         check's and the later units' files stay on the web host until their screen opens. «Abrila una vez con
         internet; después funciona sin conexión» holds for the lessons at hand once those files are stored, so the
         phone goes offline after that. Each is downloaded once: the first unit's, which the page fetched before the
         worker was in charge, is taken from the browser's own copy (as the files of the install are) */
      let notKept = [];
      if (SOUND.length) {
        await page.reload();
        await ready(page);
        const ahead = await soundAhead(page);
        const kept = await soundKept(page, ahead.length);
        const wantKept = SOUND.filter((f) => ahead.includes(f.split('/').pop())).map((f) => new URL(f + '?h=' + LAZY[f], L.base).href).sort();
        notKept = SOUND.map((f) => f.split('/').pop()).filter((f) => !ahead.includes(f));
        ok(ahead.length === 3 && ahead.some((f) => /-u01\.js$/.test(f)) && ahead.some((f) => /-u02\.js$/.test(f)) && ahead.includes('gn-sound-sp.js'), 'with a plan in unit 1, the sound to have ahead should be unit 1\'s, unit 2\'s and the speaking game\'s', JSON.stringify(ahead));
        ok(JSON.stringify(kept) === JSON.stringify(wantKept), `with a plan, the worker should store those ${ahead.length} sound files and no other of the level's ${SOUND.length}, each under the hash of its content`, JSON.stringify({ missing: wantKept.filter((u) => !kept.includes(u)), extra: kept.filter((u) => !wantKept.includes(u)).map((u) => u.split('/').pop()) }));
        const count = {};
        for (const h of L.hits.slice(firstHit)) if (/\/assets\/gn-sound-(?!index)/.test(h.path)) count[h.path.slice(PREFIX.length) + h.search] = (count[h.path.slice(PREFIX.length) + h.search] || 0) + 1;
        const asked = Object.keys(count);
        ok(asked.length === ahead.length && asked.every((k) => count[k] === 1 && !/[?&]h=/.test(k)), 'each of those sound files should be downloaded once, at the address the page uses (the first unit\'s not again for the offline copy), and no other sound file at all', JSON.stringify(count));
        note(`with a plan: ${ahead.length} of ${SOUND.length} sound files stored (${ahead.join(', ')}), ${Math.round(SOUND.filter((f) => ahead.includes(f.split('/').pop())).reduce((s, f) => s + fs.statSync(path.join(SITE, f)).size, 0) / 1024)} kB as they are on disk, each asked for once; not fetched: ${notKept.join(', ')}`);
      }
      const hitsBefore = L.hits.length;
      ctx.__offline = true;
      await ctx.setOffline(true);
      L.down = true;
      L.refused.length = 0;
      await page.reload();
      await ready(page);
      ok((await screenName(page)) === 'Main', 'offline, the app should reopen on the week path from the stored copy', await screenName(page));
      const shots = [];
      for (const scr of SCREENS) {
        const served = [];
        const onResp = (r) => served.push({ url: r.url(), sw: r.fromServiceWorker(), status: r.status() });
        page.on('response', onResp);
        const before = logs.length;
        await page.goto(L.base + '?gntest&screen=' + scr + address(SAMPLE));
        await ready(page);
        page.off('response', onResp);
        const name = await screenName(page);
        const errs = await logicErrors(page);
        const chars = (await stageText(page)).length;
        const faces = await page.evaluate(() => [...document.fonts].map((f) => f.family + ' ' + f.weight + ' ' + f.status));
        const notSw = served.filter((s) => !s.sw || s.status !== 200).map((s) => s.url + ' ' + s.status);
        ok(name === scr && errs.length === 0 && chars > 20, `offline: ${scr} should open and work`, JSON.stringify({ name, errs, chars }));
        ok(notSw.length === 0, `offline: ${scr} should get every file from the stored copy`, notSw.slice(0, 4).join(' ; '));
        ok(!faces.some((f) => /error/.test(f)), `offline: ${scr}: no typeface may fail`, faces.join(', '));
        /* a screen whose sound file is fetched only when it opens (NOT_KEPT) asks for it and fails, once: the browser
           reports that one request, and nothing else may be reported */
        const mine = logs.slice(before);
        const gone = NOT_KEPT[scr] && notKept.length ? mine.filter((l) => /Failed to load resource/.test(l)) : [];
        const rest = mine.filter((l) => !gone.includes(l));
        ok(rest.length === 0 && gone.length <= 1, `offline: ${scr}: console problems`, mine.slice(0, 3).join(' ; '));
        if (NOT_KEPT[scr] && notKept.length) {
          const st = await page.evaluate(() => ({ pl: window.gnCourse.soundState('pl.1'), x: window.gnCourse.soundState('a1x.4') }));
          ok((scr === 'Placement' ? st.pl : st.x) === 'failed', `offline: ${scr}: its sound file is not in the stored copy by design, and the engine should say it could not be loaded`, JSON.stringify(st));
        }
        await shot(page, 'offline-' + scr);
        shots.push([scr + ' (offline)', path.join(OUT, 'offline-' + scr + '.png')]);
      }
      await sheet(browser, 'sheet-offline', shots);
      const fontsOk = await page.evaluate(async (faces) => { const got = []; for (const [f, w] of faces) { try { const list = await document.fonts.load(`${w} 16px "${f}"`, "g̃ãẽĩõũỹ'"); got.push(f + ' ' + w + ':' + (list.length === 1 && list[0].status === 'loaded')); } catch (e) { got.push(f + ' ' + w + ': ' + e.message); } } return got; }, FACES);
      ok(fontsOk.every((s) => /:true$/.test(s)), 'offline, all five typefaces should load from the stored copy', fontsOk.join(', '));
      const lic = await page.goto(L.base + 'licenses.txt');
      ok(lic.status() === 200 && /Open Font License/.test(await page.textContent('body')), 'offline, licenses.txt should be there', lic.status());
      const other = await page.goto(L.base + 'no-such-page');
      ok(other.status() === 200 && (await page.locator('#gn-stage').count()) === 1, 'offline, another address in the app folder should open the app', other.status());
      ok(L.hits.length === hitsBefore, 'offline, nothing should reach the server', L.hits.slice(hitsBefore).map((h) => h.path).join(', '));
      if (L.refused.length) note('offline, the browser still tried (and failed) to reach: ' + [...new Set(L.refused)].join(', '));
      L.down = false;
      await ctx.setOffline(false);
      ctx.__offline = false;
      await ctx.close();
    }

    /* b: the production path: the worker registers by itself; the phone is restarted with no connection (a cold start
       of a kept browser profile), and the app is used from the Home Screen */
    if (P) {
      const profile = fs.mkdtempSync(path.join(TMP, 'profile-'));
      const launch = (offline) => chromium.launchPersistentContext(profile, { args: ['--ignore-certificate-errors'], ignoreHTTPSErrors: true, viewport: { width: 390, height: 797 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: IPHONE, offline });
      let ctx = await launch(false);
      track(ctx, 'cold start online');
      await ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true, configurable: true }); });
      let page = ctx.pages()[0] || (await ctx.newPage());
      const logs = [];
      watch(page, logs);
      await page.goto(P.base);
      await ready(page);
      const reg = await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 }).then(() => true, () => false);
      ok(reg, 'on https (the production path), the offline worker should register and take over by itself, with no ?sw');
      if (reg) checkStore('production path', await page.evaluate(STORED), P.base, SITE, VERSION, FILES);
      /* the fonts come from the app's address and, once it is stored, from the stored copy */
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
      const fontHits = () => P.hits.filter((h) => /\.woff2$/.test(h.path) && !/v=/.test(h.search)).length;
      const fh0 = fontHits();
      await page.reload();
      await ready(page);
      const fromSw = await page.evaluate(() => performance.getEntriesByType('resource').filter((e) => /\.woff2/.test(e.name)).map((e) => ({ url: e.name, sw: e.workerStart > 0 || e.deliveryType === 'cache' || e.transferSize === 0 })));
      ok(fontHits() === fh0 && fromSw.every((e) => e.sw), 'once stored, the typefaces should come from the stored copy, not the network', JSON.stringify({ newHits: fontHits() - fh0, fromSw }));
      /* the learner has a plan: the sound to have ahead is kept before the phone loses its connection (see a) */
      let examKept = true;
      if (SOUND.length) {
        const ahead = await soundAhead(page);
        examKept = ahead.some((f) => /-x\.js$/.test(f));
        const kept = (await soundKept(page, ahead.length)).map((u) => u.split('/').pop().replace(/\?.*$/, '')).sort();
        ok(JSON.stringify(kept) === JSON.stringify(ahead), `production path: with a plan, the worker should store the ${ahead.length} sound files to have ahead (${ahead.join(', ')}) and no other`, JSON.stringify(kept));
      }
      await ctx.close();

      ctx = await launch(true);
      ctx.__offline = true;
      track(ctx, 'cold start offline');
      await ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'standalone', { get: () => true, configurable: true }); });
      page = ctx.pages()[0] || (await ctx.newPage());
      watch(page, logs);
      const hits0 = P.hits.length;
      P.down = true;
      P.refused.length = 0;
      await page.goto(P.base);
      await ready(page);
      ok((await screenName(page)) === 'Main', 'a cold start with no connection should open the app on the week path', await screenName(page));
      await shot(page, 'offline-cold-start');
      const route = [];
      for (const [tab, scr] of [['Cuaderno', 'Notebook'], ['Examen', 'ExamTab'], ['Progreso', 'Progress'], ['Camino', 'Main']]) {
        await page.locator('#gn-stage nav a').filter({ hasText: tab }).first().tap({ timeout: 5000 });
        await page.waitForTimeout(500);
        route.push(tab + '→' + (await screenName(page)));
        ok((await screenName(page)) === scr && !(await logicErrors(page)).length, `offline cold start: the ${tab} tab should open ${scr}`, await screenName(page));
      }
      /* the day's own button: with a mistake due, the callout also has a row «Antes de empezar: 1 para repasar» */
      await page.locator('#gn-stage a[href="Today.dc.html"], #gn-stage a[href="WeekTest.dc.html"]').filter({ hasText: 'Empezar' }).first().tap({ timeout: 5000 });
      await page.waitForTimeout(600);
      const day1 = await screenName(page);
      /* the saved learner is part way through the day: the day's main action goes on with its lesson */
      const action = page.locator('#gn-stage button, #gn-stage a').filter({ hasText: /Seguir con la práctica|Empezar con la regla|Seguir con/ }).first();
      const actionText = ((await action.textContent().catch(() => '')) || '').trim();
      await action.tap({ timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(700);
      const lesson = await screenName(page);
      ok(day1 === 'Today' && ['Teach', 'Compare', 'Drill', 'Exam'].includes(lesson) && !(await logicErrors(page)).length, 'offline cold start: the day and its lesson should open', `${day1}, then "${actionText}" opened ${lesson}`);
      await shot(page, 'offline-cold-lesson');
      ok(P.hits.length === hits0, 'offline cold start: nothing should reach the server', P.hits.slice(hits0).map((h) => h.path).join(', '));
      if (P.refused.length) note('offline cold start: the browser tried (and failed) to reach ' + [...new Set(P.refused)].join(', ') + ' (its update check; the app did not need it)');
      P.down = false;
      /* the Examen tab, opened with no connection, asks for the level exam's sound file, which is fetched only when
         that tab or the exam opens: the browser reports that one failed request, and nothing else may be reported */
      const gone = SOUND.length && !examKept ? logs.filter((l) => /Failed to load resource/.test(l)) : [];
      ok(logs.length === gone.length && gone.length <= 1, 'production path, online and offline: console problems', logs.slice(0, 4).join(' ; '));
      note('cold start offline: ' + route.join(', ') + ', Today, ' + lesson);
      await ctx.close();
    }
  }

  // ---------- 6. a new build is picked up ----------
  if (want('update') && P) {
    section('update: a new build replaces the stored copy');
    const copy = fs.mkdtempSync(path.join(TMP, 'site-'));
    fs.cpSync(SITE, copy, { recursive: true });
    /* a slow network for one build: its new file is answered no sooner than 6.5 s after it was first asked for */
    let slowOn = false;
    let slowFrom = 0;
    const U = await serve(copy, { tls, slow: (p) => { if (!slowOn || !/\/assets\/build\.js$/.test(p)) return 0; if (!slowFrom) slowFrom = Date.now(); return Math.max(0, slowFrom + 6500 - Date.now()); } });
    ORIGINS.push(U.origin);
    /* a new build in which one file changed, as most builds are: the build's stamp (assets/build.js). sw.js gets the
       new version and that file's new hash, as build.mjs would write them; the hash is returned */
    const bump = (version, label) => {
      const stamp = `/* Generated by build.mjs. */\nwindow.__gnBuild = ${JSON.stringify(`Epu'ã ${label} · test · ${version.slice(0, 6)}`)};\n`;
      fs.writeFileSync(path.join(copy, 'assets/build.js'), stamp);
      const hash = sha(Buffer.from(stamp)).slice(0, 10);
      const swf = path.join(copy, 'sw.js');
      fs.writeFileSync(swf, fs.readFileSync(swf, 'utf8').replace(/const VERSION = '[0-9a-f]+';/, `const VERSION = '${version}';`).replace(/("\.\/assets\/build\.js": ")[0-9a-f]+(")/, `$1${hash}$2`));
      return hash;
    };
    const ctx = await phone(browser, 390, 797, { label: 'update', standalone: true });
    const page = await ctx.newPage();
    const logs = [];
    watch(page, logs);
    await page.goto(U.base);
    await ready(page);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 });
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
    await page.reload();
    await ready(page);
    const v1 = await page.evaluate(() => window.__gnBuild);
    ok((await screenName(page)) === 'Main', 'the update copy should open on the week path', await screenName(page));
    const keysOf = () => page.evaluate(() => caches.keys());
    const countOf = (k) => page.evaluate(async (k) => (await (await caches.open(k)).keys()).map((r) => r.url), k);

    /* a: a new build is on the site; the app is opened again (a reload): it should switch at once, before any tap */
    const hitsA = U.hits.length;
    const hashA = bump('a1a1a1a1a1', '0.1-platform-A');
    const t0 = Date.now();
    await page.reload();
    const gotA = await page.waitForFunction(() => /platform-A/.test(window.__gnBuild || ''), null, { timeout: 20000 }).then(() => true, () => false);
    await ready(page);
    const vA = await page.evaluate(() => window.__gnBuild);
    ok(gotA, 'reopened with a new build on the site, the app should restart into it before the first tap', `was "${v1}", now "${vA}"`);
    note(`new build A up ${((Date.now() - t0) / 1000).toFixed(1)} s after reopening: ${vA}`);
    const kA = await keysOf();
    ok(kA.length === 1 && kA[0] === 'epua:' + PREFIX + ':a1a1a1a1a1', 'after the update, only the new store should be left', JSON.stringify(kA));
    if (kA.length) {
      /* the sound files, stored when first used under their own hash (?h=), are not part of the install */
      const urls = (await countOf(kA[0])).filter((u) => !/[?&]h=/.test(u)).sort();
      const wantA = FILES.map((f) => new URL(f + '?v=' + (f === './assets/build.js' ? hashA : hashOfFile(SITE, f)), U.base).href).sort();
      ok(JSON.stringify(urls) === JSON.stringify(wantA), 'the new store should hold every file under the hash of its content, the changed file under its new one', JSON.stringify({ missing: wantA.filter((u) => !urls.includes(u)).slice(0, 4), extra: urls.filter((u) => !wantA.includes(u)).slice(0, 4) }));
      /* what the update cost: the worker's script and the one file that changed; every other file came from the store of the build before */
      const fetched = [...new Set(U.hits.slice(hitsA).map((h) => h.path.slice(PREFIX.length)))].filter((f) => f !== 'sw.js' && !/^assets\/gn-sound-(?!index)/.test(f));
      ok(fetched.join() === 'assets/build.js', 'a new build should download only the files that changed', fetched.join(', ') || '(nothing)');
    }
    ok((await screenName(page)) === 'Main' && JSON.parse((await page.evaluate((k) => localStorage.getItem(k), KEY)) || '{}').plan, 'after the update the progress should be kept and the app on the week path', await screenName(page));
    await shot(page, 'update-after-A');

    /* b: a slow network: the new build is only stored after the first five seconds; the app waits for a quiet moment
       (back to the week path from another tab), never switching under the learner */
    slowOn = true;
    bump('b2b2b2b2b2', '0.1-platform-B');
    const tB = Date.now();
    await page.reload();
    await ready(page);
    /* wait until the slow build has taken over (its store alone is left), then a moment for the app to react */
    let kB = [];
    for (let i = 0; i < 80; i++) { kB = await keysOf(); if (kB.length === 1 && kB[0].endsWith(':b2b2b2b2b2')) break; await page.waitForTimeout(500); }
    await page.waitForTimeout(1500);
    const stillA = await page.evaluate(() => window.__gnBuild);
    note(`slow build B stored and in charge ${((Date.now() - tB) / 1000).toFixed(1)} s after reopening; the app shows "${stillA}"`);
    ok(kB.length === 1 && kB[0] === 'epua:' + PREFIX + ':b2b2b2b2b2', 'the slow new build should still be stored, replacing the old store', JSON.stringify(kB));
    ok(/platform-A/.test(stillA), 'a build that arrives after the first seconds should not restart the app while it is in use', stillA);
    await page.locator('#gn-stage nav a').filter({ hasText: 'Cuaderno' }).first().tap();
    await page.waitForTimeout(500);
    const midway = await page.evaluate(() => window.__gnBuild);
    await page.locator('#gn-stage nav a').filter({ hasText: 'Camino' }).first().tap();
    const gotB = await page.waitForFunction(() => /platform-B/.test(window.__gnBuild || ''), null, { timeout: 15000 }).then(() => true, () => false);
    await ready(page);
    ok(/platform-A/.test(midway) && gotB, 'the waiting build should be switched to on the way back to the week path', JSON.stringify([midway, await page.evaluate(() => window.__gnBuild)]));
    ok((await screenName(page)) === 'Main', 'after the quiet-moment switch, the app should be on the week path', await screenName(page));
    ok(logs.filter((l) => !/Failed to load resource/.test(l)).length === 0, 'updates: console problems', logs.slice(0, 4).join(' ; '));
    await ctx.close();
    U.server.close();

    /* c: the browser still holds the file of the build before (the web host lets it keep a file for ten minutes): the
       worker sees that what it is handed is not this build's file and asks again, past every copy, under the file's own
       hash; a file of another build is never stored. Served without https here (as the test address is), because
       Chromium keeps no copy of a file from a host whose certificate it was told to overlook. */
    {
      slowOn = false;
      const V = await serve(copy);
      ORIGINS.push(V.origin);
      const ctx2 = await phone(browser, 390, 797, { label: 'update over a held copy', standalone: true });
      const page2 = await ctx2.newPage();
      const logs2 = [];
      watch(page2, logs2);
      await page2.goto(V.base + '?sw');
      await ready(page2);
      await page2.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 });
      const hitsC = V.hits.length;
      const hashC = bump('c3c3c3c3c3', '0.1-platform-C');
      await page2.reload();
      const gotC = await page2.waitForFunction(() => /platform-C/.test(window.__gnBuild || ''), null, { timeout: 20000 }).then(() => true, () => false);
      await ready(page2);
      const asked = V.hits.slice(hitsC).filter((h) => /assets\/build\.js$/.test(h.path)).map((h) => h.search);
      const storedC = await page2.evaluate(async () => { const keys = await caches.keys(); const c = await caches.open(keys[0]); const res = await c.match('./assets/build.js', { ignoreSearch: true }); return { keys, text: res ? await res.text() : '' }; });
      ok(gotC && storedC.keys.length === 1 && /platform-C/.test(storedC.text), 'with the old file still held by the browser, the new build should be stored with its own file and taken up', JSON.stringify({ gotC, keys: storedC.keys, stored: storedC.text.slice(40, 110) }));
      ok(asked.length === 1 && asked[0] === '?v=' + hashC, 'the held copy should be seen for what it is, and the file asked for once more, past it, under its own hash', JSON.stringify(asked));
      ok(logs2.filter((l) => !/Failed to load resource/.test(l)).length === 0, 'update over a held copy: console problems', logs2.slice(0, 4).join(' ; '));
      await ctx2.close();
      V.server.close();
    }
  }

  // ---------- 7. the manifest and the icons as the browser reads them ----------
  if (want('manifest') && P) {
    section('manifest: as Chromium reads it, installability, the icons\' pixels');
    const ctx = await phone(browser, 390, 844, { label: 'manifest', standalone: true });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await page.goto(P.base);
    await ready(page);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 20000 }).catch(() => {});
    const res = await page.request.get(P.base + 'manifest.webmanifest');
    ok(res.status() === 200 && /application\/manifest\+json/.test(res.headers()['content-type'] || ''), 'the manifest should be served', res.status() + ' ' + res.headers()['content-type']);
    const m = await cdp.send('Page.getAppManifest', {});
    ok(m.url === P.base + 'manifest.webmanifest' && m.errors.length === 0, 'Chromium should read the manifest with no errors', JSON.stringify(m.errors));
    const parsed = m.manifest || {};
    ok(parsed.startUrl === P.base && parsed.scope === P.base && parsed.display === 'kStandalone' && parsed.id === P.base, 'Chromium should read start_url, scope, id and display as the app folder, standalone', JSON.stringify({ start: parsed.startUrl, scope: parsed.scope, id: parsed.id, display: parsed.display }));
    const inst = await cdp.send('Page.getInstallabilityErrors', {});
    ok(inst.installabilityErrors.length === 0, 'Chromium should find the app installable', JSON.stringify(inst.installabilityErrors));
    const urls = [...(parsed.icons || []).map((i) => i.url), P.base + 'icons/apple-touch-icon.png', P.base + 'icons/favicon-32.png'];
    const px = await page.evaluate(async (urls) => {
      const out = {};
      for (const u of urls) {
        const img = new Image();
        img.src = u;
        try { await img.decode(); } catch (e) { out[u] = { error: String(e) }; continue; }
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        let clear = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i] < 255) clear += 1;
        const at = (x, y) => { const i = (y * c.width + x) * 4; return '#' + [d[i], d[i + 1], d[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase(); };
        /* how far the face reaches from the centre, as a share of the icon's width: its fur (#EDC27C) and, above the
           centre line, anything that is not tile (the ear's outline) */
        let fur = 0;
        let top = 0;
        for (let y = 0; y < c.height; y++) {
          for (let x = 0; x < c.width; x++) {
            const i = (y * c.width + x) * 4;
            const far = Math.hypot(x + 0.5 - c.width / 2, y + 0.5 - c.height / 2) / c.width;
            if (Math.abs(d[i] - 0xED) < 12 && Math.abs(d[i + 1] - 0xC2) < 12 && Math.abs(d[i + 2] - 0x7C) < 12) fur = Math.max(fur, far);
            if (y < c.height / 2 && !(Math.abs(d[i] - 0xC2) < 12 && Math.abs(d[i + 1] - 0x33) < 12 && Math.abs(d[i + 2] - 0x6F) < 12)) top = Math.max(top, far);
          }
        }
        out[u] = { w: c.width, h: c.height, clear, corners: [at(0, 0), at(c.width - 1, 0), at(0, c.height - 1), at(c.width - 1, c.height - 1)], fur: Math.round(fur * 1000) / 10, top: Math.round(top * 1000) / 10, low: at(Math.floor(c.width * 0.36), c.height - 2) };
      }
      return out;
    }, urls);
    for (const u of urls.slice(0, -1)) {
      const p = px[u];
      ok(p && !p.error && p.clear === 0, `${u.slice(P.base.length)} should be opaque in every pixel`, JSON.stringify(p));
      ok(p && p.corners && p.corners.every((c) => c === '#C2336F'), `${u.slice(P.base.length)} should run its pink tile to the corners (iOS rounds them)`, JSON.stringify(p && p.corners));
    }
    const at = px[P.base + 'icons/apple-touch-icon.png'];
    ok(at && at.w === 180 && at.h === 180, 'apple-touch-icon should decode at 180x180', JSON.stringify(at));
    /* the maskable pair: an Android launcher cuts the icon to its own shape and promises only the circle of radius 40 %
       round the centre. The face must lie inside it (in the icon for any use the ear's outline does not), and the bust
       must still run off the bottom edge, as it does at full size, so no launcher shows it cut off in mid-air */
    const maskable = urls.filter((u) => /maskable/.test(u));
    ok(maskable.length === 2, 'Chromium should read two maskable icons from the manifest', maskable.join(', '));
    for (const u of maskable) {
      const p2 = px[u] || {};
      ok(p2.fur > 0 && p2.fur <= 40 && p2.top <= 40, `${u.slice(P.base.length)}: the face should lie inside the safe circle (40 % of the width from the centre)`, JSON.stringify({ fur: p2.fur, top: p2.top }));
      ok(p2.low && p2.low !== '#C2336F', `${u.slice(P.base.length)}: the bust should run off the bottom edge of the tile`, p2.low);
    }
    const anyIcon = px[P.base + 'icons/icon-512.png'];
    if (anyIcon) note(`the face reaches ${anyIcon.top} % of the width from the centre in icon-512.png (the ear) and ${(px[P.base + 'icons/icon-512-maskable.png'] || {}).top} % in its maskable twin; the safe circle is 40 %`);
    /* the icons side by side, to look at */
    /* the icons for any use under the iPhone's rounded square; the maskable ones as a launcher that shows the inner
       seven eighths of the icon cut to a circle (a Pixel), the tightest shape in use */
    const figure = (u) => (/maskable/.test(u)
      ? `<figure style="margin:0;text-align:center;font:12px sans-serif"><div style="width:192px;height:192px;border-radius:50%;overflow:hidden"><img src="${u}" style="display:block;width:220px;height:220px;margin:-14px"></div><figcaption>${u.split('/').pop()} (a launcher's circle)</figcaption></figure>`
      : `<figure style="margin:0;text-align:center;font:12px sans-serif"><img src="${u}" style="display:block;border-radius:22%"><figcaption>${u.split('/').pop()} (iOS mask)</figcaption></figure>`);
    await page.setContent(`<body style="margin:0;padding:16px;background:#ddd;display:flex;gap:16px;align-items:flex-end">${urls.map(figure).join('')}</body>`);
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, 'icons.png'), fullPage: true });
    pass('manifest and icons read by Chromium');
    await ctx.close();
  }

  // ---------- 8. the typefaces ----------
  if (want('fonts')) {
    section('fonts: served by the app, every Guarani letter in the app\'s own faces');
    const ctx = await phone(browser, 390, 844, { label: 'fonts' });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    const logs = [];
    watch(page, logs);
    await page.goto(L.base + '?gntest&screen=Main' + address(SAMPLE));
    await ready(page);
    const all = [...GLYPHS, ...EXTRA];
    const facesState = await page.evaluate(async ([faces, text]) => {
      for (const [f, w] of faces) await document.fonts.load(`${w} 40px "${f}"`, text);
      return { faces: [...document.fonts].map((f) => ({ family: f.family.replace(/['"]/g, ''), weight: f.weight, status: f.status, display: f.display })), res: performance.getEntriesByType('resource').filter((e) => /\.woff2/.test(e.name)).map((e) => e.name) };
    }, [FACES, all.join('')]);
    ok(facesState.faces.length === 5 && facesState.faces.every((f) => f.status === 'loaded'), 'document.fonts should hold the five faces, all loaded', JSON.stringify(facesState.faces));
    ok(facesState.res.length === 5 && facesState.res.every((u) => u.startsWith(L.base + 'assets/fonts/')), 'the five font files should come from the app\'s own address', facesState.res.join(', '));
    /* each letter drawn in each face twice, with two different fallbacks behind it: the same pixels and width mean the
       face drew it; a control letter the faces lack shows the method sees a fallback */
    const glyphTest = await page.evaluate(async ([faces, glyphs, control]) => {
      const S = 100;
      const c = document.createElement('canvas');
      c.width = 3 * S;
      c.height = 2 * S;
      const g = c.getContext('2d', { willReadFrequently: true });
      const draw = (font, text) => {
        g.clearRect(0, 0, c.width, c.height);
        g.font = font;
        g.fillStyle = '#000';
        g.textBaseline = 'alphabetic';
        g.fillText(text, S * 0.6, S * 1.3);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        let h = 2166136261;
        let x0 = 1e9; let y0 = 1e9; let x1 = -1; let y1 = -1;
        const mask = new Uint8Array(c.width * c.height);
        for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
          const a = d[(y * c.width + x) * 4 + 3];
          h = Math.imul(h ^ a, 16777619) >>> 0;
          if (a > 100) { mask[y * c.width + x] = 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        return { w: g.measureText(text).width, hash: h, box: x1 < 0 ? null : { x0, y0, x1, y1 }, mask };
      };
      const diff = (a, b) => { let x0 = 1e9; let y0 = 1e9; let x1 = -1; let y1 = -1; for (let i = 0; i < a.mask.length; i++) if (a.mask[i] && !b.mask[i]) { const x = i % c.width; const y = (i / c.width) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return x1 < 0 ? null : { x0, y0, x1, y1 }; };
      const out = { control: [], faces: [] };
      for (const [f, w] of faces) {
        const mono = `${w} ${S}px "${f}", monospace`;
        const serif = `${w} ${S}px "${f}", serif`;
        const ctl = [draw(mono, control), draw(serif, control)];
        out.control.push(f + ' ' + w + ': ' + (ctl[0].hash !== ctl[1].hash ? 'fallback seen' : 'fallback NOT seen'));
        const res = { face: f + ' ' + w, lack: [], tilde: {} };
        for (const ch of glyphs) {
          const a = draw(mono, ch);
          const b = draw(serif, ch);
          if (a.hash !== b.hash || Math.abs(a.w - b.w) > 0.01) res.lack.push(ch);
        }
        /* where the tilde of g̃ and G̃ sits, against the precomposed ã and Ã of the same face */
        for (const [base, comb, ref, refBase] of [['g', 'g̃', 'ã', 'a'], ['G', 'G̃', 'Ã', 'A']]) {
          const b0 = draw(serif, base); const b1 = draw(serif, comb); const r0 = draw(serif, refBase); const r1 = draw(serif, ref);
          const t = diff(b1, b0); const tr = diff(r1, r0);
          if (!t || !b0.box || !tr || !r0.box) { res.tilde[comb] = { error: 'no tilde drawn' }; continue; }
          const origin = S * 0.6;
          res.tilde[comb] = {
            /* the tilde's middle, as a share of the letter's advance (0.5 is the middle) */
            mid: +(((t.x0 + t.x1) / 2 - origin) / b0.w).toFixed(3), refMid: +(((tr.x0 + tr.x1) / 2 - origin) / r0.w).toFixed(3),
            /* the gap between the tilde's bottom and the letter's top, in px at 100 px, and the precomposed letter's */
            gap: b0.box.y0 - t.y1, refGap: r0.box.y0 - tr.y1,
            /* the tilde's bottom against the precomposed tilde's bottom */
            height: t.y1, refHeight: tr.y1, width: t.x1 - t.x0, refWidth: tr.x1 - tr.x0,
          };
        }
        out.faces.push(res);
      }
      return out;
    }, [FACES, all, 'Ж']);
    ok(glyphTest.control.every((s) => /fallback seen/.test(s)), 'the glyph test should see a fallback for a letter the faces lack (Ж), or it proves nothing', glyphTest.control.join(', '));
    for (const f of glyphTest.faces) {
      ok(f.lack.length === 0, `${f.face}: every Guarani letter should be drawn by the face itself, not a fallback`, f.lack.join(' '));
      for (const [comb, t] of Object.entries(f.tilde)) {
        const good = !t.error && Math.abs(t.mid - t.refMid) <= 0.12 && t.mid > 0.3 && t.mid < 0.75 && t.gap >= -1 && Math.abs(t.height - t.refHeight) <= 8;
        ok(good, `${f.face}: the tilde of ${comb} should sit on its letter like the tilde of the precomposed vowel`, JSON.stringify(t));
      }
    }
    note('tilde of g̃/G̃ (middle as share of the advance; gap above the letter; bottom vs the precomposed vowel\'s): ' + glyphTest.faces.map((f) => f.face + ' ' + Object.entries(f.tilde).map(([k, t]) => `${k} mid ${t.mid}/${t.refMid} gap ${t.gap}/${t.refGap} bottom ${t.height}/${t.refHeight}`).join(', ')).join(' | '));
    /* the same letters as text on the page, and the fonts Chromium says it used for each */
    await page.evaluate(([faces, glyphs]) => {
      const box = document.createElement('div');
      box.id = 'pt-glyphs';
      box.style.cssText = 'position:fixed;left:0;top:0;right:0;z-index:99;background:#fff;padding:10px;font-size:26px;line-height:1.5';
      faces.forEach(([f, w], i) => {
        const row = document.createElement('div');
        row.style.cssText = `font-family:"${f}", sans-serif;font-weight:${w}`;
        const tag = document.createElement('span');
        tag.style.cssText = 'font:12px monospace;display:inline-block;width:110px';
        tag.textContent = f + ' ' + w;
        row.appendChild(tag);
        glyphs.forEach((ch, j) => { const s = document.createElement('span'); s.textContent = ch; s.setAttribute('data-gl', i + ':' + j); s.style.margin = '0 2px'; row.appendChild(s); });
        box.appendChild(row);
      });
      const fb = document.createElement('div');
      fb.style.cssText = 'font-family:serif;font-size:26px;color:#888';
      fb.textContent = 'fallback (serif): ' + glyphs.join(' ');
      box.appendChild(fb);
      document.body.appendChild(box);
    }, [FACES, all]);
    await page.waitForTimeout(200);
    await page.locator('#pt-glyphs').screenshot({ path: path.join(OUT, 'glyphs.png') });
    /* the same letters large, for the tilde of g̃ */
    await page.evaluate(([faces]) => {
      const box = document.createElement('div');
      box.id = 'pt-big';
      box.style.cssText = 'position:fixed;left:0;top:0;right:0;z-index:100;background:#fff;padding:6px;font-size:64px;line-height:1.25';
      faces.forEach(([f, w]) => { const row = document.createElement('div'); row.style.cssText = `font-family:"${f}", sans-serif;font-weight:${w};white-space:nowrap`; row.textContent = 'g̃ G̃ ã Ã ỹ Ỹ ñ \''; box.appendChild(row); });
      document.body.appendChild(box);
    }, [FACES]);
    await page.waitForTimeout(200);
    await page.locator('#pt-big').screenshot({ path: path.join(OUT, 'glyphs-big.png') });
    await page.evaluate(() => document.getElementById('pt-big').remove());
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const doc = await cdp.send('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: doc.root.nodeId, selector: '[data-gl]' });
    const wrong = [];
    for (const id of nodeIds) {
      const { attributes } = await cdp.send('DOM.getAttributes', { nodeId: id });
      const [i, j] = attributes[attributes.indexOf('data-gl') + 1].split(':').map(Number);
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: id });
      if (!(fonts.length === 1 && fonts[0].isCustomFont && fonts[0].postScriptName === FACES[i][2])) wrong.push(`${all[j]} in ${FACES[i][0]} ${FACES[i][1]}: ${fonts.map((f) => f.postScriptName + (f.isCustomFont ? '' : ' (system)') + ' ×' + f.glyphCount).join(' + ')}`);
    }
    ok(wrong.length === 0, 'Chromium should draw every Guarani letter, as text, in the asked face alone', wrong.slice(0, 10).join(' ; '));
    /* typed letters: the answer fields of the screens, with their own styles, holding what a learner types (an iPhone
       turns ' into ’ with smart punctuation) */
    if (INPUT_STYLES && INPUT_STYLES.length) {
      await page.evaluate(() => document.getElementById('pt-glyphs').remove());
      await page.evaluate((list) => {
        const box = document.createElement('div');
        box.id = 'pt-fields';
        /* the fields of every screen, one under the other, each at its own size: more of them than one screen holds
           (the box scrolls, so that a click reaches the last one too) */
        box.style.cssText = 'position:fixed;left:0;top:0;width:390px;max-height:100vh;box-sizing:border-box;overflow-y:auto;z-index:99;background:#F4F5F9;padding:8px;display:flex;flex-direction:column;gap:6px';
        list.forEach((f, i) => { const el = document.createElement(f.tag); if (f.tag === 'input') el.type = 'text'; el.setAttribute('style', f.style); el.style.flexShrink = '0'; el.setAttribute('data-field', String(i)); box.appendChild(el); });
        const plain = document.createElement('input');
        plain.type = 'text';
        plain.style.flexShrink = '0';
        plain.setAttribute('data-field', 'plain');
        box.appendChild(plain);
        document.body.appendChild(box);
      }, INPUT_STYLES);
      const typed = "Mba'éichapa g̃uahẽ ñe’ẽ ỹ G̃ Ã Ẽ Ĩ Õ Ũ Ỹ Ñ ʼ";
      for (const sel of [...INPUT_STYLES.map((f, i) => `[data-field="${i}"]`), '[data-field="plain"]']) { await page.click(sel); await page.keyboard.insertText(typed); }
      await page.locator('#pt-fields').screenshot({ path: path.join(OUT, 'typed-fields.png') });
      const tree = await cdp.send('DOM.getDocument', { depth: -1, pierce: true });
      const editors = [];
      const visit = (n, field) => {
        if (n.nodeName === 'INPUT' || n.nodeName === 'TEXTAREA') { const a = n.attributes || []; const k = a.indexOf('data-field'); field = k >= 0 ? a[k + 1] : null; }
        if (field !== null && field !== undefined && n.nodeName === 'DIV') editors.push({ id: n.nodeId, field });
        for (const c of [...(n.children || []), ...(n.shadowRoots || [])]) visit(c, field);
      };
      visit(tree.root, null);
      const byField = {};
      for (const e of editors) { const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: e.id }); if (fonts.length) byField[e.field] = fonts.map((f) => f.postScriptName + (f.isCustomFont ? '' : ' (system)')); }
      ok(byField.plain && byField.plain.some((f) => /system/.test(f)), 'control: a field with no typeface of its own should fall back to a system face (else this check proves nothing)', JSON.stringify(byField.plain));
      INPUT_STYLES.forEach((f, i) => ok(byField[i] && byField[i].length && byField[i].every((x) => !/system/.test(x)), `${f.name}'s ${f.tag}: what a learner types should be drawn in the app's own face`, JSON.stringify(byField[i])));
      note('typed text: ' + INPUT_STYLES.map((f, i) => `${f.name} ${f.tag} → ${(byField[i] || []).join('+')}`).join(', ') + `; a plain field → ${(byField.plain || []).join('+')}`);
    }
    pass(`fonts: ${all.length} letters x ${FACES.length} faces drawn in the app's own faces`);
    ok(logs.length === 0, 'fonts: console problems', logs.slice(0, 3).join(' ; '));
    await ctx.close();
  }

  // ---------- 9. every screen's frame, its tap targets, its fonts and its languages ----------
  if (want('screens')) {
    section('screens: 390x844 roots, nothing out of the frame, taps of 44x44, fonts used, lang');
    const ctx = await phone(browser, 390, 844, { label: 'screens', reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    const logs = [];
    watch(page, logs);
    await page.goto(L.base + '?gntest&screen=Main');
    await ready(page);
    ok((await page.evaluate(() => document.documentElement.lang)) === 'es', 'the page should be lang="es"');
    const states = new Map();
    const small = new Map();
    const smallKind = new Map();
    const fallback = new Map();
    const untagged = new Map();
    const fromContent = new Set();
    const labels = new Map();
    const wordBreaks = new Map();
    const noH1 = new Map();
    const usedAll = {};
    let rootBad = 0;
    /* the headings a screen shows, in order: the app gives a new screen's first heading the focus, and a screen reader
       lists them, so a screen starts on an <h1> */
    const HEADS = (name) => {
      const host = document.querySelector('#gn-stage .sc-host[data-sc-name="' + name + '"]');
      if (!host) return null;
      const shown = (el) => { for (let p = el; p && p !== host.parentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } return true; };
      return [...host.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(shown).map((h) => h.tagName.toLowerCase());
    };
    /* the same, told apart: the headings of the page itself, and those of each sheet that is up */
    const HEADS_APART = (name) => {
      const host = document.querySelector('#gn-stage .sc-host[data-sc-name="' + name + '"]');
      if (!host) return null;
      const shown = (el) => { for (let p = el; p && p !== host.parentElement; p = p.parentElement) { const cs = getComputedStyle(p); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } return true; };
      const sheets = [...host.querySelectorAll('[role="dialog"][aria-modal="true"]')].filter(shown);
      const all = [...host.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(shown);
      const tag = (h) => h.tagName.toLowerCase();
      return { page: all.filter((h) => !sheets.some((d) => d.contains(h))).map(tag), sheets: sheets.map((d) => all.filter((h) => d.contains(h)).map(tag)) };
    };
    const stateKey = async (scr) => scr + '|' + crypto.createHash('sha1').update((await stageText(page)) + (await page.evaluate(() => document.querySelectorAll('#gn-stage *').length))).digest('hex').slice(0, 12);
    /* a second learner, further on: in the last written week (found from the course), the days before FAR_DAY done and
       that day open (its first day done and its second open, unless FAR_DAY says otherwise), with a mistake of a day
       that is done in the notebook. The first sample stands in unit 1, and unit 1 alone hid what the later
       weeks' longer words, titles and explanations do to the screens */
    const far = await page.evaluate((open) => {
      const C = window.gnCourse;
      C.setLevel('A1');
      const ready = C.sessions().filter((s) => s.ready);
      const n = ready.reduce((m, s) => Math.max(m, s.unit), 0);
      /* the mistake is of a day that is done: the week's first day, or the first day of the week before when the first is the one open */
      const it = n > 1 ? C.day(open > 1 ? C.sid(n, 1) : C.sid(n - 1, 1)).grammar.drill.map((x) => (typeof x === 'string' ? C.item(x) : x)).filter((x) => x && x.kind === 'choice')[0] : null;
      const before = [];
      for (let k = 1; k < open; k++) before.push(C.sid(n, k));
      return { n, days: ready.filter((s) => s.kind !== 'test' && s.unit < n).map((s) => s.id), tests: ready.filter((s) => s.kind === 'test' && s.unit < n).map((s) => s.id), before, open: C.sid(n, open), src: it ? it.id : '', wrong: it ? C.plain(it.options[it.answer % it.options.length]) : '' };
    }, FAR_DAY);
    let SAMPLE2 = null;
    if (far.n > 1 && far.src) {
      const done = {};
      far.days.forEach((id) => { done[id] = FULL; });
      far.before.forEach((id) => { done[id] = FULL; });
      done[far.open] = { g: 1 };
      const tests = {};
      far.tests.forEach((id) => { tests[id] = { id, score: 18, of: 20, used: 700, areas: { vocab: { right: 5, of: 5 }, grammar: { right: 8, of: 10 }, reading: { right: 3, of: 3 }, listening: { right: 2, of: 2 } }, at: Date.now() - 864e5 }; });
      SAMPLE2 = { level: 'A1', plan: { start: day(-7 * (far.n - 1) - 1), target: day(60), pace: 'fit', minutes: 30 }, done, tests, m: [{ src: far.src, wrong: far.wrong, at: Date.now() - 864e5, step: 0, due: day(0) }], cur: far.open, placement: SAMPLE.placement };
      note(`a second learner for the screens: in week ${far.n} (${far.open} open, a mistake at ${far.src})`);
    }
    const FAR = SAMPLE2 ? 'in week ' + far.n : '';
    const look = async (scr, label) => {
      const key = await stateKey(scr);
      if (states.has(key)) return false;
      const res = await page.evaluate(INSPECT, scr);
      states.set(key, label);
      const where = `${label}`;
      ok(res.errors.length === 0, `${where}: logic errors`, res.errors.join(' ; '));
      if (res.root) {
        const r = res.root;
        const good = r.w === 390 && r.h === 844 && r.sh === 844 && r.sw === 390 && Math.abs(r.x) < 0.5 && Math.abs(r.y) < 0.5 && r.kids === 1;
        if (!good) rootBad += 1;
        ok(good, `${where}: the screen's root should be exactly 390x844 at the frame's corner (scrollHeight 844, scrollWidth 390)`, JSON.stringify(r));
      }
      ok(!res.shell || (res.shell.w === 390 && res.shell.h === 844 && res.shell.sh === 844 && res.shell.sw === 390), `${where}: the app frame should stay 390x844`, JSON.stringify(res.shell));
      ok(res.out.length === 0, `${where}: nothing should leave the frame outside a scrolling box`, res.out.slice(0, 6).join(' ; '));
      if (res.deco.length) warn(`${where}: decoration runs past the frame (clipped by it)`, res.deco.slice(0, 4).join(' ; '));
      ok(res.clip.length === 0, `${where}: no text may be cut off by its box`, res.clip.slice(0, 6).join(' ; '));
      if (res.hidden.length) warn(`${where}: a box hides text that cannot be scrolled to`, res.hidden.slice(0, 6).join(' ; '));
      const pusoBreaks = res.breaks.filter((b) => b.puso);
      ok(pusoBreaks.length === 0, `${where}: a line should never break at the puso`, pusoBreaks.map((b) => `"${b.word}" in a ${b.box} px box`).join(' ; '));
      for (const b of res.breaks.filter((x) => !x.puso)) { const k = `${scr} | "${b.word}" (box ${b.box} px)`; if (!wordBreaks.has(k)) wordBreaks.set(k, where); }
      ok(res.trunc.length === 0, `${where}: no text may be cut short`, res.trunc.slice(0, 6).join(' ; '));
      ok(res.orphans.length === 0, `${where}: no stop, comma or closing sign may start a line without its word`, res.orphans.slice(0, 6).join(' ; '));
      for (const s of res.small) { const k = `${scr} | ${s.tag} "${s.label}" ${s.w}x${s.h}${s.disabled ? ' (disabled)' : ''}`; if (!small.has(k)) { small.set(k, where); smallKind.set(k, s.kind); } }
      const f = await fontsUsed(page, cdp, facts);
      for (const [k, v] of Object.entries(f.used)) usedAll[k] = (usedAll[k] || 0) + v;
      for (const d of f.fallback) { const k = `${scr} | "${d.text.slice(0, 50)}" in ${d.face}: ${d.fonts.join(', ')}${d.missing && d.missing.length ? ' (the face lacks ' + d.missing.join(' ') + ')' : ''}`; if (!fallback.has(k)) fallback.set(k, where); }
      const lg = await page.evaluate(LANG, scr);
      for (const u of lg.untagged) { const k = `${scr} | "${u}"`; if (!untagged.has(k)) untagged.set(k, where); if (lg.content.includes(u)) fromContent.add(k); }
      for (const u of lg.labels) { const k = `${scr} | aria-label "${u}"`; if (!labels.has(k)) labels.set(k, where); }
      const heads = await page.evaluate(HEADS, scr);
      if (heads && heads[0] !== 'h1') { const k = `${scr} | ${heads.length ? 'its first heading is an ' + heads[0] : 'no heading'}`; if (!noH1.has(k)) noH1.set(k, where); }
      if (res.out.length || res.clip.length || res.trunc.length || res.orphans.length) await shot(page, 'issue-' + label.replace(/[^\w]+/g, '_').slice(0, 60));
      return true;
    };
    /* the install page too (?install shows it on a developer's machine), as Safari on an iPhone 14 shows it */
    await page.goto(L.base + '?install');
    await ready(page, 250);
    ok((await screenName(page)) === 'Install', 'the install page should open with ?install', await screenName(page));
    await look('Install', 'Install (Safari)');
    /* the install page as Chrome on an Android phone gets it, in its three states (this page is told it is that phone
       through the browser's user agent; the browser's offer is made here, since headless Chromium makes none) */
    {
      await cdp.send('Emulation.setUserAgentOverride', { userAgent: ANDROID });
      await page.goto(L.base + '?install&android');
      await ready(page, 250);
      ok((await screenName(page)) === 'Install' && /Instalá Epu'ã en tu celular/.test(await stageText(page)), 'the install page should open as Android\'s with ?install on an Android phone', (await stageText(page)).slice(0, 80));
      await look('Install', 'Install (Android, the browser\'s menu)');
      await page.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => {}; e.userChoice = new Promise((r) => { window.__choose = r; }); window.dispatchEvent(e); });
      await page.waitForTimeout(250);
      await look('Install', 'Install (Android, the offer in hand)');
      await page.locator('#gn-stage button').filter({ hasText: 'Instalar Epu' }).first().click();
      await page.evaluate(() => window.__choose({ outcome: 'accepted' }));
      await page.waitForTimeout(250);
      await look('Install', 'Install (Android, installed)');
      await cdp.send('Emulation.setUserAgentOverride', { userAgent: IPHONE });
    }
    /* the install page inside another app on an iPhone (its steps are a list of their own, starting with the way out to
       Safari), and in an Android browser other than Chrome that holds progress (the row with the code) */
    {
      await cdp.send('Emulation.setUserAgentOverride', { userAgent: IPHONE_INAPP });
      await page.goto(L.base + '?install&inapp');
      await ready(page, 250);
      ok((await screenName(page)) === 'Install' && /Abrí esta página en Safari/.test(await stageText(page)), 'the install page inside another app on an iPhone should start with the way to Safari', (await stageText(page)).slice(0, 200));
      await look('Install', 'Install (an iPhone, inside another app)');
      await cdp.send('Emulation.setUserAgentOverride', { userAgent: ANDROID_SAMSUNG });
      await page.goto(L.base + '?install&samsung');
      await ready(page, 200);
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(SAVED)]);
      await page.goto(L.base + '?install&samsung&progress');
      await ready(page, 250);
      ok(/Desde Chrome la app empieza vacía/.test(await stageText(page)), 'the install page in Samsung Internet with progress should carry the row with the code', (await stageText(page)).slice(-200));
      await look('Install', 'Install (Samsung Internet, with progress)');
      await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
      await cdp.send('Emulation.setUserAgentOverride', { userAgent: IPHONE });
    }
    /* the shell's own states, none of them a screen of the canvas: its notices above the tab bar (what is saved is a
       newer build's; a progress code has just replaced the progress; Safari clears a page left alone for a week), and
       the note that stands in for a screen of the later file while it is on its way, or when it could not be fetched */
    {
      const seed = (save, told) => page.evaluate(([k, s, t]) => { localStorage.clear(); sessionStorage.clear(); localStorage.setItem(k, JSON.stringify(s)); sessionStorage.setItem(k + '.browser', '1'); if (t) sessionStorage.setItem(k + '.told', String(t)); }, [KEY, save, told || 0]);
      const noteNow = () => page.evaluate(() => [...document.querySelectorAll('#gn-stage > .sc-host > div > [role="status"]')].map((e) => e.innerText.replace(/\s+/g, ' ').trim()).join(' | '));
      await page.goto(L.base + '?browser');
      await ready(page, 200);
      await seed({ ...SAVED, v: FORM + 1, later: { x: 1 } });
      await page.goto(L.base + '?browser&state=later');
      await ready(page, 250);
      ok(/Hay una versión más nueva de la app/.test(await noteNow()), 'a save of a newer build should be said on the week path', await noteNow());
      await look('Shell', 'Shell (a newer build\'s save)');
      /* …and this build opened again on a save of its own form that says more course than it has: the notice that
         offers to go on with this version, and the one that offers the way back from that */
      await seed({ ...SAVED, v: FORM, course: { A1: 9999 } });
      await page.goto(L.base + '?browser&state=more');
      await ready(page, 250);
      ok(/Hay una versión más nueva de la app/.test(await noteNow()), 'a save that says more course than this build has should be said on the week path as a newer build\'s', await noteNow());
      await page.goto(L.base + '?browser&state=more-again');
      await ready(page, 250);
      ok(/Esta versión no guarda tu progreso/.test(await noteNow()) && /Seguir acá/.test(await noteNow()), 'opened again on such a save, the week path should say that this version does not save it and offer to go on', await noteNow());
      await look('Shell', 'Shell (opened again on a save with more course)');
      ok(await page.evaluate(() => window.gnApp.takeOver()), 'going on with this version should be done');
      await page.waitForTimeout(500);
      ok(/Seguís con esta versión/.test(await noteNow()) && /Deshacer/.test(await noteNow()), 'going on with this version should leave a way back on the week path', await noteNow());
      await look('Shell', 'Shell (going on with this version)');
      await seed(SAVED);
      await page.goto(L.base + '?browser&state=pasted');
      await ready(page, 250);
      const code = 'EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: SAMPLE.plan, done: { a1u01d1: FULL } })).toString('base64');
      ok(await page.evaluate((c) => window.gnApp.importProgress(c), code), 'a progress code should be taken');
      await page.waitForTimeout(500);
      ok(/Progreso reemplazado/.test(await noteNow()) && /Deshacer/.test(await noteNow()), 'a paste should leave a way back on the week path', await noteNow());
      await look('Shell', 'Shell (a progress code just used)');
      await seed(SAVED, Date.now() - 8 * 864e5);
      await page.goto(L.base + '?state=week');
      await ready(page, 250);
      ok(/Safari puede borrar tu progreso/.test(await noteNow()), 'a tab kept for more than a week in Safari should say what Safari does', await noteNow());
      await look('Shell', 'Shell (Safari, a week on)');
      await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
      /* the later screens held back: the note after a moment; then refused: the note that says so, with its two ways on */
      let hold = true;
      let fail = false;
      let release = () => {};
      await page.route('**/assets/screens-more.js', async (route) => { if (fail) return route.abort(); if (hold) await new Promise((r) => { release = r; }); return route.continue().catch(() => {}); });
      await page.goto(L.base + '?gntest&screen=Main&state=wait' + address(SAMPLE));
      await ready(page, 200);
      await page.locator('#gn-stage nav a').filter({ hasText: 'Progreso' }).first().click();
      await page.waitForTimeout(700);
      ok(/Cargando…/.test(await noteNow()), 'a screen of the later file asked for before it is in should get the waiting note', await noteNow());
      await look('Shell', 'Shell (a later screen on its way)');
      /* still on its way a few seconds later: the note offers the way back */
      await page.waitForTimeout(4700);
      ok((await page.locator('#gn-stage button').filter({ hasText: 'Volver' }).count()) === 1 && (await page.locator('#gn-stage button').filter({ hasText: 'Intentá de nuevo' }).count()) === 0, 'after a few seconds of waiting the note should offer the way back', await noteNow());
      await look('Shell', 'Shell (a later screen on its way, the way back offered)');
      hold = false;
      release();
      await page.waitForFunction(() => { const el = document.querySelector('#gn-stage .sc-host .sc-host'); return !!el && el.getAttribute('data-sc-name') === 'Progress'; }, null, { timeout: 8000 }).catch(() => {});
      ok((await screenName(page)) === 'Progress', 'once the later file is in, the screen that was asked for should show', await screenName(page));
      fail = true;
      ctx.__offline = true;
      await page.goto(L.base + '?gntest&screen=Main&state=fail' + address(SAMPLE));
      await ready(page, 400);
      await page.locator('#gn-stage nav a').filter({ hasText: 'Progreso' }).first().click();
      await page.waitForTimeout(500);
      ok(/No llegó esta parte de la app/.test(await noteNow()) && (await page.locator('#gn-stage button').filter({ hasText: 'Intentá de nuevo' }).count()) === 1, 'when the later file cannot be fetched the shell should say so and offer to try again', await noteNow());
      await look('Shell', 'Shell (the later screens could not be fetched)');
      fail = false;
      await page.locator('#gn-stage button').filter({ hasText: 'Intentá de nuevo' }).first().click();
      await page.waitForFunction(() => { const el = document.querySelector('#gn-stage .sc-host .sc-host'); return !!el && el.getAttribute('data-sc-name') === 'Progress'; }, null, { timeout: 8000 }).catch(() => {});
      ok((await screenName(page)) === 'Progress', 'trying again should bring the screen', await screenName(page));
      ctx.__offline = false;
      await page.unroute('**/assets/screens-more.js');
      logs.splice(0, logs.length, ...logs.filter((l) => !/Failed to load resource/.test(l)));
    }
    for (const scr of SCREENS) {
      for (const [label, extra] of [['fresh', ''], ['part way', address(SAMPLE)]].concat(SAMPLE2 ? [[FAR, address(SAMPLE2)]] : [])) {
        await page.goto(L.base + '?gntest&screen=' + scr + extra);
        await ready(page, 250);
        const lg = await page.evaluate(LANG, scr);
        await look(scr, `${scr} (${label})`);
        if (label !== 'fresh') ok(lg.gn > 0 || (await page.evaluate((s) => !/[ãẽĩõũỹ]|g̃/i.test(document.querySelector('#gn-stage .sc-host[data-sc-name="' + s + '"]').textContent), scr)), `${scr}: a screen that shows Guarani should mark it lang="gn"`, JSON.stringify(lg));
      }
    }
    /* the states of the week path and the screens round it that the three learners above never reach, looked at like the
       others (frame, taps, cut text, fonts, languages): a learner back after ten days, behind the plan, with more to
       review than a day's sitting holds (the greeting on the week path, the notebook's sitting, Progreso's way to make
       the plan again, the goal screen on a plan that exists), and a learner at the end of the written path (the practice
       links on the week path and on a sealed day, the first mini exam on the tab, and under way). Each must be a state
       not seen before, and say what makes it one */
    {
      const more = await page.evaluate(() => {
        const C = window.gnCourse;
        C.setLevel('A1');
        const ready = C.sessions().filter((s) => s.ready);
        const drills = [];
        ready.filter((s) => s.unit === 1 && s.kind !== 'test').forEach((s) => (C.day(s.id).grammar.drill || []).forEach((x) => { const it = typeof x === 'string' ? C.item(x) : x; if (it && it.kind === 'choice' && drills.length < 12) drills.push({ src: it.id, wrong: C.plain(it.options[it.answer % it.options.length]) }); }));
        const reviews = ready.filter((s) => s.kind === 'review');
        return { grammar: C.area('grammar').es, three: C.units().slice(0, 3).map((u) => ({ days: ready.filter((s) => s.unit === u.n && s.kind !== 'test').map((s) => s.id), test: (ready.filter((s) => s.unit === u.n && s.kind === 'test')[0] || {}).id, grammar: (u.test || []).filter((x) => ((typeof x === 'string' ? C.item(x) : x) || {}).area === 'grammar').length })), drills, week1: ready.filter((s) => s.unit === 1 && s.kind !== 'test').map((s) => s.id), all: ready.filter((s) => s.kind !== 'test').map((s) => s.id), tests: ready.filter((s) => s.kind === 'test').map((s) => s.id), last: ready.reduce((m, s) => Math.max(m, s.unit), 0), lastReview: reviews.length ? reviews[reviews.length - 1].id : '', mini: (C.minis('A1')[0] || {}).ready === true, minis: C.minis('A1').filter((x) => x.ready).map((x) => x.id) };
      });
      const result = (id) => ({ id, score: 18, of: 20, used: 700, areas: { vocab: { right: 5, of: 6 }, grammar: { right: 7, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 3, of: 3 } }, at: Date.now() - 864e5 });
      const fill = (ids) => { const d = {}; ids.forEach((id) => { d[id] = FULL; }); return d; };
      const BACK = { level: 'A1', plan: { start: day(-20), target: day(40), pace: 'fit', minutes: 15 }, done: fill(more.week1), tests: { a1u01t: result('a1u01t') }, m: more.drills.map((x, k) => ({ src: x.src, wrong: x.wrong, at: Date.now() - (11 + k) * 864e5, step: 0, due: day(-9) })), seen: [day(-12), day(-11), day(-10)] };
      const tests = {};
      more.tests.forEach((id) => { tests[id] = result(id); });
      const END = { level: 'A1', plan: { start: day(-7 * more.last), target: null, pace: 'fit', minutes: 30 }, done: fill(more.all), tests, seen: [day(-2), day(-1)] };
      /* Two states a re-test found cut or broken, each with its own measure (the fifth entry: what is wrong, or '').
         Progreso behind the plan, where the offer to make the plan again is one more row in a list that had no room for
         one: nothing of the list may lie below its fold (the «lo usé» chips used to end up under the «Tu progreso» row,
         with nothing to say the list scrolled); worst with a weak area, whose next step takes two lines. And the week
         path's closed card with a review of two figures: the Cuaderno tile's text stays on two lines («12 hoy»; «12
         para hoy» broke into three, pressed against the tile's border) */
      const listFits = () => {
        const host = document.querySelector('#gn-stage .sc-host[data-sc-name="Progress"]');
        const list = host && [...host.querySelectorAll('div')].filter((d) => /auto|scroll/.test(getComputedStyle(d).overflowY))[0];
        if (!list) return 'no scrolling list found';
        const box = list.getBoundingClientRect();
        const pad = parseFloat(getComputedStyle(list).paddingBottom) || 0;
        const under = [...list.querySelectorAll('a, button')].filter((c) => c.getBoundingClientRect().bottom > box.bottom + 0.5).map((c) => (c.getAttribute('aria-label') || c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 24));
        const over = list.scrollHeight - list.clientHeight;
        return under.length || over > pad ? `the list is ${over} px longer than its ${list.clientHeight} px` + (under.length ? ', below the fold: ' + under.join(', ') : '') : '';
      };
      /* the four doors of the card where the written path ends (the notebook and the three practice sections, in one
         row): each word of each door on one line, and inside its door */
      const tileFits = () => {
        const tiles = [...document.querySelectorAll('#gn-stage [role="group"][aria-label="Mientras tanto"] a')];
        if (tiles.length !== 4 || tiles[0].getAttribute('href') !== 'Notebook.dc.html') return 'the four doors of the card were not found (' + tiles.length + ')';
        const wrong = [];
        tiles.forEach((tile) => {
          const box = tile.getBoundingClientRect();
          const k = box.height / tile.offsetHeight;
          [...tile.querySelectorAll('span')].forEach((sp) => {
            const r = sp.getBoundingClientRect();
            const px = parseFloat(getComputedStyle(sp).fontSize);
            if (r.height / k > px * 1.5) wrong.push(`«${sp.innerText.replace(/\s+/g, ' / ')}» takes ${(r.height / k).toFixed(1)} px at ${px} px: more than a line`);
            if (r.left < box.left + 2 * k - 0.5 || r.right > box.right - 2 * k + 0.5) wrong.push(`«${sp.innerText}» is ${(r.width / k).toFixed(1)} px wide in a door of ${(box.width / k).toFixed(1)} px`);
          });
        });
        return wrong.join('; ');
      };
      const WEAK = Object.assign({}, BACK, { tests: { a1u01t: Object.assign(result('a1u01t'), { score: 14, areas: { vocab: { right: 3, of: 6 }, grammar: { right: 7, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 1, of: 3 } } }) } });
      const LATE = Object.assign({}, WEAK, { plan: { start: day(-80), target: day(-3), pace: 'fit', minutes: 15 } });
      /* the weak area's step when the session in use is a week test (the second week's days done, its test next): the
         button leads to the test's own page and says so, «A la prueba», where «Practicar» had no lesson to open */
      const ATTEST = more.three[1] && more.three[1].test ? Object.assign({}, WEAK, { done: fill(more.week1.concat(more.three[1].days)) }) : null;
      /* the weak area's step at its longest: three week tests taken with half of the grammar right in each, so its
         title takes two lines («Gramática: 12 de 24,» and «bajo la línea») and the line under it two more, behind the
         plan (a state only while a fourth week is written: else the learner is up to date with what is written) */
      const half = { right: more.three.reduce((n, u) => n + Math.floor(u.grammar / 2), 0), of: more.three.reduce((n, u) => n + u.grammar, 0) };
      const GRAM = more.last > 3 && more.three.every((u) => u.test && u.grammar > 0) ? Object.assign({}, BACK, { plan: { start: day(-40), target: day(3), pace: 'fit', minutes: 15 }, done: fill(more.three.reduce((a, u) => a.concat(u.days), [])), tests: Object.fromEntries(more.three.map((u) => [u.test, Object.assign(result(u.test), { score: 15, areas: { vocab: { right: 5, of: 6 }, grammar: { right: Math.floor(u.grammar / 2), of: u.grammar }, reading: { right: 3, of: 3 }, listening: { right: 3, of: 3 } } })])) }) : null;
      const LONG = Object.assign({}, END, { m: more.drills.map((x, k) => ({ src: x.src, wrong: x.wrong, at: Date.now() - (20 + k) * 864e5, step: 0, due: day(-14) })), seen: [day(-16), day(-15)] });
      /* On time, and the level grew after the plan was made (the plan remembers it: `more`): where the new sessions
         end past the days kept for the level exam, Progreso offers the plan again in a quiet row that says which
         units arrived. One row more in the same list, with a weak area: the last written unit alone («Se abrió la
         unidad N.»), and every unit after the first, whose line takes two («Se abrieron las unidades 2 a N.») */
      const grewOver = 7 * (more.last - 1);
      const GREW1 = more.last > 2 ? Object.assign({}, WEAK, { plan: { start: day(-7), target: day(grewOver), pace: 'fit', minutes: 15, more: [[grewOver, day(0)]] } }) : null;
      const GREW2 = more.last > 2 ? Object.assign({}, WEAK, { plan: { start: day(-9), target: day(4), pace: 'fit', minutes: 15, more: [[7, day(0)]] } }) : null;
      /* the card where the written path ends, at rest: every mini exam that is open taken (with the mission of a
         day sealed today it is looked at further down, with the other states of the mission's row) */
      const REST = Object.assign({}, END, { tests: Object.assign({}, tests, ...more.minis.map((id) => ({ [id]: result(id) }))) });
      const cases = [
        ['Main', 'back after days', BACK, '¡Volviste!'],
        ['Notebook', 'back after days', BACK, 'Hay 12 esperando'],
        ['Review', 'back after days', BACK, '1 / 8'],
        ['Progress', 'back after days', BACK, 'Rearmar mi plan', listFits],
        ['Progress', 'behind the plan, a weak area', WEAK, ', bajo la línea', listFits],
        ['Progress', 'past the date, a weak area', LATE, 'fecha pasada', listFits],
        ...(GREW1 ? [['Progress', 'on time, a unit arrived that the date does not hold, a weak area', GREW1, `Se abrió la unidad ${more.last}.Tu plan todavía no la cuenta.`, listFits], ['Progress', 'on time, several units arrived that the date does not hold, a weak area', GREW2, `Se abrieron las unidades 2 a ${more.last}.Tu plan todavía no las cuenta.`, listFits]] : []),
        ...(ATTEST ? [['Progress', 'behind the plan, a weak area, the week test next', ATTEST, 'A la prueba', listFits]] : []),
        ...(GRAM ? [['Progress', 'behind the plan, a weak area whose step takes four lines', GRAM, more.grammar + ': ' + half.right + ' de ' + half.of + ', bajo la línea', listFits]] : []),
        ['Goal', 'a plan that exists', BACK, 'Guardar el plan'],
        ['Main', 'the end of the written path' + (more.mini ? ', the mini exam open' : ''), END, `SEMANA ${more.last} · COMPLETA`, tileFits],
        ...(more.mini ? [['Main', 'the end of the written path, at rest', REST, `SEMANA ${more.last} · COMPLETA`, tileFits]] : []),
        ['Main', 'the end of the written path, a review of two figures', LONG, more.drills.length + ' hoy', tileFits],
        ['Today', 'a sealed day', Object.assign({}, END, { cur: more.lastReview }), '¿Un rato más?'],
      ].concat(more.mini ? [['Progress', 'the mini exam as the next step', END, 'Sigue: Mini examen 1'], ['ExamTab', 'the mini exam open', END, '20 preguntas de las semanas'], ['Exam', 'the mini exam under way', Object.assign({}, END, { set: 'mini1' }), 'MINI EXAMEN 1']] : []);
      let seenNew = 0;
      for (const [scr, label, sample, says, fits] of cases) {
        await page.goto(L.base + '?gntest&screen=' + scr + address(sample));
        await ready(page, 250);
        const said = (await stageText(page)).includes(says);
        const fresh = await look(scr, `${scr} (${label})`);
        ok(said && fresh, `${scr} (${label}): the screen should be in that state (it says «${says}»)`, (await stageText(page)).slice(0, 200));
        if (fits) { const wrong = await page.evaluate(fits); ok(!wrong, `${scr} (${label}): what it shows should fit`, wrong); }
        if (said && fresh) seenNew += 1;
      }
      note(`${seenNew} more states looked at: a learner back after days and behind the plan (with a weak area, and past the date), one on time whose level grew past the date, and one at the end of the written path (the mini exam open, at rest, with a long review)`);
    }
    /* the states that finding one's way and the words asked back add (see wayStates), looked at like the others; each
       must be a state not seen before */
    {
      const ways = await wayStates(page);
      let seenNew = 0;
      for (const st of ways) {
        const wrong = await enterWay(page, L.base, st);
        const fresh = await look(st.scr, `${st.scr} (${st.label})`);
        ok(!wrong && fresh, `${st.scr} (${st.label}): the screen should be in that state, one not seen before`, wrong || 'a state already looked at');
        if (!wrong && fresh) seenNew += 1;
      }
      if (ways.length) note(`${seenNew} more states looked at: the week path by its arrows and its callout's names, the level's map, the notebook's «Mis palabras» and «Reglas», a rule looked up, the words asked back`);
    }
    /* a week test left part way: its cross asks first (a sheet), and the system's back, which presses it, does too */
    {
      await page.goto(L.base + '?gntest&screen=Exam&set=test' + address(SAMPLE));
      await ready(page, 250);
      await page.locator('#gn-stage button[aria-pressed]').first().click();
      await page.locator('#gn-stage a[aria-label="Salir de la prueba de la semana"]').click();
      await page.waitForTimeout(450);
      const asks = await page.evaluate(() => { const d = document.querySelector('#gn-stage [role="dialog"]'); return d ? d.innerText.replace(/\s+/g, ' ').trim() : ''; });
      const fresh = await look('Exam', 'Exam (a week test left part way)');
      ok(/¿Salir de la prueba\?/.test(asks) && /Seguir con la prueba/.test(asks) && /Salir sin guardar/.test(asks) && fresh, 'a week test left part way should ask first, in a sheet of its own', asks.slice(0, 200));
    }
    /* ---------- saying it yourself, and the good moments: the states these screens gained ----------
       The drill's «Decir» round (a phrase asked, shown, at its second go, the round's last page) and a right answer's
       sheet (folded, with the other reasons open, with «Avisar» answered), on the first written day and where the
       course's text is longest; the day with the round still to do, and sealed today (every written day, its mission
       open with the place that makes the longest line and two mistakes waiting; the review day that closes its unit;
       the mission used; a phrase that could not be copied); Progreso's log counted, «Acerca de», its licences, and the
       page that asks before erasing (as it opens, the code copied, the code to copy by hand); the first thread woven
       on its sheet; the week test's result with the unit whole (every written unit, and its sheet); the week path with the
       mission's row (a day next, a review due as well, the week test next, the end of the written path), the callout
       still on its floor; «Avisar» on the review and on the exam's result. Each is looked at as the other states are
       (frame, taps, cut text, faces, languages, headings), and then on the small phone (375x667, where the top 42 px
       of the design give way): nothing a learner sees may be cut by the screen's edge. What exists is taken from the
       course: the days, the units, the longest question, phrase and mission. */
    {
      const t0 = Date.now();
      const smallCtx = await phone(browser, 375, 667, { label: 'screens, the small phone', reducedMotion: 'reduce' });
      const sp = await smallCtx.newPage();
      watch(sp, logs);
      const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const whole = (t) => new RegExp('^\\s*' + escRe(t) + '\\s*$');
      const tapOn = (what, wait = 450) => async (pg) => {
        const loc = what && what.sel ? pg.locator(what.sel).first() : what && what.aria ? pg.locator(`#gn-stage [aria-label="${what.aria}"]`).first() : pg.locator('#gn-stage').locator('button, a').filter({ hasText: what }).first();
        await loc.click({ timeout: 5000 });
        await pg.waitForTimeout(wait);
      };
      /* what the phone does with a text handed to it: 'copy' (a clipboard that takes it) or 'none' (no share menu, and
         the clipboard refuses: the screen must show the text) */
      const hand = (how) => (pg) => pg.evaluate((how) => {
        Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => (how === 'copy' ? Promise.resolve() : Promise.reject(new Error('no clipboard here'))) } });
      }, how);
      /* A question that is heard (a week test's «Escucha») keeps its replies shut until its clip was played once or its
         line was opened to read. Where the screen has the round button «Escuchar el audio» and the reply is shut, the
         question's sound is given time to settle, the round button is tapped, and the reply is waited for: it opens
         at once where there is no clip to play (the line opens to be read), at the clip's end where there is one */
      const LOADING = 'Reloj en pausa: cargando el audio';
      const settle = async (pg) => { await pg.waitForFunction((say) => !document.querySelector('#gn-stage').textContent.includes(say), LOADING, { timeout: 25000 }).catch(() => {}); await pg.waitForTimeout(250); };
      const hearIt = async (pg, reply) => {
        const player = pg.locator('#gn-stage [aria-label="Escuchar el audio"]').first();
        if (!(await player.count()) || !(await reply.count()) || !(await reply.isDisabled().catch(() => false))) return;
        await settle(pg);
        if (!(await player.isDisabled().catch(() => true))) await player.click({ timeout: 5000 }).catch(() => {});
        for (let k = 0; k < 80 && (await reply.isDisabled().catch(() => false)); k++) await pg.waitForTimeout(250);
      };
      const answerIt = (it, right) => async (pg) => {
        if (it.kind === 'choice') {
          const k = right ? it.answer : (it.answer % it.options.length) + 1;
          const reply = new RegExp('^\\s*' + k + '\\s*' + escRe(it.options[k - 1]) + '\\s*$');
          await hearIt(pg, pg.locator('#gn-stage').locator('button, a').filter({ hasText: reply }).first());
          await tapOn(reply, 250)(pg);
        } else for (const t of it.tiles) await tapOn({ sel: `#gn-stage button[aria-label="${t}"]` }, 180)(pg);
      };
      await page.goto(L.base + '?gntest&screen=Main');
      await ready(page, 200);
      const W = await page.evaluate(() => {
        const C = window.gnCourse;
        C.setLevel('A1');
        const all = C.sessions();
        const ready = all.filter((s) => s.ready);
        const item = (x) => { const it = typeof x === 'string' ? C.item(x) : x; return { id: it.id, kind: it.kind, answer: it.answer, options: (it.options || []).map((o) => C.plain(o)), tiles: (it.tiles || []).map((t) => C.plain(t)), long: C.plain(it.q || '').length + (Array.isArray(it.why) ? it.why : []).reduce((n, w) => n + C.plain(w || '').length, 0) }; };
        const days = ready.filter((s) => s.kind !== 'test').map((s) => {
          const d = C.day(s.id);
          const says = C.sayings(s.id);
          const m = C.mission(s.id, { where: ['calle'] });
          const before = ready.slice(0, ready.findIndex((x) => x.id === s.id));
          return { id: s.id, unit: s.unit, day: s.day, kind: s.kind, drill: d.grammar.drill.map(item), exam: d.grammar.exam.map(item), says: says.length, sayLong: says.reduce((n, x) => Math.max(n, C.plain(x.gn).length + C.plain(x.es).length), 0), mission: m ? C.plain(m.gn).length + C.plain(m.es).length : 0, spell: (d.words && d.words.spell ? d.words.spell : []).length, before: before.filter((x) => x.kind !== 'test').map((x) => x.id), tests: before.filter((x) => x.kind === 'test').map((x) => x.id) };
        });
        const units = C.units().map((u) => u.n).filter((n) => all.filter((s) => s.unit === n).every((s) => s.ready));
        return { days, of: C.units().length, minis: C.minis('A1').filter((x) => x.ready).map((x) => ({ id: x.id, n: x.n })), units: units.map((n) => ({ n, last: all.filter((s) => s.unit === n && s.kind === 'review')[0].id, test: all.filter((s) => s.unit === n && s.kind === 'test')[0].id })) };
      });
      const result = (id) => ({ id, score: 18, of: 20, used: 700, areas: { vocab: { right: 5, of: 6 }, grammar: { right: 7, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 3, of: 3 } }, at: Date.now() - 864e5 });
      const SAID = { g: 3, k: 1, r: 1, say: 1 };
      /* …and every word of the day's list written in its lesson (kn), so that the sealed day's sentence is at its longest */
      const saidOf = (d) => Object.assign({}, SAID, d.spell ? { kn: d.spell } : {});
      const WHERE = { why: ['familia'], work: null, where: ['calle'], understand: 3, speak: 1 };
      /* a learner who has done everything before a day, and of that day what `own` says */
      const upTo = (d, own, more) => {
        const done = {};
        d.before.forEach((id) => { done[id] = FULL; });
        done[d.id] = own;
        const tests = {};
        d.tests.forEach((id) => { tests[id] = result(id); });
        return Object.assign({ level: 'A1', plan: { start: day(-(d.before.length + d.tests.length)), target: null, pace: 'fit', minutes: 30 }, done, tests, cur: d.id }, more || {});
      };
      const sealedNow = (d, more) => upTo(d, saidOf(d), Object.assign({ sealed: { id: d.id, on: day(0) }, profile: WHERE }, more || {}));
      /* the same learner on the week path: no day held open */
      const onPath = (st) => { const o = Object.assign({}, st); delete o.cur; return o; };
      const byId = (id) => W.days.filter((d) => d.id === id)[0];
      const most = (list, f) => list.reduce((a, b) => (f(b) > f(a) ? b : a), list[0]);
      let n = 0;
      let cutAll = 0;
      /* one state: reached on the 390x844 phone and looked at, then reached again on the small phone and measured.
         `inside` marks a state of a view that has no heading of its own (a running part of the level exam, where a
         sheet's <h2> is the first heading there is): what the headings rule finds in it is reported with the states
         reached inside a screen, as the crawl's and the walk's are, not with the screens as they open. A question
         page of an exam has no <h1> on purpose (the shell gives the focus to a page's <h1> after a tap that takes
         its own control away: there every tap would say the title again), so the report is all the rule can be
         for it. What can still be wrong in such a state is an error, here: a heading of the page itself that is
         not an <h1> first, or a sheet that is up without a heading of its own to start on (the heading that takes
         the focus when the sheet opens) */
      const seeState = async (scr, label, url, steps, says, fits, inside) => {
        /* url: the address, or { url, until } for a page that is not waited for to its last file (a sound file that
           a check holds back keeps the page's `load` from coming) */
        const reach = async (pg) => { await pg.goto(L.base + (url.url || url), url.until ? { waitUntil: url.until } : {}); await ready(pg, 250); for (const st of steps || []) await st(pg); await pg.waitForTimeout(150); };
        let t = '';
        try { await reach(page); t = await stageText(page); } catch (e) { ok(false, `${scr} (${label}): the state should be reached`, String(e.message).split('\n')[0]); return; }
        const said = says instanceof RegExp ? says.test(t) : t.includes(says);
        ok(said && (await screenName(page)) === scr, `${scr} (${label}): the screen should be in that state (it says «${says}»)`, t.slice(0, 240));
        await look(scr, inside ? `${scr} → ${label}` : `${scr} (${label})`);
        if (inside) {
          const hs = await page.evaluate(HEADS_APART, scr);
          ok(!!hs && (!hs.page.length || hs.page[0] === 'h1') && hs.sheets.every((list) => /^h[1-3]$/.test(list[0] || '')), `${scr} (${label}): a state with no heading of its own may show no heading but an <h1> first, and a sheet that is up starts on its own heading`, JSON.stringify(hs));
        }
        if (fits) { const wrong = await page.evaluate(fits); ok(!wrong, `${scr} (${label}): what it shows should fit`, wrong); }
        const slug = (scr + '-' + label).replace(/[^\w]+/g, '_').slice(0, 70);
        await shot(page, 'new-' + slug);
        try { await reach(sp); } catch (e) { ok(false, `${scr} (${label}) at 375x667: the state should be reached`, String(e.message).split('\n')[0]); return; }
        /* an open sheet's scrim (the transparent button just before the dialog, which the app presses for «back»)
           covers the screen from its very top: nothing of it is drawn, and its top edge lies in the zone a short
           phone leaves out. It is the one thing let through here, by its name and only at the top; the sheet itself
           and everything on it is measured like the rest */
        const scrim = await sp.evaluate(() => [...document.querySelectorAll('#gn-stage [role="dialog"][aria-modal="true"]')].map((d) => d.previousElementSibling).filter((b) => b && b.tagName === 'BUTTON' && !b.textContent.trim() && !b.querySelector('svg, img')).map((b) => 'button "' + (b.getAttribute('aria-label') || '').slice(0, 32) + '" cut off at the top by '));
        const cut = (await sp.evaluate(CUT, [375, 667])).filter((c) => !scrim.some((x) => c.startsWith(x) && !/, /.test(c.slice(x.length))));
        cutAll += cut.length;
        ok(cut.length === 0, `${scr} (${label}) at 375x667: nothing a learner sees may be cut off by the screen's edge`, cut.slice(0, 6).join(' ; '));
        await shot(sp, 'new-' + slug + '-375x667');
        n += 1;
      };
      const D1 = W.days[0];
      const hook = (scr, sample) => '?gntest&screen=' + scr + address(sample);

      /* the drill: a right answer's sheet, on the first day and on the choice with the most to read (question and
         reasons); the button to go on must end above the phone's own bar with everything open */
      const sheetFits = () => {
        const a = [...document.querySelectorAll('#gn-stage a[href="Today.dc.html"]')].filter((x) => /Siguiente|Terminar la práctica/.test(x.textContent)).pop();
        if (!a) return 'no button to go on';
        const host = document.querySelector('#gn-stage > .sc-host');
        const k = host.getBoundingClientRect().height / 844;
        const r = a.getBoundingClientRect();
        const top = (r.top - host.getBoundingClientRect().top) / k;
        const bottom = (r.bottom - host.getBoundingClientRect().top) / k;
        return bottom > 844 - 34 + 0.5 || top < 50 ? `the button to go on spans ${top.toFixed(1)}…${bottom.toFixed(1)} of the 844` : '';
      };
      const longest = most(W.days, (d) => Math.max(...d.drill.filter((it) => it.kind === 'choice').map((it) => it.long)));
      const longAt = longest.drill.findIndex((it) => it.kind === 'choice' && it.long === Math.max(...longest.drill.filter((x) => x.kind === 'choice').map((x) => x.long)));
      for (const [d, at, tag] of [[D1, 0, 'the first day'], [longest, longAt, 'the longest question, ' + longest.drill[longAt].id]]) {
        const url = hook('Drill', upTo(d, { g: 1 }));
        const walk = [];
        for (let i = 0; i < at; i++) walk.push(answerIt(d.drill[i], true), tapOn('Respondé', 300), tapOn('Siguiente', 350));
        const right = walk.concat([answerIt(d.drill[at], true), tapOn('Respondé', 400)]);
        await seeState('Drill', `a right answer, ${tag}`, url, right, 'Por qué es esta', sheetFits);
        await seeState('Drill', `a right answer, the other reasons open, ${tag}`, url, right.concat([tapOn('Ver por qué las otras no', 300)]), 'Por qué cada opción', sheetFits);
        await seeState('Drill', `a right answer, «Avisar» with the line to copy by hand, ${tag}`, url, right.concat([tapOn('Ver por qué las otras no', 300), hand('none'), tapOn('¿Algo raro? Avisar', 450)]), 'No se pudo copiar', sheetFits);
        await seeState('Drill', `a wrong answer, «Avisar» copied, ${tag}`, url, walk.concat([answerIt(d.drill[at], false), tapOn('Respondé', 400), hand('copy'), tapOn('¿Algo raro? Avisar', 450)]), 'Copiado. Pegalo en un mensaje', sheetFits);
      }
      /* the day's page while its lessons are open: its column must not run past its box, and its foot («Terminá las
         tres lecciones…») must end above the phone's own bar. Its kicker says about how long the day's three lessons
         take (the engine's reckoning for the day the address holds open), and says it on one line: a second line
         would push everything under it down */
      const dayFits = () => {
        const host = document.querySelector('#gn-stage .sc-host[data-sc-name="Today"]');
        const col = host && [...host.querySelectorAll('div')].filter((d) => /auto|scroll/.test(getComputedStyle(d).overflowY))[0];
        const strip = host && [...host.querySelectorAll('div')].filter((d) => !d.querySelector('div') && /^Terminá las tres lecciones/.test(d.textContent.trim()))[0];
        if (!col || !strip) return 'no column or no foot found';
        const kick = [...host.querySelectorAll('div')].filter((d) => !d.querySelector('div') && /^(HOY|SIGUIENTE) · /.test(d.textContent.trim()))[0];
        const mins = window.gnCourse.dayMinutes(new URLSearchParams(location.search).get('cur'));
        if (!kick || !(mins > 0) || !kick.textContent.trim().endsWith(' · TRES LECCIONES · UNOS ' + mins + ' MIN')) return `the kicker should say the day's minutes (${mins}): «${kick ? kick.textContent.trim() : ''}»`;
        const range = document.createRange();
        range.selectNodeContents(kick);
        const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
        if (lines !== 1) return `the kicker «${kick.textContent.trim()}» takes ${lines} lines`;
        const box = document.querySelector('#gn-stage > .sc-host').getBoundingClientRect();
        const bottom = (strip.parentElement.getBoundingClientRect().bottom - box.top) / (box.height / 844);
        return col.scrollHeight > col.clientHeight || bottom > 844 - 34 + 0.5 ? `the day's column is ${col.scrollHeight - col.clientHeight} px longer than its box, and its foot ends at ${bottom.toFixed(1)} of the 844 (810 are the screen's)` : '';
      };
      /* the rule left on its second page (the first written day whose rule has two): the day's page offers to go on
         with it, in the button that began it, and the page fits as it did. The state is reached as a learner reaches
         it (the rule opened, «Siguiente», the cross) and not put in the address: whose page the button goes by is
         the engine's to keep, and a page in the address would be taken on trust */
      const paged = await page.evaluate((ids) => ids.filter((id) => ((window.gnCourse.day(id).grammar || {}).points || []).length > 1)[0] || null, W.days.map((d) => d.id));
      if (paged) await seeState('Today', `the rule left on its second page, ${paged}`, hook('Today', upTo(byId(paged), {})), [tapOn('Empezar con la regla', 500), tapOn('Siguiente:', 450), tapOn({ aria: 'Cerrar la lección' }, 500)], 'Seguir con la regla', dayFits);
      /* the «Decir» round: on the first day, and on the day whose phrase is the longest */
      const wordy = most(W.days.filter((d) => d.says > 0), (d) => d.sayLong);
      for (const [d, tag] of [[D1, 'the first day']].concat(wordy && wordy.id !== D1.id ? [[wordy, 'the longest phrase, ' + wordy.id]] : [])) {
        if (!d.says) continue;
        const url = hook('Today', upTo(d, { g: 2 }));
        const open = [tapOn('Antes, decilo vos', 600)];
        const show = tapOn('Ver cómo se dice', 350);
        await seeState('Today', `the round still to do, ${tag}`, url, [], 'Antes, decilo vos', dayFits);
        await seeState('Drill', `the «Decir» round, a phrase asked, ${tag}`, url, open, 'Decilo en guaraní, en voz alta');
        await seeState('Drill', `the «Decir» round, the phrase shown, ${tag}`, url, open.concat([show]), 'ASÍ SE DICE');
        const rest = [];
        for (let i = 1; i < d.says; i++) rest.push(show, tapOn(whole('Me salió'), 350));
        await seeState('Drill', `the «Decir» round, a phrase once more, ${tag}`, url, open.concat([show, tapOn(whole('No me salió'), 350)], rest), 'Una vez más');
        await seeState('Drill', `the «Decir» round, its last page, ${tag}`, url, open.concat([show, tapOn(whole('No me salió'), 350)], rest, [show, tapOn(whole('Casi'), 400)]), '¡Lo dijiste vos!');
      }

      /* the day sealed today: every written day, with the place whose line is the longest and two of its mistakes
         due tomorrow; the foot must end above the phone's own bar */
      const footFits = () => {
        const host = document.querySelector('#gn-stage > .sc-host');
        const box = host.getBoundingClientRect();
        const k = box.height / 844;
        const low = [...host.querySelectorAll('a, button, [role="status"], [role="img"]')].filter((el) => el.getBoundingClientRect().width > 0).map((el) => ({ what: (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 28), bottom: (el.getBoundingClientRect().bottom - box.top) / k })).filter((x) => x.bottom > 844 - 34 + 0.5);
        return low.length ? 'under the line the phone keeps for its own bar (810): ' + low.map((x) => `«${x.what}» ends at ${x.bottom.toFixed(1)}`).join(', ') : '';
      };
      /* Every written day has a mission. A study day has three phrases to say or more (the build refuses a written
         study day with fewer) and a review day takes its phrases from its week's study days, and the mission is one
         of them. So the page of a day sealed today must name its mission whatever the engine answers when it is
         asked for one: a day that lost its mission fails here, and is not passed over as a day that never had one. */
      for (const d of W.days) {
        const two = d.drill.slice(0, 2).map((it) => ({ src: it.id, wrong: 'x', at: Date.now(), step: 0, due: day(1) }));
        await seeState('Today', `sealed today, with its mission, ${d.id}`, hook('Today', sealedNow(d, { m: two })), [], 'MISIÓN DE HOY', footFits);
      }
      for (const u of W.units) {
        const d = byId(u.last);
        const st = sealedNow(d);
        st.tests[u.test] = result(u.test);
        await seeState('Today', `sealed today, the day that closes unit ${u.n}`, hook('Today', st), [], '¡Unidad ' + u.n + ' completa! Tejiste el pétalo', footFits);
      }
      const told = most(W.days, (d) => d.mission);
      if (told.mission) {
        await seeState('Today', `sealed three days ago, the mission still open, ${told.id}`, hook('Today', upTo(told, saidOf(told), { sealed: { id: told.id, on: day(-3) }, profile: WHERE })), [], 'MISIÓN DEL DÍA ' + told.day, footFits);
        /* marked today, the page offers the way back («Deshacer», beside «Lo usaste»); marked on an earlier day, it does not */
        await seeState('Today', `the mission used today, with the way back, ${told.id}`, hook('Today', sealedNow(told, { used: { log: [{ w: 'calle', d: day(0), s: told.id }], more: 0 } })), [], 'Deshacer', footFits);
        await seeState('Today', `the mission used on an earlier day, ${told.id}`, hook('Today', upTo(told, saidOf(told), { sealed: { id: told.id, on: day(-3) }, profile: WHERE, used: { log: [{ w: 'calle', d: day(-2), s: told.id }], more: 0 } })), [], 'Lo usaste', () => ([...document.querySelectorAll('#gn-stage button')].some((b) => b.textContent.trim() === 'Deshacer' && b.getBoundingClientRect().width > 0) ? 'the way back is offered for a mission marked on an earlier day' : ''));
        await seeState('Today', `the mission taken back, ${told.id}`, hook('Today', sealedNow(told, { used: { log: [{ w: 'calle', d: day(0), s: told.id }], more: 0 } })), [tapOn(whole('Deshacer'), 400)], 'MISIÓN DE HOY', footFits);
        await seeState('Today', `the mission's phrase could not be copied, ${told.id}`, hook('Today', sealedNow(told)), [hand('none'), tapOn(whole('Copiar'), 400)], 'No se pudo copiar sola', footFits);
        await seeState('Today', `the mission's phrase copied, ${told.id}`, hook('Today', sealedNow(told)), [hand('copy'), tapOn(whole('Copiar'), 300)], 'Copiada', footFits);
      }

      /* the week path with the mission's row: the callout keeps its floor, 4 px above the week-test node, the
         mission's door is 44 px, and every day of the week on show keeps its name beside the taller callout: on the
         path, at the callout's foot, or as the callout's own title, and no label is drawn under it. The card where
         the written path ends is measured the same way (`true` for it): there the mission's row is drawn only
         where it costs no day its name, so the door is measured when it is there, and the names either way */
      const namedFits = (ends) => {
        const C = window.gnCourse;
        const node = document.querySelector('#gn-stage a[href="WeekTest.dc.html"][aria-label^="Día 7"]');
        const path = node && node.parentElement;
        const card = path && [...path.children].find((el) => el.tagName === 'DIV' && el.style.left === '150px' && el.style.width === '224px');
        if (!node || !card) return 'no callout or no week-test node found';
        const k = path.getBoundingClientRect().height / path.offsetHeight;
        const c = card.getBoundingClientRect();
        const gap = (node.getBoundingClientRect().top - c.bottom) / k;
        const top = (c.top - path.getBoundingClientRect().top) / k;
        if (gap < 3.95 || top < -0.5) return `the callout starts at ${top.toFixed(1)} and ends ${gap.toFixed(1)} px above the week-test node (4 are kept)`;
        const door = card.querySelector('a[aria-label^="Misión de hoy"]');
        const d = door && door.getBoundingClientRect();
        if ((!door && !ends) || (door && (d.width / k < 43.5 || d.height / k < 43.5 || d.left < c.left || d.right > c.right))) return 'the mission\'s door is missing, under 44 px or outside the callout';
        const week = /Semana (\d+) de \d+/.exec(document.querySelector('#gn-stage').textContent || '');
        if (!week) return 'the path does not say which week it shows';
        const text = path.innerText.replace(/\s+/g, ' ');
        const lost = C.sessions().filter((x) => x.unit === +week[1] && x.kind !== 'test' && !text.includes(C.plain(x.title || ''))).map((x) => x.day);
        if (lost.length) return 'no name for day ' + lost.join(', ') + ' of week ' + week[1];
        const under = [...path.children].filter((el) => { const r = el.getBoundingClientRect(); return el.tagName === 'DIV' && !!el.style.maxWidth && r.bottom > c.top + 0.5 && r.top < c.bottom - 0.5 && r.right > c.left; }).length;
        return under ? under + ' labels are drawn under the callout' : '';
      };
      {
        const mid = W.days[Math.min(2, W.days.length - 1)];
        const due = [{ src: D1.drill[0].id, wrong: 'x', at: Date.now() - 864e5, step: 0, due: day(0) }];
        await seeState('Main', `the mission of a day sealed today, ${mid.id}`, hook('Main', onPath(sealedNow(mid))), [], 'Misión de hoy', namedFits);
        await seeState('Main', `the mission, and a review due, ${mid.id}`, hook('Main', onPath(sealedNow(mid, { m: due }))), [], 'Misión de hoy', namedFits);
        const lastOf = W.units.length ? byId(W.units[0].last) : null;
        if (lastOf) await seeState('Main', `the mission, the week test next, ${lastOf.id}`, hook('Main', onPath(sealedNow(lastOf))), [], 'Misión de hoy', namedFits);
        /* where the written path ends the card has no button: the mission's row is drawn where it costs no day its
           name, and where it would (the gold tile of a mini exam that is open takes its room, today) the day's own
           page keeps the mission. Both are looked at: every mini exam taken, and the first one open; what each
           says is asked of the page first, and each must keep the floor and name every day */
        const end = W.days[W.days.length - 1];
        const st = onPath(sealedNow(end));
        W.units.forEach((u) => { st.tests[u.test] = result(u.test); });
        const atRest = Object.assign({}, st, { tests: Object.assign({}, st.tests, ...W.minis.map((m) => ({ [m.id]: result(m.id) }))) });
        const endUnit = Math.max(...W.days.map((d) => d.unit));
        const drawnIn = async (sample) => { await page.goto(L.base + hook('Main', sample)); await ready(page, 250); return (await stageText(page)).includes('Misión de hoy'); };
        const endFits = '(' + namedFits.toString() + ')(true)';
        const restDrawn = await drawnIn(atRest);
        await seeState('Main', `the mission at the end of the written path, ${end.id}` + (restDrawn ? '' : ' (its row has no room: the day\'s page keeps it)'), hook('Main', atRest), [], restDrawn ? 'Misión de hoy' : `SEMANA ${endUnit} · COMPLETA`, endFits);
        if (W.minis.length) {
          const miniDrawn = await drawnIn(st);
          await seeState('Main', `the mission at the end of the written path with a mini exam open, ${end.id}` + (miniDrawn ? '' : ' (its row has no room: the day\'s page keeps it)'), hook('Main', st), [], miniDrawn ? 'Misión de hoy' : 'Mini examen ' + W.minis[0].n, endFits);
        }
      }

      /* Progreso: the log counted in two and three figures; «Acerca de» and its pages */
      {
        const log = W.days.slice(0, 12).map((d) => ({ w: 'familia', d: day(0), s: d.id }));
        const st = Object.assign({}, SAMPLE, { used: { log, more: 345 - log.length } });
        const url = hook('Progress', st);
        await seeState('Progress', 'the log counted', url, [], `esta semana ${log.length} · en total 345`);
        const about = [tapOn(whole('Acerca de'), 500)];
        const ask = about.concat([tapOn('Borrar mi progreso', 450)]);
        await seeState('Progress', '«Acerca de»', url, about, 'Acerca de Epu\'ã');
        await seeState('Progress', '«Acerca de», the licences', url, about.concat([tapOn({ aria: 'Ver el texto de las licencias' }, 900)]), 'SIL');
        await seeState('Progress', 'before erasing', url, ask, '¿Borrar tu progreso?');
        await seeState('Progress', 'before erasing, the code copied', url, ask.concat([hand('copy'), tapOn({ sel: '#gn-stage [role="dialog"] button:has-text("Copiar mi progreso")' }, 450)]), 'Listo, ya está copiado.');
        await seeState('Progress', 'before erasing, the code to copy by hand', url, ask.concat([hand('none'), tapOn({ sel: '#gn-stage [role="dialog"] button:has-text("Copiar mi progreso")' }, 450)]), 'No se pudo copiar solo.');
      }

      /* the first thread woven: the sheet with the level's ñandutí */
      await seeState('Goal', 'the first thread woven', '?gntest&screen=Goal', [tapOn('Siguiente', 400), tapOn(whole('Empezar en A1'), 400), tapOn('Tejé el primer hilo', 1300)], 'Primer hilo tejido');

      /* the week test's result with the unit whole: every written unit, with the most a result carries (a weak
         area's chip, the line about the notebook): nothing of it may lie under a fold; and the sheet that shows the
         ñandutí large with what the unit taught */
      const resultFits = () => {
        const host = document.querySelector('#gn-stage .sc-host[data-sc-name="WeekTest"]');
        const box = host && [...host.querySelectorAll('div')].filter((d) => /auto|scroll/.test(getComputedStyle(d).overflowY))[0];
        if (!box) return 'no scrolling box found';
        return box.scrollHeight > box.clientHeight ? `the result is ${box.scrollHeight - box.clientHeight} px longer than the ${box.clientHeight} px it has` : '';
      };
      for (const u of W.units) {
        const d = byId(u.last);
        const st = upTo(d, FULL, { cur: u.test });
        st.tests[u.test] = Object.assign(result(u.test), { score: 15, areas: { vocab: { right: 5, of: 6 }, grammar: { right: 6, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 1, of: 3 } } });
        await seeState('WeekTest', `unit ${u.n} complete`, hook('WeekTest', st), [], `UNIDAD ${u.n} DE ${W.of} · COMPLETA`, resultFits);
        await seeState('WeekTest', `unit ${u.n} complete, what it taught`, hook('WeekTest', st), [tapOn('Ver lo que ya sabés', 500)], 'YA SABÉS');
      }

      /* «¿Algo raro? Avisar» on the review's answer and on the exam's result, with the line to copy by hand */
      {
        const src = D1.drill.filter((it) => it.kind === 'choice')[0];
        const st = upTo(W.days[Math.min(1, W.days.length - 1)], { g: 1 }, { m: [{ src: src.id, wrong: src.options[src.answer % src.options.length], at: Date.now() - 864e5, step: 0, due: day(0) }] });
        const pick = tapOn(new RegExp('^\\s*\\d+\\s*' + escRe(src.options[src.answer - 1]) + '\\s*$'), 500);
        await seeState('Review', 'an answer explained, «Avisar» with the line to copy by hand', hook('Review', st), [pick, hand('none'), tapOn('¿Algo raro? Avisar', 450)], 'No se pudo copiar');
        await seeState('Review', 'an answer explained, «Avisar» copied', hook('Review', st), [pick, hand('copy'), tapOn('¿Algo raro? Avisar', 450)], 'Copiado. Pegalo en un mensaje');
        const answers = [];
        D1.exam.forEach((it, i) => answers.push(answerIt(it, i !== 0), tapOn(i < D1.exam.length - 1 ? 'Siguiente' : whole('Terminar'), 450)));
        const exam = hook('Exam', upTo(D1, { g: 2 }));
        await seeState('Exam', 'the result, «Avisar» with the line to copy by hand', exam, answers.concat([hand('none'), tapOn({ aria: '¿Algo raro en la pregunta 1? Avisar' }, 450)]), 'No se pudo copiar');
        await seeState('Exam', 'the result, «Avisar» copied', exam, answers.concat([hand('copy'), tapOn({ aria: '¿Algo raro en la pregunta 1? Avisar' }, 450)]), 'Copiado. Pegalo en un mensaje');
      }
      /* ---------- what an independent test of these states found, and what was done ----------
         The round left for later (the questions done, the phrases not said): «Antes, decilo vos» stood on a line of
         its own under «Al examen», and on most days the page's foot was cut by the screen's edge. It now sits in that
         button's row; the page is measured on every written day, with a review row and without, on both phones (a
         measure, not the whole look: 4 pages a day). The week test's result with the unit whole and two weak areas
         or more, where the unit is told in the strip's own size; the same result under the 60 % line, and its sheet;
         the exam's result with «Avisar» answered on its last row, the line to copy in view; and the goal screen after
         the progress was erased, with the notice that offers the way back. */
      {
        const cutDays = [];
        let pages = 0;
        for (const d of W.days) {
          for (const review of [false, true]) {
            const m = review ? [{ src: (d.id === D1.id ? W.days[W.days.length - 1] : D1).drill[0].id, wrong: 'x', at: Date.now() - 864e5, step: 0, due: day(0) }] : [];
            const url = hook('Today', upTo(d, { g: 2 }, { m }));
            for (const [pg, size] of [[page, '390x844'], [sp, '375x667']]) {
              await pg.goto(L.base + url);
              await ready(pg, 200);
              pages += 1;
              const offered = /Antes, decilo vos/.test(await stageText(pg));
              const wrong = (await screenName(pg)) !== 'Today' ? 'not on the day\'s page' : d.says > 0 && !offered ? 'the round is not offered' : await pg.evaluate(dayFits);
              const cut = size === '375x667' ? await pg.evaluate(CUT, [375, 667]) : [];
              if (wrong || cut.length) cutDays.push(`${d.id}${review ? ' with a review row' : ''} at ${size}: ${wrong || cut.slice(0, 2).join(' ; ')}`);
            }
          }
        }
        cutAll += cutDays.length;
        ok(cutDays.length === 0, `Today (the round left for later): on each of the ${W.days.length} written days the page should fit, with a review row and without, on both phones (${pages} pages)`, cutDays.slice(0, 8).join(' | '));
        /* the same state looked at whole, where the page has the most to hold: a review row, on the day with the longest phrase */
        const tight = wordy || D1;
        await seeState('Today', `the round still to do, a review waiting, ${tight.id}`, hook('Today', upTo(tight, { g: 2 }, { m: [{ src: (tight.id === D1.id ? W.days[W.days.length - 1] : D1).drill[0].id, wrong: 'x', at: Date.now() - 864e5, step: 0, due: day(0) }] })), [], 'También hoy', dayFits);
        if (W.units.length) {
          const u = W.units[0];
          const d = byId(u.last);
          const withResult = (areas) => { const st = upTo(d, FULL, { cur: u.test }); st.tests[u.test] = Object.assign(result(u.test), { score: areas.reduce((a, b) => a + b, 0), areas: { vocab: { right: areas[0], of: 6 }, grammar: { right: areas[1], of: 8 }, reading: { right: areas[2], of: 3 }, listening: { right: areas[3], of: 3 } } }); return hook('WeekTest', st); };
          await seeState('WeekTest', `unit ${u.n} complete, two weak areas: the unit in the strip's size`, withResult([6, 8, 1, 1]), [], `¡Unidad ${u.n} completa! Tejiste el pétalo`, resultFits);
          await seeState('WeekTest', `unit ${u.n} complete, under the 60 % line`, withResult([3, 4, 2, 1]), [], 'Ver lo que viste', resultFits);
          await seeState('WeekTest', `unit ${u.n} complete, under the 60 % line, what the unit held`, withResult([3, 4, 2, 1]), [tapOn('Ver lo que viste', 500)], 'EN ESTA UNIDAD VISTE');
        }
        /* the exam's result, «Avisar» on its last row with the line to copy by hand: that line must lie inside the list */
        {
          const last = D1.exam.length;
          const saidFits = () => {
            const line = [...document.querySelectorAll('#gn-stage [role="status"]')].filter((el) => /No se pudo copiar/.test(el.textContent))[0];
            const list = line && line.closest('div[style*="overflow-y"]');
            if (!line || !list) return 'no answer to «Avisar» found';
            const under = line.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
            return under > 0.5 ? `the line to copy ends ${under.toFixed(1)} px under the list's fold` : '';
          };
          const answers = [];
          D1.exam.forEach((it, i) => answers.push(answerIt(it, false), tapOn(i < D1.exam.length - 1 ? 'Siguiente' : whole('Terminar'), 450)));
          await seeState('Exam', 'the result, «Avisar» on the last row with the line to copy by hand', hook('Exam', upTo(D1, { g: 2 })), answers.concat([hand('none'), tapOn({ aria: `¿Algo raro en la pregunta ${last}? Avisar` }, 900)]), 'No se pudo copiar', saidFits);
        }
        /* the progress erased: the goal screen's first step under the notice that offers the way back */
        await seeState('Goal', 'the progress erased, the way back offered', hook('Progress', SAMPLE), [tapOn(whole('Acerca de'), 500), tapOn('Borrar mi progreso', 450), tapOn('Sí, borrar todo', 1100)], 'Progreso borrado');
      }
      /* The numbers of a level written in part, and where its written path ends. The level is made here, so that
         these states are there whatever is written on the day: A1's file is served, to both phones, with its last
         whole unit and every unit after it as units still to be written (their titles only). The goal screen's plan
         card with its longest notes, Progreso and the week path of a learner who has done everything written, the
         date ahead and gone by; then the same file with no unit written: the week path without its date chip and
         Progreso's «En preparación». */
      if (W.units.length >= 2) {
        const FILE = '**/assets/gn-course-a1.js';
        const kept = W.units.length - 1;
        let keep = kept;
        const cutCourse = async (route) => {
          const res = await route.fetch();
          const body = (await res.text()).replace(/(window\.__gnCourses\.A1 = )([\s\S]*);\s*$/, (m, pre, json) => {
            const data = JSON.parse(json);
            data.units = data.units.map((u, i) => (i < keep ? u : Object.assign({}, u, { days: (u.days || []).map((d) => ({ title: d.title })), test: [] })));
            return pre + JSON.stringify(data) + ';\n';
          });
          await route.fulfill({ response: res, headers: Object.assign({}, res.headers(), { 'cache-control': 'no-store' }), body });
        };
        await page.route(FILE, cutCourse);
        await sp.route(FILE, cutCourse);
        const mine = W.units.slice(0, kept);
        const done = {};
        const tests = {};
        W.days.filter((d) => mine.some((u) => u.n === d.unit)).forEach((d) => { done[d.id] = FULL; });
        mine.forEach((u) => { tests[u.test] = result(u.test); });
        const end = (start, target) => ({ level: 'A1', plan: { start: day(start), target: day(target), pace: 'fit', minutes: 30 }, done, tests });
        const toStep3 = [tapOn('Siguiente', 400), tapOn(whole('Elegir mi nivel'), 500)];
        const dateIn = (n) => [tapOn({ sel: '#gn-stage button[aria-haspopup="dialog"]' }, 500), tapOn('Elegir una fecha', 400), (pg) => pg.locator('#gn-stage input[type="date"]').fill(day(n)), tapOn('Listo', 500)];
        const written = `${kept} de ${W.of} unidades escrita${kept === 1 ? '' : 's'} ·`;
        /* «Minutos por día · lecciones y repaso»: the heading on one line, and each chip saying the lessons of a day
           and the review of its size as the engine reckons them */
        const minutesFit = () => {
          const C = window.gnCourse;
          const head = [...document.querySelectorAll('#gn-stage div')].filter((d) => !d.querySelector('div') && /^Minutos por día/.test(d.textContent.trim()))[0];
          if (!head) return 'no heading over the minutes';
          const range = document.createRange();
          range.selectNodeContents(head);
          const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size;
          const chips = [...document.querySelectorAll('#gn-stage button[aria-pressed]')].map((b) => [...b.querySelectorAll('div')].filter((x) => !x.querySelector('div')).map((x) => x.textContent.trim())).filter((w) => w.length === 2 && / min$/.test(w[0])).map((w) => w[0]);
          const want = [15, 30, 45].map((m) => (C.levelMinutes('A1') + C.reviewMinutes(C.sittingSize({ minutes: m }))) + ' min');
          return head.textContent.trim() !== 'Minutos por día · lecciones y repaso' || lines !== 1 ? `the heading «${head.textContent.trim()}» takes ${lines} line(s)` : chips.join() !== want.join() ? `the chips say ${chips.join(', ')} and the engine reckons ${want.join(', ')}` : '';
        };
        await seeState('Goal', 'a level written in part, no date', '?gntest&screen=Goal&level=A1', toStep3, written, minutesFit);
        await seeState('Goal', 'a level written in part, 20 days away, «Meter todo»', '?gntest&screen=Goal&level=A1', toStep3.concat(dateIn(20)), /sesiones en 13 días: /, minutesFit);
        await seeState('Goal', 'a level written in part, 20 days away, «Una por día»', '?gntest&screen=Goal&level=A1', toStep3.concat(dateIn(20), [tapOn(whole('Una por día'), 400)]), /Una sesión por día: para la fecha /);
        await seeState('Goal', 'a level written in part, a date that holds what is written', '?gntest&screen=Goal&level=A1', toStep3.concat(dateIn(kept * 7 + 30)), 'Entra lo escrito, una sesión por día.');
        await seeState('Goal', 'a level written in part, everything written done', hook('Goal', end(-60, 30)), [], 'Ya hiciste todo lo escrito de A1.');
        await seeState('Progress', 'everything written done, the date ahead', hook('Progress', end(-60, 30)), [], 'Al día con lo escrito');
        await seeState('Progress', 'everything written done, the date gone by', hook('Progress', end(-60, -5)), [], 'Al día con lo escrito');
        await seeState('Main', 'everything written done, the date gone by', hook('Main', end(-60, -5)), [], 'al día');
        keep = 0;
        const bare = { level: 'A1', plan: { start: day(-3), target: day(90), pace: 'fit', minutes: 30 } };
        await seeState('Main', 'a level with nothing written', hook('Main', bare), [], 'EN PREPARACIÓN', () => (document.querySelector('#gn-stage a[href="GoalPlan.dc.html"]') ? 'the date chip is drawn' : ''));
        await seeState('Progress', 'a level with nothing written', hook('Progress', bare), [], /0 de \d+ sesiones\s*En preparación/);
        await page.unroute(FILE, cutCourse);
        await sp.unroute(FILE, cutCourse);
      }
      /* ---------- exams and the clock: the states these screens gained ----------
         A page put aside and brought back (this Chromium never says «hidden» by itself: the page is told what a
         phone tells it, visibilityState and the event, and then that it is visible again). The exam-style runner's
         band then says, in its note's place, that the clock waited: the line lies inside the band, under its title,
         on a week test (whose note takes two lines) and on a day's step (one line); a run opened again says its own
         line in the same place, and is measured the same way. The level exam's states follow, and then the tests
         left under way. */
      {
        const away = async (pg) => {
          await pg.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
          await pg.waitForTimeout(150);
          await pg.evaluate(() => { delete document.visibilityState; delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
          await pg.waitForTimeout(350);
        };
        const bandFits = () => {
          const line = [...document.querySelectorAll('#gn-stage [role="status"]')].filter((el) => /El reloj esperó mientras no estabas\.|Seguís donde estabas\./.test(el.textContent))[0];
          const head = document.querySelector('#gn-stage h1');
          const band = head && head.parentElement;
          if (!line || !band || !band.contains(line)) return 'no status line in the band';
          const a = line.getBoundingClientRect();
          const b = band.getBoundingClientRect();
          const c = head.getBoundingClientRect();
          return a.height < 1 || a.top < c.bottom - 0.5 || a.bottom > b.bottom + 0.5 || a.left < b.left - 0.5 || a.right > b.right + 0.5 ? `the line (${a.left.toFixed(0)},${a.top.toFixed(0)} to ${a.right.toFixed(0)},${a.bottom.toFixed(0)}) is not under the title inside the band (which ends at ${b.bottom.toFixed(0)})` : '';
        };
        await seeState('Exam', 'a week test, back from being put aside', hook('Exam', Object.assign({}, SAMPLE, { set: 'test' })), [away], 'El reloj esperó mientras no estabas.', bandFits);
        await seeState('Exam', 'a day\'s step, back from being put aside', hook('Exam', upTo(D1, { g: 2 })), [away], 'El reloj esperó mientras no estabas.', bandFits);
        /* the level exam. Its briefing says that the clocks wait, and with that line (three lines of text where there
           were two) its rules still end above the button, none of them under the fold. A part on its own clock, put
           aside: the pause sheet stays up when the page is back, on a ground that covers the whole paper and lets
           nothing of it be read */
        const briefFits = () => {
          const sc = document.querySelector('#gn-stage [data-paper-scroll]');
          if (!sc) return 'no briefing to measure';
          return sc.scrollHeight > sc.clientHeight + 0.5 ? `${sc.scrollHeight - sc.clientHeight} px of the briefing lie under the fold, behind the button` : '';
        };
        const pauseCovers = () => {
          const host = document.querySelector('#gn-stage > .sc-host');
          const sheet = document.querySelector('#gn-stage [role="dialog"][aria-modal="true"]');
          if (!host || !sheet) return 'no pause sheet';
          const ground = sheet.parentElement;
          const a = host.getBoundingClientRect();
          const b = ground.getBoundingClientRect();
          const c = sheet.getBoundingClientRect();
          const bg = getComputedStyle(ground).backgroundColor;
          if (!/^rgb\(/.test(bg)) return 'the ground under the pause sheet lets the paper be read: ' + bg;
          if (Math.abs(b.left - a.left) > 0.5 || Math.abs(b.top - a.top) > 0.5 || Math.abs(b.right - a.right) > 0.5 || Math.abs(b.bottom - a.bottom) > 0.5) return `the ground (${b.left.toFixed(0)},${b.top.toFixed(0)} to ${b.right.toFixed(0)},${b.bottom.toFixed(0)}) does not cover the screen`;
          return c.top < a.top - 0.5 || c.bottom > a.bottom + 0.5 || c.left < a.left - 0.5 || c.right > a.right + 0.5 ? 'the pause sheet leaves the frame' : '';
        };
        await seeState('LevelExam', 'the briefing, which says that the clocks wait', hook('LevelExam', SAMPLE), [], 'Cada parte tiene su reloj; si la app se interrumpe, espera.', briefFits);
        await seeState('LevelExam', 'part 1 put aside, the pause sheet over the paper', hook('LevelExam', SAMPLE), [tapOn('Empezar la parte 1', 700), away], 'La parte se detuvo porque la app se interrumpió.', pauseCovers, true);
        /* the exam tab once the exam's audio is in: each row says what its part takes, the listening one with its
           audios («2 audios · cerca de 1 min», the longest of the five): it stands at the right of the part's name
           and does not run into it */
        const audioIn = async (pg) => { await pg.waitForFunction(() => { const x = (window.__gnExtra || {})['exam-a1']; const it = x && x.parts && x.parts.P2 && x.parts.P2.tasks[0] && x.parts.P2.tasks[0].items[0]; return !it || window.gnCourse.soundState(it.id) !== 'coming'; }, null, { timeout: 15000 }).catch(() => {}); await pg.waitForTimeout(300); };
        const rowsFit = () => {
          const flat = (el) => el.innerText.replace(/\s+/g, ' ').trim();
          const box = [...document.querySelectorAll('#gn-stage div')].filter((d) => d.children.length === 5 && [...d.children].every((r, k) => r.children.length === 3 && flat(r.children[0]) === String(k + 1)))[0];
          if (!box) return 'no rows to measure';
          const bad = [...box.children].filter((r) => {
            const words = document.createRange();
            words.selectNodeContents(r.children[1]);
            return words.getBoundingClientRect().right > r.children[2].getBoundingClientRect().left - 4 || r.children[2].getBoundingClientRect().right > r.getBoundingClientRect().right + 0.5;
          }).map((r) => flat(r));
          return bad.length ? 'what a part takes runs into its name: ' + bad.join(' ; ') : '';
        };
        await seeState('ExamTab', 'what each part takes, the exam\'s audio in', hook('ExamTab', SAMPLE), [audioIn], /\d+ audios? · (cerca de|unos) \d+ min/, rowsFit);
        /* a part of the level exam left under way (five minutes of part 1 spent, nothing handed in): the tab's card
           says so in words that read well with no part handed in; the part opened again goes on from what was left,
           and the line that says so lies between the band and the paper, which starts under it */
        const underWay = Object.assign({}, SAMPLE, { exams: { A1: { level: 'A1', partial: true, apto: false, done: [], parts: {}, a: {}, picks: {}, text: {}, take: {}, rate: {}, used: { P1: 300 }, started: day(0), until: day(6), at: Date.now() - 3600e3 } } });
        const lineFits = () => {
          const line = [...document.querySelectorAll('#gn-stage [role="status"]')].filter((el) => /Seguís con el tiempo que te quedaba\./.test(el.textContent))[0];
          const band = line && line.previousElementSibling;
          const paper = line && line.nextElementSibling;
          if (!line || !band || !paper) return 'no line between the band and the paper';
          const a = line.getBoundingClientRect();
          const b = band.getBoundingClientRect();
          const c = paper.getBoundingClientRect();
          return a.height < 1 || a.top < b.bottom - 0.5 || a.bottom > c.top + 0.5 ? `the line (${a.top.toFixed(0)} to ${a.bottom.toFixed(0)}) does not lie between the band (which ends at ${b.bottom.toFixed(0)}) and the paper (which starts at ${c.top.toFixed(0)})` : '';
        };
        await seeState('ExamTab', 'a sitting with nothing handed in yet', hook('ExamTab', underWay), [audioIn], 'Todavía no entregaste ninguna parte.');
        await seeState('LevelExam', 'part 1 opened again, the line about the time that was left', hook('LevelExam', underWay), [tapOn('Seguir con la parte 1', 700)], 'Seguís con el tiempo que te quedaba.', lineFits, true);
        /* a week test and a mini exam left under way, each on its last question with a second gone from its clock:
           the most that the line about it can say («Vas por la pregunta 20 de 20 y te quedan 19:59.»). The week
           test's first page says the line over its button, on one line, and the button offers to go on; the Examen
           tab's card says it beside «Seguir», where it ends before the button (at its longest it fills its box to
           within a pixel on the 390-px phone, so it may take two lines, as the card's line about the last result
           does: never more); and the runner opened again says, in its band's note's place, that the learner goes on
           from where they were */
        const going = await page.evaluate((tests) => {
          const C = window.gnCourse;
          C.setLevel('A1');
          const whole = (it) => (it.kind === 'build' ? it.tiles.map((_, k) => k) : it.answer);
          const runOf = (id) => { const t = C.asked(id); return t ? { ids: t.ids, a: t.items.map((it, k) => (k < t.ids.length - 1 ? whole(it) : null)), i: t.ids.length - 1, left: t.seconds - 1, at: Date.now() - 3600e3 } : null; };
          const mini = C.minis('A1').filter((m) => m.ready && runOf(m.id))[0] || null;
          const weeks = mini ? C.sessions().filter((s) => s.ready && s.unit <= mini.after) : [];
          /* the questions of a test that are heard: how many, and the id of the first (its clip's key) */
          const heardOf = (id) => { const t = C.asked(id); return t && typeof C.heard === 'function' ? t.items.filter((it) => C.heard(it)).map((it) => it.id) : []; };
          /* a test's areas with how many questions each has, and the area of its questions that are heard, by its
             key and by the name the result's bar gives it */
          const areasOf = (id) => { const t = C.asked(id); const out = {}; (t ? t.items : []).forEach((it) => { const k = C.area(it.area).key; out[k] = (out[k] || 0) + 1; }); return out; };
          const heardIn = (id) => { const t = C.asked(id); const it = t && typeof C.heard === 'function' ? t.items.filter((x) => C.heard(x))[0] : null; return it ? { key: C.area(it.area).key, es: C.area(it.area).es } : null; };
          return { tests: tests.map((id) => ({ id, run: runOf(id), heard: heardOf(id), areas: areasOf(id), heardIn: heardIn(id) })).filter((x) => x.run), mini: mini ? { id: mini.id, run: runOf(mini.id), days: weeks.filter((s) => s.kind !== 'test').map((s) => s.id), tests: weeks.filter((s) => s.kind === 'test').map((s) => s.id) } : null };
        }, W.units.map((u) => u.test));
        const lineOf = (run) => `Vas por la pregunta ${run.i + 1} de ${run.ids.length} y te quedan ${Math.floor(run.left / 60)}:${String(run.left % 60).padStart(2, '0')}.`;
        const goingFits = () => {
          const stage = document.querySelector('#gn-stage');
          const host = document.querySelector('#gn-stage > .sc-host');
          const go = [...stage.querySelectorAll('a')].filter((a) => /Seguir con la prueba/.test(a.textContent))[0];
          const line = [...stage.querySelectorAll('div, span')].filter((d) => !d.children.length && /^Vas por la pregunta \d+ de \d+ y te quedan \d+:\d\d\.$/.test(d.textContent.trim()))[0];
          const card = [...stage.querySelectorAll('div')].filter((d) => d.firstElementChild && d.firstElementChild.textContent.trim() === 'Por área')[0];
          if (!go || !line || !card) return 'no line between the test\'s areas and a button to go on';
          const words = document.createRange();
          words.selectNodeContents(line);
          const a = words.getBoundingClientRect();
          const b = go.getBoundingClientRect();
          const c = card.getBoundingClientRect();
          const h = host.getBoundingClientRect();
          if (words.getClientRects().length !== 1) return `the line takes ${words.getClientRects().length} lines`;
          if (a.left < h.left + 0.5 || a.right > h.right - 0.5) return `the line (${a.left.toFixed(0)} to ${a.right.toFixed(0)}) leaves the screen`;
          return a.top < c.bottom - 0.5 || a.bottom > b.top + 0.5 || b.bottom > h.top + (844 - 34) * (h.height / 844) + 0.5 ? `the line (${a.top.toFixed(0)} to ${a.bottom.toFixed(0)}) does not lie between the areas (which end at ${c.bottom.toFixed(0)}) and the button (${b.top.toFixed(0)} to ${b.bottom.toFixed(0)}), or the button ends under the phone's own bar` : '';
        };
        const cardFits = () => {
          const stage = document.querySelector('#gn-stage');
          const go = [...stage.querySelectorAll('a')].filter((a) => /^Seguir con el mini examen \d+$/.test(a.getAttribute('aria-label') || ''))[0];
          const line = [...stage.querySelectorAll('div, span')].filter((d) => !d.children.length && /^Vas por la pregunta \d+ de \d+ y te quedan \d+:\d\d\.$/.test(d.textContent.trim()))[0];
          if (!go || !line) return 'no line beside a button to go on';
          const words = document.createRange();
          words.selectNodeContents(line);
          const a = words.getBoundingClientRect();
          const b = go.getBoundingClientRect();
          if (go.textContent.trim() !== 'Seguir') return `the button says «${go.textContent.trim()}»`;
          if (words.getClientRects().length > 2) return `the line takes ${words.getClientRects().length} lines beside the button`;
          return a.right > b.left - 4 || a.bottom < b.top || a.top > b.bottom ? `the line (${a.left.toFixed(0)},${a.top.toFixed(0)} to ${a.right.toFixed(0)},${a.bottom.toFixed(0)}) does not end before the button beside it (${b.left.toFixed(0)},${b.top.toFixed(0)} to ${b.right.toFixed(0)},${b.bottom.toFixed(0)})` : '';
        };
        /* the line about the questions that are heard, on the test's first page: one line of words, on two rows at
           most, between the areas and the button, over the line about a test left under way where there is one */
        const hearFits = () => {
          const stage = document.querySelector('#gn-stage');
          const host = document.querySelector('#gn-stage > .sc-host').getBoundingClientRect();
          const leaves = [...stage.querySelectorAll('div, span')].filter((d) => !d.children.length);
          const said = leaves.filter((d) => /se escuchan?\.|se leen?\.$/.test(d.textContent.trim()));
          const run = leaves.filter((d) => /^Vas por la pregunta \d+ de \d+ y te quedan \d+:\d\d\.$/.test(d.textContent.trim()))[0];
          const go = [...stage.querySelectorAll('a')].filter((a) => /(Empezar|Seguir con) la prueba/.test(a.textContent))[0];
          const card = [...stage.querySelectorAll('div')].filter((d) => d.firstElementChild && d.firstElementChild.textContent.trim() === 'Por área')[0];
          if (said.length !== 1 || !go || !card) return `${said.length} line(s) about the questions that are heard between the test's areas and its button`;
          const words = document.createRange();
          words.selectNodeContents(said[0]);
          const a = words.getBoundingClientRect();
          const rows = new Set([...words.getClientRects()].map((r) => Math.round(r.top))).size;
          const c = card.getBoundingClientRect();
          const floor = (run || go).getBoundingClientRect().top;
          if (rows > 2) return `the line about what is heard takes ${rows} rows`;
          if (a.left < host.left - 0.5 || a.right > host.right + 0.5) return `the line about what is heard (${a.left.toFixed(0)} to ${a.right.toFixed(0)}) leaves the screen`;
          return a.top < c.bottom - 0.5 || a.bottom > floor + 0.5 ? `the line about what is heard (${a.top.toFixed(0)} to ${a.bottom.toFixed(0)}) does not lie between the areas (which end at ${c.bottom.toFixed(0)}) and what stands over the button (${floor.toFixed(0)})` : '';
        };
        /* the bar of the result that says how many questions were read: one bar says so, in its name and after its
           score; the score with those words takes one row, ends inside the bar and starts after the area's name,
           which takes one row too */
        const readFits = () => {
          const bars = [...document.querySelectorAll('#gn-stage [role="img"]')].filter((b) => /sin audio/.test(b.getAttribute('aria-label') || ''));
          if (bars.length !== 1) return `${bars.length} bar(s) named with «sin audio»`;
          const line = bars[0].firstElementChild;
          const [name, score] = line ? [...line.children] : [];
          if (!name || !score || !/sin audio$/.test(score.textContent.trim())) return `the bar's line does not end with «sin audio»: «${line ? line.textContent.trim() : ''}»`;
          const words = document.createRange();
          words.selectNodeContents(name);
          const a = words.getBoundingClientRect();
          const b = score.getBoundingClientRect();
          const c = bars[0].getBoundingClientRect();
          if (a.height < 1 || a.height >= 30) return `the area's name is ${a.height.toFixed(0)} px high: not one row`;
          if (b.height >= 30) return `the score with «sin audio» is ${b.height.toFixed(0)} px high: more than one row`;
          if (line.scrollWidth > line.clientWidth + 1) return `the bar's line is ${line.scrollWidth - line.clientWidth} px wider than the bar`;
          return a.right > b.left + 0.5 || b.right > c.right + 0.5 || a.left < c.left - 0.5 ? `the name (${a.left.toFixed(0)} to ${a.right.toFixed(0)}) and the score with «sin audio» (${b.left.toFixed(0)} to ${b.right.toFixed(0)}) do not lie side by side inside the bar (${c.left.toFixed(0)} to ${c.right.toFixed(0)})` : '';
        };
        const t = going.tests[0];
        const u = t && W.units.filter((x) => x.test === t.id)[0];
        if (ok(!!u, 'a week test to leave under way: the course should have a whole unit whose test can be asked', going.tests.map((x) => x.id))) {
          const st = upTo(byId(u.last), FULL, { cur: u.test, runs: { [t.id]: t.run } });
          /* The test's first page also says what is heard, before the clock starts: one line over the button, over
             the line about the test left under way. With no clip recorded it says that the questions are read,
             with the clips in it counts them (the states hold in both worlds, so the page is read once the sound has
             settled); with the voice turned off it says that, whatever is recorded */
          const heardSettled = async (pg) => { if (t.heard.length) await pg.waitForFunction((k) => window.gnCourse.soundState(k) !== 'coming', t.heard[0], { timeout: 25000 }).catch(() => {}); await pg.waitForTimeout(250); };
          await seeState('WeekTest', 'a test left under way', hook('WeekTest', st), [heardSettled], lineOf(t.run), t.heard.length ? `(${goingFits})() || (${hearFits})()` : goingFits);
          if (ok(t.heard.length > 0, 'a week test with questions that are heard: the first written week test should have some', t.id)) {
            const HEARS = /1 pregunta se escucha\. Si no podés escuchar ahora, la leés\.|\d+ preguntas se escuchan\. Si no podés escuchar ahora, las leés\.|Todavía no está grabado: (la pregunta de escucha se lee|las \d+ preguntas de escucha se leen)\./;
            const fresh = upTo(byId(u.last), FULL, { cur: u.test });
            await seeState('WeekTest', 'its first page: what is heard, said over the button', hook('WeekTest', fresh), [heardSettled], HEARS, hearFits);
            await seeState('WeekTest', 'its first page, the voice turned off', hook('WeekTest', fresh) + '&voice=off', [], 'Apagaste la voz sintética: ' + (t.heard.length === 1 ? 'la pregunta de escucha se lee.' : 'las ' + t.heard.length + ' preguntas de escucha se leen.'), hearFits);
            /* ---------- the result remembers how many questions were read ----------
               The result of that test with its areas as the course has them (every question right but those said
               here): with every question of the area that is heard read, its bar says «sin audio» after the score;
               with all but one of them read and one right, «N sin audio», over «Punto débil», which is the most
               that the bar holds. The words stand on the bar's one line and in its name, and the result still has
               nothing under a fold */
            const of = t.areas[t.heardIn.key];
            const taken = (right, read) => {
              const st = upTo(byId(u.last), FULL, { cur: u.test });
              const areas = {};
              Object.keys(t.areas).forEach((k) => { areas[k] = { right: t.areas[k], of: t.areas[k] }; });
              areas[t.heardIn.key] = { right, of, read };
              st.tests[u.test] = Object.assign(result(u.test), { score: Object.keys(areas).reduce((a, k) => a + areas[k].right, 0), of: t.run.ids.length, areas });
              return hook('WeekTest', st);
            };
            const barSays = (right, words) => new RegExp(escRe(t.heardIn.es) + '\\s*' + right + ' / ' + of + ' · ' + words);
            await seeState('WeekTest', 'the result, every question that is heard read: «sin audio» in its bar', taken(of, of), [], barSays(of, 'sin audio'), `(${resultFits})() || (${readFits})()`);
            if (of > 1) await seeState('WeekTest', 'the result, some read and the area weak: «N sin audio» in its bar', taken(of > 2 ? 1 : 0, of - 1), [], barSays(of > 2 ? 1 : 0, (of - 1) + ' sin audio'), `(${resultFits})() || (${readFits})()`);
          }
          /* its last question is one that is heard: while that question's sound file is on its way the band says that
             the clock waits, so the band is read once the sound has settled */
          await seeState('Exam', 'a week test opened again where it was left', hook('Exam', Object.assign({}, st, { set: 'test' })), [settle], 'Seguís donde estabas.', bandFits);
          /* ---------- the week test's «Escucha» questions are heard ----------
             The first question of the test that is heard (found from the course), in a run left on it: the player
             between the question and its replies as the question opens, with no clip recorded (it says so) and with
             its clip in (it offers two plays, and a way to read), each world made by this check on any build; its
             line opened to read (by the round button where there is no clip, by the way to read where the clip is
             in); the question heard twice and met again with the voice turned off (the round button still leads to
             reading); the clip on its way (the unit's sound file is held back by this check: the band and the timer
             say that the clock waits), and the leave sheet over it, which says so too; and the result page of a run
             whose heard questions were answered when their line was still printed, which says «sin audio» in their
             rows and prints what was said */
          const H = await page.evaluate((id) => {
            const C = window.gnCourse;
            C.setLevel('A1');
            const asked = C.asked(id);
            const whole = (it) => (it.kind === 'build' ? it.tiles.map((_, k) => k) : it.answer);
            const first = asked && typeof C.heard === 'function' ? asked.items.findIndex((it) => C.heard(it)) : -1;
            if (first < 0) return null;
            const last = asked.items[asked.items.length - 1];
            return {
              first,
              heard: asked.items.filter((it) => C.heard(it)).map((it) => it.id),
              file: C.soundFileOf(asked.items[first].id),
              run: { ids: asked.ids, a: asked.items.map((it, k) => (k < first ? whole(it) : null)), i: first, left: asked.seconds - 300, at: Date.now() - 3600e3 },
              last: { id: last.id, kind: last.kind, answer: last.answer, options: (last.options || []).map((o) => C.plain(o)), tiles: (last.tiles || []).map((x) => C.plain(x)) },
            };
          }, t.id);
          if (ok(!!H, 'a week test with a question that is heard: the first written week test should have one', t.id)) {
            const onHeard = hook('Exam', Object.assign({}, st, { set: 'test', runs: { [t.id]: H.run } }));
            /* the player's card lies between the question's card and the replies, inside the screen; its round button
               is 44 px or more each way; with `open`, the «Transcripción» is in the card, its lines marked as Guarani;
               every reply shows whole above the button at the foot of the page */
            const playerFits = (open) => {
              const flat = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
              const host = document.querySelector('#gn-stage > .sc-host').getBoundingClientRect();
              const btn = document.querySelector('#gn-stage button[aria-label="Escuchar el audio"]');
              const card = btn && btn.parentElement.parentElement;
              const ask = card && card.previousElementSibling;
              const replies = [...document.querySelectorAll('#gn-stage button[aria-pressed]')];
              const next = [...document.querySelectorAll('#gn-stage button')].filter((b) => /Siguiente|Terminar/.test(b.textContent) && !b.hasAttribute('aria-pressed'))[0];
              if (!btn || !card || !ask || replies.length < 2 || !next) return 'no player between a question and its replies';
              const b = btn.getBoundingClientRect();
              const c = card.getBoundingClientRect();
              const a = ask.getBoundingClientRect();
              const r = replies.map((x) => x.getBoundingClientRect());
              const foot = next.getBoundingClientRect().top;
              if (b.width < 44 || b.height < 44) return `the round button is ${b.width.toFixed(0)}x${b.height.toFixed(0)}`;
              if (c.top < a.bottom - 0.5 || c.bottom > r[0].top + 0.5 || c.left < host.left - 0.5 || c.right > host.right + 0.5) return `the player (${c.top.toFixed(0)} to ${c.bottom.toFixed(0)}) does not lie between the question (which ends at ${a.bottom.toFixed(0)}) and the first reply (which starts at ${r[0].top.toFixed(0)})`;
              if (r.some((x) => x.top < 0 || x.bottom > foot + 0.5)) return `a reply (${r.map((x) => x.top.toFixed(0) + ' to ' + x.bottom.toFixed(0)).join(', ')}) does not show whole above the button at the foot (${foot.toFixed(0)})`;
              const label = [...card.querySelectorAll('div')].filter((d) => flat(d) === 'Transcripción')[0];
              if (!open) return label ? 'the «Transcripción» is open before anything was tapped' : '';
              if (!label) return 'no «Transcripción» in the player';
              const lines = [...label.parentElement.children].filter((el) => el !== label);
              if (!lines.length || lines.some((el) => !el.querySelector('[lang="gn"]') || !flat(el.querySelector('span')))) return 'a line of the «Transcripción» without its speaker, or not marked as Guarani';
              return replies.some((x) => x.disabled) ? 'a reply is still shut with the line open' : '';
            };
            const openLine = async (pg) => {
              const read = pg.locator('#gn-stage button').filter({ hasText: 'No puedo escuchar: leer lo que se dice' }).first();
              if (await read.count()) await read.click({ timeout: 5000 });
              else await pg.locator('#gn-stage button[aria-label="Escuchar el audio"]').first().click({ timeout: 5000 });
              await pg.waitForTimeout(900);
            };
            /* The two worlds of a heard question, each made by this check whatever the build holds, so that both are
               looked at on every build: «not recorded» (the unit's sound file is served with the test's heard
               questions taken out of it) and «the clip in» (it is served with a clip of its own under the first
               heard question's id, where the build has none there). A build without that sound file, or with no
               clip in it to borrow, has the first world only */
            const borrow = (() => {
              let src = '';
              try { src = fs.readFileSync(path.join(SITE, 'assets', H.file), 'utf8'); } catch (e) { src = ''; }
              const fit = [...src.matchAll(/c\['([^']+)'\] = \{ ms: (\d+)/g)].map((m) => ({ key: m[1], ms: +m[2] })).filter((c) => !H.heard.includes(c.key) && c.ms >= 700 && c.ms <= 5000);
              return fit.length ? fit[0].key : '';
            })();
            const world = (clipIn) => async (route) => {
              try {
                const res = await route.fetch();
                const tail = clipIn
                  ? 'var id = ' + JSON.stringify(H.heard[0]) + '; if (!c[id]) c[id] = c[' + JSON.stringify(borrow) + '];'
                  : JSON.stringify(H.heard) + '.forEach(function (k) { delete c[k]; });';
                await route.fulfill({ response: res, headers: Object.assign({}, res.headers(), { 'cache-control': 'no-store' }), body: (await res.text()) + '\n;(function () { var c = window.__gnClips = window.__gnClips || {}; ' + tail + ' })();\n' });
              } catch (e) { /* the page went before its file came */ }
            };
            const inWorld = async (clipIn, states) => {
              const serve = world(clipIn);
              await page.route('**/' + H.file, serve);
              await sp.route('**/' + H.file, serve);
              try { await states(); } finally { await page.unroute('**/' + H.file, serve); await sp.unroute('**/' + H.file, serve); }
            };
            await inWorld(false, async () => {
              await seeState('Exam', 'a question that is heard, as it opens, no clip recorded', onHeard, [settle], 'Todavía no está grabado: tocá y leé lo que se dice.', `(${playerFits})(false)`);
              await seeState('Exam', 'a question that is heard, no clip recorded, its line opened by the round button', onHeard, [settle, openLine], 'Este audio todavía no está grabado: leé lo que se dice.', `(${playerFits})(true)`);
            });
            if (borrow) {
              /* with the clip in, the way to read stands under the player, 44 px or more tall, inside the player's card */
              const readFits = () => {
                const btn = document.querySelector('#gn-stage button[aria-label="Escuchar el audio"]');
                const card = btn && btn.parentElement.parentElement;
                const read = card && [...card.querySelectorAll('button')].filter((b) => /No puedo escuchar: leer lo que se dice/.test(b.textContent))[0];
                if (!read) return 'no «No puedo escuchar: leer lo que se dice» in the player';
                const r = read.getBoundingClientRect();
                const c = card.getBoundingClientRect();
                return r.height < 44 || r.width < 44 ? `the way to read is ${r.width.toFixed(0)}x${r.height.toFixed(0)}` : r.left < c.left - 0.5 || r.right > c.right + 0.5 || r.bottom > c.bottom + 0.5 ? `the way to read (${r.left.toFixed(0)} to ${r.right.toFixed(0)}, ends at ${r.bottom.toFixed(0)}) leaves the player's card (${c.left.toFixed(0)} to ${c.right.toFixed(0)}, ends at ${c.bottom.toFixed(0)})` : '';
              };
              await inWorld(true, async () => {
                await seeState('Exam', 'a question that is heard, as it opens, its clip in', onHeard, [settle], 'Podés escucharlo dos veces.', `(${playerFits})(false) || (${readFits})()`);
                await seeState('Exam', 'a question that is heard, its clip in, its line opened by the way to read', onHeard, [settle, openLine], 'Leé lo que se dice.', `(${playerFits})(true)`);
              });
            } else note('the unit\'s sound file has no clip to put under a heard question: the question with its clip in is not looked at');
            /* both plays spent, and then no clip to play (the voice turned off since: that holds on every build): the
               player's line says to tap, so the round button is there to be tapped, and the replies are open */
            const twice = Object.assign({}, H.run, { p: H.run.ids.map((_, k) => (k === H.first ? 2 : 0)), r: H.run.ids.map(() => '') });
            const tapFits = () => {
              const btn = document.querySelector('#gn-stage button[aria-label="Escuchar el audio"]');
              if (!btn) return 'no round button';
              if (btn.disabled) return 'the round button is shut while the player\'s line says to tap it';
              return [...document.querySelectorAll('#gn-stage button[aria-pressed]')].some((x) => x.disabled) ? 'a reply is shut on a question that was heard twice' : '';
            };
            await seeState('Exam', 'a question heard twice, the voice turned off since', hook('Exam', Object.assign({}, st, { set: 'test', runs: { [t.id]: twice } })) + '&voice=off', [settle], 'Apagaste la voz sintética: tocá y leé lo que se dice.', `(${playerFits})(false) || (${tapFits})()`);
            /* the clip on its way: this check keeps the unit's sound file back on both phones, and lets it go after */
            const kept = [];
            const keep = (route) => { kept.push(route); };
            await page.route('**/' + H.file, keep);
            await sp.route('**/' + H.file, keep);
            const waitFits = () => {
              const say = 'Reloj en pausa: cargando el audio';
              const line = [...document.querySelectorAll('#gn-stage [role="status"]')].filter((el) => el.textContent.includes(say))[0];
              const head = document.querySelector('#gn-stage h1');
              const band = head && head.parentElement;
              const timer = document.querySelector('#gn-stage [role="timer"]');
              const btn = document.querySelector('#gn-stage button[aria-label="Escuchar el audio"]');
              if (!line || !band || !band.contains(line)) return 'no status line in the band';
              if (!timer || timer.getAttribute('aria-label') !== say || getComputedStyle(timer).borderTopStyle !== 'dashed') return 'the timer does not say that it waits, or has not the waiting look';
              if (!btn || getComputedStyle(btn).borderTopStyle !== 'dashed') return 'the round button has not the waiting look';
              if ([...document.querySelectorAll('#gn-stage button[aria-pressed]')].some((x) => !x.disabled)) return 'a reply is open while the clip is on its way';
              const a = line.getBoundingClientRect();
              const b = band.getBoundingClientRect();
              const c = head.getBoundingClientRect();
              return a.height < 1 || a.top < c.bottom - 0.5 || a.bottom > b.bottom + 0.5 || a.left < b.left - 0.5 || a.right > b.right + 0.5 ? `the line (${a.left.toFixed(0)},${a.top.toFixed(0)} to ${a.right.toFixed(0)},${a.bottom.toFixed(0)}) is not under the title inside the band (which ends at ${b.bottom.toFixed(0)})` : '';
            };
            await seeState('Exam', 'a question that is heard, its clip on its way: the clock waits', { url: onHeard, until: 'domcontentloaded' }, [], LOADING, waitFits);
            /* the leave sheet over it: its last sentence says what the clock does meanwhile, the sheet lies whole
               on the screen, and its words end above its first button */
            const leaveFits = () => {
              const say = 'El reloj espera mientras se carga el audio.';
              const sheet = document.querySelector('#gn-stage [role="dialog"][aria-modal="true"]');
              if (!sheet) return 'no leave sheet';
              const t = sheet.textContent.replace(/\s+/g, ' ').trim();
              if (!t.includes(say) || t.includes('El reloj sigue mientras decidís.')) return `the sheet says «${t.slice(0, 200)}»`;
              const host = document.querySelector('#gn-stage > .sc-host').getBoundingClientRect();
              const s = sheet.getBoundingClientRect();
              if (s.left < host.left - 0.5 || s.right > host.right + 0.5 || s.top < host.top - 0.5 || s.bottom > host.bottom + 0.5) return `the sheet (${s.left.toFixed(0)},${s.top.toFixed(0)} to ${s.right.toFixed(0)},${s.bottom.toFixed(0)}) leaves the screen`;
              const line = [...sheet.querySelectorAll('div')].filter((d) => d.textContent.includes(say) && !d.querySelector('div'))[0];
              const stay = [...sheet.querySelectorAll('button')].filter((b) => /Seguir con la prueba/.test(b.textContent))[0];
              if (!line || !stay) return 'the sheet has no line of text, or no «Seguir con la prueba»';
              const a = line.getBoundingClientRect();
              const b = stay.getBoundingClientRect();
              return a.left < s.left - 0.5 || a.right > s.right + 0.5 || a.bottom > b.top + 0.5 ? `the sheet's words (${a.left.toFixed(0)} to ${a.right.toFixed(0)}, end at ${a.bottom.toFixed(0)}) leave the sheet or run into its button (which starts at ${b.top.toFixed(0)})` : b.height < 44 ? `«Seguir con la prueba» is ${b.height.toFixed(0)} px tall` : '';
            };
            await seeState('Exam', 'the leave sheet while the clock waits for a clip', { url: onHeard, until: 'domcontentloaded' }, [tapOn({ aria: 'Salir de la prueba de la semana' }, 500)], 'El reloj espera mientras se carga el audio.', leaveFits);
            await page.unroute('**/' + H.file, keep);
            await sp.unroute('**/' + H.file, keep);
            for (const route of kept) await route.continue().catch(() => {});
            await settle(page);
            await settle(sp);
            /* the result: the run left on the last question, with the heard questions before it answered and no play
               kept (a run from before the player: their line was printed), the last one answered now */
            const row = H.first + 1;
            const toRow = async (pg) => { await pg.locator(`#gn-stage button[aria-label="¿Algo raro en la pregunta ${row}? Avisar"]`).first().scrollIntoViewIfNeeded({ timeout: 5000 }); await pg.waitForTimeout(250); };
            const rowFits = (row) => {
              const flat = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
              const host = document.querySelector('#gn-stage > .sc-host').getBoundingClientRect();
              const flag = document.querySelector(`#gn-stage button[aria-label="¿Algo raro en la pregunta ${row}? Avisar"]`);
              const box = flag && flag.parentElement;
              if (!box) return 'no row for that question';
              const head = box.firstElementChild;
              const label = [...box.querySelectorAll('div')].filter((d) => flat(d) === 'Transcripción')[0];
              if (!/^\d+ · [^·]+ · sin audio/.test(flat(head))) return `the row's head says «${flat(head).slice(0, 60)}»`;
              if (!label) return 'no «Transcripción» in the row';
              const lines = [...label.parentElement.children].filter((el) => el !== label);
              if (!lines.length || lines.some((el) => !el.querySelector('[lang="gn"]') || !flat(el.querySelector('span')))) return 'a line of the «Transcripción» without its speaker, or not marked as Guarani';
              if (box.querySelector('[aria-label*="scuchar"], [aria-label*="eproducir"]')) return 'the row has a control that plays';
              const a = label.parentElement.getBoundingClientRect();
              const b = box.getBoundingClientRect();
              return a.left < b.left - 0.5 || a.right > b.right + 0.5 || b.left < host.left - 0.5 || b.right > host.right + 0.5 ? `the «Transcripción» (${a.left.toFixed(0)} to ${a.right.toFixed(0)}) leaves its row (${b.left.toFixed(0)} to ${b.right.toFixed(0)})` : '';
            };
            await seeState('Exam', 'the result of a week test, with what was said in the rows of the questions that were read', hook('Exam', Object.assign({}, st, { set: 'test' })), [settle, answerIt(H.last, true), tapOn(whole('Terminar'), 700), toRow], new RegExp(row + ' · [^·]+ · sin audio'), `(${rowFits})(${row})`);
          }
        }
        if (ok(!!going.mini, 'a mini exam to leave under way: the level should have one that is written')) {
          const m = going.mini;
          const done = {};
          m.days.forEach((id) => { done[id] = FULL; });
          const tests = {};
          m.tests.forEach((id) => { tests[id] = result(id); });
          await seeState('ExamTab', 'a mini exam left under way', hook('ExamTab', { level: 'A1', plan: { start: day(-(m.days.length + m.tests.length)), target: null, pace: 'fit', minutes: 30 }, done, tests, runs: { [m.id]: m.run } }), [audioIn], lineOf(m.run), cardFits);
        }
      }
      await smallCtx.close();
      note(`${n} states of «saying it yourself, and the good moments» and of «exams and the clock» looked at on both phones in ${((Date.now() - t0) / 1000).toFixed(0)} s (${W.days.length} written days, ${W.units.length} whole units; ${cutAll} cut-offs at 375x667)`);
    }
    /* one tap deeper: each control of each screen (part way, then in the later week), once, and what it leads to */
    let crawled = 0;
    if (CRAWL > 0) {
      const t0 = Date.now();
      for (const [tag, sample] of [['', SAMPLE]].concat(SAMPLE2 ? [[' (' + FAR + ')', SAMPLE2]] : [])) {
        for (const scr of SCREENS) {
          const url = L.base + '?gntest&screen=' + scr + address(sample);
          await page.goto(url);
          await ready(page, 200);
          const controls = await page.evaluate(CONTROLS, CRAWL);
          for (const c of controls) {
            await page.goto(url);
            await ready(page, 150);
            try { await page.locator('#gn-stage button, #gn-stage a').nth(c.i).click({ timeout: 2500 }); } catch (e) { continue; }
            await page.waitForTimeout(450);
            const now = await screenName(page);
            if (!now) continue;
            if (await look(now, `${scr}${tag} → "${c.label}"${now !== scr ? ' (now ' + now + ')' : ''}`)) crawled += 1;
          }
        }
      }
      note(`crawl: ${crawled} more states in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    /* and a walk further in: from each screen, taps on controls picked at random (a fixed seed), state after state */
    if (WALK > 0) {
      const t0 = Date.now();
      let seed = 20261103;
      const rand = () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return (seed >>> 8) / 16777216; };
      let walked = 0;
      for (const scr of SCREENS) {
        await page.goto(L.base + '?gntest&screen=' + scr + address(SAMPLE));
        await ready(page, 200);
        const trail = [];
        for (let step = 0; step < WALK; step++) {
          const controls = await page.evaluate(CONTROLS, 60);
          if (!controls.length) break;
          const c = controls[Math.floor(rand() * controls.length)];
          try { await page.locator('#gn-stage button, #gn-stage a').nth(c.i).click({ timeout: 2000 }); } catch (e) { break; }
          trail.push(c.label.slice(0, 24));
          await page.waitForTimeout(450);
          const now = await screenName(page);
          if (!now) break;
          if (await look(now, `${scr} walk: ${trail.map((t) => '"' + t + '"').join(' › ')}${now !== scr ? ' (now ' + now + ')' : ''}`)) walked += 1;
        }
      }
      note(`walk: ${walked} more states in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    note(`inspected ${states.size} states of ${SCREENS.length} screens; fonts used: ${Object.entries(usedAll).map(([k, v]) => k + ' ' + v).join(', ')}`);
    /* words in running text: the narrowest word to tap (Reading) or phrase to hold (Leer), reached by a finger put in
       the gap beside it, off any other word */
    {
      /* the point is 4 px off the word (3 or 2 where the gap is tight), and nearer to it than to any other word: in a
         gap of a few pixels between two words the app opens the nearer one, as it should, so such a gap proves nothing */
      const beside = (sel) => page.evaluate((sel) => {
        const all = [...document.querySelectorAll('#gn-stage ' + sel)].filter((b) => b.getBoundingClientRect().width > 0);
        all.sort((a, b) => a.getBoundingClientRect().width - b.getBoundingClientRect().width);
        const far = (x, y, q) => Math.hypot(Math.max(q.left - x, 0, x - q.right), Math.max(q.top - y, 0, y - q.bottom));
        for (const b of all) {
          const r = b.getBoundingClientRect();
          const y = r.top + r.height / 2;
          for (const d of [4, 3, 2]) {
            for (const x of [r.right + d, r.left - d]) {
              const at = document.elementFromPoint(x, y);
              if (!at || at.closest(sel) || !at.closest('[lang="gn"]')) continue;
              if (all.some((o) => o !== b && far(x, y, o.getBoundingClientRect()) <= d + 1)) continue;
              return { x, y, i: all.indexOf(b), text: b.textContent.trim(), w: Math.round(r.width * 10) / 10, at: at.tagName.toLowerCase(), off: d };
            }
          }
        }
        return null;
      }, sel);
      for (const [tag, sample] of [['', SAMPLE]].concat(SAMPLE2 ? [[' (' + FAR + ')', SAMPLE2]] : [])) {
        await page.goto(L.base + '?gntest&screen=Reading' + address(sample));
        await ready(page, 250);
        const rd = await beside('button[data-w]');
        if (!rd) ok(false, `Reading${tag}: a short word with a gap beside it should be found for the gap check`);
        else {
          await page.touchscreen.tap(rd.x, rd.y);
          await page.waitForTimeout(400);
          const open = await page.evaluate((i) => { const b = [...document.querySelectorAll('#gn-stage button[data-w]')].filter((x) => x.getBoundingClientRect().width > 0); b.sort((p, q) => p.getBoundingClientRect().width - q.getBoundingClientRect().width); return b[i] && b[i].getAttribute('aria-pressed'); }, rd.i);
          ok(open === 'true', `Reading${tag}: a tap in the gap beside "${rd.text}" (${rd.w} px wide) should open it`, JSON.stringify(rd));
          if (open === 'true') pass(`Reading${tag}: a tap in the gap beside "${rd.text}" (${rd.w} px wide) opens its meaning`);
        }
      }
      await page.goto(L.base + '?gntest&screen=Leer');
      await ready(page, 250);
      const lr = await beside('[data-gn-i]');
      if (!lr) ok(false, 'Leer: a short phrase with a gap beside it should be found for the gap check');
      else {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: lr.x, y: lr.y }] });
        await page.waitForTimeout(450);
        const held = await page.evaluate((i) => { const b = [...document.querySelectorAll('#gn-stage [data-gn-i]')].filter((x) => x.getBoundingClientRect().width > 0); b.sort((p, q) => p.getBoundingClientRect().width - q.getBoundingClientRect().width); return b[i] ? getComputedStyle(b[i]).backgroundColor : ''; }, lr.i);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await page.waitForTimeout(300);
        ok(held === 'rgb(255, 233, 176)', `Leer: a finger held in the gap beside "${lr.text}" (${lr.w} px wide) should hold that phrase`, JSON.stringify({ lr, held }));
        if (held === 'rgb(255, 233, 176)') pass(`Leer: a finger held in the gap beside "${lr.text}" (${lr.w} px wide) holds that phrase`);
      }
    }
    /* the tap targets under 44x44, by screen. Two kinds are accepted, with what makes up for their size, and reported:
       - a word or phrase inside running text (Reading's tap-a-word, Leer's hold-a-phrase): as tall as its line (44),
         narrower when the word is short, as an inline target in a sentence may be (WCAG 2.5.5 and 2.5.8 exempt inline
         targets); a tap or hold in the gap beside it reaches it (checked below, "words in running text");
       - a key of a ten-key letter row of an on-screen keyboard (Escribir): 390 px holds ten keys of at most 39 px, as
         the iPhone's own keyboard has (about 32 pt); at least 30 wide and 44 tall. The keyboard's other rows (the
         Guarani row, the space row) are not excepted. */
    const byScreen = {};
    const accepted = { text: [], key: [] };
    for (const [k, v] of small) {
      const m = / (\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)( \(disabled\))?$/.exec(k);
      const w = m ? +m[1] : 0;
      const h = m ? +m[2] : 0;
      const kind = smallKind.get(k) || '';
      if (kind === 'text' && h >= 43.5) { accepted.text.push(k); continue; }
      if (kind === 'key' && h >= 43.5 && w >= 30) { accepted.key.push(k); continue; }
      const [scr, rest] = k.split(' | ');
      (byScreen[scr] = byScreen[scr] || []).push(rest);
    }
    const hard = Object.values(byScreen).reduce((n, l) => n + l.length, 0);
    ok(hard === 0, `every button and link should be at least 44x44: ${hard} are not, on ${Object.keys(byScreen).length} screens`);
    for (const [scr, list] of Object.entries(byScreen)) console.log(`       ${scr}: ${list.length} — ${list.slice(0, 14).join(' ; ')}${list.length > 14 ? ' ; …' : ''}`);
    if (accepted.text.length) warn(`${accepted.text.length} words in running text are 44 px tall but narrower than 44 (inline targets; the gap beside them reaches them)`, accepted.text.slice(0, 8).join(' ; '));
    if (accepted.key.length) warn(`${accepted.key.length} keys of the keyboard's ten-key rows are narrower than 44 (as the system keyboard's are)`, accepted.key.slice(0, 6).join(' ; '));
    ok(fallback.size === 0, `every piece of text should be drawn in the app's own faces: ${fallback.size} fall back to a system font`);
    for (const k of [...fallback.keys()].slice(0, 30)) console.log('       ' + k + '   [' + fallback.get(k) + ']');
    /* the screens' own text must tag its Guarani; the course's Spanish strings that quote Guarani (explanations, notes,
       feedback) have no markup for it in the content format yet: reported, not failed */
    const gnUntagged = [...untagged.keys()].filter((k) => !fromContent.has(k));
    const gnContent = [...untagged.keys()].filter((k) => fromContent.has(k));
    ok(gnUntagged.length === 0, `Guarani text should be inside lang="gn": ${gnUntagged.length} pieces of the screens' own text are not`);
    for (const k of gnUntagged.slice(0, 40)) console.log('       ' + k + '   [' + untagged.get(k) + ']');
    if (gnContent.length) {
      warn(`${gnContent.length} of the course's Spanish strings quote Guarani with no lang="gn" (the content format has no markup for Guarani inside Spanish yet)`);
      for (const k of gnContent.slice(0, 20)) console.log('       ' + k + '   [' + untagged.get(k) + ']');
    }
    if (labels.size) warn(`${labels.size} aria-labels hold Guarani inside a Spanish label (a screen reader reads them with the Spanish voice; an attribute cannot carry lang)`, [...labels.keys()].slice(0, 8).join(' ; '));
    if (wordBreaks.size) {
      warn(`${wordBreaks.size} Guarani words are broken across two lines (overflow-wrap: anywhere; never at the puso, which is checked above)`);
      for (const k of [...wordBreaks.keys()].slice(0, 20)) console.log('       ' + k + '   [' + wordBreaks.get(k) + ']');
    }
    /* a screen as it opens (the state its heading takes the focus in) starts on an <h1>; a state reached inside a
       screen that does not is reported */
    const opens = (where) => /^\w+( \([^)]*\))?$/.test(where);
    const noH1Open = [...noH1.keys()].filter((k) => opens(noH1.get(k)));
    const noH1In = [...noH1.keys()].filter((k) => !opens(noH1.get(k)));
    ok(noH1Open.length === 0, `every screen should open on an <h1> before any other heading: ${noH1Open.length} do not`, noH1Open.map((k) => k + ' [' + noH1.get(k) + ']').join(' ; '));
    if (noH1In.length) {
      warn(`${noH1In.length} states reached inside a screen do not start on an <h1>`);
      for (const k of noH1In.slice(0, 20)) console.log('       ' + k + '   [' + noH1.get(k) + ']');
    } else pass(`headings: all ${states.size} states start on an <h1>`);
    ok(logs.length === 0, 'screens: console problems', logs.slice(0, 5).join(' ; '));
    /* a face that was late on a page of this section (see LATE) must still be one the section's glyphs came from */
    const FACE = { 'nunito-500': 'Nunito-Medium', 'nunito-700': 'Nunito-Bold', 'nunito-800': 'Nunito-ExtraBold', 'epuatext-400': 'EpuaText-Regular', 'epuatext-700': 'EpuaText-Bold' };
    const never = [...new Set(LATE.filter((l) => /^screens/.test(l.section)).map((l) => l.face))].filter((f) => !usedAll[FACE[f]]);
    ok(never.length === 0, 'a preloaded face that a page of the screens did not use within seconds of its load should be used on some screen', never.join(', '));
    await ctx.close();
  }

  // ---------- 10. no request leaves the app's address ----------
  section('origin: every request stays on the app\'s own address');
  const outside = [...new Set(REQUESTS.filter((r) => !ORIGINS.some((o) => r.url.startsWith(o + '/')) && !/^(data|blob|about|chrome-extension):/.test(r.url)).map((r) => r.label + ': ' + r.url))];
  ok(outside.length === 0, `no request should leave the app's address (${REQUESTS.length} requests seen)`, outside.slice(0, 10).join(' ; '));
  const fontReq = REQUESTS.filter((r) => r.type === 'font' || /\.woff2?(\?|$)|fonts\.g/.test(r.url));
  ok(fontReq.every((r) => ORIGINS.some((o) => r.url.startsWith(o + PREFIX + 'assets/fonts/'))), 'every font request should be for the app\'s own font files', [...new Set(fontReq.map((r) => r.url))].filter((u) => !/\/assets\/fonts\//.test(u)).slice(0, 5).join(', '));
  ok(BAD.length === 0, 'no request should fail or get an error status', [...new Set(BAD)].slice(0, 10).join(' ; '));
  pass(`${REQUESTS.length} requests, ${fontReq.length} for fonts, all on ${ORIGINS.join(', ')}`);

  if (LATE.length) {
    const where = [...new Set(LATE.map((l) => l.at))];
    console.log('');
    warn(`${LATE.length} time(s) a preloaded typeface was not used within a few seconds of a page's load (a slow start: is the machine busy?), on ${where.length} page load(s)`, where.slice(0, 6).join(' ; ') + ' [' + [...new Set(LATE.map((l) => l.face))].join(', ') + ']');
  }
  await browser.close();
  L.server.close();
  if (P) P.server.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('\n' + (fails ? `PLATFORM TEST: ${fails} problem(s), ${warns} warning(s)` : `PLATFORM TEST PASS (${warns} warning(s))`));
  if (fails) for (const f of [...new Set(FAILS)].slice(0, 80)) console.log('  - ' + f);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
