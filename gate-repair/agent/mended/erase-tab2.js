/* The breadth of erase-tab-taps.js: the same erase in a second tab, while the first tab stands in day 1's words
   lesson, two of its four words written. One more word written there after the erase: what is written onto the
   fresh start? EVERYTHING BY TAPS from the app's first screen. */
'use strict';
const L = require('/tmp/claude-0/s/063964463969/scratchpad/gate-seams/lib.js');

const TAB = (name) => ({ sel: `#gn-stage nav[aria-label="Principal"] a:has-text("${name}")` });
const ABOUT = { sel: '#gn-stage button:has-text("Acerca de")' };
const start = async (page) => {
  await L.tap(page, 'hablar con mi familia', 300);
  await L.tap(page, L.exact('casa'), 300);
  await L.tap(page, 'Siguiente', 600);
  await L.tap(page, 'Empezar en A1', 600);
  await L.tap(page, 'Tejé el primer hilo', 900);
  await L.tap(page, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
};

(async () => {
  const R = L.report('erase-tab2');
  const site = await L.serve();
  const browser = await L.chromium.launch();
  const sid = 'a1u01d1';
  try {
    const ctx = await L.phone(browser);
    const B = await L.newPage(ctx);
    await L.go(B, site, '');
    await start(B);
    await L.tap(B, TAB('Progreso'), 600);
    await L.tap(B, { sel: '#gn-stage button[aria-label^="Voz sintética"]' }, 400);
    await L.tap(B, { sel: '#gn-stage [role="dialog"] [role="switch"]' }, 300);
    await L.tap(B, { sel: '#gn-stage [role="dialog"] button:has-text("Listo")' }, 400);
    await L.tap(B, TAB('Camino'), 600);
    await L.openNext(B);
    const F = await L.grammar(B, sid, { say: 'do' });
    /* the words lesson, to its writing step; two of the four words written */
    await L.tap(B, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
    if (F.sound) await L.soundStep(B, F);
    await L.recallRound(B, sid, 0);
    await L.tap(B, 'Siguiente: escribir', 700);
    const list = await L.spellList(B, sid);
    const writeOne = async () => { const now = await L.text(B); const w = list.filter((x) => now.includes(x.gn))[0]; await L.spellOne(B, w); return w.gn; };
    const w1 = await writeOne();
    await L.tap(B, 'Siguiente:', 600);
    const w2 = await writeOne();
    await L.tap(B, 'Siguiente:', 600);
    const S0 = await L.saved(B);
    console.log('  tab B, in the writing step: «' + (await L.text(B)).slice(0, 90) + '» typed ' + JSON.stringify(S0.typed) + ' done ' + JSON.stringify(S0.done));
    R.check(S0.typed.length === 2 && S0.done[sid].g === 3 && S0.done[sid].kn === 2, '(tab B: the grammar lesson done, two of the four words written: ' + w1 + ', ' + w2 + ')', { typed: S0.typed, done: S0.done });

    const A = await L.newPage(ctx);
    await L.go(A, site, '');
    await L.tap(A, TAB('Progreso'), 600);
    await L.tap(A, ABOUT, 400);
    await L.tap(A, { sel: '#gn-stage [role="dialog"] button:has-text("Borrar mi progreso")' }, 400);
    await L.tap(A, { sel: '#gn-stage [role="dialog"] button:has-text("Sí, borrar todo")' }, 1200);
    const erased = await L.saved(A);
    R.check((await L.screenOf(A)) === 'Goal' && /Progreso borrado/.test(await L.text(A)) && erased.typed.length === 0 && !Object.keys(erased.done).length && !erased.plan, '(tab A: «Progreso borrado»; the save is a fresh start: no plan, no day, no word)', { typed: erased.typed, done: erased.done, plan: erased.plan });

    /* MENDED for ruling B1(b): the tab's progress ended at once, so it is no longer in the lesson and no third word
       can be written there. What the script asked after that word is asked of the tab as it stands. */
    await B.bringToFront();
    await B.waitForTimeout(600);
    const shown = await L.text(B);
    console.log('  tab B, after the erase in tab A, shows: «' + shown.slice(0, 90) + '»');
    R.check((await L.screenOf(B)) === 'Goal' && /hablar con mi familia/.test(shown), 'after «Sí, borrar todo» in the other tab, the tab left in the lesson is on the first screen at its first question (not on step 3)', { screen: await L.screenOf(B), text: shown.slice(0, 200) });
    const S1 = await L.saved(B);
    console.log('  The save now: started ' + S1.started + ', plan ' + JSON.stringify(S1.plan) + ', done ' + JSON.stringify(S1.done) + ', typed ' + JSON.stringify(S1.typed) + ', seen ' + JSON.stringify(S1.seen) + ', profile ' + JSON.stringify(S1.profile));
    R.check(S1.typed.indexOf(w1) < 0 && S1.typed.indexOf(w2) < 0, 'after «Sí, borrar todo» («… y las palabras que escribiste»), the two words written before the erase are not written back into the save', S1.typed);
    R.check(!(S1.done[sid] && S1.done[sid].g), 'nor are the erased learner\'s steps of the day (its grammar lesson, its «Decir» round)', S1.done);
    R.check((await L.rawSaved(B)) === (await L.rawSaved(A)), 'the save is still the fresh start the other tab wrote, to the letter', S1);
    /* what a new start then shows */
    let scr = await L.screenOf(B);
    if (scr !== 'Goal') { await L.sysBack(B); await B.waitForTimeout(500); scr = await L.screenOf(B); }
    console.log('  tab B, out of the lesson: ' + scr + ' «' + (await L.text(B)).slice(0, 100) + '»');
    if (scr === 'Goal') {
      /* this tab's first screen opens on its last step («Jehupytyrã · Meta», with «Volver al paso anterior»): the new
         start is one tap from there */
      const goal = await L.text(B);
      console.log('  tab B\'s first screen opens on: «' + goal.slice(0, 60) + '»');
      if (/hablar con mi familia/.test(goal)) await start(B);
      else {
        await L.tap(B, 'Tejé el primer hilo', 900);
        await L.tap(B, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
      }
      const path = await L.text(B);
      await L.tap(B, TAB('Cuaderno'), 700);
      await L.tap(B, 'Mis palabras', 500);
      const nb = await L.text(B);
      console.log('  after a new start by taps: the path «' + path.slice(0, 160) + '»');
      console.log('  the notebook\'s «Mis palabras»: «' + nb.slice(0, 260) + '»');
      R.check(nb.indexOf(w1) < 0 && nb.indexOf(w2) < 0, 'after the erase and a new start, the notebook\'s «Mis palabras» shows none of the words written before the erase', nb.slice(0, 260));
    } else R.check(false, '(tab B reaches the first screen after the lesson is closed)', scr);
    R.check(A.__bad.length === 0 && B.__bad.length === 0, 'no console problem in either tab', A.__bad.concat(B.__bad));
    await ctx.close();
  } catch (e) {
    console.log('  STOPPED: ' + e.message);
    R.check(false, 'the flow ran to its end', String(e.message).slice(0, 700));
  }
  await browser.close();
  site.server.close();
  R.done();
})().catch((e) => { console.error(e); process.exit(2); });
