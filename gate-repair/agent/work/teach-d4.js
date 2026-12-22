/* The teach pages of unit 5 day 4 after the trim, and the day's round and mission: what a learner reads. */
'use strict';
const path = require('path');
const http = require('http');
const fs = require('fs');
const { chromium } = require('playwright');
const DIR = process.env.GATE_DIR || '/home/user/epu-gG/epua-app/dist-g';
const PORT = +(process.env.PORT || 8962);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.txt': 'text/plain; charset=utf-8' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIR, p);
  fs.readFile(f, (e, buf) => { if (e) { res.writeHead(404); res.end('no'); return; } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(buf); });
});
(async () => {
  await new Promise((r) => server.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const bad = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') bad.push(m.text()); });
  page.on('pageerror', (e) => bad.push(String(e)));
  const base = 'http://localhost:' + PORT + '/';
  await page.goto(base + '?gntest&screen=Teach&level=A1&cur=a1u05d4');
  await page.waitForSelector('#gn-stage .sc-host');
  await page.waitForTimeout(400);
  const text = async () => (await page.locator('#gn-stage').innerText()).replace(/\s+/g, ' ').trim();
  console.log('PAGE 1: ' + (await text()));
  await page.screenshot({ path: '/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/shots/teach-d4-p1.png' });
  const next = page.locator('#gn-stage button, #gn-stage a').filter({ hasText: /^\s*Siguiente:/ });
  if (await next.count()) { await next.first().click(); await page.waitForTimeout(500); console.log('PAGE 2: ' + (await text())); await page.screenshot({ path: '/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/shots/teach-d4-p2.png' }); }
  const facts = await page.evaluate(() => { const C = window.gnCourse; C.setLevel('A1'); return { say: C.sayings('a1u05d4').map((p) => p.key + ' ' + C.plain(p.gn) + ' = ' + C.plain(p.es)), mission: C.mission('a1u05d4', null) }; });
  console.log('ROUND: ' + JSON.stringify(facts.say));
  console.log('MISSION: ' + JSON.stringify(facts.mission));
  console.log('console problems: ' + JSON.stringify(bad));
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(2); });
