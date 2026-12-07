// FINDING F2. A learner who has not studied yet (no day with study on record) starts the level exam. In part 1 the
// app is put aside and the phone drops the page before anything is handed in: the part under way is kept (a sitting
// with nothing handed in, which is no day with study). Opened again, that save holds an exam and no day, so the app
// takes it for a save from before it kept the days and marks it `seenLate`, for good: Progreso then says the count
// runs «desde el …», as it does for a learner whose earlier days were lost. The same learner without the
// interruption is not marked and reads «1 día con estudio».
'use strict';
const L = require('./tlib');
const X = require('./examlib');
(async () => {
  const S = await L.setup();
  let failed = false;
  const seen = [];
  try {
    const line = async (page) => { await L.tap(page, L.exact('Progreso'), 600); const t = await L.text(page); return (t.match(/\d+ días? con estudio[^·P]{0,30}/) || ['(no line)'])[0].trim(); };
    const part1 = async (page) => {
      await L.tap(page, X.opt('A la casa de Ana'), 250); await L.tap(page, /Siguiente/, 250); await L.tap(page, X.opt('Mañana a la mañana'), 250); await L.tap(page, /Siguiente/, 250); await L.tap(page, X.opt('Con su mamá'), 250);
      await L.tap(page, L.exact('Hoja de respuestas'), 400); await L.tap(page, L.exact('Entregar'), 600);
    };
    const out = {};
    for (const how of ['straight', 'interrupted']) {
      const page = await S.newPage(how);
      await L.open(page, S, L.base({ seen: [] }));
      await X.toPart(page, 1);
      if (how === 'interrupted') {
        await L.aside(page, 60000);                                  /* a call: the page hidden, and back */
        const s0 = await L.saved(page);
        seen.push('interrupted in part 1 before anything is picked: the save holds exams ' + JSON.stringify(Object.keys(s0.exams)) + ' (done ' + JSON.stringify(s0.exams.A1.done) + '), seen ' + JSON.stringify(s0.seen) + ', seenLate ' + s0.seenLate);
        await L.reload(page);                                        /* the phone dropped the page */
        await L.tap(page, L.exact('Examen'), 600);
        await L.tap(page, /Seguir con la parte 1/, 600); await L.tap(page, /Seguir con la parte 1/, 600);
      }
      await part1(page);
      await L.reload(page);
      const s = await L.saved(page);
      out[how] = { seenLate: s.seenLate === true, seen: s.seen, line: await line(page), aria: await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /con estudio/.test(x))[0] || '') };
      seen.push(how + ': part 1 handed in, the app opened again: seen ' + JSON.stringify(s.seen) + ', seenLate ' + (s.seenLate === true) + ', Progreso says «' + out[how].line + '» (read out: «' + out[how].aria + '»)');
      await page.close();
    }
    failed = out.interrupted.seenLate && !out.straight.seenLate && /desde el/.test(out.interrupted.line) && !/desde el/.test(out.straight.line);
    L.verdict('F2 a part of the level exam kept before anything is handed in marks a new learner\'s record as begun late (`seenLate`), for good', failed, seen);
  } catch (e) { console.log('THE SCRIPT ITSELF STOPPED (exit 2, not a verdict):', e.stack); await S.close(); process.exit(2); }
  if (S.problems.length) console.log('problems', S.problems);
  await S.close();
  process.exit(failed ? 1 : 0);
})();
