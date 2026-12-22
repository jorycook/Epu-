// E0: what the old pages know (read-only evaluation) and how the new build's screens are laid out.
// node t/e0-probe.js <commit>
'use strict';
const H = require('./h.js');
const { L, J } = H;
const commit = process.argv[2] || 'd0aaaa3';
const { note, lines } = H.logger();
(async () => {
  const env = await H.setup(commit, 'e0-' + commit);
  try {
    const old = await H.openTab(env, 'old', commit);
    note('old build ' + old.__build + ' on ' + (await H.scr(old)) + '; stored: ' + J(H.sum(H.P(await H.raw(old)))));
    const know = await old.evaluate(() => {
      const C = window.gnCourse;
      const ids = ['a1u01d1', 'a1u04d1', 'a1u04t', 'a1u05d1', 'a1u05t', 'a1u06d1', 'a1u06t', 'a1u08d1', 'a2u01d1'];
      const out = { sessions: {}, items: {}, units: null, mini: null };
      ids.forEach((id) => { try { const s = C.session(id); out.sessions[id] = s ? (s.kind || 'yes') : null; } catch (e) { out.sessions[id] = 'ERR ' + e.message; } });
      ['a1u05d1.d1', 'a1u05t.1', 'a1u06d1.d1', 'a1u04d1.d1', 'a1u02d1.d1'].forEach((id) => { try { out.items[id] = !!C.item(id); } catch (e) { out.items[id] = 'ERR'; } });
      try { out.written = C.written('A1'); } catch (e) { out.written = 'ERR ' + e.message; }
      try { out.mini = C.mini ? J(C.mini('a1m1')) : 'no C.mini'; } catch (e) { out.mini = 'ERR ' + e.message; }
      return out;
      function J(x) { return JSON.stringify(x).slice(0, 200); }
    });
    note('old page knows: ' + J(know));
    note('old Main reads: ' + (await L.text(old)).slice(0, 500));
    note('old Main controls: ' + J(await L.controls(old)));
    await L.tab(old, 'Progreso');
    note('old Progreso reads: ' + (await L.text(old)).slice(0, 900));
    note('old Progreso controls: ' + J(await L.controls(old)));
    note('old Progreso chips: ' + J(await H.chips(old)));
    await L.tab(old, 'Cuaderno');
    note('old Cuaderno reads: ' + (await L.text(old)).slice(0, 500));
    note('old Cuaderno controls: ' + J(await L.controls(old)));
    note('old page wrote by being looked at: ' + J(await H.spy(old)));
    const before = await H.raw(old);
    // the new build
    const nw = await H.openTab(env, 'new', 'new');
    note('new build ' + nw.__build + ' on ' + (await H.scr(nw)) + '; stored text untouched by its opening: ' + ((await H.raw(nw)) === before) + '; notice: ' + (await H.notice(nw)));
    const C2 = await nw.evaluate(() => {
      const C = window.gnCourse;
      const out = {};
      try { out.written = C.written('A1'); } catch (e) {}
      try { out.u5 = { days: C.unit(5).days, test: (C.unit(5).test || []).slice(0, 3) }; } catch (e) { out.u5 = 'ERR ' + e.message; }
      try { out.u6 = { days: C.unit(6).days, test: (C.unit(6).test || []).slice(0, 3) }; } catch (e) { out.u6 = 'ERR ' + e.message; }
      try { out.mini = JSON.stringify(C.mini('a1m1')).slice(0, 400); } catch (e) { out.mini = 'ERR ' + e.message; }
      try { out.unitKeys = Object.keys(C.unit(1)); } catch (e) {}
      try { out.sess = ['a1u05d1', 'a1u05t', 'a1m1'].map((id) => JSON.stringify(C.session(id)).slice(0, 200)); } catch (e) { out.sess = 'ERR ' + e.message; }
      out.app = Object.keys(window.gnApp || {});
      return out;
    });
    note('new course: ' + J(C2));
    note('new Main reads: ' + (await L.allText(nw)).slice(0, 700));
    note('new Main controls: ' + J(await L.controls(nw)));
    note('new Main labels: ' + J(await nw.evaluate(() => [...document.querySelectorAll('#gn-stage [aria-label]')].map((e) => e.tagName + ':' + e.getAttribute('aria-label') + (e.getAttribute('href') ? '->' + e.getAttribute('href') : '')))));
    await L.tab(nw, 'Progreso');
    note('new Progreso reads: ' + (await L.text(nw)).slice(0, 1200));
    note('new Progreso controls: ' + J(await L.controls(nw)));
    note('new Progreso chips: ' + J(await H.chips(nw)));
    await L.tab(nw, 'Examen');
    note('new Examen reads: ' + (await L.text(nw)).slice(0, 900));
    note('new Examen controls: ' + J(await L.controls(nw)));
    await L.tab(nw, 'Cuaderno');
    note('new Cuaderno reads: ' + (await L.text(nw)).slice(0, 600));
    note('new Cuaderno controls: ' + J(await L.controls(nw)));
    await L.tab(nw, 'Camino');
    await L.tap(nw, { sel: '#gn-stage a[aria-label^="Nivel A1"]' }, 700).catch((e) => note('no level link: ' + e.message));
    note('new ' + (await H.scr(nw)) + ' reads: ' + (await L.text(nw)).slice(0, 900));
    note('new Levels labels: ' + J(await nw.evaluate(() => [...document.querySelectorAll('#gn-stage a, #gn-stage button')].map((e) => (e.getAttribute('aria-label') || e.textContent.trim().slice(0, 40)) + (e.getAttribute('href') ? '->' + e.getAttribute('href') : '')).slice(0, 80))));
    note('new tab wrote by looking: ' + J(await H.spy(nw)) + '; stored same: ' + ((await H.raw(nw)) === before));
    note('problems: ' + J(env.problems.slice(0, 6)));
  } catch (e) { note('STOPPED ' + (e.stack || e) + ' ' + J(e.controls || [])); }
  await env.close();
  H.save('e0-' + commit + '.log', lines.join('\n'));
})();
