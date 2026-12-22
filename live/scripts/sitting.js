// A level exam sitting that is STILL IN ITS WINDOW when the new build arrives (the old build goes on working from its
// offline copy while the site is dark, so a learner can have handed in part 1 yesterday). The tapped learner's sitting
// dates from November; here the phone's clock stands one day after that sitting began, for the old build and for the
// new one alike, so both see it in course.
// usage: node sitting.js <commit>
// Writes out/<commit>-sitting.json. Exit 1 when the new build does not show the sitting in course with the part that
// was handed in, cannot go on with it, shows an error, or starts the exam over.
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const work = path.join(L.PHONES, commit, 'work-sitting');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 800) : '')); };
const J = (x) => JSON.stringify(x);

(async () => {
  L.copyDir(path.join(L.PHONES, commit, 'profile'), work);
  const server = await L.startServer({ cache: 'no-cache' });
  server.setDir(commit);
  const S = JSON.parse(old.save);
  const sit = (S.exams || {}).A1;
  const res = { commit, newBuild: NEWBUILD, sitting: sit };
  /* the phone's day: one day after the sitting began */
  const offset = Date.parse(sit.started + 'T15:00:00') + L.DAY - Date.now();
  const problems = [];
  const ctx = await L.openPhone(work);
  const examTab = async (page) => {
    if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    await L.tab(page, 'Examen');
    const t = await L.text(page);
    const card = (t.match(/EN CURSO.*?(?=Mini examen 1)/) || [''])[0];
    const link = await page.evaluate(() => { const a = [...document.querySelectorAll('#gn-stage a[href="LevelExam.dc.html"], #gn-stage a[href="ExamFull.dc.html"]')].filter((e) => e.getBoundingClientRect().width > 0)[0]; return a ? { href: a.getAttribute('href'), text: a.textContent.replace(/\s+/g, ' ').trim(), label: a.getAttribute('aria-label') } : null; });
    const segs = await page.evaluate(() => { const e = [...document.querySelectorAll('#gn-stage [role="img"][aria-label]')].map((x) => x.getAttribute('aria-label')).filter((x) => /parte/i.test(x))[0]; return e || null; });
    return { build: await page.evaluate(() => window.__gnBuild), text: t.slice(0, 900), card, link, segs };
  };
  try {
    const blank = await ctx.newPage();
    await blank.goto(L.BASE + 'licenses.txt');
    const cdp = await ctx.newCDPSession(blank);
    await cdp.send('Storage.clearDataForOrigin', { origin: new URL(L.BASE).origin, storageTypes: 'service_workers,cache_storage' });
    await cdp.send('Network.clearBrowserCache');
    await blank.close();
    // ---- the old build, the day after part 1 ----
    let page = await L.newPage(ctx, 'old build', problems, { offset });
    await page.goto(L.BASE);
    await L.ready(page);
    res.old = await examTab(page);
    res.oldSaveUntouched = (await L.raw(page)) === old.save;
    note(`the sitting in the save: started ${sit.started}, until ${sit.until}, done ${J(sit.done)}, parts ${J(sit.parts)}; the phone's day: ${new Date(Date.now() + offset).toISOString().slice(0, 10)}`);
    note(`the OLD build (${res.old.build}), exam tab: «${res.old.card}» | parts: ${res.old.segs} | its way on: ${J(res.old.link)}`);
    const before = await L.raw(page);
    await page.close();
    // ---- the new build, the same day ----
    server.setDir('new');
    page = await L.newPage(ctx, 'new build', problems, { offset });
    await page.goto(L.BASE);
    await L.ready(page);
    res.new = await examTab(page);
    note(`the NEW build (${res.new.build}), exam tab: «${res.new.card}» | parts: ${res.new.segs} | its way on: ${J(res.new.link)}`);
    if (res.new.build !== NEWBUILD) throw new Error('not the new build');
    if (!/EN CURSO/.test(res.new.card) || /vuelve a empezar/.test(res.new.card)) finding('SITTING-NOT-IN-COURSE', 'the new build does not show the sitting in course', { old: res.old.card, new: res.new.card });
    if (res.old.segs !== res.new.segs) note('  (the parts line differs: old «' + res.old.segs + '», new «' + res.new.segs + '»)');
    /* go on with it */
    if (res.new.link) {
      await L.tap(page, { sel: `#gn-stage a[href="${res.new.link.href}"]` }, 900);
      const h = await L.health(page);
      const t = await L.text(page);
      res.goOn = { screen: h.name, errors: h.errors, text: t.slice(0, 600) };
      note(`going on in the new build: ${h.name}; logic errors ${J(h.errors)}; it reads: ${t.slice(0, 420)}`);
      if (h.errors.length) finding('SITTING-ERROR', 'going on with the sitting shows an error', res.goOn);
      const after = JSON.parse(await L.raw(page));
      const now = (after.exams || {}).A1 || {};
      res.afterGoOn = { form: after.v, done: now.done, parts: now.parts, started: now.started, until: now.until, partial: now.partial };
      note('  stored then: ' + J(res.afterGoOn));
      if (J(now.done) !== J(sit.done) || J(now.parts) !== J(sit.parts) || now.started !== sit.started || now.until !== sit.until) finding('SITTING-CHANGED', 'the handed-in part, or the window, of the sitting is stored differently after going on in the new build', { was: { done: sit.done, parts: sit.parts, started: sit.started, until: sit.until }, now: res.afterGoOn });
    } else finding('SITTING-NO-WAY-ON', 'the new build offers no way on with the sitting', res.new.text.slice(0, 300));
    res.problems = problems;
    if (problems.length) finding('SITTING-CONSOLE', 'console or page errors', problems.slice(0, 6));
    void before;
  } catch (e) {
    note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400));
    findings.push({ id: 'STOPPED', what: String(e.message) });
  } finally {
    await ctx.close().catch(() => {});
    await server.close().catch(() => {});
    fs.rmSync(work, { recursive: true, force: true });
  }
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(commit + '-sitting.json', res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
