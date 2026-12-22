// F1 seen with my own learner and my own tools, and taken one step further than the tester ran it: a WEEK TEST under way
// in the new build's tab while a tab of the old build is still open (the tester read this case in the code, did not run it).
//   node f1.js <commit>
// The worker is kept, as on the site: tab A opens the old build from its offline copy and is left on the week path for
// 7 s (past the 5 s in which an old page restarts itself); the address then holds the new build; tab B opens, the worker
// changes hands, tab B restarts itself into the new build; tab A stays the old build.
// Then, in tab B: the week test is begun and five questions answered. Then one tap that saves in tab A («lo usé»).
// Exit 1 when the old tab writes its form-1 save over the new build's form-2 save; 0 when it keeps off.
// Output: verify/out/<commit>-f1.json
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./v.js');
const commit = process.argv[2];
if (!T.BUILDS[commit]) { console.error('unknown build'); process.exit(2); }
const { say, lines } = T.logger();
const J = (x) => String(JSON.stringify(x));
const P = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
const profile = path.join(T.V, 'phones', commit + '-f1', 'profile');
const facts = { overwrites: [] };

(async () => {
  fs.rmSync(path.dirname(profile), { recursive: true, force: true });
  fs.mkdirSync(path.dirname(profile), { recursive: true });
  const server = await T.serve();
  server.use(commit);
  const out = { commit, newBuild: T.NEWBUILD };
  const ctx = await T.phone(profile);
  let stopped = null;
  try {
    await T.spy(ctx);
    // ---- the learner: the first-run screens in the old build, on a day it was live ----
    let page = await ctx.newPage();
    await T.clockAt(page, T.BUILDS[commit].day + 'T09:40:00');
    let m = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    out.oldBuild = await T.build(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    for (const t of ['viajar', 'calle y mercado']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 220);
    await T.hit(page, 'Siguiente', 500);
    for (const t of ['saludos y palabras sueltas', 'frases hechas']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 280);
    await T.hit(page, (await T.there(page, 'Empezar en A1')) ? 'Empezar en A1' : T.just('Elegir mi nivel'), 500);
    await T.hit(page, 'Tejé el primer hilo', 900);
    await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
    await page.waitForTimeout(800);
    await server.swAsked(m, 8000);
    out.learnerSave = await T.stored(page);
    say('learner made in ' + out.oldBuild + ' (first run): on ' + (await T.scr(page)) + '; saved ' + out.learnerSave.slice(0, 200));
    await page.close();

    // ---- tab A: the old build today, left on the week path ----
    const A = await ctx.newPage();
    m = server.mark();
    await A.goto(T.ADDR);
    await T.up(A);
    if ((await T.scr(A)) === 'Install') await T.hit(A, 'Seguir en el navegador', 700);
    await server.swAsked(m, 10000);
    await A.waitForTimeout(7000);
    out.tabA = { build: await T.build(A), screen: await T.scr(A) };
    say('tab A: ' + out.tabA.build + ' on ' + out.tabA.screen + ', open for more than 7 s');

    // ---- the address holds the new build; tab B ----
    server.use('new');
    const B = await ctx.newPage();
    const t0 = Date.now();
    await B.goto(T.ADDR);
    let at = null;
    while (Date.now() - t0 < 25000) { if ((await T.build(B)) === T.NEWBUILD && (await T.scr(B))) { at = Date.now() - t0; break; } await B.waitForTimeout(100); }
    await T.up(B);
    if ((await T.scr(B)) === 'Install') await T.hit(B, 'Seguir en el navegador', 700);
    out.tabB = { build: await T.build(B), ms: at, screen: await T.scr(B) };
    out.tabAafterHandOver = { build: await T.build(A), screen: await T.scr(A) };
    say('tab B: ' + out.tabB.build + ' after ' + at + ' ms on ' + out.tabB.screen + '; tab A still runs ' + out.tabAafterHandOver.build + ' on ' + out.tabAafterHandOver.screen);
    if (out.tabB.build !== T.NEWBUILD) throw new Error('tab B does not run the new build (Playwright): ' + out.tabB.build);
    if (out.tabAafterHandOver.build === T.NEWBUILD) throw new Error('tab A became the new build: there is no old tab to test');
    out.before = await T.stored(B);

    // ---- tab B: the week test begun ----
    const snap = async (label) => { const t = await T.stored(B); const s = P(t) || {}; const o = { label, form: s.v, runs: s.runs, set: s.set, cur: s.cur, screenB: await T.scr(B), length: t.length }; say('  ' + label + ': stored form ' + o.form + ' (' + o.length + '), runs ' + J(o.runs).slice(0, 260) + '; tab B on ' + o.screenB); return o; };
    out.steps = [];
    await T.hit(B, '#gn-stage [aria-label^="Día 7"]', 800);
    out.steps.push(await snap('B tapped the week test on the path'));
    if ((await T.scr(B)) !== 'WeekTest') { say('  tab B was put off the week test page: tapping again'); await T.hit(B, '#gn-stage [aria-label^="Día 7"]', 800); out.steps.push(await snap('B tapped the week test again')); }
    await T.hit(B, 'Empezar la prueba', 900);
    out.steps.push(await snap('B began the week test'));
    if ((await T.scr(B)) !== 'Exam') {
      say('  tab B is not in the test (on ' + (await T.scr(B)) + '): it reads ' + (await T.whole(B)).slice(0, 200));
      out.thrownAtStart = { screen: await T.scr(B), text: (await T.whole(B)).slice(0, 300) };
      if ((await T.scr(B)) === 'Main') await T.hit(B, '#gn-stage [aria-label^="Día 7"]', 800);
      await T.hit(B, /Empezar la prueba|Seguir/, 900);
      out.steps.push(await snap('B began the week test a second time'));
    }
    const list = await T.items(B, await B.evaluate(() => window.gnCourse.unit(1).test));
    const answerSome = async (from, to) => {
      for (let i = from; i < to; i++) {
        if (await T.there(B, '#gn-stage [aria-label="Escuchar el audio"]')) {
          const shut = await B.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].every((b) => b.disabled || b.getAttribute('aria-disabled') === 'true'));
          if (shut) { await T.hit(B, '#gn-stage [aria-label="Escuchar el audio"]', 300); await B.waitForFunction(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].some((b) => !b.disabled && b.getAttribute('aria-disabled') !== 'true'), null, { timeout: 45000 }); }
        }
        await T.answer(B, list[i], true);
        await T.hit(B, 'Siguiente', 350);
      }
    };
    await answerSome(0, 5);
    const mid = await snap('B answered five questions of the week test');
    out.steps.push(mid);
    out.midTestText = (await T.txt(B)).slice(0, 160);
    out.heardByAsoFar = await T.heard(A);
    out.writesByAsoFar = await T.writes(A);
    say('  tab A (untouched) wrote so far: ' + J(out.writesByAsoFar) + '; heard ' + (out.heardByAsoFar || []).length + ' saves of tab B');
    (out.writesByAsoFar || []).forEach((w) => { if (w.v === '1') facts.overwrites.push({ when: 'untouched, after a save of tab B', w }); });

    // ---- tab A: one tap that saves ----
    await A.bringToFront();
    await T.nav(A, 'Progreso');
    const chip = await A.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
    const beforeTap = await T.stored(A);
    if (chip) await T.hit(A, T.just(chip), 700);
    const afterTap = await T.stored(A);
    out.oldTap = { chip, wrote: afterTap !== beforeTap, formBefore: (P(beforeTap) || {}).v, formAfter: (P(afterTap) || {}).v, runsBefore: (P(beforeTap) || {}).runs, runsAfter: (P(afterTap) || {}).runs, tabAReads: (await T.whole(A)).slice(0, 260), writesA: await T.writes(A) };
    say('tab A, «lo usé» ' + chip + ': it ' + (out.oldTap.wrote ? 'WROTE' : 'wrote nothing') + '; stored form ' + out.oldTap.formBefore + ' -> ' + out.oldTap.formAfter + '; runs ' + J(out.oldTap.runsBefore).slice(0, 160) + ' -> ' + J(out.oldTap.runsAfter));
    say('  tab A reads: ' + out.oldTap.tabAReads);
    if (out.oldTap.wrote && out.oldTap.formAfter === 1 && out.oldTap.formBefore === 2) facts.overwrites.push({ when: 'a «lo usé» tap in the old tab', lostFields: Object.keys(P(beforeTap)).filter((k) => !(k in P(afterTap))) });

    // ---- tab B: the test that was under way ----
    await B.bringToFront();
    await B.waitForTimeout(1500);
    out.after = { screenB: await T.scr(B), text: (await T.whole(B)).slice(0, 400), stored: P(await T.stored(B)) };
    say('tab B after that: on ' + out.after.screenB + ' (it was in the week test, five answered); stored form ' + out.after.stored.v + ', runs ' + J(out.after.stored.runs));
    say('  tab B reads: ' + out.after.text.slice(0, 300));
    out.testLost = mid.screenB === 'Exam' && out.after.screenB !== 'Exam';
    if (out.testLost) {
      /* does the test go on where it was? */
      if ((await T.scr(B)) === 'Main') await T.hit(B, '#gn-stage [aria-label^="Día 7"]', 800);
      out.testPageAfter = { screen: await T.scr(B), text: (await T.txt(B)).slice(0, 300), controls: await T.ctl(B) };
      say('  the week test page in tab B now offers: ' + J(out.testPageAfter.controls) + ' | ' + out.testPageAfter.text.slice(0, 200));
    }
  } catch (e) {
    stopped = e;
    say('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []));
  } finally {
    await ctx.close().catch(() => {});
    await server.stop();
  }
  out.facts = facts;
  out.stopped = stopped ? String(stopped.message) : null;
  out.log = lines;
  const fault = facts.overwrites.length > 0;
  console.log('written ' + T.put(commit + '-f1.json', out) + ' | ' + (stopped ? 'STOPPED' : fault ? 'FAULT: the old tab wrote form 1 over form 2 (' + facts.overwrites.length + ' time(s))' + (out.testLost ? '; the week test under way in the new tab is gone from the screen' : '') : 'the old tab kept off'));
  process.exit(stopped ? 2 : fault ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
