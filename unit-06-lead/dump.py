import json, sys
root = sys.argv[1]
def opt(o):
    return o if isinstance(o, str) else json.dumps(o, ensure_ascii=False)
def item(it, ind='   '):
    out = []
    t = it.get('type') or ('build' if 'tiles' in it else 'choice')
    head = f"{ind}[{it.get('id','?')}] {t} pt={it.get('point','-')} area={it.get('area','-')}"
    out.append(head)
    for k in ('scene','intro','stem','q','prompt','es','before','after','full','hint','label'):
        if k in it and it[k] not in (None, ''):
            out.append(f"{ind}  {k}: {opt(it[k])}")
    if 'script' in it:
        for l in it['script']:
            out.append(f"{ind}  script: {opt(l)}")
    if 'options' in it:
        for i, o in enumerate(it['options'], 1):
            mark = '*' if it.get('answer') == i else ' '
            why = ''
            if isinstance(it.get('why'), list) and i-1 < len(it['why']) and it['why'][i-1]:
                why = '   // ' + it['why'][i-1]
            out.append(f"{ind}   {mark}{i}. {opt(o)}{why}")
    if 'tiles' in it:
        out.append(f"{ind}  tiles: {it['tiles']} bank={it.get('bank')}")
    if it.get('explain'):
        out.append(f"{ind}  explain: {it['explain']}")
    return '\n'.join(out)
for d in sys.argv[2:]:
    p = json.load(open(f"{root}/content/a1/parts/u06-{d}.json"))
    print('=' * 100)
    print(d, '|', p.get('title'), '| mission:', p.get('mission'))
    if d == 'test':
        its = p if isinstance(p, list) else p.get('items') or p.get('test') or []
        for it in its: print(item(it))
        continue
    g = p.get('grammar') or {}
    for pt in g.get('points', []):
        print(f" POINT {pt.get('id')} form={pt.get('form')!r} gloss={pt.get('gloss')!r}")
        print(f"   connect: {pt.get('connect')}")
        for k in ('rows','rule','table','note','body','text'):
            if k in pt: print(f"   {k}: {json.dumps(pt[k], ensure_ascii=False)}")
        for i, x in enumerate(pt.get('examples', [])):
            print(f"   x{i}: {json.dumps(x, ensure_ascii=False)}")
        print(f"   watch: {json.dumps(pt.get('watch'), ensure_ascii=False)}")
    for k in ('compare',):
        if k in g: print(' COMPARE', json.dumps(g[k], ensure_ascii=False))
    print(' DRILL')
    for it in g.get('drill', []): print(item(it))
    print(' EXAM')
    for it in g.get('exam', []): print(item(it))
    w = p.get('words')
    print(' WORDS', json.dumps(w, ensure_ascii=False))
    print(' SKILL', json.dumps(p.get('skill'), ensure_ascii=False))
