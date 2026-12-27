# Unit 7 for the voice: the written-only example and the card of kílo are named in sound/silent.json,
# the resolver's form entries are added, and guampa gets its line in sound/respell.json.
import json, sys, collections
root = sys.argv[1]
SPR = '/tmp/claude-0/s/063964463969/scratchpad'
OD = collections.OrderedDict

p = root + '/sound/silent.json'
raw = open(p, encoding='utf-8').read()
s = json.loads(raw, object_pairs_hook=OD)
assert json.dumps(s, ensure_ascii=False, indent=1) == raw, 'silent.json is not in the form this script writes'
new_keys = ['a1u07d2.p1.x3', 'a1u07d2.w.kilo']
for k in new_keys:
    assert k not in s['keys'], k
    s['keys'].append(k)
WHY = ("«Aipota mokõi kílo mandi'o.», example 4 of unit 7 day 2, point 1, and the card of kílo in that day's words: "
       "this voice has no dependable l (it fails at the start of a word, between vowels and at the end; sound/VOICE.md, "
       "«How the text is prepared»). The plan of units 6 to 8 marks the example «written only» and the card without audio: "
       "kílo is in no phrase of the round, no mission, no listening line, no heard line of a test, no pair and no word to "
       "spell, and both are named here before any take was made, by rule and not by ear.")
why = OD()
for k, v in s['why'].items():
    if k == 'by':
        why['a1u07d2.p1.x3, a1u07d2.w.kilo'] = WHY
    why[k] = v
assert 'a1u07d2.p1.x3, a1u07d2.w.kilo' in why
s['why'] = why
forms = json.load(open(SPR + '/unit-07/forms-u07.json', encoding='utf-8'), object_pairs_hook=OD)
n0 = len(s['forms'])
for k, v in forms.items():
    assert k.startswith('a1u07'), k
    assert k not in s['forms'], k
    s['forms'][k] = v
print('silent.json: keys', len(s['keys']), 'forms', n0, '->', len(s['forms']))
open(p, 'w', encoding='utf-8').write(json.dumps(s, ensure_ascii=False, indent=1))

p = root + '/sound/respell.json'
lines = open(p, encoding='utf-8').read().split('\n')
i = next(n for n, l in enumerate(lines) if l.startswith('  "jueves": {'))
assert lines[i].endswith('}') and lines[i + 1] == ' },', (lines[i][-5:], lines[i + 1])
entry = OD([('say', 'guampa'), ('why', sys.argv[2])])
lines[i] += ','
lines.insert(i + 1, '  "guampa": ' + json.dumps(entry, ensure_ascii=False))
open(p, 'w', encoding='utf-8').write('\n'.join(lines))
r = json.load(open(p, encoding='utf-8'))
print('respell.json: words', len(r['words']), '| guampa ->', r['words']['guampa']['say'])
