// My helpers (independent tester). Built on lib.js (copied from f1/t/lib.js, read first).
// Nothing here writes a save by hand: the spy below only records calls to setItem/removeItem and passes them on.
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');
const J = (x) => JSON.stringify(x);
const P = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
const SAYS = 'Una versión vieja guardó tu progreso';
const ROOT = '/tmp/claude-0/s/063964463969/scratchpad/f1v';

function logger(tag) {
  const T0 = Date.now();
  const lines = [];
  const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
  return { note, lines };
}

/* a phone that holds the learner tapped in <commit> (a copy of the profile), no worker, no HTTP cache; the server
   answers no-cache so that every tab runs exactly the build the folder held when it was opened */
async function setup(commit, tag, opts) {
  opts = opts || {};
  const work = path.join(ROOT, 'phones', tag);
  if (opts.fresh) { fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work, { recursive: true }); }
  else L.copyDir(path.join(L.LIVE, 'phones', commit, 'profile'), work);
  const server = await L.startServer({ cache: opts.sw ? 'max-age=600' : 'no-cache' });
  server.setDir(commit);
  const ctx = await L.openPhone(work);
  const problems = [];
  if (!opts.sw) {
    const blank = await ctx.newPage();
    await blank.goto(L.BASE + 'licenses.txt');
    const cdp = await ctx.newCDPSession(blank);
    await cdp.send('Storage.clearDataForOrigin', { origin: new URL(L.BASE).origin, storageTypes: 'service_workers,cache_storage' });
    await cdp.send('Network.clearBrowserCache');
    await blank.close();
  }
  /* the spy: every write of this tab to localStorage, with its time (passed on unchanged) */
  await ctx.addInitScript(() => {
    if (window.__spy) return;
    window.__spy = [];
    const set = Storage.prototype.setItem;
    const rem = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (k, v) {
      if (this === window.localStorage && /^epua\.v1:\/(\.copy)?$/.test(k)) { let f = null; try { f = JSON.parse(v).v; } catch (e) {} window.__spy.push({ t: Date.now(), op: 'set', k, form: f, n: String(v).length }); if (k === 'epua.v1:/') window.__lastSet = String(v); }
      return set.apply(this, arguments);
    };
    Storage.prototype.removeItem = function (k) {
      if (this === window.localStorage && /^epua\.v1:\/(\.copy)?$/.test(k)) window.__spy.push({ t: Date.now(), op: 'remove', k });
      return rem.apply(this, arguments);
    };
  });
  const close = async () => { await ctx.close().catch(() => {}); await server.close().catch(() => {}); if (!opts.keep) fs.rmSync(work, { recursive: true, force: true }); };
  return { server, ctx, problems, work, close };
}
async function openTab(env, label, dir, opts) {
  opts = opts || {};
  env.server.setDir(dir);
  const page = await L.newPage(env.ctx, label, env.problems, opts);
  await page.goto(opts.url || L.BASE);
  await L.ready(page);
  if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
  page.__build = await page.evaluate(() => window.__gnBuild).catch(() => null);
  return page;
}
const spy = (page) => page.evaluate(() => window.__spy || []).catch(() => []);
const spyCount = async (page) => (await spy(page)).length;
const raw = (page) => page.evaluate(() => localStorage.getItem('epua.v1:/'));
const rawCopy = (page) => page.evaluate(() => localStorage.getItem('epua.v1:/.copy'));
const held = (page) => page.evaluate(() => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(window.gnApp.exportProgress().replace(/^EPUA1:/, '')), (c) => c.charCodeAt(0)))));
const code = (page) => page.evaluate(() => window.gnApp.exportProgress());
const notice = async (page) => (await L.allText(page)).includes(SAYS);
const scr = (page) => L.screenOf(page).catch(() => null);
const places = (s) => ((s && s.used && s.used.log) || []).map((e) => e.w + '@' + (e.d || e.week)).sort();
const firstFreeChip = (page) => page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
const chips = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].filter((x) => x.getBoundingClientRect().width > 0).map((b) => b.textContent.trim() + (b.getAttribute('aria-pressed') === 'true' ? '*' : '')));
const chip = (name) => ({ sel: '#gn-stage button[aria-pressed]:has-text("' + name + '")' });
/* the new build's voice switch: Progreso, «Voz sintética», the switch, «Listo» */
async function voiceOff(page) {
  if ((await scr(page)) !== 'Progress') await L.tab(page, 'Progreso');
  await L.tap(page, { sel: '#gn-stage button[aria-haspopup="dialog"]:has-text("Voz sintética")' }, 600);
  await L.tap(page, { sel: '#gn-stage [role="dialog"] [role="switch"]' }, 500);
}
const closeSheet = (page) => L.tap(page, { sel: '#gn-stage [role="dialog"] button:has-text("Listo")' }, 500);
/* summary of a save/state for the notes */
const sum = (s) => s ? { v: s.v, born: s.born, cur: s.cur, set: s.set, tp: s.tp, voice: s.voice, seen: s.seen, seenLate: s.seenLate, sealed: s.sealed, done: s.done, tests: Object.keys(s.tests || {}).map((k) => k + ':' + s.tests[k].score + '/' + s.tests[k].of + '@' + s.tests[k].at), runs: Object.keys(s.runs || {}).map((k) => k + ':i=' + s.runs[k].i + ',a=' + J(s.runs[k].a || s.runs[k].answers || '').length), mistakes: (s.mistakes || []).map((m) => m.src + (m.last ? '/' + m.last : '') + '/' + m.step), typed: s.typed, exposure: s.exposure, used: places(s), exams: Object.keys(s.exams || {}).map((k) => k + ':' + J({ partial: s.exams[k].partial, done: s.exams[k].done, at: s.exams[k].at, a: Object.keys(s.exams[k].a || {}).length })), plan: s.plan } : null;
function save(name, data) { fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true }); const f = path.join(ROOT, 'out', name); fs.writeFileSync(f, typeof data === 'string' ? data : JSON.stringify(data, null, 1)); return f; }
function addNotes(text) { fs.appendFileSync(path.join(ROOT, 'NOTES.md'), text + '\n'); }

/* ---------- taps of the NEW build's lessons (copied from check/flows-test.js, its checks taken out) ---------- */
const shows = async (pg, what) => { const c = L.control(pg, what); return (await c.count()) > 0 && (await c.isVisible().catch(() => false)); };
async function hearFirst(page, it, reply) {
  const player = page.locator('#gn-stage [aria-label="Escuchar el audio"]').first();
  const mine = L.control(page, reply);
  if (!(await player.count()) || !(await mine.count()) || !(await mine.isDisabled().catch(() => false))) return;
  if (it.id) await page.waitForFunction((k) => window.gnCourse.soundState(k) !== 'coming', it.id, { timeout: 25000 }).catch(() => {});
  if (!(await player.isDisabled().catch(() => true))) await player.tap({ timeout: 5000 }).catch(() => {});
  for (let k = 0; k < 80 && (await mine.isDisabled().catch(() => false)); k++) await page.waitForTimeout(250);
}
async function answerOne(page, it, right, anyPlace) {
  if (it.kind === 'choice') {
    const k = right ? it.answer : (it.answer % it.options.length) + 1;
    const reply = new RegExp('^\\s*' + (anyPlace ? '\\d+' : k) + '\\s*' + L.esc(it.options[k - 1]) + '\\s*$');
    await hearFirst(page, it, reply);
    await L.tap(page, reply, 250);
    return k;
  }
  if (it.kind === 'build') {
    const order = right ? it.tiles : it.tiles.slice().reverse();
    for (const t of order) await L.tap(page, { sel: `#gn-stage button[aria-label="${t}"], #gn-stage button[aria-label="Poner ${t}"]` }, 180);
    return order.join(' ');
  }
  throw new Error('no way to answer a ' + it.kind + ' item here: ' + it.id);
}
const padKey = (k) => ({ sel: `xpath=//*[@id="gn-stage"]//button[span[@lang="gn" and normalize-space(.)="${k}"]]` });
const spellList = (page, sid) => page.evaluate((sid) => {
  const C = window.gnCourse; const S = window.gnSpell; const w = C.day(sid).words;
  return w.spell.map((id) => w.words.filter((x) => x.id === id)[0]).map((x) => ({ gn: x.gn, keys: S.cells(x.gn).filter(S.hard).map((g) => S.norm(g).toLowerCase()) }));
}, sid);
async function spellOne(page, w) {
  for (let pass = 0; pass < 3; pass++) { for (const k of w.keys) await L.tap(page, padKey(k), 160); await page.waitForTimeout(1250); }
  await page.waitForFunction(() => ![...document.querySelectorAll('#gn-stage button')].some((b) => /Escribí la palabra primero/.test(b.textContent)), null, { timeout: 4000 }).catch(() => {});
}
const recallOf = (page, sid) => page.evaluate((sid) => {
  const C = window.gnCourse; const S = window.gnSpell;
  const list = C.day(sid).words.words.filter((w) => w && w.id && w.es);
  return list.length < 2 ? [] : S.shuffle(list, sid + '|recall').map((w) => ({ gn: w.gn, es: C.plain(w.es) }));
}, sid);
const sensesOf = (es) => (/[¿?¡!]/.test(es) ? [] : es.split(/\s*[,;]\s*/).map((x) => x.trim().toLowerCase()).filter(Boolean));
const wrongFor = (asks, k) => asks.filter((w) => w.es !== asks[k].es && sensesOf(w.es).indexOf(asks[k].es.trim().toLowerCase()) < 0)[0];
async function recallRound(page, sid, wrong = 0) {
  const asks = await recallOf(page, sid);
  if (!asks.length) return asks;
  await L.tap(page, '¿te acordás?', 400);
  for (let k = 0; k < asks.length; k++) {
    await page.waitForFunction((pos) => [...document.querySelectorAll('#gn-stage [role="img"]')].some((el) => el.getAttribute('aria-label') === pos), 'Palabra ' + (k + 1) + ' de ' + asks.length, { timeout: 6000 });
    const other = wrongFor(asks, k);
    await L.tap(page, L.exact(k < wrong ? other.gn : asks[k].gn), 150);
    if (k < wrong) await L.tap(page, L.exact(k === asks.length - 1 ? 'Upeigua · Listo' : 'Upeigua · Siguiente'), 250);
  }
  await page.waitForFunction(() => [...document.querySelectorAll('#gn-stage button')].some((b) => /Siguiente: (escribir|la pregunta)/.test(b.textContent)), null, { timeout: 6000 });
  return asks;
}
/* the words lesson of the new build from the day's page: the sound page, the scene, the round (wrong: so many prompts
   answered wrong), then `write` words written and the lesson LEFT OPEN on its writing (stay) or closed by its cross */
async function wordsLesson(pg, sid, write, stay, wrong) {
  await L.tap(pg, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
  if (await shows(pg, 'Siguiente: las palabras')) await L.tap(pg, 'Siguiente: las palabras', 600);
  if (await shows(pg, '¿te acordás?')) await recallRound(pg, sid, wrong || 0);
  if (await shows(pg, 'Siguiente: escribir')) await L.tap(pg, 'Siguiente: escribir', 650);
  const list = await spellList(pg, sid);
  const wrote = [];
  for (let guard = 0; guard < 24 && (await shows(pg, 'Escribí la palabra primero')); guard++) {
    const on = await L.text(pg);
    const w = list.filter((x) => on.includes(x.gn)).sort((a, b) => b.gn.length - a.gn.length)[0];
    if (!w) throw new Error('the writing of ' + sid + ' asks for a word that is not on the list: ' + on.slice(0, 200));
    await spellOne(pg, w);
    wrote.push(w.gn);
    if (write != null && wrote.length >= write) break;
    await L.tap(pg, (await shows(pg, 'Siguiente: la pregunta')) ? 'Siguiente: la pregunta' : 'Siguiente:', 600);
  }
  if (write != null) { if (!stay) await L.tap(pg, { aria: 'Cerrar la lección' }, 600); return wrote; }
  const kc = await pg.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).words.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
  await L.tap(pg, L.exact(kc.answer + ' ' + kc.options[kc.answer - 1]), 500);
  await L.tap(pg, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 800);
  return wrote;
}
async function sayRound(page, sid) {
  const says = await page.evaluate((id) => window.gnCourse.sayings(id).length, sid);
  for (let n = 0; n < says; n++) { await L.tap(page, 'Ver cómo se dice', 350); await L.tap(page, L.exact('Me salió'), 350); }
  await L.tap(page, 'Terminar la práctica', 600);
}
/* a day's grammar lesson whole in the new build, from the day's page (wrongDrill: the drill's first item answered wrong) */
async function grammarLesson(pg, sid, wrongDrill) {
  const G = await pg.evaluate((sid) => { const C = window.gnCourse; const g = C.day(sid).grammar; const it = g.compare.check; return { points: g.points.length, compare: { answer: it.answer, options: it.options.map((o) => C.plain(o)) }, drill: g.drill, exam: g.exam, says: C.sayings ? C.sayings(sid).length : 0 }; }, sid);
  const drill = await L.itemsOf(pg, G.drill);
  const exam = await L.itemsOf(pg, G.exam);
  await L.tap(pg, 'Empezar con la regla', 700);
  for (let k = 1; k < G.points; k++) await L.tap(pg, 'Siguiente:', 500);
  await L.tap(pg, L.exact('Comparar'), 700);
  await L.tap(pg, L.exact(G.compare.options[G.compare.answer - 1]), 350);
  await L.tap(pg, 'A la práctica', 700);
  for (let i = 0; i < drill.length; i++) { await answerOne(pg, drill[i], !(wrongDrill && i === (wrongDrill === true ? 0 : Math.min(wrongDrill, drill.length) - 1))); await L.tap(pg, 'Respondé', 400); await L.tap(pg, (await shows(pg, 'Terminar la práctica')) ? 'Terminar la práctica' : 'Siguiente', 550); }
  if (G.says) await sayRound(pg, sid);
  await L.tap(pg, L.exact('Al examen'), 700);
  for (let i = 0; i < exam.length; i++) { await answerOne(pg, exam[i], true); await L.tap(pg, i < exam.length - 1 ? 'Siguiente' : L.exact('Terminar'), 450); }
  await L.tap(pg, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
}
const hide = (page) => page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
const show = (page) => page.evaluate(() => { delete document.visibilityState; delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
/* what F (a state the new build holds at the end) lacks of X (a save one side stored on the way): steps, results,
   notebook entries, words, places, days with study; → a list of what is missing */
function lacks(F, X, label) {
  const out = [];
  if (!X) return out;
  Object.keys(X.done || {}).forEach((id) => Object.keys(X.done[id]).forEach((p) => { if (p === 'km') { if ((((F.done || {})[id] || {}).km | X.done[id].km) !== ((F.done || {})[id] || {}).km) out.push(label + ': done.' + id + '.km bits ' + X.done[id].km + ' not all in ' + J(((F.done || {})[id] || {}).km)); } else if (!((((F.done || {})[id] || {})[p] || 0) >= X.done[id][p])) out.push(label + ': done.' + id + '.' + p + ' was ' + X.done[id][p] + ', is ' + J(((F.done || {})[id] || {})[p])); }));
  Object.keys(X.tests || {}).forEach((id) => { const f = (F.tests || {})[id]; if (!f) out.push(label + ': the result of ' + id + ' is gone'); else if ((f.at || 0) < (X.tests[id].at || 0)) out.push(label + ': the result of ' + id + ' is an older one (' + f.at + ' < ' + X.tests[id].at + ')'); else if (f.at === X.tests[id].at && J(f) !== J(X.tests[id]) && X.v === 2) out.push(label + ': the result of ' + id + ' differs: ' + J(X.tests[id]) + ' -> ' + J(f)); });
  (X.mistakes || []).forEach((m) => { const f = (F.mistakes || []).filter((x) => x.src === m.src)[0]; if (!f) out.push(label + ': the notebook entry ' + m.src + ' is gone'); else if ((f.at || 0) < (m.at || 0)) out.push(label + ': the notebook entry ' + m.src + ' is an older one'); });
  (X.typed || []).forEach((w) => { if (!(F.typed || []).includes(w)) out.push(label + ': the word typed ' + w + ' is gone'); });
  (X.seen || []).forEach((d) => { if (!(F.seen || []).includes(d)) out.push(label + ': the day with study ' + d + ' is gone'); });
  if (X.v === 2) {
    places(X).forEach((e) => { if (!places(F).includes(e)) out.push(label + ': the «lo usé» entry ' + e + ' is gone (held: ' + J(places(F)) + ')'); });
    if (X.voice === false && F.voice !== false) out.push(label + ': the voice was off, is on');
    if (X.seenLate === true && F.seenLate !== true) out.push(label + ': seenLate was true');
    if (X.sealed && J(X.sealed) !== J(F.sealed) && !(F.sealed && F.sealed.on >= X.sealed.on)) out.push(label + ': sealed was ' + J(X.sealed) + ', is ' + J(F.sealed));
    Object.keys(X.runs || {}).forEach((id) => { const f = (F.runs || {})[id]; if (!f && !(F.tests || {})[id]) out.push(label + ': the test under way ' + id + ' is gone'); else if (f && (f.i || 0) < (X.runs[id].i || 0)) out.push(label + ': the test under way ' + id + ' is back at question ' + f.i + ' (was ' + X.runs[id].i + ')'); });
    if (X.plan && X.plan.from != null && !(F.plan && F.plan.from === X.plan.from)) out.push(label + ': plan.from was ' + X.plan.from + ', is ' + J(F.plan && F.plan.from));
  } else if (X.exposure && X.exposure.with) {
    X.exposure.with.forEach((w) => { const n = ((F.used || {}).log || []).filter((e) => e.w === w && ((e.d && weekOf(e.d)) === X.exposure.week || e.week === X.exposure.week)).length; if (n !== 1) out.push(label + ': the place ' + w + ' of the week ' + X.exposure.week + ' is ' + n + ' times in the log'); });
  }
  Object.keys(X.exams || {}).forEach((lv) => { const f = (F.exams || {})[lv]; const x = X.exams[lv]; if (!f) { out.push(label + ': the level exam ' + lv + ' is gone (' + J({ partial: x.partial, done: x.done, at: x.at }) + ')'); return; } (x.done || []).forEach((p) => { if (!(f.done || []).includes(p) && f.partial && (f.at || 0) <= (x.at || 0) + 0 && f.started === x.started) out.push(label + ': part ' + p + ' of the level exam handed in is gone (held done ' + J(f.done) + ' at ' + f.at + ', was at ' + x.at + ')'); }); });
  return out;
}
function weekOf(d) { const t = new Date(d + 'T12:00:00Z'); const k = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - k); return t.toISOString().slice(0, 10); }

const lastSet = (page) => page.evaluate(() => window.__lastSet || null).catch(() => null);
/* the shell's notice: its words, where it lies, and every control of the screen whose middle it covers */
const noticeInfo = (page) => page.evaluate(() => {
  const n = document.querySelector('#gn-stage [role="status"]');
  if (!n) return { shown: false };
  const r = n.getBoundingClientRect();
  const covers = [...document.querySelectorAll('#gn-stage button, #gn-stage a, #gn-stage [role="switch"], #gn-stage input, #gn-stage textarea')].filter((el) => !n.contains(el)).filter((el) => { const b = el.getBoundingClientRect(); if (!(b.width > 0 && b.height > 0)) return false; const x = b.left + b.width / 2; const y = b.top + b.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const top = document.elementFromPoint(x, y); return !!top && n.contains(top); }).map((el) => (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 50));
  return { shown: true, text: n.innerText.replace(/\s+/g, ' ').trim(), rect: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], covers };
}).catch(() => ({ shown: false, failed: true }));
const closeNotice = (page) => L.tap(page, { sel: '#gn-stage [role="status"] button[aria-label="Cerrar el aviso"]' }, 500);

module.exports = { lastSet, noticeInfo, closeNotice, shows, hearFirst, answerOne, spellList, spellOne, recallRound, wordsLesson, sayRound, grammarLesson, hide, show, lacks, weekOf, L, J, P, SAYS, ROOT, logger, setup, openTab, spy, spyCount, raw, rawCopy, held, code, notice, scr, places, firstFreeChip, chips, chip, voiceOff, closeSheet, sum, save, addNotes };
