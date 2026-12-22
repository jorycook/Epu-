/* Fidelity of the round trip: a save of this build, echoed by a blind page (read with its checks, written in form 1),
   then made whole from the copy. Any field that differs from the save as this build reads it is changed by the echo alone. */
const { Store, Tab, KEY, NOW, DAYMS, form1, rich, brief, flags, plan } = require('./lib.js');
function echoDiff(oldBuild, save, label) {
  const st = new Store();
  const N = new Tab(st, 'land', 'N', { now: NOW });
  const text2 = N.peek('textOf')(N.peek('fieldTexts')(N.peek('checked')(Object.assign({ v: 2 }, save))), save.born || 0);
  st.set(KEY, text2); st.set(KEY + '.copy', text2);
  const O = new Tab(st, oldBuild, 'O', { now: NOW });   // reads the form-2 text with its own checks
  const text1 = O.peek('textOf')(O.peek('fieldTexts')(O.peek('readBack')(text2)));
  st.set(KEY, text1);
  const mine = N.peek('fieldTexts')(N.peek('checked')(JSON.parse(text2)));
  const made = N.peek('wholeAgain')(JSON.parse(text1));
  if (!made) { console.log(label, oldBuild, ': NOT MADE WHOLE (does not go on)'); return; }
  const back = N.peek('fieldTexts')(made.s);
  const diff = Object.keys(mine).filter((k) => mine[k] !== back[k]);
  console.log(label, oldBuild, diff.length ? 'DIFFERS in ' + diff.join(',') : 'same in all ' + Object.keys(mine).length + ' fields', 'born', made.born);
  diff.forEach((k) => console.log('   ' + k + '\n     saved: ' + String(mine[k]).slice(0, 400) + '\n     whole: ' + String(back[k]).slice(0, 400)));
}
const N0 = new Tab(new Store(), 'land', 'x', { now: NOW });
const C = N0.C;
const base = JSON.parse(form1());
const R = rich(C);
const full = Object.assign({}, base, R, {
  typed: ["mba'éichapa", 'Mbaʼéichapa', 'CHE', 'ñandu', 'g̃uahẽ', 'pyhareve', "ko'ẽ", 'Jaryi', 'che róga', 'avañeʼẽ', 'ÑANDE', 'tembi’u', 'ka`a'],
  mistakes: R.mistakes.concat([{ src: 'a1u01d2.c1', wrong: "Mba'éichapa  REIKO?", at: NOW - 5, step: 2, due: '2026-12-23', last: 'right' }, { src: 'a1u01d3.c1', wrong: 3, at: NOW - 6, step: 3, due: '2026-12-10', cleared: true, last: 'right' }, { src: 'a1x.1', wrong: 'ñ', at: NOW - 7, step: 0, due: '2026-12-22' }]),
  exams: { A1: { level: 'A1', partial: true, done: ['P1'], parts: { P1: { right: 8, of: 10 } }, a: { 'q1': 2 }, at: NOW - 100, started: '2026-12-21', until: '2026-12-28', mode: 'self', p4In: true, text: { P4: 'Che réra Ana.' }, prev: { level: 'A1', apto: false, comprension: true, at: NOW - 40 * DAYMS, groupC: 0.7, groupP: 0.4 } }, A2: { level: 'A2', partial: true, done: [], at: NOW - 50, started: '2026-12-22', until: '2026-12-29' } },
  placement: { comp: 'A2', prod: 'A1', start: 'A1', self: { comp: 'A2', prod: 'A1' }, measured: true, at: NOW - 60 * DAYMS },
  plans: { A2: Object.assign(plan('2026-12-01'), { from: 3 }) },
  exposure: { week: '2026-12-21', with: ['familia', 'calle'] },
  tests: Object.assign({}, R.tests, { a1u01t: { id: 'a1u01t', score: 15, of: 20, used: 600, areas: { grammar: { right: 4, of: 6 }, vocab: { right: 5, of: 6 }, listening: { right: 3, of: 4, read: 2 }, reading: { right: 3, of: 4 }, mediation: { right: 1, of: 2 } }, at: NOW - 2 * DAYMS } }),
  profile: { why: ['familia', 'trabajo'], work: 'salud', where: ['campo'], understand: 2, speak: 1 },
});
console.log('areas known to the engine:', ['gram', 'lex', 'compE', 'compL', 'G', 'V', 'L', 'E'].map((a) => a + ':' + (C.area(a) || {}).key).join(' '));
for (const b of ['d0aaaa3', 'f8b610e', '4f8da7e']) echoDiff(b, full, 'full');
// with a mark
for (const b of ['d0aaaa3']) echoDiff(b, Object.assign({}, full, { born: 1797000000000 }), 'marked');
// a fresh start after an erase
for (const b of ['d0aaaa3']) echoDiff(b, { started: false, voice: false, born: 1797000000000 }, 'fresh');
