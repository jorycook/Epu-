# usage: python3 heard.py <repo root> [unit prefix, e.g. a1u07]
# «The whole set, heard»: the clips that stay, by the take that was kept, from the folder's tts-report.json.
# CER as the tool's own totals count it; "right letters" by the tool's own right_letters(). Reads only.
import importlib.util, json, os, sys
root = sys.argv[1]; pre = sys.argv[2] if len(sys.argv) > 2 else None
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('make_tts', os.path.join(root, 'tools', 'make-tts.py')); M = importlib.util.module_from_spec(spec); sys.modules['make_tts'] = M; spec.loader.exec_module(M)
r = json.load(open(sys.argv[3] if len(sys.argv) > 3 else os.path.join(root, 'sound/A1/voz/tts-report.json'), encoding='utf-8'))
lo = r.get('left_out') or {}
kept = [c for c in r['clips'] if c['key'] not in lo and os.path.exists(os.path.join(root, 'sound/A1/voz', c['key'] + '.flac'))]
print('report clips', len(r['clips']), '| left out', len(lo), '| kept and in the folder', len(kept))
def right(c, n): return M.right_letters(c.get('heard_' + n) or '', c['said'], c.get('text', ''))
def agg(cs, n):
    cs = [c for c in cs if c.get('cer_' + n) is not None]
    if not cs: return 'not judged'
    mean = sum(c['cer_' + n] for c in cs) / len(cs)
    return f"{100 * mean:.1f} %, {sum(right(c, n) for c in cs)} right letters, {sum(c['cer_' + n] == 0 for c in cs)} exact (of {len(cs)})"
def table(cs, title):
    gn = [c for c in cs if c['lang'] == 'gn']; es = [c for c in cs if c['lang'] != 'gn']
    norm = [c for c in gn if not c.get('slow')]; slow = [c for c in gn if c.get('slow')]
    words = [c for c in norm if len(c['said'].split()) == 1]; lines = [c for c in norm if len(c['said'].split()) > 1]
    print(f'== {title}: {len(cs)} clips')
    for name, g in ((f'{len(words)} single words', words), (f'{len(lines)} lines of two words or more', lines),
                    (f"  of them the woman's, {sum(c['voice'] == 'F' for c in lines)}", [c for c in lines if c['voice'] == 'F']),
                    (f"  of them the man's, {sum(c['voice'] == 'M' for c in lines)}", [c for c in lines if c['voice'] == 'M']),
                    (f'{len(slow)} Guarani slow takes', slow),
                    (f"{len(es)} Spanish lines ({sum(c['voice'] == 'N' for c in es)} the narrator's)", es)):
        print(f'   {name:45s} | independent: {agg(g, "ivan")} | large: {agg(g, "mms")}')
    t = {}
    for c in norm + es:
        if c.get('slow'): continue
        t[c.get('take') or 1] = t.get(c.get('take') or 1, 0) + 1
    print('   takes kept at the normal rate:', dict(sorted(t.items())), '| clips at the normal rate', len(norm) + len([c for c in es if not c.get('slow')]))
    cuts = {}
    for c in gn: cuts[c.get('cut') or '?'] = cuts.get(c.get('cut') or '?', 0) + 1
    print('   cuts of the Guarani clips:', cuts, '| by voice:', {v: sum(c['voice'] == v for c in cs) for v in 'FMN'})
table(kept, 'the whole set')
if pre: table([c for c in kept if c['key'].startswith(pre)], 'rows of ' + pre)
print('tool totals:', json.dumps(r['totals'], ensure_ascii=False))
ons = [c for c in kept if c.get('cut') == 'onset']
print('kept clips cut at the onset:', len(ons))
for c in ons: print(f"   {c['key']:24s} «{c.get('text')}» take {c.get('take')} | «{c.get('heard_ivan')}» {'ok' if right(c,'ivan') else 'WRONG'} | «{c.get('heard_mms')}» {'ok' if right(c,'mms') else 'WRONG'}")
