# usage: python stats.py <make-tts.py> <manifest.json> <dir of the new cut> <dir of the usual cut> [take index or 'best']
# Per first letter, over the rows of the manifest: how the FIRST take of each row was heard under each cut
# (wrong letters by the tool's own right_letters), and the mean character error of each recogniser.
import importlib.util, json, sys, collections
tool, man, A, B = sys.argv[1:5]
spec = importlib.util.spec_from_file_location('make_tts', tool)
M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
rows = json.load(open(man, encoding='utf-8'))['clips']
def load(d):
    return {c['key']: c for c in json.load(open(d + '/tts-report.json', encoding='utf-8'))['clips']}
a, b = load(A), load(B)
def first(c):
    t = (c.get('tried') or [None])[0]
    if t is None or c.get('lang') != 'gn' or 'heard_ivan' not in t or 'heard_mms' not in t:
        return None
    ri = M.right_letters(t['heard_ivan'], c['said'], c['text'])
    rm = M.right_letters(t['heard_mms'], c['said'], c['text'])
    return ri, rm, t['cer_ivan'], t['cer_mms'], t.get('cut'), t.get('seconds')
agg = collections.OrderedDict()
detail = []
for r in rows:
    ca, cb = a.get(r['key']), b.get(r['key'])
    if not ca or not cb:
        continue
    fa, fb = first(ca), first(cb)
    if fa is None or fb is None:
        continue
    said = ca['said']
    k = said[0] if not said.startswith(('mb', 'nd', 'ng', 'nt', 'ch')) else said[:2]
    for name, f in (('new', fa), ('old', fb)):
        g = agg.setdefault(k, {}).setdefault(name, dict(n=0, both_wrong=0, one=0, both=0, ci=0.0, cm=0.0, sec=0.0, runin=0))
        g['n'] += 1; g['both_wrong'] += (not f[0] and not f[1]); g['both'] += (f[0] and f[1]); g['one'] += (f[0] != f[1])
        g['ci'] += f[2]; g['cm'] += f[3]; g['sec'] += f[5] or 0; g['runin'] += (f[4] == 'closure')
    if (not fa[0] and not fa[1]) != (not fb[0] and not fb[1]):
        detail.append((k, r['voice'], r['text'], 'new worse' if (not fa[0] and not fa[1]) else 'new better'))
print('letter  rows | NEW: both wrong, one right, both right, CER ivan, CER mms, s, run in | OLD: the same')
tot = {'new': [0, 0, 0, 0], 'old': [0, 0, 0, 0]}
for k, g in sorted(agg.items(), key=lambda kv: -kv[1]['new']['n']):
    def f(x):
        n = x['n']
        return '%2d %2d %2d  %4.1f%% %4.1f%%  %.2f  %d' % (x['both_wrong'], x['one'], x['both'], 100 * x['ci'] / n, 100 * x['cm'] / n, x['sec'] / n, x['runin'])
    print('%-5s %4d | %s | %s' % (k, g['new']['n'], f(g['new']), f(g['old'])))
    for name in ('new', 'old'):
        tot[name][0] += g[name]['n']; tot[name][1] += g[name]['both_wrong']; tot[name][2] += g[name]['one']; tot[name][3] += g[name]['both']
print('all: new', tot['new'], 'old', tot['old'], '(rows, both wrong, one right, both right)')
for d in detail:
    print('  ', *d)
