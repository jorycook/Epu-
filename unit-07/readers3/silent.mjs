// The forms that pass the tool in silence, end to end. Each board holds only holes that a browser prints OUTSIDE
// lang="gn"; every hole gives the day's title (which quotes Guarani) as plain text.
//   node silent.mjs write <tree>                       writes Zs01.dc.html … into <tree>/project
//   node silent.mjs check <tree> <tool log> <preact.min.js> <yk-runtime.js> <out.json>
//                                                      reads the tool's lines for them, and draws each board with the
//                                                      app's own runtime in Chromium: where the title's Guarani lands
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { launch } from './lib.mjs';

const IF = 'value="{{ x }}" hint-placeholder-val="{{ true }}"';
export const SILENT = [
  ['div-in-p', '<p lang="gn">Ñe\'ẽ<div>{{ a }}</div></p>'],
  ['ul-in-p', '<p lang="gn">Ñe\'ẽ<ul><li>{{ a }}</li></ul>{{ b }}</p>'],
  ['figure-in-p', '<p lang="gn">Ñe\'ẽ<figure><figcaption>{{ a }}</figcaption></figure></p>'],
  ['div-in-span-in-p', '<p><span lang="gn">Ñe\'ẽ<div>{{ a }}</div></span></p>'],
  ['p-in-p', '<p lang="gn">Ñe\'ẽ<p>{{ a }}</p></p>'],
  ['h2-in-h1', '<h1 lang="gn">Ñe\'ẽ<h2>{{ a }}</h2></h1>'],
  ['a-in-a', '<a href="#" lang="gn">Ñe\'ẽ<a href="#">{{ a }}</a></a>'],
  ['button-in-button', '<button lang="gn">Ñe\'ẽ<button>{{ a }}</button></button>'],
  ['text-in-table', '<table lang="gn">{{ a }}<tr><td>x</td></tr></table>'],
  ['div-in-table', '<table lang="gn"><tr><td>x</td></tr><div>{{ a }}</div></table>'],
  ['html-tag-inside-svg', '<svg lang="gn" viewBox="0 0 1 1"><text>x</text><span>{{ a }}</span></svg>'],
  ['div-inside-math', '<math lang="gn"><mi>x</mi><div>{{ a }}</div></math>'],
  ['self-closed-span-es-in-gn', '<div lang="gn">Ñe\'ẽ<span lang="es" />{{ a }}</div>'],
  ['self-closed-rule-in-es-in-gn', '<div lang="gn">Ñe\'ẽ<div lang="es">nota<div class="rule" /></div>{{ a }}</div>'],
  ['shape-outside-svg-self-closed', '<div lang="gn">Ñe\'ẽ<circle lang="es" r="1" />{{ a }}</div>'],
  ['foreignObject-self-closed-div', '<svg lang="gn" viewBox="0 0 1 1"><foreignObject><div lang="es" />{{ a }}</foreignObject></svg>'],
  ['gt-in-value-before-lang-es', '<div lang="gn">Ñe\'ẽ<span title="A1 > A2" lang="es">{{ a }}</span></div>'],
  ['lt-tag-in-value-before-lang-es', '<div lang="gn">Ñe\'ẽ<span title="<b>" lang="es">{{ a }}</span></div>'],
  ['upper-case-es-in-gn', '<div lang="gn">Ñe\'ẽ<SPAN LANG="es">{{ a }}</SPAN></div>'],
  ['capital-Lang-es-in-gn', '<div lang="gn">Ñe\'ẽ<span Lang="es">{{ a }}</span></div>'],
  ['no-space-before-lang-es', '<div lang="gn">Ñe\'ẽ<span class="x"lang="es">{{ a }}</span></div>'],
  ['lang-with-no-value-in-gn', '<div lang="gn">Ñe\'ẽ<span lang>{{ a }}</span></div>'],
  ['lang-with-a-space', '<div lang="gn ">{{ a }}</div>'],
  ['value-holds-lang-gn', '<div title="say lang=gn here">{{ a }}</div>'],
  ['lt-in-text-then-gt-in-text', '<p>2 < 3</p><p>{{ a }}</p><p>3 > 2</p>'],
  ['lt-in-text-before-hole', '<p>si 2 < 3: {{ a }}</p>'],
  ['ascii-arrows', '<span><-</span> {{ a }} <span>-></span>'],
  ['lt-in-style-then-gt-in-text', '<helmet><style>@media (width <= 390px) { .a { color: red } }</style></helmet><p>{{ a }}</p><p>A1 > A2</p>'],
  ['lt-in-text-then-gt-in-value', '<p>2 < 3</p>{{ a }}<span title="x > y">z</span>'],
  ['lt-outside-then-gn-element', 'a < b {{ a }}<span lang="gn">c</span>'],
  ['comment-closed-at-once', '<!--><div lang="es">{{ a }}</div><!-- x -->'],
  ['lang-on-sc-if', `<sc-if ${IF} lang="gn">{{ a }}</sc-if>`],
  ['lang-on-sc-for', '<sc-for list="{{ xs }}" as="it" hint-placeholder-count="2" lang="gn">{{ a }}</sc-for>'],
  ['hole-not-a-dotted-path', '<div>{{ a[0] }}</div>'],
].map(([id, markup], i) => ({ id, markup, file: 'Zs' + String(i + 1).padStart(2, '0') + '.dc.html' }));

const [,, mode, TREE, logPath, preactPath, runtimePath, outPath] = process.argv;
if (mode === 'write') {
  for (const p of SILENT) {
    const shape = p.id === 'hole-not-a-dotted-path' ? 'a: [x]' : '';
    const logic = `class Component { constructor(p) { this.p = p || {}; } renderVals() { const s = (this.p.app && this.p.app.session) || {}; const x = window.gnCourse.plain(s.title || ''); return Object.assign({ a: x, b: x, x: x, xs: x }, { ${shape} }); } }`;
    fs.writeFileSync(path.join(TREE, 'project', p.file), `<x-dc>\n${p.markup}\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{}'>\n${logic}\n</script>\n`);
  }
  console.log(SILENT.length + ' boards written: ' + SILENT[0].file + ' … ' + SILENT[SILENT.length - 1].file);
}
if (mode === 'check') {
  // the day and its Guarani words, by the tool's own lines (makeWindow, SAMPLE_JS, UNWRITTEN_JS)
  const P = path.join(TREE, 'project');
  const tool = fs.readFileSync(path.join(TREE, 'tools/smoke-boards.mjs'), 'utf8');
  const defs = tool.slice(tool.indexOf('function makeWindow()'), tool.indexOf('let bad = 0;'));
  const { makeWindow, SAMPLE_JS, UNWRITTEN_JS } = new Function('fs', 'path', 'vm', 'P', defs + '\nreturn { makeWindow, SAMPLE_JS, UNWRITTEN_JS };')(fs, path, vm, P);
  const ctx = makeWindow();
  vm.runInContext(`var __st = ${SAMPLE_JS}; var __h = window.gnCourse.handlers(() => __st, (fn) => { __st = Object.assign({}, __st, fn(__st)); });`, ctx);
  const day = vm.runInContext(UNWRITTEN_JS, ctx);
  const title = day.title; const gn = [...day.gn];
  const log = fs.readFileSync(logPath, 'utf8').split('\n');
  const browser = await launch(); const page = await browser.newPage();
  await page.setContent('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body></body></html>');
  await page.addScriptTag({ content: fs.readFileSync(preactPath, 'utf8') });
  await page.addScriptTag({ content: fs.readFileSync(runtimePath, 'utf8') });
  const out = []; let silent = 0;
  for (const p of SILENT) {
    // the template as the app's build takes it from the file (epua-app/build.mjs, parts()): x-dc without its helmet, trimmed
    const src = fs.readFileSync(path.join(P, p.file), 'utf8');
    const template = src.match(/<x-dc>([\s\S]*?)<\/x-dc>/)[1].replace(/<helmet>[\s\S]*?<\/helmet>/, '').trim();
    const vals = { a: p.id === 'hole-not-a-dotted-path' ? [title] : title, b: title, x: true, xs: [{ t: 1 }, { t: 2 }] };
    const r = await page.evaluate(({ name, template, vals, gn }) => {
      const box = document.createElement('div'); document.body.appendChild(box); const errors = [];
      const was = console.error; console.error = (...a) => errors.push(a.map(String).join(' ').slice(0, 120));
      try {
        window.YK.define(name, template, function (DCLogic) { function C(q) { DCLogic.call(this, q); } C.prototype = Object.create(DCLogic.prototype); C.prototype.constructor = C; C.prototype.renderVals = function () { return vals; }; return C; });
        window.YK.mount(name, {}, box);
      } catch (e) { errors.push('THROWS ' + e.message); }
      console.error = was;
      const found = []; const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) if (gn.some((g) => n.nodeValue.includes(g))) {
        const c = n.parentElement.closest('[lang]'); const near = c && c !== box && box.contains(c) ? c : null;
        const chain = []; for (let a = n.parentElement; a && a !== box; a = a.parentElement) chain.push(a.localName + (a.hasAttribute('lang') ? `[lang="${a.getAttribute('lang')}"]` : ''));
        found.push({ lang: near ? near.getAttribute('lang') : null, pseudo: n.parentElement.matches(':lang(gn)'), chain: chain.join(' < ') });
      }
      const html = box.firstElementChild ? box.firstElementChild.innerHTML : '';
      window.preact.render(null, box); box.remove();
      return { found, errors, html };
    }, { name: p.file.replace('.dc.html', ''), template, vals, gn });
    const mine = log.filter((l) => l.startsWith(p.file));
    const ok = mine.filter((l) => l.includes(']: ok (')).length; const notOk = mine.filter((l) => !l.includes(']: ok ('));
    const printedOutside = r.found.length > 0 && r.found.some((f) => f.lang !== 'gn');
    const isSilent = ok === 4 && !notOk.length && printedOutside;
    if (isSilent) silent++;
    out.push({ id: p.id, file: p.file, markup: p.markup, toolOkLines: ok, toolOtherLines: notOk, drawn: r.found, appHtml: r.html, appErrors: r.errors, silent: isSilent });
    console.log(`${p.file} ${p.id}: tool ${ok} ok${notOk.length ? ' + ' + notOk.length + ' other' : ''}; the app draws the title's Guarani ${r.found.length} time(s): ${r.found.map((f) => `lang ${JSON.stringify(f.lang)}, :lang(gn) ${f.pseudo} (${f.chain})`).join(' ; ')} -> ${isSilent ? 'SILENT MISS' : 'not silent'}`);
  }
  await browser.close();
  fs.writeFileSync(outPath, JSON.stringify({ day: day.id, title, gn, rows: out }, null, 1));
  console.log(`day ${day.id}; ${silent} of ${SILENT.length} boards pass the tool with four lines ok while the app prints the day's Guarani outside lang="gn"`);
}
