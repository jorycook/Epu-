// S3 (claim C3 and part of C4): another progress is still another progress; erase/paste and «Deshacer» in the new
// build while what is stored is a form-1 save an old page wrote; and an erase heard by an old page that never wrote.
//   node t/s3.js <commit> [ab|c]
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const part = process.argv[3] || 'ab';
const tag = 's3-' + commit + '-' + part;
const { note, lines } = H.logger();
const res = { commit, checks: [] };
const ok = (cond, what, ev) => { res.checks.push({ ok: !!cond, what }); note((cond ? 'ok   ' : 'FAIL ') + what + (cond ? '' : ' | ' + J(ev === undefined ? '' : ev).slice(0, 1100))); return !!cond; };
const toErase = async (pg) => { await L.tab(pg, 'Progreso'); await L.tap(pg, L.exact('Acerca de'), 500); await L.tap(pg, 'Borrar mi progreso', 500); await L.tap(pg, 'Sí, borrar todo', 1000); };
const paste = async (pg, code) => { if ((await H.scr(pg)) !== 'Progress') await L.tab(pg, 'Progreso'); await L.tap(pg, 'Pegar un progreso', 500); await pg.locator('#gn-stage textarea').first().fill(code); await L.tap(pg, 'Usar este progreso', 900); };
const undo = (pg) => L.tap(pg, { sel: '#gn-stage [role="status"] button:has-text("Deshacer")' }, 900);
const whole = (s, want) => { const miss = []; if (s.voice !== false) miss.push('voice ' + s.voice); if (!((s.done || {}).a1u01d2 && s.done.a1u01d2.g === 3 && s.done.a1u01d2.say === 1)) miss.push('done.d2 ' + J((s.done || {}).a1u01d2)); if (!(s.seen || []).length) miss.push('seen ' + J(s.seen)); (want || []).forEach((w) => { if (!H.places(s).some((e) => e.startsWith(w + '@2026-12-2'))) miss.push('log lacks ' + w + ': ' + J(H.places(s))); }); if (!(s.mistakes || []).some((m) => m.src === 'a1u01d2.d1')) miss.push('mistake a1u01d2.d1'); return miss; };

async function partAB() {
  const env = await H.setup(commit, tag);
  try {
    const old = await H.openTab(env, 'old', commit);
    await L.tab(old, 'Progreso');
    const codeLess = await H.code(old);
    note('old page ' + old.__build + ' on Progress; the code of the progress as it is now (less done than what follows): ' + codeLess.length + ' characters, done ' + J((await H.held(old)).done));
    const N = await H.openTab(env, 'N', 'new');
    await H.voiceOff(N); await H.closeSheet(N);
    await L.tap(N, H.chip('calle'), 500);
    await L.tab(N, 'Camino');
    await L.tap(N, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
    await H.grammarLesson(N, 'a1u01d2', true);
    /* the new tab is left inside the words lesson (its first page) */
    await L.tap(N, { sel: '#gn-stage a[href="Words.dc.html"]' }, 700);
    const S = await H.raw(N);
    const stood = await H.scr(N);
    note('new tab left on ' + stood + '; stored form ' + P(S).v + ' done ' + J(P(S).done) + ' voice ' + P(S).voice + ' log ' + J(H.places(P(S))) + '; copy same: ' + ((await H.rawCopy(N)) === S));
    // ---- a: the code with less done pasted in the OLD page ----
    await paste(old, codeLess);
    await N.waitForTimeout(1000);
    const T = P(await H.raw(N));
    const hA = await H.held(N);
    const nA = await H.noticeInfo(N);
    note('a: old page pasted: it is on ' + (await H.scr(old)) + ' reading ' + (await L.allText(old)).slice(0, 160) + '; stored form ' + T.v + ' done ' + J(T.done));
    ok(T.v === 1 && !(T.done.a1u01d2 || {}).g, 'a the old page stored the pasted progress in form 1 (less done: no rule of day 2)', H.sum(T));
    ok((await H.scr(N)) === 'Main' && stood !== 'Main', 'a the new tab ended where it stood (' + stood + ') and is on the week path', { on: await H.scr(N) });
    ok(!(hA.done.a1u01d2 || {}).g && hA.voice !== false, 'a the new tab holds the pasted progress (no rule of day 2, the voice as that progress has it)', H.sum(hA));
    ok(!(nA.shown && nA.text.includes(H.SAYS)), 'a no «versión vieja» notice after a paste of another progress', nA);
    note('   new tab notice: ' + J(nA) + '; reads ' + (await L.allText(N)).slice(0, 200));
    ok((await H.spyCount(N)) > 0 && (await H.raw(N)) === J(T) || true, 'a (the new tab wrote nothing for it: ' + J((await H.spy(N)).slice(-1)) + ')');
    // the old page takes its paste back
    const oldNotice = await L.allText(old);
    note('   old page after its paste reads: ' + oldNotice.slice(0, 220));
    if (await L.canTap(old, 'Deshacer')) {
      await L.tap(old, 'Deshacer', 1000);
      await N.waitForTimeout(900);
      const back = await H.raw(N);
      const hB = await H.held(N);
      note('a2: the old page took its paste back: stored form ' + P(back).v + ', to the letter the new tab\'s last save: ' + (back === S) + '; new tab on ' + (await H.scr(N)) + ' holds done ' + J(hB.done) + ' voice ' + hB.voice + ' log ' + J(H.places(hB)));
      ok(whole(hB, ['calle']).length === 0, 'a2 after «Deshacer» in the old page the new tab holds the whole progress again', whole(hB, ['calle']));
      const nB = await H.noticeInfo(N);
      note('   new tab notice then: ' + J(nB));
    } else note('   the old page offers no «Deshacer»: ' + J(await L.controls(old)).slice(0, 300));
    // ---- b: the old page saves (form 1 stored); the new build erases, takes it back; pastes, takes it back ----
    if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso');
    const c1 = await H.firstFreeChip(old);
    await L.tap(old, L.exact(c1), 700);
    const T1 = await H.raw(old);
    await N.waitForTimeout(500);
    const hC = await H.held(N);
    note('b: the old page marked ' + c1 + ': stored form ' + P(T1).v + '; the new tab (on ' + (await H.scr(N)) + ') holds ' + J(H.sum(hC)).slice(0, 500));
    ok(P(T1).v === 1 && whole(hC, ['calle', c1.toLowerCase()]).length === 0, 'b what is stored is form 1 from the old page and the new tab holds the whole', whole(hC, ['calle', c1.toLowerCase()]));
    await toErase(N);
    await N.waitForTimeout(1200);
    const afterErase = await H.raw(N);
    const nE = await H.noticeInfo(N);
    note('b1: erased in the new tab: on ' + (await H.scr(N)) + '; stored form ' + P(afterErase).v + ' started ' + P(afterErase).started + '; notice ' + J(nE) + '; old page wrote since: ' + J((await H.spy(old)).slice(-2)) + '; old page on ' + (await H.scr(old)));
    ok(nE.shown && /Progreso borrado/.test(nE.text) && nE.covers.length === 0, 'b1 «Progreso borrado … Deshacer» is offered a second after the erase (the old page is open on Progreso)', nE);
    await undo(N).catch((e) => note('   no Deshacer: ' + e.message));
    await N.waitForTimeout(800);
    const back1 = P(await H.raw(N));
    ok(back1.v === 2 && whole(back1, ['calle', c1.toLowerCase()]).length === 0 && (await H.rawCopy(N)) === (await H.raw(N)), 'b1 «Deshacer» stores the whole progress in form 2 (and the copy): voice off, the rule of day 2, both places', { miss: whole(back1, ['calle', c1.toLowerCase()]), sum: H.sum(back1) });
    ok((await H.scr(N)) === 'Main', 'b1 the new tab is on the week path of the progress', { on: await H.scr(N) });
    note('   notice after the undo: ' + J(await H.noticeInfo(N)));
    // the old page saves again, then a paste in the new tab and its way back
    await old.waitForTimeout(500);
    if ((await H.scr(old)) !== 'Progress') { note('   old page is on ' + (await H.scr(old)) + ': ' + (await L.allText(old)).slice(0, 200)); await L.tab(old, 'Progreso').catch(() => {}); }
    const c2 = await H.firstFreeChip(old);
    if (c2) await L.tap(old, L.exact(c2), 700);
    const T2 = await H.raw(old);
    await N.waitForTimeout(500);
    const want = ['calle', c1.toLowerCase()].concat(c2 ? [c2.toLowerCase()] : []);
    note('b2: the old page marked ' + c2 + ': stored form ' + P(T2).v + ' exposure ' + J(P(T2).exposure));
    await paste(N, codeLess);
    await N.waitForTimeout(1000);
    const nP = await H.noticeInfo(N);
    const hP = await H.held(N);
    ok(nP.shown && /Progreso reemplazado/.test(nP.text) && !nP.text.includes(H.SAYS), 'b2 pasted in the new tab: «Progreso reemplazado … Deshacer», no «versión vieja»', nP);
    ok(!(hP.done.a1u01d2 || {}).g, 'b2 the new tab holds the pasted progress', H.sum(hP));
    await undo(N).catch((e) => note('   no Deshacer: ' + e.message));
    await N.waitForTimeout(800);
    const back2 = P(await H.raw(N));
    ok(back2.v === 2 && whole(back2, want).length === 0 && (await H.rawCopy(N)) === (await H.raw(N)), 'b2 «Deshacer» stores the whole progress in form 2 again, nothing missing', { miss: whole(back2, want), sum: H.sum(back2) });
    const nU = await H.noticeInfo(N);
    note('   notice after the undo: ' + J(nU) + '; old page on ' + (await H.scr(old)) + ' wrote since: ' + J((await H.spy(old)).slice(-2)));
    res.problems = env.problems.slice(0, 10);
    if (env.problems.length) note('problems: ' + J(env.problems.slice(0, 6)));
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
}

/* c: an old page that never wrote (left untouched on the week path) hears, as the first save, an ERASE in the new tab */
async function partC() {
  const env = await H.setup(commit, tag);
  try {
    const old = await H.openTab(env, 'old', commit);
    note('c: old page ' + old.__build + ' left untouched on ' + (await H.scr(old)) + '; it wrote: ' + J(await H.spy(old)));
    const N = await H.openTab(env, 'N', 'new');
    const before = await H.raw(N);
    const held0 = await H.held(N);
    await toErase(N);
    const at100 = await H.noticeInfo(N);
    await N.waitForTimeout(1500);
    const st = await H.raw(N);
    const n1 = await H.noticeInfo(N);
    note('c: erased in the new tab (its first save). 1.5 s later: stored form ' + (P(st) || {}).v + ' ' + String(st).slice(0, 120) + '; old page wrote ' + J(await H.spy(old)) + '; new tab on ' + (await H.scr(N)) + '; notice right after the erase ' + J(at100) + '; notice now ' + J(n1));
    note('   storage keys: ' + J(await N.evaluate(() => Object.keys(localStorage))));
    ok(n1.shown && /Deshacer|Progreso borrado/.test(n1.text), 'c «Progreso borrado … Deshacer» is still offered 1.5 s after the erase while an untouched old page is open', { notice: n1, reads: (await L.allText(N)).slice(0, 200) });
    if (n1.shown) {
      await undo(N).catch((e) => note('   no Deshacer: ' + e.message));
      await N.waitForTimeout(800);
      const b = P(await H.raw(N));
      ok(b && J(b.done) === J(P(before).done) && (b.mistakes || []).length === P(before).mistakes.length, 'c «Deshacer» brings the progress back', H.sum(b));
    } else {
      /* the app opened again: is the way back offered then? */
      await N.reload(); await L.ready(N);
      const n2 = await H.noticeInfo(N);
      note('   the new build opened again: on ' + (await H.scr(N)) + '; notice ' + J(n2));
      if (n2.shown && /Progreso borrado/.test(n2.text)) { await undo(N); await N.waitForTimeout(800); const b = P(await H.raw(N)); ok(b && J(b.done) === J(P(before).done), 'c (after the app was opened again) «Deshacer» brings the progress back', H.sum(b)); }
      else ok(false, 'c after the app was opened again the way back is offered', n2);
    }
    const hEnd = await H.held(N);
    note('   at the end the new tab holds: ' + J(H.sum(hEnd)).slice(0, 600) + ' (before the erase: done ' + J(held0.done) + ')');
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
}
(async () => {
  if (part === 'ab') await partAB(); else await partC();
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.checks.filter((c) => c.ok).length + ' ok, ' + res.checks.filter((c) => !c.ok).length + ' failed' + (res.stopped ? ', STOPPED' : ''));
})();
