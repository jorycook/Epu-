# usage: python rows.py <make-tts.py> <manifest> letters name=dir...   → one line per row of those first letters: how each run heard it (0, 1 or 2 recognisers right)
import importlib.util, json, sys
tool, man, letters = sys.argv[1:4]
runs = dict(x.split('=') for x in sys.argv[4:])
spec = importlib.util.spec_from_file_location('make_tts', tool)
M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
rows = json.load(open(man, encoding='utf-8'))['clips']
data = {n: {c['key']: c for c in json.load(open(d + '/tts-report.json', encoding='utf-8'))['clips']} for n, d in runs.items()}
tot = {}
for r in rows:
    cs = {n: data[n].get(r['key']) for n in runs}
    c0 = next(iter(cs.values()))
    if not c0 or c0.get('lang') != 'gn' or c0['said'][0] not in letters:
        continue
    out = []
    for n, c in cs.items():
        t = c['tried'][0]
        k = int(M.right_letters(t['heard_ivan'], c['said'], c['text'])) + int(M.right_letters(t['heard_mms'], c['said'], c['text']))
        out.append('%s %d «%s»/«%s»' % (n, k, M.normal(t['heard_ivan']), M.normal(t['heard_mms'])))
        key = (c0['said'][0], len(c0['said'].split()), n)
        a = tot.setdefault(key, [0, 0, 0]); a[0] += 1; a[1] += (k == 0); a[2] += (k == 2)
    print(('[%s] %s' % (r['voice'], r['text'])).ljust(26), ' | '.join(out))
print()
for key in sorted(tot):
    print(key, 'rows %d, none %d, both %d' % tuple(tot[key]))
