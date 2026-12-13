// Resolve every conflict hunk of a file as «both sides, ours first» (for two groups that each added a block at the
// same place). Usage: node union.js FILE [--skip N,M]  (hunks named in --skip are left with their markers)
const fs = require('fs');
const file = process.argv[2];
const skipArg = process.argv.indexOf('--skip');
const skip = skipArg > 0 ? process.argv[skipArg + 1].split(',').map(Number) : [];
const lines = fs.readFileSync(file, 'utf8').split('\n');
const out = [];
let n = 0, state = 0, keepMarkers = false;
for (const line of lines) {
  if (state === 0 && /^<<<<<<< /.test(line)) { n++; state = 1; keepMarkers = skip.includes(n); if (keepMarkers) out.push(line); continue; }
  if (state === 1 && /^=======$/.test(line)) { state = 2; if (keepMarkers) out.push(line); continue; }
  if (state === 2 && /^>>>>>>> /.test(line)) { state = 0; if (keepMarkers) out.push(line); continue; }
  out.push(line);
}
if (state !== 0) { console.error('unbalanced markers'); process.exit(1); }
fs.writeFileSync(file, out.join('\n'));
console.log(file + ': ' + n + ' hunks, ' + (n - skip.filter((k) => k <= n).length) + ' resolved as both sides');
