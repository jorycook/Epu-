/* another level chosen in the old page, by the old ENGINE's own handler (R27 writes that save by hand) */
const { Store, Tab, KEY, NOW, form1, rich, brief, flags, fields } = require('./lib.js');
const st0 = new Store(); const probe = new Tab(st0, 'd0aaaa3', 'p', { now: NOW });
console.log('old handlers:', Object.keys(probe.h).join(' '));
for (const b of ['d0aaaa3', 'f8b610e']) {
  const st = new Store();
  st.set(KEY, form1({ placement: { comp: 'A2', prod: 'A1', start: 'A1', self: { comp: 'A2', prod: 'A1' }, measured: true, at: NOW - 60 * 864e5 } }));
  const O = new Tab(st, b, 'O', { now: NOW });
  O.tap((t) => t.h.go('Levels'));
  const N = new Tab(st, 'land', 'N', { now: NOW });
  N.tap((t) => t.setState(rich(t.C)));
  N.tap((t) => t.h.go('Teach'));
  O.hear();
  const names = Object.keys(O.h).filter((k) => /level/i.test(k));
  let how = null;
  for (const k of names) { try { const w = st.log.length; O.tap((t) => t.h[k]('A2')); if (fields(st.save()).level === 'A2') { how = k; break; } } catch (e) {} }
  if (!how) { O.tap((t) => t.h.save({ level: 'A2' })); how = fields(st.save()).level === 'A2' ? 'save({level})' : null; }
  console.log(b, 'level changed in the old page by', how, '→ stored:', brief(st.save()).slice(0, 0), 'v' + fields(st.save()).v, 'level', fields(st.save()).level, 'plan', JSON.stringify(fields(st.save()).plan), 'plans', JSON.stringify(fields(st.save()).plans), 'cur', fields(st.save()).cur);
  N.hear();
  console.log('   this build:', flags(N));
  const dec = fields(Buffer.from(N.kit.exportProgress().replace(/^EPUA1:/, ''), 'base64').toString('utf8'));
  console.log('   holds: level', dec.level, 'plan', JSON.stringify(dec.plan), 'plans', JSON.stringify(dec.plans), 'voice', dec.voice, 'kq', (dec.done.a1u01d1 || {}).kq, 'a1m1', !!dec.tests.a1m1, 'runs', Object.keys(dec.runs || {}), 'cur', dec.cur, 'tp', dec.tp, 'sealed', JSON.stringify(dec.sealed));
}
