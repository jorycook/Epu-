// median pitch and length of the first take, one-word Guarani rows, per run and voice
const fs = require('fs');
const med = (a) => { a = a.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : NaN; };
for (const d of process.argv.slice(2)) {
  const r = JSON.parse(fs.readFileSync(d + '/tts-report.json', 'utf8'));
  for (const v of ['F', 'M']) {
    const one = r.clips.filter(c => c.lang === 'gn' && c.voice === v && c.said.split(' ').length === 1);
    const two = r.clips.filter(c => c.lang === 'gn' && c.voice === v && c.said.split(' ').length === 2);
    console.log(d.padEnd(7), v, 'one word:', one.length, 'rows, median', med(one.map(c => c.hz)), 'Hz,', med(one.map(c => c.seconds)), 's · two words:', two.length, 'rows,', med(two.map(c => c.hz)), 'Hz,', med(two.map(c => c.seconds)), 's');
  }
}
