/* R5: two or three tabs of ONE build, storage events late and in pieces, some lost (a frozen tab), tabs shown again.
   The same walk for this build (land) and for the build before the repair (docs): what is stored and what each tab
   holds must be the same after every round. A difference is a change of behaviour between tabs of this build. */
const { Store, Tab, KEY, NOW, form1, fields, flags } = require('./lib.js');
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const DAYS = ['a1u01d2', 'a1u01d3', 'a1u01d4', 'a1u02d1'];
const STEPS = [['g', 1], ['g', 2], ['g', 3], ['ks', 1], ['kw', 1], ['k', 1], ['r', 1], ['kq', 3], ['kc', 2]];
const SRC = ['a1u01d1.c1', 'a1u01d2.c1', 'a1u01d3.c1', 'a1u05d1.c1'];
const WORDS = ['che', 'nde', 'jaryi', 'pyhareve', 'ko', 'pe'];
const CODE = 'EPUA1:' + Buffer.from(JSON.stringify({ v: 1, started: true, level: 'A1', plan: { start: '2026-12-01', target: null, pace: 'fit', minutes: 15 }, done: { a1u01d1: { g: 1 } } })).toString('base64');
function walk(seed, build, n, rounds) {
  const R = rng(seed); const pick = (a) => a[Math.floor(R() * a.length)];
  const st = new Store();
  st.set(KEY, form1());
  const tabs = []; for (let i = 0; i < n; i++) tabs.push(new Tab(st, build, 'T' + i, { now: NOW }));
  const trace = [];
  const snap = (what) => trace.push(what + ' || ' + (st.save() || 'null').replace(/"born":\d+,?/, '').replace(/"at":\d+/g, '"at":0') + ' || ' + tabs.map((t) => { const v = t.vars(); return t.mounts + (v.ended ? 'E' : '') + (v.later ? 'L' : '') + (v.newer ? 'n' : '') + (v.before ? 'b' : '') + ':' + t.state.screen + ':' + Object.keys(t.state.done || {}).length + ':' + (t.state.typed || []).length + ':' + (t.state.mistakes || []).length + ':' + (t.state.voice !== false ? 1 : 0); }).join(' '));
  for (let r = 0; r < rounds; r++) {
    const t = pick(tabs);
    tabs.forEach((x) => { const p = R(); if (p < 0.4) x.hear(R() < 0.4 ? 1 : undefined); else if (p < 0.47) { x.deaf(); } else if (p < 0.55) x.show(); });
    const k = pick(['step', 'step', 'miss', 'typed', 'go', 'voice', 'review', 'erase', 'paste', 'undo', 'keep', 'show', 'catch']);
    let what = t.name + ' ' + k;
    if (k === 'step') { const id = pick(DAYS); const [p, m] = pick(STEPS); t.tap((x) => { x.h.save({ cur: id }); x.h.save({ prog: { [p]: m } }); }); what += ' ' + id + p + m; }
    else if (k === 'miss') { const src = pick(SRC); t.tap((x) => x.h.miss({ src, wrong: 'w' })); what += ' ' + src; }
    else if (k === 'typed') { const w = pick(WORDS); t.tap((x) => x.h.save({ typed: [w] })); what += ' ' + w; }
    else if (k === 'go') { const to = pick(['Main', 'Teach', 'Progress', 'Notebook', 'Today']); t.tap((x) => x.h.go(to)); what += ' ' + to; }
    else if (k === 'voice') { const v = !(t.state.voice !== false); t.tap((x) => x.h.save({ voice: v })); }
    else if (k === 'review') { const m = pick(t.state.mistakes && t.state.mistakes.length ? t.state.mistakes : [null]); if (m) t.tap((x) => x.h.reviewed(m.src, R() < 0.7)); }
    else if (k === 'erase') { if (R() < 0.25) t.tap((x) => x.kit.erase()); else what += ' (skipped)'; }
    else if (k === 'paste') { if (R() < 0.25) t.tap((x) => x.kit.importProgress(CODE)); else what += ' (skipped)'; }
    else if (k === 'undo') { if (t.kit.pasted()) t.tap((x) => x.kit.undoPaste()); else what += ' (none)'; }
    else if (k === 'keep') { if (t.kit.pasted()) t.tap((x) => x.kit.keepPaste()); else what += ' (none)'; }
    else if (k === 'show') t.show();
    else if (k === 'catch') { t.catchUp(); t.render(); t.tick(); }
    snap(what);
  }
  return trace;
}
let diffs = 0;
const from = +process.argv[2] || 1, to = +process.argv[3] || 120;
for (let seed = from; seed <= to; seed++) for (const n of [2, 3]) {
  let a, b;
  try { a = walk(seed, 'land', n, 45); b = walk(seed, 'docs', n, 45); } catch (e) { console.log('seed', seed, n, 'THREW', e.stack.split('\n').slice(0, 3).join(' | ')); diffs++; continue; }
  const i = a.findIndex((x, j) => x !== b[j]);
  if (i >= 0) { diffs++; if (diffs <= 6) { console.log('seed', seed, 'tabs', n, 'first difference at round', i, '\n  before: ' + (a[i - 1] || '').slice(0, 60), '\n  land: ' + a[i].split(' || ')[0] + ' || …' + a[i].split(' || ')[2] + '\n  docs: ' + b[i].split(' || ')[0] + ' || …' + b[i].split(' || ')[2]); const sa = a[i].split(' || ')[1], sb = b[i].split(' || ')[1]; if (sa !== sb) { let p = 0; while (p < sa.length && sa[p] === sb[p]) p++; console.log('  stored differs at char', p, '\n    land: …' + sa.slice(Math.max(0, p - 60), p + 100), '\n    docs: …' + sb.slice(Math.max(0, p - 60), p + 100)); } } }
}
console.log('walks that differ between this build and the build before the repair:', diffs);
