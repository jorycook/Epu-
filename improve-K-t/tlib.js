// Helpers for the independent test of group K: a static server whose folder can be switched (the new build, or a
// published one, at the same address), an iPhone-sized page, taps, the app "put aside", a faked clock.
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const HERE = __dirname;
const NEW = path.join(HERE, 'app');
const PUB1 = path.join(HERE, 'pub-f9d98cc', 'docs');
const PUB0 = path.join(HERE, 'pub-872e705', 'docs');
const KEY = 'epua.v1:/';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const DAY = 864e5;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };

function serve(ref) {
  return new Promise((done, fail) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x/').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const dir = ref.dir;
      /* a file the test refuses (404) or holds back (never answered) */
      if (ref.refuse && ref.refuse.test(p)) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('refused'); return; }
      if (ref.hold && ref.hold.test(p)) { return; }
      const f = path.join(dir, p);
      if (!f.startsWith(dir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    });
    server.on('error', fail);
    server.listen(0, '127.0.0.1', () => done(server));
  });
}

async function setup(opts) {
  opts = opts || {};
  const ref = { dir: opts.dir || NEW, refuse: null, hold: null };
  const server = await serve(ref);
  const BASE = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const vp = opts.small ? { width: 375, height: 667 } : { width: 390, height: 844 };
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: IPHONE, serviceWorkers: 'block', ...(opts.ctx || {}) });
  const problems = [];
  async function newPage(label) {
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') problems.push((label || '') + ' console: ' + m.text().slice(0, 300)); });
    page.on('pageerror', (e) => problems.push((label || '') + ' pageerror: ' + String(e).slice(0, 400)));
    return page;
  }
  async function close() { await browser.close(); await new Promise((r) => server.close(r)); }
  return { server, BASE, browser, ctx, newPage, close, problems, ref };
}

async function ready(page) {
  await page.waitForSelector('#gn-stage > .sc-host', { timeout: 20000 });
  await page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
}
/* the real path: a save put under KEY, then the app opened as a phone opens it. clock: a fake clock (running) first */
async function open(page, S, save, opts) {
  opts = opts || {};
  await page.goto(S.BASE + 'licenses.txt');
  await page.evaluate(([k, s]) => { localStorage.clear(); sessionStorage.clear(); if (s) localStorage.setItem(k, typeof s === 'string' ? s : JSON.stringify(s)); localStorage.setItem(k + '.browser', String(Date.now())); sessionStorage.setItem(k + '.browser', '1'); }, [KEY, save || null]);
  if (opts.clock !== false && !page.__clock) { await page.clock.install({ time: opts.time || new Date() }); page.__clock = true; }
  await page.goto(S.BASE);
  await ready(page);
}
/* the app closed and opened again (the same storage) */
async function reopen(page, S) { await page.goto(S.BASE); await ready(page); }
async function reload(page) { await page.reload(); await ready(page); }
const hide = (page) => page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
const show = (page) => page.evaluate(() => { delete document.visibilityState; delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
/* the app put aside for ms: the event a phone sends, the time passing while nothing runs, the event on return */
async function aside(page, ms, wait) {
  await hide(page);
  await page.clock.fastForward(ms);
  await show(page);
  await page.waitForTimeout(wait == null ? 700 : wait);
}
const screenOf = (page) => page.evaluate(() => {
  const h = document.querySelector('#gn-stage > .sc-host');
  const inner = h && h.querySelector('.sc-host');
  return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null;
});
const text = async (page) => (await page.evaluate(() => (document.querySelector('#gn-stage') || document.body).innerText || '')).replace(/\s+/g, ' ');
const saved = (page) => page.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return 'NOT JSON'; } }, KEY);
const savedText = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const putSave = (page, s) => page.evaluate(([k, s]) => localStorage.setItem(k, typeof s === 'string' ? s : JSON.stringify(s)), [KEY, s]);
const controls = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button, #gn-stage a')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).map((el) => (el.getAttribute('aria-label') ? '[' + el.getAttribute('aria-label') + '] ' : '') + (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (t) => new RegExp('^\\s*' + esc(t) + '\\s*$');
function control(page, what) {
  if (what && what.sel) return page.locator(what.sel).first();
  if (what && what.aria) return page.locator(`#gn-stage [aria-label="${what.aria}"]`).first();
  return page.locator('#gn-stage').locator('button, a').filter({ hasText: what }).first();
}
async function tap(page, what, wait = 450, force) {
  try { await control(page, what).tap({ timeout: 5000, force: !!force }); }
  catch (e) { const err = new Error(`could not tap "${what && what.sel ? what.sel : what && what.aria ? what.aria : String(what)}" on ${await screenOf(page)}: ${String(e.message).split('\n')[0]}\n controls: ${JSON.stringify(await controls(page))}`); throw err; }
  await page.waitForTimeout(wait);
}
const has = async (page, what) => (await control(page, what).count()) > 0 && (await control(page, what).isVisible());
const shot = (page, name) => { fs.mkdirSync(path.join(HERE, 'shots'), { recursive: true }); return page.screenshot({ path: path.join(HERE, 'shots', name + '.png') }); };
const clockOf = (page) => page.evaluate(() => { const el = [...document.querySelectorAll('#gn-stage [aria-label]')].find((e) => /^Tiempo/.test(e.getAttribute('aria-label') || '')); return el ? el.getAttribute('aria-label') : null; });
const secsOf = (label) => { const m = /(\d+):(\d\d)/.exec(label || ''); return m ? +m[1] * 60 + +m[2] : null; };
const dotsOf = (page) => page.evaluate(() => { const el = [...document.querySelectorAll('#gn-stage [aria-label]')].find((e) => /^(Pregunta \d+ de|Terminado)/.test(e.getAttribute('aria-label') || '')); return el ? el.getAttribute('aria-label') : null; });
const listOf = (page, kind, id) => page.evaluate(([kind, id]) => { const C = window.gnCourse; const raw = kind === 'day' ? C.day(id).grammar.exam : kind === 'test' ? C.units().filter((u) => C.sid(u.n, 't') === id)[0].test : C.mini(id).items; return raw.map((x) => (typeof x === 'string' ? C.item(x) : x)).map((it) => ({ id: it.id, kind: it.kind, answer: it.answer, options: (it.options || []).map((o) => C.plain(o)), tiles: (it.tiles || []).map((t) => C.plain(t)), bank: it.bank || null, join: it.join || '' })); }, [kind, id]);
async function answerOne(page, it, right) {
  if (it.kind === 'choice') {
    const k = right ? it.answer : (it.answer % it.options.length) + 1;
    await tap(page, new RegExp('^\\s*' + k + '\\s*' + esc(it.options[k - 1]) + '\\s*$'), 200);
    return k;
  }
  if (it.kind === 'build') {
    const order = right ? it.tiles : it.tiles.slice().reverse();
    for (const t of order) await tap(page, { sel: `#gn-stage button[aria-label="${t}"]` }, 150);
    return order.join(' ');
  }
  if (it.kind === 'spell') { await page.locator('#gn-stage input').first().fill(right ? String(it.answer) : 'x'); await page.waitForTimeout(150); return right ? it.answer : 'x'; }
  throw new Error('no way to answer a ' + it.kind + ' item here: ' + it.id);
}
/* answer the next n questions of the runner (from question `from`), going on with «Siguiente» */
async function answerRun(page, list, from, n, opts) {
  for (let k = from; k < from + n && k < list.length; k++) {
    await answerOne(page, list[k], !(opts && opts.wrong));
    if (k < list.length - 1) await tap(page, /Siguiente/, 220);
    else if (!(opts && opts.stayOnLast)) await tap(page, /Terminar/, 400);
  }
}
const iso = (n) => { const d = new Date(Date.now() + (n || 0) * DAY); const p = (x) => (x < 10 ? '0' : '') + x; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };
const plan = (m, target) => ({ start: iso(-3), target: target == null ? null : iso(target), pace: 'fit', minutes: m || 30 });
const full = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
function base(extra) { return Object.assign({ v: 1, started: true, level: 'A1', plan: plan(30), plans: {}, done: {}, tests: {}, exams: {}, mistakes: [], typed: [], seen: [iso(-1)] }, extra || {}); }
/* units 1..n whole (six days and the week test), as a saved state; days: how many days of unit n+1 are done */
function doneUnits(n, days, noTestOf) {
  const done = {}; const tests = {};
  const uu = (u) => (u < 10 ? '0' : '') + u;
  for (let u = 1; u <= n; u++) {
    for (let d = 1; d <= 6; d++) done[`a1u${uu(u)}d${d}`] = Object.assign({}, full);
    if (u !== noTestOf) tests[`a1u${uu(u)}t`] = { id: `a1u${uu(u)}t`, score: 17, of: 20, used: 600, areas: { vocab: { right: 5, of: 6 }, grammar: { right: 7, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 2, of: 3 } }, at: Date.now() - 2 * DAY };
  }
  for (let d = 1; d <= (days || 0); d++) done[`a1u${uu(n + 1)}d${d}`] = Object.assign({}, full);
  return { done, tests };
}
/* a finding's verdict: prints what was seen, exits 1 when the build shows the fault */
function verdict(name, failed, seen) {
  console.log((failed ? 'FAIL ' : 'ok   ') + name);
  (Array.isArray(seen) ? seen : [seen]).forEach((l) => console.log('   ' + l));
  return failed;
}
module.exports = { HERE, NEW, PUB1, PUB0, KEY, DAY, setup, ready, open, reopen, reload, hide, show, aside, screenOf, text, saved, savedText, putSave, controls, tap, has, exact, esc, shot, clockOf, secsOf, dotsOf, listOf, answerOne, answerRun, iso, plan, full, base, doneUnits, verdict };
