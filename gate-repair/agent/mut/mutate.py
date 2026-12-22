#!/usr/bin/env python3
"""Make a broken copy of the built app of the worktree under mut/<name> (nothing in the repository is touched).
   usage: python3 -I mutate.py <name>"""
import shutil, sys, os
SRC = '/home/user/epu-gG/epua-app/dist-g'
HERE = os.path.dirname(os.path.abspath(__file__))
M = {
  # the callout's reckoned height forgets the mission's row
  'mission-no-height': [('assets/screens.js', 'card.h += missionH;', 'card.h += 0;')],
  # the mission's row stays on the path on later days
  'mission-row-stays': [('assets/screens.js', 'const sealedId = app.sealed && app.sealed.on === today && C.levelOf(app.sealed.id) === lv ? app.sealed.id : null;', 'const sealedId = app.sealed && C.levelOf(app.sealed.id) === lv ? app.sealed.id : null;')],
  # a lesson of a sealed day done again seals the day again, with today's date
  'reseal-on-look': [('assets/gn-course.js', "if (sealing && sealing.kind !== 'test' && !C.complete(st, sealing) && C.complete({ done: done, tests: st.tests }, sealing)) out.sealed", "if (sealing && sealing.kind !== 'test' && C.complete({ done: done, tests: st.tests }, sealing)) out.sealed")],
  # the round «Decir» ends without saving that it was said
  'say-not-saved': [('assets/screens-more.js', "this.props.save({ prog: { g: 2, say: 1 } })", "this.props.save({ prog: { g: 2 } })")],
  # the words lesson writes its words without counting them
  'kn-forgotten': [('assets/screens-more.js', "save({ typed: [item.w.gn], prog: { kn: Math.min(L.spell.length, this.knBase + qi + 1) } });", "save({ typed: [item.w.gn] });")],
  # a review day gives no mission
  'mission-lost-review': [('assets/gn-course.js', "var list = C.sayings(sid);\n    if (!list.length) return null;", "var list = C.sayings(sid);\n    if (!list.length || /d6$/.test(sid)) return null;")],
  # the progress code leaves out the day sealed and the round said
  'code-drops-later': [('assets/gn-app.js', "FIELDS.forEach(function (k) { if (parts[k] !== undefined && parts[k] !== empty[k]) out[k] = parts[k]; });", "FIELDS.forEach(function (k) { if (k !== 'sealed' && parts[k] !== undefined && parts[k] !== empty[k]) out[k] = parts[k]; }); if (typeof out.done === 'string') out.done = out.done.replace(/\"say\":1,/g, '').replace(/,\"say\":1/g, '');")],
  # the row of another week does not name its week
  'mission-no-week': [('assets/screens.js', "const otherWeek = !!sealedAt && sealedAt.unit !== unit.n;", "const otherWeek = false;")],
}
# three breaks that part Y must notice in three different checks
M['combo-Y'] = M['mission-row-stays'] + M['code-drops-later'] + M['say-not-saved']
if len(sys.argv) > 2 and sys.argv[2] == '--list':
    print('\n'.join(M)); sys.exit(0)
name = sys.argv[1]
dst = os.path.join(HERE, name)
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(SRC, dst)
for f, old, new in M[name]:
    p = os.path.join(dst, f)
    s = open(p, encoding='utf-8').read()
    n = s.count(old)
    if n != 1: sys.exit('the text to break occurs %d times in %s' % (n, f))
    open(p, 'w', encoding='utf-8').write(s.replace(old, new))
print('made', dst)
