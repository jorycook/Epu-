# usage: s-start.py <name>=<tts-report.json> [<name>=<tts-report.json> ...]      (numpy and soundfile; no model)
# The start of the clips of short Guarani lines that open with s, read from the clips beside each report (the kept ones and
# those in left-out/), by the cut of the take that was kept. Reports given under one name are counted together. In frames
# of 5 ms, with every level in dB under the clip's loudest frame:
#   the s          the stretch from the clip's start (the first frame within 45 dB) to the word's first vowel in full voice
#                  (the first frame within 10 dB that crosses zero in under 12 % of its samples): how long it lasts and its
#                  level, the median of the clips;
#   a voiced piece clips in which a frame of the first 30 ms is voiced (under 12 %) and within 20 dB: the end of the vowel
#                  before the word, kept by the cut. They are listed with what the two recognisers wrote.
# A measure on the sound alone, made on 27 December 2026 for the independent tester's remark that the s is whole at the onset
# but weaker and shorter. It says nothing of how the s is heard.
import json, os, sys
import numpy as np, soundfile as sf
FRAME = 80          # 5 ms at 16 kHz
def start_of(path):
    """(ms from the clip's start to its first vowel in full voice, the level of that stretch, the loudest voiced frame of the first 30 ms or None)"""
    x, rate = sf.read(path, dtype='float64')
    assert rate == 16000, (path, rate)
    frames = x[:len(x) // FRAME * FRAME].reshape(-1, FRAME)
    power = (frames ** 2).mean(axis=1) + 1e-12
    level = 10 * np.log10(power / power.max())
    crossing = (np.diff(np.sign(frames), axis=1) != 0).mean(axis=1)
    first = int(np.argmax(level > -45))
    vowel = next((i for i in range(first, len(level)) if level[i] > -10 and crossing[i] < 0.12), None)
    if vowel is None or vowel == first:
        return None
    voiced = [level[i] for i in range(first, min(first + 6, vowel)) if crossing[i] < 0.12 and level[i] > -20]
    return (vowel - first) * 5, float(10 * np.log10(power[first:vowel].mean() / power.max())), (round(float(max(voiced)), 1) if voiced else None)
groups = {}
for arg in sys.argv[1:]:
    name, path = arg.split('=', 1)
    folder = os.path.dirname(path)
    for c in json.load(open(path, encoding='utf-8'))['clips']:
        if c.get('lang') != 'gn' or not c['said'].startswith('s') or len(c['said'].split()) > 2:
            continue
        clip = next((p for p in (os.path.join(folder, sub, c['key'] + ext) for sub in ('', 'left-out') for ext in ('.flac', '.wav')) if os.path.exists(p)), None)
        got = start_of(clip) if clip else None
        g = groups.setdefault((name, c.get('cut') or 'pause'), {'clips': [], 'none': 0})
        if got is None:
            g['none'] += 1
        else:
            g['clips'].append((c['said'], got, f"«{c.get('heard_ivan')}» / «{c.get('heard_mms')}»"))
for (name, cut), g in sorted(groups.items()):
    ms = sorted(got[0] for _, got, _ in g['clips'])
    db = sorted(got[1] for _, got, _ in g['clips'])
    piece = [(said, got[2], heard) for said, got, heard in g['clips'] if got[2] is not None]
    print(f"  {name:8s} {cut:6s} {len(g['clips']):3d} clips ({g['none']} not measured): the s lasts {ms[len(ms) // 2]:3d} ms at the median ({ms[0]} to {ms[-1]}), "
          f"{db[len(db) // 2]:.1f} dB at the median; 25 dB or more under the loudest frame in {sum(d <= -25 for d in db)}; a voiced piece at the start in {len(piece)}"
          + (': ' + '; '.join(f'{said} ({level} dB) {heard}' for said, level, heard in piece) if piece else ''))
