'use strict';
const { Store, Tab, KEY, everyone } = require('./sim.js');
const NOW = Date.parse('2026-12-22T15:00:00Z');
const DAYMS = 864e5;
function plan(start) { return { start: start || '2026-12-15', target: null, pace: 'fit', minutes: 30 }; }
/* a form-1 save as a blind build writes it: a plan, day 1 done, day 2 begun */
function form1(extra) {
  return JSON.stringify(Object.assign({ v: 1, started: true, level: 'A1', plans: {}, plan: plan(), cur: 'a1u01d2', done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, a1u01d2: { g: 1 } }, tests: {}, exams: {}, mistakes: [{ src: 'a1u01d1.c1', wrong: 'x', at: NOW - 3 * DAYMS, step: 0, due: '2026-12-20' }], tp: 0, set: 'day', placement: null, typed: ['mbaeichapa'], profile: { why: ['familia'], work: null, where: [], understand: 1, speak: 0 }, exposure: null }, extra || {}));
}
/* the rich fields a new build's tab can hold beyond form 1 */
function rich(C) {
  const asked = C.asked('a1u02t');
  return {
    voice: false,
    seen: ['2026-12-20', '2026-12-21', '2026-12-22'], seenLate: false,
    used: { log: [{ w: 'familia', d: '2026-12-21' }, { w: 'trabajo', d: '2026-12-22', s: 'a1u01d1' }], more: 0 },
    sealed: { id: 'a1u01d1', on: '2026-12-21' },
    runs: { a1u02t: { ids: asked.ids.slice(), a: asked.ids.map((x, i) => (i < 2 ? 1 : null)), i: 2, left: 900, at: NOW - 1000, p: asked.ids.map(() => 0), r: asked.ids.map(() => '') } },
    done: { a1u01d1: { g: 3, ks: 1, kw: 1, k: 1, r: 1, kq: 5, kc: 4, kn: 4, km: 3, say: 1, kb: 1 }, a1u01d2: { g: 2, ks: 1, kq: 2, kc: 1, kb: 1 } },
    tests: { a1u01t: { id: 'a1u01t', score: 15, of: 20, used: 600, areas: {}, at: NOW - 2 * DAYMS }, a1m1: { id: 'a1m1', score: 30, of: 40, used: 1000, areas: {}, at: NOW - DAYMS } },
    mistakes: [{ src: 'a1u05d1.c1', wrong: 'y', at: NOW - DAYMS, step: 1, due: '2026-12-24', last: 'right' }, { src: 'a1u01d1.c1', wrong: 'x', at: NOW - 3 * DAYMS, step: 0, due: '2026-12-20' }],
    plan: Object.assign(plan(), { from: 1 }),
    typed: ['mbaeichapa', 'pyhareve'],
    tp: 2, cur: 'a1u01d2', set: 'day',
  };
}
function fields(text) { try { return JSON.parse(text); } catch (e) { return null; } }
function brief(text) { const s = fields(text); if (!s) return String(text); return 'v' + s.v + (s.born ? ' born=' + s.born : '') + ' done=' + JSON.stringify(s.done) + ' tests=' + Object.keys(s.tests || {}).join(',') + ' mist=' + (s.mistakes || []).map((m) => m.src + (m.cleared ? '(c)' : '') + ':' + m.step).join(',') + ' typed=' + (s.typed || []).length + ' voice=' + s.voice + ' seen=' + JSON.stringify(s.seen) + ' used=' + JSON.stringify(s.used && s.used.log) + ' sealed=' + JSON.stringify(s.sealed) + ' runs=' + Object.keys(s.runs || {}).join(',') + ' plan.from=' + (s.plan && s.plan.from) + ' cur=' + s.cur + ' tp=' + s.tp + ' set=' + s.set + ' lvl=' + s.level + ' exp=' + JSON.stringify(s.exposure) + ' exams=' + JSON.stringify(Object.keys(s.exams || {})); }
function flags(t) { const v = t.vars(); return 'formAt=' + v.formAt + ' born=' + v.born + ' older=' + v.older + ' later=' + v.later + ' ended=' + v.ended + ' newer=' + !!v.newer + ' before=' + !!v.before + ' lastSaved=' + (v.lastSaved === t.store.save() ? 'stored' : v.lastSaved == null ? 'null' : 'OTHER(v' + (fields(v.lastSaved) || {}).v + ')') + ' mounts=' + t.mounts + ' screen=' + t.state.screen + ' note=' + t.note(); }
module.exports = { Store, Tab, KEY, everyone, NOW, DAYMS, plan, form1, rich, fields, brief, flags };
