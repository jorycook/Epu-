// Guarani rows of three words or more whose (single) sentence opens with v, g, r or s: the course's list and the plan's trial list, once per voice and text.
const fs = require('fs');
const soft = new Set('vgrs');
const seen = new Set(), rows = [];
const take = (list, tag) => { for (const c of list) {
  if (c.lang === 'es' || !/^[FM]$/.test(c.voice)) continue;
  const t = c.text.trim(); if (t.split(/\s+/).length < 3 || /[\/]/.test(t)) continue;
  if (/[.?!…;:].+\S/.test(t.replace(/[.?!…;:]\s*$/, ''))) continue;            // one sentence only
  const first = t.toLowerCase().replace(/^[«"¿¡(]+/, '')[0]; if (!soft.has(first)) continue;
  const id = c.voice + '|' + t.toLowerCase(); if (seen.has(id)) continue; seen.add(id);
  rows.push({ key: 'L' + String(rows.length + 1).padStart(3, '0') + '.' + c.voice.toLowerCase(), voice: c.voice, text: t, es: '', lang: 'gn', where: tag + ' ' + first, file: 'gn-sound-try.js', order: rows.length + 1 });
} };
take(JSON.parse(fs.readFileSync('/home/user/epu-/sound/A1/manifest.json', 'utf8')).clips, 'course');
take(JSON.parse(fs.readFileSync('/tmp/claude-0/s/063964463969/scratchpad/voice/try-plan/manifest.json', 'utf8')).clips, 'plan');
fs.writeFileSync('manifest-long.json', JSON.stringify({ level: 'A1', made: '2026-12-13', about: 'longer lines', voices: {}, files: ['gn-sound-try.js'], count: rows.length, clips: rows }, null, 1));
const by = {}; rows.forEach(r => { const k = r.where.split(' ')[1] + r.voice; by[k] = (by[k] || 0) + 1; });
console.log(rows.length, 'rows', JSON.stringify(by)); console.log(rows.slice(0, 8).map(r => r.voice + ' ' + r.text).join(' | '));
