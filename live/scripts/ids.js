// Static: every question (an object with an id and a kind choice/build/spell) of each old build's course and extras,
// held against the new build's. A notebook entry (mistakes[].src) of a question the new build does not have is dropped
// when the new build reads the save (gn-app.js, mistakesOk). Also: the written days and week tests of each build.
// usage: node ids.js   -> out/ids.json ; exit 1 when some old build has a question id the new build has not
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L = require('./lib.js');
function load(commit) {
  const dir = path.join(L.dirOf(commit), 'assets');
  const window = {};
  const ctx = vm.createContext({ window });
  for (const f of fs.readdirSync(dir).filter((f) => /^gn-course-[abc][12]\.js$|^gn-extra\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
  const items = {};
  const visit = (v, depth, where) => {
    if (!v || typeof v !== 'object' || depth > 14) return;
    if (Array.isArray(v)) { v.forEach((x) => visit(x, depth + 1, where)); return; }
    if (typeof v.id === 'string' && ['choice', 'build', 'spell'].indexOf(v.kind) >= 0) items[v.id] = { kind: v.kind, where, n: (v.options || v.tiles || []).length, answer: JSON.stringify(v.answer === undefined ? v.tiles : v.answer), q: JSON.stringify(v.q || v.prompt || v.es || '').slice(0, 60) };
    Object.keys(v).forEach((k) => visit(v[k], depth + 1, where));
  };
  visit(window.__gnCourses, 0, 'course');
  visit(window.__gnExtra, 0, 'extra');
  const days = {};
  Object.keys(window.__gnCourses || {}).forEach((lv) => { const c = window.__gnCourses[lv]; days[lv] = { units: (c.units || []).length, writtenDays: (c.units || []).reduce((n, u) => n + (u.days || []).filter((d) => d && (d.grammar || d.review || d.words)).length, 0), tests: (c.units || []).filter((u) => u.test && u.test.length).length }; });
  return { items, days, extras: Object.keys(window.__gnExtra || {}) };
}
const neu = load('new');
const out = { new: { items: Object.keys(neu.items).length, days: neu.days, extras: neu.extras }, builds: {} };
let bad = 0;
for (const b of Object.keys(L.BUILDS)) {
  const o = load(b);
  const ids = Object.keys(o.items);
  const gone = ids.filter((id) => !neu.items[id]);
  const kind = ids.filter((id) => neu.items[id] && neu.items[id].kind !== o.items[id].kind);
  const answer = ids.filter((id) => neu.items[id] && neu.items[id].kind === o.items[id].kind && (neu.items[id].answer !== o.items[id].answer || neu.items[id].n !== o.items[id].n));
  out.builds[b] = { items: ids.length, days: o.days, extras: o.extras, goneInNew: gone, kindChanged: kind, answerOrOptionsChanged: answer.length, answerChangedSample: answer.slice(0, 12) };
  if (gone.length) bad += 1;
  console.log(`${b}: ${ids.length} questions, A1 ${JSON.stringify(o.days.A1)}; ${gone.length} ids the new build has not: ${JSON.stringify(gone.slice(0, 30))}; ${kind.length} of another kind now ${JSON.stringify(kind.slice(0, 10))}; ${answer.length} with another answer or number of options`);
}
console.log(`new: ${Object.keys(neu.items).length} questions, A1 ${JSON.stringify(neu.days.A1)}`);
console.log('written ' + L.writeOut('ids.json', out));
process.exit(bad ? 1 : 0);
