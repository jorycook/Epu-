'use strict';
/* Reproductions for the review of commit c56a51a (branch epua-design): the save an old page writes over.
   WRITTEN, NOT RUN, by a reviewer who was told to start no browser. Each case was first seen in a pure-node model
   of the tabs (same folder: t4.js, t5.js, t9.js, t12.js); a browser is needed to see the real shell do it.

     node /tmp/claude-0/s/063964463969/scratchpad/f1r/repro.js <case> [old commit, default d0aaaa3]
     cases: erase | paste | catchup | later | atomic | all

   It serves /home/user/epu-/epua-app/dist-land on 127.0.0.1 (a port of its own), and serves one page a published
   November build in its place at the same address (as check/flows-test.js does in R27: `older`). It writes nothing
   under /home/user/epu-. Each case prints lines "FAULT …" or "no fault …" and, first, "SETUP …" lines: a case whose
   setup line says FAILED proves nothing either way (a selector that no longer matches, a build folder missing).

   What confirms each fault is written at the head of its case. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIR = '/home/user/epu-/epua-app/dist-land';
const LIVE = '/tmp/claude-0/s/063964463969/scratchpad/live/builds';
const KEY = 'epua.v1:/';
const COPY = KEY + '.copy';
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
const SAYS = 'Una versión vieja guardó tu progreso';
const DAY = 864e5;
const iso = (n) => { const d = new Date(Date.now() + n * DAY); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const FULL = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };

/* learner A, as a build of November wrote the save (form 1): day 1 done, day 2 begun, one notebook entry, one word */
const A = () => ({ v: 1, started: true, level: 'A1', plans: {}, plan: { start: iso(-7), target: null, pace: 'fit', minutes: 30 }, cur: 'a1u01d2',
  done: { a1u01d1: Object.assign({}, FULL), a1u01d2: { g: 1 } }, tests: {}, exams: {},
  mistakes: [{ src: 'a1u01d1.c1', wrong: 'x', at: Date.now() - 3 * DAY, step: 0, due: iso(-2) }], tp: 0, set: 'day', placement: null,
  typed: ['mbaeichapa'], profile: { why: ['familia'], work: null, where: [], understand: 1, speak: 0 }, exposure: null });
/* ANOTHER learner's progress B (a sister's phone), also form 1: three days done, its own notebook, plan and profile */
const B = () => ({ v: 1, started: true, level: 'A1', plans: {}, plan: { start: iso(-40), target: null, pace: 'steady', minutes: 45 }, cur: 'a1u01d4',
  done: { a1u01d1: Object.assign({}, FULL), a1u01d2: Object.assign({}, FULL), a1u01d3: Object.assign({}, FULL) }, tests: {}, exams: {},
  mistakes: [{ src: 'a1u01d3.c1', wrong: 'q', at: Date.now() - 20 * DAY, step: 2, due: iso(3) }], tp: 0, set: 'day', placement: null,
  typed: ['che'], profile: { why: ['trabajo'], work: 'salud', where: [], understand: 3, speak: 2 }, exposure: null });
/* a third progress with LESS done than A */
const LESS = () => ({ v: 1, started: true, level: 'A1', plans: {}, plan: { start: iso(-2), target: null, pace: 'fit', minutes: 15 }, cur: 'a1u01d1',
  done: { a1u01d1: { g: 1 } }, tests: {}, exams: {}, mistakes: [], tp: 0, set: 'day', placement: null, typed: [], profile: { why: ['viaje'], work: null, where: [], understand: 0, speak: 0 }, exposure: null });
const codeOf = (o) => 'EPUA1:' + Buffer.from(JSON.stringify(o), 'utf8').toString('base64');

function serve() {
  return new Promise((done, fail) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(new URL(req.url, 'http://x/').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(DIR, p);
      if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      fs.createReadStream(f).pipe(res);
    });
    server.on('error', fail);
    server.listen(0, '127.0.0.1', () => done(server));
  });
}

async function main() {
  const which = process.argv[2] || 'all';
  const commit = process.argv[3] || 'd0aaaa3';
  const oldDir = path.join(LIVE, commit);
  if (!fs.existsSync(path.join(oldDir, 'index.html'))) { console.log('SETUP FAILED: no build at ' + oldDir); process.exit(2); }
  const server = await serve();
  const BASE = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const phone = () => browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: IPHONE, serviceWorkers: 'block' });
  const ready = async (pg) => {
    await pg.waitForSelector('#gn-stage > .sc-host', { timeout: 10000 });
    await pg.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 5000 }).catch(() => {});
    await pg.waitForTimeout(400);
  };
  /* the app opened from the Home Screen; seed: a save put on the phone before the first page of this context */
  const app = async (ctx, seed) => {
    const pg = await ctx.newPage();
    await pg.addInitScript(([k, v]) => {
      Object.defineProperty(navigator, 'standalone', { get: () => true });
      if (v && !localStorage.getItem('repro.seeded')) { localStorage.setItem(k, v); localStorage.setItem('repro.seeded', '1'); }
    }, [KEY, seed ? JSON.stringify(seed) : '']);
    return pg;
  };
  const asOld = async (pg) => {
    await pg.route((url) => url.href.startsWith(BASE), (route) => {
      let p = decodeURIComponent(new URL(route.request().url()).pathname);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(oldDir, p);
      if (!f.startsWith(oldDir) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return route.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
      return route.fulfill({ status: 200, headers: { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }, body: fs.readFileSync(f) });
    });
    return pg;
  };
  const stored = (pg, k) => pg.evaluate((k) => localStorage.getItem(k), k || KEY);
  const screenOf = (pg) => pg.evaluate(() => { const h = document.querySelector('#gn-stage > .sc-host'); const inner = h && h.querySelector('.sc-host'); return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null; });
  const notices = (pg) => pg.evaluate(() => [...document.querySelectorAll('#gn-stage > .sc-host > div > [role="status"]')].map((e) => e.innerText.replace(/\s+/g, ' ').trim()).join(' | '));
  const held = (pg) => pg.evaluate(() => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(window.gnApp.exportProgress().replace(/^EPUA1:/, '')), (c) => c.charCodeAt(0)))));
  const tabTo = async (pg, name) => { await pg.locator('#gn-stage nav a:has-text("' + name + '")').first().tap({ timeout: 5000 }); await pg.waitForTimeout(600); };
  /* this build's first change, by taps, as R27 makes it: Progreso, «Voz sintética», the switch, «Listo» */
  const voiceOff = async (pg) => {
    await tabTo(pg, 'Progreso');
    await pg.locator('#gn-stage button[aria-haspopup="dialog"]:has-text("Voz sintética")').first().tap({ timeout: 5000 });
    await pg.waitForTimeout(600);
    await pg.locator('#gn-stage [role="dialog"] [role="switch"]').first().tap({ timeout: 5000 });
    await pg.waitForTimeout(500);
    await pg.locator('#gn-stage [role="dialog"] button:has-text("Listo")').first().tap({ timeout: 5000 });
    await pg.waitForTimeout(500);
  };
  /* The common beginning: A's form-1 save on the phone; a page of the old build open on it; this build's tab opened,
     the voice turned off there (form 2 and the copy are stored), and the old page's own echo in form 1 over it.
     Returns null (and says SETUP FAILED) unless storage then holds form 1 under KEY and A's form 2 under KEY.copy. */
  const begin = async (label) => {
    const ctx = await phone();
    const old = await asOld(await app(ctx, A()));
    await old.goto(BASE); await ready(old);
    const mine = await app(ctx, null);
    await mine.goto(BASE); await ready(mine);
    const builds = [await old.evaluate(() => String(window.__gnBuild || '')), await mine.evaluate(() => String(window.__gnBuild || ''))];
    try { await voiceOff(mine); } catch (e) { console.log(label + ' SETUP FAILED: the voice switch could not be tapped (' + String(e.message).split('\n')[0] + ')'); await ctx.close(); return null; }
    await mine.waitForTimeout(1200);
    const k = JSON.parse((await stored(mine)) || 'null'); const c = JSON.parse((await stored(mine, COPY)) || 'null');
    const ok = !!k && k.v === 1 && !!c && c.v === 2 && c.voice === false && builds[0] !== builds[1];
    console.log(label + ' SETUP ' + (ok ? 'ok' : 'FAILED') + ': old page «' + builds[0] + '», this build «' + builds[1] + '»; stored form ' + (k && k.v) + ', copy form ' + (c && c.v) + ', copy voice ' + (c && c.voice) + '; this build\'s tab on ' + (await screenOf(mine)) + ', older()=' + (await mine.evaluate(() => !!(window.gnApp.older && window.gnApp.older()))));
    if (!ok) { await ctx.close(); return null; }
    return { ctx, old, mine };
  };

  /* ---- erase: the notice about the old version on a progress it is not about (gn-app.js 858, 966, 1341-1370, 2022;
     Shell.dc.html 99, 211).
     Steps: the common beginning; the learner reads the notice on the week path and closes it; closes the old tab, as
     the notice asks; then «Borrar mi progreso» in this build (here by gnApp.erase(), which is what the button calls),
     and closes «Progreso borrado».
     FAULT confirmed by the line "FAULT erase: …" : the goal screen of the fresh, empty progress shows
     «Una versión vieja guardó tu progreso · Acá no se perdió nada…» (older() is still true; the shell's closed-list
     was reset by the remount). No fault: the notices line is empty and older() is false. */
  async function caseErase() {
    const t = await begin('erase'); if (!t) return;
    const { ctx, old, mine } = t;
    await tabTo(mine, 'Camino');
    const n1 = await notices(mine);
    if (n1.includes(SAYS)) { await mine.locator('#gn-stage button[aria-label="Cerrar el aviso"]').first().tap({ timeout: 5000 }); await mine.waitForTimeout(500); }
    const n2 = await notices(mine);
    console.log('erase: on the week path the notice was «' + n1 + '»; after closing it: «' + n2 + '»');
    await old.close();
    const done = await mine.evaluate(() => window.gnApp.erase());
    await mine.waitForTimeout(1500);                                 // the app opens again on the goal screen; the erased notice hears no tap for 700 ms
    const n3 = await notices(mine);
    for (let i = 0; i < 3 && (await notices(mine)).includes('Progreso borrado'); i++) { await mine.locator('#gn-stage button[aria-label="Cerrar el aviso"]').first().tap({ timeout: 5000 }).catch(() => {}); await mine.waitForTimeout(800); }
    const n4 = await notices(mine);
    const now = JSON.parse((await stored(mine)) || 'null');
    const olderNow = await mine.evaluate(() => !!window.gnApp.older());
    console.log('erase: erase() gave ' + done + '; screen ' + (await screenOf(mine)) + '; notice then «' + n3 + '»; after closing it «' + n4 + '»; stored started=' + (now && now.started) + ' form ' + (now && now.v) + '; older()=' + olderNow);
    console.log(n4.includes(SAYS) ? 'FAULT erase: the fresh progress is told «' + n4 + '»' : olderNow ? 'FAULT erase (flag only): older() is still true on the fresh progress, though no notice is drawn now' : 'no fault erase');
    await ctx.close();
  }

  /* ---- paste: another progress pasted in the old page is taken for the same progress and merged with the one it
     replaced (goesOn, gn-app.js 881-888; raise 892-937; heard 1087-1099).
     Steps: the common beginning; in the OLD page a progress code of ANOTHER learner (B: three days done, which
     covers A's first steps) is pasted (gnApp.importProgress there, as R27 pastes).
     FAULT confirmed by "FAULT paste: …": this build's tab stays where it is, older() is true, and what it holds is
     B's plan and profile WITH A's word («mbaeichapa») among B's words, A's notebook entry (a1u01d1.c1) among B's,
     and A's voice switch (off); its next change stores that mixture. No fault: the tab is put back on the week path
     with B alone (typed ["che"], mistakes [a1u01d3.c1], voice on), older() false. */
  async function casePaste() {
    const t = await begin('paste'); if (!t) return;
    const { ctx, old, mine } = t;
    const before = await screenOf(mine);
    const took = await old.evaluate((c) => window.gnApp.importProgress(c), codeOf(B()));
    await mine.waitForTimeout(1500);
    const h = await held(mine);
    const st = JSON.parse((await stored(mine)) || 'null');
    const olderNow = await mine.evaluate(() => !!window.gnApp.older());
    const mixed = (h.typed || []).includes('mbaeichapa') && (h.typed || []).includes('che') && (h.mistakes || []).some((m) => m.src === 'a1u01d1.c1') && (h.mistakes || []).some((m) => m.src === 'a1u01d3.c1');
    console.log('paste: the old page took the code: ' + took + '; stored form ' + (st && st.v) + ' plan.start ' + (st && st.plan && st.plan.start) + ' typed ' + JSON.stringify(st && st.typed));
    console.log('paste: this build\'s tab was on ' + before + ', is on ' + (await screenOf(mine)) + '; older()=' + olderNow + '; it holds plan.start ' + (h.plan && h.plan.start) + ', profile.work ' + (h.profile && h.profile.work) + ', typed ' + JSON.stringify(h.typed) + ', mistakes ' + JSON.stringify((h.mistakes || []).map((m) => m.src)) + ', voice ' + h.voice + ', days done ' + Object.keys(h.done || {}).length);
    console.log(mixed && olderNow ? 'FAULT paste: two progresses are merged (B\'s plan and days with A\'s words, notebook and voice switch), and the tab says nothing was lost' : mixed ? 'FAULT paste (merged, no notice flag)' : 'no fault paste');
    await ctx.close();
  }

  /* ---- catchup: the copy of a progress that was REPLACED stays in storage, and is merged into the new progress
     later (replaced() and start() write nothing: gn-app.js 958-983, 545-555; put 863-868).
     Steps: the common beginning; in the old page a code with LESS done than A is pasted: this build's tab is put on
     the pasted progress (as R27 says: another progress). Then the pasted progress is studied on IN THE OLD PAGE until
     it has A's first steps (here: its save is written by hand from the old page, as R27 writes its level change:
     day 1 done and day 2's first step). Then the app is opened again in this build.
     FAULT confirmed by "FAULT catchup: …": the newly opened app holds the pasted progress with A's word, A's
     notebook entry and A's voice switch, and shows the notice. No fault: it holds the pasted progress alone. */
  async function caseCatchup() {
    const t = await begin('catchup'); if (!t) return;
    const { ctx, old, mine } = t;
    await old.evaluate((c) => window.gnApp.importProgress(c), codeOf(LESS()));
    await mine.waitForTimeout(1500);
    const h1 = await held(mine);
    const copyStill = JSON.parse((await stored(mine, COPY)) || 'null');
    console.log('catchup: after the paste this build\'s tab holds typed ' + JSON.stringify(h1.typed) + ', profile.why ' + JSON.stringify(h1.profile && h1.profile.why) + ' (the pasted progress alone: as designed); older()=' + (await mine.evaluate(() => !!window.gnApp.older())) + '; the copy in storage is still A\'s: ' + !!(copyStill && (copyStill.typed || []).includes('mbaeichapa')));
    await mine.close();
    /* the pasted progress studied on in the old page: what that page would store (form 1, its fields) */
    const grown = Object.assign(LESS(), { cur: 'a1u01d2', done: { a1u01d1: Object.assign({}, FULL), a1u01d2: { g: 1 } } });
    await old.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, JSON.stringify(grown)]);
    const again = await app(ctx, null);
    await again.goto(BASE); await ready(again);
    const h2 = await held(again);
    const olderNow = await again.evaluate(() => !!window.gnApp.older());
    const merged = (h2.typed || []).includes('mbaeichapa') || (h2.mistakes || []).some((m) => m.src === 'a1u01d1.c1') || h2.voice === false;
    console.log('catchup: the app opened again holds profile.why ' + JSON.stringify(h2.profile && h2.profile.why) + ', typed ' + JSON.stringify(h2.typed) + ', mistakes ' + JSON.stringify((h2.mistakes || []).map((m) => m.src)) + ', voice ' + h2.voice + '; older()=' + olderNow + '; notice «' + (await notices(again)) + '»');
    console.log(merged ? 'FAULT catchup: the progress that was replaced came back into the pasted one from the copy left in storage' : 'no fault catchup');
    await ctx.close();
  }

  /* ---- later: a LATER build's save and copy, written over by an old page, and then by this build (wholeAgain gives
     nothing for a later build's copy: gn-app.js 940-949; heard/replaced reopen the tab that was kept off; remember's
     put() then stores this build's text over the later build's copy).
     There is no later build to run: its save is written by hand from a third page of the same address (the text is
     this build's own save with "course":{"A1":49} and a field it does not know, stored under both keys, as a later
     build made from this code would store it).
     Steps: the common beginning; this build's tab makes a change so that what is stored is whole (form 2); the later
     build saves (by hand); this build's tab says «Hay una versión más nueva de la app» and saves nothing; a SECOND
     page of the old build is opened (it reads the later save) and hears one more save of the later build: it writes
     form 1 by itself; this build's tab hears that.
     FAULT confirmed by "FAULT later: …": this build's tab is no longer kept off (later() false), and after its next
     change (the voice switch again) the save has "course":{"A1":42} and no «future» field, and KEY.copy is no longer
     the later build's. No fault: later() stays true and the copy stays the later build's. */
  async function caseLater() {
    const t = await begin('later'); if (!t) return;
    const { ctx, old, mine } = t;
    await old.close();
    await voiceOff(mine).catch(() => {});                                // a change: form 2 whole again (the switch back on)
    await mine.waitForTimeout(400);
    const whole = JSON.parse((await stored(mine)) || 'null');
    if (!whole || whole.v !== 2) { console.log('later SETUP FAILED: this build did not store form 2 again (' + (whole && whole.v) + ')'); await ctx.close(); return; }
    const hand = await ctx.newPage();
    await hand.goto(BASE + 'licenses.txt');
    const laterText = (extraWord) => JSON.stringify(Object.assign({}, whole, { course: Object.assign({}, whole.course, { A1: 49 }), future: { x: 1 }, typed: (whole.typed || []).concat(extraWord ? [extraWord] : []) }));
    const L1 = laterText('');
    await hand.evaluate(([k, c, v]) => { localStorage.setItem(k, v); localStorage.setItem(c, v); }, [KEY, COPY, L1]);
    await mine.waitForTimeout(800);
    await tabTo(mine, 'Camino').catch(() => {});
    console.log('later: after the later build\'s save, this build\'s tab: later()=' + (await mine.evaluate(() => !!window.gnApp.later())) + ', notice «' + (await notices(mine)) + '»');
    const old2 = await asOld(await app(ctx, null));
    await old2.goto(BASE); await ready(old2);
    const L2 = laterText('ko');
    await hand.evaluate(([k, c, v]) => { localStorage.setItem(k, v); localStorage.setItem(c, v); }, [KEY, COPY, L2]);
    await mine.waitForTimeout(1500);
    const echo = JSON.parse((await stored(mine)) || 'null');
    const laterNow = await mine.evaluate(() => !!window.gnApp.later());
    console.log('later: the second old page wrote form ' + (echo && echo.v) + ' by itself; the copy is still the later build\'s: ' + ((await stored(mine, COPY)) === L2) + '; this build\'s tab: later()=' + laterNow + ', screen ' + (await screenOf(mine)) + ', notice «' + (await notices(mine)) + '»');
    if (!echo || echo.v !== 1) { console.log('later SETUP FAILED: the old page did not write its form 1 over the later build\'s save'); await ctx.close(); return; }
    await voiceOff(mine).catch((e) => console.log('later: the voice switch could not be tapped: ' + String(e.message).split('\n')[0]));
    await mine.waitForTimeout(600);
    const end = JSON.parse((await stored(mine)) || 'null'); const endCopy = await stored(mine, COPY);
    console.log('later: after this build\'s next change: stored form ' + (end && end.v) + ', course ' + JSON.stringify(end && end.course) + ', «future» ' + (end && 'future' in end ? 'kept' : 'gone') + '; the copy is the later build\'s: ' + (endCopy === L2));
    console.log(!laterNow && end && end.v === 2 && !('future' in end) && endCopy !== L2 ? 'FAULT later: this build went on saving over a later build\'s progress once an old page had written over it; the later build\'s copy and its field are gone' : !laterNow ? 'FAULT later (the tab is no longer kept off)' : 'no fault later');
    await ctx.close();
  }

  /* ---- atomic: is a read followed by a write of localStorage, in one task of a page, safe from another tab's write
     in between? (The old page's remember() reads what is stored and writes its form 1 a moment later; if this build
     saves a first step of a day, or a week test's result, in between, the old page's text has not got it, goesOn
     (gn-app.js 881-888) says no, and this build's tab ends with everything form 1 cannot hold lost, as before the
     repair: seen in the node model, t12.js.) Two pages of the same address each add 1 to a counter 2000 times.
     "atomic: lost N of 4000" with N > 0 means the browser lets it happen (the two pages ran in two processes);
     N = 0 says nothing about a phone. This shows the door is open, not how often a learner walks through it. */
  async function caseAtomic() {
    const ctx = await phone();
    const a = await ctx.newPage(); const b = await ctx.newPage();
    await a.goto(BASE + 'licenses.txt'); await b.goto(BASE + 'licenses.txt');
    await a.evaluate(() => localStorage.setItem('repro.n', '0'));
    const loop = () => new Promise((done) => { let i = 0; const step = () => { for (let k = 0; k < 20; k++) { const v = +localStorage.getItem('repro.n'); let x = 0; for (let j = 0; j < 20000; j++) x += j; localStorage.setItem('repro.n', String(v + 1)); i++; } if (i < 2000) setTimeout(step, 0); else done(i); }; step(); });
    await Promise.all([a.evaluate(loop), b.evaluate(loop)]);
    await a.waitForTimeout(500);
    const n = +(await a.evaluate(() => localStorage.getItem('repro.n')));
    console.log('atomic: lost ' + (4000 - n) + ' of 4000' + (n < 4000 ? ' (a write of one page landed between the other page\'s read and write)' : ''));
    await ctx.close();
  }

  const cases = { erase: caseErase, paste: casePaste, catchup: caseCatchup, later: caseLater, atomic: caseAtomic };
  const run = which === 'all' ? Object.keys(cases) : [which];
  for (const name of run) {
    if (!cases[name]) { console.log('no such case: ' + name); continue; }
    try { await cases[name](); } catch (e) { console.log(name + ' SETUP FAILED: ' + String(e && e.message).split('\n')[0]); }
  }
  await browser.close();
  server.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
