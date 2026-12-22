/* R5, the end only: the same walk in this build and in the build before the repair; after everybody has heard
   everything, which FIELDS of what is stored differ, and which of the two has more in it */
const fs = require('fs');
let src = fs.readFileSync(__dirname + '/fuzz2.js', 'utf8');
src = src.slice(0, src.indexOf('let diffs = 0;'));
src = src.replace("  return trace;\n}", "  for (let k = 0; k < 4; k++) tabs.forEach((x) => x.hear());\n  return { trace, end: st.save(), tabs, st };\n}");
const m = new module.constructor(); m.paths = module.paths; m.filename = __dirname + '/fuzz2x.js';
m._compile(src + '\nmodule.exports = { walk };', m.filename);
const { walk } = m.exports;
const tally = {}; let n = 0, differ = 0; const shown = {};
const from = +process.argv[2] || 1, to = +process.argv[3] || 150;
for (let seed = from; seed <= to; seed++) for (const tabs of [2, 3]) {
  const a = walk(seed, 'land', tabs, 45), b = walk(seed, 'docs', tabs, 45);
  n++;
  const A = JSON.parse(a.end || '{}'), B = JSON.parse(b.end || '{}');
  const keys = Array.from(new Set(Object.keys(A).concat(Object.keys(B)))).filter((k) => k !== 'born' && JSON.stringify(A[k]) !== JSON.stringify(B[k]));
  if (!keys.length) continue;
  differ++;
  keys.forEach((k) => { tally[k] = (tally[k] || 0) + 1; if (!shown[k] || shown[k] < 2) { shown[k] = (shown[k] || 0) + 1; console.log('seed', seed, 'tabs', tabs, k, '\n   land:', JSON.stringify(A[k]).slice(0, 260), '\n   docs:', JSON.stringify(B[k]).slice(0, 260)); } });
}
console.log('walks:', n, 'with a different end:', differ, 'by field:', JSON.stringify(tally));
