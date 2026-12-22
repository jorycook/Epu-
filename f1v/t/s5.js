// S5 (claim C5): the safety copy 'epua.v1:/.copy' missing, not JSON, another learner's, or impossible to store.
// The copy (and filler keys) are written BY HAND here, in the lines marked BY HAND; every save is made by taps.
//   node t/s5.js <commit>
'use strict';
const fs = require('fs');
const H = require('./h.js');
const { L, J, P } = H;
const commit = process.argv[2] || 'd0aaaa3';
const tag = 's5-' + commit;
const { note, lines } = H.logger();
const res = { commit, checks: [] };
const ok = (cond, what, ev) => { res.checks.push({ ok: !!cond, what }); note((cond ? 'ok   ' : 'FAIL ') + what + (cond ? '' : ' | ' + J(ev === undefined ? '' : ev).slice(0, 1300))); return !!cond; };
const COPY = 'epua.v1:/.copy';
const has = (s) => ({ form: s.v, voice: s.voice === false ? 'off' : 'on', seen: s.seen || [], log: H.places(s), exposure: s.exposure, mistakes: (s.mistakes || []).map((m) => m.src), tests: Object.keys(s.tests || {}).map((k) => k + ':' + s.tests[k].score), done: s.done, typed: (s.typed || []).length });
(async () => {
  const env = await H.setup(commit, tag);
  try {
    const old = await H.openTab(env, 'old', commit);
    await L.tab(old, 'Progreso');
    const toggle = async (name) => { await L.tap(old, H.chip(name), 600); return P(await H.raw(old)); };
    let N = await H.openTab(env, 'N', 'new');
    await H.voiceOff(N); await H.closeSheet(N);
    await L.tap(N, H.chip('calle'), 500);
    const S = await H.raw(N);
    note('the new tab saved form ' + P(S).v + ' (voice off, «calle»); copy the same text: ' + ((await H.rawCopy(N)) === S));
    let T = await toggle('trabajo');
    await N.waitForTimeout(400);
    const wholeHeld = await H.held(N);
    note('the old page marked «trabajo»: stored form ' + T.v + '; with the copy in place the new tab holds ' + J(has(wholeHeld)));
    await N.close();
    const reopen = async (label) => { const before = await H.raw(old); const p0 = env.problems.length; const pg = await H.openTab(env, label, 'new'); const h = await H.held(pg); const n = await H.noticeInfo(pg); const up = await L.health(pg); note('   ' + label + ': opened on ' + up.name + ' (shown ' + up.shown + ', errors ' + J(up.errors) + '); wrote ' + J(await H.spy(pg)) + '; stored untouched ' + ((await H.raw(pg)) === before) + '; notice ' + J(n.shown ? n.text : null) + '; problems ' + J(env.problems.slice(p0))); note('   it holds ' + J(has(h))); return { pg, h, n, crashed: env.problems.slice(p0).filter((x) => /pageerror/.test(x.what)).length > 0 || !up.shown }; };
    const change = async (pg, name) => { await L.tab(pg, 'Progreso'); await L.tap(pg, H.chip(name), 600); const s = P(await H.raw(pg)); const c = await H.rawCopy(pg); note('   its change («' + name + '»): stored form ' + s.v + ' ' + J(has(s)) + '; copy ' + (c === (await H.raw(pg)) ? 'the same text' : c == null ? 'NONE' : 'another text')); return s; };

    // ---- 1: the copy missing ----
    await old.evaluate((k) => localStorage.removeItem(k), COPY);   // BY HAND
    note('1: BY HAND the copy removed; stored is form ' + P(await H.raw(old)).v);
    let r = await reopen('N1 (copy missing)');
    ok(!r.crashed && r.h.v === 2, '1 copy missing: no crash, the save is read', r.h);
    res.missing = has(r.h);
    let s = await change(r.pg, 'WhatsApp');
    ok(s.v === 2 && (await H.rawCopy(r.pg)) === (await H.raw(r.pg)), '1 its next change is written in form 2 and the copy is there again', has(s));
    /* the voice off again, the old page saves again */
    if (s.voice !== false) { await H.voiceOff(r.pg); await H.closeSheet(r.pg); }
    T = await toggle('familia');
    await r.pg.waitForTimeout(400);
    note('   (again: voice off in the new tab, the old page toggled «familia»: stored form ' + T.v + '; the new tab holds ' + J(has(await H.held(r.pg))) + ')');
    await r.pg.close();
    // ---- 2: the copy not JSON ----
    await old.evaluate((k) => localStorage.setItem(k, '{"v":2,"course":{"A1":42},"started":tru'), COPY);   // BY HAND
    note('2: BY HAND the copy cut short (not JSON); stored is form ' + P(await H.raw(old)).v);
    r = await reopen('N2 (copy not JSON)');
    ok(!r.crashed && r.h.v === 2, '2 copy not JSON: no crash, the save is read', r.h);
    res.notJson = has(r.h);
    s = await change(r.pg, 'calle');
    ok(s.v === 2 && (await H.rawCopy(r.pg)) === (await H.raw(r.pg)), '2 its next change is written in form 2 and the copy is this save again', has(s));
    if (s.voice !== false) { await H.voiceOff(r.pg); await H.closeSheet(r.pg); }
    T = await toggle('trabajo');
    await r.pg.waitForTimeout(400);
    await r.pg.close();
    // ---- 3: the copy another learner's (the learner of run s2: first run, week test 17/20, three notebook entries) ----
    let other = null;
    try { other = JSON.parse(fs.readFileSync(H.ROOT + '/out/s2-d0aaaa3-main.json', 'utf8')).final; } catch (e) {}
    if (other) {
      await old.evaluate(([k, t]) => localStorage.setItem(k, t), [COPY, JSON.stringify(other)]);   // BY HAND
      note('3: BY HAND the copy is another learner\'s save (form ' + other.v + ', made by taps in run s2): ' + J(has(other)) + '; stored is form ' + P(await H.raw(old)).v + ' ' + J(has(P(await H.raw(old)))));
      r = await reopen('N3 (copy another learner\'s)');
      ok(!r.crashed && r.h.v === 2, '3 copy another learner\'s: no crash, the save is read', r.h);
      res.other = has(r.h);
      const mineBefore = P(await H.raw(old));
      const alien = r.h.mistakes.map((m) => m.src).filter((x) => !(mineBefore.mistakes || []).some((m) => m.src === x));
      ok(alien.length === 0 && !(r.n.shown && r.n.text.includes(H.SAYS)), '3 nothing of the other learner is in what the learner holds, and no «versión vieja» notice', { alienNotebookEntries: alien, voice: r.h.voice, seen: r.h.seen, log: H.places(r.h), notice: r.n.text });
      s = await change(r.pg, 'WhatsApp');
      note('   after its change the stored save has notebook entries ' + J((s.mistakes || []).map((m) => m.src)));
      await r.pg.close();
    } else note('3: no other learner\'s save at hand (run s2 first)');
    // ---- 4: the copy impossible to store ----
    N = await H.openTab(env, 'N4', 'new');
    await L.tab(N, 'Progreso');
    if ((await H.held(N)).voice !== false) { await H.voiceOff(N); await H.closeSheet(N); }
    const filled = await N.evaluate((k) => {   // BY HAND: filler keys, and the copy removed
      localStorage.removeItem(k);
      let n = 0; let total = 0;
      for (const size of [1048576, 65536, 4096, 512]) { for (;;) { try { localStorage.setItem('zz.fill.' + (n++), 'x'.repeat(size)); total += size; } catch (e) { break; } if (n > 4000) break; } }
      /* room for the save to grow by a place, none for a copy */
      const last = Object.keys(localStorage).filter((x) => /^zz\.fill\./.test(x)).filter((x) => localStorage.getItem(x).length === 512)[0];
      if (last) localStorage.removeItem(last);
      let free = 0; try { localStorage.setItem('zz.probe', 'x'.repeat(3000)); free = 3000; localStorage.removeItem('zz.probe'); } catch (e) {}
      return { keys: n, chars: total, roomFor3000: free > 0 };
    }, COPY);
    note('4: BY HAND localStorage filled (' + J(filled) + '), the copy removed; the save is form ' + P(await H.raw(N)).v);
    const p0 = env.problems.length;
    const b4 = await H.raw(N);
    const free = (await H.chips(N)).filter((c) => !/\*$/.test(c))[0] || 'calle';
    await L.tap(N, H.chip(free.replace(/\*$/, '')), 700);
    const a4 = await H.raw(N);
    note('   the new tab marked «' + free + '»: its writes ' + J((await H.spy(N)).slice(-3)) + '; stored changed ' + (a4 !== b4) + ' form ' + P(a4).v + ' log ' + J(H.places(P(a4))) + '; copy ' + ((await H.rawCopy(N)) == null ? 'NONE' : 'there') + '; problems ' + J(env.problems.slice(p0)) + '; on ' + (await H.scr(N)));
    ok(a4 !== b4 && P(a4).v === 2 && (await H.rawCopy(N)) == null && !env.problems.slice(p0).some((x) => /pageerror/.test(x.what)), '4 no room for the copy: no crash, the save itself is written (form 2), no copy', { changed: a4 !== b4 });
    T = await toggle('calle');
    await N.waitForTimeout(600);
    const h4 = await H.held(N);
    const n4 = await H.noticeInfo(N);
    note('   the old page toggled «calle»: stored form ' + T.v + '; the new tab is on ' + (await H.scr(N)) + ' (it stood on Progress), notice ' + J(n4.shown ? n4.text : null) + '; it holds ' + J(has(h4)));
    res.full = { on: await H.scr(N), holds: has(h4) };
    await N.evaluate(() => Object.keys(localStorage).filter((x) => /^zz\./.test(x)).forEach((x) => localStorage.removeItem(x)));   // BY HAND: the fillers taken away
    s = await change(N, 'familia');
    ok(s.v === 2 && (await H.rawCopy(N)) === (await H.raw(N)), '4 with room again the next change stores form 2 and its copy', has(s));
    if (env.problems.length) note('all problems: ' + J(env.problems.slice(0, 8)));
  } catch (e) { note('STOPPED: ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 400)); res.stopped = String(e.message); }
  await env.close();
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + ': ' + res.checks.filter((c) => c.ok).length + ' ok, ' + res.checks.filter((c) => !c.ok).length + ' failed' + (res.stopped ? ', STOPPED' : ''));
})();
