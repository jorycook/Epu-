// Looks at the public site itself, in Chromium on a phone's screen: what GitHub Pages serves is the build in docs/
// (every file fetched and compared byte for byte), the page carries that build's mark, the offline worker takes the
// site's own folder, a first visit goes by taps from the install page through the goal screen to the week path and
// into the first lesson (the save in this build's form, its copy beside it), a listen button plays a clip, and with
// the network cut the app opens again on the saved progress, opens the lesson and plays the clip from what the
// worker put by. Nothing is sent to the site but requests for its files; what the visit saves stays in the test
// browser, which is thrown away.
// It is not one of the suites that run on a build before it is committed: it needs the site's host to be reachable,
// and it says what is served now. Run it after a push, once Pages has deployed (a minute or two): until then it
// names the files that still differ. The site was off from 18 November to 22 December 2026 and no check said so
// (README, "The public site"); this one would have.
// usage: node check/live-test.js [address]      (from the repository root; needs playwright)
//   address: the site's folder; https://jorycook.github.io/Epu-/ when none is given. The capital letter is part of
//   it: GitHub Pages does not find the same address in small letters.
//   HTTPS_PROXY, when set, is the proxy the browser goes through.
// Screenshots go to check/out/ (live-*.png), which is not kept.
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(__dirname, 'out');
const SITE = (process.argv[2] || 'https://jorycook.github.io/Epu-/').replace(/\/*$/, '/');
/* the form of a save this build writes (gn-app.js, SAVE_V) */
const FORM = +(/\bvar SAVE_V = (\d+);/.exec(fs.readFileSync(path.join(ROOT, 'epua-app', 'src', 'gn-app.js'), 'utf8')) || [])[1];
fs.mkdirSync(OUT, { recursive: true });

let passed = 0;
let failed = 0;
const check = (cond, msg, detail) => {
  if (cond) { passed += 1; console.log('  ok   ' + msg); return; }
  failed += 1;
  console.log('  FAIL ' + msg + (detail === undefined ? '' : '\n        ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 900)));
};
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (t) => new RegExp('^\\s*' + esc(t) + '\\s*$');
const filesOf = (dir, under) => fs.readdirSync(path.join(dir, under || '')).flatMap((name) => {
  const rel = (under ? under + '/' : '') + name;
  return fs.statSync(path.join(dir, rel)).isDirectory() ? filesOf(dir, rel) : [rel];
});

(async () => {
  console.log('the public site at ' + SITE + ', against ' + path.relative(ROOT, DOCS) + '/ (a save of form ' + FORM + ')');
  const browser = await chromium.launch({
    proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined,
    args: ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run', '--disable-default-apps'],
  });

  /* ---------- 1. the files: what is served is the build in docs/ ---------- */
  const plain = await browser.newContext({ serviceWorkers: 'block' });
  const files = filesOf(DOCS).sort();
  const differ = [];
  for (const rel of files) {
    let status = 0;
    let same = false;
    try {
      const res = await plain.request.get(SITE + rel.split('/').map(encodeURIComponent).join('/'), { timeout: 90000, maxRedirects: 0 });
      status = res.status();
      same = status === 200 && Buffer.compare(await res.body(), fs.readFileSync(path.join(DOCS, rel))) === 0;
    } catch (e) { status = String(e.message).split('\n')[0]; }
    if (!same) differ.push(rel + ' (' + status + ')');
  }
  check(files.length > 0 && differ.length === 0, `every file of docs/ is served as it is in the repository (${files.length} files, byte for byte)`, differ.slice(0, 12));
  /* the address in small letters is another address, and GitHub Pages has nothing there: the README must not send anyone to it */
  const lower = SITE.replace(/^(https:\/\/[^/]+)(\/.*)$/, (m, host, folder) => host + folder.toLowerCase());
  if (lower !== SITE) {
    let st = 0;
    try { st = (await plain.request.get(lower, { timeout: 60000, maxRedirects: 0 })).status(); } catch (e) { st = String(e.message).split('\n')[0]; }
    console.log('       (the same address in small letters, ' + lower + ', answers ' + st + ')');
    const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
    check(st === 200 || !readme.includes(lower), 'the README names no address of the site that is not found', lower);
  }
  await plain.close();

  /* ---------- 2. a first visit, by taps, on an iPhone's screen ---------- */
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  /* what is really played: a buffer started, or a media element told to play */
  await ctx.addInitScript(() => {
    window.__played = 0;
    try { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__played += 1; return st.apply(this, arguments); }; } catch (e) { /* no such node here */ }
    try { const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__played += 1; return pl.apply(this, arguments); }; } catch (e) { /* no media element here */ }
  });
  const page = await ctx.newPage();
  const problems = [];
  const sounds = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push('console ' + m.type() + ': ' + m.text().slice(0, 300)); });
  page.on('pageerror', (e) => problems.push('page error: ' + String(e.message).slice(0, 300)));
  page.on('requestfailed', (r) => problems.push('request failed: ' + r.url() + ' ' + ((r.failure() || {}).errorText || '')));
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push('http ' + r.status() + ': ' + r.url());
    /* a sound file (not the index, which every page loads) */
    if (/assets\/gn-sound-(?!index)[a-z0-9-]+\.js/i.test(r.url())) sounds.push({ file: r.url().replace(SITE, ''), status: r.status(), worker: r.fromServiceWorker() });
  });
  const ready = () => page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 45000 });
  const screenOf = () => page.evaluate(() => {
    const stage = document.querySelector('#gn-stage');
    const h = stage && stage.querySelector(':scope > .sc-host');
    const inner = h && h.querySelector('.sc-host');
    return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null;
  });
  const text = () => page.evaluate(() => ((document.querySelector('#gn-stage') || {}).innerText || '').replace(/\s+/g, ' ').trim());
  const control = (what) => (what && what.sel ? page.locator(what.sel).first() : page.locator('#gn-stage').locator('button, a').filter({ hasText: what }).first());
  const tap = async (what, wait = 450) => { await control(what).tap({ timeout: 8000 }); await page.waitForTimeout(wait); };
  const shot = (name) => page.screenshot({ path: path.join(OUT, 'live-' + name + '.png') });
  const played = () => page.evaluate(() => window.__played);
  const listen = () => page.locator('#gn-stage [aria-label^="Escuchar"]').first();

  const t0 = Date.now();
  const first = await page.goto(SITE, { waitUntil: 'load', timeout: 60000 });
  await ready();
  check(first.status() === 200, `the site answers, and the app is ready ${Date.now() - t0} ms after the address was asked for`, first.status());
  const markBuilt = (/data-gn-doc="([0-9a-f]+)"/.exec(fs.readFileSync(path.join(DOCS, 'index.html'), 'utf8')) || [])[1];
  const markLive = await page.evaluate(() => document.documentElement.getAttribute('data-gn-doc'));
  check(!!markBuilt && markLive === markBuilt, `the page carries the mark of the build in docs/ (${markLive})`, { markLive, markBuilt });
  check((await screenOf()) === 'Install' && (await text()).includes("Agregá Epu'ã a tu pantalla de inicio"), 'a first visit in Safari on an iPhone shows the install page', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await shot('1-install');
  const worker = await page.evaluate(() => navigator.serviceWorker.ready.then((r) => ({ scope: r.scope, state: r.active && r.active.state })));
  check(worker.scope === SITE, `the offline worker is registered for the site's own folder (${worker.scope})`, worker);
  await tap('Seguir en el navegador', 700);
  check((await screenOf()) === 'Goal' && (await text()).includes('¿Para qué querés aprender guaraní?'), '«Seguir en el navegador» opens the goal screen', { on: await screenOf() });
  for (const t of ['hablar con mi familia', 'mi trabajo', 'salud', 'casa', 'WhatsApp']) await tap(exact(t), 250);
  await tap('Siguiente', 500);
  check((await text()).includes('¿Desde dónde empezás?'), 'its first step leads to the second', (await text()).slice(0, 160));
  await tap(exact('sé de qué se habla en casa'), 250);
  await tap(exact('frases hechas'), 300);
  await tap(exact('Elegir mi nivel'), 500);
  await tap('Tejé el primer hilo', 900);
  await tap({ sel: '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")' }, 900);
  check((await screenOf()) === 'Main', 'the first thread woven, «Empezar» opens the week path', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await shot('2-week-path');
  /* the save's name ends in the site's folder (each copy of the app keeps its own), and the copy is beside it */
  const key = 'epua.v1:' + new URL(SITE).pathname;
  const kept = await page.evaluate((k) => ({ keys: Object.keys(localStorage).sort(), save: localStorage.getItem(k), copy: localStorage.getItem(k + '.copy') }), key);
  let s = null;
  try { s = JSON.parse(kept.save); } catch (e) { s = null; }
  check(!!s && s.v === FORM && s.started === true && !!s.plan, `the progress is saved under ${key}, in form ${FORM}, with its plan`, { keys: kept.keys, v: s && s.v, started: s && s.started, plan: s && s.plan });
  check(kept.copy != null && kept.copy === kept.save, 'and once more beside it, to the letter (the copy that the builds of November 2026 do not know)', { copy: kept.copy == null ? null : kept.copy.length, save: kept.save == null ? null : kept.save.length });
  const built = await page.evaluate(() => { const w = window.gnCourse.written('A1'); return { days: w.days, units: w.units }; });
  console.log('       (the course on the site: ' + built.days + ' days written, ' + built.units + ' whole units of A1)');
  await tap({ sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 800);
  check((await screenOf()) === 'Today', 'the first day opens', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await tap('Empezar con la regla', 900);
  check((await screenOf()) === 'Teach', 'and its first lesson', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await shot('3-lesson');
  const p0 = await played();
  const label = (await listen().count()) ? await listen().getAttribute('aria-label') : null;
  if (label) { await listen().tap({ timeout: 8000 }); await page.waitForTimeout(3000); }
  const p1 = await played();
  check(!!label && p1 > p0 && sounds.some((x) => x.status === 200), `a tap on «${label}» plays a clip (${sounds.map((x) => x.file).join(', ')})`, { label, played: [p0, p1], sounds });
  const holes = await page.evaluate(() => ({ errors: [...document.querySelectorAll('.sc-logic-error,.sc-placeholder-error')].map((e) => e.textContent.slice(0, 120)), unresolved: document.querySelectorAll('.sc-interp.sc-missing,.sc-interp.sc-unresolved').length }));
  check(!holes.errors.length && !holes.unresolved, 'the lesson screen has no error and no unfilled hole', holes);

  /* ---------- 3. the same phone with no network ---------- */
  await ctx.setOffline(true);
  const problemsOnline = problems.length;
  const soundsOnline = sounds.length;
  await page.reload({ waitUntil: 'load', timeout: 60000 });
  await ready();
  const on = await screenOf();
  const s2 = await page.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, key);
  check(on === 'Main' && !!s2 && s2.started === true, 'with the network cut, the app opens again from what the worker put by, on the week path of the saved progress', { on, head: (await text()).slice(0, 160) });
  await tap({ sel: '#gn-stage a[href="Today.dc.html"]' }, 800);
  if ((await screenOf()) === 'Today') await tap('regla', 900);
  check((await screenOf()) === 'Teach', 'the lesson opens offline', { on: await screenOf(), head: (await text()).slice(0, 160) });
  const q0 = await played();
  if (await listen().count()) { await listen().tap({ timeout: 8000 }); await page.waitForTimeout(3000); }
  const q1 = await played();
  const off = sounds.slice(soundsOnline);
  check(q1 > q0 && off.length > 0 && off.every((x) => x.status === 200 && x.worker), 'and its listen button plays the clip, the sound file answered by the worker', { played: [q0, q1], off });
  await shot('4-lesson-offline');
  check(problems.length === problemsOnline, 'nothing failed while offline', problems.slice(problemsOnline, problemsOnline + 8));
  await ctx.setOffline(false);
  check(problems.length === 0, 'no console error, console warning, page error or failed request in the whole visit', problems.slice(0, 10));
  await browser.close();
  console.log(`\n${passed} checks passed, ${failed} failed`);
  console.log(failed ? 'LIVE TEST: ' + failed + ' problem(s)' : 'LIVE TEST PASS');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('LIVE TEST stopped: ' + ((e && e.stack) || e)); process.exit(2); });
