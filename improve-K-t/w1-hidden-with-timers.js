// A probe for the weak check W1 (not a finding against the build): a week test whose page is hidden for 25 minutes
// WHILE ITS TIMERS KEEP RUNNING (a background tab ticks on; part K of the flows test only ever hides a page with its
// timers stopped). usage: node w1-hidden-with-timers.js [folder of a built app]   exit 1 when the clock did not wait
'use strict';
const path = require('path');
const L = require('./tlib');
(async () => {
  const dir = path.resolve(process.argv[2] || L.NEW);
  const S = await L.setup({ dir });
  let failed = true;
  try {
    const du = L.doneUnits(5, 0, 5);
    const page = await S.newPage('w1');
    await L.open(page, S, L.base({ done: du.done, tests: du.tests }));
    await L.tap(page, { sel: '#gn-stage a[href="WeekTest.dc.html"]' }, 700);
    await L.tap(page, /Empezar la prueba/, 800);
    const test = await L.listOf(page, 'test', 'a1u05t');
    await L.answerRun(page, test, 0, 5);
    const before = { dots: await L.dotsOf(page), clock: await L.clockOf(page) };
    await L.hide(page);
    await page.clock.runFor(25 * 60000);
    await L.show(page);
    await page.waitForTimeout(600);
    const after = { dots: await L.dotsOf(page), clock: await L.clockOf(page), head: (await L.text(page)).slice(0, 90) };
    const s = await L.saved(page);
    failed = after.dots !== before.dots || Math.abs(L.secsOf(after.clock) - L.secsOf(before.clock)) > 2 || !!(s.tests || {}).a1u05t;
    L.verdict('a week test hidden for 25 minutes with its timers running is still on its question, its clock where it was (' + path.basename(dir) + ')', failed, ['before: ' + JSON.stringify(before), 'after:  ' + JSON.stringify(after), 'result saved: ' + JSON.stringify((s.tests || {}).a1u05t || null), 'mistakes: ' + (s.mistakes || []).length]);
  } catch (e) { console.log('ERR', e.stack); }
  await S.close();
  process.exit(failed ? 1 : 0);
})();
