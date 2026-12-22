// A RICHER learner than taps can make: every written day of the OLD build's course done, every week test of it taken,
// a notebook entry for every question the old course has, every word of its writing steps typed, a placement, a plan
// of another level. The state is PUT on the phone (localStorage), the OLD build reads it, and saves it again in its own
// form after a real change by a tap (a «lo usé» mark). Then the new build meets that save at the same address.
// Results of this script rest on that kind of learner, not on taps alone.
// usage: node rich.js <commit>
// Writes out/<commit>-rich.json. Exit 1 when the new build drops or changes something of the old save that a learner
// sees (a day, a result, a notebook entry, a word, the plan), 0 otherwise.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 900) : '')); };
const J = (x) => JSON.stringify(x);
const open = async (ctx, label, problems, offset) => { const page = await L.newPage(ctx, label, problems, { offset }); await page.goto(L.BASE); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); return page; };
const look = async (page) => {
  const out = {};
  const grab = async (n) => { out[n] = (await L.text(page)).slice(0, 700); };
  if ((await L.screenOf(page)) !== 'Main') await L.tab(page, 'Camino');
  await grab('Main');
  out.mainLabels = await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /^Día \d|^Semana|Nivel/.test(x)));
  await L.tab(page, 'Cuaderno'); await grab('Notebook');
  out.inNotebook = ((await L.text(page)).match(/En el cuaderno · (\d+)/) || [])[1];
  out.dueToday = ((await L.text(page)).match(/Para repasar hoy (\d+) pregunta/) || [])[1];
  await L.tab(page, 'Examen'); await grab('ExamTab');
  await L.tab(page, 'Progreso'); await grab('Progress');
  await L.tab(page, 'Camino');
  await L.tap(page, { sel: '#gn-stage a[aria-label^="Nivel A1"]' }, 600).catch(() => {});
  out.Levels = ((await L.text(page)).match(/Tu nivel[^.]{0,50}/) || [''])[0];
  if ((await L.screenOf(page)) !== 'Main') await L.tap(page, { sel: '#gn-stage a[aria-current="true"]' }, 600).catch(() => {});
  return out;
};

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'epua-rich-'));
  const server = await L.startServer({ cache: 'no-cache' });
  server.setDir(commit);
  const res = { commit, newBuild: NEWBUILD };
  const problems = [];
  const ctx = await L.openPhone(profile);
  try {
    /* the learner's clock: thirteen days after the build's day (two weeks of study behind them) */
    const offset = Date.parse(L.BUILDS[commit].day + 'T15:00:00') + 13 * L.DAY - Date.now();
    let page = await open(ctx, 'old build', problems, offset);
    res.oldBuild = await page.evaluate(() => window.__gnBuild);
    /* the state, made from the old build's own course */
    const made = await page.evaluate((KEY) => {
      const C = window.gnCourse;
      const D = window.__gnCourses.A1;
      const pad = (n) => String(n).padStart(2, '0');
      const today = C.today(C.now());
      const done = {};
      const tests = {};
      const typed = [];
      D.units.forEach((u) => {
        (u.days || []).forEach((x, i) => {
          const id = 'a1u' + pad(u.n) + 'd' + (i + 1);
          if (!x || !C.day(id) || !(x.grammar || x.words || x.review || x.skill)) return;
          done[id] = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
          const w = x.words;
          if (w && Array.isArray(w.spell)) w.spell.forEach((wid) => { const ww = (w.words || []).filter((y) => y.id === wid)[0]; if (ww && typed.indexOf(ww.gn) < 0) typed.push(ww.gn); });
        });
        if (u.test && u.test.length && C.session('a1u' + pad(u.n) + 't')) tests['a1u' + pad(u.n) + 't'] = { id: 'a1u' + pad(u.n) + 't', score: u.test.length - 4, of: u.test.length, used: 611, areas: { vocab: { right: 4, of: 6 }, grammar: { right: 6, of: 8 }, reading: { right: 3, of: 3 }, listening: { right: 3, of: 3 } }, at: C.now() - u.n * 864e5 };
      });
      const ids = [];
      (function visit(v, depth) {
        if (!v || typeof v !== 'object' || depth > 14) return;
        if (Array.isArray(v)) { v.forEach((x) => visit(x, depth + 1)); return; }
        if (typeof v.id === 'string' && ['choice', 'build', 'spell'].indexOf(v.kind) >= 0 && ids.indexOf(v.id) < 0) ids.push(v.id);
        Object.keys(v).forEach((k) => visit(v[k], depth + 1));
      })([window.__gnCourses.A1, window.__gnExtra], 0);
      const mistakes = ids.map((src, i) => { const m = { src, wrong: 'respuesta ' + i, at: C.now() - i * 60000, step: i % 3, due: C.addDays(today, (i % 9) - 4) }; if (i % 2) m.last = i % 4 === 1 ? 'right' : 'wrong'; if (i % 11 === 5) m.cleared = true; return m; });
      const state = { v: 1, started: true, level: 'A1', plans: { B1: { start: C.addDays(today, -40), target: null, pace: 'steady', minutes: 15 } }, plan: { start: C.addDays(today, -13), target: C.addDays(today, 77), pace: 'fit', minutes: 30 }, cur: null, done, tests, exams: {}, mistakes, tp: 0, set: 'day', placement: { comp: 'A2', prod: 'A1', start: 'A1', self: { comp: 'A2', prod: 'A1' }, measured: true, at: C.now() - 13 * 864e5 }, typed, profile: { why: ['familia', 'trabajo'], work: 'salud', where: ['casa', 'whatsapp'], understand: 3, speak: 1 }, exposure: null };
      localStorage.setItem(KEY, JSON.stringify(state));
      return { days: Object.keys(done).length, tests: Object.keys(tests).length, mistakes: mistakes.length, typed: typed.length, today };
    }, L.KEY);
    res.put = made;
    note(`put on the phone under ${res.oldBuild} (its date ${made.today}): ${made.days} days done, ${made.tests} week tests, ${made.mistakes} notebook entries, ${made.typed} words typed`);
    await page.close();
    /* the old build reads it and saves it again after a real change */
    page = await open(ctx, 'old build, reading', problems, offset);
    res.oldOpensOn = await L.screenOf(page);
    await L.tab(page, 'Progreso');
    await L.tap(page, L.exact('familia'), 600);
    await L.tab(page, 'Camino');
    res.save = await L.raw(page);
    const S = JSON.parse(res.save);
    res.kept = { days: Object.keys(S.done).length, tests: Object.keys(S.tests).length, mistakes: S.mistakes.length, typed: S.typed.length };
    note(`the old build read it (on ${res.oldOpensOn}) and, after «lo usé» familia, saved it in its own form: ${res.save.length} characters; it kept ${J(res.kept)}; exposure ${J(S.exposure)}`);
    await page.close();
    /* what the old build shows of it today */
    page = await open(ctx, 'old build today', problems, 0);
    res.oldToday = await look(page);
    res.oldRead = await L.readState(page);
    await page.close();
    note('the OLD build today: ' + J({ main: res.oldToday.Main.slice(0, 200), labels: res.oldToday.mainLabels, inNotebook: res.oldToday.inNotebook, due: res.oldToday.dueToday, levels: res.oldToday.Levels, progress: res.oldToday.Progress.slice(0, 260) }));
    /* looking wrote the save again in the old build (cur): what the new build meets is the old build's last save */
    const tmp = await open(ctx, 'old build, last', problems, 0);
    res.saveMet = await L.raw(tmp);
    await tmp.close();

    // ---- the new build at the same address ----
    server.setDir('new');
    page = await open(ctx, 'new build', problems, 0);
    const h = await L.health(page);
    res.newOpens = { build: h.build, screen: h.name, errors: h.errors, sameToTheLetter: (await L.raw(page)) === res.saveMet };
    note(`the new build: ${h.build} opens on ${h.name}; logic errors ${J(h.errors)}; stored text to the letter the old build's: ${res.newOpens.sameToTheLetter}`);
    if (h.build !== NEWBUILD || h.name !== 'Main' || h.errors.length) finding('RICH-OPENS-WRONG', 'the new build does not open on a sound week path for the richer learner', h);
    if (!res.newOpens.sameToTheLetter) finding('RICH-WROTE-ON-OPENING', 'the new build changed the save by opening', null);
    const M = JSON.parse(res.saveMet);
    const R = await L.readState(page);
    res.newRead = { days: Object.keys(R.done).length, tests: Object.keys(R.tests).length, mistakes: R.mistakes.length, typed: R.typed.length };
    const lost = {
      days: Object.keys(M.done).filter((id) => J(R.done[id]) !== J(M.done[id])).map((id) => id + ' ' + J(M.done[id]) + ' -> ' + J(R.done[id])),
      tests: Object.keys(M.tests).filter((id) => J(R.tests[id]) !== J(M.tests[id])).map((id) => id + ' ' + J(M.tests[id]) + ' -> ' + J(R.tests[id])),
      mistakes: M.mistakes.filter((m) => J(R.mistakes.filter((x) => x.src === m.src)[0]) !== J(m)).map((m) => J(m) + ' -> ' + J(R.mistakes.filter((x) => x.src === m.src)[0])),
      typed: M.typed.filter((w) => R.typed.indexOf(w) < 0),
      other: ['started', 'level', 'plans', 'plan', 'placement', 'profile', 'exposure'].filter((k) => J(M[k]) !== J(R[k])).map((k) => k + ' ' + J(M[k]) + ' -> ' + J(R[k])),
    };
    res.lostOnReading = lost;
    note(`the new build reads of it: ${J(res.newRead)} (the save held ${J({ days: Object.keys(M.done).length, tests: Object.keys(M.tests).length, mistakes: M.mistakes.length, typed: M.typed.length })}); read differently: days ${lost.days.length}, tests ${lost.tests.length}, notebook entries ${lost.mistakes.length}, words ${lost.typed.length}, other ${J(lost.other)}`);
    if (lost.days.length || lost.tests.length || lost.mistakes.length || lost.typed.length || lost.other.length) finding('RICH-READ-DIFFERENTLY', 'the new build reads part of the richer save differently', { days: lost.days.slice(0, 5), tests: lost.tests.slice(0, 3), mistakes: lost.mistakes.slice(0, 5), typed: lost.typed.slice(0, 5), other: lost.other });
    res.newToday = await look(page);
    note('the NEW build today: ' + J({ main: res.newToday.Main.slice(0, 260), labels: res.newToday.mainLabels, inNotebook: res.newToday.inNotebook, due: res.newToday.dueToday, levels: res.newToday.Levels, progress: res.newToday.Progress.slice(0, 300) }));
    /* the new engine gives a day's review a size (gn-course.js, C.sittingSize: a third of the plan's minutes): fewer
       questions «para repasar hoy» than the old build showed is that size, not a loss, while the notebook holds as many */
    res.sittingSize = await page.evaluate(() => { try { return window.gnCourse.sittingSize(window.gnApp.start().plan); } catch (e) { return null; } });
    const dueOld = +res.oldToday.dueToday;
    const dueNew = +res.newToday.dueToday;
    note(`  notebook: old build ${res.oldToday.inNotebook} in it, ${dueOld} for today; new build ${res.newToday.inNotebook} in it, ${dueNew} for today (the size of a day's review in the new build: ${res.sittingSize})`);
    if (res.newToday.inNotebook !== res.oldToday.inNotebook || (dueNew !== dueOld && dueNew !== Math.min(dueOld, res.sittingSize))) finding('RICH-NOTEBOOK', 'the notebook counts differ between the old build and the new one on the same save, the same day, and not by the size of a day\'s review', { old: [res.oldToday.inNotebook, res.oldToday.dueToday], new: [res.newToday.inNotebook, res.newToday.dueToday], size: res.sittingSize });
    /* behind or on time: what each build says of the same plan on the same day */
    res.pace = { old: (res.oldToday.Progress.match(/Vas al día|\d+ días? atrás|\d+ días? adelante/) || [''])[0], new: (res.newToday.Progress.match(/Vas al día|\d+ días? atrás|\d+ días? adelante/) || [''])[0] };
    note(`  the plan: the old build says «${res.pace.old}», the new build «${res.pace.new}» (old week path: «${(res.oldToday.Main.match(/Semana \d+ de \d+/) || [''])[0]}${/COMPLETA/.test(res.oldToday.Main) ? ', COMPLETA' : ''}»; new: «${(res.newToday.Main.match(/Semana \d+ de \d+/) || [''])[0]}»)`);
    /* pace: with this word the script fails when a learner who had done all the old course had («Vas al día») is told
       by the new build, the same day, that they are days behind */
    if (process.argv.includes('pace') && /Vas al día/.test(res.pace.old) && /atrás/.test(res.pace.new)) finding('RICH-BEHIND', 'a learner who had done every day the old course had is told by the new build that they are behind', res.pace);
    if (res.newToday.Levels !== res.oldToday.Levels) note('  (levels line: old «' + res.oldToday.Levels + '», new «' + res.newToday.Levels + '»)');
    await page.screenshot({ path: path.join(L.OUT, commit + '-rich-new-main.png') });
    /* the first change, and what is stored then */
    await L.tab(page, 'Progreso');
    const chip = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
    await L.tap(page, L.exact(chip), 600);
    const A = JSON.parse(await L.raw(page));
    res.written = { form: A.v, course: A.course, days: Object.keys(A.done).length, tests: Object.keys(A.tests).length, mistakes: A.mistakes.length, typed: A.typed.length, seen: A.seen, seenLate: A.seenLate, used: A.used };
    note(`after the first change («lo usé» ${chip}) the stored save: ${J(res.written)}`);
    if (A.v !== 2 || res.written.days !== Object.keys(M.done).length || res.written.tests !== Object.keys(M.tests).length || res.written.mistakes !== M.mistakes.length || res.written.typed !== M.typed.length) finding('RICH-WRITTEN-LESS', 'the save the new build wrote holds less than the old build\'s', res.written);
    res.problems = problems;
    if (problems.length) finding('RICH-CONSOLE', 'console or page errors', problems.slice(0, 6));
  } catch (e) {
    note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400));
    findings.push({ id: 'STOPPED', what: String(e.message) });
  } finally {
    await ctx.close().catch(() => {});
    await server.close().catch(() => {});
    fs.rmSync(profile, { recursive: true, force: true });
  }
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(commit + (process.argv.includes('pace') ? '-rich-pace.json' : '-rich.json'), res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
