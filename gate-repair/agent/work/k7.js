
    /* ----- item 7: another progress in this one's place, with a test or a part of the level exam under way -----
       Another tab of the app erases everything («Sí, borrar todo»). The run of the week test and the part of the level
       exam that this tab has under way are of a progress that is gone: the tab is taken out of them at once, and
       nothing of them is written onto the fresh start, then or later (a page inside a test or a part saves once more
       when it is hidden, and a clock that runs out hands in what there is). A tab that is not told (a phone froze it
       behind the other) finds out at its next save: that save is not written either. An independent test found the
       two-tab cases on a day's page and in a lesson (part R, R16); these are the same rule where the most would be
       lost to it. */
    await step('K7 a test or a part under way when another tab erases everything', async () => {
      const FIRST = '¿Para qué querés aprender guaraní?';
      const eraseIn = async (pg) => { await toTab(pg, 'Progreso'); await tap(pg, exact('Acerca de'), 500); await tap(pg, 'Borrar mi progreso', 500); await tap(pg, 'Sí, borrar todo', 1000); };
      /* what is under way: how the tab gets there (→ what the learner does next in it), and what the save then holds of it */
      const kinds = [[
        'a week test on its third question', atTest,
        async (pg) => {
          await toTest(pg);
          const list = await itemsOf(pg, W.test.items);
          for (let i = 0; i < 2; i++) { await answerOne(pg, list[i], true); await tap(pg, 'Siguiente', 300); }
          return async () => { await answerOne(pg, list[2], true); await tap(pg, 'Siguiente', 400); };
        },
        async (pg) => { const r = (await runsOf(pg))[W.test.id]; return !!r && r.i === 2; },
        'Exam', 'the next question answered and left with «Siguiente»',
      ]];
      if (E && E.P1.length >= 2) kinds.push([
        'part 1 of the level exam with an answer picked', () => atExam(0),
        async (pg) => {
          await toExam(pg, 1);
          await tap(pg, option(E.P1[0], E.P1[0].answer), 300);
          return async () => { await tap(pg, exact('Siguiente'), 300); await tap(pg, option(E.P1[1], E.P1[1].answer), 400); };
        },
        async (pg) => { const e = ((await saved(pg)).exams || {}).A1; return !!e && e.partial === true && !!e.a && e.a[E.P1[0].id] === E.P1[0].answer; },
        'LevelExam', 'the next question answered',
      ]);
      else pass('the level exam is not written: a part under way when another tab erases is not walked');
      for (const [what, state, enter, keptIn, screen, next] of kinds) {
        for (const told of [true, false]) {
          ({ ctx, page } = await learner(what + ', erased in another tab: the tab that erases', state()));
          const A = page;
          const B = await newPage(ctx, what + ', erased in another tab' + (told ? '' : ': a tab that is not told'));
          /* a tab that is not told when another tab saves: the browser's word of it is kept from the page */
          if (!told) await B.addInitScript(() => window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true));
          await fromHome(B, null);
          await go(B, '');
          const more = await enter(B);
          const under = (await keptIn(B)) && (await screenOf(B)) === screen;
          await eraseIn(A);
          const fresh = await storedText(A);
          await B.waitForTimeout(700);
          if (told) {
            check(under && (await screenOf(B)) === 'Goal' && (await has(B, FIRST)) && (await storedText(B)) === fresh, `${what} (it is in the save), and the other tab erases everything: this tab is at once on the goal screen, at its first question, and the save is the fresh start the other tab wrote, to the letter`, { under, on: await screenOf(B), same: (await storedText(B)) === fresh });
          } else {
            const still = (await screenOf(B)) === screen && (await storedText(B)) === fresh;
            await more().catch(() => { /* the tab was taken out of its test at one of these taps */ });
            await B.waitForTimeout(600);
            check(under && still && (await screenOf(B)) === 'Goal' && (await has(B, FIRST)) && (await storedText(B)) === fresh, `${what}, in a tab that is not told of the erase: it stays where it is, and ${next} there is not saved, nor anything else the tab held; it opens again on what is stored, the goal screen at its first question`, { under, still, on: await screenOf(B), same: (await storedText(B)) === fresh });
          }
          /* put aside and brought back, and three hours on (its clock would have run out long before) */
          await hide(B);
          await B.waitForTimeout(300);
          await show(B);
          await B.waitForTimeout(300);
          await B.clock.fastForward(3 * HOUR);
          await B.waitForTimeout(600);
          s = await saved(B);
          check((await storedText(B)) === fresh && !Object.keys(s.runs || {}).length && !Object.keys(s.exams || {}).length && !Object.keys(s.tests || {}).length && !(s.mistakes || []).length && (await screenOf(B)) === 'Goal', 'the tab put aside and brought back, and three hours on: nothing of the test or the part is written (no run, no sitting, no result, nothing in the notebook), and the tab is still on the goal screen', { same: (await storedText(B)) === fresh, runs: s.runs, exams: s.exams, tests: s.tests, on: await screenOf(B) });
          await ctx.close();
        }
      }
    });
