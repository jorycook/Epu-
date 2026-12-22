// a copy of the built app with the layout of group K's new states broken (for the trial of the platform test's new
// states): node mklayout.js <name> P1,P2,…
'use strict';
const fs = require('fs');
const path = require('path');
const [name, which] = process.argv.slice(2);
const src = path.join(__dirname, 'app');
const dst = path.join(__dirname, 'broken', name);
const B = {
  /* the runner's line («El reloj esperó…», «Seguís donde estabas.») out of its band */
  P1: ['screens-more.js', '<div role=\\"status\\" style=\\"grid-area: 1 / 1\\">{{ bandSays }}', '<div role=\\"status\\" style=\\"position: absolute; left: 20px; top: 600px\\">{{ bandSays }}'],
  /* the ground under the pause sheet of a timed part lets the paper be read */
  P2: ['screens-more.js', "pausedGround: byAudio ? 'rgba(27, 36, 64, 0.5)' : '#1B2440',", "pausedGround: 'rgba(27, 36, 64, 0.5)',"],
  /* what a part takes is longer than its place in the tab's row */
  P3: ['screens-more.js', "pre: audios + say.pre, min: say.min, unit: say.unit };", "pre: audios + say.pre, min: say.min, unit: say.unit + ' de reloj seguido sin parar' };"],
  /* the line about the time that was left is not between the band and the paper */
  P4: ['screens-more.js', '<div role=\\"status\\" style=\\"flex-shrink: 0\\"><sc-if value=\\"{{ resumedOn }}\\"', '<div role=\\"status\\" style=\\"flex-shrink: 0; position: absolute; left: 0; top: 420px\\"><sc-if value=\\"{{ resumedOn }}\\"'],
  /* the week test's line about a test under way takes two lines on the small phone */
  P5: ['screens-more.js', 'font-size: 13px; font-weight: 700; line-height: 1.45; text-align: center\\">{{ goingLine }}', 'font-size: 24px; font-weight: 700; line-height: 1.45; text-align: center\\">{{ goingLine }}'],
  /* the briefing's line on the clocks is long enough to push its rules under the fold */
  P6: ['screens-more.js', "time: 'Cada parte tiene su reloj; si la app se interrumpe, espera.' + (readP2 ? '' : ' En la escucha manda el audio.'),", "time: 'Cada parte tiene su reloj; si la app se interrumpe, espera.' + (readP2 ? '' : ' En la escucha manda el audio.') + ' Esta frase de prueba ocupa varias líneas más en el teléfono chico.'.repeat(5),"],
};
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
for (const k of which.split(',')) {
  const [file, old, neu] = B[k];
  const f = path.join(dst, 'assets', file);
  let text = fs.readFileSync(f, 'utf8');
  const n = text.split(old).length - 1;
  if (n !== 1) { console.error(k + ': expected one place, found ' + n); process.exit(2); }
  fs.writeFileSync(f, text.replace(old, () => neu));
  console.log(k, 'broken');
}
console.log('broken copy at', dst);
