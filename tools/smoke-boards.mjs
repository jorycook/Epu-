// Logic smoke test for the canvas boards: loads the engine and the level data in a sandbox, then for each board builds
// its Component the way the canvas does (no props, or its moment props) and the way the prototype does (App's props from
// a fresh state and from the SAMPLE state), and calls renderVals(). It never renders markup: it reads it, with
// tools/board-markup.mjs. It reports, board by board and run by run:
//   an exception that the logic throws;
//   a hole name that the markup uses and renderVals did not return (a missing top-level name renders blank);
//   markup that the reading cannot follow as a browser would (a tag it does not know, a tag left open, a slash that
//   closes nothing, a start tag at which a browser ends an open element …), a sentence for each with its line: where
//   the reading cannot say which element a text stands in, it cannot say under which lang either, and the board
//   fails rather than be guessed at;
//   Guarani printed as plain text on a day in preparation (next).
// One more run stands on a day that is not written yet and whose title holds Guarani: the first study day of the
// syllabus that is not written and in whose title gnCourse.mixed marks a piece as Guarani, whichever it is today.
// (That is the engine's sense of it: a title can quote Guarani to a reader with no piece marked, and such a day is
// passed over.) The engine never hands a screen such a day (the session in use is always a written one), so no flow
// of the app reaches the «En preparación» state the lesson boards draw for it: here the session is put into the
// prototype's props by hand. In that run no text hole may print one of the marked pieces as plain text: a hole that
// is printed somewhere outside Guarani (the nearest lang above it is not Guarani: tools/board-markup.mjs says how
// that is read) and for whose value the app prints a text that holds a piece (a string, or a list of strings, which
// the app's runtime prints one after the other: printedText there) fails the board. A line that names the day is
// drawn in the pieces of gnCourse.mixed, the Guarani in lang="gn", as on the week path.
// What this run does not cover. It stands on one day, with the values of that one run, and looks for a piece as
// the title writes it (a title put in capitals by the logic would not be found). It leaves a loop's own holes out,
// since no run gives their values, and that is how the boards draw the line that names the day: its pieces are the
// items of a loop, so whether each piece stands inside lang="gn" is not seen here (the run guards against a board
// that prints the title, or a string or a list of strings that holds it, through one plain hole). It runs each
// board alone: what a board hands to a board it imports, through an attribute of <dc-import>, is not followed. And
// it reads the markup as it is written, not a page. The pages that the app draws for a day in preparation (every
// such day, text node by text node, and the labels a screen reader says) are checked in a browser by part M of
// check/flows-test.js.
// Last, when no board is named, the reading itself is held to check/lang-bench.json: some hundreds of pieces of
// markup, each with what Chromium builds from it and what the app's runtime draws (check/lang-bench.mjs writes it).
// Usage: node tools/smoke-boards.mjs [Board.dc.html …]   (default: every board in project/)
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import vm from 'node:vm';
import { readMarkup, outsideGuarani, printedText, heldToThePage, lineOf } from './board-markup.mjs';

const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const P = path.join(ROOT, 'project');
const files = process.argv.slice(2).length ? process.argv.slice(2).map((f) => path.basename(f)) : fs.readdirSync(P).filter((f) => f.endsWith('.dc.html'));

function makeWindow() {
  const listeners = {};
  const doc = {
    getElementsByTagName: () => [], querySelector: () => null, querySelectorAll: () => [], elementFromPoint: () => null,
    createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} }, body: { appendChild() {} },
    documentElement: { appendChild() {} }, addEventListener: (t, f) => { listeners[t] = f; }, removeEventListener() {},
    fonts: { ready: Promise.resolve() }, visibilityState: 'visible',
  };
  const win = { document: doc, navigator: { userAgent: 'node' }, addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    performance: { now: () => 0 }, Intl, Date, Math, JSON, console, Promise, Object, Array, String, Number, Boolean, RegExp, Error, Map, Set, Symbol, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent, atob: (s) => Buffer.from(s, 'base64').toString('binary') };
  win.window = win;
  win.self = win;
  const ctx = vm.createContext(win);
  for (const f of ['gn-sound.js', 'gn-course-a1.js', 'gn-course-a2.js', 'gn-course-b1.js', 'gn-course-b2.js', 'gn-course-c1.js', 'gn-course-c2.js', 'gn-course.js', 'gn-spell.js', 'gn-extra.js']) {
    const p = path.join(P, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
  }
  vm.runInContext(`class DCLogic { constructor(props) { this.props = props || {}; this.state = this.state || {}; } setState(u) { const p = typeof u === 'function' ? u(this.state, this.props) : u; this.state = Object.assign({}, this.state, p || {}); } forceUpdate() {} }`, ctx);
  return ctx;
}

const SAMPLE_JS = `(function () { const C = window.gnCourse; const T = C.today(C.now()); const full = { g: 3, k: 1, r: 1 };
  return { screen: 'Main', level: 'A1', started: true, plan: { start: C.addDays(T, -3), target: C.addDays(T, 60), pace: 'fit', minutes: 30 },
    plans: {}, done: { a1u01d1: full, a1u01d2: full, a1u01d3: full, a1u01d4: { g: 1 } }, tests: {}, exams: {},
    mistakes: [{ src: 'a1u01d2.d1', wrong: 'ore', at: 0, step: 0, due: T }], cur: 'a1u01d4', tp: 0, set: 'day',
    placement: { comp: 'A2', prod: 'A1', start: 'A1' }, typed: [] }; })()`;

/* the prototype's props on the first study day of the syllabus that is not written and in whose title gnCourse.mixed
   marks a piece as Guarani, at its own level, put in as the session in use (app.sid, app.session, app.day, app.unit);
   null when every such day is written. gn: the pieces of its title that gnCourse.mixed marks */
const UNWRITTEN_JS = `(function () { const C = window.gnCourse; let pick = null;
  C.ORDER.forEach((lv) => { if (pick) return; C.withLevel(lv, () => { C.sessions().forEach((x) => { if (!pick && !x.ready && x.kind === 'study' && C.mixed(x.title || '').some((p) => p.gn)) pick = { lv, id: x.id }; }); }); });
  if (!pick) return null;
  __st = Object.assign({}, __st, { level: pick.lv, cur: null });
  const app = C.view(__st);
  const s = (app.status.plan || []).filter((p) => p.id === pick.id)[0] || C.session(pick.id);
  return { id: s.id, title: C.plain(s.title), gn: C.mixed(s.title).filter((p) => p.gn).map((p) => p.t),
    props: { app: Object.assign({}, app, { sid: s.id, session: s, day: C.day(s.id), unit: C.unit(s.unit), prog: {} }), go: __h.go, save: __h.save, miss: __h.miss, reviewed: __h.reviewed, level: __h.level } }; })()`;
const get = (o, segs) => { let v = o; for (const k of segs) { if (v == null) return undefined; v = v[k]; } return v; };

let bad = 0;
for (const f of files.sort()) {
  const src = fs.readFileSync(path.join(P, f), 'utf8');
  const m = /<script type="text\/x-dc" data-dc-script data-props='([^']*)'>([\s\S]*?)<\/script>/.exec(src);
  if (!m) { console.log(`${f}: no logic block`); bad++; continue; }
  const xdc = /<x-dc>([\s\S]*)<\/x-dc>/.exec(src);
  const markup = (xdc || [])[1] || '';
  // top-level names used in holes (outside sc-for items): rough: first segment of each dotted hole
  const holes = new Set([...markup.matchAll(/\{\{\s*([A-Za-z_$][\w$]*)/g)].map((x) => x[1]));
  const loopVars = new Set([...markup.matchAll(/<sc-for\b[^>]*\bas="([A-Za-z_$][\w$]*)"/g)].map((x) => x[1]));
  ['true', 'false', 'null', '$index'].forEach((x) => holes.delete(x));
  loopVars.forEach((x) => holes.delete(x));
  // the props a moment board passes: read them from its dc-import of a sibling (name, then attributes)
  const runs = [];
  runs.push({ label: 'alone', props: {} });
  const ctx0 = makeWindow();
  const view = (s) => vm.runInContext(`window.gnCourse.view(${s})`, ctx0);
  runs.push({ label: 'app:fresh', state: 'window.gnCourse.fresh()' });
  runs.push({ label: 'app:sample', state: SAMPLE_JS });
  runs.push({ label: 'app:unwritten day', state: SAMPLE_JS, unwritten: true });
  // the markup as tools/board-markup.mjs reads it. The holes that print text: each place where a hole stands in a
  // text node (not in an attribute's value, a comment or the text of <style>), with the lang marks above it; a loop's
  // own items are left out (no run gives their values), and so is what the app's runtime does not draw
  const read = readMarkup(markup);
  const printed = read.holes.filter((h) => h.drawn && !h.own);
  const textHoles = [...new Set(printed.map((h) => h.path))];
  // what the reading cannot follow as a browser would: there the check of lang="gn" would be a guess
  if (read.reports.length) { console.log(`${f}: the check of lang="gn" cannot follow the markup as a browser would:\n` + read.reports.map((r) => `  line ${lineOf(src, xdc.index + 6 + r.at)}: ${r.text}`).join('\n')); bad++; }
  // moment props: every other board that imports this one with literal attributes (view="result", demo="6", …)
  const stem = f.replace(/\.dc\.html$/, '');
  for (const g of fs.readdirSync(P).filter((x) => x.endsWith('.dc.html') && x !== f)) {
    const gs = fs.readFileSync(path.join(P, g), 'utf8');
    for (const im of gs.matchAll(new RegExp(`<dc-import\\s+name="${stem}"([^>]*)>`, 'g'))) {
      const props = {};
      for (const a of im[1].matchAll(/([a-z][\w-]*)="([^"{]*)"/g)) {
        if (a[1] === 'hint-size') continue;
        props[a[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = a[2];
      }
      if (Object.keys(props).length) runs.push({ label: `moment from ${g} ${JSON.stringify(props)}`, props });
    }
  }
  for (const run of runs) {
    const ctx = makeWindow();
    try {
      let props = run.props || {};
      if (run.state) {
        vm.runInContext(`var __st = ${run.state}; var __h = window.gnCourse.handlers(() => __st, (fn) => { __st = Object.assign({}, __st, fn(__st)); });`, ctx);
        props = vm.runInContext(`({ app: window.gnCourse.view(__st), go: __h.go, save: __h.save, miss: __h.miss, reviewed: __h.reviewed, level: __h.level })`, ctx);
      }
      let day = null;
      if (run.unwritten) {
        day = vm.runInContext(UNWRITTEN_JS, ctx);
        if (!day) { console.log(`${f} [${run.label}]: skipped (every day whose title quotes Guarani is written)`); continue; }
        props = day.props;
      }
      ctx.__props = props;
      const out = vm.runInContext(`${m[2]}\n;(function(){ const c = new Component(__props); if (c.componentDidMount) { try { c.componentDidMount(); } catch (e) { throw new Error('componentDidMount: ' + e.message); } } const v = c.renderVals(); return { keys: Object.keys(v || {}), v }; })()`, ctx, { filename: f, timeout: 3000 });
      const missing = [...holes].filter((h) => !out.keys.includes(h));
      /* on the unwritten day: a text hole for whose value the app prints a text that holds a piece of the title that
         is marked Guarani, and that is printed somewhere outside Guarani, with the values of this run for a lang that
         is a hole. (A hole printed only inside Guarani is Guarani said to be Guarani, whatever its word: Escribir's
         own sample word can be a word of the title, «peteĩ».) */
      const plain = day ? textHoles.filter((h) => { const text = printedText(get(out.v, h.split('.'))); return day.gn.some((w) => text.includes(w)) && printed.some((o) => o.path === h && outsideGuarani(o, out.v)); }) : [];
      if (missing.length) { console.log(`${f} [${run.label}]: holes not returned by renderVals: ${missing.join(', ')}`); bad++; }
      else if (plain.length) { console.log(`${f} [${run.label}]: Guarani printed as plain text, with no lang="gn" (${day.id}, «${day.title}»): ${plain.map((h) => '{{ ' + h + ' }} = ' + JSON.stringify(get(out.v, h.split('.')))).join('; ')}`); bad++; }
      else console.log(`${f} [${run.label}]: ok (${out.keys.length} values)`);
    } catch (e) {
      bad++;
      console.log(`${f} [${run.label}]: THROWS ${e && e.message ? e.message.split('\n')[0] : e}`);
    }
  }
}
// ---------- the week path names every day (Main.dc.html) ----------
// «Every day keeps its name» is a property of the callout's layout and of the day titles together, so it is reckoned
// here over every unit of every level as if all of them were written (the syllabus holds every title): each session
// next in turn, and the week whole with its last session still the one in use (the callout that leads on to the next
// week), each with and without a review waiting, on a plan of one session a day and on one that asks two. Each of
// those again with the mission's row of a day sealed today, which makes the callout taller: the day done last in the
// week on show (the day before the one that is next), and a day of another week (the last day of the week before:
// the path gone on after the week's test; the row then has one more line, which names that week). The engine gives
// a mission only for a written day that has a phrase to send, so for this reckoning every day has one. In no
// state may a day of the week be left without its name (its label on the path, a row at the callout's foot, or the
// callout's own title), and the callout stays between the week arrows and the week test's node. A title that breaks
// this is found here when it is written, not on a learner's phone. (The greeting after days away and the card where
// the written path ends are left out: they name the days they have room for: brief/BOARDS.md says so.)
if (files.includes('Main.dc.html')) {
  const ctx = makeWindow();
  vm.runInContext(`Object.keys(window.__gnCourses).forEach(function (lv) { window.__gnCourses[lv].units.forEach(function (u) {
    u.days = u.days.map(function (d) { return d && d.grammar ? d : Object.assign({}, d, { grammar: { points: [], compare: { forms: [] }, drill: [], exam: [] }, words: { es: '', words: [] }, skill: null }); });
    if (!u.test || !u.test.length) u.test = ['stub'];
  }); });`, ctx);
  const logic = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(P, 'Main.dc.html'), 'utf8'))[1];
  try {
    const out = vm.runInContext(`${logic}\n;(function () {
      const C = window.gnCourse;
      const T = C.today(C.now());
      const full = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
      const res = { states: 0, units: 0, rows: 0, pairs: 0, missions: 0, beside: 0, three: 0, bad: [] };
      /* for this reckoning every day has a mission (the engine gives one only for a written day with a phrase to send) */
      const realMission = C.mission;
      C.mission = function (sid, profile) { return realMission.call(C, sid, profile) || { sid: sid, gn: 'x', es: 'x', w: 'otro', place: '' }; };
      C.ORDER.forEach(function (lv) {
        C.setLevel(lv);
        const ss = C.sessions();
        const units = C.units().map(function (u) { return u.n; });
        res.units += units.length;
        units.forEach(function (u, at) {
          for (let d = 1; d <= 8; d++) [0, 3].forEach(function (waits) { [1, 2].forEach(function (per) { ['', 'same', 'other'].forEach(function (mission) {
            /* d 1 to 7: that session is next; 8: the week whole, its test still the session in use */
            if (d === 8 && at === units.length - 1) return;
            const done = {};
            const tests = {};
            ss.forEach(function (s) { if (s.unit < u || (s.unit === u && (d === 8 || (s.kind !== 'test' && s.day < d)))) { if (s.kind === 'test') tests[s.id] = { id: s.id, score: 15, of: 20 }; else done[s.id] = full; } });
            if (waits && !Object.keys(done).length) return;
            /* the day sealed today: the one before the session that is next (the week's last, where the test is next
               or the week is whole), or the last day of the week before */
            if (mission === 'same' && d < 2) return;
            if (mission === 'other' && !at) return;
            const sealedId = !mission ? null : C.withLevel(lv, function () { return mission === 'same' ? C.sid(u, Math.min(6, d - 1)) : C.sid(units[at - 1], 6); });
            const plan = per === 2 ? { start: C.addDays(T, -2), target: C.addDays(T, Math.round(ss.length / 2) + 7), pace: 'fit', minutes: 30 } : { start: C.addDays(T, -30), target: null, pace: 'fit', minutes: 30 };
            const state = { level: lv, started: true, plan: plan, done: done, tests: tests, exams: {}, mistakes: [], cur: d === 8 ? C.sid(u, 't') : null, typed: [], seen: [C.addDays(T, -1)] };
            if (mission) Object.assign(state, { seen: [C.addDays(T, -1), T], sealed: { id: sealedId, on: T }, used: { log: [], more: 0 } });
            const app = C.view(state);
            if (waits) app.review = { n: waits, due: waits, size: 16, done: 0, minutes: C.reviewMinutes(waits) };
            const v = new Component({ app: app, go: function () {}, save: function () {} }).renderVals();
            const card = v.card;
            const named = (card.names || []).map(function (n) { return +n.n; });
            /* the day the callout speaks for: the board says which (card.ownDay); a board that does not is asked by its title */
            const own = card.ownDay != null ? card.ownDay : v.nodes.map(function (n) { return n.title; }).indexOf(C.plain(card.title || '')) + 1;
            const lost = v.nodes.map(function (n, k) { return k < 6 && !n.showLabel && named.indexOf(k + 1) < 0 && own !== k + 1 ? k + 1 : 0; }).filter(Boolean);
            const top = parseFloat(card.top);
            const where = lv + ' unit ' + u + ', ' + (d === 8 ? 'the week whole' : d === 7 ? 'the test next' : 'day ' + d + ' next') + (waits ? ', a review waiting' : '') + (per === 2 ? ', two sessions a day' : '') + (mission === 'same' ? ', the mission of the day before' : mission === 'other' ? ', the mission of a day of the week before' : '');
            /* the doors as they are drawn: each on its own row, or beside the button */
            const doors = (card.dueRow ? 1 : 0) + (card.missionRow ? 1 : 0) + (card.ctaWide ? 1 : 0) + (card.pairDue ? 2 : 0) + (card.pairMission ? 2 : 0) + (card.trio ? 3 : 0);
            res.states += 1;
            if (mission) { res.missions += 1; if (card.pairMission) res.beside += 1; if (card.trio) res.three += 1; }
            else { res.rows += named.length; if (card.duePair) res.pairs += 1; }
            if (!card.open) res.bad.push(where + ': no callout that opens a session');
            else if (!!waits !== !!card.hasDue) res.bad.push(where + ': the review that waits has ' + (waits ? 'no row' : 'a row'));
            else if (!!mission !== !!card.hasMission) res.bad.push(where + ': the mission of a day sealed today has ' + (card.hasMission ? 'a row' : 'no row'));
            else if ((mission === 'other') !== !!card.hasMissionWeek) res.bad.push(where + ': the row of the mission ' + (card.hasMissionWeek ? 'names a week on the path of its own week' : 'does not name its week, on the path of another'));
            else if (lost.length) res.bad.push(where + ': no name for day ' + lost.join(', '));
            else if (doors !== 1 + (waits ? 1 : 0) + (mission ? 1 : 0)) res.bad.push(where + ': ' + doors + ' doors are drawn');
            else if (top < 52 || top + card.h > 404) res.bad.push(where + ': the callout runs from ' + top + ' to ' + (top + card.h) + ', outside 52 to 404');
          }); }); });
        });
      });
      C.mission = realMission;
      return res;
    })()`, ctx, { filename: 'Main.dc.html' });
    if (out.bad.length) { bad++; console.log(`Main.dc.html [every day named]: ${out.bad.length} of ${out.states} states leave a day without its name, or the callout out of place:\n  ` + out.bad.slice(0, 12).join('\n  ') + (out.bad.length > 12 ? '\n  …' : '')); }
    else console.log(`Main.dc.html [every day named]: ok (${out.states} states of the ${out.units} units of the six levels, as if all were written. Without a mission, ${out.states - out.missions}: ${out.rows} rows; the review stands beside the button in ${out.pairs}. With the mission's row, ${out.missions}: its door stands beside the button in ${out.beside}, and the review's with it in ${out.three})`);
  } catch (e) {
    bad++;
    console.log(`Main.dc.html [every day named]: THROWS ${e && e.message ? e.message.split('\n')[0] : e}`);
  }
}
// ---------- the reading of markup, held to the bench (check/lang-bench.json) ----------
// The reading is trusted because it was tried: check/lang-bench.mjs drew every form of check/lang-forms.mjs in
// Chromium and with the app's runtime, and wrote down what it saw and what the reading answered. Here, with no
// browser, the reading must give every form the answer written down for it («report», or each hole inside or outside
// Guarani), and keep on what was seen the four rules of heldToThePage: it reports or it answers as the page has it.
// So a change of the reading that changes an answer fails here, until the bench is drawn again and the change read.
// A file that does not hold the forms as they are now (one added, changed or taken out since it was drawn) fails too.
if (!process.argv.slice(2).length) {
  const off = [];
  let kept = null;
  try { kept = JSON.parse(fs.readFileSync(path.join(ROOT, 'check', 'lang-bench.json'), 'utf8')); } catch (e) { off.push(`the file cannot be read (${String(e && e.message).split('\n')[0]}): node check/lang-bench.mjs --write writes it`); }
  const forms = (kept && kept.forms) || [];
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  /* the file holds the forms of check/lang-forms.mjs as they are now, each one and no other */
  if (kept) {
    try {
      const { FORMS, VALS } = await import('../check/lang-forms.mjs');
      const stale = FORMS.filter((f) => { const k = forms.filter((x) => x.id === f.id)[0]; return !k || ['by', 'group', 'kind', 'follow', 'markup', 'vals'].some((key) => !same(k[key], f[key])); }).map((f) => f.id);
      const gone = forms.filter((x) => !FORMS.some((f) => f.id === x.id)).map((x) => x.id);
      if (stale.length || gone.length || !same(kept.vals, VALS)) off.push(`the file was not drawn from the forms of check/lang-forms.mjs as they are now (${stale.concat(gone).slice(0, 6).join('; ') || 'the values of the holes differ'}${stale.length + gone.length > 6 ? ' …' : ''}): node check/lang-bench.mjs --write draws it again`);
    } catch (e) { off.push(`check/lang-forms.mjs cannot be read (${String(e && e.message).split('\n')[0]})`); }
  }
  const say = (x) => (x.expect === 'report' ? 'a report (' + (x.why || []).join('; ') + ')' : '«' + (Object.keys(x.expect).map((k) => k + ' ' + x.expect[k]).join(', ') || 'no hole printed') + '»' + (x.cannot_say ? ', the run unable to say the lang above ' + x.cannot_say.join(', ') : ''));
  for (const form of forms) {
    try {
      const now = heldToThePage(form, kept.vals);
      now.faults.forEach((x) => off.push(`${form.id}: ${x}`));
      if (!same(now.expect, form.expect) || !same(now.why, form.why) || !same(now.cannot_say, form.cannot_say)) off.push(`${form.id}: the bench has ${say(form)}, and the reading answers ${say(now)}\n    ${form.markup}`);
    } catch (e) { off.push(`${form && form.id}: the form cannot be read from the file (${String(e && e.message).split('\n')[0]})`); }
  }
  if (off.length) { bad++; console.log(`tools/board-markup.mjs [check/lang-bench.json]: the reading of markup and its bench do not agree (${off.length}):\n  ` + off.slice(0, 12).join('\n  ') + (off.length > 12 ? '\n  …' : '')); }
  else console.log(`tools/board-markup.mjs [check/lang-bench.json]: ok (${forms.length} forms, as Chromium ${(kept.drawn_with || {}).chromium} built them and the app's runtime drew them: ${forms.filter((x) => x.expect !== 'report').length} answered hole by hole as the page has them, ${forms.filter((x) => x.expect === 'report').length} reported as markup the check does not follow)`);
}
console.log(bad ? `\n${bad} problem(s)` : '\nall boards ran');
if (bad) process.exitCode = 1;
