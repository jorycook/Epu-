# the notes after the week tests' clips, second part: the section of 13 December, the bullet of «How to make the
# clips again», and two quotations of the first part set right against mp3-heard.json
import io, sys
p = 'sound/VOICE.md'
s = io.open(p, encoding='utf-8').read()
E = []
def rep(old, new, count=1):
    E.append((old, new, count))

# two quotations of 4(b), as mp3-heard.json has them
rep("""  - «Moõguipa reju, Juan?» (`a1u02t.19`, on its third seed): «moo guipa reju hua» in the three hearings. The answer
    turns on *-gui* and *reju* («Aju Paraguaýgui.»), both there; the nasal vowel is not written, and a recogniser is
    no judge of one.""",
"""  - «Moõguipa reju, Juan?» (`a1u02t.19`, on its third seed): «moo guipa reju hua» twice, «moo guipa reju huaa»
    once. The answer turns on *-gui* and *reju* («Aju Paraguaýgui.»), both there; the nasal vowel is not written,
    and a recogniser is no judge of one.""")
rep("""  - «Ndépa chokokue, Juan?» (`a1u03t.19`): «ndéipa chukokue hu an» in the three hearings. The answer turns on *nde*""",
"""  - «Ndépa chokokue, Juan?» (`a1u03t.19`): «ndéipa chukokue hu an» twice, «ndéipa chukokue ho an» once. The answer turns on *nde*""")

# the section of 13 December, the last part of «What was measured»
rep("""were taken on units 1 to 4 and were not taken for unit 5's sound steps: the model is the same. Whether its «aiko»
is one syllable and its «moõ» two, which is what days 1 and 4 teach, no measure here says. Nobody listened.

## Each sound the course teaches
""",
"""were taken on units 1 to 4 and were not taken for unit 5's sound steps: the model is the same. Whether its «aiko»
is one syllable and its «moõ» two, which is what days 1 and 4 teach, no measure here says. Nobody listened.

**13 December: the week tests' heard questions.** Since that day questions 18 to 20 of each week test are heard
(«Escucha»: one line of one speaker, played at most twice, and three replies to choose from; a learner who cannot
listen reads the line, and the result says how many were read). Their fifteen lines were given clips with the line of
«How to make the clips again» as it stands. The machine had been set up anew since 22 November (four shared CPUs,
three threads; `takes.json` has the libraries): before the run all 568 takes were said again from `takes.json` into
a scratch folder (`--takes`), and all 568 were the clips of the folder, sample for sample.

*One line changed for the voice, before the run.* Unit 5's question 18 was «Mba'éichapa reiko, che rajy?», a father
to his daughter, answered «Aiko porã.» Twelve takes of it were said and heard on trial (`--tries 12`), and both
recognisers wrote «che raje» in all twelve. It is the voice's way with the word where a line ends: of the clips that
were there, the large recogniser writes «raje» in the card «che rajy» and in «Ha'e che rajy.», and both write «rajy»
in «Che rajy mbarakaja.», where the line goes on. Given to the voice as *rajý*, the line came back «raje» from the
large recogniser in three takes of six, and with the greeting wrong for both in the other three («raiko»,
«mbaréichapa»). With a name in the word's place («…, Ana?») the independent recogniser wrote «áma», «áña» and «áma»
in three takes. With the address first, «Che rajy, mba'éichapa reiko?», both write every letter at the second take
and in the three hearings of its MP3. The content has the line so now («Mi hija, ¿cómo andás?»); the question on the
screen and its three replies are as they were. The corpus has neither order whole, so the line stands on the
teacher's list (`notes/REVIEW-NEEDED.md`, unit 5, «Composed sentences»), and with a person's recording it can go
back to the order it had.

*The run.* The list grew from 931 rows to 961: each question is two rows, its line (`a1u01t.18.l0`) and the key the
screen asks for (`a1u01t.18`), a clip put together from that line. Two of the fifteen lines are a lesson's own
recording («Mba'épa rejapo, Vicente?», `a1u02d1.r1.l1`; «Mba'éichapa héra ne memby?», `a1u04d1.r1.l6`), so the
recordings went from 637 to 650 (F 536, M 85, N 29; the 55 slow takes as before). `--verify --changed` said 13 clips
(F 8, M 5; 18.7 s of audio as they stand now) and kept the 568 it had, in a minute and a half. `make-sound.mjs`
wrote the five units' files anew and left the exam's, the placement check's and Hablar's byte for byte as they were
(six and a half minutes). `hear-sound.py` heard the 15 new lines three ways with both recognisers and said one of
them again, which made unit 5's file once more. The whole line took 17 minutes 29 seconds.

*Under the rule for tests.* A heard question of a test measures the learner, so each of the fifteen was read against
4(b) of «What must stay without audio», from the three hearings of its MP3. Three were said again.

- «Mba'e aravópa oho mbo'ehaópe ne membykuéra?» (`a1u05t.19`), by the ear's test itself. *mbo'ehaópe* is one of the
  five words `sound/silent.json` names as flaws of the voice, so the test watches it in every line; here both
  recognisers wrote «mbo'ehaupe» or «mbo'eha upe» in two hearings or more. The tool tried eleven seeds and kept the
  eleventh, the first that leaves no doubt in any hearing: «mbo'eha ope» and «mbo'ehao pene memby kuéra», every
  letter of the line from both.
- «Oĩpa mandi'o?» (`a1u01t.20`), by hand. Of the MP3 of the take that `--verify` kept, both wrote «mande'o» or
  «mandei'o» in two hearings of three. The ear's test says a line of a listening item again for a flawed word,
  never for its letters alone: that is a person's decision. Twelve seeds were made in a scratch folder, each as the
  line makes a clip, and heard as the app would play it (the first of them gave the same hearings as the take in
  the folder, letter for letter). Both write every letter in all six hearings with the sixth, the seventh and the
  eleventh. The sixth is in the folder (`--only a1u01t.20.l0 --redo --seed 39595 --tries 1`: 7919 times the number
  of the try, counted from 0).
- «Moõguipa reju, Juan?» (`a1u02t.19`), the same way. Its take, the second of three, came back «moóguipa rejuhua»
  and «moõguipaveju juan» from its MP3, wrong for both in two hearings. Of twelve seeds the large recogniser writes
  every letter in the three hearings with the third, the sixth and the twelfth; the independent one writes the name
  whole in one hearing of the 36 («hua», «huaa», «hu aa» in the others). The third is in the folder (`--seed
  15838`).

After the two, the whole line again: nothing to say, 581 takes kept, `gn-sound-a1-u01.js` and `gn-sound-a1-u02.js`
anew, the other six files as they were, two lines heard (7 minutes 17 seconds with the two takes). What each
recogniser wrote of the fifteen as they ship, and why each stays, is under 4(b). None of the fifteen is heard wrong
by the rule of the ear's test (wrong letters for both in two hearings of three or more); in six the independent
recogniser alone writes wrong letters in two hearings or more, four of them lines that end in «Juan».

*The files, as they are now.*

| File | Size | Clips | Keys that point at a clip of the file | Audio |
|---|---|---|---|---|
| `gn-sound-a1-u01.js` | 753,021 bytes (455,839 gzipped) | 81 | 7 | 130.2 s |
| `gn-sound-a1-u02.js` | 927,081 (571,837) | 85 | 19 | 162.1 s |
| `gn-sound-a1-u03.js` | 850,617 (521,443) | 85 | 20 | 147.7 s |
| `gn-sound-a1-u04.js` | 1,030,839 (636,354) | 97 | 14 | 179.9 s |
| `gn-sound-a1-u05.js` | 1,185,977 (743,130) | 110 | 18 | 207.3 s |
| `gn-sound-a1-x.js`, the level exam | 93,912 (57,465) | 3 (two items and the test tone) | 0 | 17.0 s |
| `gn-sound-pl.js`, the placement check | 46,137 (29,835) | 2 | 0 | 8.3 s |
| `gn-sound-sp.js`, Hablar | 80,647 (47,458) | 14 | 0 | 13.1 s |
| all eight | 4,968,231 bytes (3,063,361) | 477 | 78 | 865.6 s, 14.4 minutes |

Each unit's file has three clips more, and the last three files are byte for byte those of 22 November. By the
tool's account, as the clips ship (each decoded from its MP3): the 381 clips of one recording are at −16.0 LUFS at
the median, from −17.8 to −15.8, and the 169 lines of the 62 clips put together at −16.0, from −17.7 to −15.9; no
true peak is over −1.5 dBTP. Unit 5's file, the largest, is 0.74 MB as a server sends it (0.72 before): 14.9 s on a
line of 400 kbit/s, inside the 20 seconds a control waits for a file.

*Which keys have no clip now.* The list has 961 keys. 620 are keys a screen can ask for, and 555 of them have a
clip: the 540 of 22 November and the fifteen questions. The other 65 are silent, the same 65: the 45 by the rule, 3
left out by ear and 17 clips that cannot be put together because a line of theirs is out. The remaining 341 keys are
ones no screen asks for: 236 lines, fifteen of them the questions' own, and the 105 words of sound pairs that do not
play. In all 119 of the 961 rows have no clip: 69 by the rule, 33 left out by `--verify` and the 17 that cannot be
put together. 581 clips are in `sound/A1/voz` (13.7 MB) and 71 in its `left-out/` (1.7 MB).

*The whole set, heard.* The 581 clips that stay, by the take that was kept:

| | Independent: CER, with the right letters | Large |
|---|---|---|
| 223 single words | 5.8 %, 190 | 4.7 %, 208 |
| 298 lines of two words or more | 9.1 %, 189 | 3.3 %, 255 |
| of them the woman's, 248 | 8.7 %, 170 | 3.1 %, 217 |
| of them the man's, 50 | 10.8 %, 19 | 4.1 %, 38 |
| 26 Guarani slow takes | 8.4 %, 16 | 3.5 %, 20 |
| 34 Spanish lines (29 the narrator's) | not judged | 1.4 %, 27 |

The counts of right letters are the tool's own here: a name that a recogniser writes the Spanish way («juan» where
the voice was given «huan») is right, as it is when a take is chosen. The table of 22 November held the large
recogniser to the respelling alone, which put seven lines with a name on the wrong side: by today's count its 235
lines are 242, and the woman's 202 are 209. All thirteen new takes are among the large recogniser's 255, six among
the independent one's 189. Of the 554 clips at the normal rate, 325 have their first take, 151 the second, 76 the
third and 2 a later one (the three said again with a seed of their own count as first takes: the folder records the
seed, not the tries before it). As the app plays them: 550 lines in 477 clips; none of the 251 clips of one or two
words is heard wrong by the rule, and 29 of the 511 Guarani lines are, the same 29 as on 22 November. The table for
a listener has them.

*What was not measured.* The pitch of the five lines the man says was not compared with a woman's line: each of
these clips is one speaker alone. Whether two plays are enough to catch a line of a second and a half, which is what
the learner gets, no recogniser says. Nobody listened.

## Each sound the course teaches
""")

rep("""  and `git status` is as before. 5 minutes 54 seconds, all but a few of them `make-sound.mjs`. One thing to know: a
  run with `--only` writes `tts-report.json` for the rows it was given, and the next run of the whole line writes it
  whole again, so the file changes once after such a run and not after that.
""",
"""  and `git status` is as before. 5 minutes 54 seconds, all but a few of them `make-sound.mjs`. One thing to know: a
  run with `--only` writes `tts-report.json` for the rows it was given, and the next run of the whole line writes it
  whole again, so the file changes once after such a run and not after that.
- **Tried on 13 December, after the week tests' clips were in.** *Nothing changed*, the line as it stands above, in
  the repository: no clip said, no line heard, no model loaded, all eight sound files «as they were» and
  `mp3-heard.json` «as it was»; of the 727 files of `sound/` and `project/` not one differs afterwards, by checksum,
  and `git status` is as before. 6 minutes 52 seconds, all but a few of them `make-sound.mjs`.
- **A line of a test, said again by hand.** The ear's test does not say a line of a listening item again for its
  letters alone («13 December: the week tests' heard questions» has the two cases). To choose a take by what ships,
  make each candidate in a scratch folder as the line makes a clip, hear it as the app would play it, and put the
  chosen one in the folder under its seed; then run the whole line once more.

  ```
  # mini.json: a copy of sound/A1/manifest.json whose "clips" are only the line's row and the key put together from it
  python3 tools/make-tts.py --manifest mini.json --out /tmp/try3 --seed $((7919*3))          # the fourth seed of each row
  node tools/make-sound.mjs /tmp/try3 --manifest /tmp/try3/manifest.json --out /tmp/try3/project --kind synthetic
  python3 tools/hear-sound.py /tmp/try3 --project /tmp/try3/project --check --save        # what both wrote, three ways: /tmp/try3/mp3-heard.json
  python3 tools/make-tts.py --out sound/A1/voz --verify --only a1u02t.19.l0 --redo --seed $((7919*2)) --tries 1
  ```

  On 13 December the candidates that had the seeds of the two takes in the folder gave those takes' hearings,
  letter for letter: a scratch folder tells what the repository's files would say. The twelve seeds of the two lines
  took 4 minutes 38 seconds.
""")

bad = [(o[:70], s.count(o)) for o, n, c in E if s.count(o) != c]
if bad:
    for b in bad: print('ANCHOR', b)
    sys.exit(1)
for o, n, c in E: s = s.replace(o, n)
io.open(p, 'w', encoding='utf-8', newline='').write(s)
print(len(E), 'passages of', p, 'rewritten')
