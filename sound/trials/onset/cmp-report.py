# usage: cmp-report.py <report A (the trial's)> <report B (the tool's)>   → per row: seed, take, what each recogniser heard
import json, sys
a = {r['key']: r for r in json.load(open(sys.argv[1], encoding='utf-8'))['clips']}
b = {r['key']: r for r in json.load(open(sys.argv[2], encoding='utf-8'))['clips']}
same = diff = 0
for k in sorted(set(a) | set(b)):
    x, y = a.get(k), b.get(k)
    if x is None or y is None:
        print(f'  {k}: only in {"A" if y is None else "B"}'); diff += 1; continue
    fields = ['said', 'seed', 'take', 'seconds'] + sorted(f for f in set(x) | set(y) if f.startswith('heard_') or f.startswith('cer_'))
    d = [f'{f}: {x.get(f)!r} | {y.get(f)!r}' for f in fields if x.get(f) != y.get(f)]
    tx = [(t['seed'], t.get('seconds'), tuple(sorted((f, v) for f, v in t.items() if f.startswith('heard_')))) for t in x.get('tried', [])]
    ty = [(t['seed'], t.get('seconds'), tuple(sorted((f, v) for f, v in t.items() if f.startswith('heard_')))) for t in y.get('tried', [])]
    if tx != ty:
        d.append(f'tried takes differ ({len(tx)} | {len(ty)})')
    if d:
        diff += 1; print(f'  {k} «{x.get("said")}» cut {x.get("cut")} | {y.get("cut")}: ' + '; '.join(d))
    else:
        same += 1
cuts = {}
for k in b:
    cuts[(a.get(k, {}).get('cut'), b[k].get('cut'))] = cuts.get((a.get(k, {}).get('cut'), b[k].get('cut')), 0) + 1
left = lambda r: sorted(json.load(open(r, encoding='utf-8')).get('left_out') or [])
la, lb = left(sys.argv[1]), left(sys.argv[2])
print(f'{same} rows the same (seed, take, length, every hearing, every tried take), {diff} different; cuts (A, B): {cuts}; left out: {len(la)} | {len(lb)}' + ('' if la == lb else f'  NOT THE SAME ROWS: {sorted(set(map(str, la)) ^ set(map(str, lb)))}'))
