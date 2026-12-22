// Resolve the conflicts of «K onto N»: both groups added a block at the same place. Each hunk becomes ours, a
// separator given here, theirs; a hunk may instead be replaced whole by text given here.
const fs = require('fs');
function resolve(file, plan) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  const out = [];
  let n = 0, state = 0, ours = [], theirs = [];
  for (const line of lines) {
    if (state === 0 && /^<<<<<<< /.test(line)) { n++; state = 1; ours = []; theirs = []; continue; }
    if (state === 1 && /^=======$/.test(line)) { state = 2; continue; }
    if (state === 2 && /^>>>>>>> /.test(line)) {
      state = 0;
      const p = plan[n];
      if (!p) throw new Error(file + ': no plan for hunk ' + n);
      if (p.whole) out.push(...p.whole(ours, theirs));
      else out.push(...ours, ...(p.between || []), ...theirs);
      continue;
    }
    (state === 1 ? ours : state === 2 ? theirs : out).push(line);
  }
  if (state !== 0) throw new Error(file + ': unbalanced markers');
  if (n !== Object.keys(plan).length) throw new Error(file + ': ' + n + ' hunks, plan has ' + Object.keys(plan).length);
  fs.writeFileSync(file, out.join('\n'));
  console.log(file + ': ' + n + ' hunks resolved');
}
resolve('check/flows-test.js', {
  1: {},
  2: { whole: (ours, theirs) => {
    if (ours.length !== 2 || theirs.length !== 3) throw new Error('hunk 2 is not the sentence expected');
    return [
      '//   (ONLY=I runs part I alone, ONLY=S part S, ONLY=V part V, ONLY=W part W, ONLY=Y part Y, ONLY=R part R, ONLY=N',
      '//   part N, ONLY=K part K; I and V take about three minutes each, W two, Y about five, R about two, N about four,',
      '//   K about seven. With ONLY=K, STEPS=K3,K5 runs the steps of part K whose names begin that way.)',
    ];
  } },
  3: { between: ['}', ''] },
  4: {},
});
resolve('check/platform-test.js', { 1: { between: ['      }'] } });
resolve('brief/BRIEF-core.md', { 1: { whole: (ours, theirs) => {
  // ours: N's paragraph on the page of a rule, then the old C.view line; theirs: K's C.view line (with `runs`)
  const view = ours.findIndex((l) => /^- `C\.view\(state\)`/.test(l));
  if (view < 0 || theirs.length !== 1 || !/^- `C\.view\(state\)`/.test(theirs[0]) || view !== ours.length - 1) throw new Error('BRIEF-core hunk is not the one expected');
  return ours.slice(0, view).concat(theirs);
} } });
