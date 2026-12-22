// Head 5: the progress code between an old build and the new one.
//   1. the code that the OLD build made of its tapped learner (out/<commit>-old.json, made by window.gnApp.exportProgress()
//      at the end of the learner's study) is pasted into a fresh copy of the NEW build, on its goal screen;
//   2. the code that the NEW build makes of that same learner is pasted into a fresh copy of the OLD build.
// usage: node codes.js <commit>
// Writes out/<commit>-codes.json. Exit 1 when the new build does not take the old code whole, or when an old build is
// harmed by the new code (takes it and loses part of it without saying so); 0 otherwise.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const L = require('./lib.js');

const commit = process.argv[2];
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + '-old.json'), 'utf8'));
const T0 = Date.now();
const lines = [];
const note = (s) => { const l = '+' + String(Math.round((Date.now() - T0) / 100) / 10).padStart(6) + 's ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 700) : '')); };
const J = (x) => JSON.stringify(x);
const decode = (code) => { try { return JSON.parse(Buffer.from(String(code).replace(/^EPUA1:/, ''), 'base64').toString('utf8')); } catch (e) { return null; } };

/* a fresh phone opens a build on its goal screen and pastes a code there, by the screen; what it says and stores */
async function paste(server, folder, code, label) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'epua-code-'));
  server.setDir(folder);
  const problems = [];
  const ctx = await L.openPhone(profile);
  const out = { label };
  try {
    const page = await L.newPage(ctx, label, problems, {});
    await page.goto(L.BASE);
    await L.ready(page);
    out.build = await page.evaluate(() => window.__gnBuild);
    out.firstScreen = await L.screenOf(page);
    /* the install page of a Safari tab may offer the paste itself; the goal screen does */
    if (out.firstScreen === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
    out.screen = await L.screenOf(page);
    const opener = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button, #gn-stage a')].filter((e) => e.getBoundingClientRect().width > 0 && /progreso|código/i.test(e.textContent))[0]; return b ? b.textContent.trim() : null; });
    out.opener = opener;
    if (opener) {
      await L.tap(page, L.exact(opener), 600);
      const box = page.locator('#gn-stage textarea:not([readonly])').first();
      await box.fill(code);
      await page.waitForTimeout(300);
      out.sheet = (await L.text(page)).slice(-420);
      const use = await page.evaluate(() => { const b = [...document.querySelectorAll('#gn-stage button')].filter((e) => e.getBoundingClientRect().width > 0 && /Usar est/i.test(e.textContent))[0]; return b ? b.textContent.trim() : null; });
      out.useButton = use;
      await L.tap(page, L.exact(use), 1200);
      out.byScreen = true;
    } else {
      out.byScreen = false;
      out.fn = await page.evaluate((c) => window.gnApp.importProgress(c), code);
      await page.waitForTimeout(1200);
    }
    out.after = { screen: await L.screenOf(page), text: (await L.text(page)).slice(0, 500), tail: (await L.text(page)).slice(-300), alerts: await page.evaluate(() => [...document.querySelectorAll('[role="alert"], [aria-live]')].map((e) => (e.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean)), all: (await L.allText(page)).slice(0, 700) };
    out.save = await L.raw(page);
    out.keys = Object.keys(await L.storage(page));
    out.read = await L.readState(page);
    out.health = await L.health(page);
    /* the function itself, asked a second time (what it answers to this code) */
    out.fnAnswer = await page.evaluate((c) => { try { return window.gnApp.importProgress(c); } catch (e) { return 'THROWS ' + e; } }, code);
    await page.waitForTimeout(600);
    out.saveAfterFn = await L.raw(page);
    out.codeHere = await page.evaluate(() => { try { return window.gnApp.exportProgress(); } catch (e) { return null; } });
    out.problems = problems;
    await page.close();
  } finally {
    await ctx.close();
    fs.rmSync(profile, { recursive: true, force: true });
  }
  return out;
}
function compare(a, b) {
  const out = { same: [], changed: [], dropped: [], added: [] };
  Object.keys(a).forEach((k) => { if (!(k in b)) out.dropped.push({ key: k, was: a[k] }); else if (J(a[k]) === J(b[k])) out.same.push(k); else out.changed.push({ key: k, was: a[k], now: b[k] }); });
  Object.keys(b).forEach((k) => { if (!(k in a)) out.added.push({ key: k, now: b[k] }); });
  return out;
}

(async () => {
  const server = await L.startServer({ cache: 'no-cache' });
  const res = { commit, oldCodeLength: old.code.length, oldCodeHolds: Object.keys(decode(old.code) || {}) };
  note(`the code the old build ${old.oldBuild} made: ${old.code.length} characters, fields ${res.oldCodeHolds.join(',')}`);
  const oldSave = JSON.parse(old.save);
  const inCode = decode(old.code);
  /* the old build's code against its own save: what the code leaves out */
  res.oldCodeAgainstSave = compare(oldSave, inCode || {});
  note('the old code against the old save: dropped ' + J(res.oldCodeAgainstSave.dropped.map((d) => d.key)) + ' changed ' + J(res.oldCodeAgainstSave.changed.map((d) => d.key)));

  // ---- 1. the new build takes the old build's code ----
  const a = await paste(server, 'new', old.code, 'new build, old code');
  res.newTakesOld = a;
  note(`the new build (${a.build}) on ${a.screen}: «${a.opener}» → «${a.useButton}»; then on ${a.after.screen}: ${a.after.text.slice(0, 160)}`);
  note('what it says: ' + J(a.after.alerts) + ' | all: ' + a.after.all.slice(0, 200));
  if (!a.save) finding('NEW-REFUSES-OLD-CODE', 'the new build did not take the code the old build made', { after: a.after.text.slice(0, 200), fn: a.fn });
  else {
    const S = JSON.parse(a.save);
    res.newTakesOld.against = compare(inCode, S);
    note(`stored after the paste: form ${S.v}, course ${J(S.course)}, born ${S.born}; against the code: same ${res.newTakesOld.against.same.join(',')} | changed ${J(res.newTakesOld.against.changed).slice(0, 1200)} | dropped ${J(res.newTakesOld.against.dropped)} | added ${J(res.newTakesOld.against.added.map((x) => x.key))}`);
    if (a.after.screen !== 'Main' || a.health.errors.length) finding('NEW-OLD-CODE-OPENS-WRONG', 'after the paste the new build is not on a sound week path', a.after);
    if (res.newTakesOld.against.dropped.length) finding('NEW-DROPS-FROM-OLD-CODE', 'a field of the old code is not in what the new build stored', res.newTakesOld.against.dropped);
    const lost = res.newTakesOld.against.changed.filter((c) => !['v', 'tp', 'cur', 'exams', 'set'].includes(c.key));
    if (lost.length) finding('NEW-CHANGES-OLD-CODE', 'a field of the old code is stored differently by the new build', lost);
    if (a.problems.length) finding('NEW-OLD-CODE-CONSOLE', 'console or page errors while the new build took the old code', a.problems.slice(0, 6));
  }
  const newCode = a.codeHere;
  res.newCodeLength = newCode ? newCode.length : 0;
  res.newCodeHolds = decode(newCode);
  note(`the code the new build makes of that learner: ${res.newCodeLength} characters; it says form ${res.newCodeHolds && res.newCodeHolds.v}, course ${J(res.newCodeHolds && res.newCodeHolds.course)}; fields ${Object.keys(res.newCodeHolds || {}).join(',')}`);

  // ---- 2. the old build is given the new build's code ----
  const b = await paste(server, commit, newCode, 'old build, new code');
  res.oldGetsNew = b;
  note(`the old build (${b.build}) on ${b.screen}: «${b.opener}» → «${b.useButton}»; then on ${b.after.screen}: …${b.after.tail}`);
  note('what it says: ' + J(b.after.alerts) + '; importProgress() answers ' + b.fnAnswer + '; stored: ' + (b.save ? b.save.slice(0, 120) : 'nothing') + '; after the function: ' + (b.saveAfterFn ? b.saveAfterFn.slice(0, 80) : 'nothing'));
  if (b.save || b.saveAfterFn) {
    const S = JSON.parse(b.saveAfterFn || b.save);
    res.oldGetsNew.against = compare(res.newCodeHolds, S);
    finding('OLD-TAKES-NEW-CODE', 'the old build took the new build\'s code: it stored form ' + S.v + ' and left out what it does not know, without a word', { dropped: res.oldGetsNew.against.dropped.map((d) => d.key), changed: res.oldGetsNew.against.changed.map((d) => d.key), says: b.after.alerts });
  }
  /* strict: the old build refuses the code and blames the code (it tells the learner to copy it again, which can never
     work: the code is whole, the old build cannot read form 2) */
  if (process.argv.includes('strict') && !b.save && !b.saveAfterFn && /Copialo de nuevo|no sirve/.test(J(b.after.alerts))) finding('OLD-BLAMES-NEW-CODE', 'the old build refuses the new build\'s code and tells the learner to copy it again', { says: b.after.alerts, build: b.build });
  if (b.problems.length) note('problems in the old build: ' + J(b.problems));
  await server.close();
  res.findings = findings;
  res.log = lines;
  const f = L.writeOut(commit + (process.argv.includes('strict') ? '-codes-strict.json' : '-codes.json'), res);
  console.log('written ' + f + '; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e, e.controls || ''); process.exit(2); });
