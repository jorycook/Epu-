const { Store, Tab } = require('./sim.js');
const NOW = Date.parse('2026-12-22T15:00:00Z');
const N = new Tab(new Store(), 'land', 'N', { now: NOW });
const O = new Tab(new Store(), 'd0aaaa3', 'O', { now: NOW });
const O1 = new Tab(new Store(), 'f8b610e', 'O1', { now: NOW });
const L = new Tab(new Store(), '4f8da7e', 'L', { now: NOW });
// item ids: walk the course data
const ids = new Set();
(function visit(v, d) { if (!v || typeof v !== 'object' || d > 12) return; if (Array.isArray(v)) return v.forEach((x) => visit(x, d + 1)); if (typeof v.id === 'string') ids.add(v.id); Object.keys(v).forEach((k) => visit(v[k], d + 1)); })(N.win.__gnCourses, 0);
const items = [...ids].filter((id) => N.C.item(id));
console.log('new items', items.length);
for (const [name, t] of [['d0aaaa3', O], ['f8b610e', O1], ['4f8da7e', L]]) {
  const lacks = items.filter((id) => !t.C.item(id));
  console.log(name, 'lacks', lacks.length, 'e.g.', lacks.slice(0, 5).join(' '), '| by unit:', JSON.stringify(lacks.reduce((a, id) => { const u = id.slice(0, 6); a[u] = (a[u] || 0) + 1; return a; }, {})));
}
console.log('mini a1m1', JSON.stringify(Object.assign({}, N.C.mini('a1m1'), { items: undefined })), 'a1m2', JSON.stringify(Object.assign({}, N.C.mini('a1m2') || {}, { items: undefined })));
const asked = N.C.asked('a1u02t');
console.log('asked a1u02t', asked && asked.ids.length, asked && asked.ids.slice(0, 3));
console.log('spell a1u01d1', JSON.stringify((N.C.day('a1u01d1').words || {}).spell));
console.log('extra ids sample', N.peek('extraHas("x")') , Object.keys(N.peek('extraIds')).slice(0, 5));
// which extra ids does the old build lack
const ex = Object.keys(N.peek('extraIds'));
O.peek('extraHas("x")');
console.log('extra ids old lacks', ex.filter((id) => !O.peek('extraIds')[id]).length, 'of', ex.length);
