"""Reads the text sources under <src> and writes <out>: one line per Guarani sentence, source TAB guarani TAB spanish.
Run with python3 -I (the sources are downloaded files)."""
import csv
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from norm import norm

src, out = sys.argv[1], sys.argv[2]
rows = []
seen = set()

def add(source, gn, es=''):
    gn = ' '.join(gn.split())
    es = ' '.join((es or '').split())
    if len(gn) < 2:
        return
    key = norm(gn)
    if key in seen:
        return
    seen.add(key)
    rows.append((source, gn, es))

csv.field_size_limit(10 ** 9)
with open(os.path.join(src, 'jojajovai/data/jojajovai_all.csv'), encoding='utf-8', newline='') as f:
    for r in csv.DictReader(f):
        add('joja:' + (r.get('source') or '?'), r.get('gn') or '', r.get('es') or '')
for part in ('train', 'dev'):
    g = os.path.join(src, 'americasnlp2021/data/guarani-spanish', part + '.gn')
    e = os.path.join(src, 'americasnlp2021/data/guarani-spanish', part + '.es')
    with open(g, encoding='utf-8') as fg, open(e, encoding='utf-8') as fe:
        for a, b in zip(fg, fe):
            add('americas', a, b)
with open(os.path.join(src, 'common-voice/server/data/gn/sentence-collector.txt'), encoding='utf-8') as f:
    for line in f:
        add('cv', line.strip().strip('"'))
p = os.path.join(src, 'apertium-grn/corpora/wikipedia.raw')
if os.path.exists(p):
    with open(p, encoding='utf-8', errors='replace') as f:
        for line in f:
            add('wiki', line)
with open(out, 'w', encoding='utf-8') as f:
    for s, g, e in rows:
        f.write(s + '\t' + g.replace('\t', ' ') + '\t' + e.replace('\t', ' ') + '\n')
by = {}
for s, _, _ in rows:
    by[s] = by.get(s, 0) + 1
print(len(rows), 'lines:', ', '.join(f'{k} {v}' for k, v in sorted(by.items(), key=lambda kv: -kv[1])))
