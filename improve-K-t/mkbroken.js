// a copy of the built app with one thing broken: node mkbroken.js <name> <file under assets> <old> <new> [<old> <new>…]
'use strict';
const fs = require('fs');
const path = require('path');
const [name, file, ...pairs] = process.argv.slice(2);
const src = path.join(__dirname, 'app');
const dst = path.join(__dirname, 'broken', name);
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
const f = path.join(dst, 'assets', file);
let text = fs.readFileSync(f, 'utf8');
for (let i = 0; i < pairs.length; i += 2) {
  const n = text.split(pairs[i]).length - 1;
  if (n !== 1) { console.error('expected one place for «' + pairs[i].slice(0, 80) + '», found ' + n); process.exit(2); }
  text = text.replace(pairs[i], () => pairs[i + 1]);
}
fs.writeFileSync(f, text);
console.log('broken copy at', dst);
