// HEAD 1 without the offline copy: the phone holds nothing of the old build but what it SAVED (no service worker, no
// store, no HTTP cache), and meets the new build at the same address. Playwright's browser (the worker here is the NEW
// build's first install, not a hand-over, so the debugger on workers is not in the way; the result names the browser).
// usage: node bare.js <commit> [home]
// Writes out/<commit>[-home]-bare.json. Exit 1 when the new build does not open on the week path, changes the stored
// text by opening, shows an error, or cannot be opened offline after its own install.
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
const HOME = process.argv.includes('home');
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const tag = commit + (HOME ? '-home' : '') + '-bare';
const work = path.join(L.PHONES, commit, 'work-bare');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 700) : '')); };
const J = (x) => JSON.stringify(x);

(async () => {
  L.copyDir(path.join(L.PHONES, commit, 'profile'), work);
  const server = await L.startServer({ cache: 'max-age=600' });
  server.setDir('new');
  const res = { commit, home: HOME, browser: 'Playwright (headless shell)', newBuild: NEWBUILD };
  const problems = [];
  const ctx = await L.openPhone(work);
  try {
    const blank = await ctx.newPage();
    await blank.goto(L.BASE + 'licenses.txt');
    const cdp = await ctx.newCDPSession(blank);
    await cdp.send('Storage.clearDataForOrigin', { origin: new URL(L.BASE).origin, storageTypes: 'service_workers,cache_storage' });
    await cdp.send('Network.clearBrowserCache');
    res.before = { worker: await L.swState(blank), keys: Object.keys(await L.storage(blank)), sameSave: (await L.raw(blank)) === old.save };
    await blank.close();
    note(`the phone before: worker ${J(res.before.worker)}; keys of localStorage ${J(res.before.keys)}; the save is the old build's to the letter: ${res.before.sameSave}`);
    if (!res.before.sameSave) throw new Error('the phone does not hold the old save');
    const page = await L.newPage(ctx, 'new build, nothing but the save', problems, { standalone: HOME });
    const mark = server.mark();
    await page.goto(L.ADDRESS);
    await L.ready(page);
    const first = await L.screenOf(page);
    res.firstScreen = first;
    if (first === 'Install') { res.installText = (await L.text(page)).slice(0, 300); await L.tap(page, 'Seguir en el navegador', 700); }
    await page.waitForTimeout(600);
    const h = await L.health(page);
    res.opens = { build: h.build, screen: h.name, errors: h.errors, shown: h.shown, text: (await L.text(page)).slice(0, 400) };
    res.sameAfterOpening = (await L.raw(page)) === old.save;
    note(`the new build, first screen ${first}${first === 'Install' ? ' (then «Seguir en el navegador»)' : ''}: ${h.build} on ${h.name}; logic errors ${J(h.errors)}; stored text to the letter the old build's: ${res.sameAfterOpening}`);
    note('  it reads: ' + res.opens.text);
    if (h.build !== NEWBUILD || h.name !== 'Main' || h.errors.length) finding('BARE-OPENS-WRONG', 'with nothing but the save on the phone, the new build does not open on a sound week path', res.opens);
    if (HOME && first === 'Install') finding('HOME-INSTALL-PAGE', 'from the Home Screen the new build shows the install page', res.installText);
    if (!res.sameAfterOpening) finding('BARE-WROTE-ON-OPENING', 'the stored text changed by opening', (await L.raw(page)).slice(0, 200));
    /* its own install: the worker and the store */
    await server.swChecked(mark, 15000);
    for (let i = 0; i < 80; i++) { const st = await L.swState(page); if (st && st.reg && st.reg.active === 'activated' && !st.reg.installing && !st.reg.waiting) break; await page.waitForTimeout(250); }
    await page.waitForTimeout(800);
    const st = await L.swState(page);
    const stored = await L.cacheHashes(page);
    const newH = L.hashesOf('new');
    res.worker = st;
    res.store = Object.keys(stored).map((k) => { const j = L.judgeCache(stored[k], {}, newH); return { store: k, files: Object.keys(stored[k]).length, notThisBuild: j.unknown }; });
    res.stillOn = { build: await page.evaluate(() => window.__gnBuild), screen: await L.screenOf(page) };
    note(`after its install: worker ${J(st && st.reg)}; stores ${J(res.store)}; the page is on ${res.stillOn.screen} (${res.stillOn.build}); requests ${server.since(mark).length}`);
    if (res.store.length !== 1 || res.store[0].store !== 'epua:' + L.PREFIX + ':' + L.NEWVERSION || res.store[0].notThisBuild.length) finding('BARE-STORE', 'not exactly one store holding only the new build', res.store);
    res.sameAfterInstall = (await L.raw(page)) === old.save;
    if (!res.sameAfterInstall) finding('BARE-WROTE-ON-INSTALL', 'the stored text changed while the offline copy was made', (await L.raw(page)).slice(0, 200));
    /* offline */
    const pBefore = problems.length;
    await server.close();
    await page.goto(L.ADDRESS).catch((e) => { res.offlineGoto = String(e.message).slice(0, 120); });
    await L.ready(page).catch(() => {});
    if ((await L.screenOf(page).catch(() => null)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    const ho = await L.health(page).catch((e) => ({ failed: String(e.message).slice(0, 200) }));
    res.offline = { build: ho.build, screen: ho.name, errors: ho.errors, failed: ho.failed, problems: problems.slice(pBefore) };
    note(`offline (the server closed): ${J(res.offline)}`);
    if (ho.build !== NEWBUILD || ho.name !== 'Main' || (ho.errors || []).length) finding('BARE-OFFLINE', 'after its own install the new build does not open offline', res.offline);
    res.problems = problems.slice(0, pBefore);
    if (res.problems.length) finding('BARE-CONSOLE', 'console or page errors', res.problems.slice(0, 6));
  } catch (e) {
    note('STOPPED: ' + (e.stack || e));
    findings.push({ id: 'STOPPED', what: String(e.message) });
  } finally {
    await ctx.close().catch(() => {});
    await server.close().catch(() => {});
    fs.rmSync(work, { recursive: true, force: true });
  }
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(tag + '.json', res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
