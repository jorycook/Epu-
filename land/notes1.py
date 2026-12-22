# the notes after the week tests' clips: sound/VOICE.md (first part: the summary, the rules, the listener's list)
import io, sys
p = 'sound/VOICE.md'
s = io.open(p, encoding='utf-8').read()
E = []
def rep(old, new, count=1):
    E.append((old, new, count))

rep("""that day and are given where they stand. On 22 November unit 5 was written and its 136 recordings were said and heard
by the same line («22 November: unit 5», the last part of «What was measured»). «In one screen», the table for a
listener and «How to make the clips again» give the totals of that day; the sections between them describe units 1
to 4 as they were measured from 10 to 17 November, and their totals are those of 17 November.""",
"""that day and are given where they stand. On 22 November unit 5 was written and its 136 recordings were said and heard
by the same line («22 November: unit 5», under «What was measured»). On 13 December the fifteen «Escucha» questions
of the week tests got their clips («13 December: the week tests' heard questions», the last part of «What was
measured»). «In one screen», the table for a listener and «How to make the clips again» give the totals of that day;
the sections between them describe units 1 to 4 as they were measured from 10 to 17 November, and their totals are
those of 17 November.""")

rep("""- **How well.** Of the 568 clips that stay, single words come back from the independent recogniser at 5.8 % CER and
  from the large one at 4.7 %, lines of two words or more at 9.0 % and 3.2 %, the slow takes that stay at 8.4 % and
  3.5 % (the best of up to three takes, or the take the ear's test on the MP3 kept; the first take alone of the same
  clips scores 8.8 % and 7.9 % on words, 12.3 % and 5.3 % on lines). Real Guarani speech scores 11.0 % and 6.5 % on
  the same recognisers.""",
"""- **How well.** Of the 581 clips that stay, single words come back from the independent recogniser at 5.8 % CER and
  from the large one at 4.7 %, lines of two words or more at 9.1 % and 3.3 %, the slow takes that stay at 8.4 % and
  3.5 % (the best of up to three takes, or the take the ear's test on the MP3 kept; on 22 November the first take
  alone of the 568 clips of that day scored 8.8 % and 7.9 % on words, 12.3 % and 5.3 % on lines). Real Guarani speech
  scores 11.0 % and 6.5 % on the same recognisers.""")

rep("""  silent on its own are said again with up to twelve seeds, and silenced if no take passes. The first run said twelve
  recordings again and silenced the three examples named above; unit 5's clips passed as they were made. None of the
  251 clips of one or two words is heard wrong now; 29 of the 496 Guarani lines at the normal rate still are (27
  recordings, none of them a rule's case), and they are laid out for a listener, with what each recogniser wrote
  («What a native speaker should listen to first», 18).""",
"""  silent on its own are said again with up to twelve seeds, and silenced if no take passes. The first run said twelve
  recordings again and silenced the three examples named above; unit 5's clips passed as they were made; of the week
  tests' fifteen lines one was said again by the test and two by hand, for the rule of tests (13 December). None of
  the 251 clips of one or two words is heard wrong now; 29 of the 511 Guarani lines at the normal rate still are (27
  recordings, none of them a rule's case and none a week test's), and they are laid out for a listener, with what
  each recogniser wrote («What a native speaker should listen to first», 18).""")

rep("""- **In all,** 119 of the manifest's 931 rows have no clip for one of these reasons, 17 of them clips that are put
  together from a line that is silent; 65 of the 119 are keys a screen asks for today. Twelve of the fourteen
  listening lessons play (one of them has its slower version), two of the placement's three listening items, both of
  the level exam's, 30 of the 31 dialogues of Teach and 201 of its 205 examples in all. 568 clips are in the folder
  and 71 more in its `left-out/`, for a listener: every recording that stays silent waits there as a clip.""",
"""- **In all,** 119 of the manifest's 961 rows have no clip for one of these reasons, 17 of them clips that are put
  together from a line that is silent; 65 of the 119 are keys a screen asks for today. Twelve of the fourteen
  listening lessons play (one of them has its slower version), two of the placement's three listening items, both of
  the level exam's, all fifteen heard questions of the week tests, 30 of the 31 dialogues of Teach and 201 of its 205
  examples in all. 581 clips are in the folder and 71 more in its `left-out/`, for a listener: every recording that
  stays silent waits there as a clip.""")

rep("""- **In the app:** eight sound files, 4.82 MB as they are and 2.97 MB as a server sends them gzipped: 462 clips, 14.0
  minutes. 540 of the 605 keys a screen can ask for have a clip.""",
"""- **In the app:** eight sound files, 4.97 MB as they are and 3.06 MB as a server sends them gzipped: 477 clips, 14.4
  minutes. 555 of the 620 keys a screen can ask for have a clip.""")

rep("""  Guarani clips that stay a person's name is said 50 times, and both recognisers hear its letters in 46 of them.""",
"""  Guarani clips that stay a person's name is said 50 times, and both recognisers hear its letters in 46 of them.
  The week tests' lines of 13 December add five: «Juan» closes four of them, and the independent recogniser writes
  «huaa'a», «hua», «hu am» and «hu an» for it where the large one writes «juan»; «Ana» closes one, and both write it.""")

rep("""(FLAC, lossless, 15.1 MB with what was left out)""", """(FLAC, lossless, 15.5 MB with what was left out)""")

rep("""  on 17 November with the ear's test at its end and on 22 November after unit 5, the whole line said nothing, heard
  nothing and left every file as it was, byte for byte.""",
"""  on 17 November with the ear's test at its end, on 22 November after unit 5 and on 13 December after the week
  tests' clips, the whole line said nothing, heard nothing and left every file as it was, byte for byte.""")

rep("""listening lessons, three items of the placement check, two of the level exam; the week tests ask for no clip). In two""",
"""listening lessons, three items of the placement check, two of the level exam; the week tests asked for no clip
until 13 December, and each of their fifteen heard questions is one line of one speaker, with the people named by the
question on the screen: (b) has them). In two""")

rep("""sound, so the part must have both or neither.
""",
"""sound, so the part must have both or neither.

*The week tests (13 December).* Their fifteen heard questions measure the learner too: the result is kept, and the
line is not on the screen unless the learner chooses to read it. The same rule holds, read from the three hearings
of each clip's MP3 (`sound/A1/voz/mp3-heard.json`; a line is heard wrong when both recognisers write wrong letters in
two hearings of the three or more). Each question asks what is answered to one line, and its explanation names what
the answer turns on. All fifteen **stay**.

- Written with the right letters by both recognisers in two hearings or more: «Mba'épa reipota?» (`a1u01t.19`),
  «Oĩpa mandi'o?» (`a1u01t.20`, on its sixth seed), «Mba'épa rejapo, Vicente?» (`a1u02t.18`), «Rejúpa ko pyhare,
  Ana?» (`a1u02t.20`), «Ha'épa nde ru?» (`a1u03t.20`), «Mávapa pe kuña?» (`a1u04t.18`), «Che rajy, mba'éichapa
  reiko?» (`a1u05t.18`, the line as it was changed for the voice), «Mba'e aravópa oho mbo'ehaópe ne membykuéra?»
  (`a1u05t.19`, on its eleventh seed) and «Mávapepa rehecha?» (`a1u05t.20`).
- The large recogniser writes the right letters in every hearing and the independent one does not in two or three;
  the words the answer turns on are there for both:
  - «Jajotopáta, Juan.» (`a1u01t.18`): «jajotopáta huaar», «jajotopáta huarõ», «jajotopáta huan». The answer is
    another leave-taking, and *jajotopáta* is whole in all six hearings; what is lost is the name, which the question
    on the screen gives («¿Qué le responde Juan?»).
  - «Moõguipa reju, Juan?» (`a1u02t.19`, on its third seed): «moo guipa reju hua» in the three hearings. The answer
    turns on *-gui* and *reju* («Aju Paraguaýgui.»), both there; the nasal vowel is not written, and a recogniser is
    no judge of one.
  - «Ndepochýpa, Juan?» (`a1u03t.18`): «ndepochúpa hu am» twice, «ndepochypa hu am» once. The answer turns on *nde-*
    («Héẽ, chepochy.»), there in all six; *pochy* is in every reply.
  - «Ndépa chokokue, Juan?» (`a1u03t.19`): «ndéipa chukokue hu an» in the three hearings. The answer turns on *nde*
    and *-pa* («Héẽ, che chokokue.»): both are there with an *i* between them, as the independent recogniser's
    «mbohapyichipa» had in `a1x.4`; *chokokue* is in every reply.
  - «Mboýpa ovale ko kamby?» (`a1u04t.19`): «mboypa ovaléko kamby» once, «mmboypa ovaléko kamby» twice. The answer
    turns on *Mboýpa ovale* (the price, «Cinco mil.»): its letters are there, after a doubled m.
  - «Mba'éichapa héra ne memby?» (`a1u04t.20`): «mba'ichapa héra ne memby» twice, every letter once. The answer turns
    on *héra* and *ne memby* («Héra Tomás.»), whole in all six.

Three of the fifteen were said again to stand here, and one line was written another way («13 December: the week
tests' heard questions», under «What was measured»). No test is left with a question that is read for want of a clip,
so the first page of each says «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.»
""")

rep("""**In all** (on 17 November, before unit 5; with it, 119 of 931 rows: «22 November: unit 5»)**:**""",
"""**In all** (on 17 November, before unit 5; with it, 119 of 931 rows: «22 November: unit 5»; 119 of 961 since the week tests' questions are rows too: «13 December»)**:**""")

rep("""→ F; 528 lines;""", """→ F; 536 lines;""")
rep("""→ M; 80 lines;""", """→ M; 85 lines;""")

rep("""    four exchanges where the woman's one-word answer is lower than the man's question (*Asajepyte*, *Asaje*, *Doce*,
    *Pyhare*).
""",
"""    four exchanges where the woman's one-word answer is lower than the man's question (*Asajepyte*, *Asaje*, *Doce*,
    *Pyhare*).
21. **The week tests' heard questions** («13 December: the week tests' heard questions»). Fifteen short lines, each
    said alone and heard at most twice before the learner answers: `a1u01t.18.l0` to `a1u05t.20.l0` in
    `sound/A1/voz` (two are lessons' own recordings, `a1u02d1.r1.l1` and `a1u04d1.r1.l6`). Is «Juan» whole at the end
    of «Jajotopáta, Juan.», «Moõguipa reju, Juan?», «Ndepochýpa, Juan?» and «Ndépa chokokue, Juan?» (one recogniser
    writes «hua», «hu am», «hu an»)? Is it *Ndépa*, or «ndéipa»? Is the y of *Ndepochýpa* a y, and the *i* of
    *mandi'o* an i? And «Che rajy, mba'éichapa reiko?»: the address was put first because the voice says *rajy* as
    «raje» at the end of a question. Does a father say it so?
""")

rep("""November, is 0.72 MB as a host sends it, 14.4 s at 400 kbit/s, the slowest line measured (there unit 1's, 0.45 MB, was
in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room down to about 290 kbit/s (down to 250
while unit 4's 0.61 MB was the largest).""",
"""November, is 0.74 MB as a host sends it since 13 December (0.72 before), 14.9 s at 400 kbit/s, the slowest line
measured (there unit 1's, 0.45 MB, was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room
down to about 300 kbit/s (down to 290 while unit 5's file was 0.72 MB, down to 250 while unit 4's 0.61 MB was the
largest).""")

bad = [(o[:70], s.count(o)) for o, n, c in E if s.count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
for o, n, c in E: s = s.replace(o, n)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print(len(E), 'passages of', p, 'rewritten')
