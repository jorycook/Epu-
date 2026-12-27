# usage: onset-fall.py <tool> <tts-report.json> ...   → how far the level falls at each onset cut the reports have a hearing of,
# and how the takes are heard by that fall. Every take a report records as cut at the onset (a line of one or two words, not a
# slow take) is said once more with the tool's own Voice.at_onset (the voice alone, about a second a take; `again`, so that a
# cut the tool would refuse today is measured too), and the fall is the tool's own fall_at: the level at the cut under the
# loudest 10 ms of the 80 ms before it and of the 120 ms after it. A line and a seed count once, however many reports have them.
# The fall can be under zero: a first sound without voice that stays quieter than the place of the cut for longer than those
# 120 ms. Such takes are counted in the first row and named under the table.
# The numbers of ONSET_FALL in the tool come from this table (sound/VOICE.md, «The onset cut»).
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
voice = M.load_voice('gn')
said_last = {}
model_run = voice.run
def run(text, seed, rate=1.0, noise=None):          # the utterance as the model said it, before the cut and the fade-in
    said_last['wave'], spans = model_run(text, seed, rate, noise)
    return said_last['wave'], spans
voice.run = run
takes = {}
for path in sys.argv[2:]:
    report = json.load(open(path, encoding='utf-8'))
    left = set(report.get('left_out') or {})
    for c in report['clips']:
        if c['lang'] != 'gn' or c.get('slow') or c.get('sentences', 1) != 1 or len(c['said'].split()) > 2 or c['said'][0] not in M.ONSET:
            continue
        for t in c.get('tried') or []:
            if t['cut'] != 'onset' or t.get('rate', 1.0) != 1.0 or 'heard_ivan' not in t or 'heard_mms' not in t:
                continue
            take = takes.get((c['said'], t['seed']))
            if take is None:
                piece = voice.at_onset(c['said'], t['seed'], 1.0, M.NOISE_WORD, again=True)
                if piece is None:
                    continue
                first = lambda heard: M.letters(heard)[:1] == M.letters(c['said'])[:1]
                right = lambda heard: M.right_letters(heard, c['said'], c.get('text', ''))
                take = takes[(c['said'], t['seed'])] = dict(
                    said=c['said'], seed=t['seed'], letter=c['said'][0], fall=M.fall_at(M.level_db(said_last['wave']), piece[1] // 80), ms=(piece[1] - piece[3][0][1]) * 1000 / M.RATE,
                    heard=(t['heard_ivan'], t['heard_mms']), first=(first(t['heard_ivan']), first(t['heard_mms'])), right=(right(t['heard_ivan']), right(t['heard_mms'])), kept=False)
            take['kept'] = take['kept'] or ((c['seed'], c['cut']) == (t['seed'], 'onset') and c['key'] not in left)
takes = list(takes.values())
BANDS = ((-99, 3, 'under 3 dB'), (3, 4, '3 to 4'), (4, 6, '4 to 6'), (6, 10, '6 to 10'), (10, 999, '10 or more'))
print(f'{len(takes)} takes cut at the onset and heard by both recognisers (a line and a seed), in {len(sys.argv) - 2} reports')
for title, letters in (('r', 'r'), ('g, s or v', 'gsv'), ('ñ, m, n, h or ch (said so with --cut onset)', 'ñmnhc')):
    group = [t for t in takes if t['letter'] in letters]
    if not group:
        continue
    print(f'== lines that open with {title}: {len(group)} takes')
    print('   the level falls by   takes | first letter written by the independent recogniser, by the large one | letters right for both, for one, for none | kept')
    for lo, hi, label in BANDS:
        g = [t for t in group if lo <= t['fall'] < hi]
        both, none = sum(all(t['right']) for t in g), sum(not any(t['right']) for t in g)
        print(f"   {label:18s} {len(g):5d} | {sum(t['first'][0] for t in g):3d} {sum(t['first'][1] for t in g):3d} | {both:3d} {len(g) - both - none:3d} {none:3d} | {sum(t['kept'] for t in g):3d}")
    under = sorted((t for t in group if t['fall'] < 0), key=lambda t: t['fall'])
    if under:
        print(f'   under zero: {len(under)} of the takes under 3 dB (' + ', '.join(f"«{t['said']}» {t['fall']:.1f} dB" for t in under) + ')')
print('== every take whose level falls by less than 4 dB (the fall, the cut from the model\'s place for the first letter, what each recogniser wrote)')
for t in sorted(takes, key=lambda t: t['fall']):
    if t['fall'] < 4:
        print(f"   {t['fall']:4.1f} dB {t['ms']:+4.0f} ms  «{t['said']}» seed {t['seed']}: «{t['heard'][0]}» / «{t['heard'][1]}»" + (' kept' if t['kept'] else ''))
