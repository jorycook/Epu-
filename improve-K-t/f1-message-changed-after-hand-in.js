// FINDING F1. Level exam, part 4. The hand-in sheet says «Después de entregar, no podés cambiar el texto.» After
// «Entregar» the rating page shows the three model answers. The app closed and opened there (before any criterion is
// rated) opens the writing box again, with the handed-in text and the time that was left: the text can be changed,
// with the model answers already seen.
'use strict';
const L = require('./tlib');
const X = require('./examlib');
(async () => {
  const S = await L.setup();
  let failed = false;
  const seen = [];
  try {
    const page = await S.newPage('a');
    await L.open(page, S, X.learner(X.sitting(3)));
    await X.toPart(page, 4);
    await page.locator('#gn-exam-text').tap();
    await page.keyboard.type('Maitei, Rosa. Aiko pora.');
    await page.clock.runFor(30000);
    await L.tap(page, /Entregar y evaluarme/, 500);
    const sheet = (await X.sheetUp(page)).join(' | ');
    seen.push('the hand-in sheet: ' + sheet);
    await L.tap(page, L.exact('Entregar'), 600);
    const rating = await L.text(page);
    seen.push('after «Entregar»: ' + rating.slice(0, 230));
    const sawModels = /COMPARALO CON TRES EJEMPLOS/.test(rating) && /Aiko porã, aguyje/.test(rating);
    /* the app is closed and opened again (a call, the phone dropping the page) */
    await L.reload(page);
    await X.toPart(page, 4);
    const after = await L.text(page);
    seen.push('opened again: ' + after.slice(0, 330));
    const box = page.locator('#gn-exam-text');
    const editable = (await box.count()) > 0 && (await box.isVisible()) && (await box.isEditable());
    let changed = '';
    if (editable) {
      await box.tap();
      await box.fill('Maitei, Rosa. Aiko porã, aguyje. Ha nde? (copied from the model answer)');
      await L.tap(page, /Entregar y evaluarme/, 500);
      await L.tap(page, L.exact('Entregar'), 600);
      changed = ((await X.exam(page)).A1.text || {})[0];
      seen.push('the text saved after a second hand-in: ' + JSON.stringify(changed));
    }
    failed = /no podés cambiar el texto/.test(sheet) && sawModels && editable && /copied from the model/.test(changed);
    L.verdict('F1 the message handed in in part 4 can be changed after the app is opened again, though the sheet said «Después de entregar, no podés cambiar el texto.»', failed, seen);
  } catch (e) { console.log('THE SCRIPT ITSELF STOPPED (exit 2, not a verdict):', e.stack); await S.close(); process.exit(2); }
  if (S.problems.length) console.log('problems', S.problems);
  await S.close();
  process.exit(failed ? 1 : 0);
})();
