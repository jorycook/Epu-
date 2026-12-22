// usage: node u6-facts.js <repo root> [unit=6]  — what unit N's keys are, which have a clip, the two-speaker exchanges. Reads only.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = process.argv[2], U = +(process.argv[3] || 6);
const pre = 'a1u0' + U;
const man = JSON.parse(fs.readFileSync(path.join(root, 'sound/A1/manifest.json'), 'utf8'));
const rows = man.clips, byKey = new Map(rows.map((r) => [r.key, r]));
const voz = JSON.parse(fs.readFileSync(path.join(root, 'sound/A1/voz/manifest.json'), 'utf8'));
const takes = JSON.parse(fs.readFileSync(path.join(root, 'sound/A1/voz/takes.json'), 'utf8'));
const take = new Map(takes.clips.map((c) => [c.key, c]));
const silentObj = voz.silent || {};
const silentRows = Object.keys(silentObj).map((k) => ({ key: k, why: silentObj[k] }));
const silentBy = new Map(silentRows.map((r) => [r.key, r]));
const w = {}; w.window = w; const box = vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(root, 'project/gn-sound-index.js'), 'utf8'), box);
for (const f of w.__gnSoundFiles) vm.runInContext(fs.readFileSync(path.join(root, 'project', f), 'utf8'), box);
const have = new Set(Object.keys(w.__gnClips));
const LINE = /\.l\d+(?:\.slow)?$/;
console.log('list:', JSON.stringify(man.count));
console.log('silent rows of the folder manifest:', silentRows.length, 'sample', JSON.stringify(silentRows[0]).slice(0, 260));
const reasons = {}; for (const r of silentRows) { const why = String(typeof r.why === 'string' ? r.why : JSON.stringify(r.why)).replace(/[:«].*$/, '').slice(0, 70); reasons[why] = (reasons[why] || 0) + 1; }
console.log('silent rows by reason head:', reasons);
const all = rows.length, ask = rows.filter((r) => !r.unused && !LINE.test(r.key));
console.log(`keys ${all}; a screen can ask for ${ask.length}; of them with a clip ${ask.filter((r) => have.has(r.key)).length}; without ${ask.filter((r) => !have.has(r.key)).length}; no screen asks: ${all - ask.length} (lines ${rows.filter((r) => LINE.test(r.key)).length}, pair words that do not play ${rows.filter((r) => r.unused).length})`);
const noClipAll = rows.filter((r) => !have.has(r.key) && !(LINE.test(r.key) || r.unused));
// rows without a clip, all rows: a line or unused row has "a clip" when its recording is in the folder
const flac = new Set(fs.readdirSync(path.join(root, 'sound/A1/voz')).filter((f) => f.endsWith('.flac')).map((f) => f.slice(0, -5)));
const rec = (r) => r.same || r.key;
const silentAll = rows.filter((r) => { if (r.tone) return false; if (r.parts) return !have.has(r.key); return !flac.has(rec(r)); });
console.log('rows without a clip, all rows:', silentAll.length, '| of them keys a screen asks for:', silentAll.filter((r) => !r.unused && !LINE.test(r.key)).length, '| composed:', silentAll.filter((r) => r.parts).length);
// unit N
const u = rows.filter((r) => r.key.startsWith(pre));
const kind = (k) => /t\.\d+/.test(k) ? 'test' : /\.r\d/.test(k) ? 'listening' : /\.w\./.test(k) ? 'scene word' : /\.s\d[ab]$/.test(k) ? 'pair word' : /\.p\d+\.x\d+/.test(k) ? 'example' : 'other';
const uAsk = u.filter((r) => !r.unused && !LINE.test(r.key));
console.log(`unit ${U}: rows ${u.length}; keys a screen can ask for ${uAsk.length}; with a clip ${uAsk.filter((r) => have.has(r.key)).length}`);
const kinds = {}; for (const r of uAsk) { const k = kind(r.key) + (r.parts ? ' (put together)' : ''); kinds[k] = kinds[k] || [0, 0]; kinds[k][0]++; if (have.has(r.key)) kinds[k][1]++; }
console.log('  by kind [asked, with clip]:', JSON.stringify(kinds));
console.log('  asked without a clip:'); for (const r of uAsk.filter((r) => !have.has(r.key))) console.log('    ', r.key, '«' + r.text + '»', r.parts ? 'parts missing: ' + r.parts.filter((p) => !flac.has(rec(byKey.get(p) || { key: p }))).join(',') : (silentBy.get(r.key) ? JSON.stringify(silentBy.get(r.key)).slice(0, 200) : ''), '|', r.where);
console.log('  rows of the unit that record:', u.filter((r) => r.order).length, 'by voice', JSON.stringify(u.filter((r) => r.order).reduce((a, r) => (a[r.voice] = (a[r.voice] || 0) + 1, a), {})), 'slow', u.filter((r) => r.order && r.slow).length, '| same', u.filter((r) => r.same).length, '| composed', u.filter((r) => r.parts).length, '| unused', u.filter((r) => r.unused).length);
console.log('  unit rows whose "same" points into another unit:', u.filter((r) => r.same && !r.same.startsWith(pre)).map((r) => r.key + '→' + r.same).join(' '));
// exchanges: composed rows with F and M parts
const hz = (k) => { const r = byKey.get(k); const t = take.get(rec(r)); return t ? t : null; };
let ex = 0, higher = 0, close = 0; const out = [];
for (const r of u.filter((r) => r.parts && !r.slow && !/\.slow$/.test(r.key))) {
  const ps = r.parts.map((k) => ({ k, row: byKey.get(k), t: hz(k) }));
  for (let i = 1; i < ps.length; i++) {
    const a = ps[i - 1], b = ps[i]; if (!a.row || !b.row || a.row.voice === b.row.voice) continue; if (a.row.voice === 'N' || b.row.voice === 'N') continue;
    if (!a.t || !b.t) { out.push(`  (no take) ${a.k} / ${b.k}`); continue; }
    ex++; const m = a.row.voice === 'M' ? a : b, f = a.row.voice === 'M' ? b : a; const st = 12 * Math.log2(m.t.hz / f.t.hz);
    const tag = st > 0 ? 'MAN HIGHER' : st > -1 ? 'less than a semitone lower' : '';
    if (st > 0) higher++; else if (st > -1) close++;
    out.push(`  ${r.key}: ${a.row.voice} «${a.row.text}» ${a.t.hz} Hz (${a.t.cut}, ${a.t.semitones} st, take ${a.t.take}) → ${b.row.voice} «${b.row.text}» ${b.t.hz} Hz (${b.t.cut}, ${b.t.semitones} st)  man−woman ${st.toFixed(1)} st ${tag}`);
  }
}
console.log(`unit ${U}: exchanges of a man's line and a woman's: ${ex}; man higher: ${higher}; less than a semitone lower: ${close}`); out.forEach((l) => console.log(l));
// consecutive lines regardless of voice where the second is far below the first (an answer cut run in)
console.log('answers far under the line before (more than 5 semitones):');
for (const r of u.filter((r) => r.parts && !/\.slow$/.test(r.key))) { const ps = r.parts.map((k) => ({ k, row: byKey.get(k), t: hz(k) })); for (let i = 1; i < ps.length; i++) { const a = ps[i - 1], b = ps[i]; if (!a.t || !b.t) continue; const st = 12 * Math.log2(b.t.hz / a.t.hz); if (Math.abs(st) > 5) console.log(`  ${b.k}: «${a.row.text}» ${a.t.hz} → «${b.row.text}» ${b.t.hz} Hz (${st.toFixed(1)} st; cut ${b.t.cut})`); } }
