# usage: second-carrier.py <tool>      (with the voice's models and both recognisers; about two minutes)
# The onset cut after the SECOND carrier, «upéi he'i chupe», which the tool uses when the alignment gives no room to look in
# after the first. No run has needed it, so here it is forced: the first carrier's utterance is given back to the tool with
# the vowel before the line placed after the line's first letter, which is how «no room» looks. 16 words, two seeds each: the
# take after each carrier, where its cut fell from the model's place for the first letter, and what each recogniser wrote.
import importlib.util, sys
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
WORDS = ['roho', 'reju', 'rire', 'ru', 'ryguasu', 'rakã', 'guata', 'guasu', 'gueteri', 'vosa', 'vaka', 'viru', "sa'i", 'sy', 'sapatu', "so'o"]
voice = M.load_voice('gn')
ears = M.load_recognisers('both')
model_run = voice.run
first = M.CARRIER['gn'][0] + ' '
def no_room(text, seed, rate=1.0, noise=None):
    wave, spans = model_run(text, seed, rate, noise)
    if text.startswith(first) and '—' not in text:
        late = int(0.3 * M.RATE)
        spans = [(ch, a + late, b + late) if ch in M.VOWELS and text[i + 1:i + 2] == ' ' else (ch, a, b) for i, (ch, a, b) in enumerate(spans)]
    return wave, spans
counts = {'first': [0, 0, 0, 0], 'second': [0, 0, 0, 0]}          # takes cut at the onset; both recognisers write the letters, one, none
for word in WORDS:
    for n in range(2):
        seed = M.seed_of('second.' + word, 0, n)
        line = f'  {word:8s} seed {n + 1}'
        for name, run, nth in (('first', model_run, 0), ('second', no_room, 1)):
            voice.run = run
            carriers = []
            piece = voice.at_onset(word, seed, 1.0, M.NOISE_WORD, carriers=carriers)
            voice.run = model_run
            if piece is None or carriers != [nth]:
                line += f' | after the {name} carrier: no onset cut ({carriers})'
                continue
            wave, a, b, spans = piece
            x = M.finish(wave[a:b].copy(), 0)
            heard = [ears[e].hear(x, 'gn') for e in ears]
            right = sum(M.right_letters(h, word) for h in heard)
            counts[name][0] += 1
            counts[name][3 - right] += 1
            line += f' | after the {name} carrier: cut {(a - spans[0][1]) * 1000 // M.RATE:+3d} ms, «' + '» / «'.join(heard) + '»'
        print(line, flush=True)
for name, (made, both, one, none) in counts.items():
    print(f'after the {name} carrier: {made} takes cut at the onset of {2 * len(WORDS)}; both recognisers write the letters in {both}, one in {one}, none in {none}')
