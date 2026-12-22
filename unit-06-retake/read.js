// usage: node read.js <retake dir> [row filter regex]  — what both recognisers wrote of every trial take, three hearings each
const fs = require('fs'), path = require('path');
const R = process.argv[2], re = new RegExp(process.argv[3] || '.');
const rows = {};
for (let k = 0; k < 12; k++) {
  const f = path.join(R, 'k' + k, 'mp3-heard.json'); if (!fs.existsSync(f)) continue;
  const h = JSON.parse(fs.readFileSync(f, 'utf8')).clips;
  let takes = {}; try { for (const c of JSON.parse(fs.readFileSync(path.join(R, 'k' + k, 'takes.json'), 'utf8')).clips) takes[c.key] = c; } catch (e) {}
  for (const c of h) { if (!re.test(c.row)) continue; (rows[c.row] = rows[c.row] || { text: c.text, voice: c.voice, ks: [] }).ks.push({ k, c, t: takes[c.recording] || {} }); }
}
for (const row of Object.keys(rows).sort()) {
  const r = rows[row]; console.log(`\n${row} [${r.voice}] «${r.text}»`);
  for (const { k, c, t } of r.ks) {
    const n = c.heard.ivan ? 2 : 1; const both = c.wrong.filter((w) => w.length >= n).length;
    const u = (a) => [...new Set(a || [])].join(' / ');
    console.log(`  k${String(k).padEnd(2)} both wrong in ${both}/3 ${c.heard_wrong ? 'WRONG' : '     '} ${t.hz ? t.hz + ' Hz' : ''} ${t.seconds ? t.seconds + ' s' : ''} | ivan: ${u(c.heard.ivan)} | mms: ${u(c.heard.mms)} | wrong: ${JSON.stringify(c.wrong)}`);
  }
}
