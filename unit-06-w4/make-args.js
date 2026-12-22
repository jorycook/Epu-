// usage: node make-args.js <w4 dir> <unit number>   (after dump.js; moves key.json out of the readers' folder)
const fs = require('fs'); const path = require('path');
const W = process.argv[2]; const unit = +process.argv[3];
if (fs.existsSync(path.join(W, 'blind', 'key.json'))) fs.renameSync(path.join(W, 'blind', 'key.json'), path.join(W, 'key.json'));
const key = JSON.parse(fs.readFileSync(path.join(W, 'key.json'), 'utf8'));
const ids = JSON.parse(fs.readFileSync(path.join(W, 'blind', 'ids.json'), 'utf8'));
fs.writeFileSync(path.join(W, 'args.json'), JSON.stringify({ dir: path.join(W, 'blind'), unit, key, questions: ids.questions, pages: ids.pages }));
console.log('args.json written: ' + ids.questions.length + ' questions, ' + ids.pages.length + ' pages; the readers\' folder holds ' + fs.readdirSync(path.join(W, 'blind')).join(', '));
