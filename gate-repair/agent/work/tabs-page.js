/* Ruling B1(c): `cur` and `tp` travel together. Two tabs by taps on a seeded learner.
     tab 1: the day in turn (X), its rule opened on its first form, and left there.
     tab 2: the same day's grammar lesson done whole (the day's other lessons were done before), so the day is
            sealed; back on the week path, the next day (Y) is opened: the save picks Y, page 0.
     tab 1: «Siguiente» on the rule: its second form. (The page of X's rule is saved.)
     tab 2: back to the week path, Y opened again; then the app opened again.
   What must hold: Y's page offers «Empezar con la regla», and the rule opens on its first form: nobody opened Y's rule.
   usage: GATE_DIR=<built folder> node tabs-page.js */
'use strict';
const L = require('/tmp/claude-0/s/063964463969/scratchpad/gate-seams/lib.js');

const pageOf = (page) => page.evaluate(() => { const el = [...document.querySelectorAll('#gn-stage [role="img"]')].filter((x) => /^Página \d+ de \d+$/.test(x.getAttribute('aria-label') || ''))[0]; return el ? +/^Página (\d+)/.exec(el.getAttribute('aria-label'))[1] : 0; });
const button = async (page) => { const t = await L.text(page); const m = /(Empezar con la regla|Seguir con la regla|Empezar con el repaso|Al examen)/.exec(t); return m ? m[1] : '(none of the day\'s buttons) ' + t.slice(0, 200); };

(async () => {
  const R = L.report('tabs-page');
  const site = await L.serve();
  const browser = await L.chromium.launch();
  const X = 'a1u01d2';
  const Y = 'a1u01d3';
  try {
    const ctx = await L.phone(browser);
    const one = await L.newPage(ctx);
    await L.go(one, site, '');
    const st = await one.evaluate(([X]) => {
      const C = window.gnCourse;
      C.setLevel('A1');
      const done = {};
      const typed = [];
      for (const s of C.sessions()) {
        if (s.id === X) break;
        if (s.kind === 'test') continue;
        done[s.id] = { g: 3, ks: 1, kw: 1, k: 1, r: 1 };
      }
      /* X: its words and its reading or listening done, its grammar lesson untouched */
      done[X] = { ks: 1, kw: 1, k: 1, r: 1 };
      const w = C.day(X).words;
      (w.spell || []).forEach((id) => { const x = w.words.filter((y) => y.id === id)[0]; if (x) typed.push(x.gn); });
      return { done, typed, points: C.day(X).grammar.points.length, pointsY: C.day('a1u01d3').grammar.points.length };
    }, [X]);
    R.check(st.points >= 2 && st.pointsY >= 2, '(both days have a rule of two forms or more)', st);
    await L.seed(one, { plan: { start: L.iso(-3), target: null, pace: 'fit', minutes: 30 }, profile: { why: ['familia'], work: null, where: ['casa'], understand: null, speak: null }, done: st.done, typed: st.typed, voice: false, seen: [L.iso(-1)] });
    await L.reload(one);
    R.check((await L.screenOf(one)) === 'Main', '(tab 1 opens on the week path)', await L.screenOf(one));
    await L.openNext(one);
    R.check((await L.screenOf(one)) === 'Today' && (await button(one)) === 'Empezar con la regla', '(tab 1: the day in turn, its rule untouched)', await button(one));
    await L.tap(one, 'Empezar con la regla', 700);
    R.check((await L.screenOf(one)) === 'Teach' && (await pageOf(one)) === 1, '(tab 1: the rule on its first form)', (await L.text(one)).slice(0, 120));
    const S0 = await L.saved(one);
    console.log('  after tab 1 opened the rule: cur ' + S0.cur + ', tp ' + S0.tp);

    const two = await L.newPage(ctx);
    await L.go(two, site, '');
    await L.openNext(two);
    await L.grammar(two, X, { say: 'do' });
    let t = await L.text(two);
    R.check(/DÍA COMPLETO/.test(t), '(tab 2: the day\'s grammar lesson done whole: the day is sealed)', t.slice(0, 160));
    await L.tap(two, { sel: '#gn-stage a[href="Main.dc.html"]:has-text("Volver")' }, 700);
    await L.openNext(two);
    const S1 = await L.saved(two);
    R.check((await L.screenOf(two)) === 'Today' && S1.cur === Y && !S1.tp && (await button(two)) === 'Empezar con la regla', '(tab 2: the next day opened: the save picks it, page 0, «Empezar con la regla»)', { cur: S1.cur, tp: S1.tp, button: await button(two) });

    await one.bringToFront();
    await L.tap(one, 'Siguiente', 600);
    const S2 = await L.saved(one);
    console.log('  after tab 1 turned its rule\'s page: cur ' + S2.cur + ', tp ' + S2.tp + ' (tab 1 shows page ' + (await pageOf(one)) + ')');
    R.check(!(S2.cur === Y && S2.tp > 0), 'a page turned in the rule of one day is not saved as the page of the day the other tab picked', { cur: S2.cur, tp: S2.tp });

    await two.bringToFront();
    await L.tap(two, { sel: '#gn-stage a[href="Main.dc.html"]' }, 700);
    R.check((await L.screenOf(two)) === 'Main', '(tab 2: back on the week path)', await L.screenOf(two));
    await L.openNext(two);
    const b1 = await button(two);
    R.check(b1 === 'Empezar con la regla', 'tab 2, the next day opened again from the week path: its button is «Empezar con la regla» (nobody opened its rule)', b1);
    await L.tap(two, /con la regla/, 700);
    R.check((await pageOf(two)) === 1, 'and its rule opens on its first form', (await L.text(two)).slice(0, 120));

    /* the app opened again */
    const three = await L.newPage(ctx);
    await L.go(three, site, '');
    await L.openNext(three);
    const b2 = await button(three);
    const S3 = await L.saved(three);
    R.check(b2 === 'Empezar con la regla', 'the app opened again: the next day\'s button is «Empezar con la regla»', { button: b2, cur: S3.cur, tp: S3.tp });
    R.check(one.__bad.length === 0 && two.__bad.length === 0 && three.__bad.length === 0, 'no console problem in any tab', one.__bad.concat(two.__bad, three.__bad));
    await ctx.close();
  } catch (e) {
    console.log('  STOPPED: ' + e.message);
    R.check(false, 'the flow ran to its end', String(e.message).slice(0, 700));
  }
  await browser.close();
  site.server.close();
  R.done();
})().catch((e) => { console.error(e); process.exit(2); });
