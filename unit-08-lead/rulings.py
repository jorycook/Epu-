"""The lead's rulings on unit 8 after the resolver's report (30 Dec): run in the worktree that holds the unit.
usage: python3 -I rulings.py [--check]     --check: say whether every anchor is found once, change nothing"""
import io, json, re, sys, textwrap
CHECK = '--check' in sys.argv
def sub(path, old, new, count=1):
    t = io.open(path, encoding='utf-8').read()
    n = t.count(old)
    if n != count:
        print(f'{path}: anchor found {n} times, wanted {count}: {old[:70]!r}'); return False
    if not CHECK:
        io.open(path, 'w', encoding='utf-8').write(t.replace(old, new))
    return True
def para(path, first, old, new, width=118):
    """In the paragraph of `path` that opens with `first`, put `new` where `old` stands, and wrap it again."""
    lines = io.open(path, encoding='utf-8').read().split('\n')
    at = [i for i, l in enumerate(lines) if l.startswith(first)]
    if len(at) != 1:
        print(f'{path}: paragraph found {len(at)} times: {first!r}'); return False
    i = at[0]; j = i + 1
    while j < len(lines) and lines[j].strip() and not re.match(r'^(\s*)(- |\d+\. |#)', lines[j]):
        j += 1
    hang = re.match(r'^(\s*)', lines[i + 1]).group(1) if j > i + 1 else '  '
    text = ' '.join(l.strip() for l in lines[i:j])
    if text.count(old) != 1:
        print(f'{path}: in {first!r}: anchor found {text.count(old)} times: {old[:60]!r}'); return False
    text = text.replace(old, new)
    lead = re.match(r'^(\s*)', lines[i]).group(1)
    wrapped = textwrap.wrap(text, width=width, initial_indent=lead, subsequent_indent=hang,
                            break_long_words=False, break_on_hyphens=False)
    if not CHECK:
        lines[i:j] = wrapped
        io.open(path, 'w', encoding='utf-8').write('\n'.join(lines))
    return True
ok = True
# 1. The week test's item 9: -ke is glued to the end of its word, which in «Aníke» is not the verb.
ok &= sub('content/a1/parts/u08-test.json',
          '-ke va pegada al final del verbo, nunca adelante: «ke eju» no se dice.',
          '-ke va pegada al final de la palabra, nunca suelta adelante: «ke eju» no se dice.')
# 2. The one scene that closed with a full stop of its own after the quoted order.
ok &= sub('content/a1/parts/u08-d6.json', 'Juan lo manda en serio: «¡Andá ya a casa!».)', 'Juan lo manda en serio: «¡Andá ya a casa!»)', 2)
# 3. The brief: the Spanish of a line of a scene keeps that line's marks.
ok &= sub('brief/CONTENT-BRIEF.md',
          'no em dashes, no exclamation marks except\n  in praise. Use the voseo',
          'no em dashes, no exclamation marks except\n  in praise (the Spanish of a line that someone says in a scene is that line, and keeps its marks: «¡Siéntense!»). Use the voseo')
# 4. The teacher's list follows.
R = 'notes/REVIEW-NEEDED.md'
ok &= para(R, '3. **An ending put before the verb**',
           'and once «-ke va pegada al final del verbo, nunca adelante» (a1u08t.9), though in the unit\'s own «Aníke repyta okápe.» it stands before the verb, on Ani. Is «pegada al final del verbo» a fair first rule, and should that «nunca» go?',
           'and a1u08t.9 says «-ke va pegada al final de la palabra, nunca suelta adelante» (the lead\'s wording of 30 December: until then it said «al final del verbo, nunca adelante», and in the unit\'s own «Aníke repyta okápe.» the ending stands before the verb, on Ani). The note of the mistake of a1u08d2.p1 still says «va pegada al final del verbo»: is that a fair first rule for day 2, a day before Ani?')
ok &= para(R, '- **The Spanish of a scene.**',
           'The content brief keeps exclamation marks in Spanish for praise, so this is the lead\'s to weigh; the other way to make the two agree is a full stop at the end of those Guarani lines. Eleven scenes of the days close «…!») and one «…?»), with no full stop of the scene\'s own, and a1u08d6.d5 alone closes «…!».).',
           'The lead kept them on 30 December: the content brief keeps exclamation marks out of what the course itself says to the learner, and the Spanish of a line that someone says in a scene is that line, with its marks (the brief says so now, and units 6 and 7 write it the same way). Twelve scenes of the days close «…!») and one «…?»), with no full stop of the scene\'s own; a1u08d6.d5, which alone had one, has lost it.')
print('all anchors found' if ok else 'SOMETHING NOT FOUND')
sys.exit(0 if ok else 1)
