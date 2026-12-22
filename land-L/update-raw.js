// A newer build that is stored while the page is still loading, in a browser with NO debugger attached to its service
// workers (Playwright attaches one to every worker, and a worker under a debugger is never stopped for being idle).
// Chromium is started by hand and only the page is driven, over the DevTools protocol.
// usage: node update-raw.js <epua-app dir> <test folder> <port> <debug port> <rounds> [storm]
//   storm: the page asks its worker for a file every 4 ms during its first 600 ms (so the race is lost nearly every time)
// For each round in which the newer worker was left waiting: either (odd failures) the page is left alone and watched
// for 100 s, or (even failures) it is reloaded at once and the reload is timed.
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { execFileSync, spawn } = require('child_process');

const APPDIR = path.resolve(process.argv[2]);
const TESTNAME = process.argv[3] || 'dist-test-raw';
const PORT = +(process.argv[4] || 8979);
const DPORT = +(process.argv[5] || 9341);
const ROUNDS = +(process.argv[6] || 16);
const STORM = process.argv[7] === 'storm';
const DIR = path.join(APPDIR, TESTNAME);
const BASE = 'http://localhost:' + PORT + '/';
const CHROME = '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome';
const build = (env) => execFileSync(process.execPath, ['build.mjs'], { cwd: APPDIR, env: { ...process.env, EPUA_OUT: TESTNAME, EPUA_DOCS: '', EPUA_BUILD_DATE: 'probe build', ...env }, stdio: 'ignore' });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
let T0 = Date.now();
const at = () => '+' + String(Date.now() - T0).padStart(6, ' ');
let lines = [];
const say = (s) => { lines.push(at() + ' ' + s); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const serve = () => new Promise((done) => {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(DIR, p);
    if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { say('server 404 ' + req.url); res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('not found'); return; }
    if (!/storm/.test(req.url)) say('server 200 ' + req.url);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    fs.createReadStream(f).pipe(res);
  });
  server.listen(PORT, '127.0.0.1', () => done(server));
});

(async () => {
  build({ EPUA_APP_VERSION: '0.1-raw-0' });
  const server = await serve();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'epua-raw-'));
  const chrome = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run', '--disable-default-apps', '--disable-features=OptimizationHints,MediaRouter,Translate', '--remote-debugging-port=' + DPORT, '--user-data-dir=' + profile, '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
  let targets = null;
  for (let i = 0; i < 100 && !targets; i++) { await sleep(150); try { targets = await (await fetch('http://127.0.0.1:' + DPORT + '/json/list')).json(); } catch (e) {} }
  const pageTarget = targets.filter((t) => t.type === 'page')[0];
  /* a session on the page alone: nothing is attached to any worker */
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let seq = 0;
  const waiting = {};
  const on = {};
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && waiting[d.id]) { const w = waiting[d.id]; delete waiting[d.id]; d.error ? w.j(new Error(JSON.stringify(d.error))) : w.r(d.result); } else if (d.method && on[d.method]) on[d.method](d.params);
  };
  const send = (method, params) => new Promise((r, j) => { const id = ++seq; waiting[id] = { r, j }; ws.send(JSON.stringify({ id, method, params: params || {} })); });
  const within = (p, ms, what) => Promise.race([p, sleep(ms).then(() => 'TIMED OUT: ' + what)]);
  const evalIn = async (expr, ms = 5000) => { const r = await within(send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }), ms, 'evaluate'); return typeof r === 'string' ? r : r.exceptionDetails ? 'EXCEPTION ' + JSON.stringify(r.exceptionDetails).slice(0, 200) : r.result.value; };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Runtime.addBinding', { name: '__probeNote' });
  on['Runtime.bindingCalled'] = (p) => { if (p.name === '__probeNote') say('page: ' + p.payload); };
  let loads = 0;
  on['Page.loadEventFired'] = () => { loads += 1; say('page load event'); };
  on['Page.frameNavigated'] = (p) => { if (!p.frame.parentId) say('page navigated'); };
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `(() => {
    const note = (n) => { try { window.__probeNote(n + ' at ' + Math.round(performance.now()) + ' ms'); } catch (e) {} };
    if (!('serviceWorker' in navigator)) return;
    note('starts, worker in charge: ' + (navigator.serviceWorker.controller ? navigator.serviceWorker.controller.state : 'none'));
    navigator.serviceWorker.addEventListener('controllerchange', () => note('worker in charge CHANGED'));
    navigator.serviceWorker.getRegistration().then((r) => { if (!r) return; note('registration: installing ' + (r.installing ? r.installing.state : '-') + ', waiting ' + (r.waiting ? r.waiting.state : '-')); r.addEventListener('updatefound', () => { note('newer worker found'); const w = r.installing; if (w) w.addEventListener('statechange', () => note('newer worker ' + w.state)); }); });
    ${STORM ? "const t0 = performance.now(); const id = setInterval(() => { if (performance.now() - t0 > 600) clearInterval(id); else fetch('./manifest.webmanifest?storm').catch(() => {}); }, 4);" : ''}
  })()` });
  const ready = async () => { for (let i = 0; i < 100; i++) { const ok = await evalIn("document.documentElement.classList.contains('gn-ready') && !!document.querySelector('#gn-stage > .sc-host')", 2000); if (ok === true) return true; await sleep(150); } return false; };
  const stateOf = () => evalIn(`(async () => { const r = await navigator.serviceWorker.getRegistration(); return { build: window.__gnBuild, waiting: r && r.waiting ? r.waiting.state : null, installing: r && r.installing ? r.installing.state : null, active: r && r.active ? r.active.state : null, clock: Math.round(performance.now()), screen: (document.querySelector('#gn-stage .sc-host .sc-host') || { getAttribute: () => null }).getAttribute('data-sc-name') }; })()`);
  const reload = async (ms) => { const n = loads; const t = Date.now(); send('Page.reload').catch(() => {}); while (loads === n && Date.now() - t < ms) await sleep(50); return loads > n ? Date.now() - t : null; };

  await send('Page.navigate', { url: BASE + '?sw' });
  await ready();
  for (let i = 0; i < 100; i++) { if ((await evalIn('!!navigator.serviceWorker.controller')) === true) break; await sleep(150); }
  await sleep(2500);
  let s = await stateOf();
  console.log('start: ' + JSON.stringify(s) + (STORM ? ' (storm on)' : ''));
  let fails = 0;
  let k = 0;
  const outcomes = [];
  while (k < ROUNDS) {
    k += 1;
    lines = [];
    T0 = Date.now();
    const was = (await stateOf()).build;
    /* the racy order of the app check as it was: the build is made while the open page's own look is still to come */
    say(`round ${k}: the build starts (the page shows ${was})`);
    build({ EPUA_APP_VERSION: '0.1-raw-' + k });
    say('the build is done; RELOAD');
    const took = await reload(20000);
    say('the reload ' + (took === null ? 'DID NOT END in 20 s' : 'took ' + took + ' ms'));
    /* watched closely for 4 s: the moment the page shows the newer build */
    const tw = Date.now();
    let sw = null;
    while (Date.now() - tw < 4000) { const b = await evalIn('window.__gnBuild', 1500); if (typeof b === 'string' && b !== was && !/^TIMED|^EXC/.test(b)) { sw = Date.now() - tw; break; } await sleep(40); }
    s = await stateOf();
    say((sw === null ? 'not switched in 4 s: ' : 'switched ' + sw + ' ms after the reload ended: ') + JSON.stringify(s));
    const stuck = s && typeof s === 'object' && s.waiting === 'installed' && s.build === was;
    if (!stuck) {
      const early = lines.some((l) => /newer worker installed|worker in charge CHANGED/.test(l) && +(l.match(/at (\d+) ms/) || [0, 9999])[1] < 600);
      outcomes.push((s && s.build !== was ? 'switched' : 'NOT switched, nothing waiting') + (early ? ' (the newer worker came while the page was loading)' : ''));
      console.log(`round ${k}: ${outcomes[outcomes.length - 1]}; ${sw} ms; ${lines.filter((l) => /page: (newer worker|worker in charge)/.test(l)).map((l) => l.replace(/^\+\s*\d+ page: /, '')).join('; ')}`);
      /* the racy order: the next build starts half a second after the page restarted, before its own look (1.7 s) */
      await sleep(500);
      continue;
    }
    fails += 1;
    if (fails % 2 === 1) {
      /* left alone: when does the newer worker take charge, and what does the page do then? */
      let took2 = null;
      for (let t = 0; t < 100; t += 2) { await sleep(2000); const x = await stateOf(); if (x && typeof x === 'object' && (x.waiting !== 'installed' || x.build !== was)) { took2 = x; break; } }
      say('left alone: ' + (took2 ? 'the state changed: ' + JSON.stringify(took2) : 'NOTHING changed in 100 s'));
      await sleep(1500);
      const after = await stateOf();
      say('a moment later: ' + JSON.stringify(after));
      const r2 = await reload(40000);
      say('then a reload ' + (r2 === null ? 'DID NOT END in 40 s' : 'took ' + r2 + ' ms'));
      await ready();
      const fin = await stateOf();
      say('after it: ' + JSON.stringify(fin));
      outcomes.push('waiting, left alone: ' + (took2 ? 'changed after about ' + Math.round((Date.now() - T0) / 1000) + ' s of the round' : 'never') + '; reload ' + (r2 === null ? 'hung' : r2 + ' ms') + '; then ' + (fin && fin.build));
    } else {
      const r2 = await reload(60000);
      say('reloaded at once: the reload ' + (r2 === null ? 'DID NOT END in 60 s' : 'took ' + r2 + ' ms'));
      await ready();
      const fin = await stateOf();
      say('after it: ' + JSON.stringify(fin));
      outcomes.push('waiting, reloaded at once: ' + (r2 === null ? 'hung 60 s' : r2 + ' ms') + '; then ' + (fin && fin.build));
    }
    console.log(`--- round ${k}: the newer worker was left WAITING ---`);
    console.log(lines.join('\n'));
    await sleep(3000);
  }
  console.log('outcomes:\n' + outcomes.map((o, i) => `  ${i + 1}. ${o}`).join('\n'));
  ws.close();
  chrome.kill();
  server.close();
  await sleep(500);
  fs.rmSync(profile, { recursive: true, force: true });
  build({});
})().catch((e) => { console.error(e); process.exit(2); });
