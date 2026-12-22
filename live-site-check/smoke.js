/* A look at the public site from a real browser: it loads, it is the tested build, it sets itself up for offline use,
   a first visit goes through by taps to the first lesson, a clip is fetched, and all of it works again offline. */
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');
const URL = process.argv[2] || 'https://jorycook.github.io/Epu-/';
const DOCS = '/home/user/epu-/docs';
const OUT = path.join(__dirname, 'shots');
const results = [];
const check = (ok, what, detail) => { results.push(!!ok); console.log((ok ? '  ok   ' : '  FAIL ') + what + (ok || detail === undefined ? '' : '\n        ' + JSON.stringify(detail).slice(0, 900))); };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exact = (t) => new RegExp('^\\s*' + esc(t) + '\\s*$');
(async () => {
  const browser = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY }, args: ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--no-first-run', '--disable-default-apps'] });
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const page = await ctx.newPage();
  const problems = [];
  const sounds = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push('console ' + m.type() + ': ' + m.text().slice(0, 300)); });
  page.on('pageerror', (e) => problems.push('page error: ' + String(e.message).slice(0, 300)));
  page.on('requestfailed', (r) => problems.push('request failed: ' + r.url() + ' ' + ((r.failure() || {}).errorText || '')));
  const all = [];
  page.on('request', (r) => { all.push('req ' + r.method() + ' ' + r.url().replace(URL, '') + ' [' + r.resourceType() + ']'); });
  page.on('response', (r) => {
    all.push('res ' + r.status() + ' ' + r.url().replace(URL, '') + (r.fromServiceWorker() ? ' (worker)' : ''));
    if (r.status() >= 400) problems.push('http ' + r.status() + ': ' + r.url());
    if (/assets\/gn-sound-(?!index)[a-z0-9-]+\.js/i.test(r.url())) sounds.push({ url: r.url().replace(URL, ''), status: r.status(), sw: r.fromServiceWorker() });
  });
  /* count what is really played: a buffer started, or a media element told to play */
  await ctx.addInitScript(() => {
    window.__played = 0;
    try { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__played += 1; return st.apply(this, arguments); }; } catch (e) {}
    try { const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__played += 1; return pl.apply(this, arguments); }; } catch (e) {}
  });
  const played = () => page.evaluate(() => window.__played);
  const ready = () => page.waitForFunction(() => document.documentElement.classList.contains('gn-ready'), null, { timeout: 45000 });
  const screenOf = () => page.evaluate(() => { const st = document.querySelector('#gn-stage'); const h = st && st.querySelector(':scope > .sc-host'); const inner = h && h.querySelector('.sc-host'); return inner ? inner.getAttribute('data-sc-name') : h ? h.getAttribute('data-sc-name') : null; });
  const text = () => page.evaluate(() => ((document.querySelector('#gn-stage') || {}).innerText || '').replace(/\s+/g, ' ').trim());
  const health = () => page.evaluate(() => ({ errors: [...document.querySelectorAll('.sc-logic-error,.sc-placeholder-error')].map((e) => e.textContent.slice(0, 120)), unresolved: document.querySelectorAll('.sc-interp.sc-missing,.sc-interp.sc-unresolved').length }));
  const control = (what) => (what && what.sel ? page.locator(what.sel).first() : page.locator('#gn-stage').locator('button, a').filter({ hasText: what }).first());
  const tap = async (what, wait = 450) => { await control(what).tap({ timeout: 8000 }); await page.waitForTimeout(wait); };
  const shot = (name) => page.screenshot({ path: path.join(OUT, name + '.png') });
  const keys = () => page.evaluate(() => Object.keys(localStorage).sort());

  const t0 = Date.now();
  const resp = await page.goto(URL, { waitUntil: 'load', timeout: 60000 });
  await ready();
  check(resp.status() === 200, 'the site answers (http ' + resp.status() + ', ' + (Date.now() - t0) + ' ms to a ready app)');
  const local = fs.readFileSync(path.join(DOCS, 'index.html'), 'utf8');
  const markLocal = (/data-gn-doc="([0-9a-f]+)"/.exec(local) || [])[1];
  const markLive = await page.evaluate(() => document.documentElement.getAttribute('data-gn-doc') || (document.querySelector('[data-gn-doc]') || { getAttribute() { return null; } }).getAttribute('data-gn-doc'));
  check(!!markLocal && markLive === markLocal, 'the page carries the mark of the tested build (' + markLive + ')', { markLive, markLocal });
  check((await screenOf()) === 'Install' && (await text()).includes("Agregá Epu'ã a tu pantalla de inicio"), 'a first visit from an iPhone shows the install page', { on: await screenOf(), head: (await text()).slice(0, 120) });
  await shot('1-install');
  const sw = await page.evaluate(() => navigator.serviceWorker.ready.then((r) => ({ scope: r.scope, state: r.active && r.active.state })));
  check(sw.scope === URL, 'the offline worker is registered for the site\'s own folder (' + sw.scope + ', ' + sw.state + ')', sw);
  await tap('Seguir en el navegador', 700);
  check((await screenOf()) === 'Goal' && (await text()).includes('¿Para qué querés aprender guaraní?'), '«Seguir en el navegador» opens the goal screen', { on: await screenOf() });
  await shot('2-goal');
  for (const t of ['hablar con mi familia', 'mi trabajo', 'salud', 'casa', 'WhatsApp']) await tap(exact(t), 250);
  await tap('Siguiente', 500);
  check((await text()).includes('¿Desde dónde empezás?'), 'step 2 of the goal screen');
  await tap(exact('sé de qué se habla en casa'), 250);
  await tap(exact('frases hechas'), 300);
  await tap(exact('Elegir mi nivel'), 500);
  await tap('Tejé el primer hilo', 900);
  await shot('3-goal-woven');
  await tap({ sel: '#gn-stage a[href="Main.dc.html"]:has-text("Empezar")' }, 900);
  check((await screenOf()) === 'Main', 'the plan made, the week path opens', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await shot('4-week-path');
  const ks = await keys();
  const key = ks.filter((k) => /^epua\.v1:/.test(k) && !/\.(browser|copy|erased)$/.test(k) && !/\./.test(k.replace(/^epua\.v1:/, '')))[0] || ks.filter((k) => /^epua\.v1:[^.]*$/.test(k))[0];
  const stored = await page.evaluate((k) => ({ save: localStorage.getItem(k), copy: localStorage.getItem(k + '.copy') }), key);
  let s = null; try { s = JSON.parse(stored.save); } catch (e) {}
  check(!!s && s.v === 2 && s.started === true && (s.level === 'A1' || s.level == null) && !!s.plan, 'the progress is saved under ' + key + ' in the new form, with its plan', { keys: ks, s: s && { v: s.v, started: s.started, level: s.level, plan: s.plan } });
  check(stored.copy != null && stored.copy === stored.save, 'and its safety copy beside it, the same to the letter', { copy: stored.copy == null ? null : stored.copy.length, save: stored.save && stored.save.length });
  const counts = await page.evaluate(() => { const C = window.gnCourse; const w = C && C.written ? C.written('A1') : null; return w ? { days: w.days, whole: w.whole, units: w.units } : null; });
  console.log('       course on the site: ' + JSON.stringify(counts));
  await tap({ sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 800);
  check((await screenOf()) === 'Today', 'day 1 opens', { on: await screenOf(), head: (await text()).slice(0, 160) });
  await tap('Empezar con la regla', 900);
  const lesson = await screenOf();
  check(lesson === 'Teach', 'its first lesson opens', { on: lesson, head: (await text()).slice(0, 160) });
  await shot('5-lesson');
  const listen = page.locator('#gn-stage [aria-label^="Escuchar"]').first();
  const hasListen = (await listen.count()) > 0;
  const p0 = await played();
  if (hasListen) { await listen.tap({ timeout: 8000 }); await page.waitForTimeout(3000); }
  const p1 = await played();
  check(hasListen && p1 > p0 && sounds.some((x) => x.status === 200), 'a tap on a listen button («' + (hasListen ? await listen.getAttribute('aria-label') : '') + '») plays a clip (' + sounds.map((x) => x.url + ' ' + x.status).slice(0, 3).join(', ') + ')', { hasListen, played: [p0, p1], sounds });
  let h = await health();
  check(!h.errors.length && !h.unresolved, 'no error and no unfilled hole on the lesson screen', h);

  /* the whole build is put by for offline use: wait for the worker to finish, then cut the network */
  const cached = await page.evaluate(async () => { const names = await caches.keys(); let n = 0; for (const c of names) n += (await (await caches.open(c)).keys()).length; return { names, n }; });
  console.log('       caches: ' + JSON.stringify(cached));
  await ctx.setOffline(true);
  const before = problems.length;
  const allBefore = all.length;
  const offSounds = sounds.length;
  await page.reload({ waitUntil: 'load', timeout: 60000 });
  await ready();
  const offOn = await screenOf();
  check(offOn === 'Main' || offOn === 'Teach' || offOn === 'Today', 'with the network cut, the app opens again from what it put by (on ' + offOn + ')', { on: offOn, head: (await text()).slice(0, 160) });
  const s2 = await page.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, key);
  check(!!s2 && s2.started === true, 'and the progress is still there');
  if (offOn === 'Main') { await tap({ sel: '#gn-stage a[href="Today.dc.html"]' }, 800); }
  if ((await screenOf()) === 'Today') await tap('regla', 900);
  const l2 = page.locator('#gn-stage [aria-label^="Escuchar"]').first();
  const q0 = await played();
  if ((await l2.count()) > 0) { await l2.tap({ timeout: 8000 }); await page.waitForTimeout(3000); }
  const q1 = await played();
  const off = sounds.slice(offSounds);
  check((await screenOf()) === 'Teach', 'the lesson opens offline', { on: await screenOf() });
  check(q1 > q0 && off.length > 0 && off.every((x) => x.status === 200 && x.sw), 'offline, the listen button plays its clip, from what the worker put by (' + off.map((x) => x.url + ' ' + x.status + (x.sw ? ' from the worker' : '')).slice(0, 3).join(', ') + ')', { played: [q0, q1], off });
  await shot('6-lesson-offline');
  if (process.env.DEBUG_ALL) console.log('       after going offline:\n         ' + all.slice(allBefore).filter((x) => /sound|^req/.test(x)).join('\n         '));
  const offProblems = problems.slice(before);
  check(offProblems.length === 0, 'nothing failed while offline', offProblems.slice(0, 8));
  await ctx.setOffline(false);
  check(problems.length === 0, 'no console error or warning, page error or failed request in the whole visit', problems.slice(0, 10));
  await browser.close();
  const bad = results.filter((x) => !x).length;
  console.log(`\n${results.length - bad} checks passed, ${bad} failed`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('STOPPED: ' + (e && e.stack || e)); process.exit(2); });
