/* E3 (C1): the notice «Una versión vieja guardó tu progreso» after an erase / a paste in the new build's tab */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags } = require('./lib.js');
function setup() {
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
  O.tap((t) => t.h.go('Teach'));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  O.hear();
  O.tap((t) => t.h.save({ prog: { g: 3 } }));   // the old page writes form 1
  N.hear();
  return { st, O, N };
}
{
  console.log('--- erase after the notice was closed');
  const { st, O, N } = setup();
  console.log('1 N:', flags(N));
  N.tap((t) => t.setState({ closed: { older: true } }));   // the learner closes the notice
  console.log('2 closed: note=', N.note());
  O.close();                                               // …and closes the old page, as asked
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));            // a change: form 2 whole again
  console.log('3 N saved form', JSON.parse(st.save()).v, 'note=', N.note());
  N.tap((t) => t.kit.erase());                             // «Borrar mi progreso»
  console.log('4 erased:', flags(N), '| stored:', brief(st.save()).slice(0, 60));
  N.tap((t) => t.kit.keepPaste());                         // the learner closes «Progreso borrado»
  console.log('5 «Progreso borrado» closed: note=', N.note(), ' kit.older()=', N.kit.older(), 'screen', N.state.screen, 'started', N.state.started);
}
{
  console.log('--- a code pasted in the new tab after the notice was closed');
  const { st, O, N } = setup();
  N.tap((t) => t.setState({ closed: { older: true } }));
  O.close();
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  const other = 'EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: { start: '2026-12-01', target: null, pace: 'fit', minutes: 15 }, done: { a1u01d1: { g: 1 } } })).toString('base64');
  console.log('paste taken:', N.tap((t) => t.kit.importProgress(other)), flags(N));
  N.tap((t) => t.h.save({ prog: { g: 2 } }));              // study on the pasted progress: the offer goes
  console.log('after a step on the pasted progress: note=', N.note(), 'older()=', N.kit.older(), '| stored', brief(st.save()).slice(0, 80));
}
{
  console.log('--- reload after the next change (control): the notice is gone');
  const { st, O, N } = setup();
  O.close();
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  N.close();
  const N2 = new Tab(st, 'land', 'N2', { now: NOW });
  console.log('N2:', flags(N2));
}
