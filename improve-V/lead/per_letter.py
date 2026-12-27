# usage: per_letter.py   per first letter (v, g, r, s): what the first take is worth after a pause and at the onset (the same row, the
# same seed), and what the row ends as before the cut / as built / as repaired. Read from the reports; no voice.
import importlib.util, json, os, sys
I = '/tmp/claude-0/s/063964463969/scratchpad/improve-V'; T = I + '/test'; R = I + '/repair'
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('make_tts', I + '/lead/make-tts-a83f214.py'); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
MEAS = sys.argv[1] if len(sys.argv) > 1 else 'meas2'
SETS = {
 'tuned 41 rows, own seeds': [I + '/ref/before-t3', I + '/port/after-t3', R + f'/{MEAS}/broad-t3'],
 'tuned 41 rows, seed 1000': [T + '/out/seed1/before', T + '/out/seed1/after', R + f'/{MEAS}/seed1'],
 'tuned 41 rows, seed 2000': [T + '/out/seed2/before', T + '/out/seed2/after', R + f'/{MEAS}/seed2'],
 'held-out 58 rows': [T + '/out/held/before', T + '/out/held/after', R + f'/{MEAS}/held'],
 "unit 7's 8 rows": [T + '/out/u7/before', T + '/out/u7/after', R + f'/{MEAS}/u7'],
 'the 6 rows without a clip': [T + '/out/noclip/before', T + '/out/noclip/after', R + f'/{MEAS}/noclip'],
}
NAMES = ('ivan', 'mms')
def load(p):
    r = json.load(open(p + '/tts-report.json', encoding='utf-8')); lo = r.get('left_out') or {}
    rows = {}
    for c in r['clips']:
        if c['lang'] != 'gn' or c.get('slow') or c['said'][0] not in 'vgrs' or len(c['said'].split()) > 2: continue
        c['out'] = c['key'] in lo
        rows[c['key']] = c
    return rows
def right(c, heard): return M.right_letters(heard or '', c['said'], c.get('text', ''))
def first_r(c, heard):
    """does what was heard open with the line's own first letter (the letter the cut is for)?"""
    h = (heard or '').strip().lower()
    return bool(h) and h[0] == c['said'][0]
def wrongs(c): return sum(not right(c, c.get(f'heard_{n}')) for n in NAMES)
groups = {'tuned (41 rows x 3 seeds)': list(SETS)[:3], 'held-out (58 rows)': list(SETS)[3:4], 'unit 7 + no clip (14 rows)': list(SETS)[4:]}
for gname, titles in groups.items():
    print(f'==== {gname}')
    per = {}
    for title in titles:
        before, built, rep = [load(p) for p in SETS[title]]
        for k in before:
            if k not in rep or k not in built: continue
            L = before[k]['said'][0]
            g = per.setdefault(L, dict(rows=0, p1=[0, 0, 0, 0], o1=[0, 0, 0, 0], o1made=0, p1first=[0, 0], o1first=[0, 0],
                                       end={n: dict(out=0, both=0, one=0, onset=0) for n in ('before', 'built', 'repaired')}, worse=0, lost=0, better=0))
            g['rows'] += 1
            tb, tr = before[k]['tried'][0], rep[k]['tried'][0]
            assert tb['seed'] == tr['seed'], (title, k)
            assert tb['cut'] == 'pause'
            for t, name in ((tb, 'p1'), (tr, 'o1')):
                if name == 'o1' and t['cut'] != 'onset': continue          # the cut could not be made: not an onset take
                ok = [right(before[k], t.get(f'heard_{n}')) for n in NAMES]
                g[name][0] += ok[0]; g[name][1] += ok[1]; g[name][2] += all(ok); g[name][3] += not any(ok)
                f = g[name + 'first']
                f[0] += first_r(before[k], t.get('heard_ivan')); f[1] += first_r(before[k], t.get('heard_mms'))
                if name == 'o1': g['o1made'] += 1
            for name, d in (('before', before), ('built', built), ('repaired', rep)):
                c = d[k]; w = wrongs(c)
                e = g['end'][name]
                e['out'] += c['out']; e['both'] += (not c['out']) and w == 0; e['one'] += (not c['out']) and w == 1; e['onset'] += (not c['out']) and c.get('cut') == 'onset'
            wb = 2 if before[k]['out'] else wrongs(before[k]); wr = 2 if rep[k]['out'] else wrongs(rep[k])
            g['worse'] += wr > wb; g['better'] += wr < wb; g['lost'] += rep[k]['out'] and not before[k]['out']
    for L in 'vgrs':
        g = per.get(L)
        if not g: continue
        n = g['rows']; m = g['o1made']
        print(f" {L}: {n} rows")
        print(f"    first take after a pause : independent right {g['p1'][0]:2d}/{n}, large right {g['p1'][1]:2d}/{n}, both {g['p1'][2]:2d}, none {g['p1'][3]:2d} | writes the first letter: independent {g['p1first'][0]:2d}, large {g['p1first'][1]:2d}")
        print(f"    first take at the onset  : independent right {g['o1'][0]:2d}/{m}, large right {g['o1'][1]:2d}/{m}, both {g['o1'][2]:2d}, none {g['o1'][3]:2d} | writes the first letter: independent {g['o1first'][0]:2d}, large {g['o1first'][1]:2d}  ({n - m} cuts not made)")
        for name in ('before', 'built', 'repaired'):
            e = g['end'][name]
            print(f"    row ends {name:8s}: left out {e['out']:2d}, both right {e['both']:2d}, one right {e['one']:2d}, kept at the onset {e['onset']:2d}")
        print(f"    repaired against before: better {g['better']}, worse {g['worse']}, lost {g['lost']}")
