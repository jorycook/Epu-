// the unmarked text holes of every board: by the tool of the last commit (a regular expression) and by the tool as it is (a walk)
import fs from 'node:fs'; import path from 'node:path';
const [,, P, toolPath] = process.argv;
const tool = fs.readFileSync(toolPath, 'utf8');
const voidSrc = /const VOID = [^\n]*\n/.exec(tool)[0];
const fnSrc = /const outsideGn = \(html\) => \{[\s\S]*?\n\};\n/.exec(tool)[0];
const outsideGn = new Function(voidSrc + fnSrc + 'return outsideGn;')();
let all = 0, oldN = 0, newN = 0; const diff = []; const loose = [];
for (const f of fs.readdirSync(P).filter((x) => x.endsWith('.dc.html')).sort()) {
  const src = fs.readFileSync(path.join(P, f), 'utf8');
  const markup = (/<x-dc>([\s\S]*)<\/x-dc>/.exec(src) || [])[1] || '';
  const loopVars = new Set([...markup.matchAll(/<sc-for\b[^>]*\bas="([A-Za-z_$][\w$]*)"/g)].map((x) => x[1]));
  const holesOf = (html) => [...new Set([...html.replace(/<[^>]*>/g, '\n').matchAll(/\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}/g)].map((x) => x[1]))].filter((h) => !loopVars.has(h.split('.')[0]) && !['true', 'false', 'null', '$index'].includes(h));
  const text = holesOf(markup);
  const o = new Set(holesOf(markup.replace(/<([a-z][\w-]*)\b[^>]*\slang="gn"[^>]*>[\s\S]*?<\/\1>/g, '\n')));
  const w = outsideGn(markup); const n = new Set(holesOf(w.text));
  all += text.length; oldN += o.size; newN += n.size;
  if (w.loose.length) loose.push(f + ' ' + w.loose.join(' '));
  for (const h of text) if (o.has(h) !== n.has(h)) diff.push(`${f} ${h}: before ${o.has(h) ? 'unmarked' : 'marked'}, now ${n.has(h) ? 'unmarked' : 'marked'}`);
}
console.log(`text holes ${all}; unmarked before ${oldN}, now ${newN}`); console.log(diff.join('\n')); console.log('loose:', loose.length ? loose.join(' | ') : 'none');
