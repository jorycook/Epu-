/* A random walk over two tabs of this build and one page of a blind November build, with storage events delivered
   late and in pieces. After every round: everything any tab did must be in what this build holds (its progress
   code), no tab of this build may have ended, and this build must have written only inside its own changes. */
const { Store, Tab, KEY, NOW, form1, brief, flags, fields } = require('./lib.js');
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const DAYS = ['a1u01d2', 'a1u01d3', 'a1u01d4', 'a1u01d5', 'a1u02d1', 'a1u02d2'];
const STEPS = [['g', 1], ['g', 2], ['g', 3], ['ks', 1], ['kw', 1], ['k', 1], ['r', 1]];
const SRC_BOTH = ['a1u01d1.c1', 'a1u01d2.c1', 'a1u01d3.c1', 'a1u01d4.c1', 'a1u01d5.c1'];
const SRC_NEW = ['a1u05d1.c1', 'a1u05d2.c1', 'a1u06d1.c1'];
const WORDS = ['che', 'nde', 'jaryi', 'pyhareve', 'jajotopata', 'ko', 'pe', 'amo', 'ha', 'ore', 'kuna', 'mita'];
const PLACES = ['familia', 'trabajo', 'calle', 'whatsapp', 'campo', 'otro'];
function run(seed, oldBuild, opts) {
  opts = opts || {};
  const R = rng(seed); const pick = (a) => a[Math.floor(R() * a.length)];
  const st = new Store();
  st.set(KEY, form1());
  const O = new Tab(st, oldBuild, 'O', { now: NOW });
  O.tap((t) => t.h.go(pick(['Teach', 'Progress', 'Notebook', 'ExamTab'])));
  const Ns = [new Tab(st, 'land', 'N1', { now: NOW })];
  if (opts.two) Ns.push(new Tab(st, 'land', 'N2', { now: NOW }));
  const truth = { steps: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 1 } }, later: {}, typed: new Set(['mbaeichapa']), miss: new Set(['a1u01d1.c1']), voice: true, used: new Set(), tests: new Set() };
  const trail = [];
  const bad = [];
  const act = (t) => {
    const isN = t.modern;
    const kind = pick(isN ? ['step', 'step', 'miss', 'typed', 'go', 'voice', 'used', 'later', 'mini', 'review'] : ['step', 'step', 'miss', 'typed', 'go', 'chip', 'review', 'test']);
    const w0 = st.log.length;
    if (kind === 'step') {
      const id = pick(DAYS); const [p, n] = pick(STEPS);
      t.tap((x) => { x.h.save({ cur: id }); x.h.save({ prog: { [p]: n } }); });
      /* the engine puts the step on the session in use, which is the one picked */
      const on = t.state.cur;
      if (t.state.done[on] && t.state.done[on][p] >= n) { truth.steps[on] = truth.steps[on] || {}; truth.steps[on][p] = Math.max(truth.steps[on][p] || 0, n); }
      trail.push(t.name + ' step ' + on + ' ' + p + n);
    } else if (kind === 'later') {
      const id = pick(DAYS);
      t.tap((x) => { x.h.save({ cur: id }); x.h.save({ prog: { ks: 1, kq: 3, kc: 2 } }); });
      const on = t.state.cur;
      if (t.state.done[on] && t.state.done[on].kq >= 3) { truth.later[on] = { kq: 3, kc: 2 }; truth.steps[on] = truth.steps[on] || {}; truth.steps[on].ks = 1; }
      trail.push(t.name + ' later ' + on);
    } else if (kind === 'miss') {
      const src = pick(isN && R() < 0.4 ? SRC_NEW : SRC_BOTH);
      t.tap((x) => x.h.miss({ src, wrong: 'w' + Math.floor(R() * 9) }));
      if (t.state.mistakes.some((m) => m.src === src)) truth.miss.add(src);
      trail.push(t.name + ' miss ' + src);
    } else if (kind === 'review') {
      const m = pick(t.state.mistakes.length ? t.state.mistakes : [null]);
      if (m) { t.tap((x) => x.h.reviewed(m.src, R() < 0.7)); trail.push(t.name + ' review ' + m.src); }
    } else if (kind === 'typed') {
      const w = pick(WORDS);
      t.tap((x) => x.h.save({ typed: [w] }));
      if (t.state.typed.indexOf(w) >= 0) truth.typed.add(w);
      trail.push(t.name + ' typed ' + w);
    } else if (kind === 'go') {
      const to = pick(['Main', 'Teach', 'Progress', 'Notebook', 'Today', 'Words', 'ExamTab']);
      t.tap((x) => x.h.go(to));
      trail.push(t.name + ' go ' + to);
    } else if (kind === 'voice') {
      const v = !(t.state.voice !== false);   /* the switch as this tab shows it, flipped */
      t.tap((x) => x.h.save({ voice: v }));
      if (t.state.voice === v && t.mounts === 1) truth.voice = v;
      trail.push(t.name + ' voice ' + v);
    } else if (kind === 'used') {
      const w = pick(PLACES);
      t.tap((x) => x.h.save({ used: { w } }));
      if (t.state.used && t.state.used.log.some((e) => e.w === w)) truth.used.add(w);
      trail.push(t.name + ' used ' + w);
    } else if (kind === 'chip') {
      const w = pick(PLACES);
      const week = '2026-12-21';
      const had = (t.state.exposure && t.state.exposure.week === week ? t.state.exposure.with : []);
      if (had.indexOf(w) < 0) { t.tap((x) => x.h.save({ exposure: { week, with: had.concat(w) } })); truth.used.add(w); trail.push(t.name + ' chip ' + w); }
    } else if (kind === 'mini') {
      t.tap((x) => x.h.save({ result: { id: 'a1m1', score: 20 + Math.floor(R() * 10), of: 40, used: 900, areas: {}, at: NOW + trail.length } }));
      if (t.state.tests.a1m1) truth.tests.add('a1m1');
      trail.push(t.name + ' mini');
    } else if (kind === 'test') {
      const id = pick(['a1u01t', 'a1u02t']);
      t.tap((x) => x.h.save({ result: { id, score: 10 + Math.floor(R() * 10), of: 20, used: 600, areas: {}, at: NOW + trail.length } }));
      if (t.state.tests[id]) truth.tests.add(id);
      trail.push(t.name + ' test ' + id);
    }
    return w0;
  };
  const check = (when) => {
    Ns.forEach((n) => { if (n.mounts !== 1 || n.vars().ended) bad.push(when + ': ' + n.name + ' ended/remounted (' + flags(n) + ')'); });
    const n = Ns[0];
    const held = fields(Buffer.from(n.kit.exportProgress().replace(/^EPUA1:/, ''), 'base64').toString('utf8'));
    const done = held.done || {};
    Object.keys(truth.steps).forEach((id) => Object.keys(truth.steps[id]).forEach((p) => { if (!((done[id] || {})[p] >= truth.steps[id][p])) bad.push(when + ': step ' + id + '.' + p + ' ' + truth.steps[id][p] + ' is not held (' + JSON.stringify(done[id]) + ')'); }));
    Object.keys(truth.later).forEach((id) => { if (!((done[id] || {}).kq >= 3)) bad.push(when + ': later steps of ' + id + ' are not held (' + JSON.stringify(done[id]) + ')'); });
    truth.typed.forEach((w) => { if ((held.typed || []).indexOf(w) < 0) bad.push(when + ': word ' + w + ' is not held'); });
    truth.miss.forEach((s) => { if (!(held.mistakes || []).some((m) => m.src === s)) bad.push(when + ': mistake ' + s + ' is not held'); });
    truth.tests.forEach((id) => { if (!(held.tests || {})[id]) bad.push(when + ': result ' + id + ' is not held'); });
    if ((held.voice !== false) !== truth.voice) bad.push(when + ': voice is ' + held.voice + ', was set ' + truth.voice);
    truth.used.forEach((w) => { if (!((held.used || {}).log || []).some((e) => e.w === w)) bad.push(when + ': place ' + w + ' is not in the log'); });
  };
  for (let round = 0; round < (opts.rounds || 40) && !bad.length; round++) {
    const t = pick([O].concat(Ns, Ns));
    /* some tabs hear before, some do not */
    [O].concat(Ns).forEach((x) => { if (R() < 0.5) { const w = st.log.length; x.hear(R() < 0.3 ? 1 : undefined); if (x.modern && st.writes(w).some((e) => e.by === x.name)) bad.push('round ' + round + ': ' + x.name + ' wrote while it only heard'); } });
    act(t);
    if (R() < 0.35) {
      /* settle: everybody hears everything, then the truth must be held */
      for (let k = 0; k < 6; k++) [O].concat(Ns).forEach((x) => { const w = st.log.length; x.hear(); if (x.modern && st.writes(w).some((e) => e.by === x.name)) bad.push('round ' + round + ': ' + x.name + ' wrote while it only heard'); });
      check('round ' + round);
    }
  }
  return { bad, trail, st, O, Ns };
}
module.exports = { run };
if (require.main === module) {
  let fails = 0;
  const builds = ['d0aaaa3', 'f8b610e'];
  const from = +process.argv[2] || 1; const to = +process.argv[3] || 150;
  for (let seed = from; seed <= to; seed++) {
    for (const b of builds) for (const two of [false, true]) {
      let r;
      try { r = run(seed, b, { two }); } catch (e) { console.log('seed', seed, b, two, 'THREW', e && e.stack.split('\n').slice(0, 4).join(' | ')); fails++; continue; }
      if (r.bad.length) { fails++; if (fails <= 12) console.log('seed', seed, b, two ? 'two tabs' : 'one tab', '\n   ' + r.bad.slice(0, 4).join('\n   ') + '\n   trail: ' + r.trail.slice(-14).join(' · ')); }
    }
  }
  console.log('runs with a broken rule:', fails);
}
