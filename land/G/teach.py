# What plays of Teach's examples, the listening lessons and the tests: counted from the list and the built sound files.
# usage: python3 -I teach.py <project dir> <sound/A1/manifest.json>
import re, os, sys, json, collections
proj, man = sys.argv[1], sys.argv[2]
have = set()
for f in sorted(os.listdir(proj)):
    if not re.match(r'gn-sound-.*\.js$', f): continue
    s = open(os.path.join(proj, f), encoding='utf-8').read()
    have.update(re.findall(r"^c\['([^']+)'\] = ", s, re.M))
rows = json.load(open(man, encoding='utf-8'))['clips']
keys = [r['key'] for r in rows]
ks = set(keys)
ex = [k for k in keys if re.match(r'^a1u\d\dd\d\.p\d\.x\d+$', k)]
dia = [k for k in ex if (k + '.l0') in ks]
print('Teach examples', len(ex), 'with sound', sum(k in have for k in ex), '| dialogues among them', len(dia), 'with sound', sum(k in have for k in dia))
print('  examples without sound:', [k for k in ex if k not in have])
ls = [k for k in keys if re.match(r'^a1u\d\dd\d\.r\d$', k)]
print('listening lessons', len(ls), 'play', sum(k in have for k in ls), '| slower versions that play', sum((k + '.slow') in have for k in ls), '| silent:', [k for k in ls if k not in have])
ts = [k for k in keys if re.match(r'^a1u\d\dt\.\d+$', k)]
print('week test heard questions', len(ts), 'play', sum(k in have for k in ts))
other = collections.Counter(re.sub(r'\d+', '#', k) for k in keys if k not in ex and k not in ls and k not in ts and not re.search(r'\.l\d+(\.slow)?$', k))
print('rows', len(rows), '| in the files', len(have), '| unused rows', sum(1 for r in rows if r.get('unused')))
asked = [r for r in rows if not r.get('unused') and not re.search(r'\.l\d+(\.slow)?$', r['key'])]
print('keys a screen can ask for (not unused, not a line)', len(asked), 'with a clip', sum(r['key'] in have for r in asked))
