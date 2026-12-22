// The update step of the app check, round after round, with a full account of each round: what the server was asked
// and when, what the browser says of the service workers (DevTools protocol), what the page saw.
// usage: node update-probe-2.js <epua-app dir> <test folder name> <port> <rounds> [pause ms before the reload]
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const APPDIR = path.resolve(process.argv[2]);
const TESTNAME = process.argv[3] || 'dist-test-probe';
const PORT = +(process.argv[4] || 8977);
const ROUNDS = +(process.argv[5] || 8);
const PAUSE = +(process.argv[6] || 0);
const DIR = path.join(APPDIR, TESTNAME);
const BASE = 'http://localhost:' + PORT + '/';
const build = (env) => execFileSync(process.execPath, ['build.mjs'], { cwd: APPDIR, env: { ...process.env, EPUA_OUT: TESTNAME, EPUA_DOCS: '', EPUA_BUILD_DATE: 'probe build', ...env }, stdio: 'ignore' });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
let T0 = Date.now();
const at = () => '+' + String(Date.now() - T0).padStart(5, ' ');
let lines = [];
let swAnswered = 0;
const WAITCHECK = !!process.env.WAITCHECK;
const until = async (fn, ms) => { const t = Date.now(); while (!fn() && Date.now() - t < ms) await new Promise((r) => setTimeout(r, 40)); return fn(); };
const say = (s) => { lines.push(at() + ' ' + s); };
const serve = () => new Promise((done) => {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(DIR, p);
    const who = (req.headers['service-worker'] ? 'sw-script ' : '') + (req.headers['cache-control'] || '') + (req.headers['if-none-match'] ? ' inm' : '');
    if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { say('server 404 ' + req.url + ' [' + who + ']'); res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    say('server 200 ' + req.url + ' [' + who + ']');
    if (p === '/sw.js') res.on('finish', () => { swAnswered += 1; });
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    const s = fs.createReadStream(f);
    s.on('error', (e) => { say('server STREAM ERROR ' + req.url + ' ' + e.message); res.destroy(); });
    res.on('finish', () => say('server done ' + req.url));
    res.on('close', () => { if (!res.writableFinished) say('server CLOSED EARLY ' + req.url); });
    s.pipe(res);
  });
  server.listen(PORT, '127.0.0.1', () => done(server));
});
async function ready(page) {
  await page.waitForSelector('#gn-stage > .sc-host', { timeout: 10000 });
  await page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
}
const control = (page, what) => (/^[a-z]*\[|^#|^nav /.test(what) ? page.locator(what) : page.locator('#gn-stage').locator('button, a').filter({ hasText: what })).first();
const click = async (page, what, wait = 450) => { await control(page, what).click({ timeout: 5000 }); await page.waitForTimeout(wait); };
const within = (p, ms, what) => Promise.race([p, new Promise((r) => setTimeout(() => r('TIMED OUT: ' + what), ms))]);

(async () => {
  build({ EPUA_APP_VERSION: '0.1-probe-0' });
  const server = await serve();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('ServiceWorker.enable');
  cdp.on('ServiceWorker.workerVersionUpdated', (e) => e.versions.forEach((v) => say(`sw version ${v.versionId} ${v.status}/${v.runningStatus}`)));
  cdp.on('ServiceWorker.workerErrorReported', (e) => say('sw ERROR ' + JSON.stringify(e.errorMessage).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') say('page console ' + m.type() + ': ' + m.text().slice(0, 200)); });
  page.on('pageerror', (e) => say('page error ' + String(e).slice(0, 200)));
  page.on('framenavigated', (f) => { if (f === page.mainFrame()) say('page navigated'); });
  page.on('load', () => say('page load event'));
  await page.exposeFunction('__probeNote', (name, t) => say(`page note ${name} at ${Math.round(t)} ms of its own clock`));
  await page.addInitScript(() => {
    const note = (n) => { try { window.__probeNote(n, performance.now()); } catch (e) {} };
    if ('serviceWorker' in navigator) {
      note('starts, worker in charge: ' + (navigator.serviceWorker.controller ? navigator.serviceWorker.controller.scriptURL.split('/').pop() + ' ' + navigator.serviceWorker.controller.state : 'none'));
      navigator.serviceWorker.addEventListener('controllerchange', () => note('changed'));
      navigator.serviceWorker.getRegistration().then((r) => {
        if (!r) return;
        note('registration: installing ' + (r.installing ? r.installing.state : '-') + ', waiting ' + (r.waiting ? r.waiting.state : '-') + ', active ' + (r.active ? r.active.state : '-'));
        r.addEventListener('updatefound', () => {
          note('found');
          const w = r.installing;
          if (w) w.addEventListener('statechange', () => note('new worker ' + w.state));
        });
      });
    }
  });
  await page.goto(BASE + '?sw');
  await ready(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
  for (const b of ['hablar con mi familia', 'casa', 'Siguiente', 'Empezar en A1']) await click(page, b);
  await click(page, 'Tejé el primer hilo', 900);
  await click(page, 'Empezar', 700);
  let was = await page.evaluate(() => window.__gnBuild);
  let bad = 0;
  let lastSeen = -1;
  for (let k = 1; k <= ROUNDS; k++) {
    lines = [];
    T0 = Date.now();
    if (WAITCHECK) { const got = await until(() => swAnswered > lastSeen, 10000); say('before the build: the look of the page now open was ' + (got ? 'answered' : 'NOT SEEN in 10 s')); await new Promise((r) => setTimeout(r, 300)); }
    say('round ' + k + ': the build starts (the page shows ' + was + ')');
    build({ EPUA_APP_VERSION: '0.1-probe-' + k });
    say('the build is done');
    if (PAUSE) { await page.waitForTimeout(PAUSE); say('paused ' + PAUSE + ' ms'); }
    const now0 = await within(page.evaluate(() => window.__gnBuild), 3000, 'reading the build before the reload');
    say('before the reload the page shows ' + now0);
    const swAtReload = swAnswered;
    say('RELOAD');
    const r = await within(page.reload().then(() => 'reloaded', (e) => 'reload failed: ' + String(e).slice(0, 80)), 20000, 'the reload');
    say(r);
    await page.waitForFunction((old) => window.__gnBuild && window.__gnBuild !== old, was, { timeout: 15000 }).catch(() => {});
    const now = await within(page.evaluate(() => window.__gnBuild), 3000, 'reading the build');
    say('15 s at most later the page shows ' + now);
    const good = typeof now === 'string' && now !== was && /probe-/.test(now) && now.includes('probe-' + k);
    lastSeen = swAtReload + (good ? 1 : 0);
    if (!good) {
      bad += 1;
      const state = await within(page.evaluate(async () => {
        const r = await navigator.serviceWorker.getRegistration();
        const keys = await caches.keys();
        const t = performance.now();
        let fetched = '';
        try { const c = new AbortController(); setTimeout(() => c.abort(), 4000); const res = await fetch('./manifest.webmanifest', { signal: c.signal }); fetched = res.status + ' in ' + Math.round(performance.now() - t) + ' ms'; } catch (e) { fetched = 'failed: ' + e; }
        return { installing: r && r.installing ? r.installing.state : null, waiting: r && r.waiting ? r.waiting.state : null, active: r && r.active ? r.active.state : null, controller: navigator.serviceWorker.controller ? navigator.serviceWorker.controller.state : null, caches: keys, fetchThroughWorker: fetched, clock: Math.round(performance.now()) };
      }), 8000, 'asking the page for the state of things');
      say('STATE ' + JSON.stringify(state));
      console.log(`--- round ${k}: NOT SWITCHED ---`);
      console.log(lines.join('\n'));
      /* give it time and look once more */
      await new Promise((r2) => setTimeout(r2, 25000));
      const later = await within(page.evaluate(() => window.__gnBuild), 3000, 'reading the build later');
      console.log('25 s later the page shows ' + later);
      const r3 = await within(page.reload().then(() => 'reloaded', (e) => 'reload failed: ' + String(e).slice(0, 80)), 40000, 'a second reload');
      console.log('a second reload: ' + r3);
      console.log(lines.slice(-40).join('\n'));
      await within(ready(page).catch(() => {}), 15000, 'ready');
    } else {
      const ch = lines.filter((l) => /page note changed/.test(l)).map((l) => l.trim().split(' ')[0]);
      console.log(`round ${k}: switched; RELOAD at ${lines.find((l) => /RELOAD/.test(l)).trim().split(' ')[0]}, worker changed at ${ch.join(', ')}; server asked ${lines.filter((l) => /server (200|404)/.test(l)).length} times (${lines.filter((l) => /server 404/.test(l)).length} not found)`);
      if (process.env.FULL) console.log(lines.join('\n'));
      await ready(page);
    }
    was = await within(page.evaluate(() => window.__gnBuild), 3000, 'reading the build');
  }
  console.log(`rounds ${ROUNDS}; not switched ${bad}`);
  await ctx.close();
  await browser.close();
  server.close();
  build({});
})().catch((e) => { console.error(e); process.exit(2); });
