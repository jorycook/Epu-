// Head 3 in a Chromium started by hand, with a DevTools session on the PAGE alone (no debugger on any service worker):
// the phone of a learner made by taps in an old build (phones/<commit>/profile) meets the new build at the same address.
// usage: node update-raw.js <commit> [home] [nocache] [slow=<ms>] [lesson] [reload] [empty] [dport=<n>]
//   slow=<ms>   every answer of the server waits that long, from the switch on (a slow connection)
//   lesson      the learner taps into day 2's page as soon as the old page is up, stays there until the newer worker is
//               in charge, opens the rule (a lesson) in the old page, then goes back to the week path
//   reload      the app is opened again by a reload (default: by going to the address again in the same tab)
//   empty       before the switch the old build is opened once while the site answers 404 to everything (as it does now)
// Writes out/<commit>[-…]-update-raw.json and .log. Exit 1 when something a learner would meet is wrong, else 0.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const L = require('./lib.js');

const commit = process.argv[2];
const arg = (n) => process.argv.includes(n);
const val = (n, d) => { const a = process.argv.find((x) => x.startsWith(n + '=')); return a ? +a.split('=')[1] : d; };
/* homephone: the learner MADE from the Home Screen (make-phone.js <commit> home [short]: phones/<commit>-home), opened
   again from the Home Screen; home: the browser-made learner's phone opened with navigator.standalone true */
const HOMEPHONE = arg('homephone');
const HOME = arg('home') || HOMEPHONE;
const NOCACHE = arg('nocache');
const LESSON = arg('lesson');
const RELOAD = arg('reload');
const EMPTY = arg('empty');
/* shell: the browser Playwright itself starts (the headless shell, with Playwright's own switches, read from a running
   one into out/playwright-cmdline.txt), started here by hand with a debugging port instead of Playwright's pipe: it
   reads the HTTP cache that the learner's visit left in the profile (the full Chromium does not take that cache over) */
const SHELL = arg('shell');
const SHELLBIN = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const SLOW = val('slow', 0);
/* cut=<n>: the connection drops during the first opening after the switch: only the first n files are answered */
const CUT = val('cut', 0);
const DPORT = val('dport', 9351);
if (!L.BUILDS[commit]) { console.error('unknown build ' + commit); process.exit(2); }
const tag = commit + (HOMEPHONE ? '-homephone' : HOME ? '-home' : '') + (NOCACHE ? '-nocache' : '') + (SLOW ? '-slow' + SLOW : '') + (CUT ? '-cut' + CUT : '') + (LESSON ? '-lesson' : '') + (RELOAD ? '-reload' : '') + (EMPTY ? '-empty' : '') + (SHELL ? '-shell' : '');
const old = JSON.parse(fs.readFileSync(path.join(L.OUT, commit + (HOMEPHONE ? '-home' : '') + '-old.json'), 'utf8'));
const pristine = path.join(L.PHONES, commit + (HOMEPHONE ? '-home' : ''), 'profile');
const work = path.join(L.PHONES, commit, 'work-raw-' + tag);
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
let T0 = Date.now();
const lines = [];
const at = () => '+' + String(Date.now() - T0).padStart(6, ' ') + 'ms';
const say = (s) => { const l = at() + ' ' + s; lines.push(l); };
const note = (s) => { const l = at() + ' ' + s; lines.push(l); console.log(l); };
const findings = [];
const finding = (id, what, evidence) => { findings.push({ id, what, evidence }); note('FINDING ' + id + ': ' + what + (evidence ? ' | ' + JSON.stringify(evidence).slice(0, 700) : '')); };
const J = (x) => JSON.stringify(x);
const sleep = L.sleep;

(async () => {
  L.copyDir(pristine, work);
  const server = await L.startServer({ cache: NOCACHE ? 'no-cache' : 'max-age=600' });
  server.setDir(commit);
  const oldH = L.hashesOf(commit);
  const newH = L.hashesOf('new');
  const res = { commit, tag, browser: 'Chromium started by hand, DevTools on the page only', cacheControl: server.st.cache, slow: SLOW, newBuild: NEWBUILD, openings: [] };
  const shellArgs = SHELL ? fs.readFileSync(path.join(L.OUT, 'playwright-cmdline.txt'), 'utf8').split('\n').filter((x) => x.startsWith('--') && !/^--user-data-dir|^--remote-debugging-pipe/.test(x)) : null;
  res.browser = SHELL ? 'the headless shell that Playwright uses, started by hand with Playwright\'s switches and a debugging port; DevTools on the page only' : res.browser;
  const chrome = SHELL
    ? spawn(SHELLBIN, shellArgs.concat(['--remote-debugging-port=' + DPORT, '--user-data-dir=' + work, '--window-size=390,844', '--user-agent=' + L.IPHONE, 'about:blank']), { stdio: 'ignore' })
    : spawn(L.CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run', '--disable-default-apps', '--disable-features=OptimizationHints,MediaRouter,Translate', '--remote-debugging-port=' + DPORT, '--user-data-dir=' + work, '--window-size=390,844', '--user-agent=' + L.IPHONE, 'about:blank'], { stdio: 'ignore' });
  let ws = null;
  const stop = async () => { try { if (ws) ws.close(); } catch (e) {} try { chrome.kill(); } catch (e) {} await server.close().catch(() => {}); await sleep(700); fs.rmSync(work, { recursive: true, force: true }); };
  try {
    let targets = null;
    for (let i = 0; i < 100 && !targets; i++) { await sleep(150); try { targets = await (await fetch('http://127.0.0.1:' + DPORT + '/json/list')).json(); } catch (e) {} }
    const pageTarget = targets.filter((t) => t.type === 'page')[0];
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    let seq = 0;
    const waiting = {};
    const on = {};
    ws.onmessage = (m) => {
      const d = JSON.parse(m.data);
      if (d.id && waiting[d.id]) { const w = waiting[d.id]; delete waiting[d.id]; d.error ? w.j(new Error(J(d.error))) : w.r(d.result); } else if (d.method && on[d.method]) { try { on[d.method](d.params); } catch (e) {} }
    };
    const send = (method, params) => new Promise((r, j) => { const id = ++seq; waiting[id] = { r, j }; ws.send(J({ id, method, params: params || {} })); });
    const within = (p, ms, what) => Promise.race([p, sleep(ms).then(() => 'TIMED OUT: ' + what)]);
    const evalIn = async (expr, ms = 5000) => { const r = await within(send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }).catch((e) => 'FAILED ' + e.message), ms, 'evaluate'); return typeof r === 'string' ? r : r.exceptionDetails ? 'EXCEPTION ' + J(r.exceptionDetails).slice(0, 300) : r.result.value; };
    const bad = (x) => typeof x === 'string' && /^(TIMED OUT|EXCEPTION|FAILED)/.test(x);
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Log.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    await send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await send('Runtime.addBinding', { name: '__probeNote' });
    const problems = [];
    on['Runtime.bindingCalled'] = (p) => { if (p.name === '__probeNote') say('page: ' + p.payload); };
    on['Runtime.exceptionThrown'] = (p) => { problems.push('pageerror: ' + J(p.exceptionDetails).slice(0, 300)); say('PAGE ERROR ' + J(p.exceptionDetails).slice(0, 300)); };
    on['Runtime.consoleAPICalled'] = (p) => { if (p.type === 'error' || p.type === 'warning') { const t = p.type + ': ' + p.args.map((a) => a.value || a.description || '').join(' ').slice(0, 300); problems.push(t); say('CONSOLE ' + t); } };
    on['Log.entryAdded'] = (p) => { if (p.entry.level === 'error' || p.entry.level === 'warning') { const t = 'log ' + p.entry.level + ': ' + p.entry.text.slice(0, 200) + ' ' + (p.entry.url || ''); problems.push(t); say('LOG ' + t); } };
    let loadsN = 0;
    on['Page.loadEventFired'] = () => { loadsN += 1; say('page load event'); };
    /* every file a page loads: through the worker or not, from the disk cache or not, and which build's file it is */
    const loads = [];
    let doc = 0;
    const reqs = {};
    on['Network.requestWillBeSent'] = (p) => { if (p.type === 'Document' && !p.frameId !== true) { doc += 1; say('navigation ' + doc + ' starts: ' + p.request.url); } reqs[p.requestId] = { doc, url: p.request.url }; };
    on['Network.responseReceived'] = (p) => { const r = reqs[p.requestId] || (reqs[p.requestId] = { doc, url: p.response.url }); r.sw = !!p.response.fromServiceWorker; r.disk = !!p.response.fromDiskCache; r.status = p.response.status; };
    on['Network.loadingFinished'] = (p) => {
      const r = reqs[p.requestId];
      if (!r || !r.url.startsWith(L.BASE)) return;
      send('Network.getResponseBody', { requestId: p.requestId }).then((b) => {
        const h = L.sha(Buffer.from(b.body, b.base64Encoded ? 'base64' : 'utf8'));
        const u = new URL(r.url);
        loads.push({ doc: r.doc, path: u.pathname + u.search, sw: r.sw, disk: r.disk, status: r.status, is: newH[u.pathname] === h && oldH[u.pathname] === h ? 'both' : newH[u.pathname] === h ? 'new' : oldH[u.pathname] === h ? 'old' : 'unknown' });
      }).catch(() => { loads.push({ doc: r.doc, path: r.url.slice(L.BASE.length - 1), sw: r.sw, disk: r.disk, status: r.status, is: 'no body' }); });
    };
    on['Network.loadingFailed'] = (p) => { const r = reqs[p.requestId]; if (r && r.url.startsWith(L.BASE) && !p.canceled) { problems.push('request failed: ' + r.url + ' ' + p.errorText); say('REQUEST FAILED ' + r.url + ' ' + p.errorText); } };
    await send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
      ${HOME ? "try { Object.defineProperty(navigator, 'standalone', { get: () => true }); } catch (e) {}" : ''}
      const note = (n) => { try { window.__probeNote(n + ' (page clock ' + Math.round(performance.now()) + ' ms)'); } catch (e) {} };
      if (!('serviceWorker' in navigator)) return;
      note('page starts, worker in charge: ' + (navigator.serviceWorker.controller ? navigator.serviceWorker.controller.state : 'none'));
      navigator.serviceWorker.addEventListener('controllerchange', () => note('worker in charge CHANGED'));
      navigator.serviceWorker.getRegistration().then((r) => { if (!r) return; r.addEventListener('updatefound', () => { note('newer worker found'); const w = r.installing; if (w) w.addEventListener('statechange', () => note('newer worker ' + w.state)); }); });
    })()` });
    const state = () => evalIn(`(async () => { const h = document.querySelector('#gn-stage > .sc-host'); const i = h && h.querySelector('.sc-host'); let reg = null, keys = []; try { const r = await navigator.serviceWorker.getRegistration(); reg = r ? { installing: r.installing ? r.installing.state : null, waiting: r.waiting ? r.waiting.state : null, active: r.active ? r.active.state : null } : null; keys = await caches.keys(); } catch (e) {} return { build: window.__gnBuild || null, ready: document.documentElement.classList.contains('gn-ready'), screen: i ? i.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null, controller: navigator.serviceWorker && navigator.serviceWorker.controller ? navigator.serviceWorker.controller.state : null, reg, caches: keys, errors: [...document.querySelectorAll('.sc-logic-error,.sc-placeholder-error')].map((e) => e.textContent.slice(0, 120)), text: (document.body.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 200) }; })()`, 6000);
    const quick = () => evalIn(`(() => { const h = document.querySelector('#gn-stage > .sc-host'); const i = h && h.querySelector('.sc-host'); return { b: window.__gnBuild || null, r: document.documentElement.classList.contains('gn-ready'), s: i ? i.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null }; })()`, 1500);
    const ready = async (ms) => { const t = Date.now(); while (Date.now() - t < (ms || 15000)) { const q = await quick(); if (q && !bad(q) && q.r && q.s) return q; await sleep(100); } return null; };
    const rawSave = () => evalIn(`localStorage.getItem(${J(L.KEY)})`);
    const el = (how) => (how.sel ? `document.querySelector(${J(how.sel)})` : `[...document.querySelectorAll('#gn-stage button, #gn-stage a')].find((e) => (e.textContent || '').replace(/\\s+/g, ' ').includes(${J(how.text)}) && e.getBoundingClientRect().width > 0)`);
    const tap = async (how, wait) => {
      const box = await evalIn(`(() => { const e = ${el(how)}; if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
      if (!box || bad(box)) return false;
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
      await sleep(wait || 600);
      return true;
    };
    const open = async () => { if (RELOAD) send('Page.reload').catch(() => {}); else send('Page.navigate', { url: L.ADDRESS }).catch(() => {}); };
    const docsOf = () => { const by = {}; loads.forEach((l) => { const b = by[l.doc] || (by[l.doc] = { n: 0, old: 0, new: 0, both: 0, unknown: 0, 'no body': 0, viaWorker: 0, fromDisk: 0, oldFiles: [], newFiles: [], unknownFiles: [] }); b.n += 1; b[l.is] += 1; if (l.sw) b.viaWorker += 1; if (l.disk) b.fromDisk += 1; if (l.is === 'old') b.oldFiles.push(l.path); if (l.is === 'new') b.newFiles.push(l.path); if (l.is === 'unknown') b.unknownFiles.push(l.path + ' ' + l.status); }); return by; };

    // ---- the old build opens today, from its offline copy ----
    let mark = server.mark();
    await send('Page.navigate', { url: L.ADDRESS });
    let q = await ready();
    const firstScreen = q && q.s;
    if (firstScreen === 'Install') await tap({ text: 'Seguir en el navegador' }, 800);
    let s = await state();
    res.old = { firstScreen, state: s, saveSame: (await rawSave()) === old.save };
    note(`the old build today: ${s.build}; first screen ${firstScreen}, then ${s.screen}; worker ${J(s.reg)}; store ${J(s.caches)}; the save as it was left: ${res.old.saveSame}`);
    if (s.build === NEWBUILD || !res.old.saveSame || s.controller !== 'activated') throw new Error('the phone is not as the old build left it: ' + J(s));
    const look = await server.swChecked(mark, 20000);
    res.old.look = look ? look.status + ' ' + look.url : 'NO request for sw.js in 20 s';
    note('the old page looked for a newer worker: ' + res.old.look + '; requests of this opening: ' + J(server.since(mark)));
    if (EMPTY) {
      /* the site as it is now: nothing there. The old build is opened once more */
      server.setDir('empty');
      mark = server.mark();
      await open();
      await sleep(300);
      q = await ready();
      await server.swChecked(mark, 12000);
      s = await state();
      res.empty = { state: s, saveSame: (await rawSave()) === old.save, requests: server.since(mark) };
      note(`with the site empty (404 for everything) the old build opens: ${s.build} on ${s.screen}; worker ${J(s.reg)}; store ${J(s.caches)}; save untouched ${res.empty.saveSame}; requests ${J(res.empty.requests)}`);
      if (s.build !== old.oldBuild && s.build !== res.old.state.build) finding('EMPTY-SITE', 'with the site empty the old build does not open from its offline copy', s);
    }

    // ---- the switch ----
    server.st.delay = SLOW;
    if (CUT) server.st.cut = { after: CUT, count: 0 };
    server.setDir('new');
    T0 = Date.now();
    lines.push('--- the folder is switched to the new build (time 0) ---');
    let onNew = false;
    for (let opening = 1; opening <= 4 && !onNew; opening++) {
      const o = { opening, how: RELOAD ? 'reload' : 'the address opened again in the same tab', at: Date.now() - T0, states: [] };
      mark = server.mark();
      const docBefore = doc;
      const lineBefore = lines.length;
      await open();
      note(`opening ${opening} starts`);
      let last = '';
      let didLesson = false;
      const t1 = Date.now();
      const limit = LESSON && opening === 1 ? 60000 : CUT && opening === 1 ? 9000 : 30000;
      while (Date.now() - t1 < limit) {
        q = await quick();
        const k = q && !bad(q) ? J([q.b, q.r, q.s]) : 'between pages';
        if (k !== last) { last = k; o.states.push({ at: Date.now() - T0, doc, state: q }); say('page state: ' + k); }
        if (q && !bad(q) && q.b === NEWBUILD && q.r && q.s) { onNew = true; o.newAt = Date.now() - T0; break; }
        if (LESSON && opening === 1 && !didLesson && q && !bad(q) && q.r && q.s === 'Main' && q.b !== NEWBUILD) {
          didLesson = true;
          /* the learner goes straight to day 2's page, and waits there */
          const ok = await tap({ sel: '#gn-stage a[aria-label^="Día 2"]' }, 500);
          say('the learner taps day 2 in the old page: ' + ok + '; now on ' + J(await quick()));
          const tw = Date.now();
          while (Date.now() - tw < 40000 && !lines.slice(lineBefore).some((l) => /worker in charge CHANGED/.test(l))) await sleep(100);
          await sleep(800);
          const mid = await state();
          o.inLesson = { afterMs: Date.now() - T0, state: mid };
          note(`in the old page on day 2's page, the newer worker in charge: ${J({ build: mid.build, screen: mid.screen, reg: mid.reg, caches: mid.caches })}`);
          /* a lesson opened in the old page, now served by the newer worker */
          const nl = loads.length;
          const okRule = await tap({ text: 'Empezar con la regla' }, 1500);
          const inRule = await state();
          await sleep(1500);
          o.inLesson.rule = { tapped: okRule, state: inRule, loaded: loads.slice(nl).map((l) => l.path + ' ' + l.is + (l.sw ? ' via worker' : '')), requests: server.since(mark).filter((x) => /sound|more/.test(x)) };
          note(`the rule opened in the old page: ${J({ build: inRule.build, screen: inRule.screen, errors: inRule.errors, text: inRule.text.slice(0, 80) })}; files it loaded then: ${J(o.inLesson.rule.loaded)}`);
          /* back to the week path: the day's page, then the path */
          await tap({ sel: '#gn-stage [aria-label="Volver al día"], #gn-stage a[href="Today.dc.html"]' }, 900);
          say('back from the rule: ' + J(await quick()));
          await tap({ sel: '#gn-stage [aria-label="Volver al camino de la semana"]' }, 300);
          say('back on the week path tapped');
        }
        await sleep(40);
      }
      await sleep(300);
      o.docs = doc - docBefore;
      o.requests = server.since(mark);
      o.requestTimes = server.log.slice(mark).map((e) => [e.t - T0, e.done - T0, e.status, e.url]);
      o.state = await state();
      o.notes = lines.slice(lineBefore).filter((l) => /page: |navigation|load event|page state/.test(l));
      res.openings.push(o);
      const swReq = server.log.slice(mark).filter((e) => /sw\.js/.test(e.url));
      const lastReq = server.log.slice(mark).reduce((m, e) => Math.max(m, e.done || 0), 0);
      note(`opening ${opening}: ${o.docs} navigation(s); ${onNew ? 'THE NEW BUILD RUNS ' + o.newAt + ' ms after the switch' : 'still ' + (o.state.build || '?') + ' after ' + limit / 1000 + ' s'}; sw.js asked at ${J(swReq.map((e) => e.t - T0))} ms; ${o.requests.length} requests, the last answered at ${lastReq ? lastReq - T0 : '-'} ms; worker ${J(o.state.reg)}; store ${J(o.state.caches)}`);
      console.log(o.notes.map((l) => '     ' + l).join('\n'));
      o.requestKinds = { all: o.requests.length, conditional: o.requests.filter((x) => /conditional/.test(x)).length, answered304: o.requests.filter((x) => /^304/.test(x)).length, underItsHash: o.requests.filter((x) => /\?v=|\?h=/.test(x)).length };
      note('     requests of this opening: ' + J(o.requestKinds) + ' ' + J(o.requests.slice(0, 60)).slice(0, 1500));
      if (CUT && opening === 1) {
        /* the install was cut short: what the phone holds now, and whether the old build still works */
        const mid = await state();
        const cutN = server.log.slice(mark).filter((e) => e.status === 'CUT').length;
        res.cut = { answered: CUT, dropped: cutN, state: mid, saveSame: (await rawSave()) === old.save };
        note(`the connection dropped after ${CUT} files (${cutN} requests got no answer): the page runs ${mid.build} on ${mid.screen}; logic errors ${J(mid.errors)}; worker ${J(mid.reg)}; stores ${J(mid.caches)}; save untouched ${res.cut.saveSame}`);
        /* a fault only if the page the learner has is not sound; when the new build runs already, the files that got no
           answer were outside the install (sound files stored when first used): said, not a fault */
        if (mid.screen !== 'Main' || (mid.errors || []).length) finding('CUT-BROKEN', 'after a connection dropped during the update the page is not sound on the week path', mid);
        if (mid.build === NEWBUILD) note('   (the install was whole before the connection dropped: the requests without answer were for files outside it: ' + J(server.log.slice(mark).filter((e) => e.status === 'CUT').map((e) => e.path || e.url).filter((x, i, a) => a.indexOf(x) === i)) + ')');
        server.st.cut = null;
        note('the connection is back');
      }
      if (!onNew) await server.swChecked(mark, 8000);
    }
    res.onNewAfterOpenings = onNew ? res.openings.length : null;
    res.msToNew = onNew ? res.openings[res.openings.length - 1].newAt : null;
    if (!onNew) { finding('NOT-UPDATED', 'the page still runs the old build after 4 openings', res.openings.map((o) => o.state)); throw new Error('no new build'); }
    await ready();
    await sleep(1500);
    s = await state();
    res.new = { state: s, saveSame: (await rawSave()) === old.save, problems: problems.slice() };
    note(`the new build: ${s.build} on ${s.screen}; logic errors ${J(s.errors)}; worker ${J(s.reg)}; store ${J(s.caches)}; stored text to the letter the old build's: ${res.new.saveSame}; console/page/request problems: ${J(problems)}`);
    note('what the learner reads: ' + s.text);
    if (s.screen !== 'Main' || s.errors.length) finding('OPENS-WRONG', 'the new build does not open on a sound week path', s);
    if (!res.new.saveSame && !LESSON) finding('WROTE-ON-OPENING', 'the stored save changed although nothing was tapped', { now: String(await rawSave()).slice(0, 200) });
    if (problems.length) finding('CONSOLE', 'console errors, page errors or failed requests during the update', problems.slice(0, 8));
    /* the store */
    const stored = await evalIn(`(async () => { const hex = async (buf) => { const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buf)); let s = ''; for (let i = 0; i < 8; i++) s += d[i].toString(16).padStart(2, '0'); return s; }; const out = {}; for (const name of await caches.keys()) { const c = await caches.open(name); out[name] = {}; for (const req of await c.keys()) { const r = await c.match(req); out[name][new URL(req.url).pathname + new URL(req.url).search] = await hex(await r.arrayBuffer()); } } return out; })()`, 20000);
    res.store = {};
    if (bad(stored)) finding('STORE-UNREAD', 'the store could not be read', stored);
    else {
      Object.keys(stored).forEach((k) => { res.store[k] = L.judgeCache(stored[k], oldH, newH); });
      note('the stores and their files: ' + J(Object.keys(stored).map((k) => ({ store: k, new: res.store[k].new, sameInBoth: res.store[k].both, old: res.store[k].old, unknown: res.store[k].unknown }))));
      if (Object.keys(stored).length !== 1 || Object.keys(stored)[0] !== 'epua:' + L.PREFIX + ':' + L.NEWVERSION) finding('STORE', 'not exactly one store of the new version', Object.keys(stored));
      Object.keys(stored).forEach((k) => { if (res.store[k].old || res.store[k].unknown.length) finding('OLD-FILE-STORED', 'the store holds a file that is not the new build\'s', { store: k, old: res.store[k].oldOnly, unknown: res.store[k].unknown }); });
    }
    /* which build's files each page ran */
    await sleep(500);
    res.docs = docsOf();
    Object.keys(res.docs).forEach((d) => { const x = res.docs[d]; note(`navigation ${d}: ${x.n} files (${x.viaWorker} through the worker, ${x.fromDisk} marked «from cache» by DevTools): old ${x.old}, new ${x.new}, same in both ${x.both}, unknown ${x.unknown}, no body ${x['no body']}${x.unknownFiles.length ? ' ' + J(x.unknownFiles) : ''}`); if (x.old && x.new) finding('MIXED-PAGE', 'one page ran files of both builds', { navigation: d, old: x.oldFiles, new: x.newFiles }); });
    /* offline: the server is gone */
    const pBefore = problems.length;
    await server.close();
    await open();
    await sleep(400);
    q = await ready(20000);
    const off = { state: await state() };
    off.tappedDay = await tap({ sel: '#gn-stage a[aria-label^="Día 2"]' }, 900);
    off.tappedRule = await tap({ sel: '#gn-stage a[href="Teach.dc.html"]' }, 1200);
    off.lesson = await state();
    off.problems = problems.slice(pBefore);
    res.offline = off;
    note(`offline (the server closed): opens ${off.state.build} on ${off.state.screen}; then the rule of day 2: ${off.lesson.screen} «${off.lesson.text.slice(0, 70)}» errors ${J(off.lesson.errors)}; problems ${J(off.problems)}`);
    if (off.state.build !== NEWBUILD || off.state.screen !== 'Main' || off.lesson.screen !== 'Teach' || off.lesson.errors.length) finding('OFFLINE', 'offline the new build does not open, or its lesson does not', { open: off.state, lesson: off.lesson });
  } catch (e) {
    note('STOPPED: ' + (e.stack || e));
    res.stopped = String(e.message);
    findings.push({ id: 'STOPPED', what: String(e.message) });
  }
  await stop();
  res.findings = findings;
  fs.writeFileSync(path.join(L.OUT, tag + '-update-raw.log'), lines.join('\n') + '\n');
  const f = L.writeOut(tag + '-update-raw.json', res);
  console.log('written ' + f + ' and its .log; findings: ' + (findings.length ? findings.map((x) => x.id).join(', ') : 'none'));
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(2); });
