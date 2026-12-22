const { Store, Tab, KEY, everyone, NOW, form1, rich, brief, flags } = require('./lib.js');
function run(oldBuild, oScreen, nScreen) {
  console.log('\n=== ' + oldBuild + ' old page on ' + oScreen + ', new tab on ' + nScreen);
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, oldBuild, 'O', { now: NOW });
  O.tap((t) => t.h.go(oScreen));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  if (nScreen !== 'Main') N.tap((t) => t.h.go(nScreen));
  console.log('N saved: ', brief(st.save()));
  const T2 = st.save();
  let w = st.log.length;
  O.hear();
  console.log('O heard: writes', JSON.stringify(st.writes(w).map((x) => x.by + ':' + x.key.replace(KEY, 'K') + ':v' + x.form)));
  // the old page makes a change of its own: a grammar step on the session in use, a mistake, a word typed
  O.tap((t) => t.h.save({ prog: { g: 3 } }));
  O.tap((t) => t.h.miss({ src: 'a1u01d2.c1', wrong: 'zz' }));
  O.tap((t) => t.h.save({ typed: ['jaryi'] }));
  console.log('O wrote: ', brief(st.save()));
  w = st.log.length;
  N.hear();
  console.log('N heard: writes', JSON.stringify(st.writes(w)), '|', flags(N));
  console.log('N holds (state): done=' + JSON.stringify(N.state.done) + ' voice=' + N.state.voice + ' mistakes=' + N.state.mistakes.map((m) => m.src).join(','));
  // new tab's next change
  N.tap((t) => t.h.save({ typed: ['jajotopata'] }));
  console.log('N saved: ', brief(st.save()));
  console.log('copy==save', st.copy() === st.save(), '|', flags(N));
  O.hear(); N.hear();
  console.log('settled: ', brief(st.save()), '| copy==save', st.copy() === st.save());
  return { st, O, N };
}
run('d0aaaa3', 'Teach', 'Main');
run('d0aaaa3', 'Progress', 'Teach');
run('f8b610e', 'Notebook', 'Main');
