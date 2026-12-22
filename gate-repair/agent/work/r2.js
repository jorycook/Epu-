  await step('R2 the words written are the ones the lesson asked for', async () => {
    /* a learner who typed one of the day's words before (in Escribir, or on an earlier day): the words lesson does not
       ask for it again, and the sealed day counts what was written here, not the day's list. The lesson is done whole
       with this build, from its first page on: the day then carries the mark that its writing began under the count
       (kb), which is what lets its page say a number short of its list. (Step R12 has the days without the mark: the
       lessons in which a build that keeps no count had a hand.) */
    const d = study.filter((x) => x.spell.length >= 2)[0];
    if (!d) ok(false, 'a written study day with two words or more to write should exist for this part');
    else {
      const before = d.spell[0];
      const n = d.spell.length;
      ({ ctx, page } = await learner('one word typed before', { plan, cur: d.id, done: { [d.id]: { g: 3, r: 1 } }, typed: [before] }));
      await toDay(page);
      const todo = await wordsLesson(page, d.id, null);
      s = await saved(page);
      check(todo.length === n - 1 && todo.indexOf(before) < 0 && s.done[d.id].kw === 1 && s.done[d.id].k === 1 && s.done[d.id].kn === todo.length && s.done[d.id].kb === 1 && !('doneMore' in s), `the words lesson asks for the ${n - 1} words not typed before (of the day's ${n}), saves how many it wrote (kn ${n - 1}) and that its writing began under the count (kb); nothing is saved a second time beside \`done\``, { todo, done: s.done[d.id], keys: Object.keys(s) });
      t = await text(page);
      check(t.includes('¡Día ' + d.day + ' completo!') && cameTo(t).includes(written(n - 1)) && !t.includes(written(n)), `the sealed day says «${written(n - 1)}»: what was written today, not the ${n} of the day's list`, t.slice(-420));
      await shot(page, 'R02-today-written');
      await ctx.close();
      /* What the day's page says for each thing a save can hold (the day put on the page whole, through the hook). A
         count is said when it is the day's whole list, or when the day carries the mark; a count short of the list on
         a day without the mark is not said, since a build that keeps no count may have written the rest */
      ctx = await phone(browser);
      page = await newPage(ctx, 'the written words of a sealed day, by what its progress holds');
      const STATES = [
        ['no count (a day done before the count was kept)', {}, 0],
        ['a count short of the list, and no mark that the writing began under the count', { kn: n - 1 }, 0],
        ['the same count on a day that carries the mark (kb)', { kn: n - 1, kb: 1 }, n - 1],
        ['a count that is the whole list, with no mark', { kn: n }, n],
        ['a count past the list (cut to the list when the save is read)', { kn: 99 }, n],
      ];
      for (const [label, more, said] of STATES) {
        await go(page, '?gntest&screen=Today&level=A1&cur=' + d.id + q({ plan, done: { [d.id]: Object.assign({}, more, FULL) }, sealed: { id: d.id, on: iso(0) } }));
        t = cameTo(await text(page));
        const nums = (t.match(/\d+ escritas?/g) || []).join();
        check(/^Hoy: /.test(t) && nums === (said ? written(said) : '') && !t.includes('99'), `a sealed day whose progress holds ${label}: ${said ? 'says «' + written(said) + '»' : 'says what it came to without the written words'}`, t);
      }
      await ctx.close();
    }
  });

