# prints the fifteen heard questions of the week tests with what each recogniser wrote for their line
# usage: python3 -I heard15.py <worktree> <pretry tts-report.json> <committed tts-report.json>
import json, sys, glob, os, re
wt, pre, old = sys.argv[1:4]
def walk(o, out):
    if isinstance(o, dict):
        if isinstance(o.get('id'), str) and re.match(r'^a1u\d\dt\.\d+$', o['id']) and o.get('audio'):
            out.append(o)
        for v in o.values(): walk(v, out)
    elif isinstance(o, list):
        for v in o: walk(v, out)
items = []
for f in sorted(glob.glob(os.path.join(wt, 'content/a1/u0[0-9].json'))):
    walk(json.load(open(f, encoding='utf-8')), items)
seen = set(); uniq = []
for it in items:
    if it['id'] not in seen:
        seen.add(it['id']); uniq.append(it)
rep = {}
for path in (old, pre):
    r = json.load(open(path, encoding='utf-8'))
    for c in r.get('clips', []):
        rep[c['key']] = c
man = json.load(open(os.path.join(wt, 'sound/A1/manifest.json'), encoding='utf-8'))
rows = man if isinstance(man, list) else man.get('rows') or man.get('clips') or []
byk = {r.get('key'): r for r in rows if isinstance(r, dict)}
print(len(uniq), 'heard questions')
for it in uniq:
    print('=' * 100)
    print(it['id'], '| kind', it.get('kind'), '| area', it.get('area') or it.get('skill'))
    for k in ('q', 'audio', 'script', 'options', 'answer', 'why', 'explain', 'note'):
        if k in it: print('  %-8s %s' % (k, json.dumps(it[k], ensure_ascii=False)))
    key = it['id'] + '.l0'
    row = byk.get(key, {})
    same = row.get('same')
    print('  row     ', json.dumps({k: row.get(k) for k in ('key', 'voice', 'text', 'said', 'same', 'kind') if k in row}, ensure_ascii=False))
    c = rep.get(same or key)
    if not c: print('  NO REPORT ROW for', same or key); continue
    keep = {k: c.get(k) for k in ('key', 'take', 'seed', 'cut', 'heard_ivan', 'heard_mms', 'cer_ivan', 'cer_mms', 'kept', 'left_out', 'verdict') if k in c}
    print('  report  ', json.dumps(keep, ensure_ascii=False))
    for t in c.get('tried', []):
        print('     tried', json.dumps({k: t.get(k) for k in ('seed', 'cut', 'heard_ivan', 'heard_mms', 'cer_ivan', 'cer_mms')}, ensure_ascii=False))
