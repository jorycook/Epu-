# Lead's correction of 27 December 2026: «Máva ndivépa…?», by the course's own rule for -pa (units 1 and 3).
# Run from the unit worktree's root:  python3 -I ndivepa.py [--check]
import io, re, sys, json
CHECK = '--check' in sys.argv
def edit(path, reps, regex=None):
    s = io.open(path, encoding='utf-8').read(); t = s
    for old, new, n in reps:
        assert t.count(old) == n, (path, old[:60], t.count(old))
        t = t.replace(old, new)
    if regex:
        pat, new, n = regex
        got = len(re.findall(pat, t)); assert got == n, (path, pat, got)
        t = re.sub(pat, new, t)
    if not CHECK: io.open(path, 'w', encoding='utf-8', newline='').write(t)
    print(path, 'ok', len(reps), 'passages' + (f' + {regex[2]} words' if regex else ''))
    return t

# ---- the unit: day 4 and the test
edit('content/a1/parts/u07-d4.json', [
 ('"pos": "Para preguntar con quién: máva, «quién», y ndive con la -pa"',
  '"pos": "Para preguntar con quién: máva, «quién», y ndive con la -pa. La -pa no se lleva el acento: queda en la e de ndive y se escribe con tilde"', 1),
 ('Máva ndivepa, «¿con quién?». Ndive va detrás de máva',
  'Máva ndivepa, «¿con quién?». La -pa no se lleva el acento: queda en la e de ndive. Como esa e ya no es la última vocal, se escribe con tilde: ndivepa. Ndive va detrás de máva', 1),
 ('"note": "Dos palabras: máva, «quién», y ndive con la -pa de pregunta." }',
  '"note": "Dos palabras: máva, «quién», y ndive con la -pa de pregunta. La -pa no se lleva el acento: por eso se escribe ndivepa, con tilde en la e." }', 1),
], (r'(?<!mava)ndivepa', 'ndivépa', 12))
edit('content/a1/parts/u07-test.json', [], (r'(?<!mava)ndivepa', 'ndivépa', 3))

# ---- the lines the lesson says must not be said: the text they are compared with
edit('sound/silent.json', [
 ('"says": "Máva ndivepa ha\'e oiko?"', '"says": "Máva ndivépa ha\'e oiko?"', 1),
 ('"says": "Máva ndivepa reiko?"', '"says": "Máva ndivépa reiko?"', 1),
])
