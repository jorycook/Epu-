# the notes after unit 6's clips, second part: sound/VOICE.md. Run from the repository's root:
#   python3 -I notes-b.py <listener table from hear-sound.py --list> [--check]
import io, sys, re
p = 'sound/VOICE.md'
s = io.open(p, encoding='utf-8').read()
LIST = io.open(sys.argv[1], encoding='utf-8').read().strip('\n')
E = []
def rep(old, new, count=1):
    E.append((old, new, count))

# ---------------------------------------------------------------- the head
rep("""to play marked «voz sintética» until the studio's recordings replace them. For A1 units 1 to 5 and the extras those
clips exist:""",
"""to play marked «voz sintética» until the studio's recordings replace them. For A1 units 1 to 6 and the extras those
clips exist:""")
rep("""by the same line («22 November: unit 5», under «What was measured»). On 13 December the fifteen «Escucha» questions
of the week tests got their clips («13 December: the week tests' heard questions», the last part of «What was
measured»). «In one screen», the table for a listener and «How to make the clips again» give the totals of that day;
the sections between them describe units 1 to 4 as they were measured from 10 to 17 November, and their totals are
those of 17 November.""",
"""by the same line («22 November: unit 5», under «What was measured»). On 13 December the fifteen «Escucha» questions
of the week tests got their clips («13 December: the week tests' heard questions»), and late that day two examples
of unit 5 were cut to their question. On 22 December unit 6 was given its clips, 130 recordings by the same line and
three lines of a listening lesson said again by hand («22 December: unit 6», the last part of «What was measured»).
«In one screen», the table for a listener and «How to make the clips again» give the totals of that day; the
sections between them describe units 1 to 4 as they were measured from 10 to 17 November, and their totals are
those of 17 November.""")

# ---------------------------------------------------------------- In one screen
rep("""- **How well.** Of the 581 clips that stay, single words come back from the independent recogniser at 5.8 % CER and
  from the large one at 4.7 %, lines of two words or more at 9.1 % and 3.3 %, the slow takes that stay at 8.4 % and
  3.5 % (the best of up to three takes,""",
"""- **How well.** Of the 706 clips that stay, single words come back from the independent recogniser at 5.4 % CER and
  from the large one at 4.7 %, lines of two words or more at 9.1 % and 3.5 %, the slow takes that stay at 9.3 % and
  3.7 % (the best of up to three takes,""")
rep("""«Héẽ, chekane'õ ha
  chero'y.» with its dialogue, «Che ru chokokue ha che sy ñemuhára.»): 69 rows.""",
"""«Héẽ, chekane'õ ha
  chero'y.» with its dialogue, «Che ru chokokue ha che sy ñemuhára.»); and two examples of unit 6 that are written
  only, named before a take was made because their «sábado» and «domingo» have a d this voice does not say («Che sy
  oúta okaru ko domingo.», and the two lines of a dialogue): 72 rows.""")
rep("""  hear with wrong letters (7 rows today that the rule does not name; a screen asks for three of them, all of unit 5:
  *ndaipotái* as a word of a scene, heard «ndaipotáe» in two runs, and *hi'ag̃ui*, heard «he'angui» and «hi'angui»,
  on its own day and on the review day), and every slow take that is heard worse than the normal take of its line:
  26 of the 55.""",
"""  hear with wrong letters (11 rows today that the rule does not name; a screen asks for four of them: in unit 5
  *ndaipotái* as a word of a scene, heard «ndaipotáe» in two runs, and *hi'ag̃ui*, heard «he'angui» and «hi'angui»,
  on its own day and on the review day; in unit 6 *vy'a guasu*, a word of a scene, heard «my'aguasu» and
  «mby'aguasu»; unit 6's *aháta* said alone, «ahasa» in two runs, is out too, in three rows of sound pairs that no
  screen plays), and every slow take that is heard worse than the normal take of its line: 29 of the 63.""")
rep("""  recordings again and silenced the three examples named above; unit 5's clips passed as they were made; of the week
  tests' fifteen lines one was said again by the test and two by hand, for the rule of tests (13 December). None of
  the 251 clips of one or two words is heard wrong now; 29 of the 510 Guarani lines at the normal rate still are (27
  recordings, none of them a rule's case and none a week test's), and they are laid out for a listener, with what
  each recogniser wrote («What a native speaker should listen to first», 18).""",
"""  recordings again and silenced the three examples named above; unit 5's clips passed as they were made; of the week
  tests' fifteen lines one was said again by the test and two by hand, for the rule of tests (13 December); unit 6's
  clips passed as they were made, and three lines of its second listening lesson were said again by hand, for the
  rule of listening items (22 December). None of the 303 clips of one or two words is heard wrong now; 43 of the 624
  Guarani lines at the normal rate still are (41 recordings, 14 of them unit 6's; none a rule's case and none a week
  test's), and they are laid out for a listener, with what each recogniser wrote («What a native speaker should
  listen to first», 18).""")
rep("""- **In all,** 119 of the manifest's 959 rows have no clip for one of these reasons, 17 of them clips that are put
  together from a line that is silent; 65 of the 119 are keys a screen asks for today. Twelve of the fourteen
  listening lessons play (one of them has its slower version), two of the placement's three listening items, both of
  the level exam's, all fifteen heard questions of the week tests, 29 of the 30 dialogues of Teach and 201 of its 205
  examples in all. 581 clips are in the folder and 71 more in its `left-out/`, for a listener: every recording that
  stays silent waits there as a clip.""",
"""- **In all,** 132 of the manifest's 1147 rows have no clip for one of these reasons, 20 of them clips that are put
  together from a line that is silent; 70 of the 132 are keys a screen asks for today. Fourteen of the sixteen
  listening lessons play (one of them has its slower version), two of the placement's three listening items, both of
  the level exam's, all eighteen heard questions of the week tests, 38 of the 40 dialogues of Teach and 249 of its
  255 examples in all. 706 clips are in the folder and 76 more in its `left-out/`, for a listener: every recording
  that stays silent waits there as a clip.""")
rep("""- **In the app:** eight sound files, 4.95 MB as they are and 3.05 MB as a server sends them gzipped: 477 clips, 14.4
  minutes. 555 of the 620 keys a screen can ask for have a clip. Every clip, and every line of a clip that is put
  together, ships within 2 LU of −16 LUFS (−17.8 to −15.8 by the review's measure, −16.0 at the median), and none
  peaks over −1.5 dBTP.""",
"""- **In the app:** nine sound files, 6.17 MB as they are and 3.82 MB as a server sends them gzipped: 581 clips, 18.0
  minutes. 675 of the 745 keys a screen can ask for have a clip. Every clip, and every line of a clip that is put
  together, ships within 2 LU of −16 LUFS (by the tool's own account on 22 December, −17.8 to −15.8 for the clips of
  one recording and −17.7 to −15.7 for the lines of the clips put together, −16.0 at the median of each; the
  review's measure was not taken on unit 6's file), and none peaks over −1.5 dBTP.""")
rep("""  and 7 of them are like that by the tool's tracker: its dialogues end in answers of one word, which the tool does
  not move («22 November: unit 5»). That makes 14 of 59.""",
"""  and 7 of them are like that by the tool's tracker: its dialogues end in answers of one word, which the tool does
  not move («22 November: unit 5»). That made 14 of 59. One of unit 5's exchanges went when its example became a
  single line (13 December, late), and unit 6 adds 11, in one of which the man's line is the higher («22 December:
  unit 6»): 15 of 69.""")
rep("""- **The takes are `sound/A1/voz`** (FLAC, lossless, 15.5 MB with what was left out).""",
    """- **The takes are `sound/A1/voz`** (FLAC, lossless, 19.1 MB with what was left out).""")
rep("""  only the lines that are new or changed («How to make the clips again»). Run with nothing changed, on 16 November,
  on 17 November with the ear's test at its end, on 22 November after unit 5 and on 13 December after the week
  tests' clips, the whole line said nothing, heard nothing and left every file as it was, byte for byte.""",
"""  only the lines that are new or changed («How to make the clips again»). Run with nothing changed, on 16 November,
  on 17 November with the ear's test at its end, on 22 November after unit 5, on 13 December after the week tests'
  clips and on 22 December after unit 6's, the whole line said nothing, heard nothing and left every file as it was,
  byte for byte.""")

# ---------------------------------------------------------------- 4(b): the listening lessons and the test of unit 6
rep("""tests' heard questions», under «What was measured»). No test is left with a question that is read for want of a clip,
so the first page of each says «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.»
""",
"""tests' heard questions», under «What was measured»). No test is left with a question that is read for want of a clip,
so the first page of each says «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.»

*Unit 6 (22 December).* Its two listening lessons and the three heard questions of its test were read the same way,
from the three hearings of each clip's MP3. All of them **stay**; one lesson only after three of its lines were said
again.

- «¿Adónde fue Vicente?» (`a1u06d2.r1`, day 2; the answer is «A Asunción.»). It turns on the man's last line,
  «Nahániri. Ohókuri Paraguaýpe.»: the large recogniser writes «nahániri oho kuri paraguaýpe» in the three hearings,
  the independent one «nahánirihókuri paraguaýpe», with the o- run into the word before it. *Paraguaýpe*, which no
  other reply names, is whole for both in all six. The reply «Al pueblo.» falls with the man's own «Ahákuri távape.»,
  which both write, and «Está en casa.» with «Oĩpa ógape?» and «Nahániri», which the large one writes. As it was made.
- «¿Quién va a ir a la casa de quién?» (`a1u06d4.r1`, day 4; the answer is «Ana va a ir a la casa de Vicente.»). It
  turns on the woman's last line, «Upévare che aháta nde rógape.» In the take `--verify` kept, both recognisers
  wrote an r before the verb in all three hearings: «upévare che raháta nde rógape» and «upévare, he'rahata nde
  rógape». *Che raháta* is another sentence («me va a llevar»), and the lesson's point is *aháta* without the «no».
  The man's first line, «Ko'ẽrõ ndahamo'ãi nde rógape, Ana. Amba'apóta.», came back «ko'ẽrõnda mo'ãi…» from the large
  recogniser, without the *ha* of the verb, and the narrator's opening as «…iba a visitar a a la mañana…» and «…a la
  casa de kin», the name and the last word gone. Eight seeds of the lesson's six lines were made in a scratch folder
  and heard as the app would play them («22 December: unit 6»). With the fourth, the large recogniser writes «upévare
  che aháta nde rógape» and «ko'ẽrõ ndaha mo'ãi nde rógape ána amba'apóta» in the three hearings and the narrator's
  line letter for letter; the independent one writes «he 'ahata», without the r, and the man's line whole in one
  hearing. Those three takes are in the folder (`--only a1u06d4.r1.l0 a1u06d4.r1.l1 a1u06d4.r1.l4 --redo --seed
  23757 --tries 1`). «Ha ko jueves?» is heard wrong by the rule and stays as it was made: «ha ko huébes» and «ha
  kohu eve». The large recogniser writes a b for the v in six seeds of the eight and an r in two; the word is
  Spanish, where b and v are one sound. «Ko jueves ndaikatumo'ãi avei.» is written whole by the large recogniser in
  the three hearings.
- The test's three lines: «Mba'épa rejapóta ko'ẽrõ?» (`a1u06t.18`), every letter from both in the three hearings;
  «Rejútapa ko'ẽrõ?» (`a1u06t.20`), every letter from both in two («leju tapa» once from the independent one);
  «Moõpa reho ko pyhareve?» (`a1u06t.19`), every letter from the large one in two hearings («mo'õpa rehoko
  pyhareve» in the third), and «moõpa reho okopyhareve» from the independent one in all three. The answer of the last
  («Ahákuri távape.», against «Ko pyhareve.» and «Aháta távape.») turns on *Moõpa* and on *ko pyhareve*, asked at
  night: both are in all six hearings, the first once as «mo'õpa».
""")

rep("""119 of 959 since an example of unit 5 became one line: «13 December, late»)**:**""",
    """119 of 959 since an example of unit 5 became one line: «13 December, late»; 132 of 1147 with unit 6: «22 December: unit 6»)**:**""")

# ---------------------------------------------------------------- the wait for a file
rep("""shown if the file arrives after all. Where the learner turned the voice off it says «Apagaste la voz sintética: … La
activás de nuevo en Progreso.» The limit of 20 seconds is set by the files: the largest unit's, unit 5's since 22
November, is 0.73 MB as a host sends it (0.72 before the week tests' questions; 0.74 with them, until two examples
of its day 4 were cut to their question late on 13 December), 14.7 s at 400 kbit/s, the slowest line
measured (there unit 1's, 0.45 MB, was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room
down to about 290 kbit/s (down to 250 while unit 4's 0.61 MB was the
largest).""",
"""shown if the file arrives after all. Where the learner turned the voice off it says «Apagaste la voz sintética: … La
activás de nuevo en Progreso.» The limit of 20 seconds is set by the files: the largest unit's, unit 6's since 22
December, is 0.77 MB as a host sends it, 15.4 s at 400 kbit/s, the slowest line measured (there unit 1's, 0.45 MB,
was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room down to about 310 kbit/s (down to
290 while unit 5's file was the largest, 0.73 MB since two examples of its day 4 were cut to their question late on
13 December; down to 250 while unit 4's 0.61 MB was).""")
rep("""all seven files, 2.26 MB, went before), and the rest when its screen opens; Listening's «Más despacio 0.8×», for the
nine lessons whose clip has no slower take, says «Todavía no hay versión lenta».""",
"""all seven files, 2.26 MB, went before), and the rest when its screen opens; Listening's «Más despacio 0.8×», for the
lessons whose clip has no slower take (nine on 17 November, thirteen of the fourteen that play since unit 6), says
«Todavía no hay versión lenta».""")

# ---------------------------------------------------------------- the listener's table (item 18) and item 22
rep("""    Spanish line: the one recogniser that judges it): 59 recordings (60 from unit 5 until 13 December, 45 before
    unit 5: the man's «Araka'épa reho mbo'ehaópe?» left the list when its example became one line, the woman's,
    whose MP3 the large recogniser writes letter for letter), of which 34 are heard
    wrong by the tool's rule, two hearings of three (20 of the woman's and 7 of the man's Guarani lines, «Treinta.»,
    and 6 of the narrator's).""",
"""    Spanish line: the one recogniser that judges it): 75 recordings, 16 of them unit 6's (59 before unit 6; 60 from
    unit 5 until 13 December, 45 before unit 5: the man's «Araka'épa reho mbo'ehaópe?» left the list when its
    example became one line, the woman's, whose MP3 the large recogniser writes letter for letter), of which 48 are
    heard wrong by the tool's rule, two hearings of three (31 of the woman's and 10 of the man's Guarani lines,
    «Treinta.», and 6 of the narrator's).""")
m = re.search(r"\n\*La voz de mujer\* \(in the studio:.*?\n\nOf the 31 recordings the review of 16 November listed,", s, re.S)
assert m, 'the listener\'s tables were not found'
assert s.count(m.group(0)) == 1
rep(m.group(0), "\n" + LIST + "\n\nOf the 31 recordings the review of 16 November listed,")
rep("""    *mandi'o* an i? And «Che rajy, mba'éichapa reiko?»: the address was put first because the voice says *rajy* as
    «raje» at the end of a question. Does a father say it so?
""",
"""    *mandi'o* an i? And «Che rajy, mba'éichapa reiko?»: the address was put first because the voice says *rajy* as
    «raje» at the end of a question. Does a father say it so?
22. **Unit 6** («22 December: unit 6»). The words its lessons turn on, first. *ndoumo'ãi*: both recognisers write
    «ndomo'ãi» or «ndoomo'ãi» in the two examples that say it («Che sy ndoumo'ãi ko'ẽrõ.», line 534 of the woman's
    voice in the studio, and «Ndoumo'ãi. Omba'apóta.», 537): is the u there? «Upévare che aháta nde rógape.»
    (`a1u06d4.r1.l4`), the line that answers day 4's listening lesson: the take that plays was chosen because one
    recogniser writes *che aháta*; the first one had an r for both («che raháta»). Is it gone? *aháta* said alone
    waits in `left-out/` (`a1u06d1.s1b`: «ahasa», «aháza»), as *guata* would have («guasa» in the trial of 13
    December): is the t a t when the word stands alone? *vy'a guasu* waits there too (`a1u06d5.w.vyaguasu`:
    «mby'aguasu», «my'aguasu»): is the v a v? Then «Ka'akupépe» after *aháta* and *jaháta* (lines 512 and 517: «aha
    taka akupépe», «jahataka akupépe», the puso written in one hearing of twelve; both write it in «Ore rohókuri
    Ka'akupépe.», and the large one loses it after *aha* in unit 3's line 276 as well); the man's «Ko'ẽrõ
    jajapóta so'o mbichy. Rejútapa?» (line 58 of the man's voice: «jejapóta» for both, and for one the question run
    into the word before it); «Ana» at the end of «Mba'épa rejapo, Ana?» (line 468: «rejapo'áma» for both);
    *jueves* in three lines (471, 474 and 546: «juéres», «huébes»; is the v a Spanish v, and the last s there?);
    *ko'ẽrõ* at the end of
    the man's two questions (lines 53 and 54: «ko'ẽvo», «ko'ero»); and the woman's «Ajúta. Aguyje!», which is lower
    than the man's invitation before it (124 Hz after 136).
""")

# ---------------------------------------------------------------- How to make the clips again
rep("""  and `git status` is as before. 6 minutes 52 seconds, all but a few of them `make-sound.mjs`.
- **A line of a test, said again by hand.**""",
"""  and `git status` is as before. 6 minutes 52 seconds, all but a few of them `make-sound.mjs`.
- **Tried on 22 December, after unit 6's clips were in.** *Nothing changed*, the line as it stands above, in the
  repository: no clip said, no line heard, no model loaded, all nine sound files «as they were» and
  `mp3-heard.json` «as it was»; of the @@NFILES@@ files of `sound/` and `project/` not one differs afterwards, by checksum,
  and `git status` is as before. @@NOCHANGE_TIME@@, most of them `make-sound.mjs`, which encodes every recording
  again to compare: @@NREC@@ now.
- **A line of a test, said again by hand.**""")
rep("""  On 13 December the candidates that had the seeds of the two takes in the folder gave those takes' hearings,
  letter for letter: a scratch folder tells what the repository's files would say. The twelve seeds of the two lines
  took 4 minutes 38 seconds.
""",
"""  On 13 December the candidates that had the seeds of the two takes in the folder gave those takes' hearings,
  letter for letter: a scratch folder tells what the repository's files would say. The twelve seeds of the two lines
  took 4 minutes 38 seconds. On 22 December the same was done for a listening lesson of unit 6: `mini.json` held its
  six lines and its key, with an example and two dialogues of Teach beside them (eleven recordings), and eight seeds
  took seventeen minutes, most of it the three programs starting eight times. A line of a lesson is heard inside the
  lesson's clip, cut at its cues, so the lesson's row must be in `mini.json` with all its lines. And a Guarani line
  of a lesson has a slow take, which is its take said more slowly: name it in the same command as `<key>.slow`. On
  22 December the command above did not, and the two slow takes were said again afterwards (`--only
  a1u06d4.r1.l1.slow a1u06d4.r1.l4.slow --redo`, which takes the seed from the line's take in the folder).
""")

NEW = io.open(sys.argv[2], encoding='utf-8').read()
rep("""studio's line numbers after the change moved by one, down in the man's voice and up in the woman's. Nobody listened.

## Each sound the course teaches
""",
"""studio's line numbers after the change moved by one, down in the man's voice and up in the woman's. Nobody listened.

""" + NEW.strip('\n') + """

## Each sound the course teaches
""")

VALS = {}
for a in sys.argv[3:]:
    if '=' in a: k, v = a.split('=', 1); VALS[k] = v
bad = [(o[:70], s.count(o)) for o, n, c in E if s.count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
if '--check' in sys.argv: print('all anchors found:', len(E)); sys.exit(0)
for o, n, c in E: s = s.replace(o, n)
for k, v in VALS.items(): s = s.replace('@@' + k + '@@', v)
assert '@@' not in s, s[s.index('@@'):][:80]
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print(len(E), 'passages of', p, 'rewritten')
