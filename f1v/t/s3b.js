// S3b: (b) erase/«Deshacer» and paste/«Deshacer» in the NEW build while what is stored is a form-1 save an old page
// wrote over this build's (clean phone); (d) a PASTE in the new tab as the first save an untouched old page hears;
// (x) a code with MORE done pasted in the old page.
//   node t/s3b.js <commit> <b|d|x>
'use strict';
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const part = process.argv[3] || 'b';
const tag = 's3b-' + commit + '-' + part;
const { note, lines } = H.logger();
const res = { commit, checks: [] };
const ok = (cond, what, ev) => { res.checks.push({ ok: !!cond, what }); note((cond ? 'ok   ' : 'FAIL ') + what + (cond ? '' : ' | ' + J(ev === undefined ? '' : ev).slice(0, 1300))); return !!cond; };
const toErase = async (pg) => { await L.tab(pg, 'Progreso'); await L.tap(pg, L.exact('Acerca de'), 500); await L.tap(pg, 'Borrar mi progreso', 500); await L.tap(pg, 'Sí, borrar todo', 1000); };
const paste = async (pg, code) => { if ((await H.scr(pg)) !== 'Progress') await L.tab(pg, 'Progreso'); await L.tap(pg, 'Pegar un progreso', 500); await pg.locator('#gn-stage textarea').first().fill(code); await L.tap(pg, 'Usar este progreso', 900); };
const undo = (pg) => L.tap(pg, { sel: '#gn-stage [role="status"] button:has-text("Deshacer")' }, 900);
const whole = (s, want) => { const miss = []; if (s.voice !== false) miss.push('voice ' + s.voice); if (!((s.done || {}).a1u01d2 && s.done.a1u01d2.g === 3 && s.done.a1u01d2.say === 1)) miss.push('done.d2 ' + J((s.done || {}).a1u01d2)); if (!(s.seen || []).length) miss.push('seen ' + J(s.seen)); (want || []).forEach((w) => { if (H.places(s).filter((e) => e.startsWith(w + '@2026-12-2')).length !== 1) miss.push('log has ' + w + ' not once: ' + J(H.places(s))); }); if (!(s.mistakes || []).some((m) => m.src === 'a1u01d2.d1')) miss.push('mistake a1u01d2.d1'); return miss; };

async function partB(env) {
  const old = await H.openTab(env, 'old', commit);
  await L.tab(old, 'Progreso');
  const N = await H.openTab(env, 'N', 'new');
  const codeLess = await H.code(N);
  await H.voiceOff(N); await H.closeSheet(N);
  await L.tap(N, H.chip('calle'), 500);
  await L.tab(N, 'Camino');
  await L.tap(N, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
  await H.grammarLesson(N, 'a1u01d2', true);
  await L.tap(N, { aria: 'Volver al camino de la semana' }, 600);
  const c1 = await H.firstFreeChip(old);
  await L.tap(old, L.exact(c1), 700);
  await N.waitForTimeout(500);
  const T1 = await H.raw(N);
  const want = ['calle', c1.toLowerCase()];
  ok(P(T1).v === 1 && whole(await H.held(N), want).length === 0, 'b what is stored is form 1 (the old page marked ' + c1 + ') and the new tab holds the whole', { form: P(T1).v, miss: whole(await H.held(N), want) });
  await toErase(N);
  await N.waitForTimeout(1200);
  const nE = await H.noticeInfo(N);
  note('b1 erased: new tab on ' + (await H.scr(N)) + '; stored form ' + P(await H.raw(N)).v + '; notice ' + J(nE) + '; old page on ' + (await H.scr(old)) + ', its last writes ' + J((await H.spy(old)).slice(-2).map((w) => w.t)) );
  ok(nE.shown && /Progreso borrado/.test(nE.text) && nE.covers.length === 0, 'b1 «Progreso borrado … Deshacer» is offered and covers no control', nE);
  await undo(N).catch((e) => note('   no Deshacer: ' + e.message));
  await N.waitForTimeout(900);
  const back1 = P(await H.raw(N));
  ok(back1.v === 2 && whole(back1, want).length === 0 && (await H.rawCopy(N)) === (await H.raw(N)) && (await H.scr(N)) === 'Main', 'b1 «Deshacer» stores the WHOLE progress in form 2 with its copy (voice off, rule of day 2, both places once), on the week path', { miss: whole(back1, want), on: await H.scr(N), sum: H.sum(back1) });
  note('   notice after the undo: ' + J(await H.noticeInfo(N)) + '; old page on ' + (await H.scr(old)) + ': ' + (await L.allText(old)).slice(0, 140));
  await old.waitForTimeout(400);
  if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso').catch((e) => note('   old page: ' + e.message));
  const c2 = await H.firstFreeChip(old);
  if (c2) await L.tap(old, L.exact(c2), 700);
  await N.waitForTimeout(500);
  if (c2) want.push(c2.toLowerCase());
  const T2 = P(await H.raw(N));
  ok(T2.v === 1 && whole(await H.held(N), want).length === 0, 'b2 the old page marked ' + c2 + ': form 1 stored again, the new tab holds the whole', { form: T2.v, miss: whole(await H.held(N), want), exposure: T2.exposure });
  await paste(N, codeLess);
  await N.waitForTimeout(1200);
  const nP = await H.noticeInfo(N);
  ok(nP.shown && /Progreso reemplazado/.test(nP.text) && !nP.text.includes(H.SAYS) && nP.covers.length === 0, 'b2 pasted in the new tab: «Progreso reemplazado … Deshacer» (no «versión vieja»), covering no control', nP);
  ok(!((await H.held(N)).done.a1u01d2 || {}).g, 'b2 the new tab holds the pasted progress');
  await undo(N).catch((e) => note('   no Deshacer: ' + e.message));
  await N.waitForTimeout(900);
  const back2 = P(await H.raw(N));
  ok(back2.v === 2 && whole(back2, want).length === 0 && (await H.rawCopy(N)) === (await H.raw(N)), 'b2 «Deshacer» stores the WHOLE progress in form 2 with its copy, nothing missing', { miss: whole(back2, want), sum: H.sum(back2) });
  note('   notice after the undo: ' + J(await H.noticeInfo(N)));
  /* and the old page goes on after that */
  await old.waitForTimeout(400);
  if ((await H.scr(old)) !== 'Progress') await L.tab(old, 'Progreso').catch(() => {});
  const c3 = await H.firstFreeChip(old);
  if (c3) { await L.tap(old, L.exact(c3), 700); await N.waitForTimeout(500); want.push(c3.toLowerCase()); const h = await H.held(N); ok(whole(h, want).length === 0, 'b3 the old page marked ' + c3 + ' after the way back: the new tab holds the whole', { miss: whole(h, want), form: P(await H.raw(N)).v }); }
}
async function partD(env) {
  const old = await H.openTab(env, 'old', commit);
  note('d: old page ' + old.__build + ' untouched on ' + (await H.scr(old)) + '; wrote ' + J(await H.spy(old)));
  const N = await H.openTab(env, 'N', 'new');
  const code = await H.code(N);
  const before = await H.raw(N);
  await paste(N, code);
  await N.waitForTimeout(1500);
  const n1 = await H.noticeInfo(N);
  note('d: pasted in the new tab (its first save; the code of the progress as it was). 1.5 s later: stored form ' + P(await H.raw(N)).v + '; old page wrote ' + J(await H.spy(old)) + '; new tab on ' + (await H.scr(N)) + '; notice ' + J(n1));
  ok(n1.shown && /Progreso reemplazado/.test(n1.text), 'd «Progreso reemplazado … Deshacer» is still offered 1.5 s after a paste that an untouched old page heard', n1);
  if (n1.shown && /Deshacer/.test(n1.text)) { await undo(N); await N.waitForTimeout(800); ok((await H.raw(N)) === before, 'd «Deshacer» stores the save as it was, to the letter', { now: String(await H.raw(N)).slice(0, 200) }); note('   notice after: ' + J(await H.noticeInfo(N))); }
}
async function partX(env) {
  const old = await H.openTab(env, 'old', commit);
  await L.tab(old, 'Progreso');
  const codeMore = await H.code(old);
  const Lh = await H.held(old);
  note('x: the old page holds learner L: done ' + J(Lh.done) + ', tests ' + J(Object.keys(Lh.tests)) + ', mistakes ' + J(Lh.mistakes.map((m) => m.src)) + '; its code kept (' + codeMore.length + ' characters, form ' + Lh.v + ')');
  const N = await H.openTab(env, 'N', 'new');
  await toErase(N);
  await L.tap(N, 'hablar con mi familia', 300); await L.tap(N, L.exact('casa'), 300); await L.tap(N, 'Siguiente', 600); await L.tap(N, 'Empezar en A1', 600); await L.tap(N, 'Tejé el primer hilo', 900);
  await L.tap(N, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
  note('x: the new tab erased everything and started again: on ' + (await H.scr(N)) + '; stored ' + String(await H.raw(N)).slice(0, 160));
  await H.voiceOff(N); await H.closeSheet(N);
  await L.tap(N, H.chip('calle'), 500);
  await L.tab(N, 'Camino');
  await L.tap(N, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 700);
  await H.grammarLesson(N, 'a1u01d1', 3);
  const S2 = P(await H.raw(N));
  const stood = await H.scr(N);
  note('x: the new progress S2 (another one than L): form ' + S2.v + ' born ' + S2.born + ' done ' + J(S2.done) + ' mistakes ' + J(S2.mistakes.map((m) => m.src)) + ' voice ' + S2.voice + ' log ' + J(H.places(S2)) + ' profile ' + J(S2.profile) + ' plan ' + J(S2.plan) + '; the new tab stands on ' + stood);
  /* the old page: L's code pasted (more done than S2 in every first step) */
  note('   old page before its paste: on ' + (await H.scr(old)) + ': ' + (await L.allText(old)).slice(0, 120));
  await paste(old, codeMore);
  await N.waitForTimeout(1200);
  const T = P(await H.raw(N));
  const h = await H.held(N);
  const n = await H.noticeInfo(N);
  note('x: L\'s code pasted in the old page: stored form ' + T.v + ' done ' + J(T.done) + ' profile ' + J(T.profile) + '; the new tab is on ' + (await H.scr(N)) + ' (it stood on ' + stood + '); notice ' + J(n));
  note('   the new tab holds: ' + J(H.sum(h)));
  const mine = S2.mistakes.map((m) => m.src).filter((x) => !Lh.mistakes.some((m) => m.src === x));
  const leaked = { voiceOfS2: h.voice === false, logOfS2: H.places(h).filter((e) => /^calle@/.test(e)), mistakesOfS2: (h.mistakes || []).map((m) => m.src).filter((x) => mine.includes(x)), sayOfS2: ((h.done || {}).a1u01d1 || {}).say, seenOfS2: h.seen, bornOfS2: null };
  note('   of the REPLACED progress S2 in what the new tab holds: ' + J(leaked));
  ok(!(n.shown && n.text.includes(H.SAYS)), 'x no «versión vieja» notice after a paste of another progress in the old page (a code with MORE done)', n);
  ok(!leaked.voiceOfS2 && !leaked.logOfS2.length && !leaked.mistakesOfS2.length, 'x the pasted progress is held as it is, with nothing of the replaced progress in it', leaked);
  /* the app opened again, and its first change */
  if (await L.canTap(N, { aria: 'Volver al camino de la semana' })) await L.tap(N, { aria: 'Volver al camino de la semana' }, 700); else await L.tab(N, 'Camino').catch(() => {});
  const n2 = await H.noticeInfo(N);
  note('   the new tab is now on ' + (await H.scr(N)) + ': ' + (await L.allText(N)).slice(0, 240));
  ok(!(n2.shown && n2.text.includes(H.SAYS)), 'x on the week path the new tab does not say «versión vieja … Acá no se perdió nada» of a progress that was pasted over another', n2);
  await L.tab(N, 'Progreso').catch(() => {});
  await L.tap(N, H.chip('trabajo'), 600).catch(() => {});
  const st = P(await H.raw(N));
  note('   its next change («trabajo»): stored form ' + st.v + ' born ' + st.born + ' (S2 was born ' + S2.born + '): notebook ' + J((st.mistakes || []).map((m) => m.src)) + ', voice ' + st.voice + ', log ' + J(H.places(st)) + ', profile ' + J(st.profile) + ', plan ' + J(st.plan));
  note('   on the week path: ' + J(n2));
  await N.screenshot({ path: H.ROOT + '/out/' + tag + '-new-tab.png' });
  await L.tab(N, 'Cuaderno').catch(() => {});
  note('   Cuaderno reads: ' + (await L.text(N)).slice(0, 260));
}
/* y: a code with LESS done pasted in the old page (the new tab ends: claim C3), then the learner goes on in the OLD page
   until the pasted progress has the first steps the replaced one had: does the replaced progress come back into it? */
async function partY(env) {
  const old = await H.openTab(env, 'old', commit);
  const code0 = await old.evaluate(() => window.gnApp.exportProgress());
  const N = await H.openTab(env, 'N', 'new');
  await L.tab(N, 'Progreso'); await H.voiceOff(N); await H.closeSheet(N); await L.tap(N, H.chip('calle'), 500);
  await L.tab(N, 'Camino');
  const sid = 'a1u01d2';
  await L.tap(N, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
  await H.grammarLesson(N, sid, 2);
  if (await L.canTap(N, { aria: 'Volver al camino de la semana' })) await L.tap(N, { aria: 'Volver al camino de la semana' }, 700);
  const A = P(await H.raw(N));
  note('y: the progress A in the new tab (form ' + A.v + '): day 2 ' + J(A.done[sid]) + ', notebook ' + J(A.mistakes.map((m) => m.src)) + ', voice ' + A.voice + ', log ' + J(H.places(A)) + ', seen ' + J(A.seen));
  await paste(old, code0);
  await N.waitForTimeout(900);
  const h1 = await H.held(N);
  note('y: the code of the progress as it was BEFORE (less done) pasted in the old page: stored form ' + P(await H.raw(N)).v + ' day 2 ' + J(P(await H.raw(N)).done[sid]) + '; the new tab is on ' + (await H.scr(N)) + ', notice ' + J((await H.noticeInfo(N)).text || null) + '; it holds day 2 ' + J((h1.done || {})[sid]) + ', voice ' + h1.voice + ', log ' + J(H.places(h1)) + ', notebook ' + J((h1.mistakes || []).map((m) => m.src)));
  ok(h1.voice !== false && !H.places(h1).some((e) => /^calle@/.test(e)) && !((h1.done || {})[sid] || {}).g, 'y after the paste the new tab holds the pasted progress alone (claim C3)', h1);
  /* the learner goes on in the old page: the rule of day 2, every answer right */
  if (await L.canTap(old, { aria: 'Volver al camino de la semana' })) await L.tap(old, { aria: 'Volver al camino de la semana' }, 600); else await L.tab(old, 'Camino').catch(() => {});
  await L.tap(old, { sel: '#gn-stage a[aria-label^="Día 2"]' }, 700);
  await L.tap(old, 'Empezar con la regla', 700);
  for (let i = 0; i < 8 && (await H.scr(old)) === 'Teach'; i++) { if (await L.canTap(old, L.exact('Comparar'))) await L.tap(old, L.exact('Comparar'), 700); else await L.tap(old, 'Siguiente:', 600); }
  const cmp = await old.evaluate((id) => { const C = window.gnCourse; const it = C.day(id).grammar.compare.check; return { answer: it.answer, options: it.options.map((o) => C.plain(o)) }; }, sid);
  await L.tap(old, L.exact(cmp.options[cmp.answer - 1]), 400);
  await L.tap(old, 'A la práctica', 700);
  const drill = await L.itemsOf(old, await old.evaluate((id) => window.gnCourse.day(id).grammar.drill, sid));
  for (let i = 0; i < drill.length; i++) { await L.answerOne(old, drill[i], true); await L.tap(old, 'Respondé', 450); await L.tap(old, i < drill.length - 1 ? 'Siguiente' : 'Terminar la práctica', 600); }
  await L.tap(old, L.exact('Al examen'), 700);
  const exam = await L.itemsOf(old, await old.evaluate((id) => window.gnCourse.day(id).grammar.exam, sid));
  for (let i = 0; i < exam.length; i++) { await L.answerOne(old, exam[i], true); await L.tap(old, i < exam.length - 1 ? 'Siguiente' : L.exact('Terminar'), 500); }
  note('   old page after its exam: on ' + (await H.scr(old)) + ', day 2 stored ' + J(P(await H.raw(old)).done[sid]) + '; controls ' + J((await L.controls(old)).slice(0, 6)));
  await L.tap(old, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Siguiente")' }, 800).catch((e) => note('   ' + String(e.message).slice(0, 160)));
  await N.waitForTimeout(900);
  const st = P(await H.raw(N)); const h2 = await H.held(N); const n2 = await H.noticeInfo(N);
  note('y: the rule of day 2 done in the OLD page on the pasted progress (no mistake): stored form ' + st.v + ' day 2 ' + J(st.done[sid]) + ' notebook ' + J(st.mistakes.map((m) => m.src)));
  note('   the new tab is on ' + (await H.scr(N)) + ', notice ' + J(n2.text || null) + '; it holds day 2 ' + J((h2.done || {})[sid]) + ', voice ' + h2.voice + ', log ' + J(H.places(h2)) + ', notebook ' + J((h2.mistakes || []).map((m) => m.src)) + ', seen ' + J(h2.seen));
  const back = { voiceOffAgain: h2.voice === false, calle: H.places(h2).filter((e) => /^calle@/.test(e)), notebookOfA: (h2.mistakes || []).map((m) => m.src).filter((x) => !st.mistakes.some((m) => m.src === x)), laterStepsOfA: Object.keys((h2.done || {})[sid] || {}).filter((k) => !(k in (st.done[sid] || {}))), seen: h2.seen || [] };
  note('   of the REPLACED progress A, back in what the new tab holds: ' + J(back));
  ok(!back.voiceOffAgain && !back.calle.length && !back.notebookOfA.length && !back.laterStepsOfA.length, 'y the replaced progress does not come back once the pasted one has its first steps', back);
  ok(!(n2.shown && n2.text.includes(H.SAYS)), 'y no «versión vieja … Acá no se perdió nada» then', n2);
}
(async () => {
  const env = await H.setup(commit, tag);
  try { if (part === 'b') await partB(env); else if (part === 'd') await partD(env); else if (part === 'y') await partY(env); else await partX(env); if (env.problems.length) note('problems: ' + J(env.problems.slice(0, 5))); }
  catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.checks.filter((c) => c.ok).length + ' ok, ' + res.checks.filter((c) => !c.ok).length + ' failed' + (res.stopped ? ', STOPPED' : ''));
})();
