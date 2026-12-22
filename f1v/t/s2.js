// S2: a learner made by taps in the old build (first run only), an old page left open (on Progreso after a tap, or
// untouched on the week path: `main`), and in the new build a WEEK TEST under way with its clock, a second new tab,
// taps on both sides at the same moment, the test tab hidden and shown, the test finished.
//   node t/s2.js <commit> <progreso|main>
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const where = process.argv[3] || 'progreso';
const tag = 's2-' + commit + '-' + where;
const { note, lines } = H.logger();
const res = { commit, where, checks: [] };
const ok = (cond, what, ev) => { res.checks.push({ ok: !!cond, what }); note((cond ? 'ok   ' : 'FAIL ') + what + (cond ? '' : ' | ' + J(ev === undefined ? '' : ev).slice(0, 1100))); return !!cond; };
const snaps = [];
(async () => {
  const env = await H.setup(commit, tag, { fresh: true });
  let old, N, N2, N3;
  const snapNew = async (pg, label) => { await pg.waitForTimeout(30); const t = await H.lastSet(pg); if (t && !(snaps.length && snaps[snaps.length - 1].text === t)) snaps.push({ who: 'new', label, text: t }); const st = P(await H.raw(pg)) || {}; note('   [new] ' + label + ': it wrote form ' + ((P(t) || {}).v) + '; stored now form ' + st.v + '; on ' + (await H.scr(pg))); };
  const oldChip = async (label) => {
    if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso');
    const c = await H.firstFreeChip(old);
    if (c) await L.tap(old, L.exact(c), 500);
    await old.waitForTimeout(200);
    const t = await H.lastSet(old);
    if (t && !(snaps.length && snaps[snaps.length - 1].text === t)) snaps.push({ who: 'old', label: label + ' (chip ' + c + ')', text: t });
    note('   [old] ' + label + ' (chip ' + c + '): stored now form ' + (P(await H.raw(old)) || {}).v);
    return c;
  };
  const fourTabs = async (pg) => { for (const t of ['Cuaderno', 'Examen', 'Progreso', 'Camino']) await L.tab(pg, t, 500); };
  try {
    const first = await H.openTab(env, 'first run', commit);
    await L.firstRun(first, note);
    const made = await H.raw(first);
    note('the learner as the old build ' + first.__build + ' saved it: ' + String(made).slice(0, 260));
    if (where === 'main') { await first.close(); old = await H.openTab(env, 'old', commit); }
    else { old = first; await oldChip('the old page used once'); }
    note('old page left on ' + (await H.scr(old)) + '; it wrote so far ' + J((await H.spy(old)).length) + ' time(s)');
    const start = await H.raw(old);
    snaps.push({ who: 'old', label: 'the save before the new build', text: start });
    N = await H.openTab(env, 'N', 'new');
    ok((await H.raw(N)) === start && (await H.spyCount(N)) === 0, 'the new build opened: nothing written', await H.spy(N));
    // ---- the week test begun in the new tab ----
    await L.tap(N, { sel: '#gn-stage [aria-label^="Día 7"]' }, 800);
    await L.tap(N, 'Empezar la prueba', 900);
    const list = await L.itemsOf(N, await N.evaluate(() => window.gnCourse.unit(1).test));
    const o0 = await H.spyCount(old);
    for (let i = 0; i < 5; i++) { await H.answerOne(N, list[i], i > 1); await L.tap(N, 'Siguiente', 350); }
    await snapNew(N, 'week test under way: five answered (two wrong)');
    const run0 = (P(await H.lastSet(N)).runs || {}).a1u01t || {};
    note('   the run as the new tab stored it: ' + J(run0).slice(0, 300));
    const sN = await H.spy(N);
    note('   the new tab\'s writes of the save so far (ms between them): ' + J(sN.filter((w) => w.k === 'epua.v1:/').map((w, i, a) => (i ? w.t - a[i - 1].t : 0))));
    const sO = (await H.spy(old)).slice(o0);
    note('   the old page (nobody touched it) wrote meanwhile: ' + J(sO) + '; stored now form ' + P(await H.raw(N)).v);
    ok((await H.scr(N)) === 'Exam', 'the new tab is in its test after the old page heard of its saves' + (sO.length ? ' and wrote form 1 by itself' : ''), { on: await H.scr(N) });
    let n0 = await H.spyCount(N);
    await oldChip('old act 1');
    await N.waitForTimeout(600);
    ok((await H.scr(N)) === 'Exam' && (await H.spyCount(N)) === n0, 'the new tab stays in its week test and writes nothing after a save of the old page', { on: await H.scr(N), wrote: (await H.spy(N)).slice(n0) });
    const hMid = await H.held(N);
    ok((hMid.runs || {}).a1u01t && hMid.runs.a1u01t.i === run0.i, 'the new tab still holds the run at question ' + run0.i, hMid.runs);
    await H.answerOne(N, list[5], true); await L.tap(N, 'Siguiente', 350);
    await snapNew(N, 'a sixth answer');
    const st6 = P(await H.raw(N));
    const run1 = (st6.runs || {}).a1u01t || {};
    ok(st6.v === 2 && run1.i === run0.i + 1, 'the sixth answer stored form 2 with the run one question on (clock kept: ' + J({ used: run1.used, left: run1.left, at: run1.at }) + ')', { form: st6.v, run: J(run1).slice(0, 300) });
    // ---- a second new tab ----
    N2 = await H.openTab(env, 'N2', 'new');
    ok((await H.spyCount(N2)) === 0, 'a second new tab opened: nothing written', await H.spy(N2));
    await oldChip('old act 2');
    await N2.waitForTimeout(500);
    const t0 = await H.raw(N2); const k0 = await H.spyCount(N2);
    await fourTabs(N2);
    ok((await H.raw(N2)) === t0 && (await H.spyCount(N2)) === k0, 'the second new tab visited its four tabs on a save the old page wrote: nothing written', (await H.spy(N2)).slice(k0));
    const n3 = await H.noticeInfo(N2);
    ok(n3.shown && n3.text.includes(H.SAYS) && n3.covers.length === 0, 'the second new tab says «versión vieja» on the week path, covering no control', n3);
    /* taps on both sides at the same moment: a place in N2 and a place in the old page; then the voice in N2 and a place in the old page */
    await L.tab(N2, 'Progreso');
    if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso');
    const cN = (await H.chips(N2)).filter((c) => !/\*$/.test(c));
    const cO = (await H.chips(old)).filter((c) => !/\*$/.test(c));
    note('   free chips: new ' + J(cN) + ' old ' + J(cO));
    const pick = cO.filter((c) => c !== cN[0])[0] || cO[0];
    const both = await Promise.all([L.control(N2, L.exact(cN[0])).tap().then(() => Date.now()), L.control(old, L.exact(pick)).tap().then(() => Date.now())]);
    await N2.waitForTimeout(900);
    const w1 = (await H.spy(N2)).filter((w) => w.k === 'epua.v1:/').slice(-1)[0]; const w2 = (await H.spy(old)).slice(-1)[0];
    note('   both at once (N2 «' + cN[0] + '», old «' + pick + '»): the new tab wrote at ' + (w1 && w1.t) + ', the old page at ' + (w2 && w2.t) + ' (' + (w1 && w2 ? w2.t - w1.t : '?') + ' ms after); stored now form ' + P(await H.raw(N2)).v);
    { const t = await H.lastSet(N2); snaps.push({ who: 'new', label: 'N2 «' + cN[0] + '» at the moment of the old page\'s «' + pick + '»', text: t }); const t2 = await H.lastSet(old); snaps.push({ who: 'old', label: 'old «' + pick + '» at the moment of N2\'s tap', text: t2 }); }
    const hB = await H.held(N2);
    ok(H.places(hB).some((e) => e.startsWith(cN[0].toLowerCase() + '@')) && H.places(hB).some((e) => e.startsWith(pick.toLowerCase() + '@')), 'after taps on both sides at the same moment the new tab holds both places', H.places(hB));
    /* the same with the voice switch (three rounds) */
    await H.voiceOff(N2);
    let voice = false;
    for (let r = 0; r < 3; r++) {
      const c = (await H.chips(old)).filter((x) => !/\*$/.test(x))[0] || (await H.chips(old))[0].replace(/\*$/, '');
      await Promise.all([L.control(N2, { sel: '#gn-stage [role="dialog"] [role="switch"]' }).tap(), L.control(old, L.exact(c)).tap()]);
      voice = !voice;
      await N2.waitForTimeout(500);
      const a = (await H.spy(N2)).filter((w) => w.k === 'epua.v1:/').slice(-1)[0]; const b = (await H.spy(old)).slice(-1)[0];
      note('   round ' + (r + 1) + ': N2 switch + old «' + c + '»: old wrote ' + (a && b ? b.t - a.t : '?') + ' ms after the new tab; stored form ' + P(await H.raw(N2)).v + '; N2 holds voice ' + (await H.held(N2)).voice + ' (wanted ' + voice + '); switch shows ' + (await N2.evaluate(() => { const e = document.querySelector('#gn-stage [role="dialog"] [role="switch"]'); return e ? e.getAttribute('aria-checked') : null; })) + '; N2 on ' + (await H.scr(N2)));
      ok((await H.held(N2)).voice === voice, 'round ' + (r + 1) + ': the voice switch tapped in the new tab at the moment of a save in the old page is held (' + voice + ')', { held: (await H.held(N2)).voice });
    }
    if (voice) { await L.tap(N2, { sel: '#gn-stage [role="dialog"] [role="switch"]' }, 400); voice = false; }
    await snapNew(N2, 'the voice off in N2');
    await H.closeSheet(N2).catch(() => {});
    // ---- the test tab, hidden meanwhile, is shown again and finishes ----
    await H.hide(N); await N.waitForTimeout(200); await H.show(N); await N.waitForTimeout(500);
    ok((await H.scr(N)) === 'Exam', 'the test tab, shown again, is still in its test', { on: await H.scr(N), reads: (await L.allText(N)).slice(0, 200) });
    for (let i = 6; i < list.length; i++) { await H.answerOne(N, list[i], i !== 9); await L.tap(N, i < list.length - 1 ? 'Siguiente' : L.exact('Terminar'), 350); }
    await N.waitForTimeout(700);
    await snapNew(N, 'the week test finished (three wrong)');
    const sT = P(await H.raw(N));
    note('   after the test the new tab is on ' + (await H.scr(N)) + ': ' + (await L.text(N)).slice(0, 160) + ' | stored tests ' + J(sT.tests && sT.tests.a1u01t) + ' runs ' + J(Object.keys(sT.runs || {})) + ' mistakes ' + J((sT.mistakes || []).map((m) => m.src)) + ' voice ' + sT.voice + ' log ' + J(H.places(sT)));
    ok(sT.v === 2 && sT.tests && sT.tests.a1u01t && sT.tests.a1u01t.score === list.length - 3 && sT.voice === false, 'the result is stored in form 2 (' + (list.length - 3) + ' of ' + list.length + '), the voice off', H.sum(sT));
    // ---- every new tab closed, the old page saves last, the new build opened again ----
    await N.close(); await N2.close();
    await oldChip('old act, no new tab alive');
    if (!(await H.firstFreeChip(old))) note('   (the old page has no free chip left)');
    const last = await H.raw(old);
    N3 = await H.openTab(env, 'N3', 'new');
    ok((await H.raw(N3)) === last && (await H.spyCount(N3)) === 0, 'the new build opened again on what the old page stored (form ' + P(last).v + '): nothing written', await H.spy(N3));
    const F = await H.held(N3);
    note('HELD at the end: ' + J(H.sum(F)));
    const lost = [];
    snaps.forEach((x) => { H.lacks(F, P(x.text), x.who + ' «' + x.label + '»').forEach((l) => lost.push(l)); });
    ok(lost.length === 0, 'what the new build holds at the end lacks nothing of ' + snaps.length + ' saves stored on the way', lost);
    ok(F.voice === false && F.tests.a1u01t && (F.mistakes || []).length >= 3, 'voice off, the result and the notebook entries held', H.sum(F));
    await L.tab(N3, 'Cuaderno');
    note('   Cuaderno: ' + (await L.text(N3)).slice(0, 200));
    await L.tab(N3, 'Progreso');
    note('   Progreso line: ' + ((/esta semana \d+ · en total \d+/.exec(await L.text(N3)) || [''])[0]) + '; chips ' + J(await H.chips(N3)) + '; log ' + J(H.places(F)));
    res.final = F;
    if (env.problems.length) note('problems: ' + J(env.problems.slice(0, 6)));
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
  res.snaps = snaps.map((x) => ({ who: x.who, label: x.label, sum: H.sum(P(x.text)) }));
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.checks.filter((c) => c.ok).length + ' ok, ' + res.checks.filter((c) => !c.ok).length + ' failed' + (res.stopped ? ', STOPPED' : ''));
})();
