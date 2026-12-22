// Shared tools for the update tests: a static server that serves as GitHub Pages does and can switch its folder
// between two page loads, a phone (Chromium, 390 x 844, an iPhone's user agent), taps, and a learner made by taps in
// an old build. Nothing here writes a save by hand.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const LIVE = '/tmp/claude-0/s/063964463969/scratchpad/live';
const NEWDIR = process.env.EPUA_NEW || '/home/user/epu-/epua-app/dist-land';
const OUT = process.env.EPUA_OUT || path.join(LIVE, 'out');
const PHONES = process.env.EPUA_PHONES || path.join(LIVE, 'phones');
const PORT = +(process.env.PORT || 8951);
/* the folder the site stands in at its address: '/' is a server root; EPUA_PREFIX=/name/ serves it the way a project
   site of GitHub Pages stands, under a folder (the save key and the worker's store are named after it) */
const PREFIX = process.env.EPUA_PREFIX || '/';
const BASE = 'http://localhost:' + PORT + PREFIX;
const ADDRESS = BASE + '?sw';
const KEY = 'epua.v1:' + PREFIX;
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const CHROME = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const DAY = 864e5;
/* the seven builds a phone can hold: the VERSION of its sw.js and a day on which it was the live one (the learner's first day) */
const BUILDS = {
  f8b610e: { version: '0023d94a7e', day: '2026-11-05', shell: 'A' },
  '322ec06': { version: '6921b49bee', day: '2026-11-09', shell: 'B' },
  a55427c: { version: '3d02b1e85c', day: '2026-11-10', shell: 'B' },
  b15a8cb: { version: 'cd02b5f64f', day: '2026-11-10', shell: 'B' },
  d0aaaa3: { version: 'dded30a2dc', day: '2026-11-12', shell: 'B' },
  '2d31297': { version: '1d792818a7', day: '2026-11-17', shell: 'C' },
  '4f8da7e': { version: '4825426a30', day: '2026-11-18', shell: 'C' },
};
const NEWVERSION = (/const VERSION = '([0-9a-f]+)'/.exec(fs.readFileSync(path.join(NEWDIR, 'sw.js'), 'utf8')) || [])[1];
const dirOf = (commit) => (commit === 'new' ? NEWDIR : path.join(LIVE, 'builds', commit));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 16);

/* ---------- the server: as GitHub Pages serves a folder ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
function startServer(opts) {
  opts = opts || {};
  const st = { dir: null, label: '', cache: opts.cache || 'max-age=600', delay: opts.delay || 0, log: [], n: 0, open: 0 };
  const etags = {};
  const server = http.createServer((req, res) => {
    const dir = st.dir;
    const label = st.label;
    const e = { n: ++st.n, t: Date.now(), url: req.url, from: label, dest: req.headers['sec-fetch-dest'] || '', sw: req.headers['service-worker'] || '', inm: req.headers['if-none-match'] ? 1 : 0, cc: req.headers['cache-control'] || '', status: 0, done: 0 };
    st.log.push(e);
    st.open += 1;
    const end = (status, headers, body) => { e.status = status; res.writeHead(status, headers); res.end(body); e.done = Date.now(); st.open -= 1; };
    const answer = () => {
      let p;
      try { p = decodeURIComponent(new URL(req.url, BASE).pathname); } catch (err) { p = '/__bad__'; }
      if (PREFIX !== '/') p = p.startsWith(PREFIX) ? '/' + p.slice(PREFIX.length) : '/__outside__';
      if (p.endsWith('/')) p += 'index.html';
      const f = dir ? path.join(dir, p) : '';
      if (!dir || !f.startsWith(dir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) {
        const nf = dir ? path.join(dir, '404.html') : '';
        const body = nf && fs.existsSync(nf) ? fs.readFileSync(nf) : Buffer.from('<!doctype html><title>Site not found</title><h1>404</h1><p>There isn\'t a GitHub Pages site here.</p>');
        return end(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': st.cache }, body);
      }
      const stat = fs.statSync(f);
      const k = f + ':' + stat.mtimeMs + ':' + stat.size;
      const body = fs.readFileSync(f);
      const tag = etags[k] || (etags[k] = '"' + sha(body) + '"');
      const headers = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': st.cache, ETag: tag, 'Last-Modified': stat.mtime.toUTCString() };
      if (req.headers['if-none-match'] === tag) return end(304, headers);
      end(200, headers, body);
    };
    /* a connection that drops: once st.cut is set, every request after its first `after` ones (the worker's own
       script apart) gets no answer, the socket is destroyed */
    if (st.cut && !/\/sw\.js(\?|$)/.test(req.url)) {
      st.cut.count = (st.cut.count || 0) + 1;
      if (st.cut.count > st.cut.after) { e.status = 'CUT'; e.done = Date.now(); st.open -= 1; req.socket.destroy(); return; }
    }
    if (st.delay) setTimeout(answer, st.delay); else answer();
  });
  return new Promise((done, fail) => {
    server.on('error', fail);
    server.listen(PORT, '127.0.0.1', () => done({
      st,
      log: st.log,
      setDir(commit) { st.dir = commit === 'empty' ? null : dirOf(commit); st.label = commit; },
      setCache(c) { st.cache = c; },
      mark() { return st.log.length; },
      /* the requests since a mark, as short lines */
      since(mark) { return st.log.slice(mark).map((e) => `${e.status} ${e.url} [${e.from}]${e.sw ? ' sw-script' : ''}${e.inm ? ' conditional' : ''}`); },
      /* waits until a request for sw.js that came after the mark has been answered, then for the server to be quiet */
      async swChecked(mark, ms) {
        const t0 = Date.now();
        while (Date.now() - t0 < (ms || 15000)) {
          const hit = st.log.slice(mark).find((e) => /\/sw\.js(\?|$)/.test(e.url) && e.done);
          if (hit) { await this.quiet(1200); return hit; }
          await sleep(100);
        }
        return null;
      },
      async quiet(ms, most) {
        const t0 = Date.now();
        for (;;) {
          const last = st.log.length ? Math.max(...st.log.slice(-5).map((e) => e.done || e.t)) : 0;
          if (!st.open && Date.now() - last >= ms) return true;
          if (Date.now() - t0 > (most || 30000)) return false;
          await sleep(100);
        }
      },
      close() { return new Promise((r) => { server.closeAllConnections && server.closeAllConnections(); server.close(() => r()); }); },
    }));
  });
}

/* every file of a folder by the hash of its content: which build a page's file came from */
function hashesOf(commit) {
  const dir = dirOf(commit);
  const out = {};
  (function walk(d) {
    for (const n of fs.readdirSync(d)) {
      const f = path.join(d, n);
      if (fs.statSync(f).isDirectory()) walk(f); else out[PREFIX + path.relative(dir, f)] = sha(fs.readFileSync(f));
    }
  })(dir);
  out[PREFIX] = out[PREFIX + 'index.html'];
  return out;
}

/* ---------- the phone ---------- */
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: IPHONE };
/* a persistent profile is the phone: its stored data, its service worker and its HTTP cache stay in the folder */
async function openPhone(profile, extra) {
  const { chromium } = require('playwright');
  const ctx = await chromium.launchPersistentContext(profile, { ...PHONE, ...(extra || {}), args: ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run'] });
  return ctx;
}
/* the phone's clock moved by offset ms, for one page (a learner who studied in November); 0 leaves the clock alone */
const shiftClock = (page, offset) => page.addInitScript((offset) => {
  if (!offset || window.__clockShifted) return;
  window.__clockShifted = offset;
  const Real = Date;
  const now = () => Real.now() + offset;
  function Fake(...a) { if (!new.target) return new Real(now()).toString(); return a.length ? new Real(...a) : new Real(now()); }
  Fake.prototype = Real.prototype;
  Fake.now = now;
  Fake.parse = Real.parse;
  Fake.UTC = Real.UTC;
  window.Date = Fake;
}, offset);
const standalone = (ctxOrPage) => ctxOrPage.addInitScript(() => { try { Object.defineProperty(navigator, 'standalone', { get: () => true }); } catch (e) {} });

/* a page with everything that goes wrong on it written down */
async function newPage(ctx, label, problems, opts) {
  opts = opts || {};
  const page = await ctx.newPage();
  page.__label = label;
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push({ page: label, what: m.type() + ': ' + m.text().slice(0, 300) }); });
  page.on('pageerror', (e) => problems.push({ page: label, what: 'pageerror: ' + String(e).slice(0, 300) }));
  page.on('response', (r) => { if (r.status() >= 400) problems.push({ page: label, what: 'HTTP ' + r.status() + ' ' + r.url() }); });
  page.on('requestfailed', (r) => { const why = (r.failure() && r.failure().errorText) || ''; if (!/ERR_ABORTED/.test(why)) problems.push({ page: label, what: 'request failed ' + r.url() + ' ' + why }); });
  if (opts.offset) await shiftClock(page, opts.offset);
  if (opts.standalone) await standalone(page);
  return page;
}
async function ready(page, ms) {
  await page.waitForSelector('#gn-stage > .sc-host', { timeout: ms || 15000 });
  await page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForTimeout(350);
}
const screenOf = (page) => page.evaluate(() => {
  const h = document.querySelector('#gn-stage > .sc-host');
  const inner = h && h.querySelector('.sc-host');
  return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null;
});
const text = async (page) => (await page.evaluate(() => (document.querySelector('#gn-stage') || document.body).innerText || '')).replace(/\s+/g, ' ').trim();
const has = async (page, t) => (await text(page)).includes(t);
const raw = (page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const saved = async (page) => { const t = await raw(page); try { return JSON.parse(t || 'null'); } catch (e) { return 'NOT JSON: ' + t; } };
const storage = (page) => page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
const controls = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button, #gn-stage a')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }).map((el) => (el.getAttribute('aria-label') ? '[' + el.getAttribute('aria-label') + '] ' : '') + (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50)).slice(0, 60));
const health = (page) => page.evaluate(() => {
  const stage = document.querySelector('#gn-stage');
  const h = stage && stage.querySelector(':scope > .sc-host');
  const inner = h && h.querySelector('.sc-host');
  const vis = stage ? [...stage.querySelectorAll('*')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; }).length : 0;
  const t = ((stage && stage.innerText) || '').replace(/\s+/g, ' ').trim();
  return {
    build: window.__gnBuild || null,
    name: inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null,
    chars: t.length,
    visible: vis,
    errors: [...document.querySelectorAll('.sc-logic-error,.sc-placeholder-error')].map((e) => e.textContent.slice(0, 200)),
    unresolved: document.querySelectorAll('.sc-interp.sc-missing,.sc-interp.sc-unresolved').length,
    shown: document.documentElement.classList.contains('gn-ready') && !!stage && getComputedStyle(stage).visibility === 'visible',
    notice: [...document.querySelectorAll('#gn-note, .gn-note, [data-gn-notice], #gn-notice')].map((e) => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean),
    head: t.slice(0, 160),
  };
});
/* everything a learner can read on the page outside the stage too (the shell's notices are drawn beside the screens) */
const allText = async (page) => (await page.evaluate(() => document.body.innerText || '')).replace(/\s+/g, ' ').trim();

/* ---------- taps ---------- */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (t) => new RegExp('^\\s*' + esc(t) + '\\s*$');
function control(page, what) {
  if (what && what.sel) return page.locator(what.sel).first();
  if (what && what.aria) return page.locator(`#gn-stage [aria-label="${what.aria}"]`).first();
  return page.locator('#gn-stage').locator('button, a').filter({ hasText: what }).first();
}
const desc = (what) => (what && what.sel ? what.sel : what && what.aria ? '[' + what.aria + ']' : String(what));
async function tap(page, what, wait = 450, force) {
  try {
    await control(page, what).tap({ timeout: 6000, force: !!force });
  } catch (e) {
    const err = new Error(`could not tap "${desc(what)}" on ${await screenOf(page).catch(() => '?')}: ${String(e.message).split('\n')[0]}`);
    err.controls = await controls(page).catch(() => []);
    throw err;
  }
  await page.waitForTimeout(wait);
}
const canTap = async (page, what) => { try { return (await control(page, what).count()) > 0 && (await control(page, what).isVisible()); } catch (e) { return false; } };
const tab = (page, name, wait) => tap(page, { sel: `#gn-stage nav a:has-text("${name}")` }, wait || 600);
const itemsOf = (page, ids) => page.evaluate((ids) => {
  const C = window.gnCourse;
  return ids.map((x) => {
    const it = typeof x === 'string' ? C.item(x) : x;
    return it && { id: it.id, kind: it.kind, answer: it.answer, options: (it.options || []).map((o) => C.plain(o)), tiles: (it.tiles || []).map((t) => C.plain(t)) };
  });
}, ids);
async function answerOne(page, it, right, anyPlace) {
  if (it.kind === 'choice') {
    const k = right ? it.answer : (it.answer % it.options.length) + 1;
    await tap(page, new RegExp('^\\s*' + (anyPlace ? '\\d+' : k) + '\\s*' + esc(it.options[k - 1]) + '\\s*$'), 250);
    return k;
  }
  if (it.kind === 'build') {
    const order = right ? it.tiles : it.tiles.slice().reverse();
    for (const t of order) await tap(page, { sel: `#gn-stage button[aria-label="${t}"], #gn-stage button[aria-label="Poner ${t}"]` }, 180);
    return order.join(' ');
  }
  throw new Error('no way to answer a ' + it.kind + ' item here: ' + it.id);
}
const padKey = (k) => ({ sel: `xpath=//*[@id="gn-stage"]//button[span[@lang="gn" and normalize-space(.)="${k}"]]` });

/* ---------- a learner made by taps in an OLD build (the taps are those of each commit's own check/flows-test.js, part A) ---------- */
/* the first-run screens: the install page of a Safari tab, the goal's three steps, the first thread, the week path */
async function firstRun(page, note) {
  if ((await screenOf(page)) === 'Install') await tap(page, 'Seguir en el navegador', 700);
  await tap(page, exact('hablar con mi familia'), 250);
  await tap(page, exact('mi trabajo'), 300);
  await tap(page, exact('salud'), 250);
  await tap(page, exact('casa'), 250);
  await tap(page, exact('WhatsApp'), 250);
  await tap(page, 'Siguiente', 500);
  await tap(page, exact('sé de qué se habla en casa'), 250);
  await tap(page, exact('frases hechas'), 300);
  await tap(page, exact('casi todo, pero me cuesta hablar'), 300);
  await tap(page, exact('Elegir mi nivel'), 500);
  await tap(page, { sel: '#gn-stage button[aria-haspopup="dialog"]' }, 500);
  await tap(page, 'En 3 meses', 300);
  await tap(page, 'Listo', 500);
  await tap(page, /^\s*45 min/, 300);
  await tap(page, 'Tejé el primer hilo', 900);
  await tap(page, { sel: '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")' }, 900);
  note('first run done: on ' + (await screenOf(page)));
}
/* day 1 whole: the rule (the drill's first item and the exam's second answered wrong), the words (four written), the listening */
async function dayOne(page, note) {
  const sid = await page.evaluate(() => { const C = window.gnCourse; return C.unit(1).days ? C.unit(1).days[0] : 'a1u01d1'; }).catch(() => 'a1u01d1');
  const id = typeof sid === 'string' ? sid : 'a1u01d1';
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 700);
  await tap(page, 'Empezar con la regla', 700);
  /* the rule's pages, to the comparison */
  for (let i = 0; i < 8 && (await screenOf(page)) === 'Teach'; i++) {
    if (await canTap(page, exact('Comparar'))) await tap(page, exact('Comparar'), 700); else await tap(page, 'Siguiente:', 600);
  }
  const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
  await tap(page, exact(cmp.options[cmp.answer - 1]), 400);
  await tap(page, 'A la práctica', 700);
  const drill = await itemsOf(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id));
  for (let i = 0; i < drill.length; i++) {
    await answerOne(page, drill[i], i !== 0);
    await tap(page, 'Respondé', 450);
    await tap(page, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600);
  }
  await tap(page, exact('Al examen'), 700);
  const exam = await itemsOf(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.exam, id));
  for (let i = 0; i < exam.length; i++) {
    await answerOne(page, exam[i], i !== 1);
    await tap(page, i < exam.length - 1 ? 'Siguiente' : exact('Terminar'), 500);
  }
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
  note('day 1: the rule done, ' + JSON.stringify((await saved(page)).done));
  /* the words */
  await tap(page, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
  const pairs = await page.evaluate((id) => window.gnCourse.day(id).words.sound.pairs.map((p) => ({ p, said: window.gnSpell.shuffle([0, 1], p[0] + '|' + p[2])[0] })), id);
  for (let i = 0; i < pairs.length; i++) {
    const opt = (k) => ({ sel: `xpath=//*[@id="gn-stage"]//button[@aria-label="Escuchar la palabra del par ${i + 1}"]/following-sibling::div[1]//button[${k + 1}]` });
    await tap(page, { sel: `#gn-stage button[aria-label="Escuchar la palabra del par ${i + 1}"]` }, 300);
    /* with a clip the words open when it has played */
    await page.waitForFunction((n) => { const b = document.evaluate(`//*[@id="gn-stage"]//button[@aria-label="Escuchar la palabra del par ${n}"]/following-sibling::div[1]//button[1]`, document, null, 9, null).singleNodeValue; return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }, i + 1, { timeout: 8000 }).catch(() => {});
    await tap(page, opt(i === 1 ? 1 - pairs[i].said : pairs[i].said), 400);
  }
  await tap(page, 'Siguiente: las palabras', 600);
  const words = await page.evaluate((id) => window.gnCourse.day(id).words.words.map((w) => w.gn), id);
  for (const w of words.slice(1)) await tap(page, exact(w), 200);
  await tap(page, 'Siguiente: escribir', 700);
  const spell = await page.evaluate((id) => {
    const C = window.gnCourse;
    const S = window.gnSpell;
    const w = C.day(id).words;
    return w.spell.map((x) => w.words.filter((y) => y.id === x)[0]).map((x) => ({ gn: x.gn, keys: S.cells(x.gn).filter(S.hard).map((g) => S.norm(g).toLowerCase()) }));
  }, id);
  for (let n = 0; n < spell.length; n++) {
    const w = spell[n];
    for (let pass = 0; pass < 3; pass++) {
      for (const k of w.keys) await tap(page, padKey(k), 160);
      await page.waitForTimeout(1250);
    }
    await page.waitForFunction(() => ![...document.querySelectorAll('#gn-stage button')].some((b) => /Escribí la palabra primero/.test(b.textContent)), null, { timeout: 4000 }).catch(() => {});
    await tap(page, n < spell.length - 1 ? 'Siguiente:' : 'Siguiente: la pregunta', 600);
  }
  const kc = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).words.check; return { id: it.id, answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
  await tap(page, exact(kc.answer + ' ' + kc.options[kc.answer - 1]), 500);
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
  note('day 1: the words done, ' + JSON.stringify((await saved(page)).done) + ' typed ' + JSON.stringify((await saved(page)).typed));
  /* the listening */
  await tap(page, { sel: '#gn-stage a[href="Listening.dc.html"]' }, 700);
  const li = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).skill.item; return { id: it.id, answer: it.answer, n: it.options.length }; }, id);
  await tap(page, { aria: 'Reproducir el audio' }, 300);
  await page.waitForFunction(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b && !/escuchá primero|leé primero/.test(b.getAttribute('aria-label')); }, null, { timeout: 60000 });
  await tap(page, { sel: `#gn-stage button[aria-label^="Respuesta ${li.answer}"]` }, 600);
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
  const sealedText = await text(page);
  note('day 1 sealed: ' + JSON.stringify((await saved(page)).done) + ' | the day\'s page: ' + sealedText.slice(0, 200));
  await tap(page, { sel: '#gn-stage a[href="Main.dc.html"]:has-text("Volver")' }, 700);
  return { id, sealedText };
}
/* day 2 begun: its reading (or listening) answered wrong, straight from the day's page */
async function dayTwoBegun(page, note) {
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 700);
  const kind = (await canTap(page, { sel: '#gn-stage a[href="Reading.dc.html"]' })) ? 'Reading' : 'Listening';
  await tap(page, { sel: `#gn-stage a[href="${kind}.dc.html"]` }, 700);
  const it = await page.evaluate(() => { const C = window.gnCourse; const s = JSON.parse(localStorage.getItem('epua.v1:' + location.pathname.replace(/[^/]*$/, ''))); const x = C.day(s.cur || 'a1u01d2').skill.item; return { id: x.id, kind: 'choice', answer: x.answer, options: x.options.map((o) => C.plain(o)), sid: s.cur }; });
  if (kind === 'Listening') {
    await tap(page, { aria: 'Reproducir el audio' }, 300);
    await page.waitForFunction(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b && !/escuchá primero|leé primero/.test(b.getAttribute('aria-label')); }, null, { timeout: 60000 });
    await tap(page, { sel: `#gn-stage button[aria-label^="Respuesta ${(it.answer % it.options.length) + 1}"]` }, 600);
  } else {
    await answerOne(page, it, false);
    await tap(page, 'Respondé', 500);
  }
  await tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
  await tap(page, { aria: 'Volver al camino de la semana' }, 600);
  note('day 2 begun (' + it.sid + ', ' + kind + ' wrong): ' + JSON.stringify((await saved(page)).done));
}
/* the week test from the week path: its questions, two answered wrong */
async function weekTest(page, note) {
  await tap(page, { aria: 'Día 7, prueba de la semana' }, 700);
  await tap(page, 'Empezar la prueba', 800);
  const ids = await page.evaluate(() => window.gnCourse.unit(1).test);
  const list = await itemsOf(page, ids);
  for (let i = 0; i < list.length; i++) {
    await answerOne(page, list[i], ![0, 12].includes(i));
    await tap(page, i < list.length - 1 ? 'Siguiente' : exact('Terminar'), 350);
  }
  await tap(page, { sel: '#gn-stage a[href="WeekTest.dc.html"]' }, 800);
  const t = await text(page);
  note('week test taken: ' + JSON.stringify((await saved(page)).tests) + ' | its page: ' + t.slice(0, 160));
  await tap(page, 'Ver errores', 700);
  note('notebook after the test: ' + (await text(page)).slice(0, 160));
  await tab(page, 'Camino');
}
/* the next day: the notebook's review, the second question answered wrong again */
async function review(page, note) {
  await tab(page, 'Cuaderno');
  if (!(await canTap(page, 'Repasar ahora'))) { note('no review offered: ' + (await text(page)).slice(0, 200)); return false; }
  const due = await page.evaluate(() => { const C = window.gnCourse; const s = JSON.parse(localStorage.getItem('epua.v1:' + location.pathname.replace(/[^/]*$/, ''))); return C.due(s.mistakes.filter((m) => C.levelOf(m.src) === 'A1'), C.now()).map((m) => m.src); });
  await tap(page, 'Repasar ahora', 700);
  const list = await itemsOf(page, due);
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    await answerOne(page, it, i !== 1, true);
    if (it.kind === 'build') await tap(page, 'Comprobar', 400);
    await page.waitForTimeout(300);
    await tap(page, i < list.length - 1 ? 'Siguiente' : 'Listo', 500);
  }
  note('review done: ' + JSON.stringify((await saved(page)).mistakes.map((x) => [x.src, x.step, x.due, x.last])));
  await tap(page, 'Volver al cuaderno', 600);
  return true;
}
/* Progreso's «lo usé» chip */
async function usedIt(page, note) {
  await tab(page, 'Progreso');
  await tap(page, exact('familia'), 400);
  note('lo usé: ' + JSON.stringify((await saved(page)).exposure));
  await tab(page, 'Camino');
}
/* the level exam: part 1 answered (one wrong) and handed in, the sitting put aside */
async function examPartOne(page, note) {
  await tab(page, 'Examen');
  await tap(page, { sel: '#gn-stage a[href="LevelExam.dc.html"]' }, 800);
  await tap(page, 'Empezar la parte 1', 700);
  const P1 = await page.evaluate(() => { const C = window.gnCourse; const t = window.__gnExtra['exam-a1'].parts.P1.tasks; const out = []; t.forEach((x) => (x.items || []).forEach((it) => out.push({ id: it.id, answer: it.answer, options: it.options.map((o) => C.plain(o)) }))); return out; });
  for (let i = 0; i < P1.length; i++) {
    const it = P1[i];
    const k = i === 2 ? (it.answer % it.options.length) + 1 : it.answer;
    await tap(page, new RegExp('^\\s*' + k + '\\s*' + esc(it.options[k - 1]) + '\\s*$'), 300);
    await tap(page, i < P1.length - 1 ? exact('Siguiente') : exact('Hoja de respuestas'), 400);
  }
  await tap(page, exact('Entregar'), 800);
  await tap(page, 'Seguir otro día', 700);
  note('level exam, part 1 handed in: ' + JSON.stringify(((await saved(page)).exams || {}).A1).slice(0, 300));
  await tab(page, 'Camino');
}

/* ---------- what a build shows of a learner: the screens a learner looks at, read as text ---------- */
async function views(page, note) {
  const out = {};
  const grab = async (name) => { out[name] = { screen: await screenOf(page), text: await text(page), labels: await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /Día|Semana|Nivel|sellad|prueba|hech/i.test(x))), errors: (await health(page)).errors }; };
  const step = async (name, fn) => { try { await fn(); await grab(name); } catch (e) { out[name] = { failed: String(e.message).slice(0, 200) }; if (note) note('view ' + name + ': ' + String(e.message).slice(0, 200)); } };
  if ((await screenOf(page)) !== 'Main') await tab(page, 'Camino').catch(() => {});
  await step('Main', async () => {});
  await step('Notebook', () => tab(page, 'Cuaderno'));
  await step('ExamTab', () => tab(page, 'Examen'));
  await step('Progress', () => tab(page, 'Progreso'));
  await tab(page, 'Camino').catch(() => {});
  await step('Levels', () => tap(page, { sel: '#gn-stage a[aria-label^="Nivel A1"]' }, 600));
  if (out.Levels && !out.Levels.failed) await tap(page, { sel: '#gn-stage a[aria-current="true"]' }, 600).catch(() => {});
  if ((await screenOf(page)) !== 'Main') await tap(page, { aria: 'Volver al camino de la semana' }, 600).catch(() => {});
  await step('Day1', () => tap(page, { sel: '#gn-stage a[aria-label^="Día 1, sellado"]' }, 600));
  if ((await screenOf(page)) !== 'Main') await tap(page, { aria: 'Volver al camino de la semana' }, 600).catch(() => {});
  await step('Day2', () => tap(page, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 600));
  if ((await screenOf(page)) !== 'Main') await tap(page, { aria: 'Volver al camino de la semana' }, 600).catch(() => {});
  await step('WeekTest', () => tap(page, { sel: '#gn-stage a[aria-label^="Día 7, prueba de la semana"]' }, 600));
  if ((await screenOf(page)) !== 'Main') { await tap(page, { sel: '#gn-stage a[href="Main.dc.html"]' }, 600).catch(() => {}); }
  if ((await screenOf(page)) !== 'Main') await tab(page, 'Camino').catch(() => {});
  return out;
}
/* the state as the build itself reads what is stored (its own reading of the save, nothing written) */
const readState = (page) => page.evaluate(() => { try { const s = window.gnApp.start(); return JSON.parse(JSON.stringify(s)); } catch (e) { return { failed: String(e) }; } });

/* ---------- the service worker and its store, as the page sees them ---------- */
const swState = (page) => page.evaluate(async () => {
  const out = { build: window.__gnBuild || null, controller: null, reg: null, caches: [] };
  try {
    const c = navigator.serviceWorker && navigator.serviceWorker.controller;
    out.controller = c ? c.state : null;
    const r = await navigator.serviceWorker.getRegistration();
    out.reg = r ? { installing: r.installing ? r.installing.state : null, waiting: r.waiting ? r.waiting.state : null, active: r.active ? r.active.state : null } : null;
    out.caches = await caches.keys();
  } catch (e) { out.failed = String(e); }
  return out;
});
/* every entry of every cache of the app, by the hash of its content */
const cacheHashes = (page) => page.evaluate(async () => {
  const hex = async (buf) => { const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf)); let s = ''; for (let i = 0; i < 8; i++) s += d[i].toString(16).padStart(2, '0'); return s; };
  const out = {};
  for (const name of await caches.keys()) {
    const c = await caches.open(name);
    out[name] = {};
    for (const req of await c.keys()) { const res = await c.match(req); out[name][new URL(req.url).pathname + new URL(req.url).search] = await hex(await res.arrayBuffer()); }
  }
  return out;
});
/* which build each stored file is: every entry held against the two folders */
function judgeCache(entries, oldH, newH) {
  const out = { new: 0, old: 0, both: 0, unknown: [], oldOnly: [] };
  Object.keys(entries).forEach((k) => {
    const p = k.replace(/\?.*$/, '');
    const h = entries[k];
    const isNew = newH[p] === h;
    const isOld = oldH[p] === h;
    if (isNew && isOld) out.both += 1; else if (isNew) out.new += 1; else if (isOld) { out.old += 1; out.oldOnly.push(k); } else out.unknown.push(k);
  });
  return out;
}

function writeOut(name, data) {
  fs.mkdirSync(OUT, { recursive: true });
  const f = path.join(OUT, name);
  fs.writeFileSync(f, typeof data === 'string' ? data : JSON.stringify(data, null, 1));
  return f;
}
function copyDir(from, to) { fs.rmSync(to, { recursive: true, force: true }); fs.cpSync(from, to, { recursive: true }); for (const n of ['SingletonLock', 'SingletonCookie', 'SingletonSocket']) fs.rmSync(path.join(to, n), { force: true }); }

module.exports = { LIVE, NEWDIR, OUT, PHONES, PORT, PREFIX, BASE, ADDRESS, KEY, IPHONE, CHROME, DAY, BUILDS, NEWVERSION, PHONE, dirOf, sleep, sha, startServer, hashesOf, openPhone, shiftClock, standalone, newPage, ready, screenOf, text, allText, has, raw, saved, storage, controls, health, esc, exact, control, tap, canTap, tab, itemsOf, answerOne, firstRun, dayOne, dayTwoBegun, weekTest, review, usedIt, examPartOne, views, readState, swState, cacheHashes, judgeCache, writeOut, copyDir };
