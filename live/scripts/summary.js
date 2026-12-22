// Reads the outputs of the other scripts (out/*.json) and prints, per build, what each of them established.
// It runs no browser; it is a reading aid for the notes and the report. usage: node summary.js
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./lib.js');
const J = (x) => JSON.stringify(x);
const read = (n) => { try { return JSON.parse(fs.readFileSync(path.join(L.OUT, n), 'utf8')); } catch (e) { return null; } };
const ids = (r) => (r && r.findings ? (r.findings.length ? r.findings.map((f) => f.id).join(',') : 'none') : 'NOT RUN');
const out = {};
for (const c of Object.keys(L.BUILDS)) {
  const o = {};
  const old = read(c + '-old.json');
  const S = old ? JSON.parse(old.save) : {};
  o.learner = old ? { saveLength: old.save.length, form: S.v, fields: Object.keys(S).join(','), keys: Object.keys(old.storage || {}), codeLength: (old.code || '').length, days: Object.keys(S.done || {}), test: S.tests && S.tests.a1u01t ? S.tests.a1u01t.score + '/' + S.tests.a1u01t.of : null, mistakes: (S.mistakes || []).length, typed: (S.typed || []).length, exam: S.exams && S.exams.A1 ? S.exams.A1.done : null, plan: S.plan } : 'NOT MADE';
  const pw = read(c + '-update-pw.json');
  if (pw) {
    const h2 = pw.head2 || {};
    const cmp = (h2.firstChange || {}).against || h2.written || {};
    o.pw = {
      findings: ids(pw), openings: pw.onNewAfterOpenings, seconds: pw.secondsToNew, requests: (pw.openings[0] || {}).requests ? pw.openings[0].requests.length : null,
      conditional: ((pw.openings[0] || {}).requests || []).filter((x) => /conditional/.test(x)).length, n304: ((pw.openings[0] || {}).requests || []).filter((x) => /^304/.test(x)).length, underHash: ((pw.openings[0] || {}).requests || []).filter((x) => /\?v=|\?h=/.test(x)).length,
      screen: (pw.head1 || {}).screen, errors: ((pw.head1 || {}).health || {}).errors, problems: (pw.head1 || {}).problems,
      sameAfterOpening: h2.sameToTheLetterAfterOpening, keys: h2.keysAfterOpening, sameAfterTabs: h2.sameAfterTabs, sameAfterViews: h2.sameAfterViews,
      factsOld: h2.factsOld, factsNew: h2.factsNew,
      store: (pw.head3 || {}).judged, offline: (pw.head3 || {}).offline ? { screen: pw.head3.offline.screen, lesson: pw.head3.offline.lesson, errors: pw.head3.offline.errors } : null,
    };
    o.pwWritten = h2.written ? Object.keys(h2.written) : null;
    o.pwLog = (pw.log || []).filter((l) => /old save against the save after the first change|the new build reads the old save/.test(l)).map((l) => l.slice(0, 2600));
  } else o.pw = 'NOT RUN';
  const raw = read(c + '-update-raw.json');
  o.raw = raw ? { findings: ids(raw), openings: raw.onNewAfterOpenings, ms: raw.msToNew, store: raw.store, offline: raw.offline ? { open: raw.offline.state.screen, lesson: raw.offline.lesson.screen } : null, requests: ((raw.openings[0] || {}).requests || []).length } : 'NOT RUN';
  for (const v of ['lesson', 'slow900', 'empty', 'nocache', 'shell', 'cut12', 'homephone-shell', 'home']) {
    const r = read(c + '-' + v + '-update-raw.json');
    if (r) o['raw-' + v] = { findings: ids(r), openings: r.onNewAfterOpenings, ms: r.msToNew, kinds: (r.openings || []).map((x) => x.requestKinds), cut: r.cut ? { dropped: r.cut.dropped, build: r.cut.state.build, screen: r.cut.state.screen, caches: r.cut.state.caches, reg: r.cut.state.reg } : undefined, empty: r.empty ? { build: r.empty.state.build, screen: r.empty.state.screen, caches: r.empty.state.caches } : undefined };
  }
  const home = read(c + '-home-update-pw.json');
  if (home) o.home = { findings: ids(home), oldFirst: (home.old || {}).firstScreen, seconds: home.secondsToNew, screen: (home.head1 || {}).screen };
  const bare = read(c + '-bare.json');
  o.bare = bare ? { findings: ids(bare), first: bare.firstScreen, opens: bare.opens && bare.opens.screen, same: bare.sameAfterOpening, store: bare.store, offline: bare.offline && bare.offline.screen } : 'NOT RUN';
  const codes = read(c + '-codes.json');
  o.codes = codes ? { findings: ids(codes), oldCode: codes.oldCodeLength, newTakesOld: codes.newTakesOld && codes.newTakesOld.against ? { dropped: codes.newTakesOld.against.dropped.map((d) => d.key), changed: codes.newTakesOld.against.changed.map((d) => d.key) } : null, oldSays: codes.oldGetsNew && codes.oldGetsNew.after ? codes.oldGetsNew.after.alerts : null, oldStored: !!(codes.oldGetsNew && (codes.oldGetsNew.save || codes.oldGetsNew.saveAfterFn)) } : 'NOT RUN';
  for (const v of ['old-first', 'new-first', 'old-first-sw']) {
    const t = read(c + '-tabs-' + v + '.json');
    if (t) o['tabs-' + v] = { findings: ids(t), lost: t.lost, oldWrote: t.oldUse && t.oldUse.wrote, oldSaid: t.oldUse && t.oldUse.warnedBefore, newAfter: t.newTabAfter && t.newTabAfter.screen, writes: (t.writesAll || []).map((w) => w.by.replace('the ', '') + ' f' + w.form + (w.voice === undefined ? '' : ' voice ' + w.voice)) };
  }
  const rich = read(c + '-rich.json');
  if (rich) o.rich = { findings: ids(rich), put: rich.put, read: rich.newRead, lost: rich.lostOnReading ? Object.keys(rich.lostOnReading).map((k) => k + ':' + rich.lostOnReading[k].length).join(' ') : null, written: rich.written && { form: rich.written.form, days: rich.written.days, tests: rich.written.tests, mistakes: rich.written.mistakes, typed: rich.written.typed }, notebook: rich.oldToday && rich.newToday ? { old: [rich.oldToday.inNotebook, rich.oldToday.dueToday], new: [rich.newToday.inNotebook, rich.newToday.dueToday], size: rich.sittingSize } : null, pace: rich.pace };
  const sit = read(c + '-sitting.json');
  if (sit) o.sitting = { findings: ids(sit), old: sit.old && sit.old.card, new: sit.new && sit.new.card, goOn: sit.goOn && sit.goOn.screen };
  out[c] = o;
}
fs.writeFileSync(path.join(L.OUT, 'summary.json'), JSON.stringify(out, null, 1));
const brief = process.argv.includes('brief');
for (const c of Object.keys(out)) {
  const o = out[c];
  console.log('=== ' + c + ' (shell ' + L.BUILDS[c].shell + ', worker ' + L.BUILDS[c].version + ')');
  Object.keys(o).forEach((k) => { if (brief && /pwLog|learner/.test(k)) return; console.log('  ' + k + ': ' + J(o[k]).slice(0, brief ? 700 : 3000)); });
}
