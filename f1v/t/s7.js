// S7 (claim C7): two tabs of the NEW build alone (no old page). The build is EPUA_NEW; run it with dist-land and with docs.
//   EPUA_NEW=<dir> node t/s7.js <label>
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const label = process.argv[2] || 'land';
const tag = 's7-' + label;
const { note, lines } = H.logger();
const res = { label, facts: {} };
const F = (k, v) => { res.facts[k] = v; note(k + ': ' + J(v)); };
(async () => {
  const env = await H.setup('new', tag, { fresh: true });
  try {
    await env.ctx.addInitScript(() => { if (/deaf/.test(window.name || '') || /[?&]deaf/.test(location.search)) window.addEventListener('storage', (e) => e.stopImmediatePropagation(), true); });
    const A = await H.openTab(env, 'A', 'new');
    F('build', A.__build);
    await L.tap(A, 'hablar con mi familia', 300); await L.tap(A, L.exact('casa'), 300); await L.tap(A, 'Siguiente', 600); await L.tap(A, 'Empezar en A1', 600); await L.tap(A, 'Tejé el primer hilo', 900);
    await L.tap(A, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
    const B = await H.openTab(env, 'B', 'new');
    F('B opened: wrote', (await H.spy(B)).length);
    await L.tab(A, 'Progreso'); await L.tab(B, 'Progreso');
    // 1: what one saves the other takes
    await L.tap(A, H.chip('calle'), 700);
    F('1 A marked calle; B (on Progreso, untouched) shows', await H.chips(B));
    F('1 B wrote for it', (await H.spy(B)).length);
    // 3: taps in both at the same moment
    const both = await Promise.all([L.control(A, H.chip('familia')).tap().then(() => 1), L.control(B, H.chip('trabajo')).tap().then(() => 1)]);
    await A.waitForTimeout(900);
    const wA = (await H.spy(A)).filter((w) => w.k === 'epua.v1:/').slice(-1)[0]; const wB = (await H.spy(B)).filter((w) => w.k === 'epua.v1:/').slice(-1)[0];
    F('3 simultaneous taps (A familia, B trabajo): B wrote ms after A', wB && wA ? wB.t - wA.t : null);
    F('3 stored log after simultaneous taps', H.places(P(await H.raw(A))));
    F('3 A shows', await H.chips(A)); F('3 B shows', await H.chips(B));
    // 2: fast alternating saves (80 ms apart)
    const seq = [[A, 'WhatsApp'], [B, 'familia'], [A, 'trabajo'], [B, 'calle'], [A, 'familia'], [B, 'WhatsApp']];
    const before = H.places(P(await H.raw(A)));
    for (const [pg, c] of seq) { await L.control(pg, H.chip(c)).tap(); await pg.waitForTimeout(80); }
    await A.waitForTimeout(900);
    F('2 log before the alternating taps', before);
    F('2 taps (each toggles its chip in the tab it is tapped in)', seq.map(([pg, c]) => (pg === A ? 'A' : 'B') + ':' + c));
    F('2 stored log after', H.places(P(await H.raw(A))));
    F('2 A shows', await H.chips(A)); F('2 B shows', await H.chips(B));
    F('2 A holds == B holds == stored', [J(H.places(await H.held(A))) === J(H.places(await H.held(B))), J(H.places(await H.held(A))) === J(H.places(P(await H.raw(A))))]);
    // 4: a tab that was not told (deaf: a phone's frozen tab), shown again
    const C = await H.openTab(env, 'C deaf', 'new', { url: L.BASE + '?deaf' });
    await L.tab(C, 'Progreso');
    const cBefore = await H.chips(C);
    await H.voiceOff(A); await H.closeSheet(A);
    await L.tap(A, H.chip('calle'), 600);
    await C.waitForTimeout(500);
    const cDeaf = { chips: await H.chips(C), voice: (await L.controls(C)).filter((c) => /Voz/.test(c))[0] };
    await H.hide(C); await C.waitForTimeout(100); await H.show(C); await C.waitForTimeout(700);
    F('4 the deaf tab before / while deaf / shown again', { before: cBefore, deaf: cDeaf, shown: { chips: await H.chips(C), voice: (await L.controls(C)).filter((c) => /Voz/.test(c))[0] }, storedLog: H.places(P(await H.raw(A))), wroteByLooking: (await H.spy(C)).length });
    // 5: an erase in one ends the others
    await L.tab(B, 'Camino'); await L.tap(B, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 700).catch((e) => note('B: ' + e.message));
    const bStood = await H.scr(B);
    await L.tab(A, 'Progreso'); await L.tap(A, L.exact('Acerca de'), 500); await L.tap(A, 'Borrar mi progreso', 500); await L.tap(A, 'Sí, borrar todo', 1000);
    await B.waitForTimeout(800);
    await H.hide(C); await H.show(C); await C.waitForTimeout(700);
    F('5 erase in A: A on / B on (it stood on ' + bStood + ') / deaf C shown again on', [await H.scr(A), await H.scr(B), await H.scr(C)]);
    F('5 notices A / B', [(await H.noticeInfo(A)).text || null, (await H.noticeInfo(B)).text || null]);
    await L.tap(A, { sel: '#gn-stage [role="status"] button:has-text("Deshacer")' }, 900).catch((e) => note('A: ' + e.message));
    await B.waitForTimeout(800);
    F('5 «Deshacer» in A: A on / B on; stored log; voice', [await H.scr(A), await H.scr(B), H.places(P(await H.raw(A))), P(await H.raw(A)).voice]);
    F('problems', env.problems.slice(0, 5));
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + (res.stopped ? ' STOPPED' : ' done'));
})();
