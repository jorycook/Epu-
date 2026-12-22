// Compares two runs of the same rows (same keys, same seeds): the new cut against the usual one.
const fs = require('fs');
const [A, B] = [process.argv[2], process.argv[3]];
const load = (d) => { const r = JSON.parse(fs.readFileSync(d + '/tts-report.json', 'utf8')); const o = {}; r.clips.forEach((c) => o[c.key] = c); return o; };
const a = load(A), b = load(B);
const m = JSON.parse(fs.readFileSync(process.argv[4] || 'manifest.json', 'utf8'));
const show = (c) => {
  if (!c) return '(no row)';
  const tried = c.tried || [];
  const right = tried.filter((t) => (t.cer_ivan === 0 || t.cer_mms === 0)).length;
  const both = tried.filter((t) => (t.cer_ivan === 0 && t.cer_mms === 0)).length;
  return (c.left_out ? 'LEFT OUT' : 'kept, take ' + c.take) + ' · ' + tried.length + ' tried, one right ' + right + ', both right ' + both + ' · ' + c.cut + ' · «' + c.heard_ivan + '» / «' + c.heard_mms + '»';
};
for (const row of m.clips) console.log(('[' + row.voice + '] ' + row.text).padEnd(18) + ' NEW: ' + show(a[row.key]) + '\n' + ''.padEnd(18) + ' OLD: ' + show(b[row.key]));
