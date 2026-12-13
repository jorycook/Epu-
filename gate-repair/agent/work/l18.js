
  /* ----- another progress in this one's place, while a clip plays -----
     Another tab of the app erases everything («Sí, borrar todo») while this one stands on a heard question, its clip
     sounding. The plays and the marks of that question are of a progress that is gone: the tab is taken out of the
     test at once, the sound stops, and nothing is written when the play would have ended. A tab that is not told (a
     phone froze it behind the other) finds out at its next save, which is not written. (Part K, K7, has the same
     for a run's answers and a part of the level exam; part R, R16, for a day's page and a lesson.) */
  await step('L18 a heard question when another tab erases everything', async () => {
    if (!MID) { pass(noClips); return; }
    const FIRST = '¿Para qué querés aprender guaraní?';
    for (const told of [true, false]) {
      ({ ctx, page } = await learner('heard: erased in another tab while a clip plays' + (told ? '' : ' (a tab that is not told)'), withRun(Q1), { sound: { [FILE]: { put: { [it1.id]: MID.key } } } }));
      const A = page;
      /* the tab on the heard question; one that is not told has the browser's word of another tab's save kept from it */
      const B = await newPage(ctx, 'heard: the tab on the question' + (told ? '' : ', not told'));
      if (!told) await B.addInitScript(() => window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true));
      await fromHome(B, null);
      await sounds(B, FILE, { put: { [it1.id]: MID.key } });
      await go(B, '');
      await toRun(B);
      await clipIn(B, it1.id);
      /* the other tab, one tap from erasing */
      await tap(A, { sel: '#gn-stage nav a:has-text("Progreso")' }, 600);
      await tap(A, exact('Acerca de'), 500);
      await tap(A, 'Borrar mi progreso', 500);
      const before = await runOf(B);
      await tap(B, HEAR, 100);
      const on0 = await sounding(B);
      await tap(A, 'Sí, borrar todo', 300);
      const fresh = await storedText(A);
      await B.waitForTimeout(300);
      if (told) {
        const quiet = await silent(B);
        check(on0 && (await screenOf(B)) === 'Goal' && (await has(B, FIRST)) && quiet && (await storedText(B)) === fresh, 'a heard question, its clip sounding (one this check put there, ' + secs(MID) + ' long), and the other tab erases everything: this tab is at once on the goal screen, at its first question, the sound stops, and the save is the fresh start the other tab wrote, to the letter', { on0, on: await screenOf(B), quiet, same: (await storedText(B)) === fresh });
      } else {
        const still = (await screenOf(B)) === 'Exam' && (await storedText(B)) === fresh;
        /* the play ends, and where that saved nothing the question is answered and left */
        await B.waitForTimeout(MID.ms + 1200);
        if ((await screenOf(B)) === 'Exam') { await answerOne(B, it1, true).catch(() => {}); await tap(B, /Siguiente|Terminar/, 500).catch(() => {}); }
        await B.waitForTimeout(400);
        check(on0 && still && (await screenOf(B)) === 'Goal' && (await has(B, FIRST)) && (await silent(B)) && (await storedText(B)) === fresh, 'the same in a tab that is not told of the erase: it stays on its question while the clip plays, and what it saves next (the play, at the clip\'s end, or the answer it leaves) is not written; it opens again on what is stored, the goal screen at its first question', { on0, still, on: await screenOf(B), same: (await storedText(B)) === fresh });
      }
      /* past the time the play would have ended, and the page put aside and brought back */
      await B.waitForTimeout(told ? MID.ms + 1200 : 300);
      await away(B);
      s = await saved(B);
      check(!!before && (await storedText(B)) === fresh && !Object.keys(s.runs || {}).length && !Object.keys(s.tests || {}).length && (await screenOf(B)) === 'Goal', 'past the time the play would have ended, and the page put aside and brought back: no play and no mark is written onto the fresh start (no run, no result)', { same: (await storedText(B)) === fresh, runs: s.runs, tests: s.tests });
      await ctx.close();
    }
  });
