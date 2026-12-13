
  /* ---------- the saved progress across builds (steps R11 to R15, and R9 above) ----------
     The save is in form 2 from this build on. What follows runs the builds published in form 1 for real (docs/ of
     their commits, served at this build's address, so that they read and write the same save), and two builds made
     here from this one, with one unit more and with one unit fewer. */
  const toTab = (pg, name) => tap(pg, { sel: '#gn-stage nav a:has-text("' + name + '")' }, 600);
  const shows = async (pg, what) => { const c = control(pg, what); return (await c.count()) > 0 && (await c.isVisible().catch(() => false)); };
  const NEWER = 'Hay una versión más nueva de la app';
  const canon = (x) => JSON.stringify(x == null || (typeof x === 'object' && !Object.keys(x).length) ? null : x);
  /* the fields that every build of form 1 wrote and this build reads as they are (not tp: see R13) */
  const SAME = ['started', 'level', 'plan', 'plans', 'cur', 'done', 'tests', 'exams', 'mistakes', 'set', 'placement', 'typed', 'profile', 'exposure', 'seen', 'voice'];
  /* A day's words lesson from the day's page, in this build or in one published before: the sound step and the scene
     passed (the round «¿Te acordás?» answered right where the build has it), then `write` words written (all that
     the lesson asks for when write is null). With all of them written the question is answered and the lesson ends
     on the day's page; else the lesson is left by its cross. → the words written in this visit */
  const wordsLesson = async (pg, sid, write) => {
    await tap(pg, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
    if (await shows(pg, 'Siguiente: las palabras')) await tap(pg, 'Siguiente: las palabras', 600);
    if (await shows(pg, '¿te acordás?')) await recallRound(pg, sid);
    if (await shows(pg, 'Siguiente: escribir')) await tap(pg, 'Siguiente: escribir', 650);
    else if ((await shows(pg, 'Siguiente: la pregunta')) && !(await shows(pg, 'Escribí la palabra primero'))) await tap(pg, 'Siguiente: la pregunta', 650);
    const list = await spellList(pg, sid);
    const wrote = [];
    for (let guard = 0; guard < 20 && (write == null || wrote.length < write) && (await shows(pg, 'Escribí la palabra primero')); guard++) {
      const on = await text(pg);
      const w = list.filter((x) => on.includes(x.gn))[0];
      if (!w) throw new Error('the writing of ' + sid + ' asks for a word that is not on the day\'s list: ' + on.slice(0, 200));
      await spellOne(pg, w);
      wrote.push(w.gn);
      if (write != null && wrote.length >= write) break;
      await tap(pg, (await shows(pg, 'Siguiente: la pregunta')) ? 'Siguiente: la pregunta' : 'Siguiente:', 600);
    }
    if (write != null) { await tap(pg, { aria: 'Cerrar la lección' }, 600); return wrote; }
    const kc = await pg.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).words.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
    await tap(pg, exact(kc.answer + ' ' + kc.options[kc.answer - 1]), 500);
    await tap(pg, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 800);
    return wrote;
  };
  const wroteLine = (t) => (/(Hoy|En este día): [^.]*\./.exec(t) || [''])[0];

  await step('R11 a save of form ' + FORM + ', and every build published in form 1', async () => {
    /* Every build published before this one wrote form 1, and keeps off a save whose form number is higher than its
       own. Each is run here: this build reads the save that build wrote, whole, and opening it writes nothing; once
       this build has saved, that build writes nothing more, in a tab that was open all along and opened anew; and it
       takes no progress code of this build, while this build takes its code whole. */
    const two = study[1] || study[0];
    const state = { v: 1, plan: { start: iso(-2), target: null, pace: 'fit', minutes: 30 }, done: { [D1.id]: { g: 3, ks: 1, kw: 1, k: 1, r: 1 }, [two.id]: { g: 2 } }, mistakes: [{ src: D1.d0, wrong: 'x', at: Date.now() - DAY, step: 0, due: iso(1) }], typed: D1.spell.slice(0, 2), profile: { why: ['familia'], work: null, where: ['familia', 'calle'], understand: 1, speak: 0 }, seen: [iso(-1)] };
    for (const commit of FORM1) {
      const dir = builtBefore(commit);
      if (!dir) continue;
      ctx = await phone(browser);
      const open = await older(ctx, 'the build of ' + commit + ', a tab open all along', dir);
      await fromHome(open, state);
      await go(open, '');
      const was = await buildOf(open);
      await toTab(open, 'Progreso');
      await tap(open, exact('familia'), 450);
      const text1 = await stored(open);
      const one = JSON.parse(text1);
      const codeOld = await open.evaluate(() => window.gnApp.exportProgress());
      page = await newPage(ctx, 'this build, on the save of the build of ' + commit);
      await fromHome(page, null);
      await go(page, '');
      const now = await buildOf(page);
      const untouched = (await stored(page)) === text1;
      await toTab(page, 'Progreso');
      await tap(page, exact('trabajo'), 450);
      const text2 = await stored(page);
      const mine = JSON.parse(text2);
      const differ = SAME.filter((k) => canon(one[k]) !== canon(mine[k]));
      check(!!was && !!now && was !== now && one.v === 1 && untouched && !differ.length && mine.v === FORM && JSON.stringify(mine.course) === JSON.stringify(W.measure) && mine.used.log.length === 2,
        `the save that the build of ${commit} wrote (${was}, form 1) is read whole by this build: opening it writes nothing, and the first change writes form ${FORM} with the course's measure and every field as that build saved it`, { was, now, v: [one.v, mine.v], untouched, differ, course: mine.course, used: mine.used });
      /* the tab of that build that was open all along: told by the save, it writes nothing more */
      await tap(open, exact('calle'), 500);
      const kept1 = (await stored(open)) === text2;
      await toTab(open, 'Camino');
      const said1 = await has(open, NEWER);
      check(kept1 && said1, `a tab of the build of ${commit} that was open before this build saved writes nothing over the save of form ${FORM} (a place marked there is not saved), and its week path says «${NEWER}»`, { kept1, said1, stored: (await stored(open)).slice(0, 200) });
      /* that build opened anew on the save of form 2 */
      const again = await older(ctx, 'the build of ' + commit + ', opened again', dir);
      await fromHome(again, null);
      await go(again, '');
      const said2 = (await screenOf(again)) === 'Main' && (await has(again, NEWER));
      await toTab(again, 'Progreso');
      await tap(again, exact('calle'), 450);
      await toTab(again, 'Camino');
      await toDay(again);
      const kept2 = (await stored(again)) === text2;
      check(said2 && kept2, `the build of ${commit} opened on the save of form ${FORM} shows the week path with «${NEWER}» and writes nothing (a place marked, a day opened)`, { said2, kept2, on: await screenOf(again) });
      /* the progress codes, each way */
      const code = await page.evaluate(() => window.gnApp.exportProgress());
      const other = await phone(browser);
      const fresh = await older(other, 'the build of ' + commit + ', on another phone', dir);
      await fromHome(fresh, null);
      await go(fresh, '');
      const before = await stored(fresh);
      const took = await fresh.evaluate((c) => window.gnApp.importProgress(c), code);
      await fresh.waitForTimeout(400);
      check(/^EPUA1:/.test(code) && took === false && (await stored(fresh)) === before && (await screenOf(fresh)) === 'Goal', `a progress code copied from this build is refused by the build of ${commit}: nothing is saved there, and it stays on its first screen`, { took, stored: await stored(fresh), on: await screenOf(fresh) });
      await other.close();
      const third = await phone(browser);
      const home = await newPage(third, 'this build, on another phone: the code of the build of ' + commit);
      await fromHome(home, null);
      await go(home, '');
      const got = await home.evaluate((c) => window.gnApp.importProgress(c), codeOld);
      await home.waitForTimeout(700);
      const brought = await saved(home);
      const lost = brought ? SAME.filter((k) => canon(one[k]) !== canon(brought[k])) : SAME;
      check(got === true && !!brought && brought.v === FORM && !lost.length && (await screenOf(home)) === 'Main', `a progress code copied from the build of ${commit} (form 1) is taken whole by this build, which saves it in form ${FORM}`, { got, lost, on: await screenOf(home) });
      await third.close();
      await ctx.close();
    }
  });

  await step('R12 «N escritas» is said only where the save proves it', async () => {
    /* The day's page says how many words its lesson wrote, from the lesson's own count (kn). The two builds published
       first keep no count: a lesson whose writing one of them began, or ended, has written more than its count says.
       Such a day must not say the smaller number. It leaves the written words out, as a day from before the count
       does. Every older build here is the real one, and every word is written by taps. */
    const d = study.filter((x) => x.spell.length >= 3)[0];
    const newest = builtBefore(FORM1_NEWEST);
    if (!d) { ok(false, 'a written study day with three words or more to write should exist for this part'); return; }
    const wrote = (n) => n + (n === 1 ? ' escrita' : ' escritas');
    const begun = { plan, cur: d.id, done: { [d.id]: { g: 3, r: 1 } } };
    /* (1) the writing begun with one of the two oldest builds (two words, no count), ended with this one */
    for (const commit of FORM1_OLDEST) {
      const dir = builtBefore(commit);
      if (!dir) continue;
      ctx = await phone(browser);
      const old = await older(ctx, 'the build of ' + commit + ': two words written', dir);
      await fromHome(old, Object.assign({ v: 1 }, begun));
      await go(old, '');
      await toDay(old);
      const first = await wordsLesson(old, d.id, 2);
      const left = await saved(old);
      await old.close();
      page = await newPage(ctx, 'this build: the writing ended');
      await fromHome(page, null);
      await go(page, '');
      await toDay(page);
      const rest = await wordsLesson(page, d.id, null);
      t = await text(page);
      s = await saved(page);
      check(first.length === 2 && left.v === 1 && !left.done[d.id].kn && left.done[d.id].ks === 1 && rest.length === d.spell.length - 2 && s.typed.length === d.spell.length && s.done[d.id].kn === rest.length && !s.done[d.id].kb && t.includes('¡Día ' + d.day + ' completo!') && !/\d+ escritas?/.test(wroteLine(t)) && wroteLine(t).length > 0,
        `a lesson whose writing the build of ${commit} began (2 of its ${d.spell.length} words, which that build does not count) and this build ended: the sealed day does not say «${wrote(rest.length)}» for the ${d.spell.length} words the lesson wrote; it leaves the written words out`, { first, rest, line: wroteLine(t), done: s.done[d.id], typed: s.typed.length });
      await ctx.close();
    }
    /* (2) the other way round: the newest build of form 1 begins (it counts two words), one of the oldest ends the
       writing and seals the day (it counts none, and carries the count beside `done`) */
    const oldest = builtBefore(FORM1_OLDEST[FORM1_OLDEST.length - 1]);
    if (newest && oldest) {
      ctx = await phone(browser);
      const last = await older(ctx, 'the newest build of form 1: two words written', newest);
      await fromHome(last, Object.assign({ v: 1 }, begun));
      await go(last, '');
      await toDay(last);
      const first = await wordsLesson(last, d.id, 2);
      const mid = await saved(last);
      await last.close();
      const old = await older(ctx, 'one of the oldest builds: the writing ended, the day sealed', oldest);
      await fromHome(old, null);
      await go(old, '');
      await toDay(old);
      const rest = await wordsLesson(old, d.id, null);
      const sealedBy = await saved(old);
      await old.close();
      page = await newPage(ctx, 'this build: the day sealed by an older build');
      await fromHome(page, null);
      await go(page, '');
      await tap(page, { aria: 'Día ' + d.day + ', sellado. Abrilo de nuevo' }, 700);
      t = await text(page);
      await toTab(page, 'Progreso').catch(() => {});
      check(first.length === 2 && mid.done[d.id].kn === 2 && rest.length === d.spell.length - 2 && sealedBy.v === 1 && sealedBy.done[d.id].k === 1 && !sealedBy.done[d.id].kn && sealedBy.typed.length === d.spell.length && /DÍA (SELLADO|COMPLETO)/.test(t) && wroteLine(t).length > 0 && !/\d+ escritas?/.test(wroteLine(t)),
        `a lesson that the newest build of form 1 began (kn 2) and one of the two oldest ended and sealed: read by this build, the day does not say «${wrote(2)}» for the ${d.spell.length} words its lesson wrote; it leaves the written words out`, { first, rest, line: wroteLine(t), old: sealedBy.done[d.id], more: sealedBy.doneMore });
      await ctx.close();
    }
    /* (3) a save of form 1 in which the lesson's scene was left and one of its words is typed, with no count: the
       word may have been typed on another day (it was not asked here) or written in this lesson by a build that
       keeps no count. The save cannot tell, so the day says no number */
    ({ ctx, page } = await learner('form 1: the scene left, one word typed, no count', { v: 1, plan, cur: d.id, done: { [d.id]: { g: 3, ks: 1, r: 1 } }, typed: [d.spell[0]] }));
    await toDay(page);
    const some = await wordsLesson(page, d.id, null);
    t = await text(page);
    s = await saved(page);
    check(some.length === d.spell.length - 1 && s.done[d.id].kn === some.length && !s.done[d.id].kb && t.includes('¡Día ' + d.day + ' completo!') && wroteLine(t).length > 0 && !/\d+ escritas?/.test(wroteLine(t)),
      'a save of form 1 whose lesson had left its scene with one of its words typed and no count: this build ends the writing, and the sealed day leaves the written words out (the save cannot say whether that word was written in this lesson)', { some, line: wroteLine(t), done: s.done[d.id] });
    await ctx.close();
    /* (4) the whole lesson with this build, a word of its list typed on another day before: that word is not asked
       again and is not a word this lesson wrote. The day carries the mark that its writing began with the count (kb),
       and says the number the lesson wrote */
    ({ ctx, page } = await learner('this build: one word typed on another day', { plan, cur: d.id, done: { [d.id]: { g: 3, r: 1 } }, typed: [d.spell[0]] }));
    await toDay(page);
    const here = await wordsLesson(page, d.id, 2);
    s = await saved(page);
    const marked = s.done[d.id].kb === 1 && s.done[d.id].kn === 2 && s.done[d.id].ks === 1;
    await reload(page);
    await toDay(page);
    const then = await wordsLesson(page, d.id, null);
    t = await text(page);
    s = await saved(page);
    check(marked && here.length === 2 && then.length === d.spell.length - 3 && s.done[d.id].kn === d.spell.length - 1 && s.done[d.id].kb === 1 && t.includes(wrote(d.spell.length - 1)) && !t.includes(wrote(d.spell.length)),
      `the whole lesson with this build, in two visits, one word of its list typed on another day: the day is marked when the scene is left (kb), and sealed it says «${wrote(d.spell.length - 1)}», what the lesson wrote, not the ${d.spell.length} of its list`, { here, then, line: wroteLine(t), done: s.done[d.id] });
    /* …and a sealed day looked at again, its lesson done once more, keeps its count and gains no mark it had not */
    await ctx.close();
    /* (5) the review day: its count is where its writing stands, and what the day says. One of the oldest builds
       asks for all its words again and counts none: a review that the newest build of form 1 began (two words) and
       an older build ended is read with the count at 2 */
    const rv = W.days.filter((x) => x.kind === 'review' && x.spell.length >= 3)[0];
    if (!rv) pass('no written review day has three words to write: the review day\'s count across builds is not walked');
    else if (newest && oldest) {
      const week = {};
      W.days.filter((x) => x.unit === rv.unit && x.id !== rv.id).forEach((x) => { week[x.id] = { g: 3, ks: 1, kw: 1, k: 1, r: 1 }; });
      ctx = await phone(browser);
      const last = await older(ctx, 'the newest build of form 1: two words of the review written', newest);
      await fromHome(last, { v: 1, plan: { start: iso(-6), target: null, pace: 'fit', minutes: 30 }, cur: rv.id, done: Object.assign({ [rv.id]: { g: 3, r: 1 } }, week), typed: rv.spell.slice() });
      await go(last, '');
      await toDay(last);
      const first = await wordsLesson(last, rv.id, 2);
      const mid = await saved(last);
      await last.close();
      const old = await older(ctx, 'one of the oldest builds: the review ended', oldest);
      await fromHome(old, null);
      await go(old, '');
      await toDay(old);
      const rest = await wordsLesson(old, rv.id, null);
      const sealedBy = await saved(old);
      await old.close();
      page = await newPage(ctx, 'this build: the review day sealed by an older build');
      await fromHome(page, null);
      await go(page, '');
      await tap(page, { aria: 'Día ' + rv.day + ', sellado. Abrilo de nuevo' }, 700);
      t = await text(page);
      check(first.length === 2 && mid.done[rv.id].kn === 2 && rest.length === rv.spell.length && sealedBy.done[rv.id].k === 1 && !sealedBy.done[rv.id].kn && wroteLine(t).length > 0 && !/\d+ escritas?/.test(wroteLine(t)),
        `the review day that the newest build of form 1 began (kn 2) and one of the two oldest ended (it asks for all ${rv.spell.length} again and counts none): read by this build, the day does not say «${wrote(2)}»; it leaves the written words out`, { first, rest, line: wroteLine(t), old: sealedBy.done[rv.id] });
      await ctx.close();
    }
  });

  await step('R13 the page of a rule in a save of form 1', async () => {
    /* Since the page saved (`tp`) belongs to the session picked, the day's button «Seguir con la regla» goes by it. A
       build from before that rule saves a page with no owner: a sealed day's rule read again leaves its page in the
       save, under whatever day comes next. Here that build is run and tapped (docs/ of its commit); this build then
       opens the next day through a door that picks nothing (Progreso's «Practicar», then the lesson's cross) */
    const commit = FORM1[2];
    const dir = builtBefore(commit);
    const U = W.units[0];
    const next = W.units[1] ? W.days.filter((x) => x.unit === W.units[1].n)[0] : null;
    if (!dir) return;
    if (!U || !next) { ok(false, 'two whole units should be written for this part'); return; }
    const done = {};
    U.days.forEach((id) => { done[id] = { g: 3, ks: 1, kw: 1, k: 1, r: 1 }; });
    const tests = { [U.test]: Object.assign(result(U.test, [5, 3, 3, 2]), { at: Date.now() - 3600e3 }) };
    ctx = await phone(browser);
    const old = await older(ctx, 'the build of ' + commit + ': a sealed day\'s rule read again', dir);
    await fromHome(old, { v: 1, plan: { start: iso(-8), target: null, pace: 'fit', minutes: 30 }, done, tests, cur: null, tp: 0 });
    await go(old, '');
    await tap(old, { aria: 'Semana anterior: semana ' + U.n }, 600);
    await tap(old, { aria: 'Día 1, sellado. Abrilo de nuevo' }, 600);
    await tap(old, { sel: '#gn-stage a[aria-label^="Gramática, hecha"]' }, 600);
    await tap(old, 'Siguiente', 500);
    await tap(old, { aria: 'Cerrar la lección' }, 500);
    await tap(old, { aria: 'Volver al camino de la semana' }, 600);
    const left = await saved(old);
    await old.close();
    page = await newPage(ctx, 'this build: the next day\'s rule, never opened');
    await fromHome(page, null);
    await go(page, '');
    await toTab(page, 'Progreso');
    await tap(page, exact('Practicar'), 700);
    const opened = await screenOf(page);
    await tap(page, { aria: 'Cerrar la lección' }, 600);
    t = await text(page);
    const button = (await controls(page)).filter((c) => /con la regla/.test(c) && !/^\[/.test(c))[0] || '';
    await tap(page, 'con la regla', 600);
    const pageNo = await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /^Página/.test(x))[0] || '');
    check(left.v === 1 && left.tp >= 1 && opened === 'Drill' && t.includes('Semana ' + next.unit + ' · Día ' + next.day) && /Empezar con la regla/.test(button) && /^Página 1 de/.test(pageNo),
      `the build of ${commit} leaves the page of a sealed day's rule in its save (tp ${left.tp}, form 1); this build reads the page of a save of form 1 as 0: the next day's rule, never opened, is offered with «Empezar con la regla» and opens at «Página 1»`, { tp: left.tp, cur: left.cur, opened, button, pageNo, head: t.slice(0, 80) });
    await ctx.close();
  });

  await step('R14 a copy with less course keeps off the save of a copy with more', async () => {
    /* The save carries how much course the build that wrote it had: for each level, its written sessions. A copy
       with fewer of them at some level reads what it understands and writes nothing, as with a higher form number;
       else it would drop from the save what its course lacks (the notebook entries of the unit it does not have,
       that unit's count of written words). Two builds are made here from this one: its A1 file served with the last
       written unit not written (one unit fewer), and with the unit after it written (one unit more: its days and
       test are the last written unit's, under its own ids). */
    const U = W.units[W.units.length - 1];
    const srcPre = U.test.replace(/t$/, '');
    const dstPre = srcPre.replace(/\d+$/, (n) => String(+n + 1).padStart(n.length, '0'));
    const FILE = '**/assets/gn-course-a1.js';
    const withCourse = async (context, label, how) => {
      const pg = await newPage(context, label);
      await pg.route(FILE, async (route) => {
        const res = await route.fetch();
        const body = (await res.text()).replace(/(window\.__gnCourses\.A1 = )([\s\S]*);\s*$/, (m, pre, json) => { const data = JSON.parse(json); how(data); return pre + JSON.stringify(data) + ';\n'; });
        await route.fulfill({ response: res, headers: Object.assign({}, res.headers(), { 'cache-control': 'no-store' }), body });
      });
      return pg;
    };
    const fewer = (data) => {
      data.units = data.units.map((u) => (u.n === U.n ? Object.assign({}, u, { days: (u.days || []).map((x) => ({ title: x.title })), test: [] }) : u));
      Object.keys(data.items).forEach((k) => { if (k.indexOf(srcPre) === 0) delete data.items[k]; });
    };
    const more = (data) => {
      const src = data.units.filter((u) => u.n === U.n)[0];
      data.units = data.units.map((u) => (u.n === U.n + 1 ? Object.assign(JSON.parse(JSON.stringify(src).split(srcPre).join(dstPre)), { n: u.n, gn: u.gn, es: u.es }) : u));
      Object.keys(data.items).forEach((k) => { if (k.indexOf(srcPre) === 0) data.items[k.replace(srcPre, dstPre)] = JSON.parse(JSON.stringify(data.items[k]).split(srcPre).join(dstPre)); });
    };
    if (W.of <= U.n) { ok(false, 'the syllabus should have a unit after the last written one for this part'); return; }
    const FULL5 = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
    const lastDay = W.days.filter((x) => x.unit === U.n)[0];
    const all = {};
    W.days.forEach((x) => { all[x.id] = FULL5; });
    const tests = {};
    W.units.forEach((u) => { tests[u.test] = result(u.test); });
    const long = { start: iso(-60), target: null, pace: 'fit', minutes: 30 };
    const noteOf = (id) => ({ src: id, wrong: 'x', at: Date.now() - DAY, step: 0, due: iso(2) });
    const measureOf = (pg) => pg.evaluate(() => window.gnCourse.written('A1').sessions);

    /* (1) one unit fewer: this build saves, the smaller copy keeps off */
    ctx = await phone(browser);
    const small = await withCourse(ctx, 'a build with one unit fewer, open all along', fewer);
    await fromHome(small, { plan: long, done: all, tests, mistakes: [noteOf(lastDay.d0), noteOf(D1.d0)] });
    await go(small, '');
    const less = await measureOf(small);
    await toTab(small, 'Progreso');
    page = await newPage(ctx, 'this build: it saves');
    await fromHome(page, null);
    await go(page, '');
    const mineN = await measureOf(page);
    await toTab(page, 'Progreso');
    await tap(page, exact('familia'), 450);
    const text1 = await stored(page);
    s = JSON.parse(text1);
    check(less < mineN && s.v === FORM && s.course.A1 === mineN && s.mistakes.some((m) => m.src === lastDay.d0) && !!s.done[lastDay.id], `this build saves its measure with the save (A1: ${mineN} written sessions; the build made with one unit fewer has ${less})`, { less, mineN, course: s.course });
    await tap(small, exact('calle'), 500);
    const kept1 = (await stored(small)) === text1;
    await toTab(small, 'Camino');
    const said1 = await has(small, NEWER);
    check(kept1 && said1, `a tab of the copy with one unit fewer, open before this build saved, writes nothing over that save (the notebook entry and the days of the unit it lacks stay in it), and its week path says «${NEWER}»`, { kept1, said1 });
    const again = await withCourse(ctx, 'a build with one unit fewer, opened on the save', fewer);
    await fromHome(again, null);
    await go(again, '');
    const said2 = (await screenOf(again)) === 'Main' && (await has(again, NEWER));
    await toTab(again, 'Progreso');
    await tap(again, exact('calle'), 450);
    await toTab(again, 'Cuaderno');
    const kept2 = (await stored(again)) === text1;
    check(said2 && kept2, `the copy with one unit fewer opened on this build's save shows the week path with «${NEWER}» and writes nothing`, { said2, kept2 });
    /* this build's code, pasted into the smaller copy on another phone: refused, and the first screen says why */
    const code = await page.evaluate(() => window.gnApp.exportProgress());
    const other = await phone(browser);
    const fresh = await withCourse(other, 'a build with one unit fewer, on another phone', fewer);
    await fromHome(fresh, null);
    await go(fresh, '');
    await tap(fresh, 'Pegá tu progreso', 500);
    await fresh.locator('#gn-stage textarea').first().fill(code);
    await tap(fresh, 'Usar este progreso', 700);
    t = await text(fresh);
    const alert1 = await fresh.evaluate(() => [...document.querySelectorAll('#gn-stage [role="alert"]')].map((e) => e.textContent.trim()).join(' | '));
    check((await screenOf(fresh)) === 'Goal' && /Ese código es de una versión más nueva de la app\. Cerrá la app, abrila de nuevo y pegalo otra vez\./.test(alert1) && !/Ese código no sirve/.test(t) && (await stored(fresh)) === null, 'a progress code of a build with more course is refused by the copy with less, and the first screen says why: «Ese código es de una versión más nueva de la app. Cerrá la app, abrila de nuevo y pegalo otra vez.»; nothing is saved', { alert1, stored: await stored(fresh) });
    await fresh.locator('#gn-stage textarea').first().fill('EPUA1:esto-no-es-un-codigo');
    await tap(fresh, 'Usar este progreso', 700);
    const alert2 = await fresh.evaluate(() => [...document.querySelectorAll('#gn-stage [role="alert"]')].map((e) => e.textContent.trim()).join(' | '));
    check(/Ese código no sirve: no cambió nada\./.test(alert2) && !/versión más nueva/.test(alert2), 'a code that does not read keeps its own words there («Ese código no sirve: no cambió nada. …»)', alert2);
    await other.close();
    await ctx.close();

    /* (2) one unit more: the larger copy saves what this build's course lacks, and this build keeps off */
    const dayMore = lastDay.id.replace(srcPre, dstPre);
    const itemMore = lastDay.d0.replace(srcPre, dstPre);
    ctx = await phone(browser);
    page = await newPage(ctx, 'this build, open all along');
    await fromHome(page, { plan: long, done: Object.assign({ [dayMore]: Object.assign({ kn: 2, kb: 1, say: 1 }, FULL5) }, all), tests, mistakes: [noteOf(itemMore), noteOf(D1.d0)] });
    await go(page, '');
    await toTab(page, 'Progreso');
    const big = await withCourse(ctx, 'a build with one unit more: it saves', more);
    await fromHome(big, null);
    await go(big, '');
    const moreN = await measureOf(big);
    await toTab(big, 'Progreso');
    await tap(big, exact('familia'), 450);
    const text3 = await stored(big);
    s = JSON.parse(text3);
    check(moreN > mineN && s.v === FORM && s.course.A1 === moreN && s.mistakes.some((m) => m.src === itemMore) && !!s.done[dayMore] && s.done[dayMore].kn === 2, `the build made with one unit more saves its own measure (A1: ${moreN}), the day of the unit this build lacks with its count of written words, and that unit's notebook entry`, { moreN, mineN, course: s.course, day: s.done[dayMore] });
    await tap(page, exact('calle'), 500);
    const kept3 = (await stored(page)) === text3;
    await toTab(page, 'Camino');
    const said3 = await has(page, NEWER);
    check(kept3 && said3, `a tab of this build, open before the larger copy saved, writes nothing over that save (the later unit's notebook entry and its count of written words stay in it), and its week path says «${NEWER}»`, { kept3, said3 });
    const mineAgain = await newPage(ctx, 'this build, opened on the larger copy\'s save');
    await fromHome(mineAgain, null);
    await go(mineAgain, '');
    const said4 = (await screenOf(mineAgain)) === 'Main' && (await has(mineAgain, NEWER));
    await toTab(mineAgain, 'Progreso');
    await tap(mineAgain, exact('trabajo'), 450);
    /* its code pasted here, over the save that is a later build's: the sheet says that a newer version is there */
    const codeMore = await big.evaluate(() => window.gnApp.exportProgress());
    await tap(mineAgain, 'Pegar un progreso', 500);
    await mineAgain.locator('#gn-stage textarea').first().fill(codeMore);
    await tap(mineAgain, 'Usar este progreso', 700);
    const alert3 = await mineAgain.evaluate(() => [...document.querySelectorAll('#gn-stage [role="alert"]')].map((e) => e.textContent.trim()).join(' | '));
    const kept4 = (await stored(mineAgain)) === text3;
    check(said4 && kept4 && /hay una versión más nueva de la app/.test(alert3), `this build opened on the larger copy's save shows «${NEWER}» and writes nothing, by a place marked or by a code pasted`, { said4, kept4, alert3 });
    await ctx.close();
    /* the larger copy's code pasted into this build on a phone with a progress of its own: Progreso's sheet says why */
    ({ ctx, page } = await learner('this build, a progress of its own: the larger copy\'s code', { plan, done: { [D1.id]: FULL } }));
    await toTab(page, 'Progreso');
    const own = await stored(page);
    await tap(page, 'Pegar un progreso', 500);
    await page.locator('#gn-stage textarea').first().fill(codeMore);
    await tap(page, 'Usar este progreso', 700);
    const alert4 = await page.evaluate(() => { const el = [...document.querySelectorAll('#gn-stage [role="alert"]')][0]; if (!el) return null; const r = el.getBoundingClientRect(); const d = el.closest('[role="dialog"]').getBoundingClientRect(); return { text: el.textContent.trim(), inside: r.left >= d.left && r.right <= d.right && r.bottom <= d.bottom && r.top >= d.top, lines: Math.round(r.height / (parseFloat(getComputedStyle(el).lineHeight) || 19)) }; });
    check(!!alert4 && /^Ese código es de una versión más nueva de la app\. Cerrá la app, abrila de nuevo y pegalo otra vez\.$/.test(alert4.text) && alert4.inside && (await stored(page)) === own && (await screenOf(page)) === 'Progress', 'a progress code of a build with more course, pasted on Progreso: the sheet says «Ese código es de una versión más nueva de la app. Cerrá la app, abrila de nuevo y pegalo otra vez.» inside its box, and the progress here is untouched', alert4);
    await shot(page, 'R14-code-of-a-later-build');
    await ctx.close();
  });
