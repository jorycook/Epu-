/* R4: the store refuses a write. (a) the copy cannot be stored; (b) the save itself cannot be stored.
   E6: an old page's write that was worked out from a read older than this build's last save (two processes). */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags, fields } = require('./lib.js');
function setup() {
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
  O.tap((t) => t.h.go('Teach'));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  O.hear(); N.hear();
  return { st, O, N };
}
{
  console.log('--- (a) the copy cannot be stored (the store is full for one more text)');
  const { st, O, N } = setup();
  st.throwOn = (k) => k === KEY + '.copy';
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  console.log('after a change: save v' + fields(st.save()).v + ' typed=' + fields(st.save()).typed.length + ' | copy:', st.copy() == null ? 'none (taken away)' : 'present', '| canSave=' + N.vars().canSave);
  O.hear(); O.tap((t) => t.h.save({ prog: { g: 3 } }));
  N.hear();
  console.log('after the old page wrote:', flags(N), '| voice=' + N.state.voice, '(the repair does nothing here: as before it)');
}
{
  console.log('--- (b) the save itself cannot be stored');
  const { st, O, N } = setup();
  const before = st.save(); const copyBefore = st.copy();
  st.throwOn = (k) => k === KEY;
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  console.log('save unchanged:', st.save() === before, '| copy unchanged:', st.copy() === copyBefore, '| canSave=' + N.vars().canSave, '| errors:', JSON.stringify(N.errors || []));
}
{
  console.log('--- E6: the old page writes a text worked out before this build\'s last save (first step added there)');
  const { st, O, N } = setup();
  // the old page begins its write: it reads what is stored now…
  const oldText = (() => { const s = Object.assign({}, O.state); return s; })();
  // …this build's tab saves a first step in between (day 2: the scene)…
  N.tap((t) => t.h.save({ prog: { kw: 1 } }));
  console.log('this build saved kw:1 on', N.state.cur, '→', JSON.stringify(fields(st.save()).done.a1u01d2));
  // …and the old page's write lands, built on what it had read (it has not heard of kw:1): its own remember() reads again
  //   at write time in one process, so this needs two processes; here the stale text is written by hand
  const stale = O.peek('textOf')(O.peek('fieldTexts')(Object.assign({}, oldText, { done: Object.assign({}, oldText.done, { a1u01d2: Object.assign({}, oldText.done.a1u01d2, { g: 3 }) }) })));
  st.set(KEY, stale);
  N.hear();
  console.log('this build\'s tab:', flags(N), '| voice=' + N.state.voice + ' done.d2=' + JSON.stringify(N.state.done.a1u01d2));
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  console.log('its next change stored:', brief(st.save()).slice(0, 200), '| copy==save:', st.copy() === st.save());
}
