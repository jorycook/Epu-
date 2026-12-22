/* R5 with an oracle: tabs of one build only (no old page), events late and in pieces; whatever any tab did must be held */
const { run } = require('./fuzzb.js');
const res = {};
for (const nb of ['land', 'docs']) for (const shape of ['two', 'three']) {
  let fails = 0; const kinds = {};
  for (let seed = 1; seed <= 200; seed++) {
    let r; try { r = run(seed, 'd0aaaa3', { noOld: true, newBuild: nb, two: true, three: shape === 'three', rounds: 50 }); } catch (e) { fails++; kinds['THREW ' + e.message.slice(0, 60)] = 1; continue; }
    if (r.bad.length) { fails++; const k = r.bad[0].replace(/^round \d+: /, '').replace(/a1u\d\dd\d(\.c\d)?/g, 'ID').replace(/\d+/g, '#').slice(0, 50); kinds[k] = (kinds[k] || 0) + 1; if (nb === 'land' && fails <= 3) console.log('land', shape, 'seed', seed, r.bad.slice(0, 2).join(' | '), '\n   trail: ' + r.trail.slice(-10).join(' · ')); }
  }
  res[nb + ' ' + shape] = fails + ' of 200 ' + JSON.stringify(kinds);
}
console.log(res);
