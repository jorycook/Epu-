// Untried by the tester: learners whom the old builds let leave A1, made by taps, meeting the new build.
//   node above.js level <commit>      first run with level A2 picked (a level «en preparación»), then A1 by the Levels
//                                      screen with a plan of its own and day 1's rule done, then back to A2: the app is
//                                      closed at A2 (level A2, plans holds A1's plan, done holds A1's steps)
//   node above.js placement <commit>  first run to the placement check, part 1 answered, closed in part 2 (no plan yet)
// One Playwright context per learner, kept open across the switch. Exit 1 when the new build loses or hides something.
// Output: verify/out/<commit>-above-<kind>.json
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./v.js');
const [kind, commit] = process.argv.slice(2);
//   node above.js pastdate <commit>   first run with a target date of the learner's own, 31 days after the first day
//                                      (so it has PASSED by the time the site is back), day 1's rule done
if (!T.BUILDS[commit] || !['level', 'placement', 'pastdate'].includes(kind)) { console.error('usage: above.js level|placement|pastdate <commit>'); process.exit(2); }
const bad = (t) => (String(t).match(/NaN|undefined|null|Invalid Date|-\d+ d[ií]as?|faltan -\d+/g) || []);
const { say, lines } = T.logger();
const J = (x) => JSON.stringify(x);
const P = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
const fails = [];
const claim = (ok, what, ev) => { say((ok ? 'ok   ' : 'FAIL ') + what + (ok || ev === undefined ? '' : ' | ' + J(ev).slice(0, 900))); if (!ok) fails.push({ what, ev }); return ok; };
const profile = path.join(T.V, 'phones', commit + '-above-' + kind, 'profile');
const pressed = (page) => page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed="true"]')].map((b) => b.getAttribute('aria-label') || b.textContent.trim()));
const levelBox = (page) => page.evaluate(() => { const a = document.querySelector('#gn-stage a[aria-label^="Nivel "]'); return a ? a.getAttribute('aria-label') : null; });
const diff = (a, b) => { const d = {}; Object.keys(Object.assign({}, a, b)).forEach((k) => { if (J(a[k]) !== J(b[k])) d[k] = { was: a[k], now: b[k] }; }); return d; };

(async () => {
  fs.rmSync(path.dirname(profile), { recursive: true, force: true });
  fs.mkdirSync(path.dirname(profile), { recursive: true });
  const server = await T.serve();
  server.use(commit);
  const out = { commit, kind, newBuild: T.NEWBUILD };
  const problems = [];
  const ctx = await T.phone(profile);
  const watch = (page, label) => { page.on('pageerror', (e) => problems.push(label + ': pageerror ' + String(e).slice(0, 200))); page.on('console', (m) => { if (m.type() === 'error') problems.push(label + ': console ' + m.text().slice(0, 200)); }); };
  try {
    await T.spy(ctx);
    // ---- the learner, in the old build, on a day it was live ----
    let page = await ctx.newPage();
    watch(page, 'old');
    await T.clockAt(page, T.BUILDS[commit].day + 'T10:05:00');
    let m = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    out.oldBuild = await T.build(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    for (const t of ['hablar con mi familia', 'música y cultura', 'casa', 'música']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 220);
    await T.hit(page, 'Siguiente', 500);
    if (kind === 'level') {
      /* the old builds give a level above A1 only by the placement check (on step 3 the levels «en preparación» are
         shut: probe-a2.js): understanding «todo», speaking «nada» offers it; all three parts, the result, «Empezar en A2» */
      await T.hit(page, T.just('todo'), 280);
      await page.locator('#gn-stage button').filter({ hasText: T.just('nada') }).nth(1).tap();
      await page.waitForTimeout(300);
      await T.hit(page, 'Hacer la prueba', 800);
      const yes = [true, true, true, false, true, true, false, false];
      for (let i = 0; i < yes.length; i++) { await page.locator('#gn-stage button').filter({ hasText: T.just(yes[i] ? 'Sí' : 'No') }).nth(i).tap(); await page.waitForTimeout(120); }
      await T.hit(page, 'Siguiente', 700);
      let n = 0;
      while (n < 8 && /Parte 2 de 3/.test(await T.txt(page))) {
        const cur = await page.evaluate(() => {
          const C = window.gnCourse;
          const shown = [...document.querySelectorAll('#gn-stage button[aria-pressed]')].map((b) => b.textContent.replace(/^\s*\d+/, '').trim());
          const it = window.__gnExtra.placement.items.find((x) => x.options.map((o) => C.plain(o).trim()).join('|') === shown.join('|'));
          return it ? { answer: it.answer, options: it.options.map((o) => C.plain(o)), listening: !!(it.audio && it.audio.length) } : { shown };
        });
        if (!cur.options) throw Object.assign(new Error('placement: the question on screen is not in the data'), { controls: cur.shown });
        if (cur.listening) { await T.hit(page, '#gn-stage [aria-label="Escuchar el audio"]', 300); await page.waitForFunction(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].some((b) => !b.disabled), null, { timeout: 45000 }); }
        await T.hit(page, new RegExp('^\\s*' + cur.answer + '\\s*' + T.rx(cur.options[cur.answer - 1]) + '\\s*$'), 250);
        await T.hit(page, '#gn-stage button:has-text("Siguiente"):not([disabled])', 500);
        n += 1;
      }
      await T.hit(page, /^\s*A2/, 300);
      await T.hit(page, 'Ver mi resultado', 800);
      out.oldResult = (await T.txt(page)).slice(0, 300);
      say('placement check done (' + n + ' questions in part 2): ' + out.oldResult.slice(0, 200) + ' | placement ' + J(P(await T.stored(page)).placement));
      await T.hit(page, 'Empezar en A2', 800);
      out.oldStep3 = (await T.txt(page)).slice(0, 400);
      await T.hit(page, 'Tejé el primer hilo', 900);
      await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
      out.oldMainA2 = { screen: await T.scr(page), box: await levelBox(page), text: (await T.txt(page)).slice(0, 300) };
      say('old build ' + out.oldBuild + ', A2 picked: on ' + out.oldMainA2.screen + ', box «' + out.oldMainA2.box + '»: ' + out.oldMainA2.text.slice(0, 200));
      /* to A1 by the Levels screen: its own plan, the rule of day 1 done */
      await T.hit(page, '#gn-stage a[aria-label^="Nivel A2"]', 700);
      await T.hit(page, '#gn-stage a[href="Goal.dc.html"]:has-text("Acceso")', 800);
      await T.hit(page, 'Tejé el primer hilo', 900);
      await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
      say('at A1: on ' + (await T.scr(page)) + ', box «' + (await levelBox(page)) + '»; saved level ' + P(await T.stored(page)).level + ', plans ' + J(P(await T.stored(page)).plans));
      const id = 'a1u01d1';
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
      await T.hit(page, 'Empezar con la regla', 700);
      for (let i = 0; i < 10 && (await T.scr(page)) === 'Teach'; i++) { if (await T.there(page, T.just('Comparar'))) await T.hit(page, T.just('Comparar'), 700); else await T.hit(page, 'Siguiente:', 600); }
      const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
      await T.hit(page, T.just(cmp.options[cmp.answer - 1]), 400);
      await T.hit(page, 'A la práctica', 700);
      const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id));
      for (let i = 0; i < drill.length; i++) { await T.answer(page, drill[i], i !== 1); await T.hit(page, 'Respondé', 450); await T.hit(page, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600); }
      await T.hit(page, T.just('Al examen'), 700);
      const exam = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.exam, id));
      for (let i = 0; i < exam.length; i++) { await T.answer(page, exam[i], true); await T.hit(page, i < exam.length - 1 ? 'Siguiente' : T.just('Terminar'), 500); }
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
      await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 700);
      say('A1 day 1, the rule done: ' + J(P(await T.stored(page)).done) + ', notebook ' + P(await T.stored(page)).mistakes.length);
      /* back to A2 */
      await T.hit(page, '#gn-stage a[aria-label^="Nivel A1"]', 700);
      out.oldLevels = { text: (await T.txt(page)).slice(0, 300), controls: await T.ctl(page) };
      await T.hit(page, '#gn-stage a:has-text("Plataforma")', 900);
      out.oldBackAtA2 = { screen: await T.scr(page), box: await levelBox(page), text: (await T.txt(page)).slice(0, 200) };
      say('back to A2 by Levels: on ' + out.oldBackAtA2.screen + ', box «' + out.oldBackAtA2.box + '»');
    } else if (kind === 'pastdate') {
      for (const t of ['saludos y palabras sueltas', 'frases hechas']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 280);
      await T.hit(page, T.just('Elegir mi nivel'), 500);
      await T.hit(page, '#gn-stage button[aria-haspopup="dialog"]', 500);
      await T.hit(page, 'Elegir una fecha', 400);
      const mine = await page.evaluate(() => { const d = new Date(Date.now() + 31 * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
      await page.locator('#gn-stage input[type="date"]').fill(mine);
      await page.waitForTimeout(300);
      await T.hit(page, 'Listo', 500);
      out.ownDate = mine;
      out.oldStep3 = (await T.txt(page)).slice(0, 500);
      await T.hit(page, 'Tejé el primer hilo', 900);
      await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
      say('old build ' + out.oldBuild + ', own target date ' + mine + ': on ' + (await T.scr(page)) + ': ' + (await T.txt(page)).slice(0, 200) + ' | plan ' + J(P(await T.stored(page)).plan));
      const id = 'a1u01d1';
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
      await T.hit(page, 'Empezar con la regla', 700);
      for (let i = 0; i < 10 && (await T.scr(page)) === 'Teach'; i++) { if (await T.there(page, T.just('Comparar'))) await T.hit(page, T.just('Comparar'), 700); else await T.hit(page, 'Siguiente:', 600); }
      const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
      await T.hit(page, T.just(cmp.options[cmp.answer - 1]), 400);
      await T.hit(page, 'A la práctica', 700);
      const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id));
      for (let i = 0; i < drill.length; i++) { await T.answer(page, drill[i], i !== 3); await T.hit(page, 'Respondé', 450); await T.hit(page, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600); }
      await T.hit(page, '#gn-stage [aria-label="Cerrar la lección"], #gn-stage a[href="Today.dc.html"]', 700).catch(() => {});
      if ((await T.scr(page)) !== 'Main') await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 700).catch(() => {});
      say('day 1, rule and practice: ' + J(P(await T.stored(page)).done) + ' on ' + (await T.scr(page)));
    } else {
      /* understanding «todo», speaking «nada»: the goal screen offers the placement check */
      await T.hit(page, T.just('todo'), 280);
      await page.locator('#gn-stage button').filter({ hasText: T.just('nada') }).nth(1).tap();
      await page.waitForTimeout(300);
      await T.hit(page, 'Hacer la prueba', 800);
      out.oldPlacement1 = (await T.txt(page)).slice(0, 200);
      const yes = [true, true, false, false, true, false, false, false];
      for (let i = 0; i < yes.length; i++) { await page.locator('#gn-stage button').filter({ hasText: T.just(yes[i] ? 'Sí' : 'No') }).nth(i).tap(); await page.waitForTimeout(120); }
      await T.hit(page, 'Siguiente', 700);
      out.oldPlacement2 = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 200) };
      say('old build ' + out.oldBuild + ': the placement check, part 1 answered, now: ' + out.oldPlacement2.text.slice(0, 120));
    }
    await page.waitForTimeout(1200);
    await server.swAsked(m, 8000);
    out.save = await T.stored(page);
    say('the save the old build left (' + out.save.length + '): ' + out.save);
    await page.close();

    // ---- the old build today ----
    page = await ctx.newPage();
    watch(page, 'old today');
    m = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.oldToday = { build: await T.build(page), screen: await T.scr(page), box: await levelBox(page), pressed: await pressed(page), text: (await T.txt(page)).slice(0, 400), fromStore: await page.evaluate(() => !!navigator.serviceWorker.controller) };
    say('OLD today: ' + out.oldToday.build + ' on ' + out.oldToday.screen + ', box «' + out.oldToday.box + '», pressed ' + J(out.oldToday.pressed) + ': ' + out.oldToday.text.slice(0, 260));
    const tour = async (pg) => { const o = {}; if ((await T.scr(pg)) !== 'Main') return o; o.main = (await T.txt(pg)).slice(0, 600); await T.nav(pg, 'Examen'); o.exam = (await T.txt(pg)).slice(0, 500); await T.nav(pg, 'Progreso'); o.progress = (await T.txt(pg)).slice(0, 700); await T.nav(pg, 'Cuaderno'); o.notebook = (await T.txt(pg)).slice(0, 300); await T.nav(pg, 'Camino'); o.left = (/faltan -?\d+ d[ií]as?|sin fecha|a tu ritmo/i.exec(o.main) || [])[0]; o.pace = (/-?\d+ d[ií]as? atrás|Vas al día|A tu ritmo/.exec(o.progress) || [])[0]; return o; };
    if (kind === 'pastdate') { out.oldTour = await tour(page); say('OLD today says: «' + out.oldTour.left + '», «' + out.oldTour.pace + '» | Main: ' + (out.oldTour.main || '').slice(0, 300) + ' | Progreso: ' + (out.oldTour.progress || '').slice(0, 300)); }
    claim((await T.stored(page)) === out.save, 'the old build today left its save as it was');
    await server.swAsked(m, 12000);
    await page.close();
    await server.quiet(800);

    // ---- the switch ----
    server.use('new');
    page = await ctx.newPage();
    watch(page, 'new');
    const t0 = Date.now();
    await page.goto(T.ADDR);
    const seen = [];
    let at = null;
    while (Date.now() - t0 < 25000) { const b = await T.build(page); if (b && seen[seen.length - 1] !== b) seen.push(b); if (b === T.NEWBUILD && (await T.scr(page))) { at = Date.now() - t0; break; } await page.waitForTimeout(100); }
    if (at == null) { say('(Playwright) not the new build in the first opening: opening again'); await page.goto(T.ADDR); await page.waitForTimeout(6000); }
    await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.newToday = { build: await T.build(page), ms: at, screen: await T.scr(page), box: await levelBox(page), pressed: await pressed(page), text: (await T.txt(page)).slice(0, 400), boxes: await T.boxes(page), writes: await T.writes(page) };
    say('NEW today: ' + out.newToday.build + ' after ' + at + ' ms on ' + out.newToday.screen + ', box «' + out.newToday.box + '», pressed ' + J(out.newToday.pressed) + ': ' + out.newToday.text.slice(0, 260));
    claim(out.newToday.build === T.NEWBUILD, 'the page runs the new build', seen);
    claim(out.newToday.screen === out.oldToday.screen, 'the new build opens this learner on the same screen as the old build today (' + out.oldToday.screen + ')', [out.oldToday.screen, out.newToday.screen]);
    claim(out.newToday.boxes.length === 0, 'no error box', out.newToday.boxes);
    claim(out.newToday.writes.length === 0 && (await T.stored(page)) === out.save, 'opened: no write, the save is the old build\'s to the letter', out.newToday.writes);
    claim(out.newToday.box === out.oldToday.box, 'the level shown is the same (' + out.oldToday.box + ')', [out.oldToday.box, out.newToday.box]);
    claim(J(out.newToday.pressed) === J(out.oldToday.pressed), 'the same answers are shown pressed', [out.oldToday.pressed, out.newToday.pressed]);
    const O = P(out.save);
    if (kind === 'pastdate') {
      out.newTour = await tour(page);
      say('NEW today says: «' + out.newTour.left + '», «' + out.newTour.pace + '» | Main: ' + (out.newTour.main || '').slice(0, 420) + ' | Progreso: ' + (out.newTour.progress || '').slice(0, 420) + ' | Examen: ' + (out.newTour.exam || '').slice(0, 200));
      const odd = { main: bad(out.newTour.main), exam: bad(out.newTour.exam), progress: bad(out.newTour.progress), notebook: bad(out.newTour.notebook) };
      out.oddOld = { main: bad(out.oldTour.main), exam: bad(out.oldTour.exam), progress: bad(out.oldTour.progress) };
      claim(Object.values(odd).every((x) => !x.length), 'with the target date passed the new build shows no broken number or word (NaN, undefined, null, a negative count of days)', { new: odd, old: out.oddOld });
      claim((await T.writes(page)).length === 0 && (await T.stored(page)) === out.save, 'after the four tabs: no write, the plan with its passed date is still the old build\'s');
      /* the learner goes on: day 1's page, then the plan made anew if the build offers it */
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]', 800).catch(() => {});
      out.newDay = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 300), boxes: await T.boxes(page) };
      claim(out.newDay.screen === 'Today' && !out.newDay.boxes.length, 'the day\'s page opens', out.newDay);
      const N = P(await T.stored(page));
      out.afterDay = { form: N.v, plan: N.plan, changed: diff(O, N) };
      say('day page opened: stored form ' + N.v + ', plan ' + J(N.plan) + '; changed ' + J(Object.keys(out.afterDay.changed)));
      claim(J(N.plan) === J(O.plan) && J(N.done) === J(O.done) && J(N.mistakes) === J(O.mistakes), 'plan, done and notebook are the old save\'s value for value', diff({ plan: O.plan, done: O.done, mistakes: O.mistakes }, { plan: N.plan, done: N.done, mistakes: N.mistakes }));
    } else if (kind === 'level') {
      /* at A2 (a level still being written): what the week path says; then to A1, where the learner's steps are */
      out.newA2 = out.newToday.text.slice(0, 300);
      await T.hit(page, '#gn-stage a[aria-label^="Nivel A2"]', 700);
      out.newLevels = { text: (await T.txt(page)).slice(0, 400), controls: await T.ctl(page) };
      await T.hit(page, '#gn-stage a:has-text("Acceso")', 900);
      out.newAtA1 = { screen: await T.scr(page), box: await levelBox(page), text: (await T.txt(page)).slice(0, 300), boxes: await T.boxes(page) };
      const N = P(await T.stored(page));
      out.afterSwitchToA1 = { form: N.v, level: N.level, plan: N.plan, plans: N.plans, done: N.done, changed: diff(O, N) };
      say('to A1 by Levels in the new build: on ' + out.newAtA1.screen + ', box «' + out.newAtA1.box + '»: ' + out.newAtA1.text.slice(0, 200));
      say('  stored: form ' + N.v + ', level ' + N.level + ', plan ' + J(N.plan) + ', plans ' + J(N.plans) + ', done ' + J(N.done) + ', notebook ' + (N.mistakes || []).length);
      claim(out.newAtA1.screen === 'Main' && /A1/.test(out.newAtA1.box || '') && !out.newAtA1.boxes.length, 'in the new build the learner gets back to A1\'s week path by the Levels screen (A1 has its plan)', out.newAtA1);
      claim(N.v === 2 && N.level === 'A1' && J(N.plan) === J(O.plans.A1) && J(N.plans.A2) === J(O.plan), 'the level switch is stored as form 2: A1 with the plan the old build kept for it, A2\'s plan kept in turn', { plan: N.plan, plans: N.plans, old: { plan: O.plan, plans: O.plans } });
      claim(J(N.done) === J(O.done) && J(N.mistakes) === J(O.mistakes) && J(N.profile) === J(O.profile) && J(N.typed) === J(O.typed), 'done, the notebook, the profile and the written words are the old save\'s value for value', diff({ done: O.done, mistakes: O.mistakes, profile: O.profile, typed: O.typed }, { done: N.done, mistakes: N.mistakes, profile: N.profile, typed: N.typed }));
      out.newA1Day = await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /^Día \d/.test(x)).slice(0, 3));
      await T.hit(page, '#gn-stage a[aria-label^="Día 1"]', 800);
      out.newDay1 = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 300), controls: await T.ctl(page) };
      say('  A1 day 1 in the new build: ' + out.newDay1.text.slice(0, 220));
      claim(out.newDay1.screen === 'Today' && !/Empezar con la regla/.test(out.newDay1.text), 'day 1\'s page shows the rule as done (it does not offer to begin with the rule)', out.newDay1.text);
    } else {
      /* the learner goes on from the goal screen to a plan */
      await T.hit(page, 'Siguiente', 500);
      out.newStep2 = { pressed: await pressed(page), text: (await T.txt(page)).slice(0, 300), controls: await T.ctl(page) };
      say('new build, step 2: pressed ' + J(out.newStep2.pressed) + '; offers ' + J(out.newStep2.controls));
      claim(out.newStep2.pressed.includes('todo') && out.newStep2.pressed.includes('nada'), 'step 2 shows the answers given in the old build (todo, nada)', out.newStep2.pressed);
      const way = (await T.there(page, T.just('Elegir mi nivel'))) ? T.just('Elegir mi nivel') : 'Empezar en A1';
      await T.hit(page, way, 600);
      await T.hit(page, 'Tejé el primer hilo', 900);
      await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
      const N = P(await T.stored(page));
      out.afterPlan = { screen: await T.scr(page), form: N.v, level: N.level, plan: N.plan, profile: N.profile, placement: N.placement, changed: diff(O, N) };
      say('a plan made in the new build: on ' + out.afterPlan.screen + '; form ' + N.v + ', level ' + N.level + ', plan ' + J(N.plan) + ', profile ' + J(N.profile) + ', placement ' + J(N.placement));
      claim(out.afterPlan.screen === 'Main' && N.v === 2 && N.plan && J(N.profile) === J(O.profile), 'the learner makes a plan in the new build and is on the week path; the profile is the old build\'s', out.afterPlan);
    }
    claim((await T.boxes(page)).length === 0, 'no error box at the end', await T.boxes(page));
    out.problems = problems;
    claim(problems.length === 0, 'no page error or console error', problems.slice(0, 6));
  } catch (e) {
    say('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []));
    fails.push({ what: 'the run stopped', ev: e.message });
  } finally {
    await ctx.close().catch(() => {});
    await server.stop();
  }
  out.fails = fails;
  out.log = lines;
  console.log('written ' + T.put(commit + '-above-' + kind + '.json', out) + ' | ' + (fails.length ? fails.length + ' FAILED' : 'all claims hold'));
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
