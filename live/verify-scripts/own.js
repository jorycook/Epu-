// Verifier's own check of the update from an OLD build to the build about to be published.
//   node own.js make <commit> <variant>   a learner made by taps in the old build (variant: lesson | test | exam)
//                                          lesson: day 1 sealed, week test taken, day 2's rule left in mid-practice
//                                          test:   day 1 sealed, day 2's reading/listening wrong, week test left after 7 answers
//                                          exam:   day 1 sealed, week test taken, level exam part 1 left after 3 answers
//   node own.js pw <commit>               the update under Playwright (context kept open across the switch); exit 1 when a claim fails
//   node own.js raw <commit>              the hand-over in a hand-started Chromium (DevTools on the page only); exit 1 when a claim fails
// Outputs: verify/out/<commit>-learner.json, -pw.json, -raw.json
'use strict';
const fs = require('fs');
const path = require('path');
const T = require('./v.js');
const [mode, commitArg, variant] = process.argv.slice(2);
const commit = mode === 'chain' ? 'chain' : commitArg;
if (!T.BUILDS[commit]) { console.error('unknown build'); process.exit(2); }
const { say, lines } = T.logger();
const J = (x) => JSON.stringify(x);
const P = (t) => { try { return JSON.parse(t); } catch (e) { return null; } };
const home = path.join(T.V, 'phones', commit);
const profile = path.join(home, 'profile');
const fails = [];
const claim = (ok, what, ev) => { say((ok ? 'ok   ' : 'FAIL ') + what + (ok || ev === undefined ? '' : ' | ' + J(ev).slice(0, 700))); if (!ok) fails.push({ what, ev }); return ok; };

/* ---------- the learner, by taps ---------- */
async function firstRun(page) {
  if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
  say('goal step 1 offers: ' + J(await T.ctl(page)));
  for (const t of ['vivo en Paraguay', 'mis raíces', 'calle y mercado', 'campo']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 220);
  await T.hit(page, 'Siguiente', 500);
  say('goal step 2 offers: ' + J(await T.ctl(page)));
  for (const t of ['sé de qué se habla en casa', 'frases hechas', 'casi todo, pero me cuesta hablar']) if (await T.there(page, T.just(t))) await T.hit(page, T.just(t), 280);
  await T.hit(page, T.just('Elegir mi nivel'), 500);
  say('goal step 3 offers: ' + J(await T.ctl(page)));
  await T.hit(page, '#gn-stage button[aria-haspopup="dialog"]', 500);
  say('the date sheet offers: ' + J(await T.ctl(page)));
  let when = 'En 3 meses';
  for (const t of ['En 6 meses', 'En 4 meses', 'En 2 meses']) if (await T.there(page, t)) { when = t; break; }
  await T.hit(page, when, 300);
  await T.hit(page, 'Listo', 500);
  const mins = (await T.there(page, /^\s*30 min/)) ? /^\s*30 min/ : /^\s*45 min/;
  await T.hit(page, mins, 300);
  await T.hit(page, 'Tejé el primer hilo', 900);
  await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")', 900);
  say('first run done (' + when + ', ' + mins + '): on ' + (await T.scr(page)) + '; saved ' + (await T.stored(page)));
}
async function ruleToPractice(page, id) {
  await T.hit(page, 'Empezar con la regla', 700);
  for (let i = 0; i < 10 && (await T.scr(page)) === 'Teach'; i++) {
    if (await T.there(page, T.just('Comparar'))) await T.hit(page, T.just('Comparar'), 700); else await T.hit(page, 'Siguiente:', 600);
  }
  const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
  await T.hit(page, T.just(cmp.options[cmp.answer - 1]), 400);
  await T.hit(page, 'A la práctica', 700);
}
async function dayOne(page) {
  const id = (P(await T.stored(page)) || {}).cur || 'a1u01d1';
  await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
  await ruleToPractice(page, id);
  const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id));
  for (let i = 0; i < drill.length; i++) {
    await T.answer(page, drill[i], i !== drill.length - 1);
    await T.hit(page, 'Respondé', 450);
    await T.hit(page, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600);
  }
  await T.hit(page, T.just('Al examen'), 700);
  const exam = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.exam, id));
  for (let i = 0; i < exam.length; i++) {
    await T.answer(page, exam[i], i !== 0);
    await T.hit(page, i < exam.length - 1 ? 'Siguiente' : T.just('Terminar'), 500);
  }
  await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
  say('day 1, the rule: done ' + J((P(await T.stored(page)) || {}).done));
  await T.hit(page, '#gn-stage a[href="Words.dc.html"]', 700);
  const pairs = await page.evaluate((id) => window.gnCourse.day(id).words.sound.pairs.map((p) => window.gnSpell.shuffle([0, 1], p[0] + '|' + p[2])[0]), id);
  for (let i = 0; i < pairs.length; i++) {
    await T.hit(page, `#gn-stage button[aria-label="Escuchar la palabra del par ${i + 1}"]`, 300);
    await page.waitForFunction((n) => { const b = document.evaluate(`//*[@id="gn-stage"]//button[@aria-label="Escuchar la palabra del par ${n}"]/following-sibling::div[1]//button[1]`, document, null, 9, null).singleNodeValue; return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }, i + 1, { timeout: 9000 }).catch(() => {});
    const k = i === 0 ? 1 - pairs[i] : pairs[i];
    await T.hit(page, `xpath=//*[@id="gn-stage"]//button[@aria-label="Escuchar la palabra del par ${i + 1}"]/following-sibling::div[1]//button[${k + 1}]`, 400);
  }
  await T.hit(page, 'Siguiente: las palabras', 600);
  const words = await page.evaluate((id) => window.gnCourse.day(id).words.words.map((w) => w.gn), id);
  for (const w of words.slice(1)) await T.hit(page, T.just(w), 200);
  await T.hit(page, 'Siguiente: escribir', 700);
  const spell = await page.evaluate((id) => { const S = window.gnSpell; const w = window.gnCourse.day(id).words; return w.spell.map((x) => w.words.filter((y) => y.id === x)[0]).map((x) => S.cells(x.gn).filter(S.hard).map((g) => S.norm(g).toLowerCase())); }, id);
  for (let n = 0; n < spell.length; n++) {
    for (let pass = 0; pass < 3; pass++) {
      for (const k of spell[n]) await T.hit(page, `xpath=//*[@id="gn-stage"]//button[span[@lang="gn" and normalize-space(.)="${k}"]]`, 160);
      await page.waitForTimeout(1250);
    }
    await page.waitForFunction(() => ![...document.querySelectorAll('#gn-stage button')].some((b) => /Escribí la palabra primero/.test(b.textContent)), null, { timeout: 4000 }).catch(() => {});
    await T.hit(page, n < spell.length - 1 ? 'Siguiente:' : 'Siguiente: la pregunta', 600);
  }
  const kc = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).words.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id);
  await T.hit(page, new RegExp('^\\s*' + kc.answer + '\\s*' + T.rx(kc.options[kc.answer - 1]) + '\\s*$'), 500);
  await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
  say('day 1, the words: done ' + J((P(await T.stored(page)) || {}).done));
  /* the listening, answered WRONG */
  await T.hit(page, '#gn-stage a[href="Listening.dc.html"]', 700);
  const li = await page.evaluate((id) => { const it = window.gnCourse.day(id).skill.item; return { answer: it.answer, n: it.options.length }; }, id);
  await T.hit(page, '#gn-stage [aria-label="Reproducir el audio"]', 300);
  await page.waitForFunction(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b && !/escuchá primero|leé primero/.test(b.getAttribute('aria-label')); }, null, { timeout: 60000 });
  await T.hit(page, `#gn-stage button[aria-label^="Respuesta ${li.answer === 1 ? 2 : 1}"]`, 600);
  await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
  say('day 1 sealed: ' + J((P(await T.stored(page)) || {}).done) + ' | ' + (await T.txt(page)).slice(0, 150));
  await T.hit(page, '#gn-stage a[href="Main.dc.html"]:has-text("Volver")', 700);
  return id;
}
/* the week test: `stopAfter` answers and no more (the app is closed there), or the whole test with three wrong */
async function weekTest(page, stopAfter) {
  await T.hit(page, '#gn-stage [aria-label="Día 7, prueba de la semana"]', 700);
  await T.hit(page, 'Empezar la prueba', 800);
  const list = await T.items(page, await page.evaluate(() => window.gnCourse.unit(1).test));
  for (let i = 0; i < list.length; i++) {
    await T.answer(page, list[i], ![3, 7, 15].includes(i));
    if (stopAfter && i + 1 >= stopAfter) { say('the week test left after ' + (i + 1) + ' answers of ' + list.length + ': on ' + (await T.scr(page))); return 'left'; }
    await T.hit(page, i < list.length - 1 ? 'Siguiente' : T.just('Terminar'), 350);
  }
  await T.hit(page, '#gn-stage a[href="WeekTest.dc.html"]', 800);
  say('week test taken: ' + J((P(await T.stored(page)) || {}).tests) + ' | ' + (await T.txt(page)).slice(0, 150));
  await T.nav(page, 'Camino').catch(async () => { await T.hit(page, '#gn-stage a[href="Main.dc.html"]', 700); });
  return 'taken';
}

async function make() {
  fs.rmSync(home, { recursive: true, force: true });
  fs.mkdirSync(home, { recursive: true });
  const server = await T.serve();
  server.use(commit);
  const out = { commit, variant, origin: T.ORIGIN, made: new Date().toISOString() };
  const problems = [];
  const ctx = await T.phone(profile);
  try {
    const page = await ctx.newPage();
    page.on('pageerror', (e) => problems.push('pageerror ' + String(e).slice(0, 200)));
    page.on('console', (m) => { if (m.type() === 'error') problems.push('console ' + m.text().slice(0, 200)); });
    await T.clockAt(page, T.BUILDS[commit].day + 'T16:20:00');
    const m0 = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    out.oldBuild = await T.build(page);
    out.phoneDate = await page.evaluate(() => new Date().toISOString());
    say('old build ' + out.oldBuild + ' opens on ' + (await T.scr(page)) + '; phone date ' + out.phoneDate);
    await firstRun(page);
    const id = await dayOne(page);
    out.day1 = id;
    if (variant === 'lesson' || variant === 'exam') await weekTest(page).catch((e) => { say('WEEK TEST FAILED: ' + e.message + ' ' + J(e.controls || [])); out.weekTestFailed = e.message; });
    if ((await T.scr(page)) !== 'Main') { await page.goto(T.ADDR); await T.up(page); if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700); }
    if (variant === 'lesson') {
      /* day 2: the rule read, into the practice, ONE answer given and checked; the app is closed there */
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
      const id2 = (P(await T.stored(page)) || {}).cur;
      await ruleToPractice(page, id2);
      const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id2));
      await T.answer(page, drill[0], true);
      await T.hit(page, 'Respondé', 600);
      out.leftOn = { screen: await T.scr(page), day: id2, text: (await T.txt(page)).slice(0, 200) };
      say('LEFT in the middle of the practice of ' + id2 + ' (1 of ' + drill.length + ' answered): on ' + out.leftOn.screen);
    } else if (variant === 'test') {
      /* day 2: its reading or listening answered wrong; then the week test left after 7 answers */
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
      const kind = (await T.there(page, '#gn-stage a[href="Reading.dc.html"]')) ? 'Reading' : 'Listening';
      await T.hit(page, `#gn-stage a[href="${kind}.dc.html"]`, 700);
      const id2 = (P(await T.stored(page)) || {}).cur;
      const it = (await T.items(page, [await page.evaluate((id) => window.gnCourse.day(id).skill.item.id, id2)]))[0];
      if (kind === 'Listening') {
        await T.hit(page, '#gn-stage [aria-label="Reproducir el audio"]', 300);
        await page.waitForFunction(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b && !/escuchá primero|leé primero/.test(b.getAttribute('aria-label')); }, null, { timeout: 60000 });
        await T.hit(page, `#gn-stage button[aria-label^="Respuesta ${it.answer === 1 ? 2 : 1}"]`, 600);
      } else { await T.answer(page, it, false); await T.hit(page, 'Respondé', 500); }
      await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
      await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 600);
      say('day 2 begun (' + id2 + ', ' + kind + ' wrong): ' + J((P(await T.stored(page)) || {}).done));
      const r = await weekTest(page, 7).catch((e) => { say('WEEK TEST FAILED: ' + e.message + ' ' + J(e.controls || [])); out.weekTestFailed = e.message; return 'failed'; });
      out.leftOn = { screen: await T.scr(page), what: 'week test, 7 answers given: ' + r, text: (await T.txt(page)).slice(0, 200) };
    } else if (variant === 'exam') {
      /* the level exam: part 1 begun, three answers given, the app closed there */
      try {
        await T.nav(page, 'Examen');
        await T.hit(page, '#gn-stage a[href="LevelExam.dc.html"]', 800);
        await T.hit(page, 'Empezar la parte 1', 700);
        const P1 = await page.evaluate(() => { const C = window.gnCourse; const out = []; window.__gnExtra['exam-a1'].parts.P1.tasks.forEach((x) => (x.items || []).forEach((it) => out.push({ answer: it.answer, options: it.options.map((o) => C.plain(o)) }))); return out; });
        for (let i = 0; i < 3; i++) {
          const k = i === 1 ? (P1[i].answer === 1 ? 2 : 1) : P1[i].answer;
          await T.hit(page, new RegExp('^\\s*' + k + '\\s*' + T.rx(P1[i].options[k - 1]) + '\\s*$'), 300);
          if (i < 2) await T.hit(page, T.just('Siguiente'), 400);
        }
        out.leftOn = { screen: await T.scr(page), what: 'level exam part 1, 3 of ' + P1.length + ' answered', text: (await T.txt(page)).slice(0, 200) };
        say('LEFT in the level exam, part 1, 3 of ' + P1.length + ' answered: on ' + out.leftOn.screen + '; exams saved ' + J((P(await T.stored(page)) || {}).exams).slice(0, 300));
      } catch (e) { say('LEVEL EXAM FAILED: ' + e.message + ' ' + J(e.controls || [])); out.examFailed = e.message; }
    }
    await page.waitForTimeout(1500);
    await server.swAsked(m0, 6000);
    out.save = await T.stored(page);
    out.keys = await T.keys(page);
    out.sw = await page.evaluate(async () => ({ controller: !!navigator.serviceWorker.controller, caches: await caches.keys() }));
    say('the save the old build left (' + out.save.length + ' characters, keys ' + J(out.keys) + '): ' + out.save);
    say('worker in control ' + out.sw.controller + ', stores ' + J(out.sw.caches));
    await page.close();
  } finally {
    await ctx.close();
    await server.stop();
  }
  out.problems = problems;
  out.log = lines;
  console.log('written ' + T.put(commit + '-learner.json', out) + (problems.length ? ' | problems: ' + J(problems.slice(0, 5)) : ''));
}

/* what a build shows of the learner today, as numbers and labels a learner reads */
async function views(page) {
  const o = {};
  if ((await T.scr(page)) !== 'Main') await T.nav(page, 'Camino').catch(() => {});
  o.main = (await T.txt(page)).slice(0, 500);
  o.days = await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /^Día \d/.test(x)));
  await T.nav(page, 'Cuaderno'); o.notebook = (await T.txt(page)).slice(0, 400);
  await T.nav(page, 'Examen'); o.exam = (await T.txt(page)).slice(0, 500);
  await T.nav(page, 'Progreso'); o.progress = (await T.txt(page)).slice(0, 600);
  await T.nav(page, 'Camino');
  o.sealed = o.days.filter((x) => /sellado/.test(x)).map((x) => x.replace(/\..*$/, ''));
  o.testDone = o.days.some((x) => /prueba de la semana, hecha/.test(x));
  o.inNotebook = (/En el cuaderno · (\d+)/.exec(o.notebook) || [])[1] || null;
  o.sessions = (/(\d+) de \d+ sesiones/.exec(o.progress) || [])[0] || null;
  o.pace = (/\d+ días? atrás|Vas al día/.exec(o.progress) || [])[0] || null;
  o.areas = (o.progress.match(/(Palabras|Gramática|Lectura|Escucha) \d+ \/\d+/g) || []).join(' ');
  return o;
}
const cacheState = `(async () => {
  const hex = async (buf) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const out = { names: await caches.keys(), entries: {}, controller: !!(navigator.serviceWorker && navigator.serviceWorker.controller) };
  const r = await navigator.serviceWorker.getRegistration();
  out.reg = r ? { installing: !!r.installing, waiting: !!r.waiting, active: r.active ? r.active.state : null } : null;
  for (const n of out.names) { const c = await caches.open(n); out.entries[n] = {}; for (const q of await c.keys()) { const u = new URL(q.url); out.entries[n][u.pathname + u.search] = await hex(await (await c.match(q)).arrayBuffer()); } }
  return out;
})()`;
function judge(cs) {
  const newH = T.hashes('new');
  const oldH = T.hashes(commit);
  const res = { names: cs.names, reg: cs.reg, controller: cs.controller, counts: {} };
  cs.names.forEach((n) => {
    const c = { new: 0, shared: 0, oldOnly: [], unknown: [] };
    Object.keys(cs.entries[n]).forEach((k) => { const p = k.replace(/\?.*$/, ''); const h = cs.entries[n][k]; const a = newH[p] === h; const b = oldH[p] === h; if (a && b) c.shared++; else if (a) c.new++; else if (b) c.oldOnly.push(k); else c.unknown.push(k); });
    res.counts[n] = c;
  });
  return res;
}

async function pw() {
  const L = JSON.parse(fs.readFileSync(path.join(T.OUT, commit + '-learner.json'), 'utf8'));
  const work = path.join(home, 'work-pw');
  T.copy(profile, work);
  const server = await T.serve();
  server.use(commit);
  const out = { commit, browser: 'Playwright Chromium, persistent profile, context kept open across the switch', newBuild: T.NEWBUILD };
  const problems = [];
  const ctx = await T.phone(work);
  try {
    await T.spy(ctx);
    const watch = (page, label) => {
      page.on('pageerror', (e) => problems.push(label + ': pageerror ' + String(e).slice(0, 200)));
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(label + ': console ' + m.type() + ' ' + m.text().slice(0, 200)); });
      page.on('response', (r) => { if (r.status() >= 400) problems.push(label + ': HTTP ' + r.status() + ' ' + r.url()); });
    };
    // ---- the OLD build today, from its offline copy ----
    let page = await ctx.newPage();
    watch(page, 'old');
    let m = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    out.oldFirst = await T.scr(page);
    if (out.oldFirst === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.oldToday = { build: await T.build(page), screen: await T.scr(page), fromStore: await page.evaluate(() => !!navigator.serviceWorker.controller) };
    say('old build today: ' + out.oldToday.build + ' on ' + out.oldFirst + ' then ' + out.oldToday.screen + ', worker in control ' + out.oldToday.fromStore + '; page requests to the server: ' + J(server.lines(m)));
    claim(out.oldToday.build === L.oldBuild && out.oldToday.fromStore, 'before the switch the phone runs the old build from its offline copy', out.oldToday);
    out.oldViews = await views(page);
    say('OLD shows: sealed ' + J(out.oldViews.sealed) + ', test done ' + out.oldViews.testDone + ', notebook ' + out.oldViews.inNotebook + ', ' + out.oldViews.sessions + ', ' + out.oldViews.pace + ', ' + out.oldViews.areas);
    out.oldSaveAfterLooking = (await T.stored(page)) === L.save;
    claim(out.oldSaveAfterLooking, 'the old build today changed nothing of its save by being opened and looked at');
    const asked = await server.swAsked(m, 12000);
    say('the old page asked for sw.js: ' + (asked ? asked.status + ' ' + asked.url : 'NOT SEEN'));
    await page.close();
    await server.quiet(800);

    // ---- the switch: the same address now holds the new build ----
    server.use('new');
    m = server.mark();
    page = await ctx.newPage();
    watch(page, 'new');
    const t0 = Date.now();
    await page.goto(T.ADDR);
    const seen = [];
    let at = null;
    while (Date.now() - t0 < 25000) {
      const b = await T.build(page);
      if (b && seen[seen.length - 1] !== b) seen.push(b);
      if (b === T.NEWBUILD && (await T.scr(page))) { at = Date.now() - t0; break; }
      await page.waitForTimeout(100);
    }
    await T.up(page).catch(() => {});
    out.handOver = { builds: seen, ms: at, openings: 1 };
    if (at == null) {
      /* under Playwright this alone is no finding (its debugger sits on the workers): open once more, and say so */
      say('NOT the new build after 25 s in the first opening (Playwright): opening again');
      await page.goto(T.ADDR); await T.up(page).catch(() => {}); await page.waitForTimeout(6000);
      out.handOver.openings = 2; out.handOver.secondOpening = await T.build(page);
    }
    out.newFirstScreen = await T.scr(page);
    if (out.newFirstScreen === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    const b1 = await T.build(page);
    say('after the switch: builds seen ' + J(seen) + ', new build after ' + at + ' ms; first screen ' + out.newFirstScreen + ', then ' + (await T.scr(page)));
    claim(b1 === T.NEWBUILD, 'the page runs the new build after the switch (Playwright; openings: ' + out.handOver.openings + ')', { b1, seen });
    claim((await T.scr(page)) === 'Main', 'the new build opens this learner on the week path', await T.scr(page));
    claim((await T.boxes(page)).length === 0, 'no error box on the week path', await T.boxes(page));
    // ---- never writes by being opened ----
    const w0 = await T.writes(page);
    const s0 = await T.stored(page);
    claim(w0 && w0.length === 0 && s0 === L.save, 'opened: the new build made no write to the save, the stored text is the old build\'s to the letter', { writes: w0, same: s0 === L.save });
    out.newViews = await views(page);
    say('NEW shows: sealed ' + J(out.newViews.sealed) + ', test done ' + out.newViews.testDone + ', notebook ' + out.newViews.inNotebook + ', ' + out.newViews.sessions + ', ' + out.newViews.pace + ', ' + out.newViews.areas);
    const w1 = await T.writes(page);
    const s1 = await T.stored(page);
    claim(w1 && w1.length === 0 && s1 === L.save, 'after the four tabs: still no write, the stored text still the old build\'s to the letter', { writes: w1, same: s1 === L.save });
    for (const k of ['sealed', 'testDone', 'inNotebook', 'sessions', 'areas']) claim(J(out.oldViews[k]) === J(out.newViews[k]), 'the new build shows the same ' + k + ' as the old build today', { old: out.oldViews[k], new: out.newViews[k] });
    out.paceOldNew = [out.oldViews.pace, out.newViews.pace];
    // ---- a day's page opened (a write only if something saved changes by it) ----
    await T.hit(page, '#gn-stage a[aria-label^="Día 2"]', 800);
    out.day2Page = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 300), writes: await T.writes(page), form: (P(await T.stored(page)) || {}).v };
    say('day 2 opened (' + out.day2Page.screen + '): writes so far ' + J(out.day2Page.writes) + '; stored form ' + out.day2Page.form);
    // ---- the learner goes on where the old build was left: the first real change ----
    out.goOn = await goOn(page, L).catch((e) => ({ failed: e.message, controls: e.controls }));
    say('going on where the old build was left: ' + J(out.goOn).slice(0, 1200));
    claim(!out.goOn.failed && !out.goOn.wrong, 'the learner can go on in the new build with what was left half done in the old build', out.goOn);
    claim((await T.boxes(page)).length === 0, 'no error box after going on', await T.boxes(page));
    const first = await page.evaluate(() => ({ text: sessionStorage.getItem('__vFirst'), count: +(sessionStorage.getItem('__vCount') || 0) }));
    const O = P(L.save);
    const N = P(first.text) || {};
    const diffs = {};
    Object.keys(O).forEach((k) => { if (k === 'v') return; if (!(k in N)) diffs[k] = 'MISSING'; else if (J(O[k]) !== J(N[k])) diffs[k] = { was: O[k], now: N[k] }; });
    out.firstWrite = { writesInAll: first.count, form: N.v, length: (first.text || '').length, fields: Object.keys(N), changed: diffs, added: Object.keys(N).filter((k) => !(k in O)), text: first.text };
    say('the FIRST text the new build wrote (of ' + first.count + ' writes): form ' + N.v + ', ' + (first.text || '').length + ' characters, fields ' + Object.keys(N).join(',') + '; added ' + J(out.firstWrite.added) + '; changed against the old save: ' + J(diffs).slice(0, 1100));
    claim(N.v === 2, 'the first write of the new build is form 2', N.v);
    claim(!Object.values(diffs).includes('MISSING'), 'no field of the old save is missing from the first form-2 save', diffs);
    const fixed = ['started', 'level', 'plans', 'plan', 'tests', 'typed', 'profile', 'placement', 'exposure'].filter((k) => k in O);
    claim(fixed.every((k) => !(k in diffs)), 'in the first form-2 save these fields are the old save\'s value for value: ' + fixed.join(', '), Object.fromEntries(Object.entries(diffs).filter(([k]) => fixed.includes(k))));
    /* done: no step of any day lower than it was; mistakes: every entry of the old notebook still there, unchanged */
    const lostSteps = [];
    Object.keys(O.done || {}).forEach((id) => Object.keys(O.done[id]).forEach((k) => { if (!(((N.done || {})[id] || {})[k] >= O.done[id][k])) lostSteps.push(id + '.' + k + ': ' + O.done[id][k] + ' -> ' + J(((N.done || {})[id] || {})[k])); }));
    claim(lostSteps.length === 0, 'in the first form-2 save no step of any day is lower than the old build saved it', lostSteps);
    const nm = {};
    (N.mistakes || []).forEach((x) => { nm[x.src] = J(x); });
    const lostM = (O.mistakes || []).filter((x) => nm[x.src] !== J(x)).map((x) => ({ was: x, now: nm[x.src] ? P(nm[x.src]) : 'GONE' }));
    out.firstWrite.notebookChanged = lostM;
    claim(lostM.every((x) => x.now !== 'GONE'), 'every notebook entry of the old save is in the first form-2 save (' + (O.mistakes || []).length + ' entries; ' + lostM.length + ' changed by the learner\'s own answers)', lostM);
    // ---- the offline copy ----
    await server.quiet(1500);
    const cs = judge(await page.evaluate(cacheState));
    out.store = cs;
    say('stores ' + J(cs.names) + ' ' + J(cs.counts) + ' registration ' + J(cs.reg));
    claim(cs.names.length === 1 && cs.names[0] === 'epua:/:' + T.NEWVER, 'one store only, the new build\'s', cs.names);
    claim(cs.names.every((n) => cs.counts[n].oldOnly.length === 0 && cs.counts[n].unknown.length === 0), 'the store holds no file of the old build and no unknown file', cs.counts);
    out.requests = server.lines(m);
    // ---- offline: the server gives no answer at all ----
    const saveBeforeOffline = await T.stored(page);
    await page.close();
    server.s.dead = true;
    page = await ctx.newPage();
    watch(page, 'offline');
    const r = await page.goto(T.ADDR).then(() => 'loaded').catch((e) => 'FAILED ' + String(e.message).split('\n')[0]);
    await T.up(page, 8000).catch(() => {});
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.offline = { goto: r, build: await T.build(page), screen: await T.scr(page), boxes: await T.boxes(page) };
    claim(out.offline.build === T.NEWBUILD && out.offline.screen === 'Main' && !out.offline.boxes.length, 'with no connection the app opens: the new build on the week path', out.offline);
    out.offline.writesByOpening = await T.writes(page);
    claim((await T.stored(page)) === saveBeforeOffline && out.offline.writesByOpening.length === 0, 'the offline opening made no write: the save is the same to the letter', out.offline.writesByOpening);
    await T.hit(page, '#gn-stage a[aria-label^="Día 1"]', 800).catch((e) => { out.offline.day1 = e.message; });
    out.offline.lesson = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 160), boxes: await T.boxes(page) };
    claim(out.offline.lesson.screen === 'Today' && !out.offline.lesson.boxes.length && out.offline.lesson.text.length > 40, 'with no connection a day\'s page opens', out.offline.lesson);
    { const a = P(saveBeforeOffline) || {}; const b = P(await T.stored(page)) || {}; const d = {}; Object.keys(Object.assign({}, a, b)).forEach((k) => { if (J(a[k]) !== J(b[k])) d[k] = { was: a[k], now: b[k] }; });
      out.offline.changedByOpeningADay = d;
      /* opening a day's page may change where the learner stands (cur, set, tp), nothing else */
      claim(Object.keys(d).every((k) => ['cur', 'set', 'tp'].includes(k)), 'offline, a day\'s page opened: nothing of the progress changes (only where the learner stands: ' + (Object.keys(d).join(', ') || 'nothing') + ')', d); }
    server.s.dead = false;
    out.problems = problems.filter((x) => !/^offline: console .*(Failed to load resource|net::ERR)/.test(x));
    claim(out.problems.length === 0, 'no page error, console error or HTTP error in the whole run', out.problems.slice(0, 8));
  } catch (e) {
    say('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []));
    fails.push({ what: 'the run stopped', ev: e.message });
  } finally {
    await ctx.close().catch(() => {});
    await server.stop();
  }
  fs.rmSync(work, { recursive: true, force: true });
  out.fails = fails;
  out.log = lines;
  console.log('written ' + T.put(commit + '-pw.json', out) + ' | ' + (fails.length ? fails.length + ' FAILED' : 'all claims hold'));
  process.exit(fails.length ? 1 : 0);
}
/* what was left half done in the old build, taken up in the new build by taps */
async function goOn(page, L) {
  const res = { variant: L.variant };
  const before = P(await T.stored(page));
  if (L.variant === 'lesson') {
    /* day 2's rule: the old build had it read and one practice answer given */
    res.dayPage = (await T.txt(page)).slice(0, 260);
    res.controls = await T.ctl(page);
    const id2 = L.leftOn.day;
    res.doneBefore = (before.done || {})[id2];
    const starter = (await T.there(page, 'Empezar con la regla')) ? 'Empezar con la regla' : (await T.there(page, '#gn-stage a[href="Teach.dc.html"]')) ? '#gn-stage a[href="Teach.dc.html"]' : '#gn-stage a[href="Drill.dc.html"]';
    await T.hit(page, starter, 800);
    res.opensOn = await T.scr(page);
    for (let i = 0; i < 10 && (await T.scr(page)) === 'Teach'; i++) { if (await T.there(page, T.just('Comparar'))) await T.hit(page, T.just('Comparar'), 700); else await T.hit(page, 'Siguiente:', 600); }
    if ((await T.scr(page)) === 'Compare') {
      const cmp = await page.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, id2);
      await T.hit(page, T.just(cmp.options[cmp.answer - 1]), 400);
      await T.hit(page, 'A la práctica', 700);
    }
    res.practiceOn = await T.scr(page);
    const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id2));
    res.practiceText = (await T.txt(page)).slice(0, 160);
    for (let i = 0; i < drill.length; i++) { await T.answer(page, drill[i], true); await T.hit(page, 'Respondé', 450); await T.hit(page, (await T.there(page, 'Terminar la práctica')) ? 'Terminar la práctica' : 'Siguiente', 600); }
    res.afterQuestions = { screen: await T.scr(page), done: (P(await T.stored(page)).done || {})[id2] };
    /* the new build's «Decir» round, when the day has one: each phrase shown and marked, then the practice ended */
    for (let i = 0; i < 12 && (await T.there(page, 'Ver cómo se dice')); i++) { await T.hit(page, 'Ver cómo se dice', 350); await T.hit(page, T.just('Me salió'), 350); }
    if (await T.there(page, 'Terminar la práctica')) await T.hit(page, 'Terminar la práctica', 600);
    res.endsOn = await T.scr(page);
    const after = P(await T.stored(page));
    res.doneAfter = (after.done || {})[id2];
    res.form = after.v;
    res.wrong = !(res.doneAfter && res.doneAfter.g >= 2 && after.v === 2) ? 'the practice done in the new build is not saved as done' : null;
    await page.goto(T.ADDR); await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
  } else if (L.variant === 'test') {
    await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 700);
    res.testLabel = await page.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.getAttribute('aria-label')).filter((x) => /^Día 7/.test(x)));
    await T.hit(page, '#gn-stage [aria-label^="Día 7"]', 800);
    res.testPage = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 260), controls: await T.ctl(page) };
    const start = (await T.there(page, 'Empezar la prueba')) ? 'Empezar la prueba' : (await T.there(page, /Seguir/)) ? /Seguir/ : null;
    if (!start) { res.wrong = 'the week test page offers no way to begin or go on'; return res; }
    await T.hit(page, start, 800);
    const list = await T.items(page, await page.evaluate(() => window.gnCourse.unit(1).test));
    res.firstQuestionText = (await T.txt(page)).slice(0, 200);
    res.heard = 0;
    for (let i = 0; i < list.length; i++) {
      /* the new build's week test has questions that are heard: the clip is played first (its answers stay shut until then) */
      if (await T.there(page, '#gn-stage [aria-label="Escuchar el audio"]')) {
        const shut = await page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].every((b) => b.disabled || b.getAttribute('aria-disabled') === 'true'));
        if (shut) { await T.hit(page, '#gn-stage [aria-label="Escuchar el audio"]', 300); await page.waitForFunction(() => [...document.querySelectorAll('#gn-stage button[aria-pressed]')].some((b) => !b.disabled && b.getAttribute('aria-disabled') !== 'true'), null, { timeout: 45000 }); res.heard++; }
      }
      await T.answer(page, list[i], i !== 5);
      await T.hit(page, i < list.length - 1 ? 'Siguiente' : T.just('Terminar'), 350);
    }
    await page.waitForTimeout(600);
    const after = P(await T.stored(page));
    res.tests = after.tests;
    res.resultText = (await T.txt(page)).slice(0, 200);
    res.wrong = !(after.tests && Object.keys(after.tests).length === 1 && after.v === 2) ? 'the week test taken in the new build is not saved' : null;
    await page.goto(T.ADDR); await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
  } else {
    await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 700);
    await T.nav(page, 'Examen');
    res.examTab = (await T.txt(page)).slice(0, 400);
    await T.hit(page, '#gn-stage a[href="LevelExam.dc.html"]', 800);
    res.examPage = { screen: await T.scr(page), text: (await T.txt(page)).slice(0, 400), controls: await T.ctl(page) };
    res.exams = (P(await T.stored(page)) || {}).exams;
    res.wrong = res.examPage.screen !== 'LevelExam' ? 'the level exam does not open' : null;
    await page.goto(T.ADDR); await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    /* a real change: a «lo usé» mark on Progreso */
    await T.nav(page, 'Progreso');
    const chip = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
    res.chip = chip;
    if (chip) await T.hit(page, T.just(chip), 600);
    await T.nav(page, 'Camino');
  }
  return res;
}

/* the browser's FIRST page load after the site was published (the browser was not running at that moment) */
async function coldOpen(B, server, state, waitFor, q, out, L, loads, loadSummary, problemsRaw) {
  out.openings = [];
  let got = null;
  for (let n = 1; n <= 3 && !got; n++) {
    const m = server.mark();
    const t0 = Date.now();
    await B.send('Page.navigate', { url: T.ADDR });
    const seen = [];
    let at = null;
    let firstState = null;
    while (Date.now() - t0 < 20000) {
      const st = await state();
      if (st && st.build && !firstState) firstState = Object.assign({ ms: Date.now() - t0, boxes: await q(`document.querySelectorAll('.sc-logic-error, .sc-placeholder-error').length`), viewport: await q(`(document.querySelector('meta[name=viewport]') || {}).content`), shellKnowsForm2: await q(`typeof (window.gnApp || {}).refused`) }, st);
      if (st && st.build && seen[seen.length - 1] !== st.build) seen.push(st.build);
      if (st && st.build === T.NEWBUILD && st.screen) { at = Date.now() - t0; break; }
      await T.sleep(60);
    }
    const o = { n, builds: seen, msToNewBuild: at, firstState, firstRequests: server.s.log.slice(m, m + 8).map((e) => '+' + (e.t - t0) + 'ms ' + e.status + ' ' + e.url + (e.swScript ? ' (worker script)' : '')), requests: server.lines(m).length };
    out.openings.push(o);
    say('COLD opening ' + n + ': first requests ' + J(o.firstRequests));
    say('COLD opening ' + n + ': the page first showed ' + J(firstState) + '; builds ' + J(seen) + '; the new build after ' + at + ' ms; ' + o.requests + ' requests');
    if (at != null) got = n;
  }
  claim(got === 1, 'hand-started, browser started after the publication: the new build runs within ONE opening', out.openings.map((o) => [o.builds, o.msToNewBuild]));
  await T.sleep(1500);
  await server.quiet(1200);
  out.loads = loadSummary();
  say('files each page load received: ' + J(out.loads));
  claim(out.loads.every((l) => !(l.old && l.new) && !l.unknown.length), 'hand-started, cold: no page load mixed files of the old build with files of the new one', out.loads);
  const s0 = await state();
  if (s0 && s0.screen === 'Install') { await q(`([...document.querySelectorAll('#gn-stage button, #gn-stage a')].find((b) => /Seguir en el navegador/.test(b.textContent)) || { click() {} }).click()`); await T.sleep(900); }
  const st = await state();
  out.after = st;
  claim(st && st.build === T.NEWBUILD && st.screen === 'Main', 'hand-started, cold: the new build is on the week path', st);
  claim((await q(`localStorage.getItem(${J(T.KEY)})`)) === L.save, 'hand-started, cold: the save is the old build\'s to the letter');
  const cs = judge(await q(cacheState));
  out.store = cs;
  say('stores ' + J(cs.names) + ' ' + J(cs.counts) + ' registration ' + J(cs.reg));
  claim(cs.names.length === 1 && cs.names[0] === 'epua:/:' + T.NEWVER && cs.counts[cs.names[0]].oldOnly.length === 0 && cs.counts[cs.names[0]].unknown.length === 0, 'hand-started, cold: one store, the new build\'s, with no old or unknown file', cs.counts);
  out.problems = problemsRaw.slice();
  claim(problemsRaw.length === 0, 'hand-started, cold: no exception, console error or failed load on the page', problemsRaw.slice(0, 6));
}

/* ---------- the hand-over in a hand-started Chromium ---------- */
async function raw() {
  const L = JSON.parse(fs.readFileSync(path.join(T.OUT, commit + '-learner.json'), 'utf8'));
  /* cold: the browser is started only AFTER the address holds the new build (a phone whose browser was not running
     when the site was published): its very first page load is the first meeting with the new build */
  const COLD = process.argv.includes('cold');
  const work = path.join(home, 'work-raw' + (COLD ? '-cold' : ''));
  T.copy(profile, work);
  const server = await T.serve();
  server.use(COLD ? 'new' : commit);
  const crypto = require('crypto');
  const newH = T.hashes('new');
  const oldH = T.hashes(commit);
  const out = { commit, browser: 'Chromium started by hand (--headless=new, the four switches), DevTools on the page target only', newBuild: T.NEWBUILD };
  const B = await T.byHand(work, 9341);
  const q = (expr) => B.ev(expr);
  const state = () => q(`(() => { const h = document.querySelector('#gn-stage > .sc-host'); const n = h && h.querySelector('.sc-host'); return { build: window.__gnBuild || null, screen: h ? (n || h).getAttribute('data-sc-name') : null, ctl: !!(navigator.serviceWorker && navigator.serviceWorker.controller) }; })()`);
  const waitFor = async (test, ms) => { const t0 = Date.now(); let st = null; while (Date.now() - t0 < ms) { st = await state(); if (st && test(st)) return { st, ms: Date.now() - t0 }; await T.sleep(100); } return { st, ms: null }; };
  /* every file each page load received (DevTools Network on the page target only), by the hash of its body: old, new or shared */
  const loads = [];
  const urls = {};
  const problemsRaw = [];
  B.on((d) => {
    if (d.method === 'Network.requestWillBeSent') { urls[d.params.requestId] = d.params.request.url; if (d.params.type === 'Document') loads.push({ at: Date.now(), files: [] }); }
    if (d.method === 'Network.responseReceived') { const l = loads[loads.length - 1]; if (l) l.files.push({ id: d.params.requestId, url: d.params.response.url, status: d.params.response.status, viaWorker: !!d.params.response.fromServiceWorker }); }
    if (d.method === 'Network.loadingFinished') {
      const l = loads[loads.length - 1];
      const f = l && l.files.find((x) => x.id === d.params.requestId);
      if (f) B.send('Network.getResponseBody', { requestId: f.id }).then((r) => { if (r && r.result) { const buf = Buffer.from(r.result.body, r.result.base64Encoded ? 'base64' : 'utf8'); f.hash = crypto.createHash('sha256').update(buf).digest('hex'); const p = new URL(f.url).pathname; f.is = newH[p] === f.hash && oldH[p] === f.hash ? 'shared' : newH[p] === f.hash ? 'new' : oldH[p] === f.hash ? 'old' : 'unknown'; } });
    }
    if (d.method === 'Runtime.exceptionThrown') problemsRaw.push('exception: ' + J(d.params.exceptionDetails).slice(0, 300));
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') problemsRaw.push('console.error: ' + J(d.params.args.map((a) => a.value || a.description)).slice(0, 300));
    if (d.method === 'Network.loadingFailed' && !d.params.canceled) problemsRaw.push('loading failed: ' + (urls[d.params.requestId] || '?') + ' ' + d.params.errorText);
  });
  const loadSummary = () => loads.map((l, i) => { const c = { load: i + 1, document: (l.files[0] || {}).is, documentViaWorker: (l.files[0] || {}).viaWorker, old: 0, new: 0, shared: 0, unknown: [], notRead: 0 }; l.files.forEach((f) => { if (!f.is) c.notRead++; else if (f.is === 'unknown') c.unknown.push(new URL(f.url).pathname); else c[f.is]++; }); return c; });
  try {
    await B.send('Network.enable');
    await B.send('Runtime.enable');
    out.targetsAtStart = await B.targets();
    if (COLD) { await coldOpen(B, server, state, waitFor, q, out, L, loads, loadSummary, problemsRaw); } else {
    let m = server.mark();
    await B.send('Page.navigate', { url: T.ADDR });
    const a = await waitFor((s) => s.build && s.screen, 15000);
    out.old = a.st;
    say('opened before the switch: ' + J(a.st) + ' after ' + a.ms + ' ms; server saw ' + J(server.lines(m)));
    claim(a.st && a.st.build === L.oldBuild && a.st.ctl, 'hand-started: before the switch the old build runs from its offline copy', a.st);
    claim((await q(`localStorage.getItem(${J(T.KEY)})`)) === L.save, 'hand-started: the phone holds the learner\'s save to the letter');
    const asked = await server.swAsked(m, 12000);
    say('the old page asked for sw.js: ' + (asked ? asked.status + ' ' + asked.url + ' at +' + (asked.t - server.s.log[m].t) + ' ms' : 'NOT SEEN (page came from the store; t0 unknown)'));
    out.swAskedBefore = !!asked;
    await T.sleep(1500);
    // ---- the switch, then the app is opened again ----
    server.use('new');
    out.openings = [];
    let got = null;
    /* reload=<ms>: the learner reloads the page by hand that many ms after opening it (while the worker changes hands) */
    const RELOAD = +((process.argv.find((a) => /^reload=/.test(a)) || '').slice(7)) || 0;
    out.reloadAtMs = RELOAD || null;
    for (let n = 1; n <= 3 && !got; n++) {
      m = server.mark();
      const t0 = Date.now();
      await B.send('Page.navigate', { url: T.ADDR });
      if (RELOAD && n === 1) setTimeout(() => { B.send('Page.reload', {}); say('  the page is reloaded by hand at +' + (Date.now() - t0) + ' ms'); }, RELOAD);
      const seen = [];
      let at = null;
      while (Date.now() - t0 < 20000) {
        const st = await state();
        if (st && st.build && seen[seen.length - 1] !== st.build) seen.push(st.build);
        if (st && st.build === T.NEWBUILD && st.screen) { at = Date.now() - t0; break; }
        await T.sleep(60);
      }
      const swReq = server.s.log.slice(m).find((e) => /^\/sw\.js/.test(e.url));
      out.openings.push({ n, builds: seen, msToNewBuild: at, swAskedAtMs: swReq ? swReq.t - t0 : null, requests: server.lines(m).length, firstRequests: server.s.log.slice(m, m + 6).map((e) => '+' + (e.t - t0) + 'ms ' + e.status + ' ' + e.url + (e.swScript ? ' (worker script)' : '')), allRequests: server.lines(m) });
      say('  first requests of opening ' + n + ': ' + J(out.openings[out.openings.length - 1].firstRequests));
      say('opening ' + n + ' after the switch: builds ' + J(seen) + ', the new build after ' + at + ' ms; sw.js asked at ' + (swReq ? swReq.t - t0 : null) + ' ms; ' + server.lines(m).length + ' requests');
      if (at != null) got = n;
    }
    claim(got === 1, 'hand-started: the new build runs within ONE opening after the switch', out.openings);
    await T.sleep(1500);
    await server.quiet(1200);
    out.loads = loadSummary();
    say('files each page load received: ' + J(out.loads));
    claim(out.loads.every((l) => !(l.old && l.new) && !l.unknown.length), 'hand-started: no page load mixed files of the old build with files of the new one', out.loads);
    out.problems = problemsRaw.slice();
    claim(problemsRaw.length === 0, 'hand-started: no exception, console error or failed load on the page', problemsRaw.slice(0, 6));
    /* a browser tab shows the install page first, in the old build and in the new: its button is pressed */
    const passInstall = async () => { const s0 = await state(); if (s0 && s0.screen === 'Install') { await q(`([...document.querySelectorAll('#gn-stage button, #gn-stage a')].find((b) => /Seguir en el navegador/.test(b.textContent)) || { click() {} }).click()`); await T.sleep(900); } return s0 && s0.screen; };
    out.firstScreenNew = await passInstall();
    const st = await state();
    out.after = st;
    claim(st && st.screen === 'Main', 'hand-started: the new build is on the week path', st);
    claim((await q(`localStorage.getItem(${J(T.KEY)})`)) === L.save, 'hand-started: the save is still the old build\'s to the letter after the hand-over');
    const cs = judge(await q(cacheState));
    out.store = cs;
    say('stores ' + J(cs.names) + ' ' + J(cs.counts) + ' registration ' + J(cs.reg));
    claim(cs.names.length === 1 && cs.names[0] === 'epua:/:' + T.NEWVER, 'hand-started: one store only, the new build\'s', cs.names);
    claim(cs.names.every((n) => cs.counts[n].oldOnly.length === 0 && cs.counts[n].unknown.length === 0), 'hand-started: no file of the old build and no unknown file in the store', cs.counts);
    claim(cs.reg && !cs.reg.waiting && !cs.reg.installing, 'hand-started: no worker left waiting or installing', cs.reg);
    out.targetsAtEnd = await B.targets();
    // ---- offline ----
    server.s.dead = true;
    await B.send('Page.navigate', { url: T.ADDR });
    const off = await waitFor((s) => s.build && s.screen, 12000);
    out.offlineFirstScreen = await passInstall();
    off.st = await state();
    out.offline = off.st;
    claim(off.st && off.st.build === T.NEWBUILD && off.st.screen === 'Main', 'hand-started: with no connection the new build opens on the week path', off.st);
    await q(`(document.querySelector('#gn-stage a[aria-label^="Día 1"]') || {click(){}}).click()`);
    await T.sleep(1200);
    const les = await state();
    out.offlineDay = { st: les, text: await q(`document.querySelector('#gn-stage').innerText.replace(/\\s+/g,' ').slice(0,140)`), boxes: await q(`document.querySelectorAll('.sc-logic-error, .sc-placeholder-error').length`) };
    claim(les && les.screen === 'Today' && out.offlineDay.boxes === 0, 'hand-started: with no connection a day\'s page opens', out.offlineDay);
    }
  } catch (e) {
    say('STOPPED: ' + (e.stack || e));
    fails.push({ what: 'the run stopped', ev: e.message });
  } finally {
    await B.close();
    await server.stop();
  }
  fs.rmSync(work, { recursive: true, force: true });
  out.fails = fails;
  out.log = lines;
  console.log('written ' + T.put(commit + '-raw' + (COLD ? '-cold' : '') + ((process.argv.find((a) => /^reload=/.test(a)) || '').replace('=', '')) + '.json', out) + ' | ' + (fails.length ? fails.length + ' FAILED' : 'all claims hold'));
  process.exit(fails.length ? 1 : 0);
}

/* ---------- a learner who went through three old builds, as the site was updated under them ----------
   Made in f8b610e (my tapped learner of that build), then the address holds d0aaaa3 (the phone's date 14 Nov): the app
   is opened, updates itself, and day 2's rule is read and practised there; then the address holds 4f8da7e (18 Nov):
   opened, updated, day 2's reading answered wrong and a «lo usé» mark made. The phone is kept in phones/chain. */
async function chain() {
  const src = path.join(T.V, 'phones', 'f8b610e', 'profile');
  fs.rmSync(home, { recursive: true, force: true });
  fs.mkdirSync(home, { recursive: true });
  T.copy(src, profile);
  const L0 = JSON.parse(fs.readFileSync(path.join(T.OUT, 'f8b610e-learner.json'), 'utf8'));
  const server = await T.serve();
  const out = { commit: 'chain', variant: 'chain', steps: [], startSave: L0.save };
  const ctx = await T.phone(profile);
  const problems = [];
  const openAt = async (name, iso, want) => {
    server.use(name);
    const page = await ctx.newPage();
    page.on('pageerror', (e) => problems.push(name + ': pageerror ' + String(e).slice(0, 200)));
    await T.clockAt(page, iso);
    const m = server.mark();
    const t0 = Date.now();
    await page.goto(T.ADDR);
    const seen = [];
    let at = null;
    for (let round = 0; round < 2 && at == null; round++) {
      while (Date.now() - t0 < 20000 * (round + 1)) {
        const b = await T.build(page);
        if (b && seen[seen.length - 1] !== b) seen.push(b);
        if (b && b.includes(want) && (await T.scr(page))) { at = Date.now() - t0; break; }
        await page.waitForTimeout(100);
      }
      if (at == null) { say('  (Playwright) not updated in this opening, opening again'); await page.goto(T.ADDR); }
    }
    await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    const st = { folder: name, phoneDate: await page.evaluate(() => new Date().toISOString()), builds: seen, ms: at, screen: await T.scr(page), boxes: await T.boxes(page), saveOnOpening: await T.stored(page) };
    say('address holds ' + name + ' (' + st.phoneDate.slice(0, 10) + '): builds ' + J(seen) + ', updated after ' + at + ' ms, on ' + st.screen + '; error boxes ' + st.boxes.length);
    return { page, st, m };
  };
  try {
    // ---- d0aaaa3 ----
    let { page, st, m } = await openAt('d0aaaa3', '2026-11-14T16:20:00', 'dded30');
    claim(st.screen === 'Main' && !st.boxes.length, 'chain: d0aaaa3 opens the f8b610e learner on the week path', st);
    claim(st.saveOnOpening === L0.save, 'chain: d0aaaa3 left the f8b610e save as it was on opening');
    await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")', 700);
    const id2 = (P(await T.stored(page)) || {}).cur;
    await ruleToPractice(page, id2);
    const drill = await T.items(page, await page.evaluate((id) => window.gnCourse.day(id).grammar.drill, id2));
    for (let i = 0; i < drill.length; i++) { await T.answer(page, drill[i], i !== 2); await T.hit(page, 'Respondé', 450); await T.hit(page, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600); }
    st.saveAfterStudy = await T.stored(page);
    say('  studied in d0aaaa3 (' + id2 + ' rule and practice, one wrong): done ' + J(P(st.saveAfterStudy).done) + ', mistakes ' + P(st.saveAfterStudy).mistakes.length);
    out.steps.push(st);
    await server.swAsked(m, 8000);
    await page.close();
    // ---- 4f8da7e ----
    ({ page, st, m } = await openAt('4f8da7e', '2026-11-18T16:20:00', '482542'));
    claim(st.screen === 'Main' && !st.boxes.length, 'chain: 4f8da7e opens the learner on the week path', st);
    claim(st.saveOnOpening === out.steps[0].saveAfterStudy, 'chain: 4f8da7e left the d0aaaa3 save as it was on opening');
    await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Empezar"), #gn-stage a[href="Today.dc.html"]:has-text("Seguir")', 700);
    st.dayPage = (await T.txt(page)).slice(0, 200);
    const kind = (await T.there(page, '#gn-stage a[href="Reading.dc.html"]')) ? 'Reading' : 'Listening';
    await T.hit(page, `#gn-stage a[href="${kind}.dc.html"]`, 700);
    const it = (await T.items(page, [await page.evaluate((id) => window.gnCourse.day(id).skill.item.id, id2)]))[0];
    if (kind === 'Listening') {
      await T.hit(page, '#gn-stage [aria-label="Reproducir el audio"]', 300);
      await page.waitForFunction(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b && !/escuchá primero|leé primero/.test(b.getAttribute('aria-label')); }, null, { timeout: 60000 });
      await T.hit(page, `#gn-stage button[aria-label^="Respuesta ${it.answer === 1 ? 2 : 1}"]`, 600);
    } else { await T.answer(page, it, false); await T.hit(page, 'Respondé', 500); }
    await T.hit(page, '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")', 700);
    await T.hit(page, '#gn-stage [aria-label="Volver al camino de la semana"]', 600);
    await T.nav(page, 'Progreso');
    const chip = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button[aria-pressed="false"]')].filter((x) => x.getBoundingClientRect().width > 0)[0]; return b ? b.textContent.trim() : null; });
    if (chip) await T.hit(page, T.just(chip), 600);
    await T.nav(page, 'Camino');
    st.saveAfterStudy = await T.stored(page);
    say('  studied in 4f8da7e (' + id2 + ' ' + kind + ' wrong, «lo usé» ' + chip + '): ' + st.saveAfterStudy);
    out.steps.push(st);
    await server.swAsked(m, 8000);
    out.oldBuild = await T.build(page);
    out.save = st.saveAfterStudy;
    out.keys = await T.keys(page);
    out.leftOn = { screen: await T.scr(page), what: 'the week path, after three builds' };
    await page.close();
  } catch (e) {
    say('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []));
    fails.push({ what: 'the chain stopped', ev: e.message });
  } finally {
    await ctx.close();
    await server.stop();
  }
  out.problems = problems;
  out.fails = fails;
  out.log = lines;
  console.log('written ' + T.put('chain-learner.json', out) + ' | ' + (fails.length ? fails.length + ' FAILED' : 'made'));
  process.exit(fails.length ? 1 : 0);
}

/* ---------- nothing stored but the saved progress: no worker, no store, no HTTP cache ---------- */
async function bare() {
  const L = JSON.parse(fs.readFileSync(path.join(T.OUT, commit + '-learner.json'), 'utf8'));
  const seenByOld = (JSON.parse(fs.readFileSync(path.join(T.OUT, commit + '-pw.json'), 'utf8')).oldViews) || {};
  const work = path.join(home, 'work-bare');
  T.copy(profile, work);
  const server = await T.serve();
  server.use('new');
  const out = { commit, browser: 'Playwright Chromium; worker, stores and HTTP cache removed first, the save kept' };
  const problems = [];
  const ctx = await T.phone(work);
  try {
    await T.spy(ctx);
    const blank = await ctx.newPage();
    await blank.goto(T.ORIGIN + '/licenses.txt');
    const cdp = await ctx.newCDPSession(blank);
    await cdp.send('Storage.clearDataForOrigin', { origin: T.ORIGIN, storageTypes: 'service_workers,cache_storage' });
    await cdp.send('Network.clearBrowserCache');
    out.phone = await blank.evaluate(async (k) => ({ save: localStorage.getItem(k), stores: await caches.keys(), workers: (await navigator.serviceWorker.getRegistrations()).length }), T.KEY);
    await blank.close();
    claim(out.phone.save === L.save && out.phone.stores.length === 0 && out.phone.workers === 0, 'bare: the phone holds the save to the letter and no worker or store', { stores: out.phone.stores, workers: out.phone.workers });
    let page = await ctx.newPage();
    page.on('pageerror', (e) => problems.push('pageerror ' + String(e).slice(0, 200)));
    page.on('console', (m) => { if (m.type() === 'error') problems.push('console ' + m.text().slice(0, 200)); });
    const m = server.mark();
    await page.goto(T.ADDR);
    await T.up(page);
    out.first = { build: await T.build(page), screen: await T.scr(page) };
    if (out.first.screen === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.opened = { screen: await T.scr(page), boxes: await T.boxes(page), writes: await T.writes(page), same: (await T.stored(page)) === L.save };
    say('bare: ' + out.first.build + ' on ' + out.first.screen + ' then ' + out.opened.screen + '; writes ' + J(out.opened.writes) + '; save to the letter ' + out.opened.same);
    claim(out.first.build === T.NEWBUILD && out.opened.screen === 'Main' && !out.opened.boxes.length, 'bare: the new build opens this learner on the week path, no error box', out);
    claim(out.opened.writes.length === 0 && out.opened.same, 'bare: no write by opening, the save is the old build\'s to the letter', out.opened.writes);
    out.newViews = await views(page);
    for (const k of ['sealed', 'testDone', 'inNotebook', 'sessions', 'areas']) claim(J(seenByOld[k]) === J(out.newViews[k]), 'bare: the new build shows the same ' + k + ' as the old build showed today', { old: seenByOld[k], new: out.newViews[k] });
    claim((await T.writes(page)).length === 0 && (await T.stored(page)) === L.save, 'bare: after the four tabs still no write');
    await server.quiet(2000);
    let cs = null;
    for (let i = 0; i < 40; i++) { cs = judge(await page.evaluate(cacheState)); if (cs.reg && cs.reg.active === 'activated' && cs.names.length === 1 && Object.keys(cs.counts[cs.names[0]]).length) break; await page.waitForTimeout(250); }
    out.store = cs;
    say('bare: stores ' + J(cs.names) + ' ' + J(cs.counts) + ' registration ' + J(cs.reg) + '; ' + server.lines(m).length + ' requests');
    claim(cs.names.length === 1 && cs.names[0] === 'epua:/:' + T.NEWVER && cs.counts[cs.names[0]].oldOnly.length === 0 && cs.counts[cs.names[0]].unknown.length === 0, 'bare: the new build stored its own offline copy (one store, no old or unknown file)', cs.counts);
    await page.close();
    server.s.dead = true;
    page = await ctx.newPage();
    await page.goto(T.ADDR).catch(() => {});
    await T.up(page, 8000).catch(() => {});
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    out.offline = { build: await T.build(page), screen: await T.scr(page), boxes: await T.boxes(page) };
    claim(out.offline.build === T.NEWBUILD && out.offline.screen === 'Main' && !out.offline.boxes.length, 'bare: with no connection the app opens on the week path', out.offline);
    server.s.dead = false;
    out.problems = problems;
    claim(problems.length === 0, 'bare: no page error or console error before going offline', problems.slice(0, 5));
  } catch (e) {
    say('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []));
    fails.push({ what: 'the run stopped', ev: e.message });
  } finally {
    await ctx.close().catch(() => {});
    await server.stop();
  }
  fs.rmSync(work, { recursive: true, force: true });
  out.fails = fails;
  out.log = lines;
  console.log('written ' + T.put(commit + '-bare.json', out) + ' | ' + (fails.length ? fails.length + ' FAILED' : 'all claims hold'));
  process.exit(fails.length ? 1 : 0);
}

({ make, pw, raw, chain, bare })[mode]().catch((e) => { console.error('FAILED', e, e.controls || ''); process.exit(2); });
