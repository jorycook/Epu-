const fs = require('fs');
const rows = [];
const add = (t, v, w) => rows.push({ key: 'softr' + String(rows.length + 1).padStart(2, '0') + '.' + v.toLowerCase(), voice: v, text: t, es: '', lang: 'gn', where: w, file: 'gn-sound-try.js', order: rows.length + 1 });
['roju', 'roho', 'ru', "ro'y", 'reju', 'ryguasu', 'réra', 'róga', 'rehe', 'rupi', 'ryguasu rupi\'a', 'rohayhu'].forEach(t => add(t, 'F', 'r'));
['Reju.', 'Roho.', 'Ru.'].forEach(t => add(t, 'M', 'r man'));
fs.writeFileSync('manifest-r.json', JSON.stringify({ level: 'A1', made: '2026-12-13', about: 'r trial', voices: {}, files: ['gn-sound-try.js'], count: rows.length, clips: rows }, null, 1));
console.log(rows.length, 'rows');
