/* E8: «Borrar» / a pasted code and «Deshacer» in this build's tab WHILE what is stored is an old page's form 1.
   E9: the builds of 17 November (4f8da7e): a tab that was not told (its events lost) studies, pastes, takes the paste back. */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags, fields } = require('./lib.js');
function setup(oldBuild, oScreen) {
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, oldBuild, 'O', { now: NOW });
  O.tap((t) => t.h.go(oScreen || 'Progress'));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  return { st, O, N };
}
const sum = (s) => 'voice=' + s.voice + ' kq=' + ((s.done.a1u01d1 || {}).kq) + ' a1m1=' + !!(s.tests || {}).a1m1 + ' runs=' + Object.keys(s.runs || {}).length + ' seen=' + (s.seen || []).length + ' mist=' + (s.mistakes || []).map((m) => m.src).join(',') + ' from=' + (s.plan && s.plan.from) + ' sealed=' + !!s.sealed + ' used=' + ((s.used || {}).log || []).length;
{
  console.log('--- E8a erase then «Deshacer», stored being the old page\'s form 1');
  const { st, O, N } = setup('d0aaaa3');
  O.hear(); O.tap((t) => t.h.save({ typed: ['ko'] })); N.hear(); O.close();   // the old page wrote form 1; this tab made it whole
  console.log('stored form', fields(st.save()).v, '|', flags(N));
  N.tap((t) => t.kit.erase());
  console.log('erased:', brief(st.save()).slice(0, 50), '| copy==save', st.copy() === st.save());
  console.log('undo ->', N.tap((t) => t.kit.undoPaste()), '|', flags(N));
  const back = fields(st.save());
  console.log('stored after «Deshacer»: form', back.v, sum(back), '| copy==save', st.copy() === st.save());
}
{
  console.log('--- E8b a code pasted then «Deshacer», stored being the old page\'s form 1');
  const { st, O, N } = setup('d0aaaa3');
  O.hear(); O.tap((t) => t.h.save({ typed: ['ko'] })); N.hear(); O.close();
  const code = 'EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: { start: '2026-12-01', target: null, pace: 'fit', minutes: 15 }, done: { a1u01d1: { g: 1 } } })).toString('base64');
  console.log('paste ->', N.tap((t) => t.kit.importProgress(code)), '| stored', brief(st.save()).slice(0, 60));
  console.log('undo ->', N.tap((t) => t.kit.undoPaste()), '|', flags(N));
  const back = fields(st.save());
  console.log('stored after «Deshacer»: form', back.v, sum(back), '| copy==save', st.copy() === st.save());
}
{
  console.log('--- E8c the progress code made in this build\'s tab while stored is form 1, and in a NEW tab opened then');
  const { st, O, N } = setup('d0aaaa3');
  O.hear(); O.tap((t) => t.h.save({ typed: ['ko'] })); N.hear(); O.close();
  const dec = (c) => fields(Buffer.from(c.replace(/^EPUA1:/, ''), 'base64').toString('utf8'));
  console.log('code of the tab that heard:', sum(dec(N.kit.exportProgress())));
  const N2 = new Tab(st, 'land', 'N2', { now: NOW });
  console.log('code of a tab opened then: ', sum(dec(N2.kit.exportProgress())), '| hasProgress', N2.peek('holdsSomething(holding())'), '| wrote on open', st.log.filter((x) => x.by === 'N2').length);
}
for (const b of ['4f8da7e', '2d31297']) {
  console.log('--- E9 ' + b + ': a tab that was not told');
  const { st, O, N } = setup(b, 'Teach');
  O.deaf();                                                           // its events are lost (a frozen tab)
  const w = st.log.length;
  O.tap((t) => t.h.save({ prog: { g: 3 } }));                          // it studies
  console.log('it studies: wrote', JSON.stringify(st.writes(w).map((x) => x.by + ':v' + x.form)), '| old tab later=' + O.vars().later, 'mounts', O.mounts, '| stored form', fields(st.save()).v);
  // a second old tab, not told either, takes a code with more done
  const O2 = new Tab(st, b, 'O2', { now: NOW });
  console.log('a page of ' + b + ' opened on this build\'s save: later=' + O2.vars().later + ' | paste refused there:', O2.tap((t) => t.kit.importProgress('EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: { start: '2026-12-01', target: null, pace: 'fit', minutes: 15 }, done: { a1u01d1: { g: 1 } } })).toString('base64'))) === false);
}
{
  console.log('--- E9b 4f8da7e opened BEFORE this build ever saved, never told, pastes a code with more done, then «Deshacer»');
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, '4f8da7e', 'O', { now: NOW });
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  O.deaf();
  const big = { v: 1, started: true, level: 'A1', plan: { start: '2026-11-10', target: null, pace: 'steady', minutes: 45 }, cur: 'a1u01d4', done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 3, ks: 1, kw: 1, k: 1, r: 1 } }, tests: { a1u01t: { id: 'a1u01t', score: 19, of: 20, used: 500, areas: {}, at: NOW - 9e8 } }, typed: ['che'], mistakes: [] };
  const mine = st.save();
  console.log('paste in the old tab ->', O.tap((t) => t.kit.importProgress('EPUA1:' + Buffer.from(JSON.stringify(big)).toString('base64'))), '| stored form', fields(st.save()).v, 'typed', fields(st.save()).typed);
  N.hear();
  console.log('this build:', flags(N), 'typed', N.state.typed.join('+'), 'plan.start', N.state.plan.start);
  console.log('«Deshacer» in the old tab ->', O.tap((t) => t.kit.undoPaste()), '| stored is this build\'s text to the letter:', st.save() === mine, '| copy==save', st.copy() === st.save());
  N.hear();
  console.log('this build:', flags(N), 'typed', N.state.typed.join('+'), 'plan.start', N.state.plan.start, '| kit.older()=' + N.kit.older());
}
