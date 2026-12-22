// usage: node totals.js <repo root>  — the totals the notes' summary states, from the list and the built sound files. Reads only.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = process.argv[2];
const man = JSON.parse(fs.readFileSync(path.join(root, 'sound/A1/manifest.json'), 'utf8'));
const rows = man.clips, byKey = new Map(rows.map((r) => [r.key, r]));
const voz = JSON.parse(fs.readFileSync(path.join(root, 'sound/A1/voz/manifest.json'), 'utf8'));
const silent = voz.silent || {};
const w = {}; w.window = w; const box = vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(root, 'project/gn-sound-index.js'), 'utf8'), box);
for (const f of w.__gnSoundFiles) vm.runInContext(fs.readFileSync(path.join(root, 'project', f), 'utf8'), box);
const have = new Set(Object.keys(w.__gnClips));
const LINE = /\.l\d+(?:\.slow)?$/;
const ask = rows.filter((r) => !r.unused && !LINE.test(r.key));
const n = (re, extra) => { const a = ask.filter((r) => re.test(r.key) && (!extra || extra(r))); return `${a.filter((r) => have.has(r.key)).length} of ${a.length}`; };
console.log('count', JSON.stringify(man.count));
console.log(`keys ${rows.length}; asked ${ask.length}; with a clip ${ask.filter((r) => have.has(r.key)).length}; silent asked ${ask.filter((r) => !have.has(r.key)).length}; not asked ${rows.length - ask.length} = lines ${rows.filter((r) => LINE.test(r.key)).length} + unused pair words ${rows.filter((r) => r.unused).length}`);
console.log('examples of Teach (pN.xM):', n(/^a1u\d\dd\d\.p\d+\.x\d+$/), '| of them dialogues:', n(/^a1u\d\dd\d\.p\d+\.x\d+$/, (r) => !!r.parts));
console.log('listening lessons (normal):', n(/^a1u\d\dd\d\.r\d+$/), '| slower versions:', n(/^a1u\d\dd\d\.r\d+\.slow$/));
console.log('scene words:', n(/\.w\./), '| pair words that play:', n(/\.s\d+[ab]$/), '| week test questions:', n(/^a1u\d\dt\.\d+$/), '| placement:', n(/^pl\./), '| exam:', n(/^a1x\./), '| Hablar:', n(/^s\d+$/));
// rows without a clip, by reason
const by = {}; for (const k of Object.keys(silent)) { const why = String(silent[k]); const g = /^left out by --verify: the slow/.test(why) ? 'verify: slow take' : /^left out by --verify/.test(why) ? 'verify: short clip by ear' : /^put together/.test(why) ? 'cannot be put together' : 'by the rule (silent.json)'; (by[g] = by[g] || []).push(k); }
for (const g of Object.keys(by)) console.log(`  silent rows: ${g}: ${by[g].length} (asked by a screen: ${by[g].filter((k) => { const r = byKey.get(k); return r && !r.unused && !LINE.test(k); }).length})`);
console.log('  silent rows in all:', Object.keys(silent).length, '| asked by a screen:', Object.keys(silent).filter((k) => { const r = byKey.get(k); return r && !r.unused && !LINE.test(k); }).length);
const asked = Object.keys(silent).filter((k) => { const r = byKey.get(k); return r && !r.unused && !LINE.test(k); });
const kinds = {}; for (const k of asked) { const g = /\.slow$/.test(k) ? 'slower version' : /\.r\d+$/.test(k) ? 'listening lesson' : /^pl\./.test(k) ? 'placement item' : /\.p\d+\.x\d+$/.test(k) ? (byKey.get(k).parts ? 'dialogue of Teach' : 'example of Teach') : /\.w\./.test(k) ? 'scene word' : /\.s\d+[ab]$/.test(k) ? 'pair word' : 'other'; (kinds[g] = kinds[g] || []).push(k); }
for (const g of Object.keys(kinds)) console.log(`  asked and silent: ${g}: ${kinds[g].length}${kinds[g].length <= 8 ? ' ' + kinds[g].join(' ') : ''}`);
const dir = path.join(root, 'sound/A1/voz'); const fl = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.flac'));
const vo = JSON.parse(fs.readFileSync(path.join(dir, 'takes.json'), 'utf8')).clips; const vc = {}; for (const c of vo) vc[c.voice] = (vc[c.voice] || 0) + 1;
console.log('folder:', fl(dir).length, 'clips', JSON.stringify(vc), '| left-out:', fl(path.join(dir, 'left-out')).length);
const sz = (d) => fl(d).reduce((a, f) => a + fs.statSync(path.join(d, f)).size, 0);
console.log(`sizes: voz ${(sz(dir) / 1e6).toFixed(2)} MB (${(sz(dir) / 1048576).toFixed(2)} MiB), left-out ${(sz(path.join(dir, 'left-out')) / 1e6).toFixed(2)} MB (${(sz(path.join(dir, 'left-out')) / 1048576).toFixed(2)} MiB), together ${((sz(dir) + sz(path.join(dir, 'left-out'))) / 1e6).toFixed(2)} MB (${((sz(dir) + sz(path.join(dir, 'left-out'))) / 1048576).toFixed(2)} MiB)`);
