  /* ---------- two tabs (R15 to R17): what an independent test found with a second tab left on a day's page or in a
     lesson, where a tab does not take what the other saved (the quiet screens do: parts G and Y, and R4d), and the
     page of a rule beside the day another tab picked ---------- */
  const CHIP = (name) => ({ sel: `#gn-stage [role="group"][aria-labelledby="lo-use"] button:has-text("${name}")` });
  const chipsOn = (pg) => pg.evaluate(() => [...document.querySelectorAll('#gn-stage [role="group"][aria-labelledby="lo-use"] button')].filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.textContent.trim()));
  const useLine = async (pg) => (/esta semana \d+ · en total \d+/.exec(await text(pg)) || [''])[0];
  const FIRST = '¿Para qué querés aprender guaraní?';
  /* a second tab of the app on the same phone. deaf: a tab that is not told when another tab saves, as a tab that a
     phone froze behind another is not: it finds out when it saves, or when it is shown again */
  const secondTab = async (context, label, deaf) => {
    const pg = await newPage(context, label);
    await pg.addInitScript((deaf) => {
      Object.defineProperty(navigator, 'standalone', { get: () => true });
      if (deaf) window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true);
    }, !!deaf);
    await go(pg, '');
    return pg;
  };
  /* the page is shown again (it was behind another tab) */
  const shownAgain = async (pg) => { await pg.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await pg.waitForTimeout(600); };
  /* a new start by taps, from the goal screen's first question to the week path */
  const startAgain = async (pg) => {
    await tap(pg, 'hablar con mi familia', 300);
    await tap(pg, exact('casa'), 300);
    await tap(pg, 'Siguiente', 600);
    await tap(pg, 'Empezar en A1', 600);
    await tap(pg, 'Tejé el primer hilo', 900);
    await tap(pg, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
  };
  /* a learner whose first day was sealed today, its mission still open; the day after it is next */
  const D2 = W.days[1];
  const sealedNow = () => ({ plan, cur: D1.id, done: { [D1.id]: Object.assign({ ks: 1, kw: 1, say: 1 }, FULL) }, sealed: { id: D1.id, on: iso(0) }, typed: D1.spell.slice(), seen: [iso(0)], profile: { why: ['familia'], work: null, where: ['casa'], understand: null, speak: null } });
  const toSealedDay = (pg) => tap(pg, { sel: '#gn-stage a[aria-label^="Misión de hoy"]' }, 700);
  const eraseAll = async (pg) => { await toErase(pg); await tap(pg, 'Sí, borrar todo', 1000); };
  /* in a words lesson's writing, one word written: on to the next word of the day's list, and that one written too.
     The tab may be taken out of its lesson at any of these taps (that is what the step looks at): the word it was
     writing then, or '' when it was out of the lesson before a word came up */
  const writeNext = async (pg, sid, not) => {
    const list = await spellList(pg, sid);
    await tap(pg, 'Siguiente:', 600);
    if ((await screenOf(pg)) !== 'Words') return '';
    const on = await text(pg);
    const w = list.filter((x) => on.includes(x.gn) && not.indexOf(x.gn) < 0).sort((a, b) => b.gn.length - a.gn.length)[0];
    if (!w) throw new Error('the writing of ' + sid + ' asks for no further word of the day\'s list: ' + on.slice(0, 200));
    for (let pass = 0; pass < 3 && (await screenOf(pg)) === 'Words'; pass++) {
      for (const k of w.keys) { if ((await control(pg, padKey(k)).count()) === 0) break; await tap(pg, padKey(k), 160); }
      await pg.waitForTimeout(1250);
    }
    return w.gn;
  };

  await step('R15 two tabs: a mark taken back in one tab stays taken back when the other saves', async () => {
    ({ ctx, page } = await learner('two tabs: a mark taken back (tab A)', sealedNow()));
    const A = page;
    await toTab(A, 'Progreso');
    await tap(A, CHIP('calle'), 400);
    const B = await secondTab(ctx, 'two tabs: a mark taken back (tab B, on the sealed day)');
    await toSealedDay(B);
    t = await text(B);
    const open = (await screenOf(B)) === 'Today' && /MISIÓN DE HOY/.test(t) && await shows(B, exact('Lo usé'));
    check((await chipsOn(A)).join() === 'calle' && (await useLine(A)) === 'esta semana 1 · en total 1' && open, 'tab A has marked «calle» on Progreso («esta semana 1 · en total 1»), and tab B stands on the day sealed today, its mission open: a screen where a tab keeps the state it opened with', { chips: await chipsOn(A), line: await useLine(A), tabB: t.slice(0, 160) });
    await tap(A, CHIP('calle'), 500);
    s = await saved(A);
    check((await chipsOn(A)).length === 0 && s.used.log.length === 0, 'tab A takes «calle» back: the log is empty', s.used);
    await tap(B, exact('Lo usé'), 700);
    s = await saved(B);
    t = await text(B);
    check(s.used.log.length === 1 && s.used.log[0].s === D1.id, 'tab B marks the mission: the save holds the mission\'s entry alone (the mark that tab B merely still held, and tab A took back, is not written again)', s.used);
    check(/Quedó anotado: esta semana 1, en total 1\./.test(t), 'and the day\'s page counts what is saved: «Quedó anotado: esta semana 1, en total 1.»', (/Quedó anotado[^.]*\./.exec(t) || [t.slice(0, 200)])[0]);
    await toTab(A, 'Camino');
    await toTab(A, 'Progreso');
    let on = await chipsOn(A);
    check(on.indexOf('calle') < 0 && (await useLine(A)) === 'esta semana 1 · en total 1', 'back on Progreso in tab A, «calle» is not lit again and the line counts the mission\'s use alone', { chips: on, line: await useLine(A) });
    /* the other way round: a place marked in tab A now is counted on tab B's page as soon as it is saved */
    await tap(A, CHIP('trabajo'), 500);
    await B.waitForTimeout(600);
    s = await saved(B);
    t = await text(B);
    check(s.used.log.length === 2 && /Quedó anotado: esta semana 2, en total 2\./.test(t), 'a place marked in tab A after that is in the save beside the mission\'s entry, and tab B\'s page, which wrote nothing, counts it too', { used: s.used, said: (/Quedó anotado[^.]*\./.exec(t) || [''])[0] });
    await ctx.close();
  });

  await step('R16 two tabs: another progress in this one\'s place ends the other tab at once', async () => {
    /* where the second tab stands while the first erases everything: screens on which a tab keeps the state it has */
    const places = [
      ['on a sealed day\'s page, its mission open', async (B) => { await toSealedDay(B); return (await screenOf(B)) === 'Today' && await shows(B, exact('Lo usé')); }],
      ['in a lesson, one word of the next day written', async (B) => { await toDay(B); const w = await wordsLesson(B, D2.id, 1, true); const x = await saved(B); return (await screenOf(B)) === 'Words' && w.length === 1 && x.typed.indexOf(w[0]) >= 0 && !!x.done[D2.id]; }],
    ];
    for (const [where, reach] of places) {
      ({ ctx, page } = await learner('two tabs: erased (tab A; tab B ' + where + ')', Object.assign(sealedNow(), { used: { log: [{ w: 'calle', d: iso(0) }], more: 0 } })));
      const A = page;
      const B = await secondTab(ctx, 'two tabs: erased (tab B ' + where + ')');
      const there = await reach(B);
      const had = await saved(B);
      await eraseAll(A);
      const fresh = await stored(A);
      await B.waitForTimeout(700);
      t = await text(B);
      check(there && (await screenOf(B)) === 'Goal' && t.includes(FIRST) && !(await shows(B, exact('Lo usé'))) && !(await noticeOf(B)), `a tab left ${where}, when the other tab erases everything («Sí, borrar todo»): at once it is on the goal screen, at its first question, with no notice of its own (the way back is the erasing tab's to offer)`, { there, on: await screenOf(B), text: t.slice(0, 120), notice: await noticeOf(B) });
      check((await stored(B)) === fresh && /"born":\d+/.test(fresh) && !('born' in had), 'and it wrote nothing: the save is the fresh start the other tab wrote, to the letter (it carries the mark of a new progress, `born`, which the save it replaced did not)', { same: (await stored(B)) === fresh, fresh: fresh.slice(0, 80), had: Object.keys(had) });
      await shot(B, 'R16-the-other-tab-after-an-erase');
      /* a new start in that tab, by taps */
      await startAgain(B);
      s = await saved(B);
      check((await screenOf(B)) === 'Main' && s.started === true && !!s.plan && Object.keys(s.done).length === 0 && s.typed.length === 0 && s.used.log.length === 0 && !s.sealed && s.mistakes.length === 0, 'a new start by taps in that tab: the save holds the new plan and nothing of the erased learner (no day, no word, no use, no day sealed)', { on: await screenOf(B), done: s.done, typed: s.typed, used: s.used, sealed: s.sealed });
      await toTab(B, 'Progreso');
      check((await chipsOn(B)).length === 0 && !(await useLine(B)), 'and Progreso counts no use and lights no chip', { chips: await chipsOn(B), line: await useLine(B) });
      await A.waitForTimeout(300);
      check(!(await noticeOf(A)) && !(await kept(A)), 'the tab that erased no longer offers «Deshacer» (it would throw away the start made in the other tab), and nothing of the old progress is kept beside the save', { notice: await noticeOf(A), keys: await storageKeys(A) });
      await ctx.close();
    }

    /* a tab that was not told (a phone froze it behind the other), in a lesson: the other tab erases everything and
       starts again; then a word is written in the tab that was behind */
    ({ ctx, page } = await learner('two tabs: erased and begun again (tab A)', sealedNow()));
    let A = page;
    let B = await secondTab(ctx, 'two tabs: a tab that was not told, in a lesson', true);
    await toDay(B);
    const wrote = await wordsLesson(B, D2.id, 1, true);
    await eraseAll(A);
    await startAgain(A);
    const begun = await stored(A);
    const still = (await screenOf(B)) === 'Words' && (await stored(B)) === begun;
    const next = await writeNext(B, D2.id, wrote);
    await B.waitForTimeout(500);
    s = await saved(B);
    check(still && (await screenOf(B)) === 'Main' && (await stored(B)) === begun && s.typed.length === 0 && Object.keys(s.done).length === 0, 'a tab that was not told of the erase nor of the new start stays in its lesson, and the next thing done there (on to the next word, and that word written) is not saved, nor anything else the tab held: it opens again on what is stored, the week path of the new start', { still, word: next, on: await screenOf(B), same: (await stored(B)) === begun, typed: s.typed, done: s.done });
    await ctx.close();
    /* …and such a tab finds out when it is shown again, before anything is tapped in it */
    ({ ctx, page } = await learner('two tabs: erased (tab A; tab B shown again)', sealedNow()));
    A = page;
    B = await secondTab(ctx, 'two tabs: a tab that was not told, shown again', true);
    await toDay(B);
    await wordsLesson(B, D2.id, 1, true);
    await eraseAll(A);
    const fresh2 = await stored(A);
    const still2 = (await screenOf(B)) === 'Words';
    await shownAgain(B);
    check(still2 && (await screenOf(B)) === 'Goal' && (await has(B, FIRST)) && (await stored(B)) === fresh2, 'a tab that was not told, shown again: it finds another progress stored, and is on the goal screen before anything is tapped; nothing written', { still2, on: await screenOf(B), same: (await stored(B)) === fresh2 });
    await ctx.close();

    /* a progress code pasted in the other tab, then taken back, then pasted again and studied on */
    ({ ctx, page } = await learner('two tabs: a code pasted (tab A)', sealedNow()));
    A = page;
    B = await secondTab(ctx, 'two tabs: on the sealed day while a code is pasted');
    await toSealedDay(B);
    const old = await stored(A);
    const code = 'EPUA1:' + Buffer.from(JSON.stringify({ v: FORM, course: W.measure, started: true, level: 'A1', plan: { start: iso(-5), target: null, pace: 'fit', minutes: 30 }, done: twoDays, typed: ['maitei'] })).toString('base64');
    const paste = async () => { await toTab(A, 'Progreso'); await tap(A, 'Pegar un progreso', 500); await A.locator('#gn-stage textarea').first().fill(code); await tap(A, 'Usar este progreso', 900); };
    await paste();
    const pasted = await stored(A);
    await B.waitForTimeout(700);
    s = await saved(B);
    check((await screenOf(B)) === 'Main' && (await stored(B)) === pasted && Object.keys(s.done).join() === Object.keys(twoDays).join() && !(await noticeOf(B)) && (await B.locator('#gn-stage a[aria-label^="Misión de hoy"]').count()) === 0, 'a progress code pasted in the other tab: the tab left on a sealed day\'s page is at once on the week path of the pasted progress (no mission of the day that is gone), and wrote nothing', { on: await screenOf(B), same: (await stored(B)) === pasted, done: Object.keys(s.done) });
    await tap(A, 'Deshacer', 900);
    await B.waitForTimeout(700);
    check((await stored(A)) === old && (await stored(B)) === old && (await screenOf(B)) === 'Main' && (await B.locator('#gn-stage a[aria-label^="Misión de hoy"]').count()) === 1, '«Deshacer» in the tab that pasted stores the old progress again to the letter, and the other tab is at once on its week path, the day sealed today and its mission there again', { sameA: (await stored(A)) === old, sameB: (await stored(B)) === old, on: await screenOf(B) });
    await paste();
    await B.waitForTimeout(700);
    const offered = /Deshacer/.test(await noticeOf(A));
    await toTab(B, 'Progreso');
    await tap(B, CHIP('calle'), 500);
    await A.waitForTimeout(500);
    s = await saved(A);
    check(offered && !(await noticeOf(A)) && s.used.log.length === 1 && Object.keys(s.done).join() === Object.keys(twoDays).join(), 'pasted again, and a place marked on the pasted progress in the other tab: the tab that pasted no longer offers «Deshacer», which would throw that away', { offered, notice: await noticeOf(A), used: s.used });
    await ctx.close();
  });

  await step('R17 two tabs: the page of a rule is saved with its day', async () => {
    /* two days in turn whose rules have two forms or more: X, whose words and third lesson are done, and Y after it */
    ctx = await phone(browser);
    page = await newPage(ctx, 'two tabs: the days with a rule of two forms');
    await go(page, '?gntest&screen=Main' + q({ plan }));
    const pair = await page.evaluate((ids) => { const C = window.gnCourse; const n = (id) => ((C.day(id).grammar || {}).points || []).length; for (let i = 0; i + 1 < ids.length; i++) if (n(ids[i]) >= 2 && n(ids[i + 1]) >= 2) return [i, i + 1]; return null; }, W.days.map((d) => d.id));
    await ctx.close();
    if (!pair) { skip('no two written days in a row have a rule of two forms or more: the page of a rule beside another tab\'s day is not walked'); return; }
    const X = W.days[pair[0]];
    const Y = W.days[pair[1]];
    const done = {};
    const typed = [];
    W.days.slice(0, pair[0]).forEach((d) => { done[d.id] = FULL; d.spell.forEach((w) => { if (typed.indexOf(w) < 0) typed.push(w); }); });
    const tests = {};
    W.units.filter((u) => u.n < X.unit).forEach((u) => { tests[u.test] = result(u.test); });
    done[X.id] = { ks: 1, kw: 1, k: 1, r: 1 };
    X.spell.forEach((w) => { if (typed.indexOf(w) < 0) typed.push(w); });
    /* a day's grammar lesson whole, from the day's page: the rule's forms, the comparison, the practice, the phrases
       said, the three questions; back on the day's page */
    const grammarLesson = async (pg, sid) => {
      const G = await pg.evaluate((sid) => { const C = window.gnCourse; const g = C.day(sid).grammar; const it = g.compare.check; return { points: g.points.length, compare: { answer: it.answer, options: it.options.map((o) => C.plain(o)) }, drill: g.drill, exam: g.exam, says: C.sayings(sid).length }; }, sid);
      const drill = await itemsOf(pg, G.drill);
      const exam = await itemsOf(pg, G.exam);
      await tap(pg, 'Empezar con la regla', 700);
      for (let k = 1; k < G.points; k++) await tap(pg, 'Siguiente:', 500);
      await tap(pg, exact('Comparar'), 700);
      await tap(pg, exact(G.compare.options[G.compare.answer - 1]), 350);
      await tap(pg, 'A la práctica', 700);
      for (const it of drill) { await answerOne(pg, it, true); await tap(pg, 'Respondé', 400); await tap(pg, (await shows(pg, 'Terminar la práctica')) ? 'Terminar la práctica' : 'Siguiente', 550); }
      if (G.says) await sayRound(pg, sid, []);
      await tap(pg, exact('Al examen'), 700);
      for (let i = 0; i < exam.length; i++) { await answerOne(pg, exam[i], true); await tap(pg, i < exam.length - 1 ? 'Siguiente' : exact('Terminar'), 450); }
      await tap(pg, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 700);
    };
    /* the page of the rule that the screen names («Página 2 de 3», the name of its row of dots), or 0 */
    const pageOf = (pg) => pg.evaluate(() => { const el = [...document.querySelectorAll('#gn-stage [role="img"]')].filter((x) => /^Página \d+ de \d+$/.test(x.getAttribute('aria-label') || ''))[0]; return el ? +/^Página (\d+)/.exec(el.getAttribute('aria-label'))[1] : 0; });
    const ruleButton = async (pg) => (/(Empezar con la regla|Seguir con la regla)/.exec(await text(pg)) || [''])[0];
    ({ ctx, page } = await learner('two tabs: a rule left open (tab 1)', { plan: { start: iso(-pair[0]), target: null, pace: 'fit', minutes: 30 }, done, tests, typed, seen: [iso(-1)], voice: false }));
    const one = page;
    await toDay(one);
    await tap(one, 'Empezar con la regla', 700);
    const two = await secondTab(ctx, 'two tabs: the day sealed, the next one opened (tab 2)');
    await toDay(two);
    await grammarLesson(two, X.id);
    const sealedX = /DÍA COMPLETO/.test(await text(two));
    await tap(two, { sel: '#gn-stage a[href="Main.dc.html"]:has-text("Volver")' }, 700);
    await toDay(two);
    s = await saved(two);
    check((await screenOf(one)) === 'Teach' && (await pageOf(one)) === 1 && sealedX && (await screenOf(two)) === 'Today' && s.cur === Y.id && !s.tp && (await ruleButton(two)) === 'Empezar con la regla', `tab 1 stands on the first form of the rule of ${X.id}; tab 2 has done that day's grammar lesson (the day is sealed) and opened the next day, ${Y.id}: the save picks it, on page 0`, { one: await screenOf(one), sealedX, cur: s.cur, tp: s.tp, button: await ruleButton(two) });
    await tap(one, 'Siguiente:', 600);
    s = await saved(one);
    check((await pageOf(one)) === 2 && !(s.cur === Y.id && s.tp > 0) && s.cur === X.id && s.tp === 1, `tab 1 turns to the rule's second form: the page is saved with the day it belongs to (${X.id}, page 1), not as the page of the day tab 2 picked`, { cur: s.cur, tp: s.tp });
    /* tab 2 takes what was saved on the week path, and opens its day again */
    await tap(two, { sel: '#gn-stage a[href="Main.dc.html"]' }, 700);
    await toDay(two);
    const b1 = await ruleButton(two);
    await tap(two, /con la regla/, 700);
    check(b1 === 'Empezar con la regla' && (await pageOf(two)) === 1, `tab 2, back from the week path on ${Y.id}: «Empezar con la regla», and the rule opens on its first form (nobody opened it)`, { button: b1, page: await pageOf(two) });
    /* and the app opened again */
    const three = await secondTab(ctx, 'two tabs: the app opened again');
    await toDay(three);
    check((await ruleButton(three)) === 'Empezar con la regla', 'the app opened again: the next day\'s button is «Empezar con la regla»', { button: await ruleButton(three), cur: (await saved(three)).cur, tp: (await saved(three)).tp });
    await ctx.close();
  });
