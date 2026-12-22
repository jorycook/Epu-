# the notes after unit 6's clips, first part: README.md, brief/BOARDS.md, brief/BRIEF-core.md, sound/A1/voz/README.md
# and the engine's comment on the largest sound file. Run from the repository's root: python3 -I notes-a.py vals.json
import io, sys, json
V = json.load(io.open(sys.argv[1], encoding='utf-8'))
def fill(t):
    for k, v in V.items(): t = t.replace('@@' + k + '@@', str(v))
    assert '@@' not in t, t[t.index('@@'):][:60]
    return t
FILES = {}
def rep(path, old, new, count=1):
    FILES.setdefault(path, []).append((old, fill(new), count))

R = 'README.md'
rep(R, """`a1/parts/` holds A1 units 1 to 5 day by day, each with its week test (`u01-d1.json` … `u05-test.json`); `a1/u01.json` … `a1/u05.json` are""",
       """`a1/parts/` holds A1 units 1 to 6 day by day, each with its week test (`u01-d1.json` … `u06-test.json`); `a1/u01.json` … `a1/u06.json` are""")
rep(R, """`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 5: 581 clips as FLAC, the seed of each and what two speech recognisers heard of it, and in `left-out/` the 71 clips that stay silent""",
       """`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 6: 706 clips as FLAC, the seed of each and what two speech recognisers heard of it, and in `left-out/` the 76 clips that stay silent""")
rep(R, """charge. The level's sound is megabytes (eight files, 4.8 MB as they are and 3.0 MB as a host sends them, for A1 today),""",
       """charge. The level's sound is megabytes (nine files, @@ALL_MB@@ MB as they are and @@ALL_GZ_MB@@ MB as a host sends them, for A1 today),""")
rep(R, """  days not written (A1 units 6 to 8 and the five other levels) show "En preparación", as Yaoki's 準備中.
- **A1 units 1 to 5, in full:** five of the level's eight units. Each unit is five study days, the review day and a
  20-question week test, 92 items; `node tools/build-course.mjs --check` counts 30 days written (the five review days
  among them) and 460 items.""",
       """  days not written (A1 units 7 and 8 and the five other levels) show "En preparación", as Yaoki's 準備中.
- **A1 units 1 to 6, in full:** six of the level's eight units. Each unit is five study days, the review day and a
  20-question week test, 92 items; `node tools/build-course.mjs --check` counts 36 days written (the six review days
  among them) and 552 items.""")
rep(R, """    -pe and -me on a person, with chéve, ndéve and ichupe. Written on 22 November from the shared plan of units 5 to
    8, after the four before it.
""",
       """    -pe and -me on a person, with chéve, ndéve and ichupe. Written on 22 November from the shared plan of units 5 to
    8, after the four before it.
  - Unit 6, "Ayer y mañana": -ta for what one is going to do (aháta, akarúta; Mba'épa rejapóta?, Rehótapa?); kuri
    for what one did (ahákuri, oúkuri), and the bare verb beside a word that says when; kuehe, ko árape and ko'ẽrõ,
    "ayer, hoy, mañana", with the part of the day (kuehe ka'aru, ko'ẽrõ pyhareve); nd-…-mo'ãi for what one is not
    going to do (ndahamo'ãi, ndoumo'ãi); and a message about the weekend, with one verb after another (aháta ajogua)
    and the invitation Rejútapa? Written on 21 December from the plan of units 6 to 8
    (`notes/PLAN-a1-u06-u08.md`).
""")
rep(R, """  Every study day's sound step has a focus of its own, 25 in all:""", """  Every study day's sound step has a focus of its own, 30 in all:""")
rep(R, """  mark shows, and goes back to nasal harmony under its own name, «Repaso», the one focus that returns to an earlier
  one.
""",
       """  mark shows, and goes back to nasal harmony under its own name, «Repaso»; unit 6 covers the stress that stays
  where it was when -ta or kuri is added (oúta, oúkuri), two nasal tildes in one word (ko'ẽrõ), the puso before a
  nasal vowel (ndahamo'ãi) and the g that is soft at the start of a word too, and opens with the accent mark before
  a suffix, again as a «Repaso». Those two are the only foci that return to an earlier one.
""")
rep(R, """keys. No second reviewer and no cross-unit audit has read unit 5 yet. The lessons are original.""",
       """keys. Unit 6 was written on 21 December from a plan of its own for units 6 to 8, which a critic and a second
checker had read on 7 and 13 December and a trial of the voice had gone through: two writers (days 1 to 3; days 4
and 5, the review day and the week test), two independent checkers who each read all seven files, a fixer who
decided their 22 issues, a blind solver whose 92 answers all matched the keys, and a resolver, who then changed one
question (`a1u06d3.e3`: its three tiles also spelt a second real word; no blind solver has seen it as it is now).
No second reviewer and no cross-unit audit has read units 5 and 6 yet. The lessons are original.""")
rep(R, """A1 units 1 to 5 and the extras have sound: 477 clips in eight files (`project/gn-sound-*.js`), 5.0 MB, 14.4 minutes.""",
       """A1 units 1 to 6 and the extras have sound: 581 clips in nine files (`project/gn-sound-*.js`), @@ALL_MB@@ MB, @@ALL_MIN@@ minutes.""")
rep(R, """555 of the 620 keys a screen can ask for have a clip, the fifteen «Escucha» questions of the week tests among them
since 13 December.""",
       """675 of the 745 keys a screen can ask for have a clip, the eighteen «Escucha» questions of the week tests among them
(fifteen since 13 December, unit 6's three since 22 December).""")
rep(R, """teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 65 are silent on purpose,""",
       """teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 70 are silent on purpose,""")
rep(R, """vowel, mbo'y / mboy, the pairs of «La r, siempre suave», tetã / tetãme, óga / ogakuéra, fourteen words and short clips
that both recognisers hear wrong, three examples of Teach in which both mishear a word that is silent on its own (one
of them a dialogue), two of the fourteen listening lessons (unit 1 day 3, unit 2 day 5), one of the placement's three
listening items, and the slower version of every listening lesson but one.""",
       """vowel, mbo'y / mboy, the pairs of «La r, siempre suave», tetã / tetãme, óga / ogakuéra, fifteen words and short clips
that both recognisers hear wrong (unit 6 adds *vy'a guasu*), three examples of Teach in which both mishear a word
that is silent on its own (one of them a dialogue), two examples of unit 6 that are written only, because their
«sábado» and «domingo» have a d the voice cannot say (one of them a dialogue), two of the sixteen listening lessons
(unit 1 day 3, unit 2 day 5), one of the placement's three listening items, and the slower version of every
listening lesson but one.""")
rep(R, """  A1 units 1 to 5 and the extras come to 650 recordings for 959 keys; 105 of the keys are unused, and 29 of the
  recordings serve only those.""",
       """  A1 units 1 to 6 and the extras come to 783 recordings for 1147 keys; 125 of the keys are unused, and 34 of the
  recordings serve only those.""")
rep(R, """  *failed* (the file could not be fetched, or is not in 20 s after a control began to wait: the largest unit's file,
  unit 5's, 0.73 MB as sent, takes 14.7 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s
  covers down to about 290 kbit/s): the stand-in""",
       """  *failed* (the file could not be fetched, or is not in 20 s after a control began to wait: the largest unit's file,
  unit 6's, @@U06_GZ_MB@@ MB as sent, takes @@U06_S400@@ s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s
  covers down to about @@U06_KBIT@@ kbit/s): the stand-in""")
rep(R, """both hear wrong left out. The takes live in `sound/A1/voz` (581 clips as FLAC, 13.7 MB, with the seed of each and
  what was heard; 71 more in `left-out/`, every recording that stays silent, kept for a native listener).""",
       """both hear wrong left out. The takes live in `sound/A1/voz` (706 clips as FLAC, @@VOZ_MB@@ MB, with the seed of each and
  what was heard; 76 more in `left-out/`, every recording that stays silent, kept for a native listener).""")
rep(R, """  seed chosen by what both recognisers wrote of its MP3 (13 December). None of the 251 clips of one or two words is
  heard wrong, and the 29 of the 510 Guarani lines that
  still are stand in `sound/VOICE.md`,""",
       """  seed chosen by what both recognisers wrote of its MP3 (13 December); unit 6's clips passed it as they were made,
  and three lines of its second listening lesson were then said again by hand, the same way, because both
  recognisers wrote «che raháta» for the «che aháta» its answer turns on (22 December). None of the 303 clips of one
  or two words is heard wrong, and the @@HW_GN@@ of the 624 Guarani lines that
  still are stand in `sound/VOICE.md`,""")

B = 'brief/BOARDS.md'
rep(B, """**The voice's tag, on every board that plays a clip.** The clips of A1 units 1 to 5 are a synthetic voice's""",
       """**The voice's tag, on every board that plays a clip.** The clips of A1 units 1 to 6 are a synthetic voice's""")
C = 'brief/BRIEF-core.md'
rep(C, """always false and every sound control uses its silent stand-in; in the prototype and the app A1 units 1 to 5 have""",
       """always false and every sound control uses its silent stand-in; in the prototype and the app A1 units 1 to 6 have""")
Z = 'sound/A1/voz/README.md'
rep(Z, """These are the clips `tools/make-tts.py` said for A1 units 1 to 5 and the extras, each heard back by two speech""",
       """These are the clips `tools/make-tts.py` said for A1 units 1 to 6 and the extras, each heard back by two speech""")
rep(Z, """| `<key>.flac` | 581 clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), 13.7 MB.""",
       """| `<key>.flac` | 706 clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), @@VOZ_MB@@ MB.""")
rep(Z, """| `left-out/` | 71 clips that stay silent in the app, kept for a listener:""", """| `left-out/` | 76 clips that stay silent in the app, kept for a listener:""")
rep(Z, """has the reason for each. 1.7 MB. |""", """has the reason for each. @@LEFT_MB@@ MB. |""")
G = 'project/gn-course.js'
rep(G, """     file (unit 5's) is 0.73 MB as a host sends it: 14.7 s on a line of 400 kbit/s, the slowest one measured (README,
     «Sound»). 20 s covers a line down to about 290 kbit/s; past that""",
       """     file (unit 6's) is @@U06_GZ_MB@@ MB as a host sends it: @@U06_S400@@ s on a line of 400 kbit/s, the slowest one measured (README,
     «Sound»). 20 s covers a line down to about @@U06_KBIT@@ kbit/s; past that""")

bad = []
texts = {}
for p, E in FILES.items():
    s = io.open(p, encoding='utf-8').read(); texts[p] = s
    bad += [(p, o[:70], s.count(o)) for o, n, c in E if s.count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
if '--check' in sys.argv: print('all anchors found:', sum(len(E) for E in FILES.values())); sys.exit(0)
for p, E in FILES.items():
    s = texts[p]
    for o, n, c in E: s = s.replace(o, n)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print(len(E), 'passages of', p, 'rewritten')
