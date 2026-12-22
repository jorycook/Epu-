/* E6 again, faithfully: the old page's write is what it would write from a read that misses this build's LAST save only */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags, fields } = require('./lib.js');
function staleWrite(prevStored, change) {
  const st2 = new Store();
  st2.set(KEY, prevStored);
  const O2 = new Tab(st2, 'd0aaaa3', 'O2', { now: NOW });
  O2.tap((t) => t.h.go('Teach'));
  O2.tap(change);
  return st2.save();
}
for (const [label, newChange] of [
  ['a first step (the scene of day 2: kw)', (t) => t.h.save({ prog: { kw: 1 } })],
  ['a later step only (kq)', (t) => t.h.save({ prog: { kq: 4 } })],
  ['a week test result', (t) => t.h.save({ result: { id: 'a1u02t', score: 14, of: 20, used: 600, areas: {}, at: NOW } })],
  ['the voice switch', (t) => t.h.save({ voice: true })],
  ['a notebook entry', (t) => t.h.miss({ src: 'a1u05d2.c1', wrong: 'z' })],
]) {
  const st = new Store();
  st.set(KEY, form1());
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  const prev = st.save();
  N.tap(newChange);                                                     // this build's last save: the old page's read misses it
  const stale = staleWrite(prev, (t) => t.h.save({ prog: { g: 3 } }));   // the old page's change, on the read before
  st.set(KEY, stale);
  N.hear();
  const kept = N.mounts === 1;
  N.tap((t) => t.h.save({ typed: ['jaryi'] }));
  const end = fields(st.save());
  console.log((label + ':').padEnd(40), kept ? 'tab stays, made whole' : 'TAB ENDS (another progress)', '| then stored: voice=' + end.voice + ' kq(d1)=' + (end.done.a1u01d1 || {}).kq + ' a1m1=' + !!(end.tests || {}).a1m1 + ' runs=' + Object.keys(end.runs || {}).length + ' seen=' + (end.seen || []).length + ' mistakes=' + (end.mistakes || []).map((m) => m.src).join(',') + ' d2=' + JSON.stringify(end.done.a1u01d2) + ' tests=' + Object.keys(end.tests || {}));
}
