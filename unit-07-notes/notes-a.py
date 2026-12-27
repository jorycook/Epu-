# the notes after unit 7's clips, first part: README.md, brief/BOARDS.md, brief/BRIEF-core.md, sound/A1/voz/README.md
# Run from the repository's root: python3 -I notes-a.py vals.json [--check]
import io, sys, json
V = json.load(io.open(sys.argv[1], encoding='utf-8'))
def fill(t):
    for k, v in V.items(): t = t.replace('@@' + k + '@@', str(v))
    assert '@@' not in t, t[t.index('@@'):][:60]
    return t
FILES = {}
def rep(path, old, new, count=1):
    FILES.setdefault(path, []).append((fill(old), fill(new), count))

R = 'README.md'
rep(R, """`a1/parts/` holds A1 units 1 to 6 day by day, each with its week test (`u01-d1.json` … `u06-test.json`); `a1/u01.json` … `a1/u06.json` are""",
       """`a1/parts/` holds A1 units 1 to 7 day by day, each with its week test (`u01-d1.json` … `u07-test.json`); `a1/u01.json` … `a1/u07.json` are""")
rep(R, """`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 6: 706 clips as FLAC,""",
       """`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 7: @@VOZ_N@@ clips as FLAC,""")
rep(R, """charge. The level's sound is megabytes (nine files, 6.2 MB as they are and 3.8 MB as a host sends them, for A1 today),""",
       """charge. The level's sound is megabytes (ten files, @@ALL_MB@@ MB as they are and @@ALL_GZ_MB@@ MB as a host sends them, for A1 today),""")
rep(R, """  days not written (A1 units 7 and 8 and the five other levels) show "En preparación", as Yaoki's 準備中.
- **A1 units 1 to 6, in full:** six of the level's eight units. Each unit is five study days, the review day and a
  20-question week test, 92 items; `node tools/build-course.mjs --check` counts 36 days written (the six review days
  among them) and 552 items.""",
       """  days not written (A1 unit 8 and the five other levels) show "En preparación", as Yaoki's 準備中.
- **A1 units 1 to 7, in full:** seven of the level's eight units. Each unit is five study days, the review day and a
  20-question week test, 92 items; `node tools/build-course.mjs --check` counts 42 days written (the seven review days
  among them) and 644 items.""")
rep(R, """    and the invitation Rejútapa? Written on 21 December from the plan of units 6 to 8
    (`notes/PLAN-a1-u06-u08.md`).
""",
       """    and the invitation Rejútapa? Written on 21 December from the plan of units 6 to 8
    (`notes/PLAN-a1-u06-u08.md`).
  - Unit 7, "En el mercado y en la mesa": oĩ and ndaipóri for what there is and what there is not (Oĩpa chipa?,
    Ndaipóri, Opáma); the price, Mboýpa ovale ko kesu?, with the number in Spanish, as talk says it (Diez mil.), and
    hepy and ndahepýi, "caro" and "no es caro"; -se for what one wants to do (ahase, ajapose, ajoguase; Mba'épa
    rejapose?; ndahaséi); ndive, "con", a word of its own after a name (che sy ndive) and joined to che, nde and
    ha'e (chendive, nendive, hendive); and the verb of eating and drinking, ha'u, re'u, ho'u, ja'u, ro'u, pe'u,
    with tereré and the food of a Paraguayan table (Jaterere!). Written on 27 December from the same plan.
""")
rep(R, """  Every study day's sound step has a focus of its own, 30 in all:""", """  Every study day's sound step has a focus of its own, 35 in all:""")
rep(R, """  nasal vowel (ndahamo'ãi) and the g that is soft at the start of a word too, and opens with the accent mark before
  a suffix, again as a «Repaso». Those two are the only foci that return to an earlier one.
""",
       """  nasal vowel (ndahamo'ãi) and the g that is soft at the start of a word too, and opens with the accent mark before
  a suffix, again as a «Repaso»; unit 7 covers the s that writes what Spanish writes with z and soft c (asuka,
  sevói), the stress that -se takes (ahase, ndahaséi) and ndive loose and joined (che sy ndive, chendive), and goes
  back twice, each time as a «Repaso»: to the v, which writes Spanish b and v (sevói, ovale), and to the y that is
  a word of its own (y, ka'ay). Those four are the only foci that return to an earlier one.
""")
rep(R, """the readers' page (see «A place to look things up»).
No second reviewer and no cross-unit audit has read units 5 and 6 yet. The lessons are original.""",
       """the readers' page (see «A place to look things up»). Unit 7 was written on 27 December from the same plan and the
same way: two writers (days 1 to 3; days 4 and 5, the review day and the week test), two independent checkers, a
fixer who took 16 of their 17 issues (the one left would ask for «che ndive» against «chendive», which the build
cannot offer as two options: it compares options without their accents and spaces), a blind solver whose 92
answers all matched the keys, and a resolver, who then changed eight questions: six so that none offers karu with
a food after it as the wrong answer, since the unit's own texts say it so (`a1u07d5.c1`, `.d1`, `.d2`, `.e1`,
`.e2` and `a1u07t.14`; `a1u07d5.d2` is a new question), one whose clue the solver had read as pointing at a wrong
spelling (`a1u07d3.d1`) and one whose options opened with a capital inside a sentence (`a1u07d1.d2`). No blind
solver has seen those eight as they are now. The same day two more readers, each alone, placed its 68 grammar
questions on its ten pages; they and the lessons agreed on 66, and the two left are the two that named a page of
an earlier unit, which the readers did not have (see «A place to look things up»). Last, the lead corrected one
spelling by the course's own accent rule: «Máva ndivépa?», which the unit had written without its accent, as the
texts at hand do; a teacher is asked which is right.
No second reviewer and no cross-unit audit has read units 5 to 7 yet. The lessons are original.""")

rep(R, """and in `left-out/` the 76 clips that stay silent""", """and in `left-out/` the 82 clips that stay silent""")
rep(R, """three at least of every written unit (109 today: 20 of""", """three at least of every written unit (177 today: 20 of""")
rep(R, """  of day 1 that say how such a verb is put together). A question of a unit that does not name its pages yet is""",
       """  of day 1 that say how such a verb is put together; and all 68 of unit 7, placed the same way on 27 December:
  readers and lesson agreed on 66, a question on ko, pe, amo and umi that had named unit 4's page went to its day's
  own page, which says ko and pe in that very question, and a build question that joins a place and -pe keeps the
  page of unit 3 that teaches it, which the readers did not have). A question of a unit that does not name its pages yet is""")
rep(R, """A1 units 1 to 6 and the extras have sound: 581 clips in nine files (`project/gn-sound-*.js`), 6.2 MB, 18.0 minutes.""",
       """A1 units 1 to 7 and the extras have sound: 682 clips in ten files (`project/gn-sound-*.js`), @@ALL_MB@@ MB, 21.2 minutes.""")
rep(R, """675 of the 745 keys a screen can ask for have a clip, the eighteen «Escucha» questions of the week tests among them
(fifteen since 13 December, unit 6's three since 22 December).""",
       """793 of the 868 keys a screen can ask for have a clip, the twenty-one «Escucha» questions of the week tests among them
(fifteen since 13 December, unit 6's three since 22 December, unit 7's since 27 December).""")
rep(R, """teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 70 are silent on purpose,""",
       """teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 75 are silent on purpose,""")
rep(R, """vowel, mbo'y / mboy, the pairs of «La r, siempre suave», tetã / tetãme, óga / ogakuéra, fifteen words and short clips
that both recognisers hear wrong (unit 6 adds *vy'a guasu*), three examples of Teach in which both mishear a word
that is silent on its own (one of them a dialogue), two examples of unit 6 that are written only, because their
«sábado» and «domingo» have a d the voice cannot say (one of them a dialogue), two of the sixteen listening lessons
(unit 1 day 3, unit 2 day 5), one of the placement's three listening items, and the slower version of every
listening lesson but one.""",
       """vowel, mbo'y / mboy, the pairs of «La r, siempre suave», tetã / tetãme, óga / ogakuéra, seventeen words and short
clips that both recognisers hear wrong (unit 7 adds *vosa*, *hũ*, *ha'eño* and, as the words that play of three
sound pairs, *kurusu*, «Tania ndive» and *aháta*; four that were among them until 27 December have a clip since,
cut another way: *ñemuhára*, *ndaipotái*, *hi'ag̃ui* and *vy'a guasu*), three examples of Teach in which both mishear
a word that is silent on its own (one of them a dialogue), two examples of unit 6 that are written only, because
their «sábado» and «domingo» have a d the voice cannot say (one of them a dialogue), an example of unit 7 that is
written only, with the card of its word, because *kílo* has an l the voice cannot say dependably, two of the
eighteen listening lessons (unit 1 day 3, unit 2 day 5), one of the placement's three listening items, and the
slower version of every listening lesson but two.""")
rep(R, """  A1 units 1 to 6 and the extras come to 783 recordings for 1147 keys; 125 of the keys are unused, and 34 of the
  recordings serve only those.""",
       """  A1 units 1 to 7 and the extras come to 905 recordings for 1331 keys; 143 of the keys are unused, and 37 of the
  recordings serve only those.""")
rep(R, """  unit 6's, 0.77 MB as sent, takes 15.4 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s""",
       """  unit 6's, 0.77 MB as sent, takes 15.5 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s""")
rep(R, """  what both hear wrong left out. The takes live in `sound/A1/voz` (706 clips as FLAC, 17.2 MB, with the seed of each and
  what was heard; 76 more in `left-out/`, every recording that stays silent, kept for a native listener; the three
  lines of unit 6's two written-only examples were never said and have no clip). They cannot""",
       """  what both hear wrong left out. The takes live in `sound/A1/voz` (@@VOZ_N@@ clips as FLAC, 19.9 MB, with the seed of each and
  what was heard; 82 more in `left-out/`, every recording that stays silent, kept for a native listener; the three
  lines of unit 6's two written-only examples, and unit 7's written-only example and its word, were never said and
  have no clip). They cannot""")
rep(R, """  recognisers wrote «che raháta» for the «che aháta» its answer turns on (22 December). None of the 303 clips of one
  or two words is heard wrong, and the 43 of the 624 Guarani lines that""",
       """  recognisers wrote «che raháta» for the «che aháta» its answer turns on (22 December); of unit 7's clips it
  silenced one word, *vosa*, after twelve seeds, and said one example again, and three lines were then said again
  by hand: the test's «Máva ndivépa oiko Tania?», the question of one listening lesson and the narrator's opening
  of the other (27 December). None of the 361 clips of one
  or two words is heard wrong, and the 50 of the 736 Guarani lines that""")
rep(R, """of it `make-sound.mjs` encoding every clip again; 22 November, with unit 5: 713 files, 5 minutes 54 seconds; 13 December, with the week tests' clips: 727 files, 6 minutes 52 seconds); with one text changed""",
       """of it `make-sound.mjs` encoding every clip again; 22 November, with unit 5: 713 files, 5 minutes 54 seconds; 13 December, with the week tests' clips: 727 files, 6 minutes 52 seconds; 22 December, with unit 6: 858 files, 10 minutes 33 seconds; 27 December, with unit 7: 998 files, 8 minutes 2 seconds); with one text changed""")

B = 'brief/BOARDS.md'
rep(B, """The clips of A1 units 1 to 6 are a synthetic voice's""", """The clips of A1 units 1 to 7 are a synthetic voice's""")
C = 'brief/BRIEF-core.md'
rep(C, """in the prototype and the app A1 units 1 to 6 have""", """in the prototype and the app A1 units 1 to 7 have""")
G = 'project/gn-course.js'
rep(G, """file (unit 6's) is 0.77 MB as a host sends it: 15.4 s on a line of 400 kbit/s""", """file (unit 6's) is 0.77 MB as a host sends it: 15.5 s on a line of 400 kbit/s""")
Z = 'sound/A1/voz/README.md'
rep(Z, """These are the clips `tools/make-tts.py` said for A1 units 1 to 6 and the extras""", """These are the clips `tools/make-tts.py` said for A1 units 1 to 7 and the extras""")
rep(Z, """| `<key>.flac` | 706 clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), 17.2 MB.""",
       """| `<key>.flac` | @@VOZ_N@@ clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), 19.9 MB.""")
rep(Z, """| `left-out/` | 76 clips that stay silent in the app, kept for a listener:""", """| `left-out/` | 82 clips that stay silent in the app, kept for a listener:""")
rep(Z, """The one exception: the three lines of unit 6's two written-only examples, which `sound/silent.json` names and which were never said.""",
       """The exceptions: the three lines of unit 6's two written-only examples, and unit 7's written-only example and its word *kílo*, which `sound/silent.json` names and which were never said.""")
rep(Z, """has the reason for each. 1.9 MB. |""", """has the reason for each. 2.1 MB. |""")

texts = {p: io.open(p, encoding='utf-8').read() for p in FILES}
bad = [(p, o[:70], texts[p].count(o)) for p, es in FILES.items() for o, n, c in es if texts[p].count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
if '--check' in sys.argv: print('all anchors found:', sum(len(e) for e in FILES.values()), 'in', len(FILES), 'files'); sys.exit(0)
for p, es in FILES.items():
    t = texts[p]
    for o, n, c in es: t = t.replace(o, n)
    assert '@@' not in t
    io.open(p, 'w', encoding='utf-8', newline='').write(t)
    print(len(es), 'passages of', p, 'rewritten')
