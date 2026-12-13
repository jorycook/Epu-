// Sums the usage of every transcript under a session directory, by weekly window (reset Sundays 02:00 UTC). Reads only.
const fs = require('fs'), path = require('path');
const root = process.argv[2];
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.jsonl$/.test(e.name) && e.name !== 'journal.jsonl') files.push(p) } })(root);
if (fs.existsSync(root + '.jsonl')) files.push(root + '.jsonl');
const W0 = Date.parse('2026-11-01T02:00:00Z'), WEEK = 7 * 864e5;
const out = {};
for (const f of files) {
  const seen = new Map(); const kind = f.endsWith(root + '.jsonl') || f === root + '.jsonl' ? 'main' : 'agents';
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    if (!l) continue; let o; try { o = JSON.parse(l) } catch (e) { continue }
    const m = o.message; if (o.type !== 'assistant' || !m || !m.usage || !o.timestamp) continue;
    seen.set(m.id || o.uuid, { t: Date.parse(o.timestamp), u: m.usage });   // the last line of a message carries its final usage
  }
  for (const { t, u } of seen.values()) {
    const w = new Date(W0 + Math.floor((t - W0) / WEEK) * WEEK).toISOString().slice(0, 10);
    const k = w + ' ' + kind; const s = out[k] || (out[k] = { msgs: 0, out: 0, cw: 0, cr: 0, inp: 0 });
    s.msgs++; s.out += u.output_tokens || 0; s.cw += u.cache_creation_input_tokens || 0; s.cr += u.cache_read_input_tokens || 0; s.inp += u.input_tokens || 0;
  }
}
for (const k of Object.keys(out).sort()) console.log(k, JSON.stringify(out[k]));
