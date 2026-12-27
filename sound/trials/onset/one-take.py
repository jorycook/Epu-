# usage: one-take.py <tool> <name>=<tts-report.json> [<name>=<tts-report.json> ...]
# Reports that hold ONE take a row (--tries 1): per first letter of the line, and for each report, the takes in which no
# recogniser writes the line's letters and the takes in which both do (the tool's own right_letters). Rows said by another
# voice than the Guarani one, and rows a report does not hold with both recognisers' hearings, are left out and counted in
# the first line. This is the count behind «it is no default for the other consonants» in sound/VOICE.md: the cut after a
# pause and the onset cut, each with two seeds, on the broad list.
import importlib.util, json, sys
spec = importlib.util.spec_from_file_location('make_tts', sys.argv[1]); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
EARS = ('ivan', 'mms')
runs = {}
for arg in sys.argv[2:]:
    name, path = arg.split('=', 1)
    runs[name] = {c['key']: c for c in json.load(open(path, encoding='utf-8'))['clips']}
def right(c):
    """how many recognisers write the letters of the row's one take; None when the row is not counted"""
    take = (c.get('tried') or [None])[0] if c else None
    if take is None or c.get('lang') != 'gn' or any(f'heard_{e}' not in take for e in EARS):
        return None
    return sum(M.right_letters(take[f'heard_{e}'], c['said'], c.get('text', '')) for e in EARS)
first = next(iter(runs.values()))
rows = []
for key, c in first.items():
    heard = {name: right(run.get(key)) for name, run in runs.items()}
    if None not in heard.values():
        said = c['said']
        rows.append((said[:2] if said.startswith(('mb', 'nd', 'ng', 'nt', 'ch')) else said[0], heard))
print(f'  {len(rows)} rows counted of {len(first)}; for each report: takes no recogniser writes right / takes both write right')
letters = sorted({r[0] for r in rows}, key=lambda k: (-sum(r[0] == k for r in rows), k))
for title, chosen in [(k, [r for r in rows if r[0] == k]) for k in letters] + [('all', rows)]:
    print(f'  {title:4s} {len(chosen):3d} rows | ' + ' | '.join(f'{name} {sum(r[1][name] == 0 for r in chosen):3d} / {sum(r[1][name] == 2 for r in chosen):3d}' for name in runs))
