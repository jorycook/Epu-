# the corrections after the second three readers (29 December). Run from the repository's root:
#   python3 -I notes-d.py [--check]
# (the board tool, tools/smoke-boards.mjs, was changed apart from this script)
import io, sys
FILES = {}
def rep(path, old, new, count=1):
    FILES.setdefault(path, []).append((old, new, count))

V = 'sound/VOICE.md'
rep(V, """three examples of Teach in which a word
  that is silent on its own was heard with the same flaw («Che réra Moisés. Che Argentina-gua.», «Héẽ, chekane'õ ha
  chero'y.» with its dialogue, «Che ru chokokue ha che sy ñemuhára.»);""",
       """three examples of Teach in which a word
  the voice must not say alone was heard with the same flaw («Che réra Moisés. Che Argentina-gua.», «Héẽ, chekane'õ ha
  chero'y.» with its dialogue, «Che ru chokokue ha che sy ñemuhára.»: the last word has a clip of its own since 27
  December, and in the sentence both still write «ñemohára»);""")
rep(V, """and the 49 at the normal rate are laid out for a listener, with""",
       """and the 49 at the normal rate are laid out for a listener (47 rows: two recordings are each a line
  of two clips), with""")
rep(V, """  Unit 6 says a name seven times and unit 7 eight, and both write it in five and in six of them: not «Ana» after
  *rejapo* («rejapo'áma» for both), and not""",
       """  Unit 6 says a name seven times and unit 7 eight (counted on the recordings that stay: one of each unit is a slow
  take whose slower version is not put together, so no screen plays it), and both write it in five and in six of
  them: not «Ana» after *rejapo* («rejapo'áma» for the independent recogniser, «rejapo'ãma» for the large one), and not""")
rep(V, """*aháta*, which waits in `left-out/` since unit 6, heard «ahasa» there in pairs that no screen played, is""",
       """*aháta*, which waits in `left-out/` since unit 6 (heard «ahasa»; in unit 6's three pairs with it the other word is
the one that plays, so no screen asked for it), is""")
rep(V, """the tool's test of 27 December had found right at the onset in every take (`--cut onset`""",
       """the tool's trials of 26 and 27 December had found right at the onset in every take (`--cut onset`""")
rep(V, """is «hi'agui» for the independent recogniser, which is right by the tool's rule (its marks
are the six nasal vowels, not the tilde of g̃), and «hiagui»""",
       """is «hi'agui» for the independent recogniser, which is right by the tool's rule of letters (a
tilde or an acute left out is not a wrong letter), and «hiagui»""")
rep(V, """recogniser writes it in four takes of six and the large one in two, where neither did after a pause: better, and not
yet dependable)""",
       """recogniser writes it in four takes of six and the large one in two, where neither did in six takes after a pause
(the tool's broad list has one take of three after a pause that both write): better, and not yet dependable)""")
rep(V, """*roho* and *roju* (no take of
nine with the right letters for the independent one)""",
       """*roho* and *roju* (under their own keys, no take of
nine with the right letters for the independent one)""")
rep(V, """With the acute the large recogniser
writes «máva ndivépa» in the five that stay (the slow take is left out, as it was).""",
       """With the acute the large recogniser
writes «máva ndivépa» of the take in the five that stay (the slow take is left out, as it was); of their MP3 it writes
it in every hearing of three of them, and in one hearing of three of the card and of the dialogue's line.""")
rep(V, """and the line run once more heard them as the trial had. One thing was left as it was made.""",
       """and the line run once more heard them as the trial had, but for one hearing of three of the question of day 2's
lesson («nepepira» for the independent recogniser, where the trial had «neẽpepiraa»). One thing was left as it was made.""")
rep(V, """(«ovave», «ovarẽ»; a recogniser writes the l in three of the unit's five
recordings with the word: *ovale* alone, the lesson's question and its slow take);""",
       """(«ovave», «ovarẽ»; by the rule of two hearings of three a recogniser writes the l in three of the unit's five
recordings with the word: *ovale* alone, the lesson's question and its slow take; of the second of the two lines named
here the independent one writes it in the take and in one hearing of three, and the first has it in no hearing);""")
rep(V, """- **Eight words, wherever they are a clip of their own** (`"texts"`): *okẽ*""",
       """- **Eight words, wherever they are a clip of their own** (`"texts"`; seven since 27 December, when *ñemuhára* got a
  clip cut at the onset: «27 December: unit 7»): *okẽ*""")
rep(V, """- the words the rule now names (*angirũ*, *okẽ*, *ñúme*, *roju*, *roho*, *chero'y*, *chemandu'a*, *ñemuhára*, *Héẽ*,""",
       """- the words the rule now names (*angirũ*, *okẽ*, *ñúme*, *roju*, *roho*, *chero'y*, *chemandu'a*, *ñemuhára* (until 27 December), *Héẽ*,""")
rep(V, """(1.08 MB as sent in a first session today,
1.03 MB on 17 November, where all seven files of that day, 2.26 MB, went before)""",
       """(1.08 MB as the host sends them in a first session today, measured
on 29 December; 1.03 MB was the measure of 17 November, where all seven files of that day, 2.26 MB, went before: no log
of that measure is kept, and gzip at its highest level gives 1.04 MB for the three files committed that day and
2.27 MB for the seven)""")
rep(V, """the man's
    lines from 59 on are eleven or twelve further on, none of them in the table.""",
       """the man's
    lines from 59 on are eleven or twelve further on, none of them in the table; two of them are lines of the list no
    more, because the heard lines `a1u01t.19.l0` and `a1u06t.20.l0` of two week tests now share the recordings of two
    lines of unit 7's examples with the same words, the man's lines 61 and 65.""")
rep(V, """ko ka'aru: oky.», is in the table since 22 November as well.""",
       """ko ka'aru: oky.», is in the table since its first version, of 17 November, as well.""")
rep(V, """  This file and the day's other notes were written after that run, and so was the wording of two reasons in
  `sound/respell.json` and of one in `sound/silent.json`; the run was not made again after them.""",
       """  This file and the day's other notes were written after that run, and so were words of the reasons in
  `sound/respell.json` and `sound/silent.json` and the script `sound/trials/onset/order-sim.py`, the 999th file. The
  run was made again on 29 December with all of them in place: of the 999 files not one differs and `git status` is as
  before (10 minutes 13 seconds, beside other work on the machine).""")

R = 'README.md'
rep(R, """two examples of Teach in which both mishear
a word that is silent on its own (one of them a dialogue),""",
       """two examples of Teach in which both mishear
a word the voice must not say alone (one of them a dialogue),""")
rep(R, """82 more in `left-out/`, every recording that stays silent, kept for a native listener (two of them, unit 7's""",
       """82 more in `left-out/`, every recording that stays silent and a second take of *aháta*, kept for a native listener (two of them, unit 7's""")
rep(R, """and in `left-out/` 82 clips kept for a native listener, every recording that stays silent (CC BY-NC""",
       """and in `left-out/` 82 clips kept for a native listener, every recording that stays silent, one word in two takes (CC BY-NC""")
rep(R, """49 laid out for a native listener to go through with the studio page (`python3 tools/hear-sound.py sound/A1/voz --list` prints them),""",
       """49 laid out for a native listener to go through with the studio page, in 47 rows, two recordings being each a line of two clips (`python3 tools/hear-sound.py sound/A1/voz --list` prints them),""")

Z = 'sound/A1/voz/README.md'
rep(Z, """| `left-out/` | 82 clips kept for a listener: every recording that stays silent in the app, which is every one that""",
       """| `left-out/` | 82 clips kept for a listener: every recording that stays silent in the app (*aháta* in two takes, unit 6's and the one said again under unit 7's key), which is every one that""")
rep(Z, """`sound/VOICE.md`, «What must stay without audio», has the reason for each.""",
       """The list beside the clips (`manifest.json`, under `silent`) has the reason for each row, and `sound/VOICE.md` tells them: «What must stay without audio» for units 1 to 4, and the part of each later day («22 November: unit 5», «22 December: unit 6», «27 December: unit 7»).""")

T = 'sound/trials/onset/README.md'
rep(T, """reads pairs of reports of the same rows and seeds, one made with `--cut pause` and one by the tool as it is,""",
       """reads pairs of reports of the same rows and seeds, one of takes after a pause only (the tool as it was before the cut) and one by the tool as it is,""")
rep(T, """for each list a report with `--cut pause --tries 3` (the tool as it was before the cut, take
for take) and the report of the tool as it is, the same rows and seeds.""",
       """for each list a report of the tool as it was before the cut (every take after a pause, three at the
most; `--cut pause --tries 3` with the tool as it is gives the same takes, compared row for row on the held-out list)
and the report of the tool as it is, the same rows and seeds.""")
rep(T, """(*guampa* was not on the list)""", """(the unit's own *guampa* was not on that list)""")
rep(T, """And the figures speak of these 195 runs of 113 rows; *guampa*, which ships cut at the onset, is not among them.""",
       """And the figures speak of these 195 runs of 113 rows. The clip of *guampa* that ships, unit 7's own row, cut at the
onset, is not one of them; the word is, as a row of the broad list: kept at the onset with two of its three seeds and,
with the third, after a pause, as the fifth take.""")
O = 'sound/trials/onset/order-sim.py'
rep(O, """# Read off the takes two reports already hold of the same rows and seeds: <report before>, the rows said with `--cut pause
# --tries 3` (pause 1, 2, 3), and <report now>, the tool as it is.""",
       """# Read off the takes two reports already hold of the same rows and seeds: <report before>, the rows said by the tool as it
# was before the onset cut (after a pause: pause 1, 2, 3, fewer where a take was exact), and <report now>, the tool as it is.""")

P = 'notes/PLAN-a1-u06-u08.md'
rep(P, """| Phrases | «Máva ndivepa ha'e oiko?», «Rejútapa orendive?»,""",
       """| Phrases | «Máva ndivepa ha'e oiko.» (as the texts write it), «Rejútapa orendive?»,""")
B = 'brief/BOARDS.md'
rep(B, """todavía estamos escribiendo esta lección.", "Las palabras""",
       """todavía estamos escribiendo esta lección.", as a day of unit 7 read before that unit was written; "Las palabras""")

texts = {p: io.open(p, encoding='utf-8').read() for p in FILES}
bad = [(p, o[:70], texts[p].count(o)) for p, es in FILES.items() for o, n, c in es if texts[p].count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
if '--check' in sys.argv: print('all anchors found:', sum(len(e) for e in FILES.values()), 'in', len(FILES), 'files'); sys.exit(0)
for p, es in FILES.items():
    t = texts[p]
    for o, n, c in es: t = t.replace(o, n)
    io.open(p, 'w', encoding='utf-8', newline='').write(t)
    print(len(es), 'passages of', p, 'rewritten')
