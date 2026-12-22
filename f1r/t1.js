const { Store, Tab } = require('./sim.js');
const NOW = Date.parse('2026-12-22T15:00:00Z');
const st = new Store();
const N = new Tab(st, 'land', 'N', { now: NOW });
const ids = [];
['a1','a2','b1','b2','c1','c2'].forEach((lv) => { for (let u = 1; u <= 14; u++) { for (let d = 1; d <= 6; d++) ids.push(lv + 'u' + String(u).padStart(2, '0') + 'd' + d); ids.push(lv + 'u' + String(u).padStart(2, '0') + 't'); ids.push(lv + 'u' + String(u).padStart(2, '0') + 'r'); } });
const kinds = (t) => { const out = {}; ids.forEach((id) => { const s = t.C.session(id); if (s) out[id] = s.kind; }); return out; };
const kn = kinds(N);
console.log('new: sessions', Object.keys(kn).length, 'A1:', Object.keys(kn).filter((x) => x.startsWith('a1')).length, 'written A1', JSON.stringify(N.C.written('A1')));
console.log('sample', Object.keys(kn).filter((x) => x.startsWith('a1u01')).map((x) => x + ':' + kn[x]).join(' '));
for (const b of ['f8b610e', '322ec06', 'a55427c', 'b15a8cb', 'd0aaaa3', '2d31297', '4f8da7e', 'docs']) {
  const O = new Tab(new Store(), b, b, { now: NOW });
  const ko = kinds(O);
  const missingInOld = Object.keys(kn).filter((id) => !ko[id] || ko[id] !== kn[id]);
  const extraInOld = Object.keys(ko).filter((id) => !kn[id]);
  // items of the new course the old does not have
  const newItems = []; const all = N.win.__gnCourses;
  console.log(b, 'sessions', Object.keys(ko).length, 'missing/different in old:', missingInOld.length, missingInOld.slice(0, 6).join(','), 'extra in old:', extraInOld.length,
    'written A1:', O.C.written ? JSON.stringify(O.C.written('A1')) : '(no written)', 'mini:', O.C.mini ? JSON.stringify((O.C.mini('a1m1') || {}).ready) : '(none)', 'FIELDS', O.peek('FIELDS.join(",")'));
}
