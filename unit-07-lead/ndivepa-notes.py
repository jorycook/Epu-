# The plan and the teacher's list after the correction of «ndivépa» (27 December 2026).
# Run from the unit worktree's root:  python3 -I ndivepa-notes.py [--check]
import io, sys
CHECK = '--check' in sys.argv
# ---------------- the plan: the ruling, and the lines that write the phrase for a unit
p = 'notes/PLAN-a1-u06-u08.md'
L = io.open(p, encoding='utf-8').read().split('\n')
def line(n): return L[n - 1]
assert line(114).startswith('- **Asking.** «Máva ndivepa…?» (3 lines)'), line(114)[:60]
L[113] = line(114) + (" **Ruling of 27 December 2026, made after the unit was written:** the unit writes «ndivépa». The texts' lines have no"
  " accent, but the course teaches in units 1 and 3 that -pa leaves the stress on the root and that the tilde is then written"
  " (Ikatúpa; «Ikatupa aike?» is the mistake of a1u01d5.p2), and a learner who follows that rule writes «ndivépa». Every line"
  " below that writes the phrase for a unit has the accent now; what this paragraph quotes from the texts keeps their spelling."
  " A native teacher settles it (`notes/REVIEW-NEEDED.md`, unit 7, «Settle first», 10).")
for n in (115, 679, 685, 686, 699, 709, 797, 1191):
    assert 'ndivepa' in line(n), (n, line(n)[:80])
    L[n - 1] = line(n).replace('ndivepa', 'ndivépa')
assert 'It is a line of cv as it stands.' in line(685), line(685)
L[684] = line(685).replace('It is a line of cv as it stands.', 'It is a line of cv but for the accent of ndivépa (1.8).')
assert line(1289).count('«Máva ndivepa reiko?»') == 1 and line(1289).count('ndivepa') == 2, line(1289)[:120]
L[1288] = line(1289).replace('«Máva ndivepa reiko?»', '«Máva ndivépa reiko?»')          # the column of what the plan builds
assert '«Máva ndivepa reiko?» and «Máva ndivepa oiko Tania?» (the texts have «Máva ndivepa ha\'e oiko.»)' in line(1348), line(1348)[:200]
L[1347] = line(1348).replace('«Máva ndivepa reiko?» and «Máva ndivepa oiko Tania?»', '«Máva ndivépa reiko?» and «Máva ndivépa oiko Tania?», with the accent that the course\'s rule for -pa gives')
assert line(1394).count('ndivepa') == 1, line(1394)[:120]
L[1393] = line(1394).replace('ndivepa', 'ndivépa')
left = [i + 1 for i, x in enumerate(L) if 'ndivepa' in x]
assert left == [114, 680, 1289, 1348], left          # the lines that quote the texts
if not CHECK: io.open(p, 'w', encoding='utf-8', newline='').write('\n'.join(L))
print(p, 'ok; ndivepa is left in lines', left, '(quotations of the texts)')

# ---------------- the teacher's list
p = 'notes/REVIEW-NEEDED.md'
s = io.open(p, encoding='utf-8').read()
E = []
E.append(("""10. **«Máva ndivepa?»** (day 4). The texts write ndivepa without an accent (6 lines; ndivépa none), and so does the
    unit: a row and two examples of a1u07d4.p2, the card, the build a1u07d4.d6, the listening of day 4 and the heard
    line of a1u07t.19. The course's own rule would give «ndivépa»: a row of a1u03d5.p2 says that -pa does not take the
    stress, which stays in the root, «y como esa vocal ya no es la última de la palabra, se escribe la tilde»
    (ikatúpa); the texts have pevépa with it (7 lines) and rehepa without (12). No note of the day speaks of it, and
    the solver expects a learner fresh from re'usépa and Itauguápe to ask. Which is right, and why? «Máva ndivepa ha'e
    oiko?» is a line of cv as it stands (a1u07d4.p2.x3 and the build a1u07d4.d6). «Máva ndivepa reiko?»
    (a1u07d4.p2.x4) and «Máva ndivepa oiko Tania?» (the heard line of a1u07t.19) are made on it by rule, and neither
    is the answer of an item.
""",
"""10. **«Máva ndivépa?»** (day 4). The texts write ndivepa without an accent (6 lines; ndivépa none), and so did the
    unit until 27 December 2026. It writes «ndivépa» now, by the course's own rule: the mistake of a1u01d5.p2
    («Ikatupa aike?») and a row of a1u03d5.p2 say that -pa does not take the stress, which stays in the root, «y
    como esa vocal ya no es la última de la palabra, se escribe la tilde» (ikatúpa). The solver expected a learner
    fresh from re'usépa and Itauguápe to ask, and one who followed the rule wrote a word the unit did not have. The
    texts have pevépa with the accent (7 lines) and rehepa without (12). A row of a1u07d4.p2, the card and the build
    a1u07d4.d6 now say why the tilde is written; the phrase is also in two examples of that point, in the listening
    of day 4 and in the heard line of a1u07t.19. Which does a teacher write? If it is «ndivepa», the accent comes
    out of those places and the three notes with it. «Máva ndivépa ha'e oiko?» is a line of cv but for that accent
    (a1u07d4.p2.x3 and the build a1u07d4.d6). «Máva ndivépa reiko?» (a1u07d4.p2.x4) and «Máva ndivépa oiko Tania?»
    (the heard line of a1u07t.19) are made on it by rule, and neither is the answer of an item.
"""))
E.append(("""- **«Ndarekói viru.»**, **«Máva ndivepa reiko?»**, **«Máva ndivepa oiko Tania?»** and **«Aiko che año»** («Settle
  first», 2, 10 and 11): no line. The first three are the plan's and the fourth is in a note; none is the answer of an
  item.
""",
"""- **«Ndarekói viru.»**, **«Máva ndivépa reiko?»**, **«Máva ndivépa oiko Tania?»** and **«Aiko che año»** («Settle
  first», 2, 10 and 11): no line. The first three are the plan's and the fourth is in a note; none is the answer of an
  item.
- **ndivépa**, with its accent, wherever the unit has it («Settle first», 10): the texts write ndivepa (6 lines), and
  the accent is the lead's, by the rule the course teaches for -pa.
"""))
E.append(("""«Aháta nendive.» (a1u07d4.p2.x1) and «Máva ndivepa ha'e oiko?»
  (a1u07d4.p2.x3),""", """«Aháta nendive.» (a1u07d4.p2.x1) and «Máva ndivépa ha'e oiko?»
  (a1u07d4.p2.x3; the texts' line has ndivepa),"""))
E.append(("a1u07d4.d6 (máva, ndivepa)", "a1u07d4.d6 (máva, ndivépa)"))
for old, new in E:
    assert s.count(old) == 1, (old[:70], s.count(old))
    s = s.replace(old, new)
if not CHECK: io.open(p, 'w', encoding='utf-8', newline='').write(s)
print(p, 'ok', len(E), 'passages')
