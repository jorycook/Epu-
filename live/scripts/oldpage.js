// Head 3, the moment in between: an OLD page that lives on while the NEW worker and the new store are in charge
// (a slow line, a tap before the hand-over, a tab left open). Which files does it get from then on, does it stay
// sound, and when does it become the new build.
// usage: node oldpage.js <commit> [tabsfirst]
//   the tapped learner's phone, with its worker and store, max-age=600 (Playwright's Chromium: the state reached is
//   the one the hand-started runs show too: an old page, the new worker activated, one store of the new build).
//   1. the old build opens (tab 1) and stays open 6.5 s on the week path (past the 5 s in which it would restart);
//   2. the folder is switched; a second tab is opened and closed again: it brings the new worker in charge;
//   3. the learner goes on in tab 1: day 2, its rule, an example heard, back to the week path; then the tabs
//      Cuaderno, Examen, Progreso and back (tabsfirst: the tabs first).
// Exit 1 while a step of the old page shows an error box, an empty screen, a console or page error, or a request
// that fails.
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
if (!L.BUILDS[commit]) { console.error('usage: node oldpage.js <commit> [tabsfirst]'); process.exit(2); }
const TABSFIRST = process.argv.includes('tabsfirst');
const tag = commit + '-oldpage' + (TABSFIRST ? '-tabsfirst' : '');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const work = path.join(L.PHONES, commit, 'work-' + tag);
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 900) : '')); };
const J = (x) => JSON.stringify(x);

(async () => {
  L.copyDir(path.join(L.PHONES, commit, 'profile'), work);
  const server = await L.startServer({ cache: 'max-age=600' });
  server.setDir(commit);
  const res = { commit, tabsFirst: TABSFIRST, newBuild: NEWBUILD };
  const problems = [];
  const ctx = await L.openPhone(work);
  try {
    const oldH = L.hashesOf(commit);
    const newH = L.hashesOf('new');
    const oldTab = await L.newPage(ctx, 'old tab', problems);
    const got = [];
    let phase = 'before the switch';
    oldTab.on('response', async (r) => {
      try {
        const u = new URL(r.url());
        if (u.origin !== new URL(L.BASE).origin) return;
        const ph = phase;
        let h = null;
        try { h = L.sha(await r.body()); } catch (e) { h = null; }
        const p = u.pathname;
        got.push({ during: ph, path: p + u.search, viaWorker: r.fromServiceWorker(), status: r.status(), is: h == null ? 'no body' : newH[p] === h && oldH[p] === h ? 'both' : newH[p] === h ? 'new' : oldH[p] === h ? 'old' : 'unknown' });
      } catch (e) { /* the page went away */ }
    });
    let m = server.mark();
    await oldTab.goto(L.ADDRESS);
    await L.ready(oldTab);
    if ((await L.screenOf(oldTab)) === 'Install') await L.tap(oldTab, 'Seguir en el navegador', 700);
    await server.swChecked(m, 8000).catch(() => {});
    await oldTab.waitForTimeout(6500);
    res.oldBuild = await oldTab.evaluate(() => window.__gnBuild);
    res.saveSame = (await L.raw(oldTab)) === old.save;
    note(`tab 1: ${res.oldBuild} on ${await L.screenOf(oldTab)}, open 6.5 s; the save as the old build left it: ${res.saveSame}; worker and store ${J((await L.swState(oldTab)).caches)}`);

    // ---- the folder is switched; a second tab brings the new worker in charge, and is closed ----
    server.setDir('new');
    const second = await L.newPage(ctx, 'second tab', problems);
    m = server.mark();
    await second.goto(L.ADDRESS);
    const t = Date.now();
    let b = null;
    while (Date.now() - t < 30000) { b = await second.evaluate(() => window.__gnBuild).catch(() => null); if (b === NEWBUILD) break; await second.waitForTimeout(150); }
    await second.waitForTimeout(600);
    const sw = await L.swState(second).catch(() => ({}));
    await second.close();
    if (b !== NEWBUILD) throw new Error('the second tab did not reach the new build: ' + b);
    const nProblems = problems.length;
    phase = 'the new worker in charge, nothing tapped';
    await oldTab.bringToFront();
    await oldTab.waitForTimeout(800);
    res.under = { secondTabMs: Date.now() - t, worker: sw.reg, stores: sw.caches, oldTabBuild: await oldTab.evaluate(() => window.__gnBuild), oldTabScreen: await L.screenOf(oldTab) };
    note(`the second tab ran the new build after ${res.under.secondTabMs} ms and was closed; worker ${J(sw.reg)}, stores ${J(sw.caches)}; tab 1 still runs ${res.under.oldTabBuild} on ${res.under.oldTabScreen}`);

    // ---- the learner goes on in tab 1 ----
    const steps = [];
    const at = async (name) => {
      const h = await L.health(oldTab).catch((e) => ({ failed: String(e).slice(0, 120) }));
      const s = { step: name, build: h.build || null, screen: h.name || null, chars: h.chars, errors: h.errors || [], unresolved: h.unresolved, failed: h.failed, files: got.filter((g) => g.during === name).map((g) => g.is + ' ' + g.path) };
      steps.push(s);
      note(`  ${name}: ${s.build} on ${s.screen}; ${s.chars} characters; error boxes ${J(s.errors)}; files it got: ${s.files.length ? J(s.files).slice(0, 700) : 'none'}`);
    };
    const go = async (name, fn, wait) => { phase = name; try { await fn(); } catch (e) { note('  (' + name + ': ' + String(e.message).split('\n')[0].slice(0, 160) + ')'); } await oldTab.waitForTimeout(wait || 700); await L.ready(oldTab, 6000).catch(() => {}); await at(name); };
    const lesson = async () => {
      await go('day 2 opened', () => L.tap(oldTab, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 600));
      await go('its rule opened', () => L.tap(oldTab, { sel: '#gn-stage a[href="Teach.dc.html"]' }, 700).catch(() => L.tap(oldTab, 'Empezar con la regla', 700)));
      await go('an example heard', () => oldTab.locator('#gn-stage [aria-label^="Escuchar el ejemplo 1"]').first().tap({ timeout: 3000 }), 1800);
      await go('the lesson closed', () => oldTab.locator('#gn-stage [aria-label="Cerrar la lección"]').first().tap({ timeout: 4000 }));
      await go('back on the week path', () => oldTab.locator('#gn-stage [aria-label^="Volver al camino"]').first().tap({ timeout: 4000 }), 3000);
    };
    const tabs = async () => {
      for (const n of ['Cuaderno', 'Examen', 'Progreso']) await go('tab ' + n, () => L.tab(oldTab, n));
      await go('tab Camino (back on the week path)', () => L.tab(oldTab, 'Camino'), 3000);
    };
    if (TABSFIRST) { await tabs(); await lesson(); } else { await lesson(); await tabs(); }
    res.steps = steps;
    res.problems = problems.slice(nProblems);
    res.filesAfter = got.filter((g) => g.during !== 'before the switch');

    // ---- read ----
    const oldSteps = steps.filter((s) => s.build === res.oldBuild);
    const first = steps.find((s) => s.build === NEWBUILD);
    const newIntoOld = [];
    oldSteps.forEach((s) => s.files.forEach((f) => { if (/^(new|unknown) /.test(f)) newIntoOld.push(s.step + ': ' + f); }));
    res.oldPageLivedThrough = oldSteps.map((s) => s.step);
    res.becameNewAt = first ? first.step : null;
    res.newFilesIntoTheOldPage = newIntoOld;
    note(`the old page lived through: ${J(res.oldPageLivedThrough)}; it became the new build at: ${res.becameNewAt || 'never in this run'}`);
    note(`files of the NEW build (or of neither) that the OLD page got: ${newIntoOld.length ? J(newIntoOld) : 'none'}`);
    note(`console/page/request problems after the switch: ${J(res.problems.slice(0, 8))}`);
    res.saveAtEnd = { same: (await L.raw(oldTab)) === old.save, form: (() => { try { return JSON.parse(String(res.saveNow || '{}')).v; } catch (e) { return null; } })() };
    const now = await L.raw(oldTab);
    let form = null;
    try { form = JSON.parse(now).v; } catch (e) { form = null; }
    res.saveAtEnd = { sameAsOld: now === old.save, form };
    note(`the save at the end: form ${form}; to the letter the old build's: ${now === old.save}`);
    const bad = steps.filter((s) => (s.errors || []).length || s.failed || !s.screen || !(s.chars > 20));
    if (bad.length) finding('OLD-PAGE-BROKEN', 'a page of the old build that lives on under the new worker shows an error box or an empty screen', bad.map((s) => ({ step: s.step, build: s.build, screen: s.screen, chars: s.chars, errors: s.errors, failed: s.failed })));
    if (res.problems.length) finding('OLD-PAGE-PROBLEMS', 'console, page or request problems in the old page under the new worker', res.problems.slice(0, 8));
  } catch (e) {
    note('STOPPED: ' + (e.stack || e));
    res.stopped = String(e.message);
    findings.push({ id: 'STOPPED', what: String(e.message) });
  } finally {
    await ctx.close().catch(() => {});
    await server.close().catch(() => {});
  }
  fs.rmSync(work, { recursive: true, force: true });
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(tag + '.json', res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
