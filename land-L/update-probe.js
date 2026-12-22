// How long after a page opens does a newer build take over (the app-check's last update step, timed)?
// usage: node update-probe.js <epua-app dir> <test folder name> <port> <rounds>
// Each round: a new build of the test copy (another version name), the page reloaded, and the times (ms after the
// navigation started, by performance.now()) at which the page's load event came, the newer worker was found, and the
// worker in charge changed. The app switches to the newer build before the first tap only if that change comes within
// 5000 ms (gn-app.js, "offline copy").
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const APPDIR = path.resolve(process.argv[2]);
const TESTNAME = process.argv[3] || 'dist-test-probe';
const PORT = +(process.argv[4] || 8977);
const ROUNDS = +(process.argv[5] || 8);
const DIR = path.join(APPDIR, TESTNAME);
const BASE = 'http://localhost:' + PORT + '/';
const build = (env) => execFileSync(process.execPath, ['build.mjs'], { cwd: APPDIR, env: { ...process.env, EPUA_OUT: TESTNAME, EPUA_DOCS: '', EPUA_BUILD_DATE: 'probe build', ...env }, stdio: 'ignore' });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
const asked = [];
const serve = () => new Promise((done) => {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(DIR, p);
    asked.push(req.url);
    if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(f).pipe(res);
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

(async () => {
  const t00 = Date.now();
  build({ EPUA_APP_VERSION: '0.1-probe-0' });
  const buildMs = Date.now() - t00;
  const sw = fs.readFileSync(path.join(DIR, 'sw.js'), 'utf8');
  const listed = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1]);
  const bytes = listed.reduce((n, f) => n + fs.statSync(path.join(DIR, f === './' ? 'index.html' : f)).size, 0);
  console.log(`app ${APPDIR}; one build takes ${buildMs} ms; the install lists ${listed.length} files, ${(bytes / 1e6).toFixed(2)} MB`);
  const server = await serve();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  let notes = {};
  await page.exposeFunction('__probeNote', (name, t) => { if (!(name in notes)) notes[name] = Math.round(t); });
  await page.addInitScript(() => {
    const say = (n) => { try { window.__probeNote(n, performance.now()); } catch (e) {} };
    window.addEventListener('load', () => say('load'));
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => say('changed'));
      navigator.serviceWorker.getRegistration().then((r) => {
        if (!r) return;
        r.addEventListener('updatefound', () => {
          say('found');
          const w = r.installing;
          if (w) w.addEventListener('statechange', () => say('state:' + w.state));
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
  const rows = [];
  for (let k = 1; k <= ROUNDS; k++) {
    build({ EPUA_APP_VERSION: '0.1-probe-' + k });
    notes = {};
    asked.length = 0;
    const t0 = Date.now();
    await page.reload();
    const firstNotes = notes;
    await page.waitForFunction((old) => window.__gnBuild && window.__gnBuild !== old, was, { timeout: 15000 }).catch(() => {});
    const waited = Date.now() - t0;
    /* the notes of the first load (before the app restarted itself) are the ones wanted: a restart starts new ones */
    await ready(page);
    const now = await page.evaluate(() => window.__gnBuild);
    const row = { round: k, switched: now !== was, waitedMs: waited, load: firstNotes.load, found: firstNotes.found, installed: firstNotes['state:installed'], activated: firstNotes['state:activated'], changed: firstNotes.changed, fetched: asked.length };
    rows.push(row);
    console.log(JSON.stringify(row));
    if (now === was) {
      /* not switched: the newer copy is in charge but the page kept the old one; a reload takes it, so the next round starts clean */
      await page.reload();
      await ready(page);
    }
    was = await page.evaluate(() => window.__gnBuild);
  }
  const ch = rows.map((r) => r.changed).filter((x) => typeof x === 'number').sort((a, b) => a - b);
  console.log(`rounds ${rows.length}; switched before the first tap ${rows.filter((r) => r.switched).length}; the change of worker came at ${ch.join(', ')} ms (the app's window is 5000 ms)`);
  await ctx.close();
  await browser.close();
  server.close();
  build({});
})().catch((e) => { console.error(e); process.exit(2); });
