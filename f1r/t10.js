/* R1: start() over every stored × copy combination; then one change; what is written when */
const { Store, Tab, KEY, NOW, DAYMS, form1, rich, brief, flags, fields } = require('./lib.js');
const N0 = new Tab(new Store(), 'land', 'x', { now: NOW });
const mk = (s, born) => N0.peek('textOf')(N0.peek('fieldTexts')(N0.peek('checked')(Object.assign({ v: 2 }, s))), born || 0);
const base = Object.assign(JSON.parse(form1()), rich(N0.C));
const F2 = mk(base, 0);                                   // this build's save, no mark
const F2m = mk(base, 1797000000000);                      // …with a mark (after an erase or a paste)
const OTHER = mk(Object.assign(JSON.parse(form1()), { done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d3: { g: 3, ks: 1, kw: 1, k: 1, r: 1 } }, voice: false, typed: ['otro'], mistakes: [] }), 1790000000000);
const LATER = JSON.stringify(Object.assign(JSON.parse(F2), { course: { A1: 49 } }));
const V3 = JSON.stringify(Object.assign(JSON.parse(F2), { v: 3 }));
const on1 = form1({ done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 3, ks: 1 } }, typed: ['mbaeichapa', 'ko'], tests: { a1u01t: base.tests.a1u01t } });     // form 1 that goes on from base
const off1 = form1({ done: { a1u01d1: { g: 1 } }, typed: ['x'] });                                                                      // form 1 with less: another progress
const notStarted1 = JSON.stringify({ v: 1, started: false, level: null, plans: {}, plan: null, cur: null, done: {}, tests: {}, exams: {}, mistakes: [], tp: 0, set: 'day', placement: null, typed: [], profile: null, exposure: null });
const ONLY = process.argv[2];
const STORED_ALL = { none: null, 'form1 goes on': on1, 'form1 less': off1, 'form1 not started': notStarted1, 'form2 same': F2, 'form2 marked': F2m, 'form2 other mark': OTHER, later: LATER, v3: V3, 'not JSON': '{"v":2,"started":tru', 'empty text': '' };
const STORED = ONLY ? { [ONLY]: STORED_ALL[ONLY] } : STORED_ALL;
const COPY = { none: null, same: F2, marked: F2m, other: OTHER, later: LATER, v3: V3, 'not JSON': '{"v":2,"sta', form1: on1 };
const rows = [];
for (const sk of Object.keys(STORED)) for (const ck of Object.keys(COPY)) {
  const st = new Store();
  if (STORED[sk] != null) st.set(KEY, STORED[sk]);
  if (COPY[ck] != null) st.set(KEY + '.copy', COPY[ck]);
  const w0 = st.log.length;
  let N; try { N = new Tab(st, 'land', 'N', { now: NOW }); } catch (e) { rows.push([sk, ck, 'THREW ' + e.message]); continue; }
  const v = N.vars();
  const wroteOnOpen = st.writes(w0).length;
  const s = N.state;
  const shows = (s.started ? 'd=' + Object.keys(s.done).length + '/' + (s.done.a1u01d1 ? Object.keys(s.done.a1u01d1).length : 0) + ' v=' + (s.voice !== false ? 'on' : 'off') + ' typed=' + s.typed.join('+') : 'fresh');
  const w1 = st.log.length;
  let after = '';
  try { N.tap((t) => t.h.save({ typed: ['jaryi'] })); } catch (e) { after = 'THREW ' + e.message; }
  const wr = st.writes(w1).map((x) => (x.key === KEY ? 'K' : 'C') + (x.op === 'remove' ? '-' : 'v' + x.form)).join(' ');
  const end = fields(st.save());
  rows.push([sk, ck, 'made=' + (v.older ? 'yes' : 'no') + ' later=' + v.later + ' formAt=' + v.formAt + ' born=' + v.born + ' note=' + N.note() + ' wroteOnOpen=' + wroteOnOpen + ' | ' + shows + ' | change: ' + (wr || 'NOTHING WRITTEN') + (N.mounts > 1 ? ' REMOUNT' : '') + ' ' + after + ' → ' + (end ? 'v' + end.v + ' born=' + (end.born || 0) + ' copy' + (st.copy() === st.save() ? '=' : st.copy() == null ? ' none' : '≠') : String(st.save()).slice(0, 12)) + ' flags:' + (N.vars().later ? 'later ' : '') + (N.vars().ended ? 'ended ' : '')]);
}
let last = '';
rows.forEach((r) => { if (r[0] !== last) { console.log('\nSTORED ' + r[0]); last = r[0]; } console.log('  copy ' + r[1].padEnd(9) + r[2]); });
