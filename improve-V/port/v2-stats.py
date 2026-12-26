# usage: v2-stats.py <tool> <report before> <report after>   → per first letter: rows, left out, kept with a take both hear right,
# median pitch and length of the kept one-word clips, and kept clips before whose word a recogniser writes one more letter
import importlib.util, json, statistics, sys
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
def cls(said):
    for p in ('mb', 'nd', 'ng', 'nt', 'ch'):
        if said.startswith(p):
            return p
    return said[0]
def facts(path):
    r = json.load(open(path, encoding='utf-8'))
    left = set(r.get('left_out') or {})
    out = {}
    for c in r['clips']:
        names = sorted(k[6:] for k in c if k.startswith('heard_'))
        right = [M.right_letters(c[f'heard_{n}'], c['said'], c.get('text', '')) for n in names]
        want = M.letters(c['said'])
        lead = [bool(want) and M.letters(c[f'heard_{n}']) != want and M.letters(c[f'heard_{n}']).endswith(want) for n in names]
        out[c['key']] = dict(cls=cls(c['said']), said=c['said'], left=c['key'] in left, both=all(right) and len(right) == 2, none=not any(right), cut=c.get('cut'), hz=c.get('hz'),
                             seconds=c.get('seconds'), one=len(c['said'].split()) == 1, take=c.get('take'), lead=lead, tried=len(c.get('tried') or []))
    return out
A, B = facts(sys.argv[2]), facts(sys.argv[3])
assert set(A) == set(B), (len(A), len(B))
order = ['r', 'g', 's', 'v', 'n', 'ñ', 'nd', 'h', 'm', 'mb', 'ch']
classes = order + sorted({x['cls'] for x in A.values()} - set(order))
def line(name, keys):
    def part(F):
        rows = [F[k] for k in keys]
        kept = [x for x in rows if not x['left']]
        one = [x for x in kept if x['one'] and x['hz']]
        med = lambda v: (statistics.median(v) if v else 0)
        return (sum(x['left'] for x in rows), sum(x['both'] and not x['left'] for x in rows), round(med([x['hz'] for x in one])), round(med([x['seconds'] for x in one]), 2),
                sum(any(x['lead']) for x in kept), sum(x['tried'] for x in rows), sum(x['cut'] == 'onset' for x in kept))
    a, b = part(A), part(B)
    print(f'  {name:8s} rows {len(keys):3d} | before: out {a[0]:2d}, both right {a[1]:3d}, {a[2]:3d} Hz {a[3]:.2f} s, a letter before {a[4]:2d}, takes said {a[5]:3d} | after: out {b[0]:2d}, both right {b[1]:3d}, {b[2]:3d} Hz {b[3]:.2f} s, a letter before {b[4]:2d}, takes said {b[5]:3d}, kept with the onset cut {b[6]:2d}')
for c in classes:
    keys = [k for k in A if A[k]['cls'] == c]
    if keys:
        line(c, keys)
line('v g r s', [k for k in A if A[k]['cls'] in 'vgrs'])
line('others', [k for k in A if A[k]['cls'] not in 'vgrs'])
line('all', list(A))
changed = [k for k in A if (A[k]['left'], A[k]['both'], A[k]['take'], A[k]['cut']) != (B[k]['left'], B[k]['both'], B[k]['take'], B[k]['cut'])]
print('  rows whose result changed:', len(changed), '; of them not opening with v, g, r, s:', [k for k in changed if A[k]['cls'] not in 'vgrs'])
gain = [f"{A[k]['said']}" for k in A if A[k]['left'] and not B[k]['left']]; loss = [f"{A[k]['said']}" for k in A if not A[k]['left'] and B[k]['left']]
print('  left out before and kept now:', gain); print('  kept before and left out now:', loss)
