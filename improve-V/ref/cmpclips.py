# usage: python cmpclips.py <folder A> <folder B> [out.txt]   → for every clip (*.flac, *.wav) of A: the same samples in B, or how far apart
import sys, os, numpy as np, soundfile as sf
a, b = sys.argv[1:3]
out = open(sys.argv[3], 'w', encoding='utf-8') if len(sys.argv) > 3 else sys.stdout
same = other = missing = 0
worst = []
for f in sorted(os.listdir(a)):
    if not f.endswith(('.flac', '.wav')): continue
    g = os.path.join(b, f)
    if not os.path.exists(g):
        alt = os.path.join(b, os.path.splitext(f)[0] + ('.wav' if f.endswith('.flac') else '.flac'))
        if os.path.exists(alt): g = alt
        else: missing += 1; print('missing in B', f, file=out); continue
    x, rx = sf.read(os.path.join(a, f), dtype='int16'); y, ry = sf.read(g, dtype='int16')
    if rx == ry and len(x) == len(y) and np.array_equal(x, y): same += 1
    else:
        other += 1
        d = int(np.max(np.abs(x[:min(len(x), len(y))].astype(int) - y[:min(len(x), len(y))].astype(int)))) if len(x) and len(y) else -1
        worst.append((f, len(x), len(y), d))
for w in worst[:40]: print('differs: %s  samples %d / %d  largest difference %d' % w, file=out)
print('clips of A: %d the same sample for sample in B, %d different, %d missing in B' % (same, other, missing), file=out)
