# the table «The files, as they are now» of sound/VOICE.md, and the keys with and without a clip
# usage: python3 -I files.py <project dir> <sound/A1/manifest.json> [<silent rows of the folder's manifest>]
import re, io, os, sys, gzip, json
proj, man = sys.argv[1], sys.argv[2]
order = ['gn-sound-a1-u01.js', 'gn-sound-a1-u02.js', 'gn-sound-a1-u03.js', 'gn-sound-a1-u04.js', 'gn-sound-a1-u05.js', 'gn-sound-a1-u06.js', 'gn-sound-a1-u07.js', 'gn-sound-a1-x.js', 'gn-sound-pl.js', 'gn-sound-sp.js']
tot = [0, 0, 0, 0, 0.0]
have = set()
for f in order:
    b = open(os.path.join(proj, f), 'rb').read()
    s = b.decode('utf-8')
    clips = re.findall(r"^c\['([^']+)'\] = \{ ms: (\d+)", s, re.M)
    shared = re.findall(r"^c\['([^']+)'\] = c\['([^']+)'\];", s, re.M)
    gz = len(gzip.compress(b, 9))
    secs = sum(int(ms) for _, ms in clips) / 1000
    have.update(k for k, _ in clips); have.update(k for k, _ in shared)
    print('| `%s` | %s bytes (%s gzipped) | %d | %d | %.1f s |' % (f, format(len(b), ','), format(gz, ','), len(clips), len(shared), secs))
    for i, v in enumerate((len(b), gz, len(clips), len(shared), secs)): tot[i] += v
print('| all ten | %s bytes (%s) | %d | %d | %.1f s, %.1f minutes |' % (format(tot[0], ','), format(tot[1], ','), tot[2], tot[3], tot[4], tot[4] / 60))
print('MB as they are %.2f, gzipped %.2f' % (tot[0] / 1e6, tot[1] / 1e6))
m = json.load(open(man, encoding='utf-8'))
rows = m['clips']
print('rows', len(rows), '| keys with a clip or a shared key in the files', len(have))
unused = [r for r in rows if r.get('unused')]
lines = [r for r in rows if re.search(r'\.l\d+(\.slow)?$', r['key'])]
print('unused', len(unused), '| line rows', len(lines))
