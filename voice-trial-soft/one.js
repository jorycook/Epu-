// one run, one line per row: kept or left out, takes, what the last or kept take was heard as
const fs = require('fs');
const r = JSON.parse(fs.readFileSync(process.argv[2] + '/tts-report.json', 'utf8'));
for (const c of r.clips) {
  const t = c.tried || [];
  const right = t.filter(x => x.cer_ivan === 0 || x.cer_mms === 0).length, both = t.filter(x => x.cer_ivan === 0 && x.cer_mms === 0).length;
  console.log(('[' + c.voice + '] ' + c.text).padEnd(20) + (c.left_out ? 'LEFT OUT' : 'kept t' + c.take).padEnd(9) + ' ' + t.length + ' tried, one right ' + right + ', both ' + both + ' · «' + c.heard_ivan + '» / «' + c.heard_mms + '»' + (c.left_out ? '   all: ' + t.map(x => x.heard_ivan + '/' + x.heard_mms).join(' · ').slice(0, 150) : ''));
}
