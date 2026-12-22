// The lines the first trial left out, for a deeper seed search (each line as the plan has it).
const fs = require('fs');
const out = process.argv[2];
const rows = [];
const add = (t, v, w) => rows.push({ key: 'deep' + String(rows.length + 1).padStart(2, '0') + '.' + v.toLowerCase(), voice: v, text: t, es: '', lang: 'gn', where: w, file: 'gn-sound-try.js', order: rows.length + 1 });
['viru', 'vosa', 'gueteri', "vy'a guasu", "ha'eño", 'guampa', 'achegety', 'vaka', 'kílo'].forEach(t => add(t, 'F', 'word'));
['aháta', 'guata', 'kurusu', 'Tania ndive', 'Nde reju.', 'eguerúna', 'g̃uarã'].forEach(t => add(t, 'F', 'pair'));
['Ag̃aite ajúta.', "Ha'use mbeju.", "Epu'ãke!", 'Eguerúna y.', 'Jahápy, Ana!'].forEach(t => add(t, 'F', 'example'));
['Eguerúna y.', 'Jahápy, Ana!', 'Aguyje.'].forEach(t => add(t, 'M', 'dialogue'));
['pe vosa', 'ko vosa', 'che viru', 'ko guampa', 'Eguerúna y, Ana.'].forEach(t => add(t, 'F', 'frame'));
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(out + '/manifest.json', JSON.stringify({ level: 'A1', made: '2026-12-13', about: 'deep seed search', voices: {}, files: ['gn-sound-try.js'], count: rows.length, clips: rows }, null, 1));
console.log(rows.length, 'rows');
