/* E7 / E4: a progress code pasted in the old page. (a) a code with less done than the copy: another progress (as R27 says).
   (b) a code of ANOTHER progress that has at least the copy's first steps: taken for the same progress and merged.
   (c) after (a), the copy of the former progress stays in storage; the pasted progress, studied on in the old page,
       is merged with the former progress as soon as it has caught up with the copy's first steps. */
const { Store, Tab, KEY, NOW, DAYMS, form1, rich, brief, flags } = require('./lib.js');
function setup() {
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
  O.tap((t) => t.h.go('Progress'));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  O.hear(); N.hear();
  return { st, O, N };
}
const code = (o) => 'EPUA1:' + Buffer.from(JSON.stringify(o)).toString('base64');
/* another learner's progress (a sister's phone, say), made by a November build: three days done, its own notebook */
const OTHER = { v: 1, started: true, level: 'A1', plan: { start: '2026-11-10', target: null, pace: 'steady', minutes: 45 }, cur: 'a1u01d4',
  done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d3: { g: 3, ks: 1, kw: 1, k: 1, r: 1 } },
  tests: { a1u01t: { id: 'a1u01t', score: 19, of: 20, used: 500, areas: {}, at: NOW - 30 * DAYMS } },
  mistakes: [{ src: 'a1u01d3.c1', wrong: 'q', at: NOW - 20 * DAYMS, step: 2, due: '2026-12-25' }], typed: ['che'], profile: { why: ['trabajo'], work: 'salud', where: [], understand: 3, speak: 2 } };
{
  console.log('--- (b) a code of another progress with more done, pasted in the old page');
  const { st, O, N } = setup();
  console.log('copy (this learner):', brief(st.copy()));
  console.log('old page takes the code:', O.tap((t) => t.kit.importProgress(code(OTHER))));
  console.log('stored by the old page:', brief(st.save()));
  N.hear();
  console.log('N:', flags(N));
  console.log('N holds: profile.work=' + N.state.profile.work + ' plan.start=' + N.state.plan.start + ' mistakes=' + N.state.mistakes.map((m) => m.src).join(',') + ' tests=' + Object.keys(N.state.tests) + ' a1u01t.score=' + N.state.tests.a1u01t.score + ' voice=' + N.state.voice + ' seen=' + JSON.stringify(N.state.seen) + ' used=' + N.state.used.log.length + ' sealed=' + JSON.stringify(N.state.sealed) + ' typed=' + N.state.typed + ' done.d1=' + JSON.stringify(N.state.done.a1u01d1));
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  console.log('N saved:', brief(st.save()));
}
{
  console.log('\n--- (a)+(c) a code with less done pasted in the old page, then studied on there');
  const { st, O, N } = setup();
  const LESS = { v: 1, started: true, level: 'A1', plan: { start: '2026-12-20', target: null, pace: 'fit', minutes: 15 }, cur: 'a1u01d1', done: { a1u01d1: { g: 1 } }, profile: { why: ['viaje'], work: null, where: [], understand: 0, speak: 0 } };
  console.log('old page takes the code:', O.tap((t) => t.kit.importProgress(code(LESS))));
  N.hear();
  console.log('N:', flags(N), '| copy still in storage:', !!st.copy(), 'copy is the former progress:', brief(st.copy()).slice(0, 90));
  // the learner goes on in the old page on the pasted progress: day 1, then day 2's rule and scene
  O.tap((t) => t.h.save({ cur: 'a1u01d1' }));
  O.tap((t) => t.h.save({ prog: { g: 3 } }));
  O.tap((t) => t.h.save({ prog: { ks: 1, kw: 1, k: 1 } }));
  O.tap((t) => t.h.save({ prog: { r: 1 } }));
  N.hear();
  console.log('after day 1 in the old page — N:', flags(N), 'tests=' + Object.keys(N.state.tests));
  O.tap((t) => t.h.save({ cur: 'a1u01d2' }));
  O.tap((t) => t.h.save({ prog: { g: 2, ks: 1 } }));
  // the week test of unit 1 in the old page
  O.tap((t) => t.h.save({ result: { id: 'a1u01t', score: 12, of: 20, used: 700, areas: {}, at: NOW } }));
  console.log('stored by the old page:', brief(st.save()));
  N.hear();
  console.log('N:', flags(N));
  console.log('N holds: mistakes=' + N.state.mistakes.map((m) => m.src).join(',') + ' tests=' + Object.keys(N.state.tests) + ' voice=' + N.state.voice + ' seen=' + JSON.stringify(N.state.seen) + ' used=' + N.state.used.log.length + ' typed=' + N.state.typed + ' runs=' + Object.keys(N.state.runs) + ' done.d1=' + JSON.stringify(N.state.done.a1u01d1) + ' profile.why=' + N.state.profile.why);
}
