# usage: python stats2.py <make-tts.py> <manifest.json> name=dir [name=dir ...] -- [strategy=name,name ...]
# Each run holds ONE take per row. Per first letter (and for one-word and two-word lines apart): how each run's take was
# heard by the tool's own right_letters (none / one / both recognisers right), and, for a strategy (takes tried in the
# given order, stopping at the first that both hear right; a row is left out when no take has a recogniser right):
# rows left out and rows that end with a take both hear right.
import importlib.util, json, sys, collections
tool, man = sys.argv[1:3]
rest = sys.argv[3:]
cut = rest.index('--') if '--' in rest else len(rest)
runs = collections.OrderedDict(x.split('=') for x in rest[:cut])
strategies = collections.OrderedDict((x.split('=')[0], x.split('=')[1].split(',')) for x in rest[cut + 1:])
spec = importlib.util.spec_from_file_location('make_tts', tool)
M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
rows = json.load(open(man, encoding='utf-8'))['clips']
data = {n: {c['key']: c for c in json.load(open(d + '/tts-report.json', encoding='utf-8'))['clips']} for n, d in runs.items()}
def heard(c):
    t = (c.get('tried') or [None])[0] if c else None
    if t is None or c.get('lang') != 'gn' or 'heard_ivan' not in t or 'heard_mms' not in t:
        return None
    return int(M.right_letters(t['heard_ivan'], c['said'], c['text'])) + int(M.right_letters(t['heard_mms'], c['said'], c['text']))
table = collections.OrderedDict()
use = []
for r in rows:
    h = {n: heard(data[n].get(r['key'])) for n in runs}
    if any(v is None for v in h.values()):
        continue
    said = data[next(iter(runs))][r['key']]['said']
    k = said[:2] if said.startswith(('mb', 'nd', 'ng', 'nt', 'ch')) else said[0]
    words = len(said.split())
    use.append((k, words, r, h))
def show(sel, title):
    if not sel:
        return
    n = len(sel)
    line = '%-12s %3d |' % (title, n)
    for name in runs:
        none = sum(1 for x in sel if x[3][name] == 0); both = sum(1 for x in sel if x[3][name] == 2)
        line += ' %s %2d/%2d |' % (name, none, both)
    for sname, order in strategies.items():
        out = sum(1 for x in sel if max(x[3][o] for o in order) == 0)
        both = sum(1 for x in sel if any(x[3][o] == 2 for o in order))
        line += ' %s %2d/%2d |' % (sname, out, both)
    print(line)
print('per run: rows where NO recogniser hears the letters / rows where BOTH do. per strategy: rows left out / rows with a take both hear right')
letters = sorted({x[0] for x in use}, key=lambda k: -sum(1 for x in use if x[0] == k))
for k in letters:
    show([x for x in use if x[0] == k], k)
print()
for w in (1, 2):
    show([x for x in use if x[1] == w], '%d word(s)' % w)
for k in letters:
    show([x for x in use if x[0] == k and x[1] == 1], k + ' 1 word')
show(use, 'all')
