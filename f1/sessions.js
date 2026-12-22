// which sessions of today's syllabus does each old build's course know? (no browser: the course files in a vm)
const fs = require('fs'), vm = require('vm'), path = require('path');
const load = (dir) => {
  const win = { addEventListener() {}, removeEventListener() {}, location: { search: '', pathname: '/', href: 'http://x/' }, navigator: { userAgent: '' }, document: { addEventListener() {}, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), dispatchEvent() {}, documentElement: { style: {} }, querySelector: () => null, head: { appendChild() {} }, body: { appendChild() {} } }, setTimeout, clearTimeout, console, Date, Math, JSON };
  win.window = win; win.self = win; win.globalThis = win;
  const ctx = vm.createContext(win);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1].split('?')[0]);
  const done = [];
  for (const s of scripts) {
    if (!/gn-course|gn-extra|levels/.test(s)) continue;
    try { vm.runInContext(fs.readFileSync(path.join(dir, s), 'utf8'), ctx, { filename: s }); done.push(s); } catch (e) { done.push(s + ' FAILED ' + e.message.slice(0, 80)); }
  }
  return { C: win.gnCourse, scripts, done };
};
const NEW = process.argv[2];
const now = load(NEW);
const ids = [];
now.C.ORDER.forEach((lv) => { const w = now.C.written(lv); });
// every session id of the new syllabus, A1 only by units 1..8 plus a few of other levels
const all = [];
for (let u = 1; u <= 8; u++) { for (let d = 1; d <= 6; d++) all.push(`a1u0${u}d${d}`); all.push(`a1u0${u}t`); }
all.push('a2u01d1', 'a2u01t', 'c2u08d6', 'a1m1', 'a1m2');
console.log('new build knows:', all.filter((id) => now.C.session(id)).length, 'of', all.length, '; missing:', all.filter((id) => !now.C.session(id)).join(' '));
for (const dir of process.argv.slice(3)) {
  try {
    const old = load(dir);
    const miss = all.filter((id) => now.C.session(id) && !old.C.session(id));
    const kinds = ['a1u06d1', 'a1u06t'].map((id) => { const s = old.C.session(id); return id + ':' + (s ? s.kind : 'none'); });
    console.log(path.basename(dir), 'scripts run:', old.done.length, '| sessions of the new syllabus it lacks:', miss.join(' ') || 'none', '|', kinds.join(' '), '| written sessions A1:', old.C.written ? JSON.stringify(old.C.written('A1')) : 'n/a');
  } catch (e) { console.log(path.basename(dir), 'FAILED', e.message); }
}
