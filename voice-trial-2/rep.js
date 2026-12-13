// Reads a tts-report.json of a trial and prints, briefly: named lines, doubtful kept lines, or the takes of a deep search.
const fs = require('fs');
const mode = process.argv[2];
const dir = process.argv[3];
const r = JSON.parse(fs.readFileSync(dir + '/out/tts-report.json', 'utf8'));
const m = JSON.parse(fs.readFileSync(dir + '/manifest.json', 'utf8'));
const where = {}; m.clips.forEach(c => where[c.key] = c.where);
if (mode === 'named') {
  const want = fs.readFileSync(process.argv[4], 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  for (const c of r.clips) if (want.includes(c.text)) console.log([c.voice, c.text, 'ivan:' + c.heard_ivan + ' (' + c.cer_ivan + ')', 'mms:' + c.heard_mms + ' (' + c.cer_mms + ')', 'take ' + c.take, c.left_out ? 'LEFT OUT' : ''].join(' | '));
}
if (mode === 'doubt') {
  const kinds = (process.argv[4] || 'round,test,listening,pair,word').split(',');
  const th = Number(process.argv[5] || 0.12);
  let n = 0;
  for (const c of r.clips) {
    const k = (where[c.key] || '').split(' · ')[0];
    if (c.left_out || !kinds.includes(k)) continue;
    if (c.cer_ivan > th && c.cer_mms > th) { n++; console.log([k, c.voice, c.text, 'ivan:' + c.heard_ivan, 'mms:' + c.heard_mms].join(' | ')); }
  }
  console.log(n, 'kept lines of', kinds.join(','), 'that both recognisers heard with a difference above', th);
}
if (mode === 'deep') {
  for (const c of r.clips) {
    const tried = c.tried || [];
    const last = tried[tried.length - 1] || {};
    console.log([where[c.key], c.voice, '«' + c.text + '»', c.left_out ? 'NO TAKE in ' + tried.length + ' tries' : 'take ' + c.take + ' of ' + tried.length + ' tries, seed ' + c.seed + ', cut ' + c.cut,
      'ivan:' + c.heard_ivan, 'mms:' + c.heard_mms].join(' | '));
    if (c.left_out) {
      const heard = {}; tried.forEach(t => { const h = (t.heard_ivan || '') + ' / ' + (t.heard_mms || ''); heard[h] = (heard[h] || 0) + 1; });
      console.log('     heard: ' + Object.entries(heard).sort((a, b) => b[1] - a[1]).slice(0, 6).map(e => e[0] + ' ×' + e[1]).join(' · '));
    }
  }
}
