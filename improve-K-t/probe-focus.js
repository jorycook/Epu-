// a probe (not a check): where the focus is when the pause sheet of a part comes up, and after «Seguir»
'use strict';
const L = require('./tlib');
const X = require('./examlib');
(async () => {
  const S = await L.setup();
  try {
    const page = await S.newPage('focus');
    await L.open(page, S, L.base({}));
    await X.toPart(page, 1);
    const act = () => page.evaluate(() => { const a = document.activeElement; const d = document.querySelector('#gn-stage [role="dialog"][aria-modal="true"]'); return { tag: a ? a.tagName : null, text: a ? (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50) : '', inSheet: !!(a && d && d.contains(a)), sheet: !!d, inert: [...document.querySelectorAll('#gn-stage [inert]')].length }; });
    console.log('in part 1, nothing tapped:', JSON.stringify(await act()));
    await L.tap(page, X.opt('A la casa de Ana'), 250);
    console.log('an option tapped:', JSON.stringify(await act()));
    await L.aside(page, 60000);
    await page.waitForTimeout(500);
    console.log('pause sheet up:', JSON.stringify(await act()));
    await L.tap(page, L.exact('Seguir'), 500);
    console.log('after «Seguir»:', JSON.stringify(await act()));
    await L.aside(page, 60000);
    await page.waitForTimeout(500);
    await page.keyboard.press('Tab'); console.log('Tab 1:', JSON.stringify(await act()));
    await page.keyboard.press('Tab'); console.log('Tab 2:', JSON.stringify(await act()));
    await page.keyboard.press('Tab'); console.log('Tab 3:', JSON.stringify(await act()));
    await page.keyboard.press('Tab'); console.log('Tab 4:', JSON.stringify(await act()));
  } catch (e) { console.log('ERR', e.stack); }
  await S.close();
})();
