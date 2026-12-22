// Probe: can a learner pick A2 by hand on the old build's goal step 3?
const T = require('./v.js');
const fs = require('fs');
(async () => {
  const commit = process.argv[2] || 'd0aaaa3';
  const prof = T.V + '/phones/probe-a2';
  fs.rmSync(prof, { recursive: true, force: true });
  const server = await T.serve(); server.use(commit);
  const ctx = await T.phone(prof);
  try {
    const page = await ctx.newPage();
    await page.goto(T.ADDR); await T.up(page);
    if ((await T.scr(page)) === 'Install') await T.hit(page, 'Seguir en el navegador', 700);
    await T.hit(page, T.just('casa'), 200);
    await T.hit(page, 'Siguiente', 500);
    await T.hit(page, T.just('Elegir mi nivel'), 500);
    const b = await page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-label^="A"], #gn-stage button[aria-label^="B"]')].map((x) => ({ label: x.getAttribute('aria-label'), disabled: x.disabled, ariaDisabled: x.getAttribute('aria-disabled'), pressed: x.getAttribute('aria-pressed') })));
    console.log(JSON.stringify(b));
    await page.locator('#gn-stage button[aria-label^="A2,"]').tap({ force: true, timeout: 3000 }).catch((e) => console.log('forced tap: ' + String(e.message).split('\n')[0]));
    await page.waitForTimeout(500);
    console.log('after a forced tap: pressed ' + JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('#gn-stage button[aria-pressed="true"]')].map((x) => x.getAttribute('aria-label') || x.textContent.trim()))) + ' | saved ' + (await T.stored(page)));
    console.log((await T.txt(page)).slice(0, 500));
  } finally { await ctx.close(); await server.stop(); fs.rmSync(prof, { recursive: true, force: true }); }
})();
