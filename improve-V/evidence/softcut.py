# Trial only. Runs the course's voice tool with one more way to cut a short line out of its carrier:
# for a line that opens with a consonant other than p, t, k, j the line is said right after the carrier (no dash,
# no pause) and cut where the model's own alignment puts its first letter, at the quietest 5 ms near that place,
# with a short fade-in. The tool's own judging and report are used as they are.
import importlib.util, os, sys
TOOL = sys.argv[1]
spec = importlib.util.spec_from_file_location('make_tts', TOOL)
M = importlib.util.module_from_spec(spec)
sys.modules['make_tts'] = M
spec.loader.exec_module(M)
np = M.np_()
HARD = dict(M.RUN_IN)
ORIG = M.Voice.after_vowel
# first letter → (seconds searched before the model's place, after it, fade-in)
SOFT = {'v': (0.030, 0.020, 0.015), 'r': (0.030, 0.030, 0.005), 'g': (0.040, 0.040, 0.005),
        'ñ': (0.020, 0.015, 0.015), 'm': (0.020, 0.015, 0.015), 'n': (0.020, 0.015, 0.015),
        'h': (0.020, 0.015, 0.010), 's': (0.020, 0.015, 0.010), 'c': (0.020, 0.015, 0.010)}
ONLY = set(os.environ.get('SOFT_LETTERS', ''.join(SOFT)))
LOG = []
AT = os.environ.get('SOFT_AT', 'min')                     # 'min': the quietest 5 ms near the model's place; 'align': the model's place itself (for the letters of CONT)
SHIFT = float(os.environ.get('SOFT_SHIFT', '0')) / 1000.0     # with 'align': seconds before the model's place
CONT = set(os.environ.get('SOFT_CONT', 'vsñmnhc'))
KEEP_R = float(os.environ.get('SOFT_KEEP_R', '0')) / 1000.0        # seconds of the vowel before the tap that stay, faded in
FADE_R = float(os.environ.get('SOFT_FADE_R', '5')) / 1000.0
FILLER = os.environ.get('SOFT_FILLER', '') in ('1', 'all')
FILLER_ALL = os.environ.get('SOFT_FILLER', '') == 'all'
FILL = {'a': 'upéva', 'e': 'pe', 'o': 'ko', 'u': 'aju', 'y': 'oguapy'}
BASE = {'á': 'a', 'ã': 'a', 'é': 'e', 'ẽ': 'e', 'í': 'i', 'ĩ': 'i', 'ó': 'o', 'õ': 'o', 'ú': 'u', 'ũ': 'u', 'ý': 'y', 'ỹ': 'y'}

def filler_for(words):
    for ch in words:
        ch = BASE.get(ch, ch)
        if ch in 'aeiouy':
            return FILL.get(ch, '')
    return ''

def soft(self, words, seed, rate, noise):
    c = words[0]
    if c in HARD:
        return ORIG(self, words, seed, rate, noise)
    before, after, fade = SOFT[c]
    keep = 0.0
    if c == 'r':
        keep, fade = KEEP_R, (FADE_R if KEEP_R == 0 else max(FADE_R, KEEP_R * 0.8))
    for carrier in M.CARRIER[self.lang][:2]:
        if (c == 'r' or FILLER_ALL) and FILLER and filler_for(words):
            carrier = carrier + ' ' + filler_for(words)
        wave, spans = self.run(f'{carrier} {words}', seed, rate, noise)
        d = len(carrier)
        s0 = spans[d + 1][1]
        va, vb = spans[d - 1][1], spans[d - 1][2]
        e = M.level_db(wave)
        lo = max((va + vb) // 2, s0 - int(before * M.RATE)) // 80
        hi = min(len(e) - 1, (s0 + int(after * M.RATE)) // 80)
        if hi - lo < 2:
            continue
        low = lo + int(np.argmin(e[lo:hi + 1]))
        a = max((va + vb) // 2 if not keep else va, low * 80 - int(keep * M.RATE))
        if AT == 'align' and c in CONT:
            a = max((va + vb) // 2, s0 - int(SHIFT * M.RATE))
        wave = wave.copy()
        n = min(int(fade * M.RATE), len(wave) - a)
        wave[a:a + n] *= (np.sin(np.linspace(0, np.pi / 2, n)) ** 2).astype('float32')
        b = a + M.trim_ends(wave[a:])[1]
        LOG.append((words, seed, round(float(e[low] - e[va // 80:max(va // 80 + 1, vb // 80)].max()), 1), round((a - s0) / M.RATE * 1000)))
        return wave, a, b, spans[d + 1:]
    return None

M.Voice.after_vowel = soft
for ch in SOFT:
    if ch in ONLY:
        M.RUN_IN[ch] = 0.0
code = M.main(sys.argv[2:])
print('soft cuts made:', len(LOG))
sys.exit(code)
