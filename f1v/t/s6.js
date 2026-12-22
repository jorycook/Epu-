// S6 (claim C6): the page's mark.
//   EPUA_NEW=<dir> node t/s6.js a <commit> <label>   the ordinary update with the old build's real service worker: page loads
//   node t/s6.js b <commit>                         the old page at the first load only, the new build's scripts; a clip played
//   node t/s6.js c <commit>                         the old page at every load
'use strict';
const fs = require('fs');
const path = require('path');
const H = require('./h.js');
const { L, J, P } = H;
const part = process.argv[2];
const commit = process.argv[3] || 'f8b610e';
const label = process.argv[4] || 'land';
const tag = 's6-' + part + '-' + commit + (part === 'a' ? '-' + label + '-' + (process.argv[5] || '1') : '');
const { note, lines } = H.logger();
const res = { part, commit, label };
const NEWBUILD = (/__gnBuild = "([^"]+)"/.exec(fs.readFileSync(path.join(L.NEWDIR, 'assets/build.js'), 'utf8')) || [])[1];
(async () => {
  if (part === 'a') {
    const env = await H.setup(commit, tag, { sw: true });
    try {
      env.server.setDir('new');
      const page = await L.newPage(env.ctx, 'update', env.problems, {});
      const navs = []; let loads = 0;
      page.on('framenavigated', (f) => { if (f === page.mainFrame()) navs.push(Date.now()); });
      page.on('load', () => { loads += 1; });
      const m = env.server.mark();
      const t0 = Date.now();
      await page.goto(L.ADDRESS);
      const seen = [];
      let at = null;
      while (Date.now() - t0 < 30000) {
        const b = await page.evaluate(() => window.__gnBuild).catch(() => null);
        if (b && seen[seen.length - 1] !== b) seen.push(b);
        if (b === NEWBUILD && at == null && (await H.scr(page))) at = Date.now() - t0;
        if (at != null && Date.now() - t0 > at + 7000) break;
        await page.waitForTimeout(150);
      }
      await L.ready(page).catch(() => {});
      const st = await page.evaluate((k) => ({ build: window.__gnBuild, mark: document.documentElement.getAttribute('data-gn-doc'), asked: sessionStorage.getItem(k + '.doc'), index: Array.isArray(window.__gnSoundFiles), stored: (localStorage.getItem(k) || '').slice(0, 8) }), 'epua.v1:/').catch((e) => ({ failed: String(e) }));
      const docs = env.server.log.slice(m).filter((e) => e.dest === 'document').map((e) => e.status + ' ' + e.url + ' [' + e.from + ']');
      res.out = { new: NEWBUILD, buildsSeen: seen, msToNew: at, pageLoads: loads, navigations: navs.length, documentRequestsAtServer: docs, end: st, screen: await H.scr(page), problems: env.problems.filter((p) => !/ERR_ABORTED/.test(p.what)).slice(0, 4) };
      note(J(res.out));
    } catch (e) { note('STOPPED ' + (e.stack || e)); res.stopped = String(e.message); }
    await env.close();
  } else {
    const env = await H.setup('new', tag, { fresh: true });
    try {
      const oldPage = fs.readFileSync(path.join(L.dirOf(commit), 'index.html'));
      const mark = (String(fs.readFileSync(path.join(L.NEWDIR, 'index.html'))).match(/data-gn-doc="([0-9a-f]+)"/) || [])[1] || null;
      note('new build ' + NEWBUILD + ': the page\'s mark ' + mark + '; gn-app.js carries it: ' + fs.readFileSync(path.join(L.NEWDIR, 'assets', 'gn-app.js'), 'utf8').includes(mark) + '; the old page (' + commit + ') carries a mark: ' + /data-gn-doc/.test(String(oldPage)) + ', loads the sound index: ' + /gn-sound-index\.js/.test(String(oldPage)));
      env.server.setDir('new');
      const page = await L.newPage(env.ctx, 'mixed', [], {});
      const errs = [];
      page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
      let loads = 0;
      await page.route((url) => url.href.startsWith(L.BASE), (route) => {
        if (route.request().resourceType() !== 'document') return route.continue();
        loads += 1;
        if (part === 'c' || loads === 1) return route.fulfill({ status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }, body: oldPage });
        return route.continue();
      });
      await page.goto(L.BASE, { waitUntil: 'commit' }).catch(() => {});
      for (let k = 0; k < 60; k++) { await page.waitForTimeout(250); if (await page.evaluate(() => document.documentElement.classList.contains('gn-ready') && !!document.querySelector('#gn-stage > .sc-host')).catch(() => false)) break; }
      await L.ready(page).catch(() => {});
      await page.waitForTimeout(4000);
      const got = await page.evaluate((k) => ({ build: window.__gnBuild, mark: document.documentElement.getAttribute('data-gn-doc'), index: Array.isArray(window.__gnSoundFiles), asked: sessionStorage.getItem(k + '.doc'), up: !!document.querySelector('#gn-stage > .sc-host'), stored: Object.keys(localStorage) }), 'epua.v1:/');
      note('document loads ' + loads + '; ' + J(got) + '; screen ' + (await H.scr(page)) + '; page errors ' + J(errs));
      res.loads = loads; res.got = got;
      /* the app used: a learner's first run, day 1, the words' sound page: a clip played */
      if ((await H.scr(page)) === 'Install') await L.tap(page, 'Seguir en el navegador', 700);
      await L.tap(page, 'hablar con mi familia', 300); await L.tap(page, L.exact('casa'), 300); await L.tap(page, 'Siguiente', 600); await L.tap(page, 'Empezar en A1', 600); await L.tap(page, 'Tejé el primer hilo', 900);
      await L.tap(page, { sel: '#gn-stage [role="dialog"][aria-modal="true"] a[href="Main.dc.html"]' }, 900);
      await L.tap(page, { sel: '#gn-stage a[href="Today.dc.html"]:has-text("Empezar")' }, 700);
      await L.tap(page, { sel: '#gn-stage a[href="Words.dc.html"]' }, 800);
      const played = await page.evaluate(() => { window.__plays = []; const p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__plays.push(this.currentSrc || this.src || 'audio'); return p.apply(this, arguments); }; try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { const s = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__plays.push('buffer ' + (this.buffer ? Math.round(this.buffer.duration * 1000) + ' ms' : '')); return s.apply(this, arguments); }; } } catch (e) {} return true; });
      await L.tap(page, { sel: '#gn-stage button[aria-label="Escuchar la palabra del par 1"]' }, 400);
      const opened = await page.waitForFunction(() => { const b = document.evaluate('//*[@id="gn-stage"]//button[@aria-label="Escuchar la palabra del par 1"]/following-sibling::div[1]//button[1]', document, null, 9, null).singleNodeValue; return b && !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }, null, { timeout: 12000 }).then(() => true, () => false);
      const t = await L.allText(page);
      res.clip = { screen: await H.scr(page), plays: await page.evaluate(() => window.__plays), optionsOpened: opened, saysNotRecorded: /todavía no está grabado/.test(t), state: await page.evaluate(() => { try { const C = window.gnCourse; const d = C.day('a1u01d1'); const p = d.words.sound.pairs[0]; return { files: (window.__gnSoundFiles || []).length, soundWanted: C.soundWanted ? C.soundWanted() : null }; } catch (e) { return String(e); } }), reads: t.slice(0, 200) };
      note('a clip in the words lesson: ' + J(res.clip) + '; page errors ' + J(errs) + '; document loads in all ' + loads);
    } catch (e) { note('STOPPED ' + (e.stack || e) + ' ' + J(e.controls || []).slice(0, 300)); res.stopped = String(e.message); }
    await env.close();
  }
  res.log = lines;
  H.save(tag + '.json', res);
  console.log('RESULT ' + tag + (res.stopped ? ' STOPPED' : ' done'));
})();
