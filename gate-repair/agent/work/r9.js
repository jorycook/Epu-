  await step('R9 a save that an older build wrote last', async () => {
    /* A phone may hold a save of form 1 that one of the two builds published first wrote last, after a later build of
       form 1 had been at it. Those two keep of a day's progress the steps they know (g, ks, kw, k, r) and carry what
       stands beside `done` as it is (doneMore, where the later builds of form 1 kept the round said and the words
       written a second time); and they write the week's «lo usé» chips into `exposure`, where the later builds no
       longer read. Both are run here, after the newest build of form 1. This build reads such a save whole, and will
       for good: the steps come back from doneMore, and a place marked in the older copy counts once. What it writes
       is form 2, with no second copy beside `done`: no build of form 1 writes over it (step R11). */
    const A = study[0];
    const B = study[1] || study[0];
    const knA = A.spell.length || undefined;
    const newest = builtBefore(FORM1_NEWEST);
    for (const commit of newest ? FORM1_OLDEST : []) {
      const dir = builtBefore(commit);
      if (!dir) continue;
      ctx = await twoBuilds();
      /* the newest build of form 1: the round said and the words written are saved twice, «familia» goes to the log */
      const last = await older(ctx, 'the newest build of form 1', newest);
      await fromHome(last, { v: 1, plan, cur: B.id, done: { [A.id]: Object.assign({ say: 1 }, knA ? { kn: knA } : {}, FULL), [B.id]: { g: 2, say: 1 } } });
      await go(last, '');
      await toTab(last, 'Progreso');
      await tap(last, exact('familia'), 450);
      const one = await saved(last);
      await last.close();
      /* one of the two builds published first: it marks «WhatsApp» its way, and writes the save its way */
      const old = await older(ctx, 'the build of ' + commit, dir);
      await fromHome(old, null);
      await go(old, '');
      await toTab(old, 'Progreso');
      await tap(old, exact('WhatsApp'), 450);
      const textOld = await stored(old);
      const two = JSON.parse(textOld);
      await old.close();
      check(one.v === 1 && one.doneMore && one.doneMore[B.id] && one.doneMore[B.id].say === 1 && one.done[B.id].say === 1 && one.used && one.used.log.length === 1
        && two.v === 1 && !two.done[B.id].say && !two.done[A.id].say && !two.done[A.id].kn && two.doneMore && two.doneMore[B.id].say === 1 && two.doneMore[A.id].kn === knA && !!two.exposure && two.exposure.with.join() === 'whatsapp' && two.used.log.length === 1,
        `the build of ${commit}, writing after the newest build of form 1: the round said and the words written are gone from \`done\` and stand beside it (doneMore), and the place it marked is in \`exposure\`, not in the log`, { first: { done: one.done, doneMore: one.doneMore, used: one.used }, then: { done: two.done, doneMore: two.doneMore, exposure: two.exposure, used: two.used } });
      /* this build, on that save */
      page = await newPage(ctx, 'this build, on the save that the build of ' + commit + ' wrote last');
      await fromHome(page, null);
      await go(page, '');
      const untouched = (await stored(page)) === textOld;
      await toDay(page);
      t = await pills(page);
      check(untouched && /Decir, hecho/.test(t) && !(await has(page, 'Antes, decilo vos')), 'read by this build (opening it writes nothing), the day still shows «Decir, hecho» and does not offer the round again', { untouched, pills: t });
      await tap(page, { aria: 'Volver al camino de la semana' }, 500);
      await toTab(page, 'Progreso');
      const line = async () => (/esta semana \d+ · en total \d+/.exec(await text(page)) || [''])[0];
      const first = await line();
      check(first === 'esta semana 2 · en total 2', 'the place marked in the older copy counts once, beside the one in the log: Progreso says «esta semana 2 · en total 2»', { first, stored: textOld.slice(0, 400) });
      await tap(page, exact('trabajo'), 450);
      s = await saved(page);
      const places = s.used.log.map((e) => e.w).sort().join();
      check(s.v === FORM && !('doneMore' in s) && s.done[B.id].say === 1 && s.done[A.id].say === 1 && s.done[A.id].kn === knA && places === 'familia,trabajo,whatsapp' && (await line()) === 'esta semana 3 · en total 3',
        `and the next save is form ${FORM}: the round and the count are inside \`done\` again, nothing stands beside it, and the log holds the three places once each`, { v: s.v, keys: Object.keys(s), done: s.done, used: s.used });
      await reload(page);
      await toTab(page, 'Progreso');
      const s2 = await saved(page);
      check((await line()) === 'esta semana 3 · en total 3' && s2.used.log.length === 3, 'opened again, the count is the same: a place taken over from the older copy\'s chips is not taken a second time', { line: await line(), used: s2.used });
      await ctx.close();
    }
    /* what stands beside `done` in a save of form 1 is read as carefully as `done` itself: only steps of a day that is
       in `done`, only the later steps, never more than a step can be; and it is not written again */
    ({ ctx, page } = await learner('doneMore that does not fit', { v: 1, plan, cur: B.id, done: { [B.id]: { g: 2 } }, doneMore: { [B.id]: { say: 7, g: 3, k: 1, kn: 99, x: 1 }, [A.id]: { say: 1 }, zzz: { say: 1 }, [W.units.length ? W.units[0].test : 'a1u01t']: { say: 1 } } }));
    await toTab(page, 'Progreso');
    await tap(page, exact('familia'), 400);
    s = await saved(page);
    const spellB = B.spell.length;
    check(s.v === FORM && Object.keys(s.done).join() === B.id && s.done[B.id].g === 2 && s.done[B.id].say === 1 && !s.done[B.id].k && (s.done[B.id].kn || 0) === Math.min(40, spellB) && !('doneMore' in s), 'a doneMore that does not fit, in a save of form 1: only a day that is in `done` takes from it, only the later steps (not g or k), and none past what the step can be; the save written then has none', { done: s.done, keys: Object.keys(s) });
    await ctx.close();
    /* in a save of form 2 nothing is read from beside `done`: no build that writes form 2 puts anything there */
    ({ ctx, page } = await learner('doneMore in a save of form 2', { plan, cur: B.id, done: { [B.id]: { g: 2 } }, doneMore: { [B.id]: { say: 1 } } }));
    await toDay(page);
    t = await pills(page);
    await tap(page, { aria: 'Volver al camino de la semana' }, 500);
    await toTab(page, 'Progreso');
    await tap(page, exact('familia'), 400);
    s = await saved(page);
    check(!/Decir, hecho/.test(t) && !s.done[B.id].say && !('doneMore' in s), `a doneMore in a save of form ${FORM} is not read (the day's round is not done) and not kept`, { pills: t, done: s.done, keys: Object.keys(s) });
    await ctx.close();
  });

