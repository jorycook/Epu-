/* E5: a LATER build's save (same form 2, more course) with its copy; a blind page echoes it in form 1; a tab of THIS build */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags, fields } = require('./lib.js');
const st = new Store();
st.set(KEY, form1());
const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
O.tap((t) => t.h.go('Teach'));
const N = new Tab(st, 'land', 'N', { now: NOW });
N.tap((t) => t.setState(rich(t.C)));
O.hear();
// a later build (one more unit written: A1 has 49 sessions) saves, as this build's code would: key and copy
const laterSave = Object.assign(fields(st.save()), { course: { A1: 49 }, future: { x: 1 }, mistakes: fields(st.save()).mistakes });
laterSave.done = Object.assign({}, laterSave.done, { a1u07d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1, kq: 4 } });
const L = JSON.stringify(laterSave);
st.set(KEY, L); st.set(KEY + '.copy', L);
N.hear();
console.log('this build after the later build saved:', flags(N), '| kit.later()=', N.kit.later());
O.hear();
O.tap((t) => t.h.save({ prog: { g: 3 } }));            // the blind page writes form 1 over the later build's save
console.log('stored:', brief(st.save()).slice(0, 120), '| copy is the later build\'s:', st.copy() === L);
N.hear();
console.log('this build after the echo:', flags(N), '| kit.later()=', N.kit.later(), '| holds a1u07d1:', JSON.stringify(N.state.done.a1u07d1));
N.tap((t) => t.h.save({ typed: ['jaryi'] }));
const now = fields(st.save());
console.log('this build\'s next change stored: v' + now.v, 'course', JSON.stringify(now.course), 'future' in now ? 'future kept' : 'the later build\'s field «future» is gone', '| a1u07d1:', JSON.stringify(now.done.a1u07d1), '| copy is still the later build\'s:', st.copy() === L);
