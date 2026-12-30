"""Puts unit 8's form entries (the resolver's file) into sound/silent.json, after unit 7's. Run in the worktree.
usage: python3 -I forms.py <forms-u08.json>"""
import io, json, sys
src = json.load(io.open(sys.argv[1], encoding='utf-8'))
p = 'sound/silent.json'
s = json.load(io.open(p, encoding='utf-8'))
have = [k for k in src if k in s['forms']]
if have:
    print('already there:', have); sys.exit(1)
bad = [k for k, v in src.items() if not k.startswith('a1u08') or set(v) - {'says', 'not', 'point', 'acute'} or not v.get('says') or not v.get('not')]
if bad:
    print('not an entry of unit 8, or not in the shape of the list:', bad); sys.exit(1)
for k, v in src.items():
    s['forms'][k] = v
io.open(p, 'w', encoding='utf-8').write(json.dumps(s, ensure_ascii=False, indent=1) + '\n')
print(len(src), 'entries added;', len(s['forms']), 'in all')
