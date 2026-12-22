// usage: node figures.js <repo root>   — the sound figures the notes state, reckoned from the files. Reads only.
const fs = require('fs'), path = require('path'), vm = require('vm'), zlib = require('zlib');
const root = process.argv[2];
const P = path.join(root, 'project');
const win = {}; win.window = win; const box = vm.createContext(win);
vm.runInContext(fs.readFileSync(path.join(P, 'gn-sound-index.js'), 'utf8'), box);
const files = win.__gnSoundFiles;
let all = { bytes: 0, gz: 0, clips: 0, shared: 0, ms: 0 };
const seenObj = new Map();
console.log('| File | Size | Clips | Keys that point at a clip of the file | Audio |');
for (const f of files) {
  const text = fs.readFileSync(path.join(P, f), 'utf8');
  const w = {}; w.window = w; const b = vm.createContext(w);
  vm.runInContext(text, b);
  const c = w.__gnClips; let clips = 0, shared = 0, ms = 0; const seen = new Set();
  for (const k of Object.keys(c)) { if (seen.has(c[k])) shared++; else { seen.add(c[k]); clips++; ms += c[k].ms || 0; } }
  const bytes = Buffer.byteLength(text), gz = zlib.gzipSync(text, { level: 9 }).length, gz6 = zlib.gzipSync(text).length;
  const head = (text.match(/^\/\* Epu'ã sound, [^:]+: ([^,]+(?:\([^)]*\))?)/) || [])[1];
  console.log(`| \`${f}\` | ${bytes.toLocaleString('en')} (${gz6.toLocaleString('en')} gz6, ${gz.toLocaleString('en')} gz9) | ${clips} | ${shared} | ${(ms / 1000).toFixed(1)} s |  header: ${head}`);
  all.bytes += bytes; all.gz += gz6; all.clips += clips; all.shared += shared; all.ms += ms;
}
console.log(`| all ${files.length} | ${all.bytes.toLocaleString('en')} bytes (${all.gz.toLocaleString('en')} gz6) = ${(all.bytes / 1e6).toFixed(2)} MB (${(all.bytes / 1048576).toFixed(2)} MiB) | ${all.clips} | ${all.shared} | ${(all.ms / 1000).toFixed(1)} s, ${(all.ms / 60000).toFixed(1)} minutes |`);
const voz = path.join(root, 'sound/A1/voz');
const size = (d) => fs.readdirSync(d).filter((f) => f.endsWith('.flac')).reduce((a, f) => [a[0] + 1, a[1] + fs.statSync(path.join(d, f)).size], [0, 0]);
const a = size(voz), l = size(path.join(voz, 'left-out'));
console.log(`voz: ${a[0]} clips, ${(a[1] / 1e6).toFixed(2)} MB (${(a[1] / 1048576).toFixed(2)} MiB); left-out: ${l[0]} clips, ${(l[1] / 1e6).toFixed(2)} MB (${(l[1] / 1048576).toFixed(2)} MiB)`);
