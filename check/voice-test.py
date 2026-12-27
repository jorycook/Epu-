#!/usr/bin/env python3
"""Checks of the voice tool, tools/make-tts.py.

usage: python3 check/voice-test.py [--tool <a make-tts.py>]      (from the repository's root or anywhere)

Part 1 needs no model and no torch and takes a second: which cuts a row's seeds are tried with and in which order,
with and without each --cut; the filler word of the onset cut; a take's record written to takes.json and read back
with its cut; the cut that tools/hear-sound.py passes when it has a take said again; what --cut accepts.

Part 2 runs where the voice's cache is (HF_HOME set with the Guarani model in it, torch, numpy and soundfile at
hand); otherwise it says so in one line and the check stands on part 1. About two minutes. It says again a handful
of the kept takes of sound/A1/voz, one of each kind (a word cut after a pause, a word run in, a line, a slow take
with its line, a man's line, a take cut at the onset once the folder has one), and they must be the kept clips sample
for sample when this machine computes as the takes were made (takes.json, «with»); it says four words of the trial's
lists with the onset cut and looks at where each cut falls; and it says one line and its slow take with --cut onset
and then again from the record that run wrote: both must be cut at the onset and come out the same sample for sample.

Rows are kinds, not people: plain words written here, and lines read from the course's own lists.
Exit 0 when every check passed, 1 otherwise.
"""
import argparse
import importlib.util
import json
import os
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
        with open(hear_path, encoding='utf-8') as f:
            ok("(['--cut', cut] if cut else [])" in f.read(), 'and it gives that cut to the voice tool as --cut')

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
    voz = os.path.join(ROOT, 'sound', 'A1', 'voz')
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
        code = run_tool(tool, ['--takes', os.path.join(voz, 'takes.json'), '--only'] + keys + ['--out', os.path.join(tmp, 'kept')], os.path.join(tmp, 'kept.log'))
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
            made = len(M.ONSET_MADE)
            piece = voice.at_onset(line, M.seed_of(row['key']), 1.0, M.NOISE_WORD)
            if piece is None:
                wrong.append(f'«{line}»: no cut was made')
                continue
            wave, a, b, spans = piece
            place = spans[0][1]                                    # where the model puts the line's first letter
            facts = {
                'the cut is within the window looked in': place - int(before * M.RATE) - 80 <= a <= place + int(after * M.RATE) + 80,
                'the sound starts from nothing at the cut': abs(float(wave[a])) < 1e-4,
                'and has faded in after the fade\'s length': float(np.abs(wave[a:a + int(fade * M.RATE) + 400]).max()) > 0.01,
                'the clip ends with the word (no later than 0.3 s after its last letter)': a < b <= spans[-1][2] + int(0.3 * M.RATE),
                'the clip holds the whole word from its first letter on': b - a >= (spans[-1][1] - place),
                'the first carrier gave room for it': M.ONSET_MADE[made:] == [0],
            }
            seen.append(f'{line} {(a - place) * 1000 // M.RATE:+d} ms')
            wrong += [f'«{line}»: not so: {what}' for what, true in facts.items() if not true]
        ok(not wrong, 'a word that opens with each of r, g, s, v, cut at the onset: the cut is in the window looked in, the sound fades in from nothing, the clip holds the word and ends with it (where the cut fell, from the model\'s place for the first letter: ' + ', '.join(seen) + ')', ' | '.join(wrong))

        # --cut onset through the tool, a line and its slow take; then both again from the record that run wrote
        row = next(r for r in rows if r['voice'] == 'F' and len(r['text'].split()) == 1 and M.spoken(M.prepare(r['text'], 'gn', respell)[0])[:1] == 'r')
        listed = os.path.join(tmp, 'list.json')
        with open(listed, 'w', encoding='utf-8') as f:
            json.dump({'level': 'A1', 'made': 'a check', 'voices': {}, 'files': [row['file']], 'count': 2,
                       'clips': [dict(row, key='check.one', order=1), dict(row, key='check.one.slow', order=2, slow=True)]}, f, ensure_ascii=False)
        common = ['--manifest', listed, '--respell', os.path.join(trial, 'respell-try.json'), '--silent', 'none']
        first, again = os.path.join(tmp, 'first'), os.path.join(tmp, 'again')
        code = run_tool(tool, common + ['--out', first, '--only', 'check.one', 'check.one.slow', '--cut', 'onset'], os.path.join(tmp, 'first.log'))
        record = {}
        if code == 0:
            with open(os.path.join(first, 'takes.json'), encoding='utf-8') as f:
                record = {c['key']: c for c in json.load(f)['clips']}
        one, slow = record.get('check.one', {}), record.get('check.one.slow', {})
        if ok(code == 0 and one.get('cut') == 'onset' and slow.get('cut') == 'onset' and slow.get('seed') == one.get('seed') and (slow.get('rate') or 1) < 1,
              'with --cut onset a line is cut at the onset, and its slow take is the same take, with the same cut, said more slowly',
              {'exit': code, 'line': {k: one.get(k) for k in ('cut', 'seed', 'rate')}, 'slow': {k: slow.get(k) for k in ('cut', 'seed', 'rate', 'slow_ratio')}}):
            code = run_tool(tool, common + ['--takes', os.path.join(first, 'takes.json'), '--out', again], os.path.join(tmp, 'again.log'))
            other = [k for k in ('check.one', 'check.one.slow') if not same_clip(sf, np, os.path.join(first, k + '.flac'), os.path.join(again, k + '.flac'))]
            ok(code == 0 and not other, 'and both are said again from that record, sample for sample', f'exit {code}; differ: {other}')


def main():
    p = argparse.ArgumentParser(description='checks of tools/make-tts.py')
    p.add_argument('--tool', default=os.path.join(ROOT, 'tools', 'make-tts.py'), help='the make-tts.py to check (default: the repository\'s)')
    a = p.parse_args()
    tool = os.path.abspath(a.tool)
    hear = os.path.join(ROOT, 'tools', 'hear-sound.py')
    M, H = load(tool, 'make_tts_checked'), load(hear, 'hear_sound_checked')
    print(f'the voice tool {os.path.relpath(tool, ROOT)}')
    part1(M, H, hear)
    if all(hasattr(M, n) for n in ('ways_to_try', 'ONSET', 'ONSET_MADE')):
        part2(M, tool)
    print(f'\n{counts["ok"]} checks passed, {counts["fail"]} failed')
    print('VOICE TEST ' + ('PASS' if not counts['fail'] else 'FAIL'))
    return 1 if counts['fail'] else 0


if __name__ == '__main__':
    sys.exit(main())
