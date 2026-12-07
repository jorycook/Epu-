// a probe (not a check): what the save holds of the exam after «Otra vez», in part 1, and after the pause sheet's exit
'use strict';
const L = require('./tlib');
(async () => {
  const S = await L.setup();
  try {
    const page = await S.newPage('again');
    const failed = { level: 'A1', parts: { P1: { right: 0, of: 3 }, P2: { right: 0, of: 2 }, P3: { right: 0, of: 3 }, P4: { self: 2, selfOf: 9 }, P5: { self: 2, selfOf: 9 } }, apto: false, comprension: false, groupC: 0, groupP: 2 / 9, mode: 'self', at: Date.now() - 3 * L.DAY, recheck: L.iso(-1), done: ['P1', 'P2', 'P3', 'P4', 'P5'], a: {}, picks: {}, text: {}, take: {}, rate: {}, used: {}, started: L.iso(-3) };
    await L.open(page, S, L.base({ exams: { A1: failed } }));
    const ex = async () => { const e = ((await L.saved(page)) || {}).exams.A1; return e ? { partial: e.partial, again: e.again, done: e.done, prev: !!e.prev, used: e.used } : null; };
    await L.tap(page, L.exact('Examen'), 600);
    console.log('on the tab:', JSON.stringify(await ex()));
    await L.tap(page, L.exact('Otra vez'), 800);
    console.log('after «Otra vez»:', JSON.stringify(await ex()), '| screen', await L.screenOf(page));
    await L.tap(page, /Empezar la parte 1/, 800);
    console.log('in part 1:', JSON.stringify(await ex()));
    const state = await page.evaluate(() => { try { return JSON.stringify(Object.keys(window.gnApp)); } catch (e) { return String(e); } });
    await page.clock.fastForward(10 * 60000);
    await page.waitForTimeout(700);
    console.log('frozen 10 min:', JSON.stringify(await ex()), (await L.text(page)).slice(0, 80));
    await L.tap(page, L.exact('Salir del examen'), 700);
    console.log('after the pause sheet\'s exit:', JSON.stringify(await ex()), '| screen', await L.screenOf(page));
  } catch (e) { console.log('ERR', e.stack); }
  await S.close();
})();
