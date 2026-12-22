// Sums the usage fields of an agent transcript (one JSON object a line). Reads only.
const fs = require('fs'), rl = require('readline');
const f = process.argv[2];
const sum = { input_tokens: 0, cache_creation_input_tokens: 0, cache_read_input_tokens: 0, output_tokens: 0 };
let turns = 0, first = null, last = null; const seen = new Set();
rl.createInterface({ input: fs.createReadStream(f) }).on('line', l => {
  let o; try { o = JSON.parse(l) } catch (e) { return }
  if (o.timestamp) { if (!first) first = o.timestamp; last = o.timestamp }
  const m = o.message; if (!m || !m.usage || o.type !== 'assistant') return;
  const id = m.id || o.uuid; if (seen.has(id)) return; seen.add(id);
  turns++; for (const k in sum) sum[k] += (m.usage[k] || 0);
}).on('close', () => console.log(JSON.stringify({ turns, first, last, ...sum })));
