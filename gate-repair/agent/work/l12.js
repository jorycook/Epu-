  /* ----- item 4: a run and a result of the newest build of form 1, read by this build ----- */
  await step('L12 a run with plays and marks, and a result with a question read, saved by the newest build of form 1', async () => {
    const dir = builtBefore(FORM1_NEWEST);
    if (!dir) return;
    /* that build, by taps, with the clips it ships: the first heard question read by choice and answered, the second
       played and answered; then the test left there (whole: false), or taken to its end */
    const walkOld = async (c, whole) => {
      const old = await older(c, 'the newest build of form 1: ' + (whole ? 'the test taken, one question read' : 'a question read, the next played, the test left'), dir);
      await fromHome(old, Object.assign({ v: 1 }, withRun(Q1)));
      await go(old, '');
      const was = await buildOf(old);
      await toRun(old);
      let came = await clipIn(old, it1.id);
      await tap(old, READ, 800);
      await answerOne(old, it1, true);
      await tap(old, 'Siguiente', 400);
      came = (await clipIn(old, it2.id)) && came;
      await answerOne(old, it2, true);
      await tap(old, 'Siguiente', 400);
      if (whole) {
        came = (await clipIn(old, it3.id)) && came;
        await answerOne(old, it3, true);
        await tap(old, exact('Terminar'), 700);
      }
      const text0 = await storedText(old);
      await old.close();
      return { was, came, text0 };
    };
    /* (1) the run: read whole, and taken to its end here */
    ctx = await phone(browser, { serviceWorkers: 'block' });
    let made = await walkOld(ctx, false);
    let from = JSON.parse(made.text0);
    const mine = (from.runs || {})[T.id] || null;
    page = await newPage(ctx, 'this build, on the run of the newest build of form 1');
    await fromHome(page, null);
    await go(page, '');
    const now = await buildOf(page);
    let untouched = (await storedText(page)) === made.text0;
    await toIntro(page);
    t = await text(page);
    await tap(page, /(Empezar|Seguir con) la prueba/, 800);
    run = await runOf(page);
    check(made.came && !!made.was && !!now && made.was !== now && from.v === 1 && !!mine && mine.i === Q3 && mark(mine, Q1) === 'read' && plays(mine, Q2) === 1 && untouched && t.includes('Seguir con la prueba') && (await dotsOf(page)) === at(Q3) && !!run && JSON.stringify(run.a) === JSON.stringify(mine.a) && JSON.stringify(run.p) === JSON.stringify(mine.p) && JSON.stringify(run.r) === JSON.stringify(mine.r),
      'a week test left with the newest build of form 1 (' + made.was + '), its first heard question read by choice and its second played once: this build (' + now + ') reads the run whole (opening the save writes nothing), offers it and opens on the question it had reached, with every answer, play and mark as that build saved them', { came: made.came, untouched, mine: mine && { i: mine.i, p: mine.p, r: mine.r }, run: run && { i: run.i, p: run.p, r: run.r }, dots: await dotsOf(page) });
    await clipIn(page, it3.id);
    await answerOne(page, it3, true);
    await tap(page, exact('Terminar'), 700);
    const rows = await rowsOf(page);
    s = await saved(page);
    let res = (s.tests || {})[T.id];
    check(s.v === FORM && !!res && !!res.areas[AREA] && res.areas[AREA].read === 1 && res.score === N && rows.length === N && / · sin audio$/.test(rows[Q1].title) && rows[Q2].title === (Q2 + 1) + ' · ' + it2.areaEs && rows.filter((r) => /sin audio/.test(r.title)).length === 1,
      'taken to its end here, the result counts what that build kept: the question read there says «sin audio», the one played there does not, and the saved result (form ' + FORM + ') holds `read`: 1 with every answer right', { areas: res && res.areas, titles: rows.slice(Q1).map((r) => r.title) });
    await ctx.close();
    /* (2) the result: the test taken to its end with that build, one question read */
    ctx = await phone(browser, { serviceWorkers: 'block' });
    made = await walkOld(ctx, true);
    from = JSON.parse(made.text0);
    const theirs = (from.tests || {})[T.id] || null;
    page = await newPage(ctx, 'this build, on the result of the newest build of form 1');
    await fromHome(page, null);
    await go(page, '');
    untouched = (await storedText(page)) === made.text0;
    await toTaken(page);
    const b = await barOf(page);
    await tap(page, { aria: 'Cerrar' }, 700);
    await tap(page, { sel: '#gn-stage nav a:has-text("Progreso")' }, 600);
    await tap(page, exact('familia'), 450);
    s = await saved(page);
    res = (s.tests || {})[T.id];
    check(made.came && from.v === 1 && !!theirs && !!theirs.areas[AREA] && theirs.areas[AREA].read === 1 && untouched && b.line === LINE(OF, 1) && b.name === NAMED(OF, 1, false) && s.v === FORM && JSON.stringify(res) === JSON.stringify(theirs),
      'a week test taken with the newest build of form 1, one of its heard questions read: this build reads the result whole (opening the save writes nothing): the bar says «' + LINE(OF, 1) + '», and the save it writes (form ' + FORM + ') holds the result as that build saved it, `read` with it', { came: made.came, untouched, theirs: theirs && theirs.areas, b, res: res && res.areas });
  });

  /* ----- a result with `read` in a save of form 2, and the builds published before ----- */
  /* Over a save of their own form bd85b6d and f9d98cc write a result back without `read`. A save of form 2 they leave
     alone, as the newest build of form 1 does: the notice, and nothing written */
  for (const commit of ['bd85b6d', 'f9d98cc', FORM1_NEWEST]) {
    await step('L12 a result with questions read in a save of form ' + FORM + ', and the build published before (' + commit + ')', async () => {
      const dir = builtBefore(commit);
      if (!dir) return;
      const next = W.tests.filter((x) => x.unit > T.unit)[0];
      if (!next) { pass('the course has no week test after its first: a build has no page of another test to open and close beside the result'); return; }
      /* the unit whole, its test taken with every heard question read: the week path is on the week after */
      const state = atTest({ tests: Object.assign(results(T.before), { [T.id]: withRead(T.id, OF) }) });
      /* a change of a build's own, in any build: the next week's test opened from the path and closed again */
      const change = async (pg) => { await toIntro(pg); const said = await text(pg); await tap(pg, { aria: 'Cerrar' }, 700); return said; };
      ctx = await phone(browser, { serviceWorkers: 'block' });
      page = await newPage(ctx, 'this build: a result with every heard question read');
      await fromHome(page, state);
      await go(page, '');
      const now = await buildOf(page);
      await change(page);
      const mine = ((await saved(page)).tests || {})[T.id] || null;
      await toTaken(page);
      const b0 = await barOf(page);
      const textMine = await storedText(page);
      await page.close();
      /* the build published before, on the same save: the notice, and its change is not saved */
      const old = await older(ctx, 'the build published before (' + commit + '), on the save of form ' + FORM, dir);
      await fromHome(old, null);
      await go(old, '');
      const was = await buildOf(old);
      const said = (await screenOf(old)) === 'Main' && (await has(old, NEWER_NOTICE));
      const intro = await change(old);
      const kept = (await storedText(old)) === textMine;
      await old.close();
      check(!!was && !!now && was !== now && JSON.parse(textMine).v === FORM && b0.line === LINE(OF, OF) && !!mine && !!mine.areas[AREA] && mine.areas[AREA].read === OF && said && /Empezar la prueba/.test(intro) && kept, 'a result with every question of «' + it1.areaEs + '» read, in a save of form ' + FORM + ' (its bar says «' + LINE(OF, OF) + '»); then the build published before (' + was + '; this one is ' + now + ') opens the save: its week path says «' + NEWER_NOTICE + '», and it writes nothing, another test\'s page opened and closed', { was, now, said, kept, mine: mine && mine.areas, b0 });
      /* this build again */
      page = await newPage(ctx, 'this build again: the result as it was');
      await fromHome(page, null);
      await go(page, '');
      await toTaken(page);
      const b1 = await barOf(page);
      t = await text(page);
      s = await saved(page);
      check(b1.line === LINE(OF, OF) && b1.name === NAMED(OF, OF, false) && t.includes('Respuestas correctas') && JSON.stringify((s.tests || {})[T.id]) === JSON.stringify(mine), 'back in this build the result is as it was: its bar still says «' + LINE(OF, OF) + '», and the save holds the number of questions read', { b1, res: (s.tests || {})[T.id] });
    });
  }

