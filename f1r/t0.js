const { Store, Tab, KEY, everyone } = require('./sim.js');
const NOW = Date.parse('2026-12-22T15:00:00Z');
const st = new Store();
const plan = (C) => ({ start: C.today(NOW), target: null, pace: 'fit', minutes: 30 });
// old blind tab opens first, makes a plan, studies day 1 grammar
const O = new Tab(st, 'd0aaaa3', 'O', { now: NOW });
O.tap((t) => t.h.save({ started: true, level: 'A1', plan: plan(t.C), profile: { why: ['familia'], work: null, where: [], understand: 1, speak: 0 }, screen: 'Main' }));
console.log('after goal: ', st.save());
O.tap((t) => t.h.save({ cur: 'a1u01d1' }));
O.tap((t) => t.h.go('Teach'));
O.tap((t) => t.h.save({ prog: { g: 1 } }));
console.log('O g1: ', st.save());
// new build opens
const N = new Tab(st, 'land', 'N', { now: NOW });
console.log('N vars', JSON.stringify({ ...N.vars(), sent: undefined, held: undefined, lastSaved: undefined }));
console.log('N state screen', N.state.screen, 'done', JSON.stringify(N.state.done));
const w0 = st.log.length;
N.tap((t) => t.h.save({ cur: 'a1u01d1' }));
N.tap((t) => t.h.go('Teach'));
N.tap((t) => t.h.save({ prog: { g: 2 } }));
console.log('N g2: ', st.save());
console.log('copy same:', st.copy() === st.save());
console.log('writes', JSON.stringify(st.writes(w0)));
// O hears
const w1 = st.log.length;
O.hear();
console.log('O heard; writes', JSON.stringify(st.writes(w1)));
console.log('stored now:', st.save());
N.hear();
console.log('N vars', JSON.stringify({ ...N.vars(), sent: undefined, held: undefined, lastSaved: undefined, newer: !!N.vars().newer }));
console.log('N note', N.note(), 'screen', N.state.screen, 'mounts', N.mounts);
