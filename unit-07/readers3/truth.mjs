// The 43 boards: the text holes that stand outside lang="gn", as a real browser has them and as the tool's walk has them.
// usage: node truth.mjs <project dir> <tools/smoke-boards.mjs> <out.json>
import fs from 'node:fs'; import path from 'node:path';
import { toolFns, markupOf, toolView, launch, pageProbe, browserView } from './lib.mjs';

const [,, P, toolPath, outPath] = process.argv;
const { outsideGn } = toolFns(toolPath);
const browser = await launch();
const page = await browser.newPage();
await page.setContent('<!DOCTYPE html><html><head><meta charset="utf-8"></head><body></body></html>');
const version = browser.version();

const boards = fs.readdirSync(P).filter((x) => x.endsWith('.dc.html')).sort();
const tot = { boards: boards.length, text: 0, tool: 0, old: 0, tpl: 0, div: 0, tplText: 0, divText: 0, occTool: 0, occToolOut: 0, occTpl: 0, occTplOut: 0, appOut: 0, pseudoOut: 0, notDrawn: 0, other: 0, loopOcc: 0 };
const diffs = []; const notes = []; const perBoard = {}; const changed = []; const loose = []; const modeDiff = [];
for (const f of boards) {
  const markup = markupOf(fs.readFileSync(path.join(P, f), 'utf8'));
  const tv = toolView(markup, outsideGn);
  const r = await page.evaluate(pageProbe, { markup, withAny: true });
  // the loop variables: the tool's (from the text of the markup) and the browser's (the as attribute of each sc-for element)
  if ([...tv.loopVars].sort().join() !== [...r.template.loopVars].sort().join()) notes.push(`${f}: loop variables differ: tool ${tv.loopVars.join()} / browser ${r.template.loopVars.join()}`);
  const bt = browserView(r.template, tv.loopVars); const bd = browserView(r.div, tv.loopVars);
  if (!r.same) modeDiff.push(`${f}: the serialised trees of <template> and <div> differ (${r.template.html.length} / ${r.div.html.length} chars; ${r.template.elements} / ${r.div.elements} elements)`);
  const key = (b) => JSON.stringify([b.textHoles.slice().sort(), b.outside.slice().sort(), b.occAll, b.occOut]);
  if (key(bt) !== key(bd)) modeDiff.push(`${f}: the holes or their lang differ between <template> and <div>`);
  tot.text += tv.textHoles.length; tot.tool += tv.outside.length; tot.old += tv.oldOutside.length; tot.tpl += bt.outside.length; tot.div += bd.outside.length; tot.tplText += bt.textHoles.length; tot.divText += bd.textHoles.length;
  tot.other += r.template.other.length;
  tot.loopOcc += r.template.occ.length - bt.keep.length;
  if (tv.loose.length) loose.push(`${f}: ${tv.loose.join(' ')}`);
  const all = new Set([...tv.textHoles, ...bt.textHoles]);
  for (const h of all) {
    const inTool = tv.textHoles.includes(h), inB = bt.textHoles.includes(h);
    const tOut = tv.outside.includes(h), bOut = bt.outside.includes(h);
    if (inTool !== inB) diffs.push(`${f} {{ ${h} }}: ${inTool ? 'a text hole for the tool, in no text node of the browser' : 'in a text node of the browser, no text hole for the tool'}`);
    else if (tOut !== bOut) diffs.push(`${f} {{ ${h} }}: tool ${tOut ? 'outside' : 'inside'}, browser ${bOut ? 'outside' : 'inside'}`);
    // finer than the sets: how many times the hole is printed, and how many of them outside
    const a = [tv.occAll[h] || 0, tv.occOut[h] || 0, bt.occAll[h] || 0, bt.occOut[h] || 0];
    tot.occTool += a[0]; tot.occToolOut += a[1]; tot.occTpl += a[2]; tot.occTplOut += a[3];
    if (a[0] !== a[2] || a[1] !== a[3]) notes.push(`${f} {{ ${h} }}: printed ${a[0]} times, ${a[1]} outside for the tool; ${a[2]} times, ${a[3]} outside in the browser`);
    if (tv.oldOutside.includes(h) !== tOut) changed.push(`${f} ${h}: old rule ${tv.oldOutside.includes(h) ? 'outside' : 'inside'}, walk ${tOut ? 'outside' : 'inside'}, browser ${bOut ? 'outside' : 'inside'}`);
  }
  // as the app's runtime draws it: sc-if and sc-for are no elements of the page, and helmet/style/… are not drawn
  for (const h of bt.textHoles) {
    const occ = bt.keep.filter((o) => o.hole === h);
    const appOut = occ.some((o) => o.drawn && o.appLang !== 'gn');
    if (appOut) tot.appOut++;
    if (appOut !== bt.outside.includes(h)) notes.push(`${f} {{ ${h} }}: outside by closest('[lang]') ${bt.outside.includes(h)}, outside as the runtime draws it ${appOut}`);
    if (occ.some((o) => !o.drawn)) { tot.notDrawn++; notes.push(`${f} {{ ${h} }}: stands in an element the runtime does not draw (${occ.filter((o) => !o.drawn)[0].chain})`); }
    if (occ.some((o) => o.pseudo !== true)) tot.pseudoOut++;
    if (occ.some((o) => (o.pseudo === true) !== (o.lang === 'gn'))) notes.push(`${f} {{ ${h} }}: :lang(gn) and lang="gn" exactly disagree (${JSON.stringify(occ.map((o) => [o.lang, o.pseudo]))})`);
  }
  perBoard[f] = { text: tv.textHoles.length, tool: tv.outside.length, browser: bt.outside.length, old: tv.oldOutside.length, langs: [...new Set(r.template.occ.map((o) => String(o.lang)))].sort(), other: r.template.other.map((o) => o.expr) };
}
await browser.close();
fs.writeFileSync(outPath, JSON.stringify({ version, tot, diffs, changed, loose, modeDiff, notes, perBoard }, null, 1));
console.log(`chromium ${version}; boards ${tot.boards}`);
console.log(`text holes: tool ${tot.text}; browser <template> ${tot.tplText}, <div> ${tot.divText}`);
console.log(`outside Guarani: tool (walk) ${tot.tool}; old rule ${tot.old}; browser <template> ${tot.tpl}, <div> ${tot.div}; as the runtime draws it ${tot.appOut}; by :lang(gn) ${tot.pseudoOut}`);
console.log(`occurrences of those holes: tool ${tot.occTool} (${tot.occToolOut} outside); browser ${tot.occTpl} (${tot.occTplOut} outside)`);
console.log(`differences hole by hole: ${diffs.length}`); diffs.slice(0, 20).forEach((d) => console.log('  ' + d));
console.log(`changed against the old rule: ${changed.length}`); changed.forEach((d) => console.log('  ' + d));
console.log(`boards reported as not pairing up: ${loose.length}`); loose.forEach((d) => console.log('  ' + d));
console.log(`<template> against <div>: ${modeDiff.length} differ`); modeDiff.slice(0, 10).forEach((d) => console.log('  ' + d));
console.log(`text holes that are no dotted path (outside the tool's count): ${tot.other}; occurrences left out as a loop's own: ${tot.loopOcc}`);
console.log(`notes: ${notes.length}`); notes.slice(0, 12).forEach((d) => console.log('  ' + d));
