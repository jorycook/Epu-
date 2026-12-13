    /* A sitting that a build of form 1 saved is read whole by this build; and once this build has saved, that build
       keeps off the sitting. Two builds published in form 1 are run: the one the phones ran when the sitting first
       had to be read, and the newest. */
    for (const commit of [PUBLISHED[0], FORM1_NEWEST]) {
      await step('K5 a sitting saved by a build published before (' + commit + ')', async () => {
        const dir = builtBefore(commit);
        if (!dir) return;
        ctx = await twoBuilds();
        const old = await older(ctx, 'the build of ' + commit + ': part 1 handed in', dir);
        await fromHome(old, Object.assign({ v: 1 }, atExam(0)));
        await go(old, '');
        const was = await buildOf(old);
        await toExam(old, 1);
        for (let i = 0; i < E.P1.length; i++) { await tap(old, option(E.P1[i], E.P1[i].answer), 300); await tap(old, i < E.P1.length - 1 ? exact('Siguiente') : exact('Hoja de respuestas'), 400); }
        await tap(old, exact('Entregar'), 800);
        const wrote = await examOf(old);
        const textOld = await storedText(old);
        await old.close();
        page = await newPage(ctx, 'this build, on the sitting of the build of ' + commit);
        await fromHome(page, null);
        await go(page, '');
        const now = await buildOf(page);
        const untouched = (await storedText(page)) === textOld;
        t = await tabOf(page);
        check(!!was && !!now && was !== now && JSON.parse(textOld).v === 1 && untouched && !!wrote && wrote.partial === true && (wrote.done || []).join() === 'P1' && /EN CURSO/.test(t) && t.includes('1 de 5 partes entregadas.') && /Seguir con la parte 2/.test(t), 'a sitting with part 1 handed in, saved in form 1 by the build of ' + commit + ' (' + was + '; this one is ' + now + '): opening it writes nothing, the tab says «1 de 5 partes entregadas.» and offers «Seguir con la parte 2»', { was, now, untouched, wrote: wrote && wrote.done, tab: t.slice(0, 300) });
        const brief = await fromTab(page, 2);
        t = await text(page);
        const e = await examOf(page);
        const held = (x) => JSON.stringify(x && [x.partial, x.done, x.parts, x.a, x.used, x.started, x.until, x.at]);
        check(brief.includes('Lo entregado quedó guardado.') && /Antes de la parte 2/.test(t) && !(await resumedOf(page)).said && held(e) === held(wrote), 'its briefing says «Lo entregado quedó guardado.», «Seguir con la parte 2» leads to the pause before part 2, and what the sitting holds is untouched', { head: t.slice(0, 160), e, wrote });
        await page.close();
        /* this build saves (form 2 from here on); the older build, opened again, shows the notice and writes nothing,
           whatever is tapped in its exam */
        const mark = await newPage(ctx, 'this build: a save of its own');
        await fromHome(mark, null);
        await go(mark, '');
        await tap(mark, { sel: '#gn-stage nav a:has-text("Progreso")' }, 600);
        await tap(mark, exact('familia'), 450);
        const textNew = await storedText(mark);
        const mine = JSON.parse(textNew);
        await mark.close();
        const again = await older(ctx, 'the build of ' + commit + ', on the save of form ' + FORM, dir);
        await fromHome(again, null);
        await go(again, '');
        const said = (await screenOf(again)) === 'Main' && (await has(again, NEWER_NOTICE));
        await tabOf(again);
        await fromTab(again, 2);
        await again.waitForTimeout(400);
        check(mine.v === FORM && held((mine.exams || {}).A1) === held(wrote) && said && (await storedText(again)) === textNew, 'once this build has saved (form ' + FORM + ', the sitting as it was), the build of ' + commit + ' opened again says «' + NEWER_NOTICE + '» and writes nothing, its exam opened and «Seguir con la parte 2» tapped', { v: mine.v, said, same: (await storedText(again)) === textNew });
      });
    }

    await step('K5 a part under way and a message handed in, saved by the newest build of form 1', async () => {
      const dir = builtBefore(FORM1_NEWEST);
      if (!dir) return;
      /* part 1 with two answers and nothing handed in (a sitting that is only a draft) */
      ctx = await twoBuilds();
      let old = await older(ctx, 'the newest build of form 1: part 1, two answers', dir);
      await fromHome(old, Object.assign({ v: 1 }, atExam(0)));
      await go(old, '');
      const was = await buildOf(old);
      await toExam(old, 1);
      await tap(old, option(E.P1[0], E.P1[0].answer), 300);
      await tap(old, exact('Siguiente'), 300);
      await tap(old, option(E.P1[1], E.P1[1].answer), 300);
      let wrote = await examOf(old);
      let textOld = await storedText(old);
      await old.close();
      page = await newPage(ctx, 'this build, on that part under way');
      await fromHome(page, null);
      await go(page, '');
      const now = await buildOf(page);
      let untouched = (await storedText(page)) === textOld;
      t = await tabOf(page);
      const brief = await fromTab(page, 1);
      const first = await pressed(page, option(E.P1[0], E.P1[0].answer));
      await tap(page, exact('Siguiente'), 300);
      const second = await pressed(page, option(E.P1[1], E.P1[1].answer));
      let e = await examOf(page);
      check(!!was && !!now && was !== now && JSON.parse(textOld).v === 1 && untouched && !!wrote && wrote.partial === true && Array.isArray(wrote.done) && !wrote.done.length && /EN CURSO/.test(t) && t.includes('Todavía no entregaste ninguna parte.') && /Seguir con la parte 1/.test(t) && brief.includes('Lo que hiciste quedó guardado.') && first && second && !!e && e.a[E.P1[0].id] === E.P1[0].answer && e.a[E.P1[1].id] === E.P1[1].answer && Array.isArray(e.done) && !e.done.length,
        'part 1 with two answers and nothing handed in, saved in form 1 by the newest build of that form (' + was + '): this build reads it whole (opening it writes nothing): the tab says «Todavía no entregaste ninguna parte.» and offers «Seguir con la parte 1», which opens with both answers marked', { was, now, untouched, wrote, tab: t.slice(0, 200), first, second, e });
      await ctx.close();
      /* part 4 with its message handed in and no criterion rated (the sitting's mark `p4In`) */
      ctx = await twoBuilds();
      old = await older(ctx, 'the newest build of form 1: the message of part 4 handed in', dir);
      await fromHome(old, Object.assign({ v: 1 }, atExam(3)));
      await go(old, '');
      await toExam(old, 4);
      const whole = await normed(old, E.P4[0]);
      await box(old).fill(E.P4[0]);
      await old.waitForTimeout(250);
      await tap(old, 'Entregar y evaluarme', 500);
      await tap(old, exact('Entregar'), 800);
      wrote = await examOf(old);
      textOld = await storedText(old);
      await old.close();
      page = await newPage(ctx, 'this build, on that message');
      await fromHome(page, null);
      await go(page, '');
      untouched = (await storedText(page)) === textOld;
      await tabOf(page);
      await fromTab(page, 4);
      t = await text(page);
      e = await examOf(page);
      check(JSON.parse(textOld).v === 1 && untouched && !!wrote && wrote.p4In === true && (wrote.done || []).join() === 'P1,P2,P3' && /Parte 4 de 5 · te evaluás con la guía/.test(t) && (await box(page).count()) === 0 && (await mineOf(page)) === whole && !!e && e.p4In === true && !!e.text && e.text[0] === whole && !!e.used && e.used.P4 === wrote.used.P4,
        'the message of part 4 handed in with the newest build of form 1 (the sitting says so: `p4In`): this build reads it whole, and part 4 opens at its rating, the message shown as it was handed in, with no box to write in', { untouched, wrote: wrote && { p4In: wrote.p4In, done: wrote.done, used: wrote.used }, head: t.slice(0, 160), e: e && { p4In: e.p4In, text: e.text, used: e.used } });
    });

