// Verifier's own tools (no helper of the tester's is used): a server that answers as GitHub Pages does and can switch
// its folder between two page loads, a phone under Playwright (persistent profile = the phone), a hand-started
// Chromium driven over a DevTools socket on the page target only, and a learner made by taps in an OLD build.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');

const ROOT = '/tmp/claude-0/s/063964463969/scratchpad/live';
const V = process.env.EPUA_V || path.join(ROOT, 'verify');
const OUT = path.join(V, 'out');
const NEW = process.env.EPUA_NEW || '/home/user/epu-/epua-app/dist-land';
const PORT = +(process.env.VPORT || 8953);
const ORIGIN = 'http://localhost:' + PORT;
const ADDR = ORIGIN + '/?sw';
const KEY = 'epua.v1:/';
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1';
const CHROME = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const SWITCHES = ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run'];
/* commit -> the VERSION of its sw.js, and a day on which it was live (the learner's study day, 16:20 local) */
const BUILDS = {
  f8b610e: { ver: '0023d94a7e', day: '2026-11-06' },
  '322ec06': { ver: '6921b49bee', day: '2026-11-09' },
  a55427c: { ver: '3d02b1e85c', day: '2026-11-10' },
  b15a8cb: { ver: 'cd02b5f64f', day: '2026-11-10' },
  d0aaaa3: { ver: 'dded30a2dc', day: '2026-11-14' },
  '2d31297': { ver: '1d792818a7', day: '2026-11-17' },
  '4f8da7e': { ver: '4825426a30', day: '2026-11-18' },
};
/* 'chain' and 'above' are learners of their own whose last old build is named here */
const LAST = { chain: '4f8da7e', above: process.env.ABOVE_BUILD || 'd0aaaa3' };
Object.keys(LAST).forEach((k) => { BUILDS[k] = BUILDS[LAST[k]]; });
const folder = (name) => (name === 'new' ? NEW : path.join(ROOT, 'builds', LAST[name] || name));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const NEWVER = /const VERSION = '([0-9a-f]+)'/.exec(fs.readFileSync(path.join(NEW, 'sw.js'), 'utf8'))[1];
const NEWBUILD = /__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(NEW, 'assets/build.js'), 'utf8'))[1];

/* ---------- server ---------- */
const MIME = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8', json: 'application/json; charset=utf-8' };
function serve() {
  const s = { dir: null, name: '', cache: 'max-age=600', log: [], dead: false, busy: 0 };
  const srv = http.createServer((q, r) => {
    const rec = { t: Date.now(), url: q.url, from: s.name, status: 0, done: 0, cond: !!q.headers['if-none-match'], swScript: q.headers['service-worker'] === 'script' };
    s.log.push(rec);
    if (s.dead) { rec.status = 'DEAD'; rec.done = Date.now(); q.socket.destroy(); return; }
    s.busy++;
    const fin = (code, h, body) => { r.writeHead(code, h); r.end(body); rec.status = code; rec.done = Date.now(); s.busy--; };
    let p = '/';
    try { p = decodeURIComponent(q.url.split('?')[0]); } catch (e) {}
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(s.dir, p);
    let st = null;
    try { st = fs.statSync(f); } catch (e) {}
    if (!f.startsWith(s.dir) || !st || !st.isFile()) {
      const nf = path.join(s.dir, '404.html');
      return fin(404, { 'Content-Type': MIME.html, 'Cache-Control': s.cache }, fs.existsSync(nf) ? fs.readFileSync(nf) : '<!doctype html><title>404</title><h1>404</h1>');
    }
    const body = fs.readFileSync(f);
    const etag = '"' + crypto.createHash('md5').update(body).digest('hex') + '"';
    const h = { 'Content-Type': MIME[path.extname(f).slice(1)] || 'application/octet-stream', 'Cache-Control': s.cache, ETag: etag, 'Last-Modified': st.mtime.toUTCString() };
    if (q.headers['if-none-match'] === etag) return fin(304, h);
    fin(200, h, body);
  });
  return new Promise((ok, no) => {
    srv.on('error', no);
    srv.listen(PORT, '127.0.0.1', () => ok({
      s,
      use(name) { s.dir = folder(name); s.name = name; },
      mark: () => s.log.length,
      /* a request for sw.js that arrived after `from` has been answered, and the server has been quiet for a second */
      async swAsked(from, most) {
        const t0 = Date.now();
        let hit = null;
        while (Date.now() - t0 < (most || 12000)) {
          hit = s.log.slice(from).find((e) => /^\/sw\.js/.test(e.url) && e.done);
          if (hit) break;
          await sleep(80);
        }
        await this.quiet(1000);
        return hit;
      },
      async quiet(ms) {
        const t0 = Date.now();
        for (;;) {
          const last = s.log.length ? Math.max(...s.log.slice(-6).map((e) => e.done || e.t)) : 0;
          if (!s.busy && Date.now() - last >= ms) return;
          if (Date.now() - t0 > 20000) return;
          await sleep(80);
        }
      },
      lines: (from) => s.log.slice(from).map((e) => `${e.status} ${e.url} [${e.from}]${e.cond ? ' cond' : ''}${e.swScript ? ' sw-script' : ''}`),
      stop: () => new Promise((r) => { srv.closeAllConnections(); srv.close(() => r()); }),
    }));
  });
}
/* sha-256 (hex) of every file of a folder, by its path from the folder */
function hashes(name) {
  const dir = folder(name);
  const out = {};
  const walk = (d) => fs.readdirSync(d).forEach((n) => { const f = path.join(d, n); if (fs.statSync(f).isDirectory()) walk(f); else out['/' + path.relative(dir, f)] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'); });
  walk(dir);
  out['/'] = out['/index.html'];
  return out;
}

/* ---------- the phone under Playwright ---------- */
async function phone(profile) {
  const { chromium } = require('playwright');
  return chromium.launchPersistentContext(profile, { viewport: { width: 390, height: 844 }, userAgent: UA, hasTouch: true, isMobile: true, deviceScaleFactor: 2, args: SWITCHES });
}
/* the phone's date moved to `iso` (for pages opened after this call) */
const clockAt = (page, iso) => page.addInitScript((t0) => {
  if (window.__vClock) return;
  window.__vClock = 1;
  const R = Date;
  const d = t0 - R.now();
  function F(...a) { if (!new.target) return new R(R.now() + d).toString(); return a.length ? new R(...a) : new R(R.now() + d); }
  F.prototype = R.prototype; F.now = () => R.now() + d; F.parse = R.parse; F.UTC = R.UTC;
  window.Date = F;
}, Date.parse(iso));
/* every write to the save made by THIS page (setItem, removeItem, clear), with its time: who writes, and when */
const spy = (target) => target.addInitScript((KEY) => {
  if (window.__vWrites) return;
  window.__vWrites = [];
  const P = Storage.prototype;
  const set = P.setItem, rem = P.removeItem, clr = P.clear;
  P.setItem = function (k, v) {
    if (this === window.localStorage && k === KEY) {
      window.__vWrites.push({ t: Date.now(), op: 'set', len: String(v).length, v: (/^\{"v":(\d+)/.exec(String(v)) || [])[1] || '?' });
      /* the first text this tab wrote, kept across its reloads (and how many writes it made in all) */
      try { if (window.sessionStorage.getItem('__vFirst') == null) set.call(window.sessionStorage, '__vFirst', String(v)); set.call(window.sessionStorage, '__vCount', String(+(window.sessionStorage.getItem('__vCount') || 0) + 1)); } catch (e) {}
    }
    return set.apply(this, arguments);
  };
  P.removeItem = function (k) { if (this === window.localStorage && k === KEY) window.__vWrites.push({ t: Date.now(), op: 'remove' }); return rem.apply(this, arguments); };
  P.clear = function () { if (this === window.localStorage) window.__vWrites.push({ t: Date.now(), op: 'clear' }); return clr.apply(this, arguments); };
  window.__vHeard = [];
  window.addEventListener('storage', (e) => { if (e.key === KEY) window.__vHeard.push({ t: Date.now(), len: e.newValue == null ? null : e.newValue.length, v: (/^\{"v":(\d+)/.exec(String(e.newValue)) || [])[1] || '?' }); }, true);
}, KEY);
const writes = (page) => page.evaluate(() => (window.__vWrites || []).slice()).catch(() => null);
const heard = (page) => page.evaluate(() => (window.__vHeard || []).slice()).catch(() => null);
const scr = (page) => page.evaluate(() => { const h = document.querySelector('#gn-stage > .sc-host'); if (!h) return null; const n = h.querySelector('.sc-host'); return (n || h).getAttribute('data-sc-name'); }).catch(() => null);
const build = (page) => page.evaluate(() => window.__gnBuild || null).catch(() => null);
const txt = (page) => page.evaluate(() => ((document.querySelector('#gn-stage') || document.body).innerText || '').replace(/\s+/g, ' ').trim()).catch(() => '');
const whole = (page) => page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' ').trim()).catch(() => '');
const stored = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const keys = (page) => page.evaluate(() => Object.keys(localStorage));
const boxes = (page) => page.evaluate(() => [...document.querySelectorAll('.sc-logic-error, .sc-placeholder-error')].map((e) => (e.textContent || '').slice(0, 160))).catch(() => ['?']);
const ctl = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button, #gn-stage a')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).map((e) => (e.getAttribute('aria-label') ? '[' + e.getAttribute('aria-label') + '] ' : '') + (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 48)).slice(0, 50)).catch(() => []);
async function up(page, ms) {
  await page.waitForSelector('#gn-stage > .sc-host', { timeout: ms || 15000 });
  await page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(400);
}
const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const just = (t) => new RegExp('^\\s*' + rx(t) + '\\s*$');
const el = (page, what) => (typeof what === 'string' && /^(#|xpath=)/.test(what) ? page.locator(what) : page.locator('#gn-stage').locator('button, a').filter({ hasText: what })).first();
async function hit(page, what, wait) {
  try { await el(page, what).tap({ timeout: 7000 }); } catch (e) {
    const err = new Error('no tap on «' + String(what) + '» (screen ' + (await scr(page)) + '): ' + String(e.message).split('\n')[0]);
    err.controls = await ctl(page);
    throw err;
  }
  await page.waitForTimeout(wait == null ? 450 : wait);
}
const there = async (page, what) => { try { const l = el(page, what); return (await l.count()) > 0 && (await l.isVisible()); } catch (e) { return false; } };
const nav = (page, name) => hit(page, `#gn-stage nav a:has-text("${name}")`, 600);
const items = (page, ids) => page.evaluate((ids) => { const C = window.gnCourse; return ids.map((x) => { const it = typeof x === 'string' ? C.item(x) : x; return { id: it.id, kind: it.kind, answer: it.answer, options: (it.options || []).map((o) => C.plain(o)), tiles: (it.tiles || []).map((t) => C.plain(t)) }; }); }, ids);
/* one question answered right or wrong, by the buttons a learner sees */
async function answer(page, it, right) {
  if (it.kind === 'build') {
    const order = right ? it.tiles : it.tiles.slice().reverse();
    for (const t of order) await hit(page, `#gn-stage button[aria-label="${t}"], #gn-stage button[aria-label="Poner ${t}"]`, 170);
    return;
  }
  const k = right ? it.answer : it.answer === 1 ? 2 : it.answer - 1;
  await hit(page, new RegExp('^\\s*\\d*\\s*' + rx(it.options[k - 1]) + '\\s*$'), 250);
}

/* ---------- a hand-started Chromium: DevTools on the page target only, no debugger on any worker ---------- */
async function byHand(profile, dport) {
  for (const n of ['SingletonLock', 'SingletonCookie', 'SingletonSocket']) fs.rmSync(path.join(profile, n), { force: true });
  const cp = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', ...SWITCHES, '--remote-debugging-port=' + dport, '--user-data-dir=' + profile, '--window-size=390,844', '--user-agent=' + UA, 'about:blank'], { stdio: 'ignore' });
  let target = null;
  for (let i = 0; i < 150 && !target; i++) {
    try { const list = await (await fetch('http://127.0.0.1:' + dport + '/json/list')).json(); target = list.find((t) => t.type === 'page'); } catch (e) {}
    if (!target) await sleep(100);
  }
  if (!target) { cp.kill('SIGKILL'); throw new Error('the hand-started Chromium gave no page target'); }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = () => no(new Error('no DevTools socket')); });
  let n = 0;
  const pend = {};
  const events = [];
  const subs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } else if (d.method) { events.push(d); subs.forEach((f) => { try { f(d); } catch (e) {} }); } };
  const send = (method, params) => new Promise((ok) => { const i = ++n; pend[i] = ok; ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
  const ev = async (expr) => { const r = await Promise.race([send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), sleep(8000).then(() => null)]); return r && r.result && r.result.result ? r.result.result.value : undefined; };
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  return {
    pid: cp.pid, send, ev, events, on: (f) => subs.push(f),
    targets: async () => (await (await fetch('http://127.0.0.1:' + dport + '/json/list')).json()).map((t) => t.type + ' ' + t.url),
    async close() { try { ws.close(); } catch (e) {} cp.kill('SIGTERM'); await sleep(700); try { process.kill(cp.pid, 0); cp.kill('SIGKILL'); } catch (e) {} },
  };
}

function copy(from, to) { fs.rmSync(to, { recursive: true, force: true }); fs.cpSync(from, to, { recursive: true }); for (const n of ['SingletonLock', 'SingletonCookie', 'SingletonSocket']) fs.rmSync(path.join(to, n), { force: true }); }
const put = (name, data) => { fs.mkdirSync(OUT, { recursive: true }); const f = path.join(OUT, name); fs.writeFileSync(f, JSON.stringify(data, null, 1)); return f; };
function logger() { const t0 = Date.now(); const lines = []; const say = (s) => { const l = '+' + ((Date.now() - t0) / 1000).toFixed(1).padStart(6) + 's ' + s; lines.push(l); console.log(l); }; return { say, lines }; }

module.exports = { ROOT, V, OUT, NEW, PORT, ORIGIN, ADDR, KEY, UA, BUILDS, NEWVER, NEWBUILD, folder, sleep, serve, hashes, phone, clockAt, spy, writes, heard, scr, build, txt, whole, stored, keys, boxes, ctl, up, rx, just, el, hit, there, nav, items, answer, byHand, copy, put, logger };
