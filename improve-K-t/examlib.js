// the level exam by taps: saves with parts handed in, and the walks
'use strict';
const L = require('./tlib');
const A = { 'a1x.1': 2, 'a1x.2': 3, 'a1x.3': 1, 'a1x.4': 2, 'a1x.5': 3 };
/* a sitting saved as the app saves it, with the first n parts handed in */
function sitting(n, extra) {
  const done = ['P1', 'P2', 'P3', 'P4', 'P5'].slice(0, n);
  const parts = {};
  const a = {};
  if (n >= 1) { parts.P1 = { right: 3, of: 3 }; a['a1x.1'] = 2; a['a1x.2'] = 3; a['a1x.3'] = 1; }
  if (n >= 2) { parts.P2 = { right: 2, of: 2 }; a['a1x.4'] = 2; a['a1x.5'] = 3; }
  if (n >= 3) parts.P3 = { right: 3, of: 3 };
  if (n >= 4) parts.P4 = { self: 8, selfOf: 12 };
  const used = {};
  if (n >= 1) used.P1 = 300;
  if (n >= 3) used.P3 = 120;
  if (n >= 4) used.P4 = 400;
  return Object.assign({ level: 'A1', partial: true, apto: false, done, parts, a, picks: n >= 3 ? { 0: [0, 2, 4] } : {}, text: n >= 4 ? { 0: 'Maitei, Rosa.' } : {}, take: {}, rate: { P4: n >= 4 ? { cumplimiento: 2, coherencia: 2, alcance: 2, correccion: 2 } : {}, P5: {} }, used, started: L.iso(0), until: L.iso(6), p2Read: false, prev: null, at: Date.now() - 60000 }, extra || {});
}
function learner(exam, extra) {
  const du = L.doneUnits(5, 0);
  return L.base(Object.assign({ done: du.done, tests: du.tests, exams: exam ? { A1: exam } : {} }, extra || {}));
}
const opt = (t) => new RegExp('^\\d' + L.esc(t) + '$');
/* from the week path to part n's paper (n = the next part to take): the tab, its button, the briefing's button, and for
   part 2 the break's */
async function toPart(page, n) {
  await L.tap(page, L.exact('Examen'), 500);
  await L.tap(page, new RegExp('^(Ñepyrũ · )?Empezar$|Seguir con la parte ' + n + '|Empezar de nuevo|Otra vez'), 600);
  await L.tap(page, new RegExp('(Empezar|Seguir con) la parte ' + n), 600);
  if (n === 2) await L.tap(page, /Empezar la parte 2/, 600);
}
const exam = async (page) => ((await L.saved(page)) || {}).exams;
const pressed = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed="true"]')].map((b) => (b.getAttribute('aria-label') || b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)));
const sheetUp = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage [role="dialog"]')].map((d) => d.getAttribute('aria-label') + ': ' + (d.innerText || '').replace(/\s+/g, ' ').slice(0, 200)));
module.exports = { A, sitting, learner, opt, toPart, exam, pressed, sheetUp };
