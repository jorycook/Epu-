// Which form the callout's doors take in the week of long titles the browser checks serve (unit 2 of A1).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const P = '/home/user/epu-gG/project';
const doc = { getElementsByTagName: () => [], querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, documentElement: { appendChild() {} }, addEventListener() {}, removeEventListener() {}, fonts: { ready: Promise.resolve() }, visibilityState: 'visible' };
const win = { document: doc, navigator: { userAgent: 'node' }, addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, performance: { now: () => 0 }, Intl, Date, Math, JSON, console, Promise, Object, Array, String, Number, Boolean, RegExp, Error, Map, Set, Symbol, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent, atob: (s) => Buffer.from(s, 'base64').toString('binary') };
win.window = win; win.self = win;
const ctx = vm.createContext(win);
for (const f of ['gn-sound.js', 'gn-course-a1.js', 'gn-course-a2.js', 'gn-course-b1.js', 'gn-course-b2.js', 'gn-course-c1.js', 'gn-course-c2.js', 'gn-course.js', 'gn-spell.js', 'gn-extra.js']) { const p = path.join(P, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); }
vm.runInContext(`class DCLogic { constructor(props) { this.props = props || {}; this.state = this.state || {}; } setState(u) { const p = typeof u === 'function' ? u(this.state, this.props) : u; this.state = Object.assign({}, this.state, p || {}); } forceUpdate() {} }`, ctx);
const LONG = ['Decir lo que sabés y lo que querés hoy', 'Contar qué hacés cada día de la semana', 'La hora y los días se dicen en castellano', 'Preguntar dónde queda y cuándo abre', 'Decir a quién le das cada cosa'];
const U = +(process.env.UNIT || 2);
vm.runInContext(`window.__gnCourses.A1.units.filter(function (x) { return x.n === ${U}; })[0].days.forEach(function (d, i) { const L = ${JSON.stringify(LONG)}; if (i < L.length) d.title = L[i]; });`, ctx);
const logic = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(P, 'Main.dc.html'), 'utf8'))[1];
const out = vm.runInContext(`${logic}\n;(function () {
  const C = window.gnCourse; const T = C.today(C.now()); const full = { g: 3, ks: 1, kw: 1, k: 1, r: 1, say: 1 };
  C.setLevel('A1'); const ss = C.sessions(); const laid = ss.filter(function (s) { return s.ready; }).length; const res = [];
  const u = ${U};
  for (let d = 1; d <= 8; d++) [0, 3].forEach(function (waits) { [1, 2].forEach(function (per) { ['', 'same', 'other'].forEach(function (mission) {
    const done = {}; const tests = {};
    ss.forEach(function (s) { if (s.unit < u || (s.unit === u && (d === 8 || (s.kind !== 'test' && s.day < d)))) { if (s.kind === 'test') tests[s.id] = { id: s.id, score: 15, of: 20 }; else done[s.id] = full; } });
    if (mission === 'same' && d < 2) return;
    const sealedId = !mission ? null : mission === 'same' ? C.sid(u, Math.min(6, d - 1)) : C.sid(u - 1, 6);
    if (mission && !C.mission(sealedId, null)) { res.push('d' + d + ' ' + mission + ': the engine gives ' + sealedId + ' no mission'); return; }
    const plan = per === 2 ? { start: C.addDays(T, -2), target: C.addDays(T, Math.round(laid / 2) + 7), pace: 'fit', minutes: 30 } : { start: C.addDays(T, -30), target: null, pace: 'fit', minutes: 30 };
    const state = { level: 'A1', started: true, plan: plan, done: done, tests: tests, exams: {}, mistakes: [], cur: d === 8 ? C.sid(u, 't') : null, typed: [], seen: [C.addDays(T, -1)] };
    if (mission) Object.assign(state, { seen: [C.addDays(T, -1), T], sealed: { id: sealedId, on: T }, used: { log: [], more: 0 } });
    const app = C.view(state);
    if (waits) app.review = { n: waits, due: waits, size: 16, done: 0, minutes: C.reviewMinutes(waits) };
    const v = new Component({ app: app, go: function () {}, save: function () {} }).renderVals();
    const c = v.card; const named = (c.names || []).map(function (n) { return +n.n; });
    const lost = v.nodes.map(function (n, k) { return k < 6 && !n.showLabel && named.indexOf(k + 1) < 0 && c.ownDay !== k + 1 ? k + 1 : 0; }).filter(Boolean);
    const form = c.trio ? 'TRIO' : c.pairMission ? 'PAIR-MISSION' : c.pairDue ? 'pair-due' : 'rows';
    res.push('d' + d + (waits ? ' review' : '') + (per === 2 ? ' two' : '') + (mission ? ' mission-' + mission : '') + ': ' + form + (c.missionRow ? ' +missionRow' : '') + (c.dueRow ? ' +dueRow' : '') + ' sub ' + (c.hasSub ? 'y' : 'n') + ' perDay ' + app.status.perDay + ' top ' + c.top + ' h ' + c.h + ' names ' + named.join('') + (lost.length ? ' LOST ' + lost.join('') : ''));
  }); }); });
  return res.join('\\n');
})()`, ctx, { filename: 'Main.dc.html' });
console.log(out);
