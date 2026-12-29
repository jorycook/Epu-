// Every form of probes.mjs: what the tool's walk holds, what the browser's parser makes of it (innerHTML of a <template>
// and of a <div>; closest('[lang]')), and what the app's own runtime draws (epua-app/src/yk-runtime.js with Preact, the
// values of the holes put in as marks).
// usage: node attack.mjs <tools/smoke-boards.mjs> <preact.min.js> <yk-runtime.js> <out.json> [id-filter]
import fs from 'node:fs';
import { toolFns, toolView, launch, pageProbe, browserView } from './lib.mjs';
import { PROBES } from './probes.mjs';

const [,, toolPath, preactPath, runtimePath, outPath, only] = process.argv;
const { outsideGn } = toolFns(toolPath);

// the values of one probe's holes: a mark that says which hole printed it
const OVERRIDE = {
  'hole-cut-by-tags': { a: { t: 'V:a.t;' }, b: 'V:b;' },
  'hole-cut-by-stray-end-tag': { a: { t: 'V:a.t;' } },
  'hole-by-entities': { a: { t: 'V:a.t;' }, b: 'V:b;' },
  'hole-not-a-dotted-path': { a: ['V:a[0];'], b: 'V:(b);', c: ['V:c.0;'] },
};
function valsOf(p) {
  const v = { x: true, xs: [{ t: 'L1' }, { t: 'L2' }], lg: 'gn', col: 'red' };
  for (const h of ['a', 'b', 'c', 'd']) v[h] = `V:${h};`;
  return Object.assign(v, OVERRIDE[p.id] || {});
}

function appProbe({ name, markup, vals }) {
  const box = document.createElement('div'); document.body.appendChild(box);
  const errors = []; const was = console.error; console.error = (...a) => { errors.push(a.map((x) => (x && x.message) || String(x)).join(' ').slice(0, 160)); };
  try {
    window.YK.define(name, markup, function (DCLogic) { function C(p) { DCLogic.call(this, p); } C.prototype = Object.create(DCLogic.prototype); C.prototype.constructor = C; C.prototype.renderVals = function () { return vals; }; return C; });
    window.YK.mount(name, {}, box);
  } catch (e) { errors.push('THROWS ' + (e && e.message)); }
  console.error = was;
  const occ = [];
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    for (const m of n.nodeValue.matchAll(/V:([^;]+);/g)) {
      const el = n.parentElement; const c = el.closest('[lang]'); const near = c && c !== box && box.contains(c) ? c : null;
      const chain = []; for (let a = el; a && a !== box; a = a.parentElement) chain.push(a.localName + (a.hasAttribute('lang') ? '[lang=' + JSON.stringify(a.getAttribute('lang')) + ']' : ''));
      let pseudo = null; try { pseudo = el.matches(':lang(gn)'); } catch (e) { pseudo = 'error'; }
      const hidden = !!el.closest('template, script, style, textarea, title, select, noscript');
      occ.push({ hole: m[1], lang: near ? near.getAttribute('lang') : null, on: near ? near.localName : null, chain: chain.join(' < '), pseudo, hidden });
    }
  }
  const html = box.firstElementChild ? box.firstElementChild.innerHTML : box.innerHTML;
  try { window.preact.render(null, box); } catch (e) { /* the page is thrown away */ }
  box.remove();
  return { occ, html, errors };
}

const browser = await launch();
const page = await browser.newPage();
await page.setContent('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body></body></html>');
await page.addScriptTag({ content: fs.readFileSync(preactPath, 'utf8') });
await page.addScriptTag({ content: fs.readFileSync(runtimePath, 'utf8') });
const ready = await page.evaluate(() => !!(window.preact && window.YK));
if (!ready) throw new Error('preact / YK not in the page');

const st = (view, h) => (!view.textHoles.includes(h) ? 'none' : view.outside.includes(h) ? 'out' : 'in');
const rows = []; let n = 0;
for (const p of PROBES) {
  if (only && !p.id.includes(only)) continue;
  n++;
  const tv = toolView(p.markup, outsideGn);
  const r = await page.evaluate(pageProbe, { markup: p.markup, withAny: true });
  const bt = browserView(r.template, tv.loopVars); const bd = browserView(r.div, tv.loopVars);
  const app = await page.evaluate(appProbe, { name: 'P' + n, markup: p.markup, vals: valsOf(p) });
  const appHoles = [...new Set(app.occ.map((o) => o.hole))];
  const appSt = (h) => { const o = app.occ.filter((x) => x.hole === h); return !o.length ? 'none' : o.some((x) => x.lang !== 'gn') ? 'out' : 'in'; };
  const holes = [...new Set([...tv.textHoles, ...bt.textHoles, ...bd.textHoles, ...appHoles])].sort();
  const per = holes.map((h) => {
    const t = st(tv, h), b = st(bt, h), d = st(bd, h), a = appSt(h);
    const cls = b === 'out' && t !== 'out' ? 'MISS' : t === 'out' && b !== 'out' ? 'FALSE ALARM' : 'same';
    const clsApp = a === 'out' && t !== 'out' ? 'MISS' : t === 'out' && a !== 'out' ? 'FALSE ALARM' : 'same';
    const o = bt.keep.filter((x) => x.hole === h); const ao = app.occ.filter((x) => x.hole === h);
    return { hole: h, tool: t, template: b, div: d, app: a, cls, clsApp, langs: o.map((x) => x.lang), pseudo: o.map((x) => x.pseudo), drawn: o.map((x) => x.drawn), chain: o.map((x) => x.chain), appLangs: ao.map((x) => x.lang), appPseudo: ao.map((x) => x.pseudo), appChain: ao.map((x) => x.chain), appHidden: ao.map((x) => x.hidden) };
  });
  rows.push({ id: p.id, group: p.group, kind: p.kind, markup: p.markup, loose: tv.loose, walkText: tv.text, per, same: r.same, templateHtml: r.template.html, divHtml: r.div.html, appHtml: app.html, appErrors: app.errors, other: r.template.other });
}
await browser.close();
fs.writeFileSync(outPath, JSON.stringify(rows, null, 1));
const short = { none: '-', out: 'OUT', in: 'in' };
for (const r of rows) {
  const cells = r.per.map((x) => `${x.hole}:${short[x.tool]}/${short[x.template]}${x.div !== x.template ? '(div ' + short[x.div] + ')' : ''}/${short[x.app]}`).join(' ');
  const cls = [...new Set(r.per.filter((x) => x.cls !== 'same').map((x) => x.cls + ' ' + x.hole))].join(', ');
  const clsApp = [...new Set(r.per.filter((x) => x.clsApp !== 'same' && x.clsApp !== x.cls).map((x) => 'app:' + x.clsApp + ' ' + x.hole))].join(', ');
  console.log(`${r.id} [${r.kind}] ${cells} | ${r.loose.length ? 'REPORTED ' + r.loose.join(' ') : 'pairs'} | ${cls || 'same'}${clsApp ? ' | ' + clsApp : ''}${r.same ? '' : ' | tpl≠div'}${r.appErrors.length ? ' | app error' : ''}`);
}
