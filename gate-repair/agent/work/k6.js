    /* A week test left under way (`runs`) and the builds published before. The two that the phones ran when runs were
       first kept do not know them, and carry the field as it is: a save of form 1 that such a build wrote last still
       holds the run, and this build reads it whole; where that build took the test to its end meanwhile, the run is
       stale and this build drops it. The run is begun by the newest build of form 1, and every build is the real one */
    for (const commit of PUBLISHED) {
      await step('K6 a run in a save of form 1, through the build published before (' + commit + ')', async () => {
        const dir = builtBefore(commit);
        const newest = builtBefore(FORM1_NEWEST);
        if (!dir || !newest) return;
        /* the newest build of form 1: a week test begun, three questions left behind */
        const begin = async () => {
          const c = await twoBuilds();
          const first = await older(c, 'the newest build of form 1: a week test begun', newest);
          await fromHome(first, Object.assign({ v: 1 }, atTest()));
          await go(first, '');
          const made = await buildOf(first);
          await toTest(first);
          const list = await itemsOf(first, W.test.items);
          for (let i = 0; i < 3; i++) { await answerOne(first, list[i], true); await tap(first, 'Siguiente', 300); }
          await first.close();
          return { c, made, list };
        };
        let { c, made, list } = await begin();
        ctx = c;
        /* the build published before, on the same save: it knows nothing of the run (its page offers the test as
           new), and it saves a change of its own: the test's page opened and closed */
        let old = await older(ctx, 'the build published before (' + commit + '): the test\'s page opened and closed', dir);
        await fromHome(old, null);
        await go(old, '');
        const was = await buildOf(old);
        const wrote = await saved(old);
        const mine = (wrote.runs || {})[W.test.id];
        await toIntro(old);
        const offers = await text(old);
        await tap(old, { aria: 'Cerrar' }, 700);
        const through = await saved(old);
        const textOld = await storedText(old);
        await old.close();
        check(!!was && !!made && was !== made && through.v === 1 && !!mine && mine.i === 3 && offers.includes('Empezar la prueba') && !offers.includes('Seguir con la prueba') && wrote.cur === W.test.id && through.cur === null && JSON.stringify(through.runs) === JSON.stringify(wrote.runs), 'a week test left on its fourth question with the newest build of form 1 (' + made + '), then the build published before (' + was + ') opens the same save and saves a change of its own: it offers the test as new, and what it writes still holds the run, untouched', { was, made, mine: mine || null, cur: [wrote.cur, through.cur], runs: through.runs });
        if (!mine) return;
        /* this build: the run is whole */
        page = await newPage(ctx, 'this build: the run came whole');
        await fromHome(page, null);
        await go(page, '');
        const now = await buildOf(page);
        const untouched = (await storedText(page)) === textOld;
        await toIntro(page);
        t = await text(page);
        await tap(page, /(Empezar|Seguir con) la prueba/, 800);
        let r = (await runsOf(page))[W.test.id];
        check(!!now && now !== made && now !== was && untouched && t.includes('Seguir con la prueba') && t.includes(lineOf(mine)) && (await dotsOf(page)) === 'Pregunta 4 de ' + list.length && (await resumedOf(page)).said === 1 && !!r && r.i === 3 && r.ids.join() === mine.ids.join() && JSON.stringify(r.a) === JSON.stringify(mine.a), 'read by this build (' + now + '; opening the save writes nothing) the run is whole: the test\'s page says «' + lineOf(mine) + '» and the runner opens on question 4 with the answers given', { untouched, intro: t.slice(0, 300), dots: await dotsOf(page), r: r && { i: r.i, a: r.a } });
        await ctx.close();
        /* the same again, and the build published before takes the whole test: it saves the result, and carries the
           run along */
        ({ c, made, list } = await begin());
        ctx = c;
        old = await older(ctx, 'the build published before (' + commit + '): the test taken', dir);
        await fromHome(old, null);
        await go(old, '');
        const held = (await saved(old)).runs;
        await toTest(old);
        const asked = await itemsOf(old, await old.evaluate((u) => window.gnCourse.unit(u).test, W.test.unit));
        for (let i = 0; i < asked.length; i++) { await answerOne(old, asked[i], true); await tap(old, i < asked.length - 1 ? 'Siguiente' : exact('Terminar'), 250); }
        const after = await saved(old);
        await old.close();
        const res = (after.tests || {})[W.test.id];
        check(after.v === 1 && !!res && res.score === asked.length && !!held && !!held[W.test.id] && JSON.stringify(after.runs) === JSON.stringify(held), 'the build published before takes the test to its end: it saves the result, and the run, which it does not know, is still in what it writes', { res, runs: after.runs });
        /* this build: the run is stale (its test has a result) and is dropped; the result stays */
        page = await newPage(ctx, 'this build: the test was finished meanwhile');
        await fromHome(page, null);
        await go(page, '');
        const path0 = await text(page);
        await toTab(page, 'Examen');
        await toTab(page, 'Camino');
        s = await saved(page);
        await tap(page, { sel: '#gn-stage a[href="WeekTest.dc.html"]' }, 700).catch(() => {});
        t = await text(page);
        check(s.v === FORM && !(W.test.id in (s.runs || {})) && JSON.stringify((s.tests || {})[W.test.id]) === JSON.stringify(res) && !path0.includes('Seguir con la prueba') && !t.includes('Seguir con la prueba') && !t.includes('Empezar la prueba'), 'read by this build the run is stale (its test was finished meanwhile): it is dropped when the save is read, the result stays as the other build saved it, and no page offers to go on with the test', { v: s.v, runs: s.runs, res: (s.tests || {})[W.test.id], page: t.slice(0, 200) });
      });
    }

    /* A run in a save of form 2: no build of form 1 writes over it. The two builds that do not know runs, and the
       newest build of form 1, which knows them: each opens the save, shows the notice, and writes nothing, whatever
       is done in its test */
    for (const commit of PUBLISHED.concat([FORM1_NEWEST])) {
      await step('K6 a run in a save of form ' + FORM + ', and the build published before (' + commit + ')', async () => {
        const dir = builtBefore(commit);
        if (!dir) return;
        ctx = await twoBuilds();
        page = await newPage(ctx, 'this build: a week test begun');
        await fromHome(page, atTest());
        await go(page, '');
        const now = await buildOf(page);
        await toTest(page);
        const list = await itemsOf(page, W.test.items);
        for (let i = 0; i < 3; i++) { await answerOne(page, list[i], true); await tap(page, 'Siguiente', 300); }
        const mine = (await runsOf(page))[W.test.id];
        const textMine = await storedText(page);
        await page.close();
        /* the build published before, on that save: the notice; its test's page, its runner, a question answered */
        const old = await older(ctx, 'the build published before (' + commit + '), on the save of form ' + FORM, dir);
        await fromHome(old, null);
        await go(old, '');
        const was = await buildOf(old);
        const said = (await screenOf(old)) === 'Main' && (await has(old, NEWER_NOTICE));
        await toIntro(old);
        await tap(old, /(Empezar|Seguir con) la prueba/, 800);
        const asked = await itemsOf(old, await old.evaluate((u) => window.gnCourse.unit(u).test, W.test.unit));
        const at = +((/^Pregunta (\d+) de/.exec(await dotsOf(old)) || [])[1] || 0);
        if (at) { await answerOne(old, asked[at - 1], true); await tap(old, 'Siguiente', 400); }
        const kept = (await storedText(old)) === textMine;
        await old.close();
        check(!!was && !!now && was !== now && JSON.parse(textMine).v === FORM && !!mine && mine.i === 3 && said && at > 0 && kept, 'a week test left on its fourth question in a save of form ' + FORM + ', then the build published before (' + was + '; this one is ' + now + ') opens the save: its week path says «' + NEWER_NOTICE + '», and it writes nothing, its test opened and a question answered there', { was, now, said, at, kept, mine: mine || null });
        if (!mine) return;
        /* this build again: the run is whole */
        page = await newPage(ctx, 'this build again: the run is as it was');
        await fromHome(page, null);
        await go(page, '');
        await toIntro(page);
        t = await text(page);
        await tap(page, /(Empezar|Seguir con) la prueba/, 800);
        check(t.includes('Seguir con la prueba') && t.includes(lineOf(mine)) && (await dotsOf(page)) === 'Pregunta 4 de ' + list.length && (await resumedOf(page)).said === 1, 'back in this build the run is as it was: the test\'s page says «' + lineOf(mine) + '» and the runner opens on question 4', { intro: t.slice(0, 300), dots: await dotsOf(page) });
      });
    }

