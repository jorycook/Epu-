// a page that is served one build's files whatever the server serves (an old tab beside a new one, at the same address)
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./tlib');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
async function asBuild(page, dir) {
  await page.route('**/*', async (route) => {
    let p = decodeURIComponent(new URL(route.request().url()).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(dir, p);
    if (!f.startsWith(dir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return route.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
    return route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', headers: { 'Cache-Control': 'no-store' }, body: fs.readFileSync(f) });
  });
}
/* a second tab of the same browser: the same storage, nothing cleared */
async function beside(page, S) {
  await page.goto(S.BASE + 'licenses.txt');
  await page.evaluate((k) => { sessionStorage.setItem(k + '.browser', '1'); }, L.KEY);
  await page.goto(S.BASE);
  await L.ready(page);
}
const buildOf = (page) => page.evaluate(() => window.__gnBuild || null);
module.exports = { asBuild, beside, buildOf };
