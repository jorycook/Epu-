// S8: taps at the same moment on both sides while the NEW tab is in a lesson (each of its taps is sent together with a
// tap on a «lo usé» place in the old page). Looks for the order in which the old page writes a save that it made from
// a state older than the new tab's last save (a step of the day missing in it).
//   node t/s8.js <commit> [first: new|old]
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const first = process.argv[3] || 'new';
const tag = 's8-' + commit + '-' + first;
const { note, lines } = H.logger();
const res = { commit, first, rounds: [], bad: [] };
const KEY = 'epua.v1:/';
(async () => {
  const env = await H.setup(commit, tag);
  try {
    const old = await H.openTab(env, 'old', commit);
    await L.tab(old, 'Progreso');
    await L.tap(old, H.chip('trabajo'), 500);
    const N = await H.openTab(env, 'N', 'new');
    await H.voiceOff(N); await H.closeSheet(N);
    await L.tap(N, H.chip('calle'), 500);
    await L.tab(N, 'Camino');
    const sid = 'a1u01d2';
    await L.tap(N, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
    note('new tab on ' + (await H.scr(N)) + ': ' + (await L.allText(N)).slice(0, 120));
    const realTap = L.tap;
    const names = ['familia', 'WhatsApp'];
    let n = 0; let thrown = null;
    L.tap = async (pg, what, wait, force) => {
      if (pg !== N || thrown) return realTap(pg, what, wait, force);
      const name = names[n++ % names.length];
      const so = (await H.spy(old)).length; const sn = (await H.spy(N)).length;
      const scrBefore = await H.scr(N);
      const a = () => L.control(N, what).tap({ timeout: 6000 });
      const d = first === 'late' ? (n % 8) : 0;
      const b = async () => { if (d) await L.sleep(d); return L.control(old, H.chip(name)).tap({ timeout: 6000 }); };
      await (first === 'new' ? Promise.all([a(), b()]) : Promise.all([b(), a()]));
      await N.waitForTimeout(Math.max(wait || 450, 350));
      const wo = (await H.spy(old)).slice(so).filter((w) => w.k === KEY); const wn = (await H.spy(N)).slice(sn).filter((w) => w.k === KEY);
      if (!wo.length || !wn.length) return;
      const st = P(await H.raw(N)); const mine = P(await H.lastSet(N)); const held = await H.held(N);
      const r = { n, tap: (typeof what === 'string' ? what : J(what)).slice(0, 50), oldAt: wo.map((w) => w.t), newAt: wn.map((w) => w.t), oldAfterNewMs: wo[wo.length - 1].t - wn[wn.length - 1].t, storedForm: st.v, newWroteDone: mine.done[sid], storedDone: st.done[sid], heldDone: (held.done || {})[sid], scr: await H.scr(N), scrBefore };
      r.lacks = H.lacks(held, mine, 'what the new tab wrote').filter((x) => !/place|«lo usé»/.test(x));
      r.voice = held.voice; r.seen = held.seen; r.delay = d;
      const ow = P(await H.lastSet(old)); const hp = H.places(held);
      r.oldMarked = ((ow.exposure || {}).with || []); r.oldLost = r.oldMarked.filter((w) => !hp.some((e) => e.indexOf(w + '@') === 0)); r.oldUnmarkedStill = hp.filter((e) => /@2026-12-21$/.test(e) && r.oldMarked.indexOf(e.split('@')[0]) < 0);
      res.rounds.push(r);
      if (r.lacks.length || held.voice !== false) { r.notice = await H.noticeInfo(N); r.heldPlaces = H.places(held); res.bad.push(r); note('LOSS at tap ' + n + ': ' + J(r)); thrown = r; }
    };
    try {
      await H.grammarLesson(N, sid, 2);
      if (!thrown) await H.wordsLesson(N, sid, 2, false, 1);
    } catch (e) { note('the lesson stopped: ' + String(e.message).slice(0, 300) + ' | new tab on ' + (await H.scr(N)) + ': ' + (await L.allText(N)).slice(0, 200)); res.stoppedLesson = String(e.message).slice(0, 300); }
    L.tap = realTap;
    const both = res.rounds;
    note('double taps: ' + n + '; both sides wrote in ' + both.length + ' of them; the old page wrote AFTER the new tab in ' + both.filter((r) => r.oldAfterNewMs >= 0).length + ' (ms: ' + J(both.map((r) => r.oldAfterNewMs)) + ')');
    note('rounds where a place the old page had just marked is not in what the new tab holds: ' + both.filter((r) => r.oldLost && r.oldLost.length).length + ' ' + J(both.filter((r) => r.oldLost && r.oldLost.length).map((r) => [r.oldAfterNewMs, r.oldLost])) + '; where a place it un-marked is still held: ' + both.filter((r) => r.oldUnmarkedStill && r.oldUnmarkedStill.length).length);
    note('rounds where the stored save ended in form 1: ' + both.filter((r) => r.storedForm === 1).length + '; where what the new tab holds lacks something it wrote: ' + res.bad.length);
    both.filter((r) => r.storedForm === 1).slice(0, 6).forEach((r) => note('   ' + J({ n: r.n, tap: r.tap, ms: r.oldAfterNewMs, newWroteDone: r.newWroteDone, storedDone: r.storedDone, heldDone: r.heldDone, scr: r.scr, lacks: r.lacks })));
    const end = await H.held(N);
    note('at the end the new tab is on ' + (await H.scr(N)) + ' and holds: voice ' + end.voice + ', seen ' + J(end.seen) + ', done ' + J((end.done || {})[sid]) + ', notebook ' + J((end.mistakes || []).map((m) => m.src)) + ', typed ' + (end.typed || []).length + ', log ' + J(H.places(end)) + '; stored form ' + P(await H.raw(N)).v + '; notice ' + J((await H.noticeInfo(N)).text || null));
    res.end = end;
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 300)); res.stopped = String(e.message); }
  await env.close();
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.rounds.length + ' rounds where both wrote, ' + res.bad.length + ' with a loss' + (res.stopped ? ', STOPPED' : ''));
})();
