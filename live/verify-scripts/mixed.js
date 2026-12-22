// A page load in flight at the moment the new worker takes charge: the page's document (index.html) is answered by the
// OLD worker from the old store, its scripts and styles a few ms later by the NEW worker from the new store.
// Hand-started Chromium (DevTools on the page target only; no debugger on any worker). The learner's own act that
// brings it about here: a reload of the page about 1.75 s after opening it (tried at several moments, fresh phone each).
//   node mixed.js <commit> [ms ms ...]
// Exit 1 when a mixed page told the learner wrongly (the new build running without its sound index) or broke;
// exit 0 when no tried moment gave that (a mixed page on which nothing wrong was met is counted and printed).
// The window is a few ms wide: an exit 0 means little unless many moments were tried.
// DEEP=1 walks on to the day's listening; CONTROL=1 does the same walk with no reload (the whole new build).
// Output: verify/out/<commit>-mixed.json (-deep, -control)
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const T = require('./v.js');
const commit = process.argv[2];
if (!T.BUILDS[commit]) { console.error('unknown build'); process.exit(2); }
const moments = process.argv.slice(3).map(Number).filter(Boolean);
if (!moments.length) moments.push(1750, 1770, 1730, 1790, 1710);
const { say, lines } = T.logger();
const J = (x) => String(JSON.stringify(x));
const L = JSON.parse(fs.readFileSync(path.join(T.OUT, commit + '-learner.json'), 'utf8'));
const newH = T.hashes('new');
const oldH = T.hashes(commit);

async function round(ms) {
  const work = path.join(T.V, 'phones', commit, 'work-mixed');
  T.copy(path.join(T.V, 'phones', commit, 'profile'), work);
  const server = await T.serve();
  server.use(commit);
  const B = await T.byHand(work, 9342);
  const res = { reloadAtMs: ms };
  const loads = [];
  const problems = [];
  B.on((d) => {
    if (d.method === 'Network.requestWillBeSent' && d.params.type === 'Document') loads.push({ files: [] });
    if (d.method === 'Network.responseReceived') { const l = loads[loads.length - 1]; if (l) l.files.push({ id: d.params.requestId, url: d.params.response.url }); }
    if (d.method === 'Network.loadingFinished') {
      const l = loads[loads.length - 1];
      const f = l && l.files.find((x) => x.id === d.params.requestId);
      if (f) B.send('Network.getResponseBody', { requestId: f.id }).then((r) => { if (r && r.result) { const h = crypto.createHash('sha256').update(Buffer.from(r.result.body, r.result.base64Encoded ? 'base64' : 'utf8')).digest('hex'); const p = new URL(f.url).pathname; f.is = newH[p] === h && oldH[p] === h ? 'shared' : newH[p] === h ? 'new' : oldH[p] === h ? 'old' : 'unknown'; } });
    }
    if (d.method === 'Runtime.exceptionThrown') problems.push('exception: ' + J((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text).slice(0, 260));
    if (d.method === 'Runtime.consoleAPICalled' && (d.params.type === 'error' || d.params.type === 'warning')) problems.push('console.' + d.params.type + ': ' + J(d.params.args.map((a) => a.value || a.description)).slice(0, 260));
    if (d.method === 'Network.loadingFailed' && !d.params.canceled) problems.push('loading failed: ' + d.params.errorText);
  });
  const state = () => B.ev(`(() => { const h = document.querySelector('#gn-stage > .sc-host'); const n = h && h.querySelector('.sc-host'); return { build: window.__gnBuild || null, screen: h ? (n || h).getAttribute('data-sc-name') : null, boxes: document.querySelectorAll('.sc-logic-error, .sc-placeholder-error').length, ready: document.documentElement.classList.contains('gn-ready'), splash: !!document.querySelector('#gn-splash'), viewport: (document.querySelector('meta[name=viewport]') || {}).content, soundIndexScript: !!document.querySelector('script[src*="gn-sound-index"]'), text: ((document.querySelector('#gn-stage') || {}).innerText || '').replace(/\\s+/g, ' ').slice(0, 200) }; })()`);
  const click = (sel, re) => B.ev(`(() => { const all = [...document.querySelectorAll(${J(sel)})].filter((e) => e.getBoundingClientRect().width > 0); const e = ${re ? `all.find((x) => ${re}.test(x.textContent) || ${re}.test(x.getAttribute('aria-label') || ''))` : 'all[0]'}; if (!e) return false; e.click(); return true; })()`);
  try {
    await B.send('Network.enable');
    await B.send('Runtime.enable');
    let m = server.mark();
    await B.send('Page.navigate', { url: T.ADDR });
    await server.swAsked(m, 12000);
    await T.sleep(1500);
    server.use('new');
    const t0 = Date.now();
    await B.send('Page.navigate', { url: T.ADDR });
    await T.sleep(ms - (Date.now() - t0));
    if (!process.env.CONTROL) await B.send('Page.reload', {});
    res.reloadedAt = process.env.CONTROL ? null : Date.now() - t0;
    await T.sleep(5000);
    await server.quiet(1000);
    const last = loads[loads.length - 1];
    const count = (l) => { const c = { document: (l.files[0] || {}).is, old: [], new: 0, newFiles: [], shared: 0, unknown: [], notRead: 0 }; l.files.forEach((f) => { const p = new URL(f.url).pathname; if (!f.is) c.notRead++; else if (f.is === 'old') c.old.push(p); else if (f.is === 'unknown') c.unknown.push(p); else { c[f.is]++; if (f.is === 'new') c.newFiles.push(p); } }); return c; };
    res.loads = loads.map(count);
    res.lastLoad = count(last);
    res.mixed = res.lastLoad.old.length > 0 && res.lastLoad.new > 0;
    res.state = await state();
    say('reload at +' + res.reloadedAt + ' ms: the page that stays got ' + J(res.lastLoad) + ' -> ' + (res.mixed ? 'MIXED' : res.lastLoad.new ? 'all new' : 'all old') + '; it runs ' + (res.state || {}).build + ' on ' + (res.state || {}).screen);
    if (res.mixed || process.env.CONTROL) {
      say('  ' + (process.env.CONTROL ? 'CONTROL (no reload; the whole new build after its own hand-over)' : 'the mixed page') + ': ' + J(res.state));
      /* what a learner meets on it: the install page's button, the week path, a day, its words lesson with sound */
      res.walk = [];
      const step = async (label, sel, re) => { const ok = await click(sel, re); await T.sleep(1100); const s = await state(); res.walk.push({ label, tapped: ok, screen: s && s.screen, boxes: s && s.boxes, text: s && s.text.slice(0, 110) }); say('  ' + label + ': ' + (ok ? 'tapped' : 'NOT THERE') + ' -> ' + (s && s.screen) + ', error boxes ' + (s && s.boxes) + ': ' + (s && s.text.slice(0, 110))); };
      if (res.state.screen === 'Install') await step('«Seguir en el navegador»', '#gn-stage button, #gn-stage a', '/Seguir en el navegador/');
      await step('day 1 on the week path', '#gn-stage a[aria-label^="Día 1"]');
      await step('the words lesson', '#gn-stage a[href="Words.dc.html"]');
      await step('hear the word of pair 1', '#gn-stage button[aria-label^="Escuchar la palabra del par 1"]');
      await T.sleep(2500);
      res.pairOptionsOpen = await B.ev(`(() => { const b = document.evaluate('//*[@id="gn-stage"]//button[starts-with(@aria-label,"Escuchar la palabra del par 1")]/following-sibling::div[1]//button[1]', document, null, 9, null).singleNodeValue; return b ? { disabled: b.disabled, aria: b.getAttribute('aria-disabled'), text: b.textContent.trim() } : null; })()`);
      say('  after «hear the word of pair 1» (2.5 s): its two words are ' + J(res.pairOptionsOpen));
      /* the day's listening: is its audio played, do its answers open? (DEEP=1) */
      if (process.env.DEEP) {
        await step('close the lesson', '#gn-stage [aria-label="Cerrar la lección"]');
        await step('the listening lesson', '#gn-stage a[href="Listening.dc.html"]');
        await step('play the audio', '#gn-stage [aria-label="Reproducir el audio"]');
        let open = null;
        const t1 = Date.now();
        while (Date.now() - t1 < 25000) { open = await B.ev(`(() => { const b = document.querySelector('#gn-stage button[aria-label^="Respuesta 1"]'); return b ? b.getAttribute('aria-label') : null; })()`); if (open && !/escuchá primero|leé primero/.test(open)) break; await T.sleep(500); }
        const s2 = await state();
        res.listening = { answersLabel: open, openedAfterMs: open && !/escuchá primero|leé primero/.test(open) ? Date.now() - t1 : null, text: s2 && s2.text };
        say('  the listening: answer 1 reads «' + open + '»; opened after ' + res.listening.openedAfterMs + ' ms; the page reads: ' + (s2 && s2.text));
      }
      res.globals = await B.ev(`({ soundIndex: Object.keys(window).filter((k) => /sound/i.test(k)), stuck: typeof window.__gnStuck, app: Object.keys(window.gnApp || {}).length })`);
      { const now = await B.ev(`localStorage.getItem(${J(T.KEY)})`); const a = JSON.parse(L.save); const b = JSON.parse(now || '{}'); const d = {}; Object.keys(Object.assign({}, a, b)).forEach((k) => { if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) d[k] = [a[k], b[k]]; }); res.saveChanged = d; res.save = now === L.save ? 'the old build\'s, to the letter' : 'form ' + b.v + ', changed by the walk: ' + J(d).slice(0, 300); }
      res.problems = problems.slice();
      say('  globals ' + J(res.globals) + '; the save is ' + res.save + '; problems on the page: ' + J(problems.slice(0, 8)));
      /* the FAULT: the new build runs in a page that did not load its sound index (it then tells the learner that sound is
         not recorded), or the mixed page shows an error box or throws */
      res.fault = !!res.mixed && ((res.state.build === T.NEWBUILD && !((res.globals || {}).soundIndex || []).includes('__gnSoundFiles')) || (res.walk || []).some((w) => w.boxes > 0) || problems.some((p) => /^exception/.test(p)));
      if (res.mixed) say('  ' + (res.fault ? 'FAULT: the new build runs without its sound index (or the page broke): the learner is told that sound is not recorded' : 'a mixed page, nothing wrong met on it'));
      /* the next opening */
      loads.length = 0;
      await B.send('Page.navigate', { url: T.ADDR });
      await T.sleep(3000);
      res.nextOpening = { load: count(loads[loads.length - 1]), state: await state() };
      say('  the NEXT opening: ' + J(res.nextOpening.load) + ', runs ' + res.nextOpening.state.build + ' on ' + res.nextOpening.state.screen);
    }
  } finally {
    await B.close();
    await server.stop();
    fs.rmSync(work, { recursive: true, force: true });
  }
  return res;
}

(async () => {
  const out = { commit, browser: 'Chromium started by hand, DevTools on the page target only', rounds: [] };
  let mixed = null;
  const seen = [];
  for (const ms of moments) {
    const r = await round(ms).catch((e) => ({ reloadAtMs: ms, failed: String(e.stack || e).slice(0, 300) }));
    if (r.failed) say('round ' + ms + ' failed: ' + r.failed);
    out.rounds.push(r);
    if (r.mixed) seen.push(r.reloadedAt);
    if (r.fault) { mixed = r; break; }
  }
  out.log = lines;
  console.log('written ' + T.put(commit + '-mixed' + (process.env.CONTROL ? '-control' : process.env.DEEP ? '-deep' : '') + '.json', out) + ' | ' + (mixed ? 'FAULT: a mixed page that tells the learner wrongly, at reload +' + mixed.reloadedAt + ' ms' : 'no fault at ' + moments.join(', ') + ' ms; mixed pages met without harm: ' + seen.length + (seen.length ? ' (at +' + seen.join(', +') + ' ms)' : '')));
  process.exit(mixed ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
