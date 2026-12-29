# usage: order-sim.py <tool> <group>=<report before>=<report now> …
# What would the short lines that open with v, g, r or s end as if they were tried after a pause FIRST and at the onset second?
# Read off the takes two reports already hold of the same rows and seeds: <report before>, the rows said by the tool as it
# was before the onset cut (after a pause: pause 1, 2, 3, fewer where a take was exact), and <report now>, the tool as it is. The tool's own loop is played again on them: the seeds in
# turn, each with its first cut and then its second, until three takes are made (an onset cut that could not be made is that
# seed's take after a pause); stop at a take both recognisers write exactly; then, only while a recogniser writes the best
# take's letters wrong, the takes of the first three seeds that the second cut has not had. For the tool that is onset 1,
# pause 1, onset 2 and then pause 2, pause 3. The other order is taken to be the same five takes with the pause first:
# pause 1, onset 1, pause 2 and then onset 2, pause 3. The tool has no such order: this is the script's reading of it. Of
# two equal scores the take that fewer recognisers write wrong is kept. The rule of a pair's other word is not applied (the
# last line counts the rows it could touch). No voice is run. Reports given under the same <group> are counted together. A
# row that asks for a take neither report holds is counted and ends as its best take among those that are there.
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
SEEDS = '12345'          # the tool has two seeds more than its three tries, for a cut that could not be made
ORDERS = {'onset first': ([cut + n for n in SEEDS for cut in 'op'], ['p1', 'p2', 'p3']),
          'pause first': ([cut + n for n in SEEDS for cut in 'po'], ['o1', 'o2', 'p3'])}
def run(c, takes, order, notmade):
    """→ (kept name or None, takes said, unknown: a take the reports do not hold was asked for)"""
    first, more = ORDERS[order]
    best = None; said = 0; unknown = False; tried = set()
    for i, name in enumerate(first + more):
        if i >= len(first):
            if best is None or facts(c, takes[best])[1] == 0: break
        elif said >= 3: continue
        if name in notmade: name = 'p' + name[1]          # the onset cut that could not be made is the take after a pause with that seed
        if name in tried: continue
        if name not in takes:
            unknown = True; continue
        tried.add(name); said += 1
        s = facts(c, takes[name])
        if best is None or (s[0], s[1]) < facts(c, takes[best])[:2]: best = name
        if s[0] == 0: break
    return best, said, unknown
mismatch = 0; pairs = 0; total = {}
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
            # The tool tries the onset with a seed before the pause. So a take after a pause that the tool's report has
            # with a seed, and no onset take with it, is an onset cut that could not be made: with the first seed and
            # the second always (the tool reaches the second seed's pause only through its onset), with the third only
            # when neither of the first two onsets was made (otherwise its pause is one of the takes added at the end).
            now = {('o' if t['cut'] == 'onset' else 'p') + str(seeds.index(t['seed']) + 1) for t in c['tried']}
            for n in '12':
                if 'p' + n in now and 'o' + n not in now: notmade.add('o' + n)
            if {'o1', 'o2'} <= notmade and 'p3' in now and 'o3' not in now: notmade.add('o3')
            for order in ORDERS:
                best, said, unknown = run(c, takes, order, notmade)
                s = facts(c, takes[best]) if best else (9, 2, 2)
                left = s[1] == s[2] and s[2] >= 2 and not M.LINE.search(k)
                g = per.setdefault(L, {}).setdefault(order, dict(rows=0, out=0, both=0, one=0, onset=0, takes=0, unknown=0, names=[]))
                g['rows'] += 1; g['out'] += left; g['both'] += (not left) and s[1] == 0; g['one'] += (not left) and s[1] == 1; g['onset'] += (not left) and best[0] == 'o'; g['takes'] += said; g['unknown'] += unknown
                t = total.setdefault(order, dict(rows=0, out=0, both=0, one=0, onset=0, takes=0, unknown=0))
                t['rows'] += 1; t['out'] += left; t['both'] += (not left) and s[1] == 0; t['one'] += (not left) and s[1] == 1; t['onset'] += (not left) and best[0] == 'o'; t['takes'] += said; t['unknown'] += unknown
                if order == 'onset first':
                    kept = ('o' if c['cut'] == 'onset' else 'p') + str(seeds.index(c['seed']) + 1)
                    if kept != best or left != c['out'] or said != len(c['tried']) or unknown:
                        mismatch += 1; print(f"   (the tool's loop played again differs from its report: {title} {k} «{c['said']}» report {kept} out {c['out']} takes {len(c['tried'])}, played {best} out {left} takes {said})")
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
print('==== all')
for order in ORDERS:
    t = total[order]
    print(f" {order}: rows {t['rows']} | left out {t['out']} | both right {t['both']} | one right {t['one']} | kept at the onset {t['onset']} | takes {t['takes']} | rows that asked for a take not in the reports {t['unknown']}")
print("rows where the tool's loop played again differs from its report (the take kept, left out or not, the number of takes):", mismatch, '| rows with a pair key:', pairs)
