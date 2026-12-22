# usage: python takes.py <make-tts.py> <manifest> <letters|all> [-v] name=dir...
# one line per row: for each run the sequence of takes, each 0, 1 or 2 recognisers right (a run stops at the first 2);
# -v prints what each recogniser wrote for every take. At the end, per first letter and run: rows, rows kept, rows
# with a take both hear right, takes with none right / all takes.
import importlib.util, json, sys
args = sys.argv[1:]
verbose = '-v' in args
args = [a for a in args if a != '-v']
tool, man, letters = args[:3]
runs = dict(x.split('=') for x in args[3:])
spec = importlib.util.spec_from_file_location('make_tts', tool)
M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
rows = json.load(open(man, encoding='utf-8'))['clips']
data = {n: {c['key']: c for c in json.load(open(d + '/tts-report.json', encoding='utf-8'))['clips']} for n, d in runs.items()}
left = {n: json.load(open(d + '/tts-report.json', encoding='utf-8')).get('left_out') or {} for n, d in runs.items()}
tot = {}
def first(said):
    for d in ('ch', 'mb', 'nd', 'ng', 'nt', 'rr'):
        if said.startswith(d): return d
    return said[0]
for r in rows:
    cs = {n: data[n].get(r['key']) for n in runs}
    c0 = next((c for c in cs.values() if c), None)
    if not c0 or c0.get('lang') != 'gn': continue
    f = first(c0['said'])
    if letters != 'all' and f not in letters.split(','): continue
    out = []
    for n, c in cs.items():
        if not c: out.append(n + ' -'); continue
        ks = []
        for t in c['tried']:
            if 'heard_ivan' not in t or 'heard_mms' not in t: ks.append('?'); continue
            k = int(M.right_letters(t['heard_ivan'], c['said'], c['text'])) + int(M.right_letters(t['heard_mms'], c['said'], c['text']))
            ks.append(k)
        out_of = r['key'] in left[n] if isinstance(left[n], dict) else any((x.get('key') if isinstance(x, dict) else x) == r['key'] for x in left[n])
        a = tot.setdefault((f, n), [0, 0, 0, 0, 0])
        a[0] += 1; a[1] += (not out_of); a[2] += (2 in ks); a[3] += sum(1 for k in ks if k == 0); a[4] += len(ks)
        s = '%s %s%s' % (n, ''.join(str(k) for k in ks), ' OUT' if out_of else '')
        if verbose:
            s += ' ' + ' '.join('«%s»/«%s»' % (M.normal(t.get('heard_ivan', '?')), M.normal(t.get('heard_mms', '?'))) for t in c['tried'])
        out.append(s)
    print(('[%s] %s' % (r['voice'], r['text'])).ljust(24), (' | ' if not verbose else '\n      ').join(out))
print()
names = list(runs)
for f in sorted({k[0] for k in tot}):
    print(f.ljust(3), ' | '.join('%s rows %d kept %d both %d none %d/%d' % ((n,) + tuple(tot[(f, n)])) for n in names if (f, n) in tot))
print('all', ' | '.join('%s rows %d kept %d both %d none %d/%d' % ((n,) + tuple(sum(tot[(f, n)][i] for f in {k[0] for k in tot} if (f, n) in tot) for i in range(5))) for n in names))
