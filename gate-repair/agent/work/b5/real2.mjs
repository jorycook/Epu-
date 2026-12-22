// The week path's callout in states of the real course (nothing stubbed): prints what it names.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const P = process.env.BOARDS || '/home/user/epu-gG/project';
function makeWindow() {
  const doc = { getElementsByTagName: () => [], querySelector: () => null, querySelectorAll: () => [], elementFromPoint: () => null, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} }, documentElement: { appendChild() {} }, addEventListener() {}, removeEventListener() {}, fonts: { ready: Promise.resolve() }, visibilityState: 'visible' };
  const win = { document: doc, navigator: { userAgent: 'node' }, addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }), setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, performance: { now: () => 0 }, Intl, Date, Math, JSON, console, Promise, Object, Array, String, Number, Boolean, RegExp, Error, Map, Set, Symbol, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent, atob: (s) => Buffer.from(s, 'base64').toString('binary') };
  win.window = win; win.self = win;
  const ctx = vm.createContext(win);
  for (const f of ['gn-sound.js', 'gn-course-a1.js', 'gn-course-a2.js', 'gn-course-b1.js', 'gn-course-b2.js', 'gn-course-c1.js', 'gn-course-c2.js', 'gn-course.js', 'gn-spell.js', 'gn-extra.js']) { const p = path.join(P, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); }
  vm.runInContext(`class DCLogic { constructor(props) { this.props = props || {}; this.state = this.state || {}; } setState(u) { const p = typeof u === 'function' ? u(this.state, this.props) : u; this.state = Object.assign({}, this.state, p || {}); } forceUpdate() {} }`, ctx);
  return ctx;
}
const ctx = makeWindow();
const logic = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(P, 'Main.dc.html'), 'utf8'))[1];
const out = vm.runInContext(`${logic}\n;(function () {
  const C = window.gnCourse;
  const T = C.today(C.now());
  const full = { g: 3, ks: 1, kw: 1, k: 1, r: 1, say: 1 };
  const res = [];
  C.setLevel('A1');
  const ss = C.sessions().filter(function (s) { return s.ready; });
  /* every written session next in turn, and the end of what is written; the day before sealed today */
  for (let n = 1; n <= ss.length; n++) [0, 3, 12].forEach(function (waits) { [1, 2].forEach(function (per) { [0, 1].forEach(function (mission) { [0, 1].forEach(function (mini) {
    const done = {}; const tests = {};
    ss.slice(0, n).forEach(function (s) { if (s.kind === 'test') tests[s.id] = { id: s.id, score: 15, of: 20, at: C.now() }; else done[s.id] = full; });
    const days = ss.slice(0, n).filter(function (s) { return s.kind !== 'test'; });
    const last = days[days.length - 1];
    if (!last) return;
    if (mini) { const ms = C.minis ? C.minis('A1') : []; if (!ms.length) return; }
    const plan = per === 2 ? { start: C.addDays(T, -2), target: C.addDays(T, Math.round(ss.length / 2) + 7), pace: 'fit', minutes: 30 } : { start: C.addDays(T, -30), target: null, pace: 'fit', minutes: 30 };
    const st = { level: 'A1', started: true, plan: plan, done: done, tests: tests, exams: {}, mistakes: [], cur: ss[n - 1].id, typed: [], seen: [C.addDays(T, -1), T], used: { log: [], more: 0 } };
    if (mission) st.sealed = { id: last.id, on: T };
    if (!mini) { (C.minis ? C.minis('A1') : []).forEach(function (m) { st.tests[m.id] = { id: m.id, score: 5, of: 10, at: C.now() }; }); }
    const app = C.view(st);
    if (waits) app.review = { n: waits, due: waits, size: 16, done: 0, minutes: C.reviewMinutes(waits) };
    const v = new Component({ app: app, go: function () {}, save: function () {} }).renderVals();
    const card = v.card;
    const named = (card.names || []).map(function (x) { return +x.n; });
    const own = card.ownDay;
    const lost = v.nodes.map(function (x, k) { return k < 6 && !x.showLabel && named.indexOf(k + 1) < 0 && own !== k + 1 ? k + 1 : 0; }).filter(Boolean);
    const top = parseFloat(card.top);
    res.push({ after: ss[n - 1].id, waits: waits, per: per, mission: mission, mini: mini, has: !!card.hasMission, open: card.open, shut: card.shut, none: !!card.none, kicker: card.kicker, top: top, h: card.h, end: top + card.h, names: named, lost: lost, pair: card.duePair, pm: !!card.pairMission, trio: !!card.trio, sub: card.hasSub, line: card.missionLine, hasMini: card.hasMini });
  }); }); }); });
  return JSON.stringify(res);
})()`, ctx, { filename: 'Main.dc.html' });
const rows = JSON.parse(out);
const bad = rows.filter((r) => r.lost.length || r.end > 404 || (r.top < 52 && !r.none));
console.log(rows.length + ' states; ' + bad.length + ' lose a name or leave their place; with the mission row: ' + bad.filter((r) => r.has).length + ', without: ' + bad.filter((r) => !r.has).length);
const seen = {};
bad.forEach((r) => { const k = [r.after, r.kicker, r.has, r.hasMini, r.waits, r.per].join('|'); if (!seen[k]) { seen[k] = 1; console.log('  after ' + r.after + ' «' + r.kicker + '» mission ' + r.has + ' mini ' + r.hasMini + ' waits ' + r.waits + ' per ' + r.per + ': top ' + r.top + ' h ' + r.h + ' names ' + r.names.join(',') + ' LOST ' + r.lost.join(',')); } });
console.log('with the row: ' + rows.filter((r) => r.has).length + '; beside the button ' + rows.filter((r) => r.pm).length + ', three ' + rows.filter((r) => r.trio).length); rows.filter((r) => r.has && (r.pm || r.trio)).slice(0, 12).forEach((r) => console.log(JSON.stringify(r)));
