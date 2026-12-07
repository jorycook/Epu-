// FINDING F3. Level exam, a part on its own clock (here part 4, with a message being written). The app is put aside
// (a call) and comes back: the pause sheet is up. Its only sentence is «La parte se detuvo porque la app se
// interrumpió. Cuando sigas, continúa desde donde estaba.» Its second control, «Salir del examen», leaves at once and
// throws the part away: the message and the time spent are gone, with no word of it (the quit sheet behind the cross
// says «Lo de esta parte se pierde»; this sheet says nothing). Closing the app instead would have kept both.
'use strict';
const L = require('./tlib');
const X = require('./examlib');
(async () => {
  const S = await L.setup();
  let failed = false;
  const seen = [];
  try {
    const page = await S.newPage('f3');
    await L.open(page, S, X.learner(X.sitting(3)));
    await X.toPart(page, 4);
    const MESSAGE = 'Maitei, Rosa. Che aime porã. Ko árape amba\'apo, ha ko\'ẽrõ aháta nde rógape. Jajotopáta!';
    await page.locator('#gn-exam-text').tap();
    await page.locator('#gn-exam-text').fill(MESSAGE);
    await page.clock.runFor(6 * 60000);                       /* six minutes of writing, at the screen */
    const clock0 = await L.clockOf(page);
    /* a call: the page is hidden for two minutes, and is back */
    await L.aside(page, 2 * 60000);
    const sheet = (await X.sheetUp(page)).join(' | ');
    seen.push('back from the call, the sheet: ' + sheet);
    const kept = (await X.exam(page)).A1;
    seen.push('kept while the page was hidden: text ' + JSON.stringify(kept.text) + ', used ' + JSON.stringify(kept.used) + ' (clock was ' + clock0 + ')');
    const warned = /se pierde|se borra|no se guarda|perd/i.test(sheet);
    await L.tap(page, /Salir del examen/, 800);
    const after = (await X.exam(page)).A1;
    seen.push('after «Salir del examen» on that sheet: screen ' + (await L.screenOf(page)) + ', saved text ' + JSON.stringify(after.text) + ', used ' + JSON.stringify(after.used) + ', done ' + JSON.stringify(after.done));
    seen.push('the tab: ' + ((await L.text(page)).match(/EN CURSO.{0,110}/) || [''])[0]);
    await L.tap(page, /Seguir con la parte 4/, 600);
    await L.tap(page, /Seguir con la parte 4/, 600);
    const box = await page.locator('#gn-exam-text').inputValue().catch(() => '(no box)');
    const clock1 = await L.clockOf(page);
    seen.push('part 4 opened again: the box holds ' + JSON.stringify(box) + ', ' + clock1);
    failed = /continúa desde donde estaba/.test(sheet) && !warned && (kept.text || {})[0] && !((after.text || {})[0]) && box === '';
    L.verdict('F3 «Salir del examen» on the pause sheet throws the part under way away (the message written, its time) and the sheet says nothing of it', failed, seen);
  } catch (e) { console.log('THE SCRIPT ITSELF STOPPED (exit 2, not a verdict):', e.stack); await S.close(); process.exit(2); }
  if (S.problems.length) console.log('problems', S.problems);
  await S.close();
  process.exit(failed ? 1 : 0);
})();
