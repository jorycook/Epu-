"""Looks a word up in Apertium's Guarani dictionaries (GPL-3.0; for checking, nothing of them is copied into the course).
usage: python3 -I dict.py [--es] WORD [WORD ...]
  WORD   a Guarani word or stem (or, with --es, a Spanish word): entries of the Guarani-Spanish dictionary whose
         Guarani side (or Spanish side) is the word or begins with it, the stems of the Guarani analyser that are the
         word, and the lines of the Spanish-Guarani word list that have it.
The dictionary writes verbs as stems (karu, not akaru) and marks a part of speech (n, vblex, adj …)."""
import os
import re
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from norm import norm

SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'src')
args = [a for a in sys.argv[1:] if a != '--es']
es = '--es' in sys.argv[1:]
if not args:
    print(__doc__); sys.exit(2)
dix = open(os.path.join(SRC, 'apertium-grn-spa/apertium-grn-spa.grn-spa.dix'), encoding='utf-8').read()
E = re.compile(r'<e[^>]*>.*?</e>', re.S)
SIDE = lambda tag, e: re.search(r'<' + tag + r'>(.*?)</' + tag + r'>', e, re.S)
def text(x):
    x = re.sub(r'<b\s*/>', ' ', x)
    pos = re.findall(r'<s n="([^"]+)"', x)
    return re.sub(r'<[^>]+>', '', x).strip(), '.'.join(pos)
entries = []
for m in E.finditer(dix):
    e = m.group(0)
    l, r = SIDE('l', e), SIDE('r', e)
    if l and r:
        (lt, lp), (rt, rp) = text(l.group(1)), text(r.group(1))
        entries.append((lt, lp, rt, rp))
lexc = open(os.path.join(SRC, 'apertium-grn/apertium-grn.grn.lexc'), encoding='utf-8').read().split('\n')
tsv = open(os.path.join(SRC, 'apertium-grn/dev/lexicon.spa-grn.tsv'), encoding='utf-8').read().split('\n')
for w in args:
    k = norm(w)
    print(w + ':')
    hits = [e for e in entries if (norm(e[2]) if es else norm(e[0])) == k]
    more = [e for e in entries if (norm(e[2]) if es else norm(e[0])).startswith(k) and e not in hits]
    for e in hits[:12]:
        print(f'   dix  {e[0]} <{e[1]}> = {e[2]} <{e[3]}>')
    for e in more[:6]:
        print(f'   dix~ {e[0]} <{e[1]}> = {e[2]} <{e[3]}>')
    if not es:
        st = [ln for ln in lexc if re.match(r'^' + re.escape(k) + r'(:|\s)', norm(ln))]
        for ln in st[:6]:
            print('   lexc ' + ln.strip()[:120])
    col = 1 if es else 2
    tv = [ln for ln in tsv if len(ln.split('\t')) > 2 and re.search(r'(?<![\w\'])' + re.escape(k) + r'(?![\w\'])', norm(ln.split('\t')[col]))]
    for ln in tv[:6]:
        print('   list ' + ' = '.join(ln.split('\t')[1:3])[:140])
    if not hits and not more and not tv:
        print('   (not found)')
