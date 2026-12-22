/* «Borrar mi progreso» and a pasted code IN THE NEW BUILD's tab while a page of a blind build is open */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags } = require('./lib.js');
function setup(oScreen, oFresh) {
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
  if (!oFresh) O.tap((t) => t.h.go(oScreen)); else { O.state = Object.assign({}, O.state, { screen: oScreen }); O.drawn = O.state; }   // (a page that has not written yet: its first update writes)
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  O.hear(); N.hear();
  return { st, O, N };
}
for (const [oScreen, what] of [['Progress', 'old page on Progreso, touched by nobody'], ['Teach', 'old page in a lesson; one more step there']]) {
  console.log('\n=== ERASE in the new tab; ' + what);
  const { st, O, N } = setup(oScreen);
  console.log('before: voice=' + N.state.voice + ' | ' + flags(N));
  N.tap((t) => t.h.go('Progress'));
  console.log('erase() ->', N.tap((t) => t.kit.erase()), '|', flags(N), '| ERASED kept:', !!st.get(KEY + '.erased'));
  console.log('stored:', brief(st.save()).slice(0, 110));
  const w = st.log.length;
  O.hear();
  if (oScreen === 'Teach') O.tap((t) => t.h.save({ prog: { g: 3 } }));
  console.log('old page wrote:', JSON.stringify(st.writes(w).map((x) => x.by + ':v' + x.form)), '| stored:', brief(st.save()).slice(0, 150));
  N.hear();
  console.log('new tab now:', flags(N), '| voice=' + N.state.voice + ' | pasted()=' + N.kit.pasted() + ' | ERASED kept:', !!st.get(KEY + '.erased'));
  // the app opened again
  N.close();
  const N2 = new Tab(st, 'land', 'N2', { now: NOW });
  console.log('opened again:', flags(N2), '| voice=' + N2.state.voice + ' | offer to take the erase back:', N2.kit.pasted(), '| ERASED kept:', !!st.get(KEY + '.erased'), '| done=' + JSON.stringify(N2.state.done));
}
{
  console.log('\n=== PASTE in the new tab; old page on Progreso echoes it');
  const { st, O, N } = setup('Progress');
  const other = 'EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: { start: '2026-12-01', target: null, pace: 'fit', minutes: 15 }, done: { a1u01d1: { g: 1 } }, typed: ["mba'éichapa", 'Che'], mistakes: [{ src: 'a1u01d1.c1', wrong: "Mba'éichapa  REIKO", at: NOW - 5, step: 0, due: '2026-12-23' }] })).toString('base64');
  console.log('importProgress ->', N.tap((t) => t.kit.importProgress(other)), '|', flags(N));
  const w = st.log.length;
  O.hear();
  O.tap((t) => t.h.go('Notebook'));
  console.log('old page wrote:', JSON.stringify(st.writes(w).map((x) => x.by + ':v' + x.form)));
  N.hear();
  console.log('new tab now:', flags(N), '| pasted()=' + N.kit.pasted());
}
