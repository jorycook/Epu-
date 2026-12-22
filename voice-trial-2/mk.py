"""A trial manifest of every line of the revised plan that the voice would say (the lead's trial before units 6 to 8 are written)."""
import re, sys, json, importlib.util
REPO = '/home/user/epu-'
PLAN = '/home/user/epu-u6/notes/PLAN-a1-u06-u08.md'
PAIRS = '/tmp/claude-0/s/063964463969/scratchpad/plan-units/rev/pairs.json'
OUT = sys.argv[1]
spec = importlib.util.spec_from_file_location('mktts', REPO + '/tools/make-tts.py')
tts = importlib.util.module_from_spec(spec); spec.loader.exec_module(tts)
rs = json.load(open(REPO + '/sound/respell.json', encoding='utf-8'))
rs['words']['guampa'] = {'say': 'guampa', 'why': 'trial: said as written'}
json.dump(rs, open(OUT + '/respell-try.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
respell = tts.load_respell(OUT + '/respell-try.json')
s = open(PLAN, encoding='utf-8').read()
a = s.index('## 2. Unit 6'); b = s.index('## 5. The ledger'); body = s[a:b]
said = []; day = ''
for line in body.split('\n'):
    m = re.match(r'### (Unit \d, [^·]*?)( ·|$)', line)
    if m: day = m.group(1).strip()
    m = re.match(r'  (\d)\. (.*)', line)
    if m:
        item = m.group(2)
        if item.startswith('A dialogue'):
            cut = item.split(' (')[0]
            for q in re.findall(r'«([^»]*)»', cut): said.append(('dialogue', day, q))
        else:
            q = re.match(r'«([^»]*)»', item)
            if q and 'ritten only' not in item: said.append(('example', day, q.group(1)))
    if 'A listening:' in line and 'It might say:' in line:
        part = line.split('It might say:')[1]
        for who, q in re.findall(r'(\w+): «([^»]*)»', part): said.append(('listening', day, q))
    for q in re.findall(r'Line: «([^»]*)»', line): said.append(('test', day, q))
    for q in re.findall(r'\*\*(?:Mission|Round):\*\* (.*)', line):
        for t in re.findall(r'«([^»]*)»', q): said.append(('round', day, t))
    m = re.match(r'\| ([^|]+) \| ([^|]+) \| ([^|]+) \| ([^|]*) \| ?([^|]*)\|$', line)
    if m and m.group(1).strip() not in ('Word', '---'): said.append(('word', day, m.group(1).strip()))
pairs = json.load(open(PAIRS, encoding='utf-8'))
def walk(x, where=''):
    if isinstance(x, dict):
        for k, v in x.items(): walk(v, k)
    elif isinstance(x, list):
        if x and all(isinstance(i, str) for i in x):
            for i in ((x[0], x[2]) if len(x) == 4 else x): said.append(('pair', 'day ' + where, i))
        else:
            for i in x: walk(i, where)
walk(pairs)
extra = [('extra', 'guampa', 'Guãpa.'), ('extra', 'guampa', 'Aipota peteĩ guampa.'), ('extra', 'guampa', 'Aipota peteĩ guãpa.'),
         ('extra', 'arro', 'Arro.'), ('extra', 'arro', 'Aipota arro.'), ('extra', 'h', 'Hepy.'), ('extra', 'h', 'Heta.'),
         ('extra', 'tatakua', 'Tatakua.')]
said += extra
have = set()
for r in json.load(open(REPO + '/sound/A1/voz/manifest.json', encoding='utf-8'))['clips']:
    for v in r['voice'].split('+'): have.add((v, r['text'].strip().lower()))
rows = []; seen = set(); stopped = []; kept = 0; kinds = {}
def norm(t): return t.strip().lower()
for kind, where, text in said:
    row = {'text': text, 'voice': 'F'}
    lang = tts.lang_of(row, respell)
    if lang != 'gn': continue
    sentences, notes, problems = tts.prepare(text, lang, respell)
    if problems: stopped.append((kind, where, text, problems)); continue
    voices = ['F', 'M'] if kind in ('dialogue', 'listening', 'test', 'round') else ['F']
    if kind == 'extra' and where in ('guampa', 'arro'): voices = ['F', 'M']
    for v in voices:
        k = (v, norm(text))
        if k in seen: continue
        seen.add(k)
        if k in have: kept += 1; continue
        kinds[kind] = kinds.get(kind, 0) + 1
        rows.append({'key': 't%03d.%s' % (len(rows) + 1, v.lower()), 'voice': v, 'text': text, 'es': '', 'lang': 'gn',
                     'where': kind + ' · ' + where, 'file': 'gn-sound-try.js', 'order': len(rows) + 1})
man = {'level': 'A1', 'made': '2026-12-13', 'about': 'voice trial of the revised plan for units 6 to 8', 'voices': {},
       'files': ['gn-sound-try.js'], 'count': len(rows), 'clips': rows}
json.dump(man, open(OUT + '/manifest.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(said), 'said lines;', len(rows), 'rows to try;', kept, 'already have a kept clip;', kinds)
for x in stopped: print('STOP', x[0], x[1], '«' + x[2] + '»', '; '.join(x[3])[:160])
