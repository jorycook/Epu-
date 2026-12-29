// Logic smoke test for the canvas boards: loads the engine and the level data in a sandbox, then for each board builds
// its Component the way the canvas does (no props, or its moment props) and the way the prototype does (App's props from
// a fresh state and from the SAMPLE state), and calls renderVals(). It never renders markup. It reports exceptions and,
// for each hole name used in the markup, whether renderVals returned it (a missing top-level name renders blank).
// One more run stands on a day that is not written yet, of a title that quotes Guarani («Hay, está y no hay: oĩ,
// ndaipóri»). The engine never hands a screen such a day (the session in use is always a written one), so no flow of
// the app reaches the «En preparación» state the lesson boards draw for it: here the session is put into the
// prototype's props by hand. In that run no text hole may print the day's Guarani inside a plain string: a line that
// names the day is drawn in the pieces of gnCourse.mixed, the Guarani in lang="gn", as on the week path.
// Usage: node tools/smoke-boards.mjs [Board.dc.html …]   (default: every board in canvas/project)
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import vm from 'node:vm';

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

/* the prototype's props on a day that is not written and whose title quotes Guarani: the first such day of the syllabus,
   at its own level, put in as the session in use (app.sid, app.session, app.day, app.unit); null when every such day
   is written. gn: the words of its title that can only be Guarani */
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
  const markup = (/<x-dc>([\s\S]*)<\/x-dc>/.exec(src) || [])[1] || '';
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
  // the holes that print text (not an attribute's value), by their dotted path; a loop's own items are left out
  const holesOf = (html) => [...new Set([...html.replace(/<[^>]*>/g, '\n').matchAll(/\{\{\s*([A-Za-z_$][\w$]*(?:\.[\w$]+)*)\s*\}\}/g)].map((x) => x[1]))].filter((h) => !loopVars.has(h.split('.')[0]) && !['true', 'false', 'null', '$index'].includes(h));
  const textHoles = holesOf(markup);
  // those of them that stand somewhere outside an element marked lang="gn": a hole printed only inside such an element
  // is Guarani said to be Guarani, whatever its word (Escribir's own sample word can be a word of the title: «peteĩ»)
  const unmarkedHoles = new Set(holesOf(markup.replace(/<([a-z][\w-]*)\b[^>]*\slang="gn"[^>]*>[\s\S]*?<\/\1>/g, '\n')));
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
      /* on the unwritten day: a text hole outside every lang="gn" element whose string holds a word of the title that can only be Guarani */
      const plain = day ? textHoles.filter((h) => { const v = get(out.v, h.split('.')); return unmarkedHoles.has(h) && typeof v === 'string' && day.gn.some((w) => v.includes(w)); }) : [];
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
// ---------- the card where the written path ends names every day too (Main.dc.html) ----------
// Where nothing written is left to do, the callout has no button: it says what was done last and what opens next, and
// offers the notebook and the three practice sections (four doors in one row under «MIENTRAS TANTO»). A learner who
// has finished everything looks at this card for weeks, so it is reckoned like the callout that opens a day: every
// unit of every level, as if the level were written to there and all of it done: to each of its days in turn (a
// unit not complete yet) and whole (its test taken, the next week not written; in the last unit, the level's end).
//   At rest (no mini exam open, no mission of today) no day of the week may be left without its name, the card
//   stays between the week arrows and the week test's node, and its four doors are there. What it gives up for a
//   name is counted: «MIENTRAS TANTO», the name of a week that is whole, the last words of the level's end line
//   («, en la pestaña Examen»), the line that says what opens next.
//   With a review waiting the same card is drawn, and the notebook's door says how much («3 para hoy», «12 hoy»).
//   With the mission of the day sealed today (the last one done; every day is given a mission here) the mission
//   may cost no name: its row is drawn or it is not, and the count of each is said.
//   With a mini exam open and not taken (by the engine's own rule on the level as written to there: the first is
//   open once the tests of the first half of the units are written and the last of them is taken, so from the
//   middle unit whole to the level's end) the gold tile is one more door, and the card has less room. In a level
//   that has lessons no day may be left without its name there either. In a level with nothing written yet the
//   days left unnamed are counted and their weeks are said (brief/BOARDS.md repeats the count).
//   The greeting after days away («¡Volviste!») stands over the same card and keeps all it shows: the names it has
//   no room for are counted and said, not failed (brief/BOARDS.md says why).
if (files.includes('Main.dc.html')) {
  const ctx = makeWindow();
  const logic = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(P, 'Main.dc.html'), 'utf8'))[1];
  try {
    const out = vm.runInContext(`${logic}\n;(function () {
      const C = window.gnCourse;
      const T = C.today(C.now());
      const full = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
      const kind = function () { return { n: 0, head: 0, title: 0, note: 0, cut: 0, rows: 0, drawn: 0, lost: 0, lostIn: [], tallest: 0 }; };
      const res = { ends: 0, units: 0, rest: kind(), mission: kind(), mini: kind(), both: kind(), greet: kind(), greetMini: kind(), reviews: 0, bad: [] };
      const ORIG = {};
      Object.keys(window.__gnCourses).forEach(function (lv) { ORIG[lv] = window.__gnCourses[lv].units; });
      const stub = function (d) { return d && d.grammar ? d : Object.assign({}, d, { grammar: { points: [], compare: { forms: [] }, drill: [], exam: [] }, words: { es: '', words: [] }, skill: null }); };
      const bare = function (d) { return { title: d ? d.title : '' }; };
      /* the level written to day d of unit u (7: the week whole, with its test), and nothing after */
      const writtenTo = function (lv, u, d) {
        window.__gnCourses[lv].units = ORIG[lv].map(function (x) {
          if (x.n < u) return Object.assign({}, x, { days: x.days.map(stub), test: x.test && x.test.length ? x.test : ['stub'] });
          if (x.n === u) return Object.assign({}, x, { days: x.days.map(function (y, j) { return j < Math.min(d, 6) ? stub(y) : bare(y); }), test: d >= 7 ? (x.test && x.test.length ? x.test : ['stub']) : [] });
          return Object.assign({}, x, { days: x.days.map(bare), test: [] });
        });
      };
      const realMission = C.mission;
      C.mission = function (sid, profile) { return realMission.call(C, sid, profile) || { sid: sid, gn: 'x', es: 'x', w: 'otro', place: '' }; };
      /* a mini exam is ready here as soon as the tests of its units are written (the engine also asks that they hold
         questions, which the stand-in tests of this reckoning do not) */
      const realMinis = C.minis;
      C.minis = function (lv) {
        const us = window.__gnCourses[lv || C.level()].units;
        return realMinis.call(C, lv).map(function (x) {
          const written = x.units.length > 0 && x.units.every(function (n) { return us.some(function (y) { return y.n === n && y.test && y.test.length; }); });
          return x.ready || !written ? x : Object.assign({}, x, { ready: true, items: new Array(20).fill('x') });
        });
      };
      const LESSONS = {};
      C.levels().forEach(function (x) { LESSONS[x.level] = x.written > 0; });
      C.ORDER.forEach(function (lv) {
        C.setLevel(lv);
        const units = ORIG[lv].map(function (u) { return u.n; });
        res.units += units.length;
        units.forEach(function (u) {
          for (let d = 1; d <= 7; d++) {
            writtenTo(lv, u, d);
            res.ends += 1;
            const done = {};
            const tests = {};
            C.sessions().forEach(function (s) { if (s.ready) { if (s.kind === 'test') tests[s.id] = { id: s.id, score: 15, of: 20 }; else done[s.id] = full; } });
            /* the mini exams that are open here: every one taken, or the first of them not taken yet */
            const minis = C.minis(lv).filter(function (x) { return x.ready && tests[C.withLevel(lv, function () { return C.sid(x.after, 't'); })]; });
            const end = lv + ' ' + u + (d === 7 ? '' : '.' + d);
            const draw = function (mini, mission, back, waits) {
              const taken = Object.assign({}, tests);
              minis.forEach(function (x, i) { if (!(mini && i === 0)) taken[x.id] = { id: x.id, score: 15, of: 20 }; });
              const sealedId = mission ? C.withLevel(lv, function () { return C.sid(u, Math.min(6, d)); }) : null;
              const state = { level: lv, started: true, plan: { start: C.addDays(T, -30), target: null, pace: 'fit', minutes: 30 }, done: done, tests: taken, exams: {}, mistakes: [], cur: null, typed: [], seen: back ? [C.addDays(T, -4)] : mission ? [C.addDays(T, -1), T] : [C.addDays(T, -1)] };
              if (mission) Object.assign(state, { sealed: { id: sealedId, on: T }, used: { log: [], more: 0 } });
              const app = C.view(state);
              if (waits) app.review = { n: waits, due: waits, size: 16, done: 0, minutes: C.reviewMinutes(waits) };
              const v = new Component({ app: app, go: function () {}, save: function () {} }).renderVals();
              const card = v.card;
              const named = (card.names || []).map(function (n) { return +n.n; });
              const own = card.ownDay || 0;
              const lost = v.nodes.map(function (n, k) { return k < 6 && !n.showLabel && named.indexOf(k + 1) < 0 && own !== k + 1 ? k + 1 : 0; }).filter(Boolean);
              return { card: card, top: parseFloat(card.top), named: named, lost: lost, shape: card.top + ' ' + card.h + ' ' + named.join('') + ' ' + [card.meanHead, card.hasTitle, card.hasNote].join() };
            };
            [false, true].forEach(function (mini) { ['', 'sealed'].forEach(function (mission) { [false, true].forEach(function (back) {
              /* the mission is a day's that was sealed today, so the learner is not back after days away */
              if ((mini && !minis.length) || (mission && back)) return;
              const f = draw(mini, mission, back, 0);
              const card = f.card;
              const where = lv + ' unit ' + u + ', ' + (d === 7 ? 'the week whole' : 'written to day ' + d) + (mission ? ', the mission of the day sealed today' : '') + (mini ? ', a mini exam open' : '') + (back ? ', back after days away' : '');
              const k = res[back ? (mini ? 'greetMini' : 'greet') : mini ? (mission ? 'both' : 'mini') : mission ? 'mission' : 'rest'];
              k.n += 1;
              k.rows += f.named.length;
              k.tallest = Math.max(k.tallest, card.h);
              if (!card.meanHead) k.head += 1;
              if (!card.hasTitle) k.title += 1;
              if (!card.hasNote) k.note += 1;
              if (card.noteCut) k.cut += 1;
              if (card.missionRow) k.drawn += 1;
              if (f.lost.length) { k.lost += f.lost.length; k.lostIn.push(end); }
              /* the doors that are drawn: the four tiles, the gold tile, the mission's row where it is drawn */
              const doors = (card.hasMeanwhile ? 4 : 0) + (card.hasFirst ? 1 : 0) + (card.hasMini ? 1 : 0) + (card.missionRow ? 1 : 0);
              const want = 4 + (mini ? 1 : 0) + (card.missionRow ? 1 : 0);
              if (!card.shut || card.open) res.bad.push(where + ': not the card where the written path ends');
              else if (back !== !!card.back) res.bad.push(where + ': ' + (back ? 'no greeting on the card' : 'a greeting on the card'));
              else if (back && !(card.meanHead && card.hasTitle && card.hasNote)) res.bad.push(where + ': the greeting does not keep all it shows');
              else if (!!mission !== !!card.hasMission || (card.missionRow && !mission)) res.bad.push(where + ': the mission of the day sealed today is ' + (card.hasMission ? 'offered' : 'not offered'));
              else if (doors !== want) res.bad.push(where + ': ' + doors + ' doors are drawn, not ' + want);
              else if (f.top < 52 || f.top + card.h > 404) res.bad.push(where + ': the card runs from ' + f.top + ' to ' + (f.top + card.h) + ', outside 52 to 404');
              else if (f.lost.length && !back && (!mini || LESSONS[lv])) res.bad.push(where + ': no name for day ' + f.lost.join(', '));
              /* with a review waiting the card is the same, and the notebook's door says how much waits */
              if (!mini && !mission && !back) [[0, 'repaso'], [3, '3 para hoy'], [12, '12 hoy']].forEach(function (w) {
                const g = w[0] ? draw(false, '', false, w[0]) : f;
                res.reviews += 1;
                if (g.card.nbLine !== w[1] || g.shape !== f.shape) res.bad.push(where + ', ' + w[0] + ' to review: the door of the notebook says «' + g.card.nbLine + '», not «' + w[1] + '», or the card is another (' + g.shape + ' for ' + f.shape + ')');
              });
            }); }); });
          }
        });
        window.__gnCourses[lv].units = ORIG[lv];
      });
      C.mission = realMission;
      C.minis = realMinis;
      return res;
    })()`, ctx, { filename: 'Main.dc.html' });
    const gave = (k) => `«MIENTRAS TANTO» gives way in ${k.head}, the week's name in ${k.title}, the line that says what opens next in ${k.note} (and the level's end line is cut short in ${k.cut})`;
    const weeks = (k) => (k.lost ? `${k.lost} names left out in ${k.lostIn.length} (${[...new Set(k.lostIn.map((x) => x.replace(/\.\d$/, '')))].join(', ')})` : 'every day named');
    const said = `${out.ends} ends of the written path in the ${out.units} units of the six levels (each unit written to each of its days, and whole). At rest, ${out.rest.n}: every day named, ${out.rest.rows} rows, the tallest card ${out.rest.tallest} px; ${gave(out.rest)}; the notebook's door says what waits in ${out.reviews}. With the mission of a day sealed today, ${out.mission.n}: its row is drawn in ${out.mission.drawn} and costs no name («MIENTRAS TANTO» gives way to it in ${out.mission.head - out.rest.head}, the week's name in ${out.mission.title - out.rest.title}, the last words of the level's end line in ${out.mission.cut - out.rest.cut}, and no line whole: ${out.mission.note - out.rest.note}); in the other ${out.mission.n - out.mission.drawn} the day's own page keeps it. With a mini exam open, ${out.mini.n}: ${weeks(out.mini)}; ${gave(out.mini)}; with the mission as well, ${out.both.n}: its row is drawn in ${out.both.drawn}. The greeting after days away («¡Volviste!») keeps all it shows: ${weeks(out.greet)} of ${out.greet.n}; with a mini exam open, ${weeks(out.greetMini)} of ${out.greetMini.n}`;
    if (out.bad.length) { bad++; console.log(`Main.dc.html [every day named where the written path ends]: ${out.bad.length} states leave a day without its name, or the card is not as it should be:\n  ` + out.bad.slice(0, 16).join('\n  ') + (out.bad.length > 16 ? '\n  …' : '') + `\n  (${said})`); }
    else console.log(`Main.dc.html [every day named where the written path ends]: ok (${said})`);
  } catch (e) {
    bad++;
    console.log(`Main.dc.html [every day named where the written path ends]: THROWS ${e && e.message ? e.message.split('\n')[0] : e}`);
  }
}
console.log(bad ? `\n${bad} problem(s)` : '\nall boards ran');
if (bad) process.exitCode = 1;
