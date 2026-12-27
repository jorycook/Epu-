# usage: order-sim.py <tool> <group>=<report before>=<report now> …
# What would the short lines that open with v, g, r or s end as if they were tried after a pause FIRST and at the onset second?
# Read off the takes two reports already hold of the same rows and seeds: <report before>, the rows said with `--cut pause
# --tries 3` (pause 1, 2, 3), and <report now>, the tool as it is (onset 1, pause 1, onset 2, pause 2, pause 3). The tool's own
# rules are applied to them: stop at a take both recognisers write exactly; after three takes go on only while a recogniser
# writes the best take's letters wrong; of two equal scores the one fewer recognisers write wrong. No voice is run. Reports
# given under the same <group> are counted together. A row that would need a take neither report holds is counted
# («asked for a take not in the reports») and ends as its best take among those that are there.
import importlib.util, json, sys
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
SETS = {}; groups = {}
for n, a in enumerate(sys.argv[2:]):
    g, before, now = a.split('=')
    SETS[f'{g} #{n + 1}'] = [before, now]; groups.setdefault(g, []).append(f'{g} #{n + 1}')
NAMES = ('ivan', 'mms')
def load(p):
    r = json.load(open(p, encoding='utf-8')); lo = r.get('left_out') or {}
    return {c['key']: dict(c, out=c['key'] in lo) for c in r['clips'] if c['lang'] == 'gn' and not c.get('slow') and c['said'][0] in 'vgrs' and len(c['said'].split()) <= 2}
def facts(c, t):
    heard = {n: t[f'heard_{n}'] for n in NAMES if f'heard_{n}' in t}
    rates = [M.cer(c['said'], h)[0] / M.cer(c['said'], h)[1] for h in heard.values()]
    wrong = sum(not M.right_letters(h, c['said'], c.get('text', '')) for h in heard.values())
    return round(sum(rates) + (1 if len(heard) >= 2 and wrong == len(heard) else 0), 9), wrong, len(heard)
ORDERS = {'onset first': (['o1', 'p1', 'o2'], ['p2', 'p3']), 'pause first': (['p1', 'o1', 'p2'], ['o2', 'p3', 'o3'])}
def run(c, takes, order, notmade):
    """→ (kept name or None, takes said, unknown: a take the reports do not hold was asked for)"""
    first, more = ORDERS[order]
    best = None; said = 0; unknown = False
    for i, name in enumerate(first + more):
        if i >= len(first):
            if best is None or facts(c, takes[best])[1] == 0: break
        elif said >= 3: continue
        if name in notmade:              # the onset cut that could not be made is the take after a pause with that seed
            name = 'p' + name[1]
            if name in tried: continue
        if name not in takes:
            unknown = True; continue
        if name in tried: continue
        tried.add(name); said += 1
        s = facts(c, takes[name])
        if best is None or (s[0], s[1]) < facts(c, takes[best])[:2]: best = name
        if s[0] == 0: break
    return best, said, unknown
mismatch = 0; pairs = 0
for gname, titles in groups.items():
    print(f'==== {gname}')
    per = {}
    for title in titles:
        before, rep = [load(p) for p in SETS[title]]
        for k in before:
            if k not in rep: continue
            c = rep[k]; L = c['said'][0]
            pairs += bool(M.partner_key(k))
            seeds = sorted({t['seed'] for t in before[k]['tried']} | {t['seed'] for t in c['tried']})
            assert all(b - a == 7919 for a, b in zip(seeds, seeds[1:])), (k, seeds)
            takes = {}; notmade = set()
            for t in before[k]['tried']:
                assert t['cut'] == 'pause'; takes['p%d' % (seeds.index(t['seed']) + 1)] = t
            for t in c['tried']:
                name = ('o' if t['cut'] == 'onset' else 'p') + str(seeds.index(t['seed']) + 1)
                if name in takes:
                    assert takes[name].get('heard_ivan') == t.get('heard_ivan') and takes[name].get('heard_mms') == t.get('heard_mms'), (title, k, name)
                takes[name] = t
            for n in (1, 2):
                if len(seeds) >= n and f'o{n}' not in takes and any(t['seed'] == seeds[n - 1] and t['cut'] == 'pause' for t in c['tried']):
                    # the repaired tool tries the onset with a seed before the pause: a pause take of that seed without an onset take = not made
                    if n == 1 or len(c['tried']) >= 2: notmade.add(f'o{n}')
            for order in ORDERS:
                tried = set()
                best, said, unknown = run(c, takes, order, notmade)
                s = facts(c, takes[best]) if best else (9, 2, 2)
                left = s[1] == s[2] and s[2] >= 2 and not M.LINE.search(k)
                g = per.setdefault(L, {}).setdefault(order, dict(rows=0, out=0, both=0, one=0, onset=0, takes=0, unknown=0, names=[]))
                g['rows'] += 1; g['out'] += left; g['both'] += (not left) and s[1] == 0; g['one'] += (not left) and s[1] == 1; g['onset'] += (not left) and best[0] == 'o'; g['takes'] += said; g['unknown'] += unknown
                if order == 'onset first':
                    kept = ('o' if c['cut'] == 'onset' else 'p') + str(seeds.index(c['seed']) + 1)
                    if kept != best or left != c['out']:
                        mismatch += 1; print(f"   (simulation of the repaired tool differs from its report: {title} {k} «{c['said']}» report {kept} out {c['out']}, simulated {best} out {left})")
                    c['_onset_first'] = (best, s[1], left)
                else:
                    b0, w0, l0 = c['_onset_first']
                    w1 = 2 if left else s[1]; w0 = 2 if l0 else w0
                    if w1 != w0: g['names'].append(f"{c['said']} {b0}:{w0}->{best}:{w1}")
    for L in 'vgrs':
        if L not in per: continue
        for order in ORDERS:
            g = per[L][order]
            print(f" {L} {order}: rows {g['rows']:2d} | left out {g['out']:2d} | both right {g['both']:2d} | one right {g['one']:2d} | kept at the onset {g['onset']:2d} | takes {g['takes']:3d} | rows that asked for a take not in the reports {g['unknown']}" + (f" | ends differ: {g['names']}" if g['names'] else ''))
print('rows where the simulation of the repaired tool differs from its report:', mismatch, '| rows with a pair key:', pairs)
