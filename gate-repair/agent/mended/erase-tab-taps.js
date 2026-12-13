/* The erase of «Acerca de» (E) against a tab left on a sealed day looked at again from the level's map (D), where the
   learner then taps the mission's «Lo usé» (E). EVERYTHING BY TAPS, from the app's first screen: nothing is written
   into the save by this script.
     tab B: first screens; the voice switched off (Progreso's «Voz sintética»); day 1 of week 1 done and sealed;
            Progreso: «familia» and «calle» marked; the level's map; day 1 looked at again («Lo usé» still open).
     tab A: the same app opened in a second tab; Progreso > Acerca de > Borrar mi progreso > «Sí, borrar todo».
     tab B: «Lo usé». Then back, and a new start by taps; Progreso.
   What must hold: after «Sí, borrar todo», nothing of the erased learner is written back. */
'use strict';
const L = require('/tmp/claude-0/s/063964463969/scratchpad/gate-seams/lib.js');

const TAB = (name) => ({ sel: `#gn-stage nav[aria-label="Principal"] a:has-text("${name}")` });
const MAP_DOOR = { sel: '#gn-stage button[aria-label$="Abrir el mapa del nivel"]' };
const ABOUT = { sel: '#gn-stage button:has-text("Acerca de")' };
const CHIP = (name) => ({ sel: `#gn-stage [role="group"][aria-labelledby="lo-use"] button:has-text("${name}")` });
const chipsOn = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage [role="group"][aria-labelledby="lo-use"] button')].filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.textContent.trim()));
const useLine = async (page) => { const t = await L.text(page); const at = t.indexOf('Hoy usé'); return at >= 0 ? t.slice(at, at + 90) : '(no «Hoy usé» on this screen) ' + t.slice(0, 160); };
/* the first screens, to the week path */
const start = async (page) => {
  await L.tap(page, 'hablar con mi familia', 300);
  await L.tap(page, L.exact('casa'), 300);
  await L.tap(page, 'Siguiente', 600);
  await L.tap(page, 'Empezar en A1', 600);
  await L.tap(page, 'Tejé el primer hilo', 900);
  await L.tap(page, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
};

(async () => {
  const R = L.report('erase-tab-taps');
  const site = await L.serve();
  const browser = await L.chromium.launch();
  const sid = 'a1u01d1';
  try {
    const ctx = await L.phone(browser);
    const B = await L.newPage(ctx);
    await L.go(B, site, '');
    R.check((await L.screenOf(B)) === 'Goal' && (await L.rawSaved(B)) == null, '(the app\'s first screen, nothing saved)', await L.screenOf(B));
    await start(B);
    R.check((await L.screenOf(B)) === 'Main', '(the first screens by taps lead to the week path)', await L.screenOf(B));
    /* the voice off, by its own switch (the listening then shows its text: no clip to wait for) */
    await L.tap(B, TAB('Progreso'), 600);
    const fresh0 = await useLine(B);
    await L.tap(B, { sel: '#gn-stage button[aria-label^="Voz sintética"]' }, 400);
    await L.tap(B, { sel: '#gn-stage [role="dialog"] [role="switch"]' }, 300);
    await L.tap(B, { sel: '#gn-stage [role="dialog"] button:has-text("Listo")' }, 400);
    await L.tap(B, TAB('Camino'), 600);
    /* day 1, whole */
    await L.sealDay(B, sid, { say: 'do' });
    let t = await L.text(B);
    R.check(/HOY · DÍA COMPLETO/.test(t) && /MISIÓN DE HOY/.test(t) && /Lo usé/.test(t), '(tab B: day 1 done by taps: «HOY · DÍA COMPLETO», «MISIÓN DE HOY» with «Lo usé»)', t.slice(0, 200));
    await L.tap(B, { sel: '#gn-stage a[href="Main.dc.html"]:has-text("Volver")' }, 700);
    await L.tap(B, TAB('Progreso'), 600);
    await L.tap(B, CHIP('familia'), 300);
    await L.tap(B, CHIP('calle'), 300);
    const line0 = await useLine(B);
    const S0 = await L.saved(B);
    console.log('  tab B, Progreso after two chips: «' + line0 + '» :: used ' + JSON.stringify(S0.used));
    R.check(S0.used.log.length === 2 && /esta semana 2 · en total 2/.test(line0), '(tab B: «familia» and «calle» marked: «esta semana 2 · en total 2»)', line0);
    await L.tap(B, MAP_DOOR, 400);
    await L.tap(B, { sel: '#gn-stage a[aria-labelledby="gn-map-' + sid + '"]' }, 700);
    t = await L.text(B);
    R.check((await L.screenOf(B)) === 'Today' && /Semana 1 · Día 1/.test(t) && /MISIÓN DE HOY/.test(t) && /Lo usé/.test(t), '(tab B: the day sealed today, opened again from the level\'s map, its mission still open)', t.slice(0, 120));

    /* the second tab: the progress erased */
    const A = await L.newPage(ctx);
    await L.go(A, site, '');
    R.check((await L.screenOf(A)) === 'Main', '(tab A opens on the week path)', await L.screenOf(A));
    await L.tap(A, TAB('Progreso'), 600);
    await L.tap(A, ABOUT, 400);
    await L.tap(A, { sel: '#gn-stage [role="dialog"] button:has-text("Borrar mi progreso")' }, 400);
    const ask = await L.text(A);
    const q = ask.indexOf('¿Borrar tu progreso?');
    console.log('  tab A, the question: «' + ask.slice(q, q + 200) + '»');
    await L.tap(A, { sel: '#gn-stage [role="dialog"] button:has-text("Sí, borrar todo")' }, 1200);
    const erased = await L.saved(A);
    R.check((await L.screenOf(A)) === 'Goal' && /Progreso borrado/.test(await L.text(A)) && erased.used.log.length === 0 && !erased.plan && !Object.keys(erased.done).length, '(tab A: «Progreso borrado», the first screen; the save is a fresh start: no plan, no day, an empty «lo usé» log)', { used: erased.used, plan: erased.plan, done: erased.done });

    /* back in the first tab. MENDED for ruling B1(b): the tab's progress ended at once, so it no longer shows the
       sealed day and «Lo usé» is not there to tap. What the script asked of that tap is asked of the tab as it
       stands: nothing of the erased learner written back, no count said, the first screen (its first question). */
    await B.bringToFront();
    await B.waitForTimeout(600);
    t = await L.text(B);
    console.log('  tab B, after the erase in tab A, shows: «' + t.slice(0, 80) + '»');
    R.check((await L.screenOf(B)) === 'Goal' && !/Lo usé/.test(t) && /hablar con mi familia/.test(t), 'after «Sí, borrar todo» in the other tab, this tab is on the first screen at its first question, and the erased day\'s «Lo usé» is gone', { screen: await L.screenOf(B), text: t.slice(0, 200) });
    const S1 = await L.saved(B);
    console.log('  the save: started ' + S1.started + ', plan ' + JSON.stringify(S1.plan) + ', done ' + JSON.stringify(S1.done) + ', typed ' + JSON.stringify(S1.typed) + ', seen ' + JSON.stringify(S1.seen) + ', sealed ' + JSON.stringify(S1.sealed) + ', used ' + JSON.stringify(S1.used));
    R.check(S1.used.log.filter((e) => !e.s).length === 0 && S1.used.log.length === 0, 'after «Sí, borrar todo», the «familia» and «calle» marks of the erased learner are not written back into the save', S1.used);
    R.check(!/en total \d/.test(t), 'the tab does not tell the learner «Quedó anotado: esta semana 3, en total 3» over a progress that was erased', t.slice(0, 200));
    R.check((await L.rawSaved(B)) === (await L.rawSaved(A)) && JSON.stringify(S1) === JSON.stringify(erased), 'the save is still the fresh start the other tab wrote, to the letter', S1);
    await start(B);
    await L.tap(B, TAB('Progreso'), 700);
    const line1 = await useLine(B);
    const on = await chipsOn(B);
    const S2 = await L.saved(B);
    console.log('  a fresh start\'s Progreso said: «' + fresh0 + '»');
    console.log('  after the erase and a new start by taps, Progreso says: «' + line1 + '» chips on ' + JSON.stringify(on) + ' :: used ' + JSON.stringify(S2.used));
    R.check(on.length === 0 && !/esta semana \d/.test(line1), 'after «Sí, borrar todo» and a new start, Progreso counts no use of the erased learner and lights no chip', { line: line1, chips: on });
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
