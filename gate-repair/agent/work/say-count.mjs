// the «Decir» round of every written study day, by the engine's rule: how many phrases, and which forms have none
import fs from 'node:fs';
import path from 'node:path';
const ROOT = process.argv[2] || '/home/user/epu-gG';
const plain = (s) => String(s == null ? '' : s).replace(/\[([^|\]]*)\|[^\]]*\]/g, '$1').replace(/[{}_^]/g, '');
const sayable = (x) => { const gn = x && typeof x.gn === 'string' ? plain(x.gn).trim() : ''; const es = x && typeof x.es === 'string' ? plain(x.es).trim() : ''; if (!gn || !es || /\n/.test(gn) || /\n/.test(es)) return false; if (/^[^\s:]+(?:\s[^\s:]+)?:\s/.test(gn)) return false; return !/\?\s*\S/.test(gn); };
for (let u = 1; u <= 8; u++) {
  const f = path.join(ROOT, 'content/a1', `u0${u}.json`);
  if (!fs.existsSync(f)) continue;
  const unit = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (let d = 1; d <= 5; d++) {
    const day = unit.days && unit.days[String(d)];
    if (!day || !day.grammar) continue;
    const by = (day.grammar.points || []).map((p) => (p.examples || []).filter(sayable).length);
    const total = Math.min(3, by.reduce((a, b) => a + b, 0));
    const flag = (total < 3 ? ' ROUND<3' : '') + (by.some((n) => n === 0) ? ' FORM-WITH-NONE' : '');
    console.log(`a1u0${u}d${d}: sayable per form ${JSON.stringify(by)}, round ${total}${flag}`);
  }
}
