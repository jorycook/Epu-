// A learner made by taps in ONE old build, on the days when that build was live; the phone (a Chromium profile: stored
// data, service worker, HTTP cache) is kept in phones/<commit>[-home]/profile for the update tests.
// usage: node make-phone.js <commit> [home] [short]
//   home: navigator.standalone is true from before the first page (the Home Screen app: no install page)
//   short: the first-run screens and day 1 only
// Writes out/<commit>[-home]-old.json: what the old build stored (to the letter), every key of localStorage, the code
// it made (exportProgress), its own reading of the save, and what its screens show TODAY (22 Dec) of that save
// (read on a copy of the phone, so the phone itself stays as the learner left it).
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
const HOME = process.argv.includes('home');
const SHORT = process.argv.includes('short');
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const name = commit + (HOME ? '-home' : '');
const dir = path.join(L.PHONES, name);
const profile = path.join(dir, 'profile');
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };

(async () => {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const server = await L.startServer();
  server.setDir(commit);
  const problems = [];
  const out = { commit, home: HOME, short: SHORT, version: L.BUILDS[commit].version, made: new Date().toISOString(), learnerDays: [], steps: {} };
  /* the learner's first day: 15:00 of a day on which this build was the live one */
  const day1 = Date.parse(L.BUILDS[commit].day + 'T15:00:00');
  const offset1 = day1 - Date.now();
  let ctx = await L.openPhone(profile);
  try {
    // ---- day one of the learner ----
    let page = await L.newPage(ctx, 'old day 1', problems, { offset: offset1, standalone: HOME });
    let mark = server.mark();
    await page.goto(L.ADDRESS);
    await L.ready(page);
    out.firstScreen = await L.screenOf(page);
    out.oldBuild = await page.evaluate(() => window.__gnBuild);
    out.learnerDays.push(await page.evaluate(() => new Date().toISOString()));
    note(`the old build ${out.oldBuild} opens on ${out.firstScreen}; the phone's date ${out.learnerDays[0]}`);
    await L.firstRun(page, note);
    out.steps.afterFirstRun = await L.raw(page);
    const d1 = await L.dayOne(page, note);
    out.steps.day1 = { id: d1.id, sealedPage: d1.sealedText, save: await L.raw(page) };
    if (!SHORT) {
      try { await L.dayTwoBegun(page, note); } catch (e) { note('DAY 2 NOT BEGUN: ' + e.message + ' ' + JSON.stringify(e.controls || [])); out.steps.day2Failed = e.message; await page.goto(L.ADDRESS); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); }
      try { await L.weekTest(page, note); } catch (e) { note('WEEK TEST NOT TAKEN: ' + e.message + ' ' + JSON.stringify(e.controls || [])); out.steps.weekTestFailed = e.message; await page.goto(L.ADDRESS); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); }
    }
    out.steps.endOfDay1 = await L.raw(page);
    out.sw1 = await L.swState(page);
    await server.swChecked(mark, 8000);
    await page.close();

    // ---- the next day: the notebook's review, «lo usé», the level exam's first part ----
    if (!SHORT) {
      page = await L.newPage(ctx, 'old day 2', problems, { offset: offset1 + L.DAY, standalone: HOME });
      mark = server.mark();
      await page.goto(L.ADDRESS);
      await L.ready(page);
      out.learnerDays.push(await page.evaluate(() => new Date().toISOString()));
      out.secondDayScreen = await L.screenOf(page);
      if (out.secondDayScreen === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
      note(`the next day (${out.learnerDays[1]}): opens on ${out.secondDayScreen}, then ${await L.screenOf(page)}; controlled by a worker: ${JSON.stringify(await L.swState(page))}`);
      out.steps.openedNextDay = await L.raw(page);
      try { out.steps.reviewed = await L.review(page, note); } catch (e) { note('REVIEW FAILED: ' + e.message + ' ' + JSON.stringify(e.controls || [])); out.steps.reviewFailed = e.message; await page.goto(L.ADDRESS); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); }
      try { await L.usedIt(page, note); } catch (e) { note('LO USÉ FAILED: ' + e.message + ' ' + JSON.stringify(e.controls || [])); out.steps.usedFailed = e.message; await page.goto(L.ADDRESS); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); }
      try { await L.examPartOne(page, note); } catch (e) { note('LEVEL EXAM PART 1 FAILED: ' + e.message + ' ' + JSON.stringify(e.controls || [])); out.steps.examFailed = e.message; await page.goto(L.ADDRESS); await L.ready(page); if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700); }
      if ((await L.screenOf(page)) !== 'Main') await L.tab(page, 'Camino').catch(() => {});
      await server.swChecked(mark, 8000);
    } else {
      page = await L.newPage(ctx, 'old day 1 again', problems, { offset: offset1, standalone: HOME });
      await page.goto(L.ADDRESS);
      await L.ready(page);
      if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    }
    out.save = await L.raw(page);
    out.storage = await L.storage(page);
    out.code = await page.evaluate(() => window.gnApp.exportProgress());
    out.read = await L.readState(page);
    out.sw = await L.swState(page);
    out.cache = L.judgeCache(Object.values(await L.cacheHashes(page))[0] || {}, L.hashesOf(commit), L.hashesOf('new'));
    note('the save the old build left (' + out.save.length + ' characters): ' + out.save.slice(0, 400));
    note('keys of localStorage: ' + Object.keys(out.storage).join(', '));
    note('worker and store: ' + JSON.stringify(out.sw) + ' ' + JSON.stringify({ old: out.cache.old, both: out.cache.both, new: out.cache.new, unknown: out.cache.unknown }));
    await page.close();
  } finally {
    await ctx.close();
  }
  out.problemsWhileStudying = problems.slice();
  note('problems while studying: ' + JSON.stringify(problems));

  // ---- what the OLD build shows of that save today (on a copy of the phone) ----
  const scratch = path.join(dir, 'scratch-oldviews');
  L.copyDir(profile, scratch);
  ctx = await L.openPhone(scratch);
  try {
    const p2 = [];
    const page = await L.newPage(ctx, 'old build today', p2, { standalone: HOME });
    await page.goto(L.ADDRESS);
    await L.ready(page);
    out.todayFirstScreen = await L.screenOf(page);
    if (out.todayFirstScreen === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    out.todayScreen = await L.screenOf(page);
    out.todaySaveSame = (await L.raw(page)) === out.save;
    out.todayBuild = await page.evaluate(() => window.__gnBuild);
    out.todayRead = await L.readState(page);
    out.todayViews = await L.views(page, note);
    out.todaySaveAfterLooking = await L.raw(page);
    out.todayProblems = p2;
    note(`the old build today: ${out.todayBuild} on ${out.todayScreen}; the save unchanged by opening: ${out.todaySaveSame}; unchanged after looking at every screen: ${out.todaySaveAfterLooking === out.save}`);
    note('Main today: ' + ((out.todayViews.Main || {}).text || '').slice(0, 300));
    await page.close();
  } finally {
    await ctx.close();
  }
  fs.rmSync(scratch, { recursive: true, force: true });
  out.log = lines;
  out.took = Math.round((Date.now() - T0) / 1000);
  const f = L.writeOut(name + '-old.json', out);
  note('written ' + f + ' in ' + out.took + ' s');
  await server.close();
})().catch((e) => { console.error('FAILED', e, e.controls || ''); process.exit(2); });
