// FINDING F4. Two tabs of the app (two browser tabs, or the app and a tab: they share what is saved). Tab B is left in
// part 1 of the level exam with one answer picked. The exam is taken up in tab A, where the tab's card offers «Seguir
// con la parte 1», and part 1 is handed in there. Tab B is then looked at once more and left again, with no tap at all.
// Right: part 1 stays handed in (the published build, f9d98cc, keeps it: its tab B writes nothing when it is hidden).
// The new build: tab B, when it is hidden, saves the part "as it stands" from its own old picture of the sitting
// (LevelExam onHide -> saveDraft -> savePartial: done [], parts {}), and the shell's replay() lets a tab's change to a
// sitting replace the whole sitting: the part handed in from tab A is gone, and so is its result.
//   node f4-other-tab-put-aside-unhands-a-part.js            the new build (exit 1: the fault is there)
//   node f4-other-tab-put-aside-unhands-a-part.js f9d98cc    the published build, for comparison (exit 0)
'use strict';
const L = require('./tlib');
const X = require('./examlib');
const Bl = require('./buildlib');
const old = process.argv[2] === 'f9d98cc';
const firstOption = async (page) => { const c = (await L.controls(page)).filter((x) => /^\d\S/.test(x))[0]; await L.tap(page, new RegExp('^' + L.esc(c) + '$'), 250); };
const brief = (e) => (e && e.A1 ? 'done ' + JSON.stringify(e.A1.done) + ', parts ' + JSON.stringify(e.A1.parts) + ', answers ' + JSON.stringify(e.A1.a) : JSON.stringify(e));
(async () => {
  const S = await L.setup({ dir: old ? L.PUB1 : L.NEW });
  let failed = false;
  const seen = [];
  try {
    /* tab B: the exam begun, part 1, one answer picked; then another tab is looked at */
    const B = await S.newPage('tab B');
    await L.open(B, S, X.learner(null));
    seen.push('build: ' + (await Bl.buildOf(B)));
    await X.toPart(B, 1);
    await L.tap(B, X.opt('A la casa de Ana'), 300);
    await L.hide(B); await B.waitForTimeout(400);
    seen.push('tab B left in part 1 with one answer; saved: ' + brief(await X.exam(B)));
    /* tab A: the same app beside it; the exam taken up there and part 1 handed in */
    const A = await S.newPage('tab A');
    await Bl.beside(A, S);
    await L.tap(A, L.exact('Examen'), 700);
    seen.push('tab A, the Examen tab: ' + ((await L.text(A)).match(/EN CURSO.{0,100}/) || ['(no sitting under way: «' + (await L.controls(A))[0] + '»)'])[0]);
    await L.tap(A, /Seguir con la parte 1|^(Ñepyrũ · )?Empezar$/, 700);
    await L.tap(A, /(Seguir con|Empezar) la parte 1/, 800);
    if (!(await X.pressed(A)).length) await L.tap(A, X.opt('A la casa de Ana'), 250);
    await L.tap(A, /Siguiente/, 250); await firstOption(A);
    await L.tap(A, /Siguiente/, 250); await firstOption(A);
    await L.tap(A, L.exact('Hoja de respuestas'), 400);
    await L.tap(A, L.exact('Entregar'), 800);
    const handed = await X.exam(A);
    seen.push('tab A, part 1 handed in: «' + (await L.text(A)).slice(0, 48).trim() + '»; saved: ' + brief(handed));
    /* tab B is looked at again, and left again: nothing is tapped in it */
    await L.show(B); await B.waitForTimeout(500);
    seen.push('tab B looked at again: ' + ((await X.sheetUp(B)).join(' | ') || '(no sheet) ' + (await L.text(B)).slice(0, 60)));
    await L.hide(B); await B.waitForTimeout(500);
    const after = await X.exam(B);
    seen.push('tab B left again, nothing tapped; saved: ' + brief(after));
    /* what the learner then finds */
    await A.reload(); await L.ready(A);
    await L.tap(A, L.exact('Examen'), 700);
    seen.push('the app opened again, the Examen tab: ' + ((await L.text(A)).match(/EN CURSO.{0,100}/) || ['(no sitting under way)'])[0]);
    const was = handed && handed.A1 && handed.A1.done.indexOf('P1') >= 0;
    const is = after && after.A1 && Array.isArray(after.A1.done) && after.A1.done.indexOf('P1') >= 0;
    if (!was) throw new Error('part 1 was not handed in from tab A: the script did not reach the state it is about');
    failed = !is;
    L.verdict('F4 a part of the level exam handed in from one tab is no longer handed in once the other tab, left in that part, is put aside again', failed, seen);
  } catch (e) { console.log('THE SCRIPT ITSELF STOPPED (exit 2, not a verdict):', e.stack); await S.close(); process.exit(2); }
  if (S.problems.length) console.log('problems', S.problems);
  await S.close();
  process.exit(failed ? 1 : 0);
})();
