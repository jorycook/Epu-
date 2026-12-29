// The bench of the board tools' reading of markup (tools/board-markup.mjs): what Chromium and the app's runtime make
// of each form of check/lang-forms.mjs, against what the reading answers. `node tools/smoke-boards.mjs` holds the
// reading to check/lang-bench.json without a browser; this script is where that file comes from, and where it is
// held against a real browser again.
//
//   node check/lang-bench.mjs           draws every form in Chromium and compares: with the file, and with the reading
//   node check/lang-bench.mjs --write   draws every form and writes check/lang-bench.json (after a change of the
//                                       forms, of the reading, of the runtime or of Chromium; read the difference)
//   node check/lang-bench.mjs --list    the same as the first, and a line for every form: answered or reported, and why
// Needs Playwright with Chromium, like the suites, and epua-app/node_modules (Preact). Exit code 1 when something
// differs or a rule is broken; with --write nothing is written then.
//
// Each form is drawn two ways. «chromium»: its markup is given to innerHTML of a <template>, as the runtime gives it
// (yk-runtime.js, template()), and every hole in a text node of the tree is asked for the nearest lang above it.
// «app»: the form is mounted as a board with epua-app/src/yk-runtime.js and Preact, each hole's value a mark that
// names the hole, and the page is asked where each mark was printed, what the nearest lang above it is, and whether
// its own :lang(gn) holds there. The reading is held to both by four rules (tools/board-markup.mjs, heldToThePage):
// it reports or it answers as the page has it, it follows the forms it must, it holds the elements as Chromium builds
// them, and its Guarani is the browser's.
//
// Then the same four rules for every name of the reading's lists in every place the lists allow (lang-forms.mjs,
// matrix: made anew each run and not kept in the file, so that a name added to a list is tried at once), what the
// runtime prints for a hole's value of every kind against what the check takes it to print (printedText), and the
// boards of project/, hole by hole against the elements Chromium builds.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';
import { readMarkup, heldToThePage, holesAsSeen, isGuarani, printedText, HTML, SVG } from '../tools/board-markup.mjs';
import { FORMS, VALS, matrix } from './lang-forms.mjs';

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'check', 'lang-bench.json');
const WRITE = process.argv.includes('--write');
const LIST = process.argv.includes('--list');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

/* ---------- in the page ---------- */
/* a piece of markup as Chromium builds it: every hole that stands in a text node and is a dotted path, in order, with
   the nearest lang above it as it is written (null: none) */
function pageParse(markups) {
  const PATH = /^[A-Za-z_$][\w$]*(?:\.[\w$]+)*$/;
  const isLiteral = (e) => /^(?:true|false|null|undefined|-?\d+(?:\.\d+)?)$/.test(e) || (e.length >= 2 && (e[0] === '"' || e[0] === "'") && e[e.length - 1] === e[0]);
  return markups.map((markup) => {
    const t = document.createElement('template');
    t.innerHTML = markup;
    const holes = [];
    const w = document.createTreeWalker(t.content, NodeFilter.SHOW_TEXT);
    for (let node = w.nextNode(); node; node = w.nextNode()) {
      const s = node.nodeValue;
      if (s.indexOf('{{') < 0) continue;
      const el = node.parentElement;
      if (el && el.closest('script, style')) continue;
      const near = el ? el.closest('[lang]') : null;
      let drawn = true;
      const loops = [];
      for (let a = el; a; a = a.parentElement) {
        const n = a.localName;
        if (n === 'helmet' || n === 'sc-helmet' || n === 'dc-import') drawn = false;
        if (n === 'sc-for') loops.push(a.getAttribute('as') || 'item');
      }
      for (const m of s.matchAll(/\{\{([\s\S]+?)\}\}/g)) {
        const e = m[1].trim();
        if (isLiteral(e) || !PATH.test(e)) continue;
        const first = e.split('.')[0];
        const note = [first === '$index' || loops.indexOf(first) >= 0 ? 'own' : '', drawn ? '' : 'not drawn'].filter(Boolean).join(', ');
        holes.push(note ? [e, near ? near.getAttribute('lang') : null, note] : [e, near ? near.getAttribute('lang') : null]);
      }
    }
    return holes;
  });
}
/* a form as the app's runtime draws it: where each hole's mark is printed */
function pageDraw(list) {
  return list.map(({ name, markup, vals }) => {
    const box = document.createElement('div');
    document.body.appendChild(box);
    const errors = [];
    const was = console.error;
    console.error = (...a) => { errors.push(a.map((x) => (x && x.message) || String(x)).join(' ').slice(0, 120)); };
    try {
      window.YK.define(name, markup, function (DCLogic) { function C(p) { DCLogic.call(this, p); } C.prototype = Object.create(DCLogic.prototype); C.prototype.constructor = C; C.prototype.renderVals = function () { return vals; }; return C; });
      window.YK.mount(name, {}, box);
    } catch (e) { errors.push('THROWS ' + (e && e.message)); }
    console.error = was;
    const marks = [];
    /* (the strings of a list are printed as text nodes side by side: read them as the one text they make) */
    box.normalize();
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      for (const m of n.nodeValue.matchAll(/V:([^;]+);/g)) {
        const el = n.parentElement;
        const c = el.closest('[lang]');
        marks.push([m[1], c && c !== box && box.contains(c) ? c.getAttribute('lang') : null, el.matches(':lang(gn)')]);
      }
    }
    try { window.preact.render(null, box); } catch (e) { /* the box is thrown away */ }
    box.remove();
    return { marks, errors };
  });
}

/* a text hole given each of these values (written as JavaScript, made in the page): what the page prints for it, text
   node by text node, and what the check takes it to print (printedText, handed over as it is written) */
function pageValues({ sources, printedTextSource }) {
  const printedText = new Function('return (' + printedTextSource + ')')();
  return sources.map((source, i) => {
    const value = new Function('h', 'return (' + source + ')')(window.preact.h);
    const box = document.createElement('div');
    document.body.appendChild(box);
    let threw = '';
    try {
      window.YK.define('Val' + i, '<p>{{ a }}</p>', function (DCLogic) { function C(p) { DCLogic.call(this, p); } C.prototype = Object.create(DCLogic.prototype); C.prototype.constructor = C; C.prototype.renderVals = function () { return { a: value }; }; return C; });
      window.YK.mount('Val' + i, {}, box);
    } catch (e) { threw = String(e && e.message); }
    const p = box.querySelector('p');
    const nodes = [];
    if (p) { const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) nodes.push(n.nodeValue); }
    const out = { source, page: p ? p.textContent : null, nodes, elements: p ? p.querySelectorAll(':not(.sc-interp)').length : 0, check: printedText(value), threw };
    try { window.preact.render(null, box); } catch (e) { /* the box is thrown away */ }
    box.remove();
    return out;
  });
}
/* the values: every kind a run could give a hole, the ones JSON cannot hold among them */
const VALUES = [
  "'oĩ'", "''", "' '", '5', '0', '-1.5', 'NaN', '10n', 'true', 'false', 'null', 'undefined',
  "['a', 'b']", "['a ', 5, ' b']", "[]", "[[]]", "[['a', ['b', [['c']]]], 'd']", "[null, undefined, true, false, 'a']", "['a', { t: 'b' }, 'c']", "[{ t: 'a', gn: true }, { t: 'b', es: true }]",
  "[() => 'a', 'b']", "[new String('a'), 'b']", "[5n, 0, NaN]",
  "{ t: 'a' }", "{ toString() { return 'mine'; } }", "new String('a')", "() => 'a'", "function f() { return 'a'; }", "Symbol('a')", "new Number(5)", "/a+/",
  "h('b', null, 'a')", "h('b', { title: 't' }, 'a', h('i', null, 'c'), 5)", "[h('b', null, 'a'), 'd']", "['x', [h('u', null, ['a', ['c']])]]", "h(function (p) { return h('i', null, p.word); }, { word: 'a' })",
];

/* ---------- here ---------- */
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const show = (o) => (typeof o === 'string' ? o : Object.keys(o).length ? Object.keys(o).map((k) => k + ' ' + o[k]).join(', ') : 'no hole printed');
/* one line of JSON, with room to read it */
const flat = (v) => (Array.isArray(v) ? '[' + v.map(flat).join(', ') + ']' : v && typeof v === 'object' ? (Object.keys(v).length ? '{ ' + Object.keys(v).map((k) => JSON.stringify(k) + ': ' + flat(v[k])).join(', ') + ' }' : '{}') : JSON.stringify(v));

const browser = await chromium.launch();
let failed = 0;
const ok = (line) => console.log('  ok   ' + line);
const fail = (line, more) => { failed++; console.log('  FAIL ' + line + (more && more.length ? '\n         ' + more.slice(0, 12).join('\n         ') + (more.length > 12 ? '\n         … ' + (more.length - 12) + ' more' : '') : '')); };
try {
  const page = await browser.newPage();
  await page.setContent('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body></body></html>');
  await page.addScriptTag({ content: fs.readFileSync(path.join(ROOT, 'epua-app/node_modules/preact/dist/preact.min.js'), 'utf8') });
  await page.addScriptTag({ content: fs.readFileSync(path.join(ROOT, 'epua-app/src/yk-runtime.js'), 'utf8') });
  /* the board the forms' <dc-import> names */
  await page.evaluate(() => { window.YK.define('Zz', '<i>z</i>', function (DCLogic) { function C(p) { DCLogic.call(this, p); } C.prototype = Object.create(DCLogic.prototype); C.prototype.constructor = C; return C; }); });
  let n = 0;
  /* draws the forms, and gives each with what was seen and what the reading makes of it */
  const draw = async (forms) => {
    const out = [];
    for (let k = 0; k < forms.length; k += 250) {
      const part = forms.slice(k, k + 250);
      const parsed = await page.evaluate(pageParse, part.map((f) => f.markup));
      const drawn = await page.evaluate(pageDraw, part.map((f) => ({ name: 'F' + (n++), markup: f.markup, vals: Object.assign({}, VALS, f.vals || {}) })));
      part.forEach((f, i) => { const seen = Object.assign({}, f, { chromium: parsed[i], app: drawn[i].marks }); out.push({ seen, held: heldToThePage(seen, VALS), errors: drawn[i].errors }); });
    }
    return out;
  };

  /* ---------- the forms ---------- */
  console.log(`the forms (check/lang-forms.mjs): ${FORMS.length}, ${FORMS.filter((f) => f.by === 'checker').length} of them the checker's`);
  const all = await draw(FORMS);
  const reported = (r) => r.held.expect === 'report';
  const broken = [];
  all.forEach((r) => r.held.faults.forEach((w) => broken.push(`${r.seen.id}: ${w}`)));
  if (broken.length) fail('the reading keeps the four rules on every form', broken);
  else ok(`the reading keeps the four rules on every form: of ${all.length}, ${all.filter((r) => !reported(r)).length} are answered as the page has them and ${all.filter(reported).length} are reported; none is answered otherwise than the page has it`);
  const count = (list) => { const a = list.filter((r) => !reported(r)).length; return `${a} answered, ${list.length - a} reported`; };
  const follow = all.filter((r) => r.seen.follow);
  const rep = all.filter(reported);
  const loud = all.filter((r) => r.held.cannot_say);
  console.log(`       the checker's 150: ${count(all.filter((r) => r.seen.by === 'checker'))}. The forms added: ${count(all.filter((r) => r.seen.by !== 'checker'))}`);
  console.log(`       the ${follow.length} forms the check must follow (valid, of the kind the boards use): ${count(follow)}`);
  console.log(`       of the ${rep.length} reported: on ${rep.filter((r) => !r.held.asWritten).length} the tags read as they are written give another answer than the page has (without the report, a silent miss or a false alarm); on ${rep.filter((r) => r.held.asWritten).length} they give the page's answer, and the report is stricter than a browser`);
  console.log(`       answered «outside» only because the run cannot say the value of a lang that is a hole, where the page has Guarani: ${loud.length}${loud.length ? ' (' + loud.map((r) => r.seen.id).join('; ') + ')' : ''}`);
  const byT = {};
  all.filter((r) => r.seen.by !== 'checker').forEach((r) => { const t = byT[r.seen.group] = byT[r.seen.group] || { twins: 0, twinsOk: 0, rest: 0, reported: 0 }; if (r.seen.follow) { t.twins++; if (!reported(r)) t.twinsOk++; } else { t.rest++; if (reported(r)) t.reported++; } });
  console.log('       the forms added, by kind of the checker\'s report (twins followed of twins; the others, and how many of them are reported): ' + Object.keys(byT).map((t) => `${t} ${byT[t].twinsOk}/${byT[t].twins}; ${byT[t].rest}, ${byT[t].reported}`).join(' · '));
  if (LIST) all.forEach((r) => { const f = r.seen; console.log(`       ${f.by === 'checker' ? 'c' : '+'} ${f.group.padEnd(12)} ${f.kind.padEnd(7)} ${f.follow ? 'follow' : '      '} ${reported(r) ? 'REPORTED' + (r.held.asWritten ? ' (stricter)' : ' (needed)  ') : 'answered           '} ${f.id}: ${reported(r) ? r.held.why.join('; ') : show(r.held.expect)}${r.held.cannot_say ? '  [the run cannot say: ' + r.held.cannot_say.join(', ') + ']' : ''}`); });
  const noisy = all.filter((r) => !reported(r) && r.errors.length);
  if (noisy.length) fail('the runtime draws every form that is not reported without an error', noisy.map((r) => `${r.seen.id}: ${r.errors[0]}`));

  /* ---------- the file ---------- */
  const version = browser.version();
  const about = 'The bench of tools/board-markup.mjs. Written by `node check/lang-bench.mjs --write` and read by `node tools/smoke-boards.mjs`: not to be edited by hand. For each form of check/lang-forms.mjs: chromium, the holes of the elements Chromium builds from the markup (innerHTML of a <template>), in order, as [path, the nearest lang above it as written or null, a note for a loop\'s own hole or one that is not drawn]; app, the places where epua-app/src/yk-runtime.js with Preact printed each hole\'s value, as [path, the nearest lang above it or null, what the page\'s :lang(gn) says there]; expect, what the check must answer: "report" (why names what it reports), or every hole that prints text as "inside" or "outside" Guarani; cannot_say, the holes it answers "outside" because no run can say the value of the lang above them, where this page has Guarani.';
  const made = all.map((r) => { const f = r.seen; const o = { id: f.id, by: f.by, group: f.group, kind: f.kind }; if (f.follow) o.follow = true; o.markup = f.markup; if (f.vals) o.vals = f.vals; o.chromium = f.chromium; o.app = f.app; o.expect = r.held.expect; if (r.held.why) o.why = r.held.why; if (r.held.cannot_say) o.cannot_say = r.held.cannot_say; return o; });
  const text = '{\n "about": ' + JSON.stringify(about) + ',\n "drawn_with": ' + flat({ chromium: version, preact: JSON.parse(fs.readFileSync(path.join(ROOT, 'epua-app/node_modules/preact/package.json'), 'utf8')).version }) + ',\n "vals": ' + flat(VALS) + ',\n "forms": [\n' + made.map((o) => {
    const head = ['id', 'by', 'group', 'kind', 'follow'].filter((k) => k in o).map((k) => JSON.stringify(k) + ': ' + JSON.stringify(o[k])).join(', ');
    return '  { ' + head + ',\n' + ['markup', 'vals', 'chromium', 'app', 'expect', 'why', 'cannot_say'].filter((k) => k in o).map((k) => '    ' + JSON.stringify(k) + ': ' + flat(o[k])).join(',\n') + ' }';
  }).join(',\n') + '\n ]\n}\n';
  JSON.parse(text);
  if (WRITE) {
    if (failed) console.log('\nnothing is written: the reading breaks a rule (above)');
    else { fs.writeFileSync(FILE, text); ok(`check/lang-bench.json written: ${made.length} forms, drawn with Chromium ${version}`); }
  } else {
    const kept = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : null;
    if (!kept) fail('check/lang-bench.json is there (write it with --write)');
    else {
      const byId = {};
      kept.forms.forEach((f) => { byId[f.id] = f; });
      const diff = [];
      made.forEach((f) => {
        const k = byId[f.id];
        if (!k) { diff.push(`${f.id}: not in the file`); return; }
        for (const key of ['by', 'group', 'kind', 'follow', 'markup', 'vals', 'chromium', 'app', 'expect', 'why', 'cannot_say']) if (!same(k[key], f[key])) diff.push(`${f.id}: ${key} is ${JSON.stringify(k[key])} in the file, and now ${JSON.stringify(f[key])}`);
      });
      kept.forms.forEach((f) => { if (!made.some((x) => x.id === f.id)) diff.push(`${f.id}: in the file, and no form any more`); });
      if (!same(kept.vals, VALS)) diff.push('the values of the holes differ');
      if (diff.length) fail('check/lang-bench.json holds what Chromium, the runtime and the reading give today', diff);
      else ok(`check/lang-bench.json holds what Chromium ${version}, the runtime and the reading give today, form by form (${made.length} forms; the file was drawn with Chromium ${kept.drawn_with && kept.drawn_with.chromium})`);
    }
  }

  /* ---------- every name of the lists, in every place ---------- */
  const many = await draw(matrix(HTML, SVG));
  const bad = [];
  many.forEach((r) => r.held.faults.forEach((w) => bad.push(`${r.seen.id}: ${w}\n           ${r.seen.markup}`)));
  const answered = many.filter((r) => !reported(r)).length;
  const strict = many.filter((r) => reported(r) && r.held.asWritten).length;
  const names = `every name of the lists (${Object.keys(HTML).length} of HTML, ${SVG.size} inside <svg>), written closed, left open and closed in itself, in every place the lists allow`;
  if (bad.length) fail(`${names}: ${many.length} forms`, bad);
  else ok(`${names}: ${many.length} forms, ${answered} answered as the page has them and as Chromium builds them, ${many.length - answered} reported (on ${many.length - answered - strict} of those the tags as written give another answer than the page has; on ${strict} the report is stricter than a browser)`);

  /* ---------- what the runtime prints for a value ---------- */
  const shown = await page.evaluate(pageValues, { sources: VALUES, printedTextSource: printedText.toString() });
  const wrong = [];
  shown.forEach((r) => {
    if (r.threw || r.page === null) { wrong.push(`${r.source}: the runtime does not draw it (${r.threw || 'no element'})`); return; }
    /* an element built in script is not followed: the check takes every string it holds, so each text the page prints must be among them */
    if (r.elements) { if (r.nodes.some((t) => !r.check.includes(t))) wrong.push(`${r.source}: the page prints ${JSON.stringify(r.nodes)}, and the check takes ${JSON.stringify(r.check)}`); }
    else if (r.page !== r.check) wrong.push(`${r.source}: the page prints ${JSON.stringify(r.page)}, and the check takes ${JSON.stringify(r.check)}`);
  });
  const valuesLine = `what the app prints for a text hole's value, against what the check takes it to print (printedText): ${shown.length} values (strings, numbers, lists and lists inside lists, objects, functions, and elements built in script)`;
  if (wrong.length) fail(valuesLine, wrong); else ok(`${valuesLine}: the same text for ${shown.filter((r) => !r.elements).length}; for the ${shown.filter((r) => r.elements).length} with an element built in script, every text the page prints is among the strings the check takes`);

  /* ---------- the boards ---------- */
  const P = path.join(ROOT, 'project');
  const boards = fs.readdirSync(P).filter((f) => f.endsWith('.dc.html')).sort();
  const sum = { holes: 0, outside: 0, occ: 0, occOut: 0, own: 0, reported: 0, langs: {} };
  const off = [];
  const markups = boards.map((f) => (/<x-dc>([\s\S]*)<\/x-dc>/.exec(fs.readFileSync(path.join(P, f), 'utf8')) || [])[1] || '');
  const trees = await page.evaluate(pageParse, markups);
  boards.forEach((f, i) => {
    const read = readMarkup(markups[i]);
    if (read.reports.length) { sum.reported++; off.push(`${f}: reported: ${read.reports[0].text}`); }
    const mine = holesAsSeen(read);
    const theirs = trees[i];
    if (!same(mine, theirs)) {
      const at = mine.findIndex((h, k) => !same(h, theirs[k]));
      off.push(`${f}: the reading holds ${mine.length} holes and Chromium ${theirs.length}; the first that differs: ${JSON.stringify(mine[at < 0 ? theirs.length : at])} against ${JSON.stringify(theirs[at < 0 ? mine.length : at])}`);
    }
    /* the holes that print text, by Chromium's elements; a lang that is a hole is not Guarani here, where no run gives it a value */
    const text = theirs.filter((h) => !h[2]);
    const out = new Set(text.filter((h) => !isGuarani(h[1])).map((h) => h[0]));
    sum.holes += new Set(text.map((h) => h[0])).size;
    sum.outside += out.size;
    sum.occ += text.length;
    sum.occOut += text.filter((h) => !isGuarani(h[1])).length;
    sum.own += theirs.filter((h) => h[2]).length;
    text.forEach((h) => { const k = h[1] == null ? 'none' : /\{\{/.test(h[1]) ? 'a hole' : JSON.stringify(h[1]); sum.langs[k] = (sum.langs[k] || 0) + 1; });
  });
  const line = `the ${boards.length} boards, each hole of each against the elements Chromium builds: ${sum.holes} text holes, ${sum.outside} of them outside Guarani somewhere; ${sum.occ} places, ${sum.occOut} outside (nearest lang: ${Object.keys(sum.langs).sort().map((k) => k + ' ' + sum.langs[k]).join(', ')}; a lang that is a hole counts as not Guarani here, where no run gives it a value); ${sum.own} more places are a loop's own or not drawn; ${sum.reported} boards reported`;
  if (off.length) fail(line, off); else ok(line + '; no hole differs');
} finally {
  await browser.close();
}
console.log(failed ? `\nLANG BENCH: ${failed} problem(s)` : '\nLANG BENCH PASS');
process.exitCode = failed ? 1 : 0;
