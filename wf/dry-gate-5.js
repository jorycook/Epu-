// a dry run of gate-5.js: the script's body with stand-in agents, to see that it parses and that every prompt is built
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/gate-5.js', 'utf8').replace(/^export const meta/, 'const meta');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const calls = [];
const fake = {
  repair: { summary: 'S', worktree: 'W', branch: 'B', head: 'abc1234', pushed: 'yes', fixed: [{ id: 'SV-1', what: 'w', check: 'c' }], not_fixed: [{ id: 'X', why: 'y' }], suites: 'all pass', files: ['f'], for_the_lead: 'L' },
  recheck: { summary: 'S', findings: [{ id: 'R-1', severity: 'high', title: 't', seen: 's', cause: 'c', script: '/x.js', fix: 'f', sure: 'certain' }], suspicions: ['s1'], found_right: ['r'], weak_checks: ['w1'], not_tested: 'n' },
  're-repair': { summary: 'S2', worktree: 'W', branch: 'B', head: 'def5678', fixed: [], not_fixed: [], suites: 's', files: [], for_the_lead: '' },
};
const agent = async (prompt, opts) => { calls.push({ label: opts.label, phase: opts.phase, len: prompt.length, prompt }); return fake[opts.label]; };
const run = new AsyncFunction('args', 'agent', 'phase', 'log', 'parallel', 'pipeline', src);
run({ repo: '/home/user/epu-', scratch: '/tmp/claude-0/s/063964463969/scratchpad', wt: '/home/user/epu-gG', branch: 'gate-G', backup: 'epua-wip/gate-G', tip: 'TIPTIP1' }, agent, (t) => console.log('phase', t), (m) => console.log('log', m), null, null).then((r) => {
  console.log('returned keys', Object.keys(r).join(','));
  calls.forEach((c) => console.log(c.label, c.phase, c.len, 'chars', /undefined|\[object Object\]|NaN/.test(c.prompt) ? 'BAD TOKEN IN PROMPT' : 'clean'));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], calls.map((c) => '=== ' + c.label + '\n' + c.prompt).join('\n\n'));
}).catch((e) => { console.log('ERROR', e.message); process.exit(1); });
