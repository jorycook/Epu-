// S1: a page of a blind old build left open (in a lesson / on Progreso / on Cuaderno) and tabs of the new build,
// used in turn. Everything by taps. At the end: what the new build holds (its progress code) against every save
// either side stored on the way.
//   node t/s1.js <commit> <lesson|progreso|cuaderno>
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const where = process.argv[3] || 'lesson';
const tag = 's1-' + commit + '-' + where;
const { note, lines } = H.logger();
const findings = [];
const bad = (id, what, ev) => { findings.push({ id, what, ev }); note('!!! ' + id + ': ' + what + (ev ? ' | ' + J(ev).slice(0, 1200) : '')); };
const snaps = [];
const res = { commit, where, checks: [] };
const ok = (cond, what, ev) => { res.checks.push({ ok: !!cond, what }); note((cond ? 'ok   ' : 'FAIL ') + what + (cond ? '' : ' | ' + J(ev || '').slice(0, 900))); if (!cond) findings.push({ id: 'CHECK', what, ev }); return !!cond; };

(async () => {
  const env = await H.setup(commit, tag);
  let old, N, N2, N3;
  const snapNew = async (pg, label) => { await pg.waitForTimeout(30); const t = await H.lastSet(pg); if (t && !(snaps.length && snaps[snaps.length - 1].text === t)) { snaps.push({ who: 'new', label, text: t }); } const st = P(await H.raw(pg)) || {}; note('   [new] ' + label + ': it wrote form ' + ((P(t) || {}).v) + '; stored now form ' + st.v + '; on ' + (await H.scr(pg))); };
  const snapOld = async (label) => { await old.waitForTimeout(250); const t = await H.lastSet(old); if (t && !(snaps.length && snaps[snaps.length - 1].text === t)) snaps.push({ who: 'old', label, text: t }); const st = P(await H.raw(old)) || {}; note('   [old] ' + label + ': stored now form ' + st.v + ' (' + (await H.raw(old)).length + '); old page on ' + (await H.scr(old))); };
  const quietCheck = async (pg, name, fn) => { const n0 = await H.spyCount(pg); const t0 = await H.raw(pg); await fn(); await pg.waitForTimeout(500); const n1 = await H.spyCount(pg); const t1 = await H.raw(pg); ok(n1 === n0 && t1 === t0, name + ': the new tab wrote nothing (' + (n1 - n0) + ' writes; stored text the same: ' + (t1 === t0) + ')', (await H.spy(pg)).slice(n0)); };
  const fourTabs = async (pg) => { for (const t of ['Cuaderno', 'Examen', 'Progreso', 'Camino']) await L.tab(pg, t, 500); };
  /* the old page's own acts, one save each */
  let oldDrill = null; let oldStep = 0;
  const oldAct = async (label) => {
    const before = await H.raw(old);
    try {
      if (where === 'lesson') {
        const sid = 'a1u01d2';
        if (oldStep === 0) {
          for (let i = 0; i < 8 && (await H.scr(old)) === 'Teach'; i++) { if (await L.canTap(old, L.exact('Comparar'))) await L.tap(old, L.exact('Comparar'), 700); else await L.tap(old, 'Siguiente:', 600); }
          const cmp = await old.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
          await L.tap(old, L.exact(cmp.options[cmp.answer - 1]), 400);
          await L.tap(old, 'A la práctica', 700);
          oldDrill = await L.itemsOf(old, await old.evaluate((id) => window.gnCourse.day(id).grammar.drill, sid));
          await L.answerOne(old, oldDrill[0], false);
          await L.tap(old, 'Respondé', 450);
        } else if (oldStep === 1) {
          await L.tap(old, oldDrill.length > 1 ? 'Siguiente' : 'Terminar la práctica', 600);
          for (let i = 1; i < oldDrill.length; i++) { await L.answerOne(old, oldDrill[i], true); await L.tap(old, 'Respondé', 450); await L.tap(old, i < oldDrill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600); }
        } else if (oldStep === 2) {
          await L.tap(old, L.exact('Al examen'), 700);
          const exam = await L.itemsOf(old, await old.evaluate((id) => window.gnCourse.day(id).grammar.exam, sid));
          for (let i = 0; i < exam.length; i++) { await L.answerOne(old, exam[i], i !== 1); await L.tap(old, i < exam.length - 1 ? 'Siguiente' : L.exact('Terminar'), 500); }
          await L.tap(old, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
        } else {
          /* the lesson is over: the old page is on the day's page; its words lesson's first page, then on to Progreso's chips */
          if ((await H.scr(old)) !== 'Progress') { if (await L.canTap(old, { aria: 'Volver al camino de la semana' })) await L.tap(old, { aria: 'Volver al camino de la semana' }, 600); await L.tab(old, 'Progreso'); }
          const c = await H.firstFreeChip(old);
          if (c) await L.tap(old, L.exact(c), 600);
          label += ' (chip ' + c + ')';
        }
      } else if (where === 'progreso') {
        if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso');
        const c = await H.firstFreeChip(old);
        if (c) await L.tap(old, L.exact(c), 600);
        label += ' (chip ' + c + ')';
      } else {
        /* cuaderno: the review, one answer per act; when it is over, the chips */
        if (oldStep === 0) {
          const due = await old.evaluate(() => { const C = window.gnCourse; const s = JSON.parse(localStorage.getItem('epua.v1:/')); return C.due(s.mistakes.filter((m) => C.levelOf(m.src) === 'A1'), C.now()).map((m) => m.src); });
          await L.tap(old, 'Repasar ahora', 700);
          oldDrill = await L.itemsOf(old, due);
        }
        if (oldDrill && oldStep < oldDrill.length) {
          const it = oldDrill[oldStep];
          await L.answerOne(old, it, oldStep !== 1, true);
          if (it.kind === 'build') await L.tap(old, 'Comprobar', 400);
          await old.waitForTimeout(300);
          await L.tap(old, oldStep < oldDrill.length - 1 ? 'Siguiente' : 'Listo', 500);
          label += ' (review answer ' + (oldStep + 1) + ' of ' + oldDrill.length + ': ' + it.id + ')';
        } else {
          if (await L.canTap(old, 'Volver al cuaderno')) await L.tap(old, 'Volver al cuaderno', 600);
          await L.tab(old, 'Progreso');
          const c = await H.firstFreeChip(old);
          if (c) await L.tap(old, L.exact(c), 600);
          label += ' (chip ' + c + ')';
        }
      }
    } catch (e) { note('   [old] act ' + oldStep + ' FAILED: ' + e.message + ' ' + J(e.controls || []).slice(0, 300)); }
    oldStep += 1;
    await snapOld(label);
    return (await H.raw(old)) !== before;
  };
  try {
    old = await H.openTab(env, 'old', commit);
    if (where === 'lesson') { await L.tap(old, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700); await L.tap(old, 'Empezar con la regla', 700); }
    else if (where === 'progreso') await L.tab(old, 'Progreso');
    else await L.tab(old, 'Cuaderno');
    note('old page ' + old.__build + ' left on ' + (await H.scr(old)) + '; it wrote so far: ' + J(await H.spy(old)));
    const start = await H.raw(old);
    res.start = start;

    // ---- A: the new build opened on the old build's save (an ordinary update) ----
    N = await H.openTab(env, 'N', 'new');
    ok((await H.raw(N)) === start && (await H.spyCount(N)) === 0, 'A the new build opened on the form-1 save: nothing written', await H.spy(N));
    await quietCheck(N, 'A the four tabs visited', () => fourTabs(N));
    ok(!(await H.notice(N)), 'A no «versión vieja» notice on an ordinary opening (no copy yet)');
    const held0 = await H.held(N);
    snaps.push({ who: 'old', label: 'the save the old build left', text: start });

    // ---- B: the voice off in the new tab; its sheet stays open ----
    await H.voiceOff(N);
    await snapNew(N, 'voice off');
    await N.waitForTimeout(900);
    const echo = P(await H.raw(N));
    const sw = await N.evaluate(() => { const e = document.querySelector('#gn-stage [role="dialog"] [role="switch"]'); return e ? e.getAttribute('aria-checked') : null; });
    note('   a second after the voice was turned off: stored form ' + echo.v + ' (voice ' + echo.voice + '); old page wrote: ' + J(await H.spy(old)));
    ok((await H.scr(N)) === 'Progress' && sw === 'false', 'B the new tab stays on its open sheet with the switch off after the old page heard of the save', { screen: await H.scr(N), sw });
    await H.closeSheet(N).catch((e) => note('   no sheet to close: ' + e.message));
    // ---- C: a place marked ----
    await L.tap(N, H.chip('calle'), 600);
    await snapNew(N, '«lo usé» calle');
    await L.tab(N, 'Camino');
    const n1 = await H.noticeInfo(N);
    note('   on the week path the notice: ' + J(n1));
    res.noticeAfterEcho = n1;
    if (echo.v === 1) ok(n1.shown && n1.text.includes(H.SAYS), 'C the notice is on the week path after this tab read a save the old page wrote over', n1);
    if (n1.shown) ok(n1.covers.length === 0, 'C the notice covers no control', n1);

    // ---- D: day 2 in the new tab: the rule whole (first drill item wrong), the words lesson to its writing ----
    const sid = 'a1u01d2';
    await L.tap(N, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
    await H.grammarLesson(N, sid, true);
    await snapNew(N, 'the rule of day 2 whole');
    const wrote = await H.wordsLesson(N, sid, 2, true, 1);
    await snapNew(N, 'the words lesson: the round (1 wrong), 2 words written ' + J(wrote));
    const inLesson = await H.scr(N);
    const sD = P(await H.lastSet(N));
    note('   new tab is left on ' + inLesson + '; it stored done ' + J(sD.done) + ' typed ' + J(sD.typed) + ' seen ' + J(sD.seen) + ' sealed ' + J(sD.sealed));

    // ---- E: the old page goes on (three saves); the new tab stands in its lesson ----
    for (let k = 0; k < 3; k++) {
      const n0 = await H.spyCount(N);
      const did = await oldAct('old act ' + (k + 1));
      await N.waitForTimeout(500);
      ok((await H.scr(N)) === inLesson, 'E' + (k + 1) + ' the new tab stays on ' + inLesson + ' after the old page ' + (did ? 'saved' : 'acted (it stored nothing new)'), { on: await H.scr(N), reads: (await L.allText(N)).slice(0, 200) });
      ok((await H.spyCount(N)) === n0, 'E' + (k + 1) + ' the new tab wrote nothing by hearing', (await H.spy(N)).slice(n0));
    }
    // ---- F: the new tab writes its third word ----
    try {
      const list = await H.spellList(N, sid);
      await L.tap(N, (await H.shows(N, 'Siguiente: la pregunta')) ? 'Siguiente: la pregunta' : 'Siguiente:', 600);
      const on = await L.text(N);
      const w = list.filter((x) => on.includes(x.gn) && !wrote.includes(x.gn)).sort((a, b) => b.gn.length - a.gn.length)[0];
      if (w && (await H.shows(N, 'Escribí la palabra primero'))) { await H.spellOne(N, w); wrote.push(w.gn); }
      await snapNew(N, 'a third word written ' + J(wrote));
    } catch (e) { note('   F failed: ' + e.message + ' ' + J(e.controls || []).slice(0, 300)); }
    const sF = P(await H.raw(N));
    ok(sF.v === 2, 'F the new tab\'s next change stored form 2', H.sum(sF));
    // ---- G: back on the week path: the notice, closed ----
    if (await L.canTap(N, { aria: 'Cerrar la lección' })) await L.tap(N, { aria: 'Cerrar la lección' }, 700);
    if (await L.canTap(N, { aria: 'Volver al camino de la semana' })) await L.tap(N, { aria: 'Volver al camino de la semana' }, 700);
    const n2 = await H.noticeInfo(N);
    ok(n2.shown && n2.text.includes(H.SAYS) && n2.covers.length === 0, 'G on the week path the notice is shown and covers no control', n2);
    await N.screenshot({ path: H.ROOT + '/out/' + tag + '-notice.png' });
    if (n2.shown) { await H.closeNotice(N).catch((e) => note('   close failed ' + e.message)); ok(!(await H.noticeInfo(N)).shown, 'G the notice can be closed'); }

    // ---- H: a week test under way in the new tab (week 2), the old page saves, the test goes on ----
    try {
      await L.tap(N, { sel: '#gn-stage a[href="WeekTest.dc.html"]' }, 800);
      note('   the week test page (taken before): ' + J(await L.controls(N)).slice(0, 400) + ' | ' + (await L.text(N)).slice(0, 200));
      await L.tap(N, /Empezar la prueba|de nuevo|otra vez|Repetir|Hacerla/, 900);
      if ((await H.scr(N)) !== 'Exam') { note('   after that tap on ' + (await H.scr(N)) + ': ' + J(await L.controls(N)).slice(0, 400)); await L.tap(N, /Empezar la prueba|Empezar/, 900); }
      const ids = await N.evaluate(() => window.gnCourse.unit(1).test);
      const list = await L.itemsOf(N, ids);
      for (let i = 0; i < 5; i++) { await H.answerOne(N, list[i], i > 1); await L.tap(N, 'Siguiente', 350); }
      await snapNew(N, 'week test 1 again, under way: five answered (two wrong)');
      const run0 = (P(await H.lastSet(N)).runs || {}).a1u01t;
      note('   the run as stored: ' + J(run0).slice(0, 400));
      const n0 = await H.spyCount(N);
      await oldAct('old act 4');
      await N.waitForTimeout(600);
      ok((await H.scr(N)) === 'Exam' && (await H.spyCount(N)) === n0, 'H the new tab stays in its week test and writes nothing after the old page saved', { on: await H.scr(N), wrote: (await H.spy(N)).slice(n0) });
      await H.answerOne(N, list[5], true); await L.tap(N, 'Siguiente', 350);
      await snapNew(N, 'week test 2: a sixth answer');
      const run1 = (P(await H.raw(N)).runs || {}).a1u01t || {};
      ok(P(await H.raw(N)).v === 2 && run1.i >= 6, 'H the sixth answer stored form 2 with the run at question 6+', { form: P(await H.raw(N)).v, run: J(run1).slice(0, 300) });
      res.listH = list.length;
      // a second new tab while the first stands in the test; the old page saves; fast alternation
      N2 = await H.openTab(env, 'N2', 'new');
      ok((await H.spyCount(N2)) === 0, 'H a second new tab opened: nothing written', await H.spy(N2));
      await oldAct('old act 5');
      await N2.waitForTimeout(500);
      await quietCheck(N2, 'H the second new tab, four tabs visited on a save the old page wrote', () => fourTabs(N2));
      const n3 = await H.noticeInfo(N2);
      ok(n3.shown && n3.text.includes(H.SAYS), 'H the second new tab says «versión vieja» on the week path (it heard the old page\'s save)', n3);
      /* a place in N2 and an act in the old page at the same moment */
      await L.tab(N2, 'Progreso');
      const c2 = await H.firstFreeChip(N2);
      const both = await Promise.all([c2 ? L.tap(N2, L.exact(c2), 50).then(() => 'tapped ' + c2, (e) => 'failed ' + e.message) : 'no chip', oldAct('old act 6, at the moment of a tap in N2')]);
      await N2.waitForTimeout(700);
      await snapNew(N2, 'N2 «lo usé» ' + c2 + ' at the moment of the old page\'s act');
      note('   both at once: ' + J(both) + '; old spy tail ' + J((await H.spy(old)).slice(-2)) + '; N2 spy tail ' + J((await H.spy(N2)).slice(-3)));
      /* N (in the test, was hidden behind) is shown again and answers on */
      await H.hide(N); await N.waitForTimeout(200); await H.show(N); await N.waitForTimeout(500);
      ok((await H.scr(N)) === 'Exam', 'H the first new tab, shown again, is still in its test', { on: await H.scr(N) });
      for (let i = 6; i < list.length; i++) { await H.answerOne(N, list[i], i !== 9); await L.tap(N, i < list.length - 1 ? 'Siguiente' : L.exact('Terminar'), 350); }
      await N.waitForTimeout(600);
      await snapNew(N, 'week test 2 finished');
      note('   after the test N is on ' + (await H.scr(N)) + ': ' + (await L.text(N)).slice(0, 200));
    } catch (e) { note('   H STOPPED: ' + e.message + ' ' + J(e.controls || []).slice(0, 400)); res.hStopped = e.message; }

    // ---- I: a part of the level exam handed in in the new tab (a new sitting), then the old page saves ----
    try {
      if ((await H.scr(N)) !== 'Main') { if (await L.canTap(N, { sel: '#gn-stage a[href="Main.dc.html"]' })) await L.tap(N, { sel: '#gn-stage a[href="Main.dc.html"]' }, 700); if ((await H.scr(N)) !== 'Main') await L.tab(N, 'Camino'); }
      await L.tab(N, 'Examen');
      await L.tap(N, /Empezar de nuevo|Empezar el examen|Seguir/, 800);
      note('   level exam: on ' + (await H.scr(N)) + ' ' + J(await L.controls(N)).slice(0, 300));
      await L.tap(N, /Empezar la parte 1/, 700);
      const P1 = await N.evaluate(() => { const C = window.gnCourse; const t = window.__gnExtra['exam-a1'].parts.P1.tasks; const out = []; t.forEach((x) => (x.items || []).forEach((it) => out.push({ id: it.id, answer: it.answer, options: it.options.map((o) => C.plain(o)) }))); return out; });
      for (let i = 0; i < P1.length; i++) { const it = P1[i]; const k = i === 0 ? (it.answer % it.options.length) + 1 : it.answer; await L.tap(N, new RegExp('^\\s*' + k + '\\s*' + L.esc(it.options[k - 1]) + '\\s*$'), 300); await L.tap(N, i < P1.length - 1 ? L.exact('Siguiente') : L.exact('Hoja de respuestas'), 400); }
      await L.tap(N, L.exact('Entregar'), 800);
      await snapNew(N, 'level exam: a new sitting, part 1 handed in');
      const e1 = P(await H.lastSet(N)).exams.A1;
      note('   stored exam: ' + J({ partial: e1.partial, done: e1.done, at: e1.at, started: e1.started, parts: e1.parts }));
      const onI = await H.scr(N);
      const n0 = await H.spyCount(N);
      await oldAct('old act 7 (after part 1 of the level exam)');
      await N.waitForTimeout(500);
      ok((await H.scr(N)) === onI && (await H.spyCount(N)) === n0, 'I the new tab stays on ' + onI + ' and writes nothing after the old page saved', { on: await H.scr(N) });
      const hI = await H.held(N);
      ok(hI.exams && hI.exams.A1 && hI.exams.A1.at === e1.at && (hI.exams.A1.done || []).includes('P1'), 'I the new tab still holds the sitting with part 1 handed in', hI.exams);
    } catch (e) { note('   I STOPPED: ' + e.message + ' ' + J(e.controls || []).slice(0, 400)); res.iStopped = e.message; }

    // ---- J: every tab of the new build closed; the old page saves last; the new build opened again ----
    const heldN = await H.held(N).catch(() => null);
    await N.close().catch(() => {});
    if (N2) await N2.close().catch(() => {});
    await oldAct('old act 8, no tab of the new build alive');
    const last = await H.raw(old);
    N3 = await H.openTab(env, 'N3', 'new');
    ok((await H.raw(N3)) === last && (await H.spyCount(N3)) === 0, 'J the new build opened again on the old page\'s save (form ' + (P(last) || {}).v + '): nothing written', await H.spy(N3));
    const n4 = await H.noticeInfo(N3);
    ok(n4.shown && n4.text.includes(H.SAYS) && n4.covers.length === 0, 'J opened on a save the old page wrote over: the notice is shown, covering no control', n4);
    await quietCheck(N3, 'J the four tabs visited', () => fourTabs(N3));
    const F = await H.held(N3);
    res.final = F;
    note('HELD at the end: ' + J(H.sum(F)));
    const lost = [];
    snaps.forEach((x) => { H.lacks(F, P(x.text), x.who + ' «' + x.label + '»').forEach((l) => lost.push(l)); });
    res.lost = lost;
    ok(lost.length === 0, 'J what the new build holds at the end lacks nothing of ' + snaps.length + ' saves stored on the way', lost);
    ok(F.voice === false, 'J the voice is still off', F.voice);
    /* the screens */
    await L.tab(N3, 'Progreso');
    note('   Progreso reads: ' + (await L.text(N3)).slice(0, 700));
    note('   Progreso chips: ' + J(await H.chips(N3)) + ' | voice control: ' + J((await L.controls(N3)).filter((c) => /Voz/.test(c))));
    await L.tab(N3, 'Cuaderno');
    note('   Cuaderno reads: ' + (await L.text(N3)).slice(0, 300));
    /* its first change, then opened once more: no notice */
    await L.tab(N3, 'Progreso');
    const marked = (((P(last) || {}).exposure || {}).with || []).map((w) => w.toLowerCase());
    const c4 = (await H.chips(N3)).filter((c) => !/\*$/.test(c) && !marked.includes(c.toLowerCase()))[0];
    note('   N3 line before its change: ' + ((/esta semana \d+ · en total \d+/.exec(await L.text(N3)) || [''])[0]) + '; chips ' + J(await H.chips(N3)) + '; the old page marked this week ' + J(marked) + '; N3 marks ' + c4);
    let voiceToggled = false;
    if (c4) await L.tap(N3, L.exact(c4), 600); else { await H.voiceOff(N3); await H.closeSheet(N3); voiceToggled = true; }
    note('   N3 line after its change: ' + ((/esta semana \d+ · en total \d+/.exec(await L.text(N3)) || [''])[0]) + '; log ' + J(H.places(P(await H.raw(N3)))));
    const G = P(await H.raw(N3));
    ok(G.v === 2 && (await H.rawCopy(N3)) === (await H.raw(N3)), 'J its first change stores form 2 and the copy with it', H.sum(G));
    const lost2 = [];
    snaps.forEach((x) => { H.lacks(G, P(x.text), x.who + ' «' + x.label + '»').forEach((l) => { if (!(voiceToggled && /voice was off/.test(l))) lost2.push(l); }); });
    ok(lost2.length === 0, 'J what is stored after that change lacks nothing', lost2);
    await old.close();
    await N3.reload(); await L.ready(N3);
    ok(!(await H.noticeInfo(N3)).shown || !(await H.noticeInfo(N3)).text.includes(H.SAYS), 'J opened once more after the new build saved (the old page closed): no «versión vieja» notice', await H.noticeInfo(N3));
    res.problems = env.problems;
    if (env.problems.length) note('console/page problems: ' + J(env.problems.slice(0, 8)));
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
  res.snaps = snaps.map((x) => ({ who: x.who, label: x.label, sum: H.sum(P(x.text)) }));
  res.findings = findings; res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.checks.filter((c) => c.ok).length + ' ok, ' + res.checks.filter((c) => !c.ok).length + ' failed' + (res.stopped ? ', STOPPED' : ''));
  process.exit(0);
})();
