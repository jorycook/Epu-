  /* ----- item 2: a run with plays in a save of form 2, and the builds published before ----- */
  /* No build of form 1 writes over a save of form 2. bd85b6d knows runs but not their plays and marks (over a save of
     its own form it writes a run back without them); f9d98cc does not know runs; the newest build of form 1 knows all
     of it. Each opens the save, shows the notice, and writes nothing. (Step L12 has the run and the result that the
     newest build of form 1 saves, read by this build.) */
  for (const commit of ['bd85b6d', 'f9d98cc', FORM1_NEWEST]) {
    await step('L9 a run with plays in a save of form ' + FORM + ', and the build published before (' + commit + ')', async () => {
      const dir = builtBefore(commit);
      if (!dir) return;
      if (!QUICK) { pass(noClips); return; }
      ctx = await phone(browser, { serviceWorkers: 'block' });
      await ctx.addInitScript(SPY);
      page = await newPage(ctx, 'this build: a heard question played and left behind');
      await fromHome(page, withRun(Q1));
      await sounds(page, FILE, { put: { [it1.id]: QUICK.key } });
      await go(page, '');
      const now = await buildOf(page);
      await toRun(page);
      await clipIn(page, it1.id);
      await answerOne(page, it1, true);
      await tap(page, 'Siguiente', 400);
      const mine = await runOf(page);
      const textMine = await storedText(page);
      await page.close();
      /* the build published before, on the same save: the notice, and a change of its own that is not saved (the
         test's first page opened and closed) */
      const old = await older(ctx, 'the build published before (' + commit + '), on the save of form ' + FORM, dir);
      await fromHome(old, null);
      await go(old, '');
      const was = await buildOf(old);
      const said = (await screenOf(old)) === 'Main' && (await has(old, NEWER_NOTICE));
      await toIntro(old);
      await tap(old, { aria: 'Cerrar' }, 700);
      const kept = (await storedText(old)) === textMine;
      await old.close();
      check(!!was && !!now && was !== now && JSON.parse(textMine).v === FORM && plays(mine, Q1) === 1 && !mark(mine, Q1) && !!mine && mine.i === Q2 && said && kept, 'a heard question played once (a clip this check put there) and left behind, in a save of form ' + FORM + '; then the build published before (' + was + '; this one is ' + now + ') opens the save: its week path says «' + NEWER_NOTICE + '», and it writes nothing, the test\'s page opened and closed', { was, now, said, kept, mine: mine && { i: mine.i, p: mine.p, r: mine.r } });
      /* this build again */
      page = await newPage(ctx, 'this build again: the run as it was');
      await fromHome(page, null);
      await sounds(page, FILE, { put: { [it1.id]: QUICK.key, [it2.id]: QUICK.key, [it3.id]: QUICK.key } });
      await go(page, '');
      await toIntro(page);
      t = await text(page);
      await tap(page, /(Empezar|Seguir con) la prueba/, 800);
      run = await runOf(page);
      check(t.includes('Seguir con la prueba') && (await dotsOf(page)) === at(Q2) && !!run && JSON.stringify(run.a) === JSON.stringify(mine.a) && plays(run, Q1) === 1 && !mark(run, Q1), 'back in this build no answer is lost, the test goes on from the question it had reached, and the play of the question left behind is still counted', { intro: t.slice(0, 160), dots: await dotsOf(page), run: run && { i: run.i, p: run.p, r: run.r } });
    });
  }

