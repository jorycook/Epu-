#!/usr/bin/env python3
"""Checks of the voice tool, tools/make-tts.py.

usage: python3 check/voice-test.py [--tool <a make-tts.py>]      (from the repository's root or anywhere)

Part 1 needs no model and no torch and takes a second: which cuts a row's seeds are tried with and in which order,
with and without each --cut; the numbers of the onset cut against the table of sound/VOICE.md; the filler word of the
onset cut; a take's record written to takes.json and read back with its cut; what --cut accepts; and
tools/hear-sound.py's say_again, run with the voice tool's own run replaced by a list, so that the check reads the
arguments it would have been given. Where numpy is at hand it goes on with the tool's own Voice on a made-up wave in
place of the model's (made_up_voice): the text the voice is given, carrier and filler and line, after the first
carrier and after the second; where the cut falls for each letter the cut is made at, how the sound comes in there,
and that the quietest place is not looked for before the middle of the vowel before the line; that a line which opens
with r is cut at the onset where the level falls and after a pause where the voice says no tap; and that a take said
again from its record is cut as the record says. Then the tool's own run, main(), with that voice and two stand-in
recognisers that write what the check tells them (Runs): which takes of a row are said under --verify, in which
order, when the row has had enough and which take is kept; that the cut after a pause gets the seeds it has not had;
--tries 1 and 2, --cut, a row without --verify; a line and its slow take said again from the record of a run; and
what a run prints of its onset cuts: those of its own takes, made after which carrier, and those it could not make.

Part 2 runs where the voice's cache is (HF_HOME set with the Guarani model in it, torch, numpy and soundfile at
hand); otherwise it says so in one line and the check stands on part 1. Under a minute on a free machine. It says
again a handful of the kept takes of sound/A1/voz, one of each kind (a word cut after a pause, a word run in, a line,
a slow take with its line, a man's line, a take cut at the onset once the folder has one), and they must be the kept
clips sample for sample when this machine computes as the takes were made (takes.json, «with»); it says four words of
the trial's lists with the onset cut, works out by its own arithmetic on the uncut utterance where the quietest 10 ms
of the stretch the notes describe are, and requires the tool's cut there; it says one line, its slow take and a word
that opens with ñ with --cut onset and then again from the record that run wrote: the three must be cut at the onset
and come out the same sample for sample; it gives the tool's run the model's own voice and two stand-in recognisers
that write every take wrong, and requires the takes of a short line in the order the notes give; and it asks for a
line of the course in which the voice says no tap with --cut onset: the take must be cut after a pause and recorded
so.

The check was tried on copies of the tool with one thing broken in each (the filler left out, the cut at another
place of the stretch, the test of the level taken away or widened, the pause's other seeds taken away, the count kept
from run to run, and so on): part 1 fails on every one of them.

Rows are kinds, not people: plain words written here, and lines read from the course's own lists.
Exit 0 when every check passed, 1 otherwise.
"""
import argparse
import importlib.util
import json
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
counts = {'ok': 0, 'fail': 0}


def ok(cond, what, seen=''):
    counts['ok' if cond else 'fail'] += 1
    print(('  ok   ' if cond else '  FAIL ') + what + ('' if cond or seen == '' else f': {seen}'), flush=True)
    return bool(cond)


def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[name] = module
    spec.loader.exec_module(module)
    return module


# a kind of row, its text, its language → the ways with no --cut, with --cut pause, --cut closure, --cut onset
P, C, O = 'pause', 'closure', 'onset'
ROWS = [
    ('a word that opens with r', 'roho', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with g', 'guata', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with s', "sa'i", 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with v', 'vosa', 'gn', [O, P], [P], [O, P], [O]),
    ('two words, the first opens with r', 'roho jey', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with a capital R', 'Roho', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with g̃', 'g̃uahẽ', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with r and a nasal vowel', 'rã', 'gn', [O, P], [P], [O, P], [O]),
    ('a word that opens with ñ', 'ñu', 'gn', [P], [P], [P], [O]),
    ('a word that opens with m', 'mante', 'gn', [P], [P], [P], [O]),
    ('a word that opens with mb', 'mbo\'e', 'gn', [P], [P], [P], [O]),
    ('a word that opens with n', 'nahániri', 'gn', [P], [P], [P], [O]),
    ('a word that opens with nd', 'nde', 'gn', [P], [P], [P], [O]),
    ('a word that opens with h', 'heta', 'gn', [P], [P], [P], [O]),
    ('two words, the first opens with ch', 'che róga', 'gn', [P], [P], [P], [O]),
    ('a word that opens with p', 'porã', 'gn', [C, P], [P], [C], [C, P]),
    ('a word that opens with t', 'tetã', 'gn', [C, P], [P], [C], [C, P]),
    ('a word that opens with k', 'kesu', 'gn', [C, P], [P], [C], [C, P]),
    ('a word that opens with j', 'jagua', 'gn', [C, P], [P], [C], [C, P]),
    ('a word that opens with a vowel', 'oke', 'gn', [P], [P], [P], [P]),
    ('a word that opens with an accented vowel', 'óga', 'gn', [P], [P], [P], [P]),
    ('three words, the first opens with r', 'roho ko távape', 'gn', [P], [P], [P], [P]),
    ('three words, the first opens with s', "sa'i ko y", 'gn', [P], [P], [P], [P]),
    ('three words, the first opens with k', 'kesu ha so\'o', 'gn', [P, C], [P], [C], [P, C]),
    ('two sentences, the first opens with r', 'Roho. Aju.', 'gn', [P], [P], [P], [P]),
    ('two sentences, the second opens with k', 'Aju. Kesu.', 'gn', [P, C], [P], [C], [P, C]),
    ('a Spanish row', 'ropa', 'es', [P], [P], [P], [P]),
    ('a Spanish row that opens with k', 'kilo', 'es', [P], [P], [P], [P]),
]


def numbers_in_the_notes():
    """The onset cut's numbers as sound/VOICE.md gives them: the table whose first column is «Opens with» and whose
    last is «The level must fall by», and the sentence that says within how many ms of the cut the loudest 10 ms are
    taken → {'windows': {first letter: (before, after, fade), seconds}, 'fall': {first letter: dB},
    'within': (before, after), seconds}, or a sentence that says what was not found."""
    with open(os.path.join(ROOT, 'sound', 'VOICE.md'), encoding='utf-8') as f:
        text = f.read()
    lines = text.split('\n')
    head = next((i for i, line in enumerate(lines) if line.startswith('| Opens with |') and line.rstrip().endswith('| The level must fall by |')), None)
    if head is None:
        return 'sound/VOICE.md has no table from «Opens with» to «The level must fall by»'
    windows, fall = {}, {}
    for line in lines[head + 2:]:
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if not line.startswith('|') or len(cells) != 5:
            break
        seconds = [re.fullmatch(r'(\d+) ms', c) for c in cells[1:4]]
        if not all(seconds):
            return f'a row of the table does not give three lengths in ms: {line}'
        for letter in cells[0].split('(')[0].split(','):
            letter = letter.strip()[:1]          # ch is the tool's c
            windows[letter] = tuple(int(m.group(1)) / 1000 for m in seconds)
            m = re.fullmatch(r'(\d+(?:\.\d+)?) dB', cells[4])
            if m:
                fall[letter] = float(m.group(1))
            elif cells[4] != 'no test':
                return f'a row of the table gives neither a fall in dB nor «no test»: {line}'
    within = re.search(r'under the loudest 10 ms of the\s+(\d+) ms before it and of the\s+(\d+) ms after it', text)
    if not within:
        return 'sound/VOICE.md does not say within how many ms before and after the cut the loudest 10 ms are taken'
    return {'windows': windows, 'fall': fall, 'within': (int(within.group(1)) / 1000, int(within.group(2)) / 1000)}


def part1(M, H, hear_path):
    print('== part 1: the cuts a row is tried with, the filler, a take\'s record (no model)')
    need = [n for n in ('shape_of', 'ways_to_try', 'filler_of', 'way_of', 'ONSET', 'ONSET_FIRST') if not hasattr(M, n)]
    if not ok(not need, 'the tool has the onset cut\'s tables and the functions that choose a row\'s cuts', 'missing: ' + ', '.join(need)):
        return
    respell = M.load_respell(os.path.join(ROOT, 'sound', 'respell.json'))
    wrong = []
    for kind, text, lang, *want in ROWS:
        sentences, notes, problems = M.prepare(text, lang, respell)
        short, opens = M.shape_of(sentences, lang)
        got = [M.ways_to_try(opens, short, cut) for cut in ('', 'pause', 'closure', 'onset')]
        if got != want:
            wrong.append(f'{kind} («{text}», given to the voice as «{M.spoken(sentences)}»): {got}, expected {want}')
    ok(not wrong, f'{len(ROWS)} kinds of row are tried with the cuts they should, in order, with no --cut and with each one', ' | '.join(wrong))
    ok(set(M.ONSET_FIRST) == set('vgrs') and set(M.ONSET) == set('vgrsñmnhc') and not set(M.ONSET) & set(M.RUN_IN),
       'the onset cut is first for v, g, r, s, can be asked for ñ, m, n, h and ch too, and never for a letter that has a closure', (M.ONSET_FIRST, sorted(M.ONSET), sorted(M.RUN_IN)))

    notes = numbers_in_the_notes()
    told = notes if isinstance(notes, str) else {'windows': dict(M.ONSET), 'fall': dict(getattr(M, 'ONSET_FALL', {})), 'within': tuple(getattr(M, 'FALL_WITHIN', ()))}
    ok(told == notes, 'the numbers of the onset cut in the tool are the ones the voice notes give in their table: where the quietest place is looked for, the fade-in, and how far the level must fall before an r',
       told if isinstance(told, str) else {k: (told[k], notes[k]) for k in told if told[k] != notes[k]})

    plain = lambda ch: M.PLAIN_VOWEL.get(ch, ch)
    last_vowel = lambda s: next(plain(ch) for ch in reversed(s) if plain(ch) in 'aeiouy')
    wrong = []
    for word, first in (('rakã', 'a'), ('rã', 'a'), ('reju', 'e'), ('rẽ', 'e'), ('rire', 'i'), ('ro\'y', 'o'), ('rõ', 'o'), ('ru', 'u'), ('ryguasu', 'y'), ('gueteri', 'u'), ('m roho', 'o')):
        for nth, carrier in enumerate(M.CARRIER['gn'][:2]):
            filler = M.filler_of(word, nth)
            said = carrier + (' ' + filler if filler else '')
            if last_vowel(said) != first or said[-1] != last_vowel(said):
                wrong.append(f'«{word}» after carrier {nth + 1}: «{said}» ends in {said[-1]}, the line\'s first vowel is {first}')
    ok(not wrong, 'after either carrier, with its filler, the sound before a line is the line\'s own first vowel (nasal and accented vowels as their plain vowel)', ' | '.join(wrong))
    ok(M.filler_of('rire', 0) == '' and M.filler_of('mm', 0) == '' and M.filler_of('mm', 1) == '',
       'no filler where the first carrier ends in the line\'s vowel, and none for a line without a vowel', (M.filler_of('rire', 0), M.filler_of('mm', 0), M.filler_of('mm', 1)))

    with tempfile.TemporaryDirectory() as tmp:
        clips = [{'key': 'k.pause', 'cut': 'pause', 'seed': 1}, {'key': 'k.closure', 'cut': 'closure', 'seed': 2}, {'key': 'k.onset', 'cut': 'onset', 'seed': 3}, {'key': 'k.none', 'seed': 4}]
        path = os.path.join(tmp, 'takes.json')
        with open(path, 'w', encoding='utf-8') as f:
            json.dump({'made': 'a check', 'with': {}, 'clips': clips, 'left_out': {}}, f)
        back = M.load_takes(path)['clips']
        ways = {k: M.way_of(back[k]) for k in back}
        ok(ways == {'k.pause': 'pause', 'k.closure': 'closure', 'k.onset': 'onset', 'k.none': 'pause'} and 'cut' in M.TAKE_FIELDS,
           'a take read back from takes.json is said again the way its record says (a record without a cut: after a pause)', ways)

        # the cut tools/hear-sound.py passes with a retake: the cut of the take it replaces
        os.makedirs(os.path.join(tmp, 'voz'))
        with open(os.path.join(tmp, 'list.json'), 'w', encoding='utf-8') as f:
            json.dump({'clips': [{'key': 'w.one'}, {'key': 'w.one.slow'}]}, f)
        with open(os.path.join(tmp, 'voz', 'manifest.json'), 'w', encoding='utf-8') as f:
            json.dump({'clips': [{'key': 'w.one'}, {'key': 'w.one.slow'}]}, f)
        passed = {}
        for cut in ('pause', 'closure', 'onset', 'something else', None):
            with open(os.path.join(tmp, 'voz', 'takes.json'), 'w', encoding='utf-8') as f:
                json.dump({'clips': [dict({'key': 'w.one'}, **({'cut': cut} if cut else {}))]}, f)
            keys, slow_here, given = H.retake_of(os.path.join(tmp, 'voz'), 'w.one', {'list': os.path.join(tmp, 'list.json')})
            passed[cut] = (given, keys, slow_here)
        want = {c: (c if c in ('pause', 'closure', 'onset') else None, ['w.one', 'w.one.slow'], ['w.one.slow']) for c in passed}
        ok(passed == want, 'hear-sound.py has a take said again with the cut of the take it replaces, the onset cut among them, and the line\'s slow take with it', passed)
        runs, real = [], H.tts.main
        H.tts.main = lambda argv: runs.append(list(argv)) or 0
        try:
            for cut in ('pause', 'closure', 'onset', None):
                H.say_again(os.path.join(tmp, 'voz'), ['w.one', 'w.one.slow'], cut, 2, {'list': os.path.join(tmp, 'list.json'), 'silent': 'none', 'respell': os.path.join(ROOT, 'sound', 'respell.json')})
        finally:
            H.tts.main = real
        asked = []
        for argv in runs:
            a = M.parse_args(argv)
            asked.append((a.cut, a.only, a.seed, a.tries, bool(a.verify), a.redo, a.out))
        want = [(cut or '', ['w.one', 'w.one.slow'], 2 * 7919, 1, True, True, os.path.join(tmp, 'voz')) for cut in ('pause', 'closure', 'onset', None)]
        ok(asked == want, 'and say_again runs the voice tool with that cut as --cut (none for a take without one), for the recording and its slow take, one take of the seed asked for, under --verify', asked)

    def parses(argv):
        try:
            with open(os.devnull, 'w') as null:
                err, sys.stderr = sys.stderr, null
                try:
                    return M.parse_args(argv).cut
                finally:
                    sys.stderr = err
        except SystemExit:
            return 'refused'
    got = [parses(['--out', 'x', '--only', 'k', '--cut', c]) for c in ('pause', 'closure', 'onset', 'soft')] + [parses(['--out', 'x', '--cut', 'onset'])]
    ok(got == ['pause', 'closure', 'onset', 'refused', 'refused'], '--cut takes pause, closure and onset, nothing else, and only with --only', got)


# ---------- a voice without a model ----------
STEP = 80          # samples: the 5 ms of the tool's level frames
DEEP = (3, 8, 20, 20, 14, 10, 10, 10, 10, 10, 10, 10, 8, 6, 4, 2)          # a made-up consonant, dB under its vowels per 5 ms: quietest from 10 to 20 ms in


def made_up_voice(M, np):
    """The tool's own Voice with a made-up wave in place of the model's: every cut is the tool's, and the check knows
    where it must fall. A vowel is a 100 Hz tone of 80 ms, as loud as its seed says. p, t and k are 60 ms of silence
    and a burst, a j the same with a weak hum for the silence. Any other consonant is the tone made quieter as DEEP
    says: its quietest 10 ms begin 10 ms after its start. A puso is 40 ms of silence, the dash 240 ms, a space
    nothing. At a lower rate everything is longer. What a check can ask of a seed:
      fall[seed] = x    the consonants without a closure are as loud as the vowels but for those 10 ms, x dB lower:
                        a tap the model hardly said, or did not say;
      gap (seeds)       10 ms of silence lie in the first half of every vowel that ends a word, from 5 ms after its
                        start: quieter than anything in the consonant after it;
      cramped (seeds)   after the first carrier the alignment gives no room to look in: the vowel that ends a word is
                        placed after the next word's first letter;
      fading (seeds)    a consonant without a closure is 200 ms long and grows quieter all the way, 2 dB every 5 ms: an h
                        the voice says long, after which nothing within 120 ms is as loud as the place of the cut.
    `texts` keeps every text the voice was given, `said` every take asked of it."""
    class MadeUp(M.Voice):
        def __init__(self):
            self.lang, self.fall, self.gap, self.cramped, self.fading, self.texts, self.said = 'gn', {}, set(), set(), set(), [], []

        def run(self, text, seed, rate=1.0, noise=None):
            self.texts.append(text)
            loud = 0.30 + 0.02 * (seed % 10)
            long = lambda steps: max(1, round(steps / rate))
            levels, spans = [], []          # dB under `loud` for every 5 ms (None: silence), and each symbol's place
            for i, ch in enumerate(text):
                start = len(levels)
                if ch in M.VOWELS:
                    part = [0.0] * long(16)
                    if seed in self.gap and text[i + 1:i + 2] == ' ':
                        part[1:3] = [None, None]
                elif ch == ' ':
                    part = []
                elif ch == '—':
                    part = [None] * long(48)
                elif ch == "'":
                    part = [None] * long(8)
                elif ch in M.RUN_IN:
                    part = [26.0 if ch == 'j' else None] * long(12) + [0.0] * long(4)
                else:
                    n = long(16)
                    part = [float(DEEP[k * 16 // n]) for k in range(n)]
                    if seed in self.fall:
                        part = [float(self.fall[seed]) if v == 20 else 0.0 for v in part]
                    if seed in self.fading:
                        part = [2.0 * (k + 1) for k in range(long(40))]
                levels += part
                spans.append([ch, start * STEP, len(levels) * STEP])
            if seed in self.cramped and '—' not in text and text.startswith(M.CARRIER['gn'][0] + ' '):
                for i, ch in enumerate(text):
                    if ch in M.VOWELS and text[i + 1:i + 2] == ' ':
                        spans[i][1] += int(0.3 * M.RATE)
                        spans[i][2] += int(0.3 * M.RATE)
            amp = np.repeat(np.array([0.0 if v is None else loud * 10 ** (-v / 20) for v in levels]), STEP)
            wave = (amp * np.sin(2 * np.pi * np.arange(len(amp)) / 160)).astype('float32')
            return wave, [(ch, a, min(b, len(wave))) for ch, a, b in spans]

        def say(self, sentences, seed, rate=1.0, **more):
            self.said.append((seed, more.get('way', 'pause'), rate, bool(more.get('again'))))
            wave = M.Voice.say(self, sentences, seed, rate, **more)
            self.last = (seed, next((c for c in ('onset', 'closure') if c in (more.get('cuts') or [])), 'pause'))          # the take a recogniser is given next
            return wave
    return MadeUp()


class Ear:
    """A stand-in for a recogniser. For the take the made-up voice said last it writes what the check told it to:
    `told` is {(seed, cut): text}; for any other take it writes `else_`."""
    def __init__(self, voice, told, else_):
        self.voice, self.told, self.else_ = voice, told, else_

    def can(self, lang):
        return True

    def hear(self, x, lang='gn', pad=0.15):
        return self.told.get(self.voice.last, self.else_)


def fall_of(voice, M, words, seed):
    """the tool's own measure of the fall (fall_at) at the place where its onset cut of this take lies, or would lie: the
    quietest 5 ms of the stretch the tool looks in, on the made-up wave"""
    carrier = M.CARRIER['gn'][0] + (' ' + M.filler_of(words) if M.filler_of(words) else '')
    wave, spans = voice.run(f'{carrier} {words}', seed)
    d = len(carrier)
    s0, va, vb = spans[d + 1][1], spans[d - 1][1], spans[d - 1][2]
    before, after, fade = M.ONSET[words[0]]
    e = M.level_db(wave)
    lo, hi = max((va + vb) // 2, s0 - int(before * M.RATE)) // STEP, min(len(e) - 1, (s0 + int(after * M.RATE)) // STEP)
    return M.fall_at(e, max((va + vb) // 2, (lo + int(e[lo:hi + 1].argmin())) * STEP) // STEP)


def plain_samples(np):
    """A stand-in for the soundfile library where this Python has none: what the tool writes as a clip is kept as its
    16-bit samples and read back as such. Enough for the tool's run with the made-up voice; no check of a real clip uses it."""
    import types

    def write(file, x, rate, **how):
        x = np.asarray(x)
        raw = (x if x.dtype == np.int16 else np.round(np.clip(x, -1, 1) * 32767).astype(np.int16)).tobytes()
        if hasattr(file, 'write'):
            file.write(raw)
        else:
            with open(file, 'wb') as f:
                f.write(raw)

    def read(file, dtype='float32'):
        if hasattr(file, 'read'):
            raw = file.read()
        else:
            with open(file, 'rb') as f:
                raw = f.read()
        x = np.frombuffer(raw, dtype=np.int16)
        return (x.copy() if dtype == 'int16' else (x / 32768).astype(dtype)), 16000
    module = types.ModuleType('soundfile')
    module.write, module.read = write, read
    return module


class Runs:
    """The tool's own run, main(), in this process, with two stand-in recognisers, and with the made-up voice for the
    model or, given `voice`, with the model's own: which takes of a row it asks for, in which order, which it keeps
    and what it writes down."""
    def __init__(self, M, np, tmp, voice=None, respell=None):
        self.M, self.np, self.tmp, self.n = M, np, tmp, 0
        self.made_up = voice is None
        self.voice = voice or made_up_voice(M, np)
        self.respell = respell or os.path.join(ROOT, 'sound', 'respell.json')

    def __enter__(self):
        M, voice = self.M, self.voice
        self.real = (M.load_voice, M.load_recognisers, M.made_with)
        M.load_voice = lambda lang: voice
        M.load_recognisers = lambda which: dict(self.ears)
        self.stand_in = False
        if self.made_up:
            M.made_with = lambda: {'torch': 'none: the made-up voice of check/voice-test.py', 'transformers': 'none', 'threads': 0}
            try:
                import soundfile          # noqa: F401
            except ImportError:
                sys.modules['soundfile'] = plain_samples(self.np)
                self.stand_in = True
        else:          # the model's own voice, told to remember the take it said last as the made-up one does
            model_say = voice.say

            def say(sentences, seed, rate=1.0, **more):
                voice.said.append((seed, more.get('way', 'pause'), rate, bool(more.get('again'))))
                wave = model_say(sentences, seed, rate, **more)
                voice.last = (seed, next((c for c in ('onset', 'closure') if c in (more.get('cuts') or [])), 'pause'))
                return wave
            voice.say, voice.said, voice.texts = say, [], []
        return self

    def __exit__(self, *exc):
        M = self.M
        M.load_voice, M.load_recognisers, M.made_with = self.real
        if self.stand_in:
            del sys.modules['soundfile']
        if not self.made_up:
            del self.voice.say, self.voice.said, self.voice.texts

    def seeds(self, key, base=0):
        """the row's own seeds → which seed each is: 1 for its first"""
        return {self.M.seed_of(key, base, n): n + 1 for n in range(12)}

    def run(self, rows, args, told=None, else_=None, out=None, ears=2):
        """One run of the tool on rows (key, text) of a list made here. `told`: {key: {(which seed, cut): what the two
        recognisers write of that take}}; of any other take both write `else_[key]`, or the line without its first
        letter → {'exit', 'printed', 'asked': the takes asked of the voice as (which seed, way, rate, again), 'rows':
        the report's rows by key, 'takes': the folder's record by key, 'out'}"""
        import contextlib
        import io
        M = self.M
        self.n += 1
        out = out or os.path.join(self.tmp, f'run{self.n}')
        listed = os.path.join(self.tmp, f'list{self.n}.json')
        with open(listed, 'w', encoding='utf-8') as f:
            json.dump({'level': 'A1', 'made': 'a check', 'voices': {}, 'files': ['check.js'], 'count': len(rows),
                       'clips': [dict({'key': key, 'voice': 'F', 'text': text, 'es': '', 'lang': 'gn', 'where': 'a check', 'file': 'check.js', 'order': i + 1}, **({'slow': True} if key.endswith('.slow') else {}))
                                 for i, (key, text) in enumerate(rows)]}, f, ensure_ascii=False)
        base = int(args[args.index('--seed') + 1]) if '--seed' in args else 0
        number, wrote = {}, [{}, {}]
        for key, text in rows:
            mine = self.seeds(key[:-len('.slow')] if key.endswith('.slow') else key, base)
            number.update(mine)
            said = M.spoken(M.prepare(text, 'gn', M.load_respell(self.respell))[0])
            for (n, cut), heard in ((told or {}).get(key) or {}).items():
                seed = next(sd for sd, k in mine.items() if k == n)
                for ear, text_heard in zip(wrote, heard if isinstance(heard, tuple) else (heard, heard)):
                    ear[(seed, cut)] = text_heard
            self.else_ = (else_ or {}).get(key, said[1:])
        self.ears = {name: Ear(self.voice, wrote[i], self.else_) for i, name in list(enumerate(('ivan', 'mms')))[:ears]}
        self.voice.said, self.voice.texts = [], []
        printed = io.StringIO()
        with contextlib.redirect_stdout(printed), contextlib.redirect_stderr(printed):
            try:
                code = M.main(['--manifest', listed, '--respell', self.respell, '--silent', 'none', '--out', out] + list(args))
            except SystemExit as err:
                code = err.code
            except Exception as err:  # noqa: BLE001 — a tool that cannot do what is asked: the check says so
                code = f'{type(err).__name__}: {err}'
        got = {'exit': code, 'printed': printed.getvalue(), 'out': out, 'rows': {}, 'takes': {},
               'asked': [(number.get(seed, seed), way, rate, again) for seed, way, rate, again in self.voice.said]}
        for name, into in (('tts-report.json', 'rows'), ('takes.json', 'takes')):
            if os.path.exists(os.path.join(out, name)):
                with open(os.path.join(out, name), encoding='utf-8') as f:
                    got[into] = {c['key']: c for c in json.load(f)['clips']}
        for row in got['rows'].values():
            row['heard_in_order'] = [(number.get(t['seed'], t['seed']), t['cut']) for t in row.get('tried') or []]
            row['kept'] = (number.get(row.get('seed'), row.get('seed')), row.get('cut'), row.get('take'))
        return got


def part1_takes(M):
    print('== part 1, the takes of a row: the tool\'s own run with the made-up voice and stand-in recognisers (numpy, no model)')
    try:
        import numpy as np
    except ImportError:
        print('  skipped: this Python has no numpy')
        return
    with tempfile.TemporaryDirectory() as tmp, Runs(M, np, tmp) as runs:
        if runs.stand_in:
            print('  ..   this Python has no soundfile: the clips of this part are kept as plain samples by a stand-in for it')
        verify = ['--verify', 'both']

        def takes(text, told=None, args=(), key='check.row', fall=None, else_=None):
            """one row through --verify → (the takes heard, in order, as (which seed, cut); the take kept as (which
            seed, cut, its number among the takes); the takes asked of the voice as (which seed, way))"""
            runs.voice.fall = {seed: fall[n] for seed, n in runs.seeds(key).items() if n in (fall or {})}
            got = runs.run([(key, text)], verify + ['--only', key] + list(args), {key: told or {}}, {key: else_} if else_ else None)
            row = got['rows'].get(key)
            if got['exit'] != 0 or row is None:
                return f'the run ended with {got["exit"]}: ' + got['printed'].strip().split('\n')[-1][:200], None, None
            return row['heard_in_order'], row['kept'], [t[:2] for t in got['asked']]

        # the order of a row's takes, and when it ends
        O1, P1, O2, P2, O3, P3 = (1, O), (1, P), (2, O), (2, P), (3, O), (3, P)
        heard, kept, asked = takes('roho')
        ok(heard == [O1, P1, O2, P2, P3], 'a short line that opens with r, when no recogniser writes any take right: onset and pause with the first seed, onset with the second, '
           'and then the cut after a pause with the seeds it has not had, the second and the third (every take the line had before the onset cut was there is still tried)', heard)
        ok(kept == (1, O, 1), 'and of takes that are heard equally badly the first is kept', kept)
        heard, kept, asked = takes('roho', {O1: ('roho', 'loho'), P1: ('róho', 'roho')})
        ok((heard, kept) == ([O1, P1, O2], (1, P, 2)), 'of two takes with the same score (one letter off in each: a wrong first letter for one recogniser in the first, a missing acute in the second) '
           'the one that fewer recognisers write with wrong letters is kept, and the row has then had enough', (heard, kept))
        # scores that are the same fraction and not the same floating-point number: 2/5 + 1/5 gives 0.6000000000000001, 3/5 + 0/5 gives 0.6
        two_and_one, three_and_none, both_right = ('tamoi', 'ramoi'), ('ndamoi', 'ramói'), ('ra moi', 'ramoi')
        sums = [sum(M.cer('ramói', h)[0] / M.cer('ramói', h)[1] for h in pair) for pair in (two_and_one, three_and_none, both_right)]
        ok(sums[0] == sums[2] != sums[1] and abs(sums[0] - sums[1]) < 1e-9, 'the made-up hearings of the next two checks add up to three letters of five each, and the sums differ in their last bit as floating-point numbers', sums)
        heard, kept, asked = takes('ramói', {O1: two_and_one, P2: three_and_none})
        ok((heard, kept) == ([O1, P1, O2, P2, P3], (1, O, 1)), 'two takes whose error rates add up to the same (two letters and one of five in the first, three and none in the later one), each written wrong by one recogniser, '
           'are equal, and the first is kept: the last bit of a floating-point sum does not choose the take', (heard, kept))
        heard, kept, asked = takes('ramói', {O1: three_and_none, P1: both_right})
        ok((heard, kept) == ([O1, P1, O2], (1, P, 2)), 'and of two such takes the one that both recognisers write with the right letters is kept, though its sum is the larger by that last bit', (heard, kept))
        heard, kept, asked = takes('roho', {P2: 'roho'})
        ok((heard, kept) == ([O1, P1, O2, P2], (2, P, 4)), 'a line whose one good take is the second seed cut after a pause (kept before the onset cut was there) is kept with that take', (heard, kept))
        heard, kept, asked = takes('roho', {O2: ('róho', 'rohó')})
        ok((heard, kept) == ([O1, P1, O2], (2, O, 3)), 'when both recognisers write the letters of one of the three takes, no other take is said', (heard, kept))
        heard, kept, asked = takes('roho', {O2: ('roho', 'oho')})
        ok(heard == [O1, P1, O2, P2, P3] and kept == (2, O, 3), 'when one recogniser alone writes a take right, the cut after a pause still gets its other seeds, and the better take stays', (heard, kept))
        heard, kept, asked = takes('roho', {O1: 'roho'})
        ok((heard, kept) == ([O1], (1, O, 1)), 'a first take that both write exactly is the only one', (heard, kept))
        heard, kept, asked = takes('roho', args=['--tries', '2'])
        ok(heard == [O1, P1, P2], 'with --tries 2: onset and pause with the first seed, then the pause with the second', heard)
        heard, kept, asked = takes('roho', args=['--tries', '1'])
        ok(heard == [O1], 'with --tries 1 one take is said and no other (tools/hear-sound.py asks for its takes one at a time)', heard)
        got = [takes('roho', args=['--cut', cut])[0] for cut in (O, P)]
        ok(got == [[O1, O2, O3], [P1, P2, P3]], 'with --cut onset or --cut pause a line has that cut alone, three seeds', got)
        got = [takes(text, args=['--cut', O])[0] for text in ('ñu', 'heta', 'che róga', 'porã', 'oke')]
        ok(got == [[O1, O2, O3]] * 3 + [[(1, C), P1, (2, C)], [P1, P2, P3]], 'with --cut onset a short line that opens with ñ, h or ch has the onset cut alone, and a line that cannot have it keeps its usual takes', got)
        heard, kept, asked = takes('roho', fall={2: 0.0})
        ok((heard, asked) == ([O1, P1, P2, P3], [O1, P1, O2, P3]), 'a seed with which the voice says no tap counts as the take after a pause it becomes, and the voice is not asked for that take twice', (heard, asked))
        heard, kept, asked = takes('roho', fall={1: 0.0})
        ok((heard, asked) == ([P1, O2, P2, P3], [O1, O2, P2, P3]), 'the same when it is the first seed', (heard, asked))
        got = {text: takes(text)[0] for text in ('porã', 'oke', 'ñu', 'roho ko távape', 'kesu ha so\'o')}
        want = {'porã': [(1, C), P1, (2, C)], 'oke': [P1, P2, P3], 'ñu': [P1, P2, P3], 'roho ko távape': [P1, P2, P3], 'kesu ha so\'o': [P1, (1, C), P2]}
        ok(got == want, 'the other kinds of line have the takes they had: a word run in, a word that opens with a vowel or with ñ, a line of three words', {k: v for k, v in got.items() if v != want[k]})
        runs.voice.fall = {}
        got = runs.run([('check.row', 'roho')], ['--only', 'check.row'])
        ok(got['exit'] == 0 and [t[:2] for t in got['asked']] == [O1] and got['takes'].get('check.row', {}).get('cut') == O,
           'without --verify the line is said once, cut at the onset, and its record says so', (got['exit'], got['asked'], got['takes'].get('check.row')))

        # a take that the record says was cut at the onset is said again so, also where a new take would not be cut there
        made = runs.run([('check.row', 'roho'), ('check.row.slow', 'roho')], ['--only', 'check.row', 'check.row.slow'])
        runs.voice.fall = {seed: 0.0 for seed in runs.seeds('check.row')}
        again = runs.run([('check.row', 'roho'), ('check.row.slow', 'roho')], ['--takes', os.path.join(made['out'], 'takes.json')])
        fresh = runs.run([('check.row', 'roho')], ['--only', 'check.row'])
        runs.voice.fall = {}
        cuts = lambda got: {k: (c.get('cut'), c.get('rate')) for k, c in got['takes'].items()}
        ok(cuts(made) == cuts(again) == {'check.row': (O, 1.0), 'check.row.slow': (O, M.SLOW[0])} and again['asked'] == [(1, O, 1.0, True), (1, O, M.SLOW[0], True)]
           and cuts(fresh) == {'check.row': (P, 1.0)},
           'a line and its slow take that the record says were cut at the onset are said again from the record cut at the onset, also when the level would not let a new take be cut there '
           '(the same seed said afresh is then cut after a pause)', {'made': cuts(made), 'again': cuts(again), 'asked': again['asked'], 'afresh': cuts(fresh)})

        # what a run says of its onset cuts: its own, and those of the takes it tried
        told = lambda got: [line.strip() for line in got['printed'].split('\n') if 'onset cut' in line]
        first = told(runs.run([('check.row', 'roho')], verify + ['--only', 'check.row']))
        vowel = told(runs.run([('check.vowel', 'oke')], verify + ['--only', 'check.vowel']))
        again = told(runs.run([('check.row', 'roho')], verify + ['--only', 'check.row']))
        ok(first == again == ['onset cuts made: 2, 0 of them after the second carrier'] and vowel == [],
           'a run counts the onset cuts of its own takes: two for a line whose five takes are all heard wrong, none for a word that opens with a vowel, two again for the first line '
           '(tools/hear-sound.py runs the tool many times in one process)', {'the line': first, 'a vowel': vowel, 'the line again': again})
        got = runs.run([('check.row', 'roho'), ('check.row.slow', 'roho')], ['--only', 'check.row', 'check.row.slow'])
        ok(told(got) == ['onset cuts made: 2, 0 of them after the second carrier'] and [t[1:] for t in got['asked']] == [(O, 1.0, False), (O, 1.0, True), (O, M.SLOW[0], True)],
           'a line and its slow take: two cuts are counted, the line\'s and the slow take\'s (the normal take said once more to measure the slow one against is no take of the run)',
           (told(got), got['asked']))
        runs.voice.cramped = set(runs.seeds('check.row'))
        got = runs.run([('check.row', 'roho')], ['--only', 'check.row'])
        runs.voice.cramped = set()
        both = [M.CARRIER['gn'][0] + ' ko roho', M.CARRIER['gn'][1] + ' ko roho']
        ok(told(got) == ['onset cuts made: 1, 1 of them after the second carrier'] and runs.voice.texts == both and got['takes'].get('check.row', {}).get('cut') == O,
           'when the alignment gives no room after the first carrier the line is said after the second, with its filler, cut at the onset there, and the run says so', (told(got), runs.voice.texts))
        runs.voice.fall = {seed: 0.0 for seed in runs.seeds('check.row')}
        got = runs.run([('check.row', 'roho')], verify + ['--only', 'check.row'])
        runs.voice.fall = {}
        ok(told(got) == ['onset cuts not made: 3 takes asked for at the onset were cut after a pause (the voice said no tap for the r, or the alignment gave no room)']
           and got['rows'].get('check.row', {}).get('heard_in_order') == [P1, P2, P3],
           'a line in which the voice says no tap with any seed has its three takes after a pause, as before the onset cut was there, and the run says that three onset cuts were not made',
           (told(got), got['rows'].get('check.row', {}).get('heard_in_order')))


def part1_wave(M):
    print('== part 1, on a made-up wave: where the tool cuts (numpy, no model)')
    try:
        import numpy as np
    except ImportError:
        print('  skipped: this Python has no numpy')
        return
    voice = made_up_voice(M, np)
    noise = M.NOISE_WORD

    def onset(words, seed, rate=1.0, **more):
        """the tool's onset cut on the made-up wave → how far the cut lies from the place of the first letter, in ms;
        None when the tool makes no cut; a word when it cannot be asked"""
        try:
            piece = voice.at_onset(words, seed, rate, noise, **more)
        except TypeError as err:
            return f'not possible ({err})'
        return None if piece is None else (piece[1] - piece[3][0][1]) * 1000 // M.RATE

    # a tap that is hardly there: before an r the cut needs a fall of the level, and without one the take is cut after a pause
    voice.fall = {11: 3.5, 12: 2.5, 13: 0.0}
    voice.texts = []
    got = {x: onset('roho', seed) for seed, x in voice.fall.items()}
    ok(got == {3.5: 10, 2.5: None, 0.0: None}, 'before an r the onset cut is made where the level falls by 3.5 dB, at its quietest 10 ms, and not made where it falls by '
       '2.5 dB or not at all (the model said no tap: the quietest place would be an instant of a steady vowel)', f'the cut, in ms from the place of the r, by the fall in dB: {got}')
    ok(voice.texts == ["ha upéi he'i ko roho"] * 3, 'and a take without a tap is not said again after the second carrier (the same filler stands before the r there): it is left to the cut after a pause', voice.texts)
    cuts, pause_cuts = [], []
    line = voice.say([['roho']], 12, way='onset', cuts=cuts)
    same = bool(np.array_equal(line, voice.say([['roho']], 12, way='pause', cuts=pause_cuts)))
    ok(cuts == ['pause'] and same, 'a line whose r the voice does not say is then cut after a pause, with the same seed, and the tool is told so (the record says «pause»)',
       f'cut: {cuts}; the take is the one cut after a pause: {same}')
    cuts = []
    try:
        voice.say([['roho']], 12, way='onset', cuts=cuts, again=True)
    except TypeError as err:
        cuts = [f'not possible ({err})']
    got = (onset('roho', 12, again=True), cuts)
    ok(got == (10, ['onset']), 'a take that a record says was cut at the onset is said again cut there, whatever the level (--takes, the slow take of a line)', got)
    voice.fall = {21: 0.5}
    got = {words[0]: onset(words, 21) for words in ('guata', "sa'i", 'vosa', 'ñu', 'mante', 'nahániri', 'heta', 'che')}
    ok(all(v == 10 for v in got.values()), 'the other letters are not put to that test (a nasal or an h hardly lowers the level, and for g, s and v it was not shown to tell): their cut is made', got)
    voice.fall = {}
    # a first sound without voice can stay quieter than the place of the cut for longer than the tool looks: the measure
    # of the fall is then under zero. With the real voice: three takes of 187 with ñ, m, n, h or ch, two of a line with h
    # and one of a word with ch (sound/trials/onset/onset-fall.py on one take a row of the trial's list with --cut onset)
    voice.fading = {31}
    want = {words: round(M.ONSET[words[0]][1] * 1000) for words in ('heta', 'che', "sa'i", 'vosa', 'guata', 'ñu', 'mante', 'nahániri')}
    got = {words: onset(words, 31) for words in want}
    falls = sorted(round(fall_of(voice, M, words, 31), 1) for words in want)
    ok(got == want and falls[-1] < 0, 'nor are they where the measure of the fall comes out under zero, a first sound that grows quieter for longer than the tool looks after the cut: '
       'the cut is made at the quietest 5 ms of the stretch, which are its last', f'the cut, in ms from the place of the first letter: {got}; wanted {want}; the falls measured there, dB: {falls}')
    got = onset('roho', 31)
    ok(got is None, 'and a line with r whose level never comes back up is not cut at the onset: the test of the r holds there too', got)
    voice.fading = set()

    # what the voice is given: the carrier, the filler that ends in the line's first vowel, the line; after the first carrier and after the second
    first, second = "ha upéi he'i", "upéi he'i chupe"
    fillers = {'rakã': 'upéva', 'reju': 'pe', 'rire': '', "ro'y": 'ko', 'ru': 'aju', 'ryguasu': 'oguapy', 'rãi': 'upéva', 'réra': 'pe'}
    voice.cramped = {7}
    got, want = {}, {}
    for word, filler in fillers.items():
        voice.texts = []
        cut = onset(word, 5)
        got[word] = [list(voice.texts), cut]
        voice.texts = []
        cut = onset(word, 7)
        got[word] += [list(voice.texts), cut]
        one = ' '.join(x for x in (first, filler, word) if x)
        want[word] = [[one], 10, [one, ' '.join((second, filler or "he'i", word))], 10]
    voice.cramped = set()
    ok(got == want, 'the voice is given the carrier, the filler word that ends in the line\'s own first vowel, and the line («ha upéi he\'i ko ro\'y», no filler before «rire»); where the first carrier '
       'gives no room it is given the second carrier with the filler too («upéi he\'i chupe he\'i rire»), and the cut is made there', {w: got[w] for w in got if got[w] != want[w]})

    # where the cut falls and how the sound comes in, for every letter the cut is made at
    notes = numbers_in_the_notes()
    words = {'v': 'vosa', 'r': 'roho', 'g': 'guata', 's': "sa'i", 'h': 'heta', 'c': 'che', 'ñ': 'ñu', 'm': 'mante', 'n': 'nahániri'}
    wrong = []
    for letter, word in words.items():
        piece = voice.at_onset(word, 3, 1.0, noise)
        raw, spans = voice.run(voice.texts[-1], 3, 1.0, noise)
        if piece is None or isinstance(notes, str):
            wrong.append(f'{word}: ' + ('no cut' if piece is None else notes))
            continue
        cut, a, b, marks = piece
        n = round(notes['windows'][letter][2] * M.RATE)
        quarter = n // 4
        level = lambda x: float(np.sqrt((x.astype('float64') ** 2).mean()))
        start, end = level(cut[a:a + quarter]) / level(raw[a:a + quarter]), level(cut[a + n - quarter:a + n]) / level(raw[a + n - quarter:a + n])
        facts = {'the cut is at the consonant\'s quietest 10 ms': (a - marks[0][1]) * 1000 // M.RATE == 10,
                 'the sound comes in from nothing': abs(float(cut[a])) < 1e-6 and start < 0.25,
                 'it is nearly at its full level at the end of the fade the notes give': 0.75 < end <= 1.0,
                 'from there on it is the model\'s own sound': bool(np.array_equal(cut[a + n:], raw[a + n:])),
                 'the clip ends where the word ends': a < b <= len(cut) and marks[-1][2] <= b + 0.02 * M.RATE}
        wrong += [f'{word}: not so: {what} (cut {(a - marks[0][1]) * 1000 // M.RATE} ms from the letter\'s place, level in the first quarter of the fade {start:.2f}, in the last {end:.2f})' for what, true in facts.items() if not true]
    ok(not wrong, 'for each of v, r, g, s, h, ch, ñ, m, n: the cut is at the quietest 10 ms of the consonant, the sound fades in from nothing over the length the notes give for the letter, and the rest is the model\'s own', ' | '.join(wrong))

    # the quietest place is not looked for before the middle of the vowel before the line
    voice.gap = {4}
    got = (onset('guata', 4), onset('guata', 4, rate=2.0))          # said twice as fast every sound is half as long, the consonant's quietest 10 ms begin 5 ms in
    voice.gap = set()
    ok(got == (10, 5), 'a moment of silence in the first half of the vowel before the line, quieter than the consonant, is not where the cut goes: the quietest place is looked for from the middle of that vowel on '
       '(a vowel of 80 ms, and one of 40 ms that lies whole inside the 40 ms looked in before a g)', f'the cut, in ms from the place of the g: {got}')

    # which lines are cut at the onset when that is the way asked for
    got = {}
    for line in ('ñu', 'mante', 'nahániri', 'heta', 'che róga', 'oke', 'porã', 'lája'):
        cuts = []
        voice.say([[line]], 3, way=O, cuts=cuts)
        got[line] = cuts[0]
    want = {'ñu': O, 'mante': O, 'nahániri': O, 'heta': O, 'che róga': O, 'oke': P, 'porã': P, 'lája': P}
    ok(got == want, 'asked for at the onset, a line that opens with ñ, m, n, h or ch is cut there, and a line that opens with a vowel, with p or with l is cut after a pause', got)


# lines of the course's list (key, which seed) in which the voice said no tap for the r when this was written: 27 December 2026.
# A line stays in the list only while no row before it says the same text with the same voice: when unit 7 was written,
# a line of its day 4 took the recording of a1u06t.20.l0, and the check goes on to the next of these
NO_TAP = (('a1u06t.20.l0', 1), ('a1u06t.20.l0', 2), ('a1u06d5.p2.x0', 1), ('a1u06d5.p2.x0', 0))


def quietest(M, np, notes, wave, spans, d):
    """The check's own arithmetic on an utterance said for the onset cut (`d`: the place in the text of the space before
    the line), with the numbers of the voice notes → (where the cut must fall, in samples; how far the level falls
    there, in dB): the quietest 10 ms from so far before the place of the first letter, but not before the middle of
    the vowel before it, to so far after it; the fall against the loudest 10 ms on either side of the cut."""
    before, after, fade = notes['windows'][spans[d + 1][0]]
    e = M.level_db(wave)
    place, middle = spans[d + 1][1], (spans[d - 1][1] + spans[d - 1][2]) // 2
    lo, hi = max(middle, place - round(before * M.RATE)) // 80, min(len(e) - 1, (place + round(after * M.RATE)) // 80)
    c = lo + int(np.argmin(e[lo:hi + 1]))
    left, right = (round(x * M.RATE) // 80 for x in notes['within'])
    fall = float(min(e[max(0, c - left):c].max(), e[c + 1:c + 1 + right].max()) - e[c])
    return max(middle, c * 80), fall


def run_tool(tool, args, log):
    with open(log, 'w', encoding='utf-8') as out:          # a run prints progress bars by the thousand
        return subprocess.run([sys.executable, tool] + args, cwd=ROOT, stdout=out, stderr=subprocess.STDOUT).returncode


def same_clip(sf, np, a, b):
    if not (os.path.exists(a) and os.path.exists(b)):
        return False
    x, rx = sf.read(a, dtype='int16')
    y, ry = sf.read(b, dtype='int16')
    return rx == ry and len(x) == len(y) and bool(np.array_equal(x, y))


def part2(M, tool):
    print('== part 2: kept takes said again, and the onset cut (with the models)')
    cache = os.environ.get('HF_HOME', '')
    model = os.path.join(cache, 'hub', 'models--' + M.MODELS['gn'].replace('/', '--')) if cache and hasattr(M, 'MODELS') else ''
    try:
        import numpy as np
        import soundfile as sf
        import torch          # noqa: F401
    except ImportError as err:
        print(f'  skipped: this Python has no {err.name} (the voice\'s environment has it; sound/VOICE.md, «How to make the clips again»)')
        return
    if not cache or (model and not os.path.isdir(model)):
        print('  skipped: HF_HOME is not set, or the Guarani model is not in it (sound/VOICE.md, «How to make the clips again»)')
        return
    notes = numbers_in_the_notes()
    if isinstance(notes, str):
        print(f'  skipped: {notes} (part 1 has said so)')
        return
    voz = os.path.join(ROOT, 'sound', 'A1', 'voz')
    course = ['--manifest', os.path.join(ROOT, 'sound', 'A1', 'manifest.json'), '--respell', os.path.join(ROOT, 'sound', 'respell.json'), '--silent', os.path.join(ROOT, 'sound', 'silent.json')]
    with open(os.path.join(voz, 'takes.json'), encoding='utf-8') as f:
        takes = json.load(f)
    clips = takes['clips']
    words = lambda c: len(c['said'].split())
    kinds = [
        ('a word cut after a pause', lambda c: c['lang'] == 'gn' and not c['slow'] and c.get('cut') == 'pause' and words(c) == 1 and c['voice'] == 'F'),
        ('a word run in', lambda c: c['lang'] == 'gn' and not c['slow'] and c.get('cut') == 'closure' and words(c) == 1),
        ('a line of three words or more', lambda c: c['lang'] == 'gn' and not c['slow'] and words(c) >= 3 and c['voice'] == 'F'),
        ('a slow take', lambda c: c['slow'] and c['lang'] == 'gn' and any(d['key'] == c['key'][:-len('.slow')] for d in clips)),
        ('a man\'s line moved in pitch', lambda c: c['voice'] == 'M' and c['lang'] == 'gn' and not c['slow'] and c.get('semitones')),
        ('a take cut at the onset', lambda c: c.get('cut') == 'onset'),
    ]
    chosen = {}
    for kind, test in kinds:
        found = next((c for c in clips if test(c)), None)
        if found:
            chosen[kind] = found['key']
    keys = list(dict.fromkeys(k for key in chosen.values() for k in ([key[:-len('.slow')], key] if key.endswith('.slow') else [key])))
    voice = M.load_voice('gn')                 # sets the thread count the tool computes with
    here = M.made_with()
    with tempfile.TemporaryDirectory() as tmp:
        code = run_tool(tool, course + ['--takes', os.path.join(voz, 'takes.json'), '--only'] + keys + ['--out', os.path.join(tmp, 'kept')], os.path.join(tmp, 'kept.log'))
        if ok(code == 0, f'{len(keys)} kept takes are said again from their record ({", ".join(k for k in chosen)}' + ('' if 'a take cut at the onset' in chosen else '; the folder has no take cut at the onset yet') + ')', f'the tool ended with {code}'):
            other = [k for k in keys if not same_clip(sf, np, os.path.join(tmp, 'kept', k + '.flac'), os.path.join(voz, k + '.flac'))]
            if here == takes.get('with'):
                ok(not other, 'and each is the kept clip, sample for sample', ', '.join(other))
            else:
                print(f'  ..   this machine computes with {here}, the takes were made with {takes.get("with")}: other samples are expected, and {len(keys) - len(other)} of {len(keys)} are the same')

        # the onset cut itself, on words of the trial's lists: one that opens with each of r, g, s, v
        trial = os.path.join(ROOT, 'sound', 'trials', 'onset')
        respell = M.load_respell(os.path.join(trial, 'respell-try.json'))
        rows = []
        for name in ('manifest-r.json', 'manifest-hard.json'):
            with open(os.path.join(trial, name), encoding='utf-8') as f:
                rows += json.load(f)['clips']
        seen, wrong = [], []
        for letter in 'rgsv':
            row = next((r for r in rows if r['voice'] == 'F' and M.spoken(M.prepare(r['text'], 'gn', respell)[0])[:1] == letter and len(r['text'].split()) == 1), None)
            if row is None:
                wrong.append(f'no word of the trial\'s lists opens with {letter}')
                continue
            line = M.spoken(M.prepare(row['text'], 'gn', respell)[0])
            before, after, fade = M.ONSET[letter]
            carriers = []
            piece = voice.at_onset(line, M.seed_of(row['key']), 1.0, M.NOISE_WORD, carriers=carriers)
            if piece is None:
                wrong.append(f'«{line}»: no cut was made')
                continue
            wave, a, b, spans = piece
            place = spans[0][1]                                    # where the model puts the line's first letter
            carrier = ' '.join(w for w in (M.CARRIER['gn'][0], M.filler_of(line, 0)) if w)
            raw, raw_spans = voice.run(f'{carrier} {line}', M.seed_of(row['key']), 1.0, M.NOISE_WORD)          # the same utterance, uncut
            lowest, fall = quietest(M, np, notes, raw, raw_spans, len(carrier))
            facts = {
                'the cut is at the quietest 10 ms of the stretch the notes say is looked in (the check\'s own arithmetic on the uncut utterance)': a == lowest,
                'the level falls there by what the notes ask before an r': fall >= notes['fall'].get(letter, 0.0),
                'the cut is within the window looked in': place - int(before * M.RATE) - 80 <= a <= place + int(after * M.RATE) + 80,
                'the sound starts from nothing at the cut': abs(float(wave[a])) < 1e-4,
                'and has faded in after the fade\'s length': float(np.abs(wave[a:a + int(fade * M.RATE) + 400]).max()) > 0.01,
                'the clip ends with the word (no later than 0.3 s after its last letter)': a < b <= spans[-1][2] + int(0.3 * M.RATE),
                'the clip holds the whole word from its first letter on': b - a >= (spans[-1][1] - place),
                'the first carrier gave room for it': carriers == [0],
            }
            seen.append(f'{line} {(a - place) * 1000 // M.RATE:+d} ms')
            wrong += [f'«{line}»: not so: {what}' for what, true in facts.items() if not true]
        ok(not wrong, 'a word that opens with each of r, g, s, v, cut at the onset: the cut is at the quietest 10 ms of the stretch looked in, the sound fades in from nothing, the clip holds the word and ends with it (where the cut fell, from the model\'s place for the first letter: ' + ', '.join(seen) + ')', ' | '.join(wrong))

        # --cut onset through the tool, a line and its slow take; then both again from the record that run wrote
        first_letter = lambda r: M.spoken(M.prepare(r['text'], 'gn', respell)[0])[:1]
        row = next(r for r in rows if r['voice'] == 'F' and len(r['text'].split()) == 1 and first_letter(r) == 'r')
        nasal = next(r for r in rows if r['voice'] == 'F' and len(r['text'].split()) == 1 and first_letter(r) == 'ñ')
        listed = os.path.join(tmp, 'list.json')
        with open(listed, 'w', encoding='utf-8') as f:
            json.dump({'level': 'A1', 'made': 'a check', 'voices': {}, 'files': [row['file']], 'count': 3,
                       'clips': [dict(row, key='check.one', order=1), dict(row, key='check.one.slow', order=2, slow=True), dict(nasal, key='check.two', order=3)]}, f, ensure_ascii=False)
        common = ['--manifest', listed, '--respell', os.path.join(trial, 'respell-try.json'), '--silent', 'none']
        first, again = os.path.join(tmp, 'first'), os.path.join(tmp, 'again')
        code = run_tool(tool, common + ['--out', first, '--only', 'check.one', 'check.one.slow', 'check.two', '--cut', 'onset'], os.path.join(tmp, 'first.log'))
        record = {}
        if code == 0:
            with open(os.path.join(first, 'takes.json'), encoding='utf-8') as f:
                record = {c['key']: c for c in json.load(f)['clips']}
        one, slow = record.get('check.one', {}), record.get('check.one.slow', {})
        ok(record.get('check.two', {}).get('cut') == 'onset', f'with --cut onset a word that opens with ñ («{nasal["text"]}») is cut at the onset, and its record says so', record.get('check.two'))
        if ok(code == 0 and one.get('cut') == 'onset' and slow.get('cut') == 'onset' and slow.get('seed') == one.get('seed') and (slow.get('rate') or 1) < 1,
              'with --cut onset a line is cut at the onset, and its slow take is the same take, with the same cut, said more slowly',
              {'exit': code, 'line': {k: one.get(k) for k in ('cut', 'seed', 'rate')}, 'slow': {k: slow.get(k) for k in ('cut', 'seed', 'rate', 'slow_ratio')}}):
            code = run_tool(tool, common + ['--takes', os.path.join(first, 'takes.json'), '--out', again], os.path.join(tmp, 'again.log'))
            other = [k for k in ('check.one', 'check.one.slow', 'check.two') if not same_clip(sf, np, os.path.join(first, k + '.flac'), os.path.join(again, k + '.flac'))]
            ok(code == 0 and not other, 'and the three are said again from that record, sample for sample', f'exit {code}; differ: {other}')

        # (3) the order of a row's takes with the model's own voice: the tool's run in this process, two stand-in recognisers that write every take wrong
        line = M.spoken(M.prepare(row['text'], 'gn', respell)[0])
        with Runs(M, np, tmp, voice, os.path.join(trial, 'respell-try.json')) as runs:
            cut_made = [voice.at_onset(line, seed, 1.0, M.NOISE_WORD) is not None for seed in runs.seeds('check.real')]
            got = runs.run([('check.real', row['text'])], ['--verify', 'both', '--only', 'check.real'])
        want = []
        for n in range(3):                       # onset and pause with each seed until three takes are said; an onset cut that cannot be made is that seed's take after a pause
            for cut in (O if cut_made[n] else P, P):
                if (n + 1, cut) not in want and len(want) < 3:
                    want.append((n + 1, cut))
        want += [(n + 1, P) for n in range(3) if (n + 1, P) not in want]          # then the pause with the seeds it has not had
        heard = got['rows'].get('check.real', {}).get('heard_in_order')
        ok(got['exit'] == 0 and heard == want, f'with the model\'s own voice and two stand-in recognisers that write every take wrong, «{line}» has its takes in the order the notes give: ' + ', '.join(f'{cut} {n}' for n, cut in want),
           (got['exit'], heard))

        # a line of the course in which the voice says no tap: asked for at the onset, it is cut after a pause and recorded so
        with open(course[1], encoding='utf-8') as f:
            listed_rows = {r['key']: r for r in json.load(f)['clips']}
        own = M.load_respell(course[3])
        flat, seen = None, []
        for key, n in NO_TAP:
            row = listed_rows.get(key) or {}
            if not row.get('order') or row.get('same') or row.get('parts'):
                continue          # no row of its own to say any more: a row listed before it says the same line with the same voice and has its take now
            line = M.spoken(M.prepare(row['text'], 'gn', own)[0])
            if line[:1] != 'r' or len(line.split()) > 2:
                continue
            carrier = ' '.join(w for w in (M.CARRIER['gn'][0], M.filler_of(line, 0)) if w)
            wave, spans = voice.run(f'{carrier} {line}', M.seed_of(key, 0, n), 1.0, M.NOISE_WORD)
            fall = quietest(M, np, notes, wave, spans, len(carrier))[1]
            seen.append(f'{key} seed {n + 1}: {fall:.1f} dB')
            if fall < notes['fall']['r'] - 0.5:
                flat = (key, n)
                break
        if flat is None:
            print(f'  ..   on this machine none of the takes this check knows is without a tap ({"; ".join(seen) or "the lines are gone from the list"}): the cut after a pause in its place is shown on the made-up wave only')
        else:
            key, n = flat
            out = os.path.join(tmp, 'no-tap')
            code = run_tool(tool, course + ['--out', out, '--only', key, '--seed', str(7919 * n), '--tries', '1', '--cut', 'onset'], os.path.join(tmp, 'no-tap.log'))
            record = {}
            if code == 0:
                with open(os.path.join(out, 'takes.json'), encoding='utf-8') as f:
                    record = next((c for c in json.load(f)['clips'] if c['key'] == key), {})
            if ok(code == 0 and record.get('cut') == 'pause' and record.get('seed') == M.seed_of(key, 0, n),
                  f'a line of the course in which the voice says no tap ({seen[-1]}: the level hardly falls where the r should be), asked for with --cut onset as hear-sound.py asks for a take again, is cut after a pause with that seed and recorded so',
                  {'exit': code, 'cut': record.get('cut'), 'seed': record.get('seed'), 'the seed asked for': M.seed_of(key, 0, n)}):
                kept = next((c for c in clips if c['key'] == key), {})
                if (kept.get('seed'), kept.get('cut')) == (record['seed'], 'pause') and here == takes.get('with'):
                    ok(same_clip(sf, np, os.path.join(out, key + '.flac'), os.path.join(voz, key + '.flac')), 'and it is the clip the folder has of that line, sample for sample (the folder\'s take is that seed, cut after a pause)')


def main():
    p = argparse.ArgumentParser(description='checks of tools/make-tts.py')
    p.add_argument('--tool', default=os.path.join(ROOT, 'tools', 'make-tts.py'), help='the make-tts.py to check (default: the repository\'s)')
    a = p.parse_args()
    tool = os.path.abspath(a.tool)
    hear = os.path.join(ROOT, 'tools', 'hear-sound.py')
    M, H = load(tool, 'make_tts_checked'), load(hear, 'hear_sound_checked')
    print(f'the voice tool {os.path.relpath(tool, ROOT)}')
    part1(M, H, hear)
    if all(hasattr(M, n) for n in ('ways_to_try', 'ONSET')):
        part1_wave(M)
        part1_takes(M)
        part2(M, tool)
    print(f'\n{counts["ok"]} checks passed, {counts["fail"]} failed')
    print('VOICE TEST ' + ('PASS' if not counts['fail'] else 'FAIL'))
    return 1 if counts['fail'] else 0


if __name__ == '__main__':
    sys.exit(main())
