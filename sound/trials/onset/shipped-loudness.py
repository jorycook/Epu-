# usage: shipped-loudness.py <name>=<tts-report.json>=<what make-sound.mjs printed>[=<the report before>] ...      (no model, no numpy)
# How loud the kept clips of a run would ship, by the cut of each. tools/make-sound.mjs levels a folder of clips and
# prints, for every clip, the loudness it ships at; given a scratch folder to write to it touches nothing of the course:
#   node tools/make-sound.mjs <run> --manifest <run>/manifest.json --out <scratch folder> --kind synthetic > <file>
# This script reads that file beside the run's report: the kept clips by cut, the quietest of each, and those that
# land more than 2 LU from the target of -16 LUFS, which is where the levelling itself names a clip. With the report
# of the same rows before a change, it says of each such clip what its row had then.
import json, re, sys
TARGET, FAR = -16.0, 2.0
total, had = {}, [0, 0]
for arg in sys.argv[1:]:
    name, report, printed, *before = arg.split('=')
    clips = {c['key']: c for c in json.load(open(report, encoding='utf-8'))['clips']}
    old = json.load(open(before[0], encoding='utf-8')) if before else None
    ships = {}
    for line in open(printed, encoding='utf-8'):
        m = re.match(r'\s*\d+\s+(\S+)\s+\d+ ms\s+take -?[\d.]+ LUFS.*\sclip (-?[\d.]+) LUFS', line)
        if m and m.group(1) in clips:
            ships[m.group(1)] = float(m.group(2))
    print(f'{name}: {len(ships)} clips with a loudness as they ship')
    for cut in ('onset', 'closure', 'pause'):
        group = sorted((lufs, key) for key, lufs in ships.items() if clips[key].get('cut', 'pause') == cut)
        if not group:
            continue
        far = [(lufs, key) for lufs, key in group if abs(lufs - TARGET) > FAR]
        count = total.setdefault(cut, [0, 0])
        count[0] += len(group)
        count[1] += len(far)
        print(f'   cut {cut:7s} {len(group):3d} clips, the quietest at {group[0][0]:.1f} LUFS; more than {FAR:g} LU from {TARGET:g}: {len(far)}')
        for lufs, key in far:
            line = f"      {lufs:.1f}  {key} «{clips[key]['said']}»"
            if old:
                row = next((c for c in old['clips'] if c['key'] == key), None)
                kept = row is not None and key not in (old.get('left_out') or {})
                had[0] += 1
                had[1] += kept
                if row is not None:
                    line += f"; before: {'kept' if kept else 'left out'}, cut {row.get('cut', 'pause')}, written «{row.get('heard_ivan')}» / «{row.get('heard_mms')}»"
            print(line)
print('all: ' + '; '.join(f'cut {cut}: {far} of {n} clips more than {FAR:g} LU from the target' for cut, (n, far) in total.items())
      + (f'; of the {had[0]} such clips with a report before, {had[1]} are of rows that were kept then' if had[0] else ''))
