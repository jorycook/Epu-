const fs = require('fs');
const out = process.argv[2];
const rows = [];
const add = (t, v, w) => rows.push({ key: 'mini' + String(rows.length + 1).padStart(2, '0') + '.' + v.toLowerCase(), voice: v, text: t, es: '', lang: 'gn', where: w, file: 'gn-sound-try.js', order: rows.length + 1 });
['narã', 'jety', 'andai', 'ajaka', 'ache gety', 'guasu', 'guarani', 'jagua', 'Paraguái', 'ogueru', 'kavaju', 'ovecha', 'votõ'].forEach(t => add(t, 'F', 'word'));
['Aipota mokõi narã.', 'Mboýpa ovale pe ajaka?', 'Aipota peteĩ jety.', 'Mboýpa ovale ko narã?', 'Guarani achegety.', 'Ko achegety oguereko mbohapypa mbohapy tai.'].forEach(t => add(t, 'F', 'sentence'));
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/manifest.json', JSON.stringify({ level: 'A1', made: '2026-12-13', about: 'mini trial', voices: {}, files: ['gn-sound-try.js'], count: rows.length, clips: rows }, null, 1));
console.log(rows.length, 'rows');
