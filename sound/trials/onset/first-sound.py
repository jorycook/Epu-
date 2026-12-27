# usage: first-sound.py <tool> <name>=<tts-report.json> [<name>=<tts-report.json> ...]
# How the first sound of a short Guarani line that opens with v, g, r or s is written by each recogniser, by the cut of the
# take. Reports given under one name are counted together (say «before» for the tool without the onset cut, «now» for the tool
# as it is). For every take that was heard, and apart for the takes that were kept:
#   the first consonant   written (as the first letter, or as the second with one letter before it); or the line written
#                         without it: the hearing is nearer to the line without its first letter than to the line («uata»
#                         for guata); or neither, which is mostly another letter in its place;
#   a vowel before        the hearing opens with a vowel the line does not have, and without that vowel it is nearer to the line;
#   the filler's vowel    that vowel is the line's own first vowel, which is the vowel the filler word ends in.
# A line ends with up to eight hearings of its group in which the line is written without its first consonant or with the
# filler's vowel before it.
# The two measures are the independent tester's of 27 December 2026. They read letters, as --verify does: a recogniser is no
# judge of how a sound is made.
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
VOWELS = 'aeiouy'
EARS = ('ivan', 'mms')                    # the independent recogniser, the large one (the tool's names for them)
def consonant(heard, said):
    h, w = M.letters(heard or ''), M.letters(said)
    if not h:
        return 'other'
    if h[0] == w[0] or (len(h) > 1 and h[1] == w[0] and M.edits(h[1:], w) < M.edits(h, w)):          # the consonant, or one letter and then the consonant
        return 'written'
    return 'dropped' if M.edits(h, w[1:]) < M.edits(h, w) else 'other'
def vowel_before(heard, said):
    h, w = M.letters(heard or ''), M.letters(said)
    if not h or h[0] not in VOWELS or M.edits(h[1:], w) >= M.edits(h, w):
        return None
    return 'own' if h[0] == next((ch for ch in w if ch in VOWELS), '') else 'another'
groups = {}
for arg in sys.argv[2:]:
    name, path = arg.split('=', 1)
    report = json.load(open(path, encoding='utf-8'))
    left = set(report.get('left_out') or {})
    for c in report['clips']:
        if c.get('lang') != 'gn' or c.get('slow') or c['said'][0] not in 'vgrs' or len(c['said'].split()) > 2 or c.get('sentences', 1) != 1:
            continue
        takes = [(t, 'takes') for t in c.get('tried') or [] if all(f'heard_{e}' in t for e in EARS)]
        if c['key'] not in left and all(f'heard_{e}' in c for e in EARS):
            takes.append((c, 'kept'))
        for t, kind in takes:
            for letter in (c['said'][0], 'v g r s'):
                g = groups.setdefault((letter, kind, name, t.get('cut', 'pause')), dict(n=0, written=[0, 0], dropped=[0, 0], vowel=0, own=[0, 0], either=0, said=[]))
                g['n'] += 1
                before = [vowel_before(t[f'heard_{e}'], c['said']) for e in EARS]
                for i, e in enumerate(EARS):
                    state = consonant(t[f'heard_{e}'], c['said'])
                    g['written'][i] += state == 'written'
                    g['dropped'][i] += state == 'dropped'
                    g['own'][i] += before[i] == 'own'
                g['vowel'] += any(before)
                g['either'] += 'own' in before
                if letter != 'v g r s' and ('own' in before or 'dropped' in [consonant(t[f'heard_{e}'], c['said']) for e in EARS]):
                    g['said'].append(f"{c['said']} «{t['heard_ivan']}» / «{t['heard_mms']}»")
share = lambda a, n: f'{a:3d} ({100 * a / n:3.0f} %)'
for letter in ('r', 'g', 's', 'v', 'v g r s'):
    print(f'== lines that open with {letter}')
    for kind in ('takes', 'kept'):
        for (l, k, name, cut), g in sorted(groups.items()):
            if (l, k) != (letter, kind):
                continue
            n = g['n']
            print(f"   {kind:5s} {name:8s} {cut:7s} {n:4d} | first consonant written: independent {share(g['written'][0], n)}, large {share(g['written'][1], n)} | line written without it: independent {g['dropped'][0]:2d}, large {g['dropped'][1]:2d}"
                  f" | a vowel before the word, either recogniser: {share(g['vowel'], n)} | the filler's own vowel: independent {g['own'][0]:2d}, large {g['own'][1]:2d}, either {share(g['either'], n)}"
                  + (f" | such hearings: {'; '.join(g['said'][:8])}" + (' …' if len(g['said']) > 8 else '') if g['said'] else ''))
