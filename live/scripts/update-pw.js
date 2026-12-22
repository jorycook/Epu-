// Heads 1, 2 and a first pass of 3, under Playwright: the phone of a learner made by taps in an old build
// (phones/<commit>/profile, see make-phone.js) meets the new build at the same address.
// usage: node update-pw.js <commit> [home] [nocache] [bare]
//   home: the pages are opened with navigator.standalone true (the Home Screen app)
//   nocache: the server says Cache-Control: no-cache instead of max-age=600
// Writes out/<commit>[-home][-nocache]-update-pw.json and prints a summary. Exit 1 when a learner would lose something,
// be told something wrong or be stopped (see FINDINGS at the end); 0 otherwise.
// The service worker's hand-over seen here is Playwright's (a debugger on every worker): update-raw.js gives the timing.
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
const HOME = process.argv.includes('home');
const NOCACHE = process.argv.includes('nocache');
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const tag = commit + (HOME ? '-home' : '') + (NOCACHE ? '-nocache' : '');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const pristine = path.join(L.PHONES, commit, 'profile');
const work = path.join(L.PHONES, commit, 'work-pw-' + tag);
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 600) : '')); };
const J = (x) => JSON.stringify(x);

/* old save against a later reading or save: every key, and inside done, tests, exams, mistakes, plan, profile */
function compare(a, b) {
  const out = { same: [], changed: [], dropped: [], added: [] };
  Object.keys(a).forEach((k) => {
    if (!(k in b)) { out.dropped.push({ key: k, was: a[k] }); return; }
    if (J(a[k]) === J(b[k])) { out.same.push(k); return; }
    const d = { key: k, was: a[k], now: b[k] };
    if (a[k] && b[k] && typeof a[k] === 'object' && typeof b[k] === 'object') {
      d.inside = [];
      const ka = Array.isArray(a[k]) ? a[k].map((x, i) => (x && x.src) || i) : Object.keys(a[k]);
      const get = (o, id) => (Array.isArray(o) ? o.filter((x, i) => ((x && x.src) || i) === id)[0] : o[id]);
      ka.forEach((id) => { const x = get(a[k], id); const y = get(b[k], id); if (y === undefined) d.inside.push({ id, dropped: x }); else if (J(x) !== J(y)) d.inside.push({ id, was: x, now: y }); });
      const kb = Array.isArray(b[k]) ? b[k].map((x, i) => (x && x.src) || i) : Object.keys(b[k]);
      kb.forEach((id) => { if (get(a[k], id) === undefined) d.inside.push({ id, added: get(b[k], id) }); });
    }
    out.changed.push(d);
  });
  Object.keys(b).forEach((k) => { if (!(k in a)) out.added.push({ key: k, now: b[k] }); });
  return out;
}
const facts = (v) => {
  const t = (n) => ((v[n] || {}).text || '');
  const lab = (n) => ((v[n] || {}).labels || []);
  return {
    main: { week: (t('Main').match(/Semana \d+ de \d+/) || [''])[0], left: (t('Main').match(/faltan \d+ días/) || [''])[0], day1Sealed: lab('Main').some((x) => /^Día 1, sellado/.test(x)), testDone: lab('Main').some((x) => /^Día 7, prueba de la semana, hecha/.test(x)), days: lab('Main').filter((x) => /^Día \d/.test(x)) },
    notebook: { inIt: (t('Notebook').match(/En el cuaderno · \d+/) || [''])[0], due: (t('Notebook').match(/Para repasar hoy \d+ preguntas?|Para repasar hoy[^.]{0,40}/) || [''])[0] },
    examTab: { sitting: /parte 2/i.test(t('ExamTab')), text: t('ExamTab').slice(0, 220) },
    weekTest: { score: (t('WeekTest').match(/Respuestas correctas (?:Prueba de la semana: )?(\d+)/) || ['', ''])[1], areas: (t('WeekTest').match(/Por área.*?Escucha \d+ \/ \d+/) || [''])[0] },
    levels: (t('Levels').match(/Tu nivel[^.]{0,60}/) || [''])[0],
    day1: t('Day1').slice(0, 140),
    day2: t('Day2').slice(0, 140),
    progress: t('Progress').slice(0, 400),
  };
};

(async () => {
  L.copyDir(pristine, work);
  const server = await L.startServer({ cache: NOCACHE ? 'no-cache' : 'max-age=600' });
  server.setDir(commit);
  const oldH = L.hashesOf(commit);
  const newH = L.hashesOf('new');
  const res = { commit, tag, home: HOME, cacheControl: server.st.cache, newBuild: NEWBUILD, oldSaveLength: old.save.length, openings: [] };
  const problems = [];
  const ctx = await L.openPhone(work);
  let page;
  try {
    page = await L.newPage(ctx, 'phone', problems, { standalone: HOME });
    /* every file a page loads: through the worker or not, and which build's file it is (by its content) */
    const loads = [];
    let doc = 0;
    page.on('request', (r) => { try { if (r.isNavigationRequest() && r.frame() === page.mainFrame()) doc += 1; } catch (e) {} });
    page.on('response', async (r) => {
      let u;
      try { u = new URL(r.url()); } catch (e) { return; }
      if (u.origin !== new URL(L.BASE).origin) return;
      const d = doc;
      const viaSw = r.fromServiceWorker();
      let h = null;
      try { h = L.sha(await r.body()); } catch (e) { h = null; }
      const p = u.pathname;
      loads.push({ doc: d, path: p + u.search, sw: viaSw, status: r.status(), is: h == null ? 'no body' : newH[p] === h && oldH[p] === h ? 'both' : newH[p] === h ? 'new' : oldH[p] === h ? 'old' : 'unknown' });
    });
    const docSummary = () => { const by = {}; loads.forEach((l) => { const b = by[l.doc] || (by[l.doc] = { old: 0, new: 0, both: 0, unknown: 0, 'no body': 0, viaWorker: 0, n: 0, oldFiles: [], newFiles: [] }); b[l.is] += 1; b.n += 1; if (l.sw) b.viaWorker += 1; if (l.is === 'old') b.oldFiles.push(l.path); if (l.is === 'new') b.newFiles.push(l.path); }); return by; };

    // ---- the old build opens on the phone today, from its offline copy ----
    let mark = server.mark();
    await page.goto(L.ADDRESS);
    await L.ready(page);
    const first = await L.screenOf(page);
    if (first === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    res.old = { build: await page.evaluate(() => window.__gnBuild), firstScreen: first, screen: await L.screenOf(page), sw: await L.swState(page), saveSame: (await L.raw(page)) === old.save, requests: server.since(mark) };
    note(`the old build today: ${res.old.build}, first screen ${first}, then ${res.old.screen}; worker ${J(res.old.sw.reg)} store ${J(res.old.sw.caches)}; the save as it was left: ${res.old.saveSame}`);
    const look = await server.swChecked(mark, 20000);
    res.old.look = look ? look.status + ' ' + look.url : 'NO request for sw.js seen in 20 s';
    note('the old page looked for a newer worker: ' + res.old.look + '; all requests of this opening: ' + J(server.since(mark)));
    if (res.old.build === NEWBUILD || !res.old.saveSame) throw new Error('the phone is not as the old build left it');

    // ---- the folder is switched to the new build; the app is opened again (a reload in the same tab) ----
    server.setDir('new');
    const tSwitch = Date.now();
    const sec = () => Math.round((Date.now() - tSwitch) / 100) / 10;
    let onNew = false;
    for (let opening = 1; opening <= 4 && !onNew; opening++) {
      const o = { opening, how: 'reload', at: sec(), states: [] };
      mark = server.mark();
      const docBefore = doc;
      let hung = false;
      await page.reload({ waitUntil: 'commit', timeout: 45000 }).catch((e) => { hung = true; o.reload = 'DID NOT END: ' + String(e.message).split('\n')[0]; });
      let last = '';
      const t1 = Date.now();
      while (Date.now() - t1 < 25000) {
        const s = await page.evaluate(() => ({ b: window.__gnBuild || null, r: document.documentElement.classList.contains('gn-ready'), s: (() => { const h = document.querySelector('#gn-stage > .sc-host'); const i = h && h.querySelector('.sc-host'); return i ? i.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null; })(), t: document.body ? document.body.innerText.replace(/\s+/g, ' ').slice(0, 90) : '' })).catch(() => null);
        const k = s ? J([s.b, s.r, s.s]) : 'between pages';
        if (k !== last) { last = k; o.states.push({ at: sec(), doc, state: s || 'between pages' }); }
        if (s && s.b === NEWBUILD && s.r && s.s) { onNew = true; o.newAt = sec(); break; }
        await L.sleep(60);
      }
      o.hung = hung;
      o.docs = doc - docBefore;
      o.requests = server.since(mark);
      o.sw = await L.swState(page).catch((e) => ({ failed: String(e) }));
      res.openings.push(o);
      note(`opening ${opening} (reload at ${o.at} s): ${o.docs} page load(s); ${onNew ? 'the new build runs at ' + o.newAt + ' s after the switch' : 'still the old build after 25 s'}; states ${J(o.states.map((x) => [x.at, x.state.b ? x.state.b.slice(-6) : x.state, x.state.s]))}; worker ${J(o.sw.reg)} store ${J(o.sw.caches)}; ${o.requests.length} requests`);
      if (!onNew) await server.swChecked(mark, 6000);
    }
    res.onNewAfterOpenings = onNew ? res.openings.length : null;
    res.secondsToNew = onNew ? res.openings[res.openings.length - 1].newAt : null;
    if (!onNew) { finding('PW-NOT-UPDATED', 'under Playwright the page still runs the old build after 4 openings (to be seen in a hand-started Chromium before it counts)', res.openings.map((o) => o.sw)); throw new Error('no new build'); }
    await L.ready(page);
    await page.screenshot({ path: path.join(L.OUT, tag + '-new-first.png') });

    // ---- head 1: how it opens ----
    const h = await L.health(page);
    res.head1 = { screen: h.name, health: h, problems: problems.slice(), all: (await L.allText(page)).slice(0, 400) };
    note(`HEAD 1: the new build opens on ${h.name}; logic errors ${J(h.errors)}; shown ${h.shown}; ${h.chars} characters; console/page/request problems so far: ${J(problems)}`);
    if (h.name !== 'Main' || h.errors.length || !h.shown || h.chars < 40) finding('OPENS-WRONG', 'the new build does not open on a sound week path', h);
    if (problems.length) finding('CONSOLE', 'console errors, page errors or failed requests during the update', problems.slice(0, 8));

    // ---- head 2: nothing written by opening; what the new build reads ----
    const afterOpen = await L.raw(page);
    res.head2 = { sameToTheLetterAfterOpening: afterOpen === old.save, keysAfterOpening: Object.keys(await L.storage(page)) };
    note(`HEAD 2: stored text after the new build opened is to the letter what the old build left: ${afterOpen === old.save}; keys of localStorage: ${res.head2.keysAfterOpening.join(', ')}`);
    if (afterOpen !== old.save) finding('WROTE-ON-OPENING', 'the new build changed the stored save by being opened', { was: old.save.slice(0, 200), now: String(afterOpen).slice(0, 200) });
    const readNew = await L.readState(page);
    res.head2.read = compare(JSON.parse(old.save), readNew);
    res.head2.readNew = readNew;
    note('the new build reads the old save: same ' + res.head2.read.same.join(',') + ' | changed ' + J(res.head2.read.changed.map((c) => ({ key: c.key, was: c.inside ? undefined : c.was, now: c.inside ? undefined : c.now, inside: c.inside }))).slice(0, 1500) + ' | dropped ' + J(res.head2.read.dropped) + ' | added ' + J(res.head2.read.added).slice(0, 700));
    for (const t of ['Cuaderno', 'Examen', 'Progreso', 'Camino']) await L.tab(page, t);
    res.head2.sameAfterTabs = (await L.raw(page)) === old.save;
    note('after looking at the four tabs the stored text is still the old build\'s: ' + res.head2.sameAfterTabs);
    if (!res.head2.sameAfterTabs) finding('WROTE-ON-LOOKING', 'the new build changed the stored save when its tabs were looked at', { now: String(await L.raw(page)).slice(0, 300) });
    const viewsNew = await L.views(page, note);
    res.head2.viewsNew = viewsNew;
    res.head2.factsOld = facts(old.todayViews);
    res.head2.factsNew = facts(viewsNew);
    res.head2.pressedNew = null;
    note('what the OLD build shows today: ' + J(res.head2.factsOld));
    note('what the NEW build shows today: ' + J(res.head2.factsNew));
    const afterViews = await L.raw(page);
    res.head2.sameAfterViews = afterViews === old.save;
    res.head2.afterViews = afterViews === old.save ? null : afterViews;
    note('after opening day 1, day 2 and the week test\'s page the stored text is still the old build\'s: ' + res.head2.sameAfterViews + (afterViews === old.save ? '' : ' | now: ' + String(afterViews).slice(0, 260)));
    await page.screenshot({ path: path.join(L.OUT, tag + '-new-main.png') });

    // ---- the learner's first change in the new build: the rule of day 2, to its practice (g 1); else a «lo usé» chip ----
    const before = await L.raw(page);
    let change = '';
    try {
      if ((await L.screenOf(page)) !== 'Main') await L.tab(page, 'Camino');
      await L.tap(page, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
      await L.tap(page, 'Empezar con la regla', 700);
      for (let i = 0; i < 8 && (await L.screenOf(page)) === 'Teach'; i++) {
        if (await L.canTap(page, L.exact('Comparar'))) await L.tap(page, L.exact('Comparar'), 700); else await L.tap(page, 'Siguiente:', 600);
      }
      const sid = (await L.saved(page)).cur;
      const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
      await L.tap(page, L.exact(cmp.options[cmp.answer - 1]), 400);
      await L.tap(page, 'A la práctica', 700);
      change = 'the rule of ' + sid + ' read to its practice';
    } catch (e) {
      note('the study step could not be tapped (' + e.message + ' ' + J(e.controls || []).slice(0, 400) + '): a «lo usé» chip instead');
      await page.goto(L.ADDRESS); await L.ready(page);
      await L.tab(page, 'Progreso');
      const chip = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
      await L.tap(page, L.exact(chip), 500);
      change = 'the «lo usé» chip ' + chip;
    }
    const after = await L.raw(page);
    res.head2.firstChange = { what: change, before: before === old.save ? 'the old build\'s save' : before, after };
    const A = JSON.parse(after);
    res.head2.written = compare(JSON.parse(old.save), A);
    note(`first change (${change}): the save now starts ${after.slice(0, 60)}… (${after.length} characters); form ${A.v}; course ${J(A.course)}; born ${A.born}`);
    note('old save against the save after the first change: same ' + res.head2.written.same.join(',') + ' | changed ' + J(res.head2.written.changed.map((c) => ({ key: c.key, was: c.inside ? undefined : c.was, now: c.inside ? undefined : c.now, inside: c.inside }))).slice(0, 1800) + ' | dropped ' + J(res.head2.written.dropped) + ' | added ' + J(res.head2.written.added).slice(0, 900));
    if (A.v !== 2 || !A.course) finding('NOT-FORM-2', 'the first change did not write form 2 whole', after.slice(0, 200));
    if (res.head2.written.dropped.length) finding('FIELD-DROPPED', 'a field of the old save is not in the save the new build wrote', res.head2.written.dropped);
    /* opened again on its own save */
    await page.reload(); await L.ready(page);
    res.head2.reopened = { screen: await L.screenOf(page), sameAsWritten: (await L.raw(page)) === after, build: await page.evaluate(() => window.__gnBuild) };
    note('opened again on its own save: ' + J(res.head2.reopened));

    // ---- head 3 (Playwright's pass): the store, the files each page ran, offline ----
    const sw = await L.swState(page);
    const stored = await L.cacheHashes(page);
    res.head3 = { sw, caches: Object.keys(stored), judged: {}, docs: docSummary() };
    Object.keys(stored).forEach((k) => { res.head3.judged[k] = L.judgeCache(stored[k], oldH, newH); });
    note('HEAD 3: worker ' + J(sw.reg) + '; stores ' + J(Object.keys(stored)) + '; their files ' + J(Object.keys(stored).map((k) => { const j = res.head3.judged[k]; return { new: j.new, both: j.both, old: j.old, unknown: j.unknown.length }; })));
    if (Object.keys(stored).length !== 1 || Object.keys(stored)[0] !== 'epua:' + L.PREFIX + ':' + L.NEWVERSION) finding('STORE', 'not exactly one store of the new version', Object.keys(stored));
    Object.keys(stored).forEach((k) => { const j = res.head3.judged[k]; if (j.old || j.unknown.length) finding('OLD-FILE-STORED', 'the store holds a file that is not the new build\'s', { store: k, old: j.oldOnly, unknown: j.unknown }); });
    Object.keys(res.head3.docs).forEach((d) => { const x = res.head3.docs[d]; note(`page load ${d}: ${x.n} files (${x.viaWorker} through the worker): old ${x.old}, new ${x.new}, same in both ${x.both}, unknown ${x.unknown}, no body ${x['no body']}`); if (x.old && x.new) finding('MIXED-PAGE', 'one page load ran files of both builds', { load: d, old: x.oldFiles, new: x.newFiles }); });
    /* offline: the server is gone */
    const pBefore = problems.length;
    await server.close();
    let off = {};
    try {
      await page.reload({ timeout: 20000 }); await L.ready(page);
      off = { screen: await L.screenOf(page), build: await page.evaluate(() => window.__gnBuild), errors: (await L.health(page)).errors };
      await L.tap(page, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
      const link = await page.evaluate(() => { const a = [...document.querySelectorAll('#gn-stage a[href="Teach.dc.html"], #gn-stage a[href="Drill.dc.html"], #gn-stage a[href="Words.dc.html"]')].filter((e) => e.getBoundingClientRect().width > 0)[0]; return a ? a.getAttribute('href') : null; });
      off.link = link;
      await L.tap(page, { sel: `#gn-stage a[href="${link}"]` }, 900);
      off.lesson = await L.screenOf(page);
      off.soundStored = Object.keys(Object.values(await L.cacheHashes(page))[0] || {}).filter((k) => /gn-sound-(a1|pl|sp)/.test(k));
      off.lessonText = (await L.text(page)).slice(0, 120);
      off.lessonErrors = (await L.health(page)).errors;
    } catch (e) { off.failed = String(e.message).split('\n')[0]; }
    off.problems = problems.slice(pBefore);
    res.head3.offline = off;
    note('offline (the server closed): ' + J(off));
    if (off.failed || off.screen !== 'Main' || off.build !== NEWBUILD || !['Teach', 'Drill', 'Words'].includes(off.lesson) || (off.lessonErrors || []).length) finding('OFFLINE', 'offline the new build does not open, or its lesson does not', off);
  } catch (e) {
    note('STOPPED: ' + (e.stack || e));
    res.stopped = String(e.message);
    if (page) await page.screenshot({ path: path.join(L.OUT, tag + '-stopped.png') }).catch(() => {});
    findings.push({ id: 'STOPPED', what: String(e.message) });
  } finally {
    await ctx.close().catch(() => {});
    await server.close().catch(() => {});
  }
  fs.rmSync(work, { recursive: true, force: true });
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(tag + '-update-pw.json', res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
