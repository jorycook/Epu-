// What a reader needs to place each question of a unit on the page it drills, without the page the lesson itself names.
// usage: node dump.js <content/a1/uNN.json> <out dir>
// writes pages.md (every page of the unit, as the lesson teaches it), questions.md (every question that names a page:
// id, label, question, options, the right one, what the lesson says of each option; NOT the page it names),
// questions-rev.md (the same questions, last first) and key.json (question id → the page the lesson names: kept from
// the readers).
const fs = require('fs');
const path = require('path');
const u = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const out = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const pages = [];
const qs = [];
const key = {};
const plain = (s) => String(s == null ? '' : s);
for (const [n, d] of Object.entries(u.days)) {
  const g = d.grammar || {};
  for (const p of g.points || []) pages.push({ day: +n, title: d.title, ...p });
  const sid = (g.drill && g.drill[0] ? g.drill[0].id : '').replace(/\.[^.]+$/, '');
  const full = (pt) => (/^p\d+$/.test(pt) ? sid + '.' + pt : pt);
  const take = (it, where) => { if (!it || !it.point) return; key[it.id] = full(it.point); qs.push({ ...it, where }); };
  if (g.compare && g.compare.check) (Array.isArray(g.compare.check) ? g.compare.check : [g.compare.check]).forEach((it) => take(it, `día ${n}, comparar`));
  (g.drill || []).forEach((it) => take(it, `día ${n}, práctica`));
  (g.exam || []).forEach((it) => take(it, `día ${n}, examen del día`));
}
for (const it of u.test || []) if (it.point) { key[it.id] = it.point; qs.push({ ...it, where: 'prueba de la semana' }); }

let md = `# Unidad ${u.n}: sus páginas de regla\n\nCada página tiene un identificador (id), la forma que enseña, y lo que la lección dice de ella.\n`;
for (const p of pages) {
  md += `\n## ${p.id}\n\n- Día ${p.day}${p.title ? ' («' + plain(p.title.es || p.title.gn || p.title) + '»)' : ''}\n- Forma: **${p.form}**\n- Glosa: ${plain(p.gloss)}\n\nLo que dice la página:\n`;
  for (const c of p.connect || []) md += `- ${plain(c.pos)}: \`${plain(c.rule)}\`\n`;
  md += `\nEjemplos:\n`;
  for (const e of p.examples || []) md += `- ${plain(e.gn).replace(/\n/g, ' / ')} — ${plain(e.es).replace(/\n/g, ' / ')}\n`;
  if (p.watch) md += `\nOjo: ${plain(p.watch.note)}${p.watch.bad ? ` Mal: «${p.watch.bad}». Bien: «${p.watch.good}».` : ''}\n`;
}
fs.writeFileSync(path.join(out, 'pages.md'), md);

const one = (it) => {
  let s = `\n## ${it.id}\n\n- Dónde: ${it.where}\n- Consigna: ${plain(it.label)}\n- Tipo: ${it.kind}\n\nPregunta:\n\n${plain(it.q || it.ask || '').split('\n').map((l) => '> ' + l).join('\n')}\n`;
  const known = new Set(['id', 'kind', 'area', 'label', 'point', 'q', 'options', 'answer', 'why', 'explain', 'where']);
  if (Array.isArray(it.options)) {
    s += `\nOpciones:\n`;
    it.options.forEach((o, i) => { s += `${i + 1}. ${plain(typeof o === 'string' ? o : JSON.stringify(o))}${it.answer === i + 1 ? '  ← la correcta' : ''}\n`; });
  } else if (it.answer !== undefined) s += `\nRespuesta: ${JSON.stringify(it.answer)}\n`;
  for (const k of Object.keys(it)) if (!known.has(k)) s += `\n${k}: ${JSON.stringify(it[k])}\n`;
  if (Array.isArray(it.why)) { s += `\nLo que la lección dice de cada opción:\n`; it.why.forEach((w, i) => { s += `${i + 1}. ${plain(w)}\n`; }); }
  if (it.explain) s += `\nLa explicación de la lección: ${plain(it.explain)}\n`;
  return s;
};
const head = `# Unidad ${u.n}: las ${qs.length} preguntas que nombran una página\n\nDe cada una: dónde está, la consigna, la pregunta, las opciones (la correcta marcada) y lo que la lección dice al corregir. Marcas del texto: ^así^ y _así_ resaltan, (   ) es el hueco, {así} marca la parte de la que se habla.\n`;
fs.writeFileSync(path.join(out, 'questions.md'), head + qs.map(one).join(''));
fs.writeFileSync(path.join(out, 'questions-rev.md'), head + qs.slice().reverse().map(one).join(''));
fs.writeFileSync(path.join(out, 'key.json'), JSON.stringify(key, null, 1));
fs.writeFileSync(path.join(out, 'ids.json'), JSON.stringify({ questions: qs.map((q) => q.id), pages: pages.map((p) => p.id) }, null, 1));
const outside = Object.entries(key).filter(([, p]) => !pages.some((x) => x.id === p));
console.log(`${pages.length} pages, ${qs.length} questions that name a page; ${outside.length} name a page that is not this unit's: ${JSON.stringify(outside)}`);
const by = {};
for (const [q, p] of Object.entries(key)) (by[p] = by[p] || []).push(q.replace(/^a1u\d+/, ''));
for (const p of pages) console.log(`  ${p.id} «${p.form}»: ${(by[p.id] || []).length} questions: ${(by[p.id] || []).join(' ')}`);
