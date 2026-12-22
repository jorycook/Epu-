// Head 4: an old tab and a new tab on the same phone.
// The phone is the tapped learner's (phones/<commit>/profile); its service worker and stores are removed first and the
// pages are opened without «?sw», so each tab runs exactly the build the folder held when it was opened (the server
// says no-cache here: this test is about the save, not about the hand-over).
// usage: node tabs.js <commit> old-first|new-first [inlesson] [sw]
//   sw: (old-first only) as on the site: the worker and its store STAY, the pages are opened with «?sw», max-age=600.
//       The old tab opens from its offline copy and is left for 6 s (so that it is past the 5 s in which an old page
//       restarts itself when a newer worker takes charge); the folder is switched; the second tab opens the old build
//       from the store, the worker changes hands, that tab restarts itself into the new build; then as above.
//       (Playwright's browser: its debugger is on the workers. The hand-over itself is timed elsewhere, update-raw.js.)
//   old-first: the OLD build open in tab 1 (on the week path; inlesson: on the rule of day 2); the folder is switched;
//              the NEW build is opened in tab 2 and used (the voice turned off, a «lo usé» mark, the rule of day 2 read
//              to its practice); then tab 1 is used again (a «lo usé» mark: a tap that saves); then tab 2 again.
//   new-first: the NEW build opened and used the same way; then a page of the OLD build is opened anew and used.
// Writes out/<commit>-tabs-<order>.json. Exit 1 when the learner loses something that was saved, or is told something
// that is not so; 0 otherwise.
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
const order = process.argv[3] || 'old-first';
const INLESSON = process.argv.includes('inlesson');
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const SW = process.argv.includes('sw');
const tag = commit + '-tabs-' + order + (INLESSON ? '-inlesson' : '') + (SW ? '-sw' : '');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const work = path.join(L.PHONES, commit, 'work-' + tag);
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 900) : '')); };
const J = (x) => JSON.stringify(x);
const short = (t) => (t == null ? 'nothing' : t.slice(0, 70) + '… (' + t.length + ' characters)');
const P = (t) => { try { return JSON.parse(t); } catch (e) { return {}; } };
const diff = (a, b) => { const out = {}; Object.keys(Object.assign({}, a, b)).forEach((k) => { if (J(a[k]) !== J(b[k])) out[k] = { was: a[k], now: b[k] }; }); return out; };
/* what a tab shows: its build, its screen, everything a learner can read on the page (the shell's notice included) */
const shows = async (page) => ({ build: await page.evaluate(() => window.__gnBuild).catch(() => null), screen: await L.screenOf(page).catch(() => null), all: await L.allText(page).catch(() => ''), flags: await page.evaluate(() => { const a = window.gnApp || {}; const f = {}; ['later', 'stuck', 'pasted', 'erased', 'took', 'saving', 'refused'].forEach((k) => { try { if (typeof a[k] === 'function') f[k] = a[k](); } catch (e) {} }); return f; }).catch(() => ({})) });
const open = async (ctx, label, problems, want) => {
  const page = await L.newPage(ctx, label, problems, {});
  await page.goto(SW ? L.ADDRESS : L.BASE);
  await L.ready(page);
  /* with the worker, a person reads the install page for a few seconds before tapping: the worker changes hands
     meanwhile (an old page that was tapped before that does not restart itself: it stays old until it next arrives on
     the week path) */
  if (want) await page.waitForTimeout(4000);
  page.__first = await L.screenOf(page).catch(() => null);
  page.__firstBuild = await page.evaluate(() => window.__gnBuild).catch(() => null);
  if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
  if (want) {
    /* with the worker: this tab first runs the old build from the store, then restarts itself into the new one */
    const t = Date.now();
    const seen = [];
    while (Date.now() - t < 30000) {
      const b = await page.evaluate(() => window.__gnBuild).catch(() => null);
      if (b && seen[seen.length - 1] !== b) seen.push(b);
      if (b === want && (await L.screenOf(page).catch(() => null))) break;
      await page.waitForTimeout(150);
    }
    await L.ready(page).catch(() => {});
    if ((await L.screenOf(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    page.__builds = seen;
    page.__ms = Date.now() - t;
  }
  return page;
};
const firstFreeChip = (page) => page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });

/* the new build, used: the voice off, a «lo usé» mark, the rule of day 2 read to its practice (the tab stays in the practice) */
async function useNew(page, res) {
  const steps = [];
  const mark = async (what) => { const t = await L.raw(page); steps.push({ what, save: t }); note('  new tab, ' + what + ': stored ' + short(t)); };
  await L.tab(page, 'Progreso');
  try {
    await L.tap(page, { sel: '#gn-stage [aria-label^="Voz sintética"]' }, 700);
    /* the switch is tapped; what is stored is read at once, and again a second later (an old tab that hears of this
       save may write its own form over it without any tap) */
    await L.tap(page, { sel: '#gn-stage [role="switch"]' }, 60);
    const atOnce = await L.raw(page);
    await page.waitForTimeout(1000);
    const later = await L.raw(page);
    const sw = await page.evaluate(() => { const e = document.querySelector('#gn-stage [role="switch"]'); return e ? e.getAttribute('aria-checked') : null; });
    res.voice = { atOnce: { form: P(atOnce).v, voice: P(atOnce).voice }, aSecondLater: { form: P(later).v, voice: P(later).voice }, screen: await L.screenOf(page), switchShown: sw, text: (await L.allText(page)).slice(0, 300) };
    note('  new tab, the synthetic voice turned off: stored at once form ' + res.voice.atOnce.form + ' voice ' + res.voice.atOnce.voice + '; a second later form ' + res.voice.aSecondLater.form + ' voice ' + res.voice.aSecondLater.voice + '; the tab is on ' + res.voice.screen + ', its switch ' + (sw == null ? 'not on the screen' : 'aria-checked=' + sw) + '; it reads: ' + res.voice.text.slice(0, 200));
    steps.push({ what: 'the synthetic voice turned off', save: later });
    /* the sheet is closed by its own scrim (when the tab was not thrown off the screen meanwhile) */
    if (await L.canTap(page, { sel: '#gn-stage button[aria-label="Cerrar"]' })) await L.tap(page, { sel: '#gn-stage button[aria-label="Cerrar"]' }, 600, true);
  } catch (e) { note('  the voice switch was not found: ' + e.message + ' ' + J(e.controls || []).slice(0, 300)); }
  await L.tab(page, 'Progreso');
  const chip = await firstFreeChip(page);
  if (chip) { await L.tap(page, L.exact(chip), 500); await mark('«lo usé» ' + chip); }
  await L.tab(page, 'Camino');
  await L.tap(page, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
  await L.tap(page, 'Empezar con la regla', 700);
  for (let i = 0; i < 8 && (await L.screenOf(page)) === 'Teach'; i++) {
    if (await L.canTap(page, L.exact('Comparar'))) await L.tap(page, L.exact('Comparar'), 700); else await L.tap(page, 'Siguiente:', 600);
  }
  const sid = (await L.saved(page)).cur;
  const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
  await L.tap(page, L.exact(cmp.options[cmp.answer - 1]), 400);
  await L.tap(page, 'A la práctica', 700);
  await mark('the rule of ' + sid + ' read to its practice (the tab stays in the practice)');
  res.newUse = steps;
  return steps[steps.length - 1].save;
}
/* the old build, used: a «lo usé» mark on Progreso (a tap that saves) */
async function useOld(page) {
  if ((await L.screenOf(page)) !== 'Progress') await L.tab(page, 'Progreso');
  const chip = await firstFreeChip(page);
  await L.tap(page, L.exact(chip), 600);
  return chip;
}

(async () => {
  L.copyDir(path.join(L.PHONES, commit, 'profile'), work);
  const server = await L.startServer({ cache: SW ? 'max-age=600' : 'no-cache' });
  server.setDir(commit);
  const res = { commit, order, inLesson: INLESSON, newBuild: NEWBUILD };
  const problems = [];
  const ctx = await L.openPhone(work);
  try {
    /* no worker, no store, no HTTP cache: only what is saved stays on the phone */
    if (!SW) {
      const blank = await ctx.newPage();
      await blank.goto(L.BASE + 'licenses.txt');
      const cdp = await ctx.newCDPSession(blank);
      await cdp.send('Storage.clearDataForOrigin', { origin: new URL(L.BASE).origin, storageTypes: 'service_workers,cache_storage' });
      await cdp.send('Network.clearBrowserCache');
      await blank.close();
    }

    /* every write of the save, as the OTHER tab hears it (a storage event), with its time: who wrote what, in which order */
    await ctx.addInitScript(() => { window.__heard = []; window.addEventListener('storage', (e) => { if (!/^epua\.v1:\/$/.test(e.key || '')) return; let f = null; try { f = JSON.parse(e.newValue); } catch (x) {} window.__heard.push({ t: Date.now(), form: f && f.v, voice: f && f.voice, seen: f && f.seen, length: e.newValue == null ? null : e.newValue.length }); }, true); });
    const writes = async () => { const o = oldTab ? await oldTab.evaluate(() => window.__heard || []).catch(() => []) : []; const n = newTab ? await newTab.evaluate(() => window.__heard || []).catch(() => []) : []; return o.map((w) => Object.assign({ by: 'the NEW tab' }, w)).concat(n.map((w) => Object.assign({ by: 'the OLD tab' }, w))).sort((x, y) => x.t - y.t); };
    let oldTab = null;
    let newTab = null;
    if (order === 'old-first') {
      oldTab = await open(ctx, 'old tab', problems);
      res.oldTabOpened = await shows(oldTab);
      note(`tab 1: ${res.oldTabOpened.build} on ${res.oldTabOpened.screen}; the save as the old build left it: ${(await L.raw(oldTab)) === old.save}`);
      if (INLESSON) {
        await L.tap(oldTab, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
        await L.tap(oldTab, 'Empezar con la regla', 700);
        note('tab 1 is left on ' + (await L.screenOf(oldTab)) + ' (the rule of day 2); stored ' + short(await L.raw(oldTab)));
      }
      res.saveBeforeNew = await L.raw(oldTab);
      if (SW) {
        const m = server.mark();
        await server.swChecked(m, 8000).catch(() => {});
        await oldTab.waitForTimeout(6500);
        res.oldTabWorker = await L.swState(oldTab);
        note('  (with the worker) the old tab has been open 6.5 s; its worker ' + J(res.oldTabWorker.reg) + ', store ' + J(res.oldTabWorker.caches));
      }
      server.setDir('new');
      newTab = await open(ctx, 'new tab', problems, SW ? NEWBUILD : null);
      if (SW) {
        res.handOver = { secondTabRan: newTab.__builds, ms: newTab.__ms, oldTabBuild: await oldTab.evaluate(() => window.__gnBuild), oldTabScreen: await L.screenOf(oldTab), worker: await L.swState(newTab) };
        note('  (with the worker) the second tab: first screen ' + newTab.__first + ' of ' + newTab.__firstBuild + ' (from the store); after «Seguir en el navegador» it ran ' + J(newTab.__builds) + ', ' + newTab.__ms + ' ms; the OLD tab still runs ' + res.handOver.oldTabBuild + ' on ' + res.handOver.oldTabScreen + '; worker ' + J(res.handOver.worker.reg) + ', stores ' + J(res.handOver.worker.caches));
      }
    } else {
      server.setDir('new');
      newTab = await open(ctx, 'new tab', problems);
      res.saveBeforeNew = await L.raw(newTab);
    }
    res.newTabOpened = await shows(newTab);
    note(`the new build's tab: ${res.newTabOpened.build} on ${res.newTabOpened.screen}; stored text untouched by its opening: ${(await L.raw(newTab)) === res.saveBeforeNew}`);
    if (res.newTabOpened.build !== NEWBUILD) throw new Error('the second tab does not run the new build: ' + res.newTabOpened.build);
    const newSave = await useNew(newTab, res);
    const N = P(newSave);
    res.newSave = newSave;
    res.writesWhileNewUsed = await writes();
    if (res.writesWhileNewUsed.length) { const t0 = res.writesWhileNewUsed[0].t; note('every write of the save while the new tab was used (as the other tab heard it; ms from the first): ' + res.writesWhileNewUsed.map((w) => `+${w.t - t0} ${w.by} wrote form ${w.form}${w.voice === undefined ? '' : ' voice ' + w.voice} (${w.length})`).join(' | ')); }
    note('the new tab saved form ' + N.v + ': voice ' + N.voice + ', seen ' + J(N.seen) + ', seenLate ' + N.seenLate + ', used ' + J(N.used) + ', sealed ' + J(N.sealed) + ', exposure ' + J(N.exposure) + ', done ' + J(N.done));

    if (order === 'new-first') {
      server.setDir(commit);
      oldTab = await open(ctx, 'old tab', problems);
      res.oldTabOpened = await shows(oldTab);
      note(`a page of the old build opened anew: ${res.oldTabOpened.build} on ${res.oldTabOpened.screen}; stored text untouched by its opening: ${(await L.raw(oldTab)) === newSave}`);
      note('  it reads: ' + res.oldTabOpened.all.slice(0, 330));
      if ((await L.raw(oldTab)) !== newSave) finding('OLD-WRITES-ON-OPENING', 'the old build changed the new build\'s save by being opened', short(await L.raw(oldTab)));
    } else {
      await oldTab.waitForTimeout(800);
      res.oldTabHeard = await shows(oldTab);
      note(`tab 1 (old) after the new tab saved: on ${res.oldTabHeard.screen}; it reads: ${res.oldTabHeard.all.slice(0, 260)}`);
    }

    // ---- the old tab is used: a tap that saves ----
    await oldTab.bringToFront();
    const before = await L.raw(oldTab);
    let chip = null;
    let oldFail = null;
    if (INLESSON) {
      /* the learner leaves the lesson in the old tab and goes back to the week path: no tap that saves */
      const b0 = await L.raw(oldTab);
      const way = [];
      for (const sel of ['#gn-stage [aria-label="Cerrar la lección"]', '#gn-stage [aria-label^="Volver al camino"]']) {
        const ok = await oldTab.locator(sel).first().tap({ timeout: 4000 }).then(() => true).catch(() => false);
        await oldTab.waitForTimeout(800);
        way.push(sel.replace('#gn-stage ', '') + (ok ? '' : ' (not there)') + ' -> ' + (await shows(oldTab)).screen);
      }
      const b1 = await L.raw(oldTab);
      const back = await shows(oldTab);
      res.oldLeftLesson = { way, wrote: b1 !== b0, form: P(b1).v, changed: b1 !== b0 ? diff(P(b0), P(b1)) : {}, screen: back.screen, all: back.all };
      note('  back on ' + back.screen + ' the old tab reads: ' + back.all.slice(0, 330));
      note(`the old tab leaves its lesson for the week path (${way.join('; ')}), no tap that saves: it ${b1 !== b0 ? 'WROTE' : 'wrote nothing'}; stored now form ${P(b1).v}${b1 !== b0 ? '; changed: ' + J(res.oldLeftLesson.changed).slice(0, 700) : ''}`);
    }
    try { chip = await useOld(oldTab); } catch (e) { oldFail = e.message + ' ' + J(e.controls || []).slice(0, 300); }
    await oldTab.waitForTimeout(700);
    const afterOld = await L.raw(oldTab);
    res.oldUse = { chip, failed: oldFail, wrote: afterOld !== before, save: afterOld, shows: await shows(oldTab) };
    const O = P(afterOld);
    note(`the old tab used («lo usé» ${chip}${oldFail ? ', FAILED: ' + oldFail : ''}): it ${afterOld !== before ? 'WROTE' : 'wrote nothing'}; stored now ${short(afterOld)}; form ${O.v}`);
    note('  the old tab then shows (' + res.oldUse.shows.screen + '): ' + res.oldUse.shows.all.slice(0, 300));
    note('  the chip it marked is ' + (((O.exposure || {}).with || []).includes(String(chip).toLowerCase()) || J(O.exposure).includes(String(chip).toLowerCase()) ? 'in' : 'NOT in') + ' what is stored: exposure ' + J(O.exposure) + (O.used ? ', used ' + J(O.used) : ''));
    res.lostByOldWrite = afterOld !== before ? diff(N, O) : {};
    if (afterOld !== before) note('  what the old tab\'s save changed in the new build\'s save: ' + J(res.lostByOldWrite).slice(0, 1500));

    // ---- the new tab: what it does and says ----
    await newTab.bringToFront();
    await newTab.waitForTimeout(1200);
    res.newTabAfter = await shows(newTab);
    note(`the new tab after that: on ${res.newTabAfter.screen} (it stood in the practice); flags ${J(res.newTabAfter.flags)}; it reads: ${res.newTabAfter.all.slice(0, 420)}`);
    await newTab.screenshot({ path: path.join(L.OUT, tag + '-new-tab-after.png') });
    await oldTab.screenshot({ path: path.join(L.OUT, tag + '-old-tab-after.png') }).catch(() => {});
    /* (the repaired build: the new tab stays where it stood) it leaves its lesson for the week path, where the shell's notice is */
    res.stayed = res.newTabAfter.screen;
    try {
      if (await L.canTap(newTab, { sel: '#gn-stage [aria-label="Cerrar la lección"]' })) await L.tap(newTab, { sel: '#gn-stage [aria-label="Cerrar la lección"]' }, 800);
      if (await L.canTap(newTab, { sel: '#gn-stage [aria-label^="Volver al camino"]' })) await L.tap(newTab, { sel: '#gn-stage [aria-label^="Volver al camino"]' }, 800);
      const onPath = await shows(newTab);
      res.newTabOnPath = onPath;
      res.noticeSaid = /Una versión vieja guardó tu progreso/.test(onPath.all);
      note('  the new tab back on ' + onPath.screen + ': notice «Una versión vieja guardó tu progreso» ' + (res.noticeSaid ? 'SHOWN' : 'not shown') + '; stored now form ' + P(await L.raw(newTab)).v + '; it reads: ' + onPath.all.slice(0, 260));
    } catch (e) { note('  the new tab could not leave its lesson: ' + e.message); }
    /* the new tab used again: the first free «lo usé» chip */
    let chip2 = null;
    try {
      if ((await L.screenOf(newTab)) !== 'Progress') await L.tab(newTab, 'Progreso');
      chip2 = await firstFreeChip(newTab);
      if (chip2) await L.tap(newTab, L.exact(chip2), 700);
    } catch (e) { note('  the new tab could not be used again: ' + e.message + ' ' + J(e.controls || []).slice(0, 300)); }
    const fin = await L.raw(newTab);
    const F = P(fin);
    res.final = { chip: chip2, save: fin, newTab: await shows(newTab) };
    note(`the new tab used again («lo usé» ${chip2}): stored at the end ${short(fin)}; form ${F.v}; voice ${F.voice}, seen ${J(F.seen)}, seenLate ${F.seenLate}, used ${J(F.used)}, sealed ${J(F.sealed)}, exposure ${J(F.exposure)}, done ${J(F.done)}`);
    note('  the new tab then reads (' + res.final.newTab.screen + '): ' + res.final.newTab.all.slice(0, 300));
    /* what the learner lost: what the new tab had saved, against the end */
    const lost = [];
    if (res.voice && res.voice.atOnce.voice === false && F.voice !== false) lost.push('the synthetic voice, turned off in the new tab (stored: voice false), is on again at the end' + (res.voice.aSecondLater.voice !== false ? '; it was on again one second after the tap, when the stored save was form ' + res.voice.aSecondLater.form + ' (no tap in the old tab)' : ''));
    (N.seen || []).forEach((d) => { if (!(F.seen || []).includes(d)) lost.push('the day with study ' + d + ' is no longer counted'); });
    if (N.seenLate !== F.seenLate) lost.push('seenLate went from ' + N.seenLate + ' to ' + F.seenLate);
    const logOf = (u) => ((u && u.log) || []).map((e) => e.w + '@' + (e.d || e.week));
    logOf(N.used).forEach((e) => { if (!logOf(F.used).includes(e)) lost.push('the «lo usé» entry ' + e + ' is not in the log any more (now ' + J(logOf(F.used)) + ')'); });
    Object.keys(N.done || {}).forEach((id) => Object.keys(N.done[id]).forEach((k) => { if (((F.done || {})[id] || {})[k] !== N.done[id][k]) lost.push('done.' + id + '.' + k + ' was ' + N.done[id][k] + ', is ' + J(((F.done || {})[id] || {})[k])); }));
    if (J(N.sealed) !== J(F.sealed)) lost.push('sealed went from ' + J(N.sealed) + ' to ' + J(F.sealed));
    if (chip && !J(F.exposure).toLowerCase().includes(String(chip).toLowerCase()) && !J(F.used).toLowerCase().includes(String(chip).toLowerCase())) lost.push('the «lo usé» mark made in the OLD tab (' + chip + ') is not stored');
    res.writesAll = await writes();
    { const t0 = (res.writesAll[0] || {}).t; note('every write of the save in the whole run: ' + res.writesAll.map((w) => `+${w.t - t0} ${w.by} form ${w.form}${w.voice === undefined ? '' : ' voice ' + w.voice} (${w.length})`).join(' | ')); }
    /* the voice: the new tab stored «voice false», and the old tab wrote its own form over it with no tap */
    const firstNew = (res.writesWhileNewUsed || []).filter((w) => w.by === 'the NEW tab')[0];
    const overNoTap = (res.writesWhileNewUsed || []).filter((w) => w.by === 'the OLD tab');
    if (firstNew && firstNew.voice === false && F.voice !== false) lost.push('the synthetic voice, turned off in the new tab (it stored form ' + firstNew.form + ' with voice false), is on again at the end');
    if (overNoTap.length && process.env.STRICT_WRITES) lost.push('the old tab wrote form ' + overNoTap.map((w) => w.form).join(', ') + ' over the new tab\'s save ' + overNoTap.length + ' time(s) with no tap in the old tab (the first ' + (overNoTap[0].t - (firstNew || overNoTap[0]).t) + ' ms after the new tab\'s first save)');
    if (F.v !== 2) lost.push('what is stored after the new tab saved again is form ' + F.v);
    /* ---- and with no tab of the new build alive: the old tab saves once more, every tab of the new build is closed, the new build is opened again ---- */
    try {
      await oldTab.bringToFront();
      const chip3 = await useOld(oldTab);
      await oldTab.waitForTimeout(700);
      const lowered = await L.raw(oldTab);
      await newTab.close();
      /* (the address holds the new build: in the new-first order it was switched to the old one for the old page) */
      server.setDir('new');
      const again = await open(ctx, 'new tab, opened again', problems);
      if ((await again.evaluate(() => window.__gnBuild)) !== NEWBUILD) throw new Error('the tab opened again does not run the new build');
      const openedOn = await L.raw(again);
      const code = await again.evaluate(() => window.gnApp.exportProgress());
      const held = await again.evaluate((c) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/^EPUA1:/, '')), (ch) => ch.charCodeAt(0)))), code);
      const againShows = await shows(again);
      res.again = { chip3, loweredForm: P(lowered).v, openedOnSame: openedOn === lowered, held, notice: /Una versión vieja guardó tu progreso/.test(againShows.all), screen: againShows.screen };
      note(`the old tab saved once more («lo usé» ${chip3}): stored form ${P(lowered).v}; every tab of the new build closed; the new build opened again on ${againShows.screen}: it wrote nothing (${openedOn === lowered}); notice ${res.again.notice ? 'SHOWN' : 'not shown'}; what it holds (its progress code): form ${held.v}, voice ${held.voice}, seen ${J(held.seen)}, used ${J(held.used)}, exposure ${J(held.exposure)}`);
      if (held.voice !== false) lost.push('opened again with no new tab alive: the voice is on again');
      (N.seen || []).forEach((d) => { if (!(held.seen || []).includes(d)) lost.push('opened again: the day with study ' + d + ' is not held'); });
      logOf(F.used).forEach((e) => { if (!logOf(held.used).includes(e)) lost.push('opened again: the «lo usé» entry ' + e + ' is not held (held ' + J(logOf(held.used)) + ')'); });
      if (chip3 && !J(held.used).toLowerCase().includes(String(chip3).toLowerCase())) lost.push('opened again: the mark made in the OLD tab (' + chip3 + ') is not in the log held');
      Object.keys(F.done || {}).forEach((id) => Object.keys(F.done[id]).forEach((k) => { if (((held.done || {})[id] || {})[k] !== F.done[id][k]) lost.push('opened again: done.' + id + '.' + k + ' was ' + F.done[id][k] + ', is ' + J(((held.done || {})[id] || {})[k])); }));
      /* its first change: the whole is stored again in form 2 */
      await L.tab(again, 'Progreso');
      const chip4 = await firstFreeChip(again);
      if (chip4) await L.tap(again, L.exact(chip4), 700);
      const G = P(await L.raw(again));
      res.again.after = { chip4, form: G.v, voice: G.voice, seen: G.seen, used: G.used };
      note(`  its first change («lo usé» ${chip4}): stored form ${G.v}, voice ${G.voice}, seen ${J(G.seen)}, used ${J(G.used)}`);
      if (G.v !== 2 || G.voice !== false) lost.push('opened again and changed: stored form ' + G.v + ', voice ' + G.voice);
      logOf(F.used).forEach((e) => { if (!logOf(G.used).includes(e)) lost.push('opened again and changed: the «lo usé» entry ' + e + ' is not stored'); });
    } catch (e) { note('  the part with no new tab alive STOPPED: ' + (e.stack || e).slice(0, 500)); lost.push('the part with no new tab alive could not be run: ' + e.message); }
    res.lost = lost;
    note('LOST at the end: ' + (lost.length ? J(lost) : 'nothing'));
    if (lost.length) finding('TABS-LOST', 'with an old tab and a new tab used in turn (' + order + '), something that was saved is gone', lost);
    /* told the truth? a tab that says a mark is made, or a day sealed, of which nothing is stored */
    if (afterOld === before && chip && !oldFail) {
      const pressed = await oldTab.evaluate((c) => [...document.querySelectorAll('#gn-stage button[aria-pressed="true"]')].some((b) => b.textContent.trim() === c), chip).catch(() => null);
      res.oldUse.chipShownPressed = pressed;
      note('  the old tab stored nothing of its tap; its chip is shown ' + (pressed ? 'PRESSED' : 'not pressed') + '; the tab reads: ' + res.oldUse.shows.all.slice(0, 200));
      /* told the truth: the old tab had said, on the week path, that what is done now is not saved */
      const warned = /lo que hagas ahora no se guarda/.test((((res.oldTabHeard || res.oldTabOpened || {}).all) || '') + ' ' + ((res.oldLeftLesson || {}).all || ''));
      res.oldUse.warnedBefore = warned;
      note('  before that tap the old tab ' + (warned ? 'HAD SAID «Hay una versión más nueva de la app … lo que hagas ahora no se guarda» on the week path' : 'had said nothing of it'));
      if (pressed && !warned) finding('OLD-TAB-SAYS-SAVED', 'the old tab shows its «lo usé» mark as made although nothing of it is stored, and never said so', { chip, shows: res.oldUse.shows.all.slice(0, 200) });
    }
    res.problems = problems;
    if (problems.length) note('console/page problems: ' + J(problems.slice(0, 8)));
  } catch (e) {
    note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400));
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
