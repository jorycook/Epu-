const fs = require('fs');
const src = fs.readFileSync(__dirname + '/write-unit-4.js', 'utf8').replace(/^export const meta/m, 'const meta');
const prompts = [];
const agent = async (p, o) => { prompts.push([o.label, p.length]);
  if (/^write/.test(o.label)) return { summary: 's', files: [], build: 'ok', head: 'h', composed: [], by_rule: [], said_new: ['d1 p1 x4: «Nueva.»'], plan_problems: [], doubts: '' };
  if (/^check/.test(o.label)) return { summary: 's', issues: [{ id: 'I1', where: 'w', severity: 'wrong', what: 'x', evidence: 'e', fix: 'f' }], said_new: ['d2 pair: «a / b»'], found_right: '', not_checked: '' };
  if (/^fix/.test(o.label)) { if (!/Nueva/.test(p) || !/a \/ b/.test(p)) throw new Error('said_new not passed to the fixer'); return { summary: 's', accepted: [], rejected: [], build: 'ok', blind_questions: '/q', blind_keys: '/k', head: 'h', said_new: [], for_the_lead: '' }; }
  if (/^solve/.test(o.label)) return { answers: [{ id: 'a', answer: '1', sure: 'sure' }], remarks: '' };
  return { summary: 's', agreed: '', changed: [], kept: [], build: '', review_section: '', forms_file: '', items: '', head: '', said_new: [], rounds: '', for_the_lead: '' };
};
const parallel = async (ts) => Promise.all(ts.map((t) => t().catch(() => null)));
const f = new Function('args', 'agent', 'parallel', 'pipeline', 'phase', 'log', 'budget', 'workflow', 'return (async()=>{' + src + '})()');
f({ unit: 6, repo: '/home/user/epu-', wt: '/home/user/epu-u6', branch: 'units-6-8', backup: 'epua-wip/units', corpus: '/c', scratch: '/s' }, agent, parallel, null, () => {}, (m) => console.log('log:', m), {}, null)
  .then((r) => { console.log(Object.keys(r).join(','), prompts.map((x) => x.join(':')).join(' | ')); })
  .catch((e) => { console.log('RUNTIME', e.message); process.exit(1); });
