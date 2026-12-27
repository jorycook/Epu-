# the table «The whole set, heard» of sound/VOICE.md, from a tts-report.json
# usage: python3 -I figs.py <make-tts.py> <tts-report.json> [key prefix]
# CER: the edits of a group over the characters of what was said (pooled); right letters: the tool's right_letters(heard, said, text)
import json, sys, importlib.util
spec = importlib.util.spec_from_file_location('tts', sys.argv[1]); tts = importlib.util.module_from_spec(spec); spec.loader.exec_module(tts)
r = json.load(open(sys.argv[2], encoding='utf-8'))
PRE = sys.argv[3] if len(sys.argv) > 3 else ''
stay = [c for c in r['clips'] if 'left_out' not in c and c['key'].startswith(PRE)]
out = [c for c in r['clips'] if 'left_out' in c]
print('clips in the report', len(r['clips']), '| stay', len(stay), '| left out', len(out))
def right(c, who):
    # the tool's own rule: the letters of the line as the voice is given it, or as the course writes it (a name
    # written the Spanish way is right). The table of 22 November held the large recogniser against the respelling
    # alone on seven lines with a name: set RESPELL_ONLY=1 to count that way.
    import os
    h = c.get('heard_' + who)
    if h is None: return None
    if os.environ.get('RESPELL_ONLY'): return bool(tts.right_letters(h, c['said']))
    return bool(tts.right_letters(h, c['said'], c['text']))
def row(name, cs, judge_ivan=True):
    def side(who):
        xs = [c for c in cs if c.get('cer_' + who) is not None]
        if not xs: return 'not judged'
        return '%.1f %%, %d' % (100 * sum(c['cer_' + who] * len(c['said']) for c in xs) / sum(len(c['said']) for c in xs), sum(1 for c in xs if right(c, who)))
    print('| %d %s | %s | %s |' % (len(cs), name, side('ivan') if judge_ivan else 'not judged', side('mms')))
gn = [c for c in stay if c['lang'] == 'gn']
es = [c for c in stay if c['lang'] != 'gn']
slow = [c for c in gn if c.get('slow')]
norm = [c for c in gn if not c.get('slow')]
one = [c for c in norm if len(c['said'].split()) == 1]
more = [c for c in norm if len(c['said'].split()) > 1]
row('single words', one)
row('lines of two words or more', more)
row("of them the woman's", [c for c in more if c['voice'] == 'F'])
row("of them the man's", [c for c in more if c['voice'] == 'M'])
row('Guarani slow takes', slow)
row('Spanish lines (%d the narrator\'s)' % sum(1 for c in es if c['voice'] == 'N'), es, judge_ivan=False)
import collections
nr = [c for c in stay if not c.get('slow')]
t = collections.Counter(min(c.get('take') or 1, 4) for c in nr)
print('at the normal rate', len(nr), '| first take', t[1], '| second', t[2], '| third', t[3], '| later', t[4])
print('voices', collections.Counter(c['voice'] for c in stay))
