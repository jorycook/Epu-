"""Looks a Guarani form up in the texts at hand.
usage: python3 -I lookup.py [-n N] [--es] [--loose] [--prefix] [--suffix] FORM [FORM ...]
  FORM   a word or a phrase, matched as whole words after one spelling is made of both sides (lower case, the puso
         as ', nasal vowels with a tilde, g̃); or /a regular expression/ over the normalised line
  -n N       show N lines per form (default 3; 0 for the counts alone)
  --es       show the Spanish side of a line where the source has one
  --loose    ignore acute accents (araka'épa finds araka'epa)
  --prefix   FORM may be the beginning of a longer word        --suffix   FORM may be the end of one
The counts are lines, by source: joja:* is the Jojajovai parallel corpus by its own source names (abc and others are
the press, spl the Secretaría de Políticas Lingüísticas, blogs…), americas the AmericasNLP 2021 set (press and blogs;
lines already in Jojajovai are not counted twice), cv Common Voice's sentences, wiki the Vikipetã sample of Apertium.
A form that is not found is not thereby wrong: the texts are small (about 40,000 lines) and mostly written press."""
import os
import re
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from norm import norm

HERE = os.path.dirname(os.path.abspath(__file__))
LINES = os.path.join(HERE, '..', 'lines.tsv')
args = sys.argv[1:]
n, es, loose, pre, suf = 3, False, False, False, False
forms = []
i = 0
while i < len(args):
    a = args[i]
    if a == '-n':
        n = int(args[i + 1]); i += 1
    elif a == '--es':
        es = True
    elif a == '--loose':
        loose = True
    elif a == '--prefix':
        pre = True
    elif a == '--suffix':
        suf = True
    else:
        forms.append(a)
    i += 1
if not forms:
    print(__doc__); sys.exit(2)
W = r"[\w'̃-]"
pats = []
for f in forms:
    if len(f) > 2 and f.startswith('/') and f.endswith('/'):
        pats.append((f, re.compile(f[1:-1])))
    else:
        core = re.escape(norm(f, loose))
        pats.append((f, re.compile((r'' if suf else r'(?<!' + W + ')') + core + (r'' if pre else r'(?!' + W + ')'))))
rows = []
with open(LINES, encoding='utf-8') as fh:
    for line in fh:
        s, g, e = (line.rstrip('\n').split('\t') + ['', ''])[:3]
        rows.append((s, g, e, norm(g, loose)))
for f, p in pats:
    hits = [r for r in rows if p.search(r[3])]
    by = {}
    for r in hits:
        by[r[0]] = by.get(r[0], 0) + 1
    print(f'{f}: {len(hits)} line(s)' + (' (' + ', '.join(f'{k} {v}' for k, v in sorted(by.items(), key=lambda kv: -kv[1])) + ')' if hits else ''))
    for r in hits[:n]:
        print('   [' + r[0] + '] ' + r[1][:220] + ('\n        = ' + r[2][:220] if es and r[2] else ''))
