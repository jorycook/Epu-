// one line per run: how many rows kept, and with how many takes one or both recognisers heard right
const fs = require('fs');
for (const d of process.argv.slice(2)) {
  const r = JSON.parse(fs.readFileSync(d + '/tts-report.json', 'utf8'));
  let kept = 0, one = 0, both = 0, takes = 0;
  const out = [];
  for (const c of r.clips) { const t = c.tried || []; takes += t.length; if (!c.left_out) kept++; else out.push(c.text);
    one += t.filter(x => x.cer_ivan === 0 || x.cer_mms === 0).length; both += t.filter(x => x.cer_ivan === 0 && x.cer_mms === 0).length; }
  console.log(d.padEnd(6), 'kept', kept, 'of', r.clips.length, '· takes', takes, '· takes with one exact', one, '· both exact', both, '· left out:', out.join(', '));
}
