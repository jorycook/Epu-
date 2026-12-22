**22 December: unit 6.** Unit 6, «Ayer y mañana», was written on 21 December, and its clips were made the next day with
the line of «How to make the clips again» as it stands, on the machine of 13 December (four shared CPUs, three threads;
`takes.json` has the libraries).

*Before a clip was said.* The plan of units 6 to 8 had been put to the voice on 13 December, and what came of it was in
the unit before a take was made. Day 5's sound step named *guata*, which the voice says «guasa» when the word stands
alone; it names *gueteri* now, the day's own new word (`content/levels.json`; the reason is on the teacher's list). Two
examples of day 5 are written only: «Che sy oúta okaru ko domingo.» and the exchange «Mba'épa rejapóta ko sábado?» /
«Aháta ajogua so'o. Ko domingo jajapóta so'o mbichy.» say «sábado» and «domingo», whose d the voice does not say, and
the days of the week stay in Spanish (unit 5's ruling). Their three rows were named in `sound/silent.json` by rule, so
they were never said and, unlike every other recording that stays silent, have no clip in `left-out/`: a listener cannot
be asked about a take that would need a respelling nobody chose. They are in no phrase of a «Decir» round, no mission,
no listening line and no heard line of the test. `sound/silent.json` also has the unit's "forms", below.
`sound/respell.json` did not change: the names and the one Spanish word that is said (*jueves*) were there.

*The run.* The list grew from 959 rows to 1147 (783 recordings: F 652, M 98, N 33; 63 of them slow takes). `--verify
--changed` said 130 clips (F 112, M 14, N 4; eight of them slow takes) and kept the 581 it had, in 13 minutes 38
seconds. The machine was restarted while `make-sound.mjs` was encoding; the 130 takes, `takes.json` and the report were
whole in the folder and no sound file had been written, so the line was simply run again, and it said nothing.
`make-sound.mjs` wrote one new file, `gn-sound-a1-u06.js`, and left the other eight byte for byte as they were (9
minutes 20 seconds). `hear-sound.py` heard the 118 lines whose MP3 was new, three ways with both recognisers, in 9
minutes 34 seconds, and found nothing to say again and nothing to silence.

*What `--verify` left out, and a second run.* Two words were heard with wrong letters by both recognisers in the best of
three takes, and two slow takes were heard worse than their lines. *aháta* said alone came back «ahasa» and «aháza»: the
t of the future heard as an s, as in *guata* on 13 December. *vy'a guasu*, a word of day 5's scene, came back
«my'aguasu» and «mby'a guasu». Both were given a second run with other seeds (`--only … --redo --seed 7919 --tries 6`),
and both came back the same («ahasa» and «aháza» at the third of six takes; «mby'aguasu» and «mby'a guasu»). They stay
out, by ear, and wait in `left-out/`; neither is named in `sound/silent.json`. *aháta* alone is the word of three sound
pairs (aha / aháta on day 1 and on the review day, aháta / ahákuri on day 2), and in each the lesson plays the other
word, so no screen asks for it: nothing a learner hears is missing. In a sentence both recognisers write the word:
*aháta* is in seven lines that play, and each of the two writes its letters in every hearing of the seven. *vy'a guasu*
is silent on its card. *ahákuri*, the word that plays of the pair aháta / ahákuri, is the ninth row of a sound pair with
a mark no recogniser writes («ahakuri» from both; the others are *kái*, *óga* and *che angirũme*); the pair does not
turn on the acute, which both of its words carry. The two slow takes are `a1u06d2.r1.l2.slow` and `a1u06d4.r1.l2.slow`,
so neither listening lesson of the unit has a slower version.

*A listening lesson, said again by hand.* A line of a listening item is a person's decision («What must stay without
audio», 4(b), has the rule and what each recogniser wrote). Day 4's lesson, «¿Quién va a ir a la casa de quién?», turns
on its last line, «Upévare che aháta nde rógape.», and in the take the run kept both recognisers wrote an r before the
verb in every hearing of the MP3 («che raháta», «he'rahata»). The lesson's six lines and its key were put in a scratch
list with an example and two dialogues of Teach whose lines were also heard wrong (eleven recordings), and eight seeds
of it were made and heard as the app would play them, in seventeen minutes. The first seed made the folder's takes
again, to the hundredth of a second, and they were heard as the folder's had been («che raháta», «ko'ẽrõnda mo'ãi», «a a
la mañana»). With the fourth, the large recogniser writes the last line, the man's first line and the narrator's opening
with every letter in the three hearings, and those three takes are in the folder (`--seed 23757`, 7919 times the number
of the try, counted from 0). The line run once more wrote `gn-sound-a1-u06.js` anew, left the other eight files as they
were and heard the lesson's six lines (11 minutes). The slow takes of the two Guarani lines were then said again from
the new seed (`--only a1u06d4.r1.l1.slow a1u06d4.r1.l4.slow --redo`): a slow take is its line's take said more slowly,
and the command before had not named them. The woman's stays. The man's is heard worse than its line by the independent
recogniser («koẽro ndahamo'ãinde rógape ánamba'apóta», two letters off against none) and went to `left-out/`, the third
slow take of the unit there. No screen plays either of them: the lesson has no slower version. Nothing else of the trial
was taken. *ndoumo'ãi* is «ndomo'ãi» or «ndoomo'ãi» for both recognisers in all eight seeds of «Ndoumo'ãi. Omba'apóta.»;
in «Che sy ndoumo'ãi ko'ẽrõ.» the large one writes the word whole in two seeds, the third and the sixth, and the
independent one in the sixth alone, and in both of those seeds *ko'ẽrõ* comes back «ko'ẽvo». The man's «Ko'ẽrõ jajapóta
so'o mbichy. Rejútapa?» is «jejapóta» for both in three seeds and «ojejapóta» in one; in the four where the large
recogniser writes *jajapóta* it writes «su'o» or «mbiche» after it. They play as they were made and are on the
listener's list.

*The examples and their lessons.* `sound/silent.json` lists 43 lines of unit 6's examples under "forms", for 40 of its
50 examples: for every one the line as its lesson says it must not be said, 156 wrong lines in all (*aha* and *ohóta*
for *aháta*, *aháta* and *ohókuri* for *ahákuri*, *ndahái* and *ndahamo'ã* for *ndahamo'ãi*, *ndajumo'ãi* for
*ndoumo'ãi*, «Rejúpata» for «Rejútapa»), and for 15 a word whose stress the lesson marks (*aháta*, *akarúta*, *ajúta*,
*rehótapa*, *oúta*, *ahákuri*, *oúkuri*, *ohókuri* among them: days 1 and 2). No clip is nearer to a wrong line than to
its own in two hearings of three, and each marked acute is written by a recogniser in two hearings of three or more. The
other ten examples have no entry: eight of day 3 turn on a whole word or on the order of the words, and two are the
written ones.

*Two speakers.* Unit 6 has 11 exchanges of a man's line and a woman's. By the tool's pitch tracker the man's line is
lower by 1.3 to 5.3 semitones in ten of them. In one it is the higher: «Ko'ẽrõ jajapóta so'o mbichy. Rejútapa?» at 136
Hz before the woman's «Ajúta. Aguyje!» at 124. The answer was cut after a pause, and it came out between 120 and 125 Hz
in seven of the trial's eight seeds (the other, at 137 Hz, is heard wrong by both recognisers): it is the model's way
with these two words, which the tool does not move, being fewer than three. The rule that would place a short answer by
the line before it is still not written. The review's second tracker was not run on these files.

*The files, as they are now.*

| File | Size | Clips | Keys that point at a clip of the file | Audio |
|---|---|---|---|---|
| `gn-sound-a1-u01.js` | 753,021 bytes (455,839 gzipped) | 81 | 7 | 130.2 s |
| `gn-sound-a1-u02.js` | 927,081 (571,837) | 85 | 19 | 162.1 s |
| `gn-sound-a1-u03.js` | 850,617 (521,443) | 85 | 20 | 147.7 s |
| `gn-sound-a1-u04.js` | 1,030,839 (636,354) | 97 | 14 | 179.9 s |
| `gn-sound-a1-u05.js` | 1,169,443 (733,538) | 110 | 18 | 204.2 s |
| `gn-sound-a1-u06.js` | 1,220,155 (770,831) | 104 | 16 | 214.5 s |
| `gn-sound-a1-x.js`, the level exam | 93,912 (57,465) | 3 (two items and the test tone) | 0 | 17.0 s |
| `gn-sound-pl.js`, the placement check | 46,137 (29,835) | 2 | 0 | 8.3 s |
| `gn-sound-sp.js`, Hablar | 80,647 (47,458) | 14 | 0 | 13.1 s |
| all nine | 6,171,852 bytes (3,824,600) | 581 | 94 | 1077.0 s, 18.0 minutes |

Unit 6's file is the largest now: ten of its examples are dialogues and each of its two listening lessons has six lines.
It is 0.77 MB as a server sends it: 15.4 s on a line of 400 kbit/s, inside the 20 seconds a control waits for a file,
which cover a line down to about 310 kbit/s (290 while unit 5's was the largest). By the tool's account, as the clips
ship (each decoded from its MP3): the 467 clips of one recording are at −16.0 LUFS at the median, from −17.8 to −15.8,
and the 200 lines of the 75 clips put together at −16.0, from −17.7 to −15.7; no clip peaks over −1.5 dBTP, which
`make-sound.mjs` takes on each clip's MP3 decoded again.

*Which keys have no clip now.* The list has 1147 keys. 745 are keys a screen can ask for, and 675 of them have a clip:
the 555 of 13 December and 120 of unit 6's 125. The other 70 are silent: 46 by the rule (the 45, and the written example
of one line), 4 left out by ear (unit 5's three and *vy'a guasu*) and 20 clips that cannot be put together because a
line of theirs is out (the 17, the written dialogue, and the slower versions of unit 6's two listening lessons). The
remaining 402 keys are ones no screen asks for: 277 lines and the 125 words of sound pairs that do not play. In all 132
of the 1147 rows have no clip: 72 by the rule, 40 left out by `--verify` (11 short clips by ear, 29 slow takes) and the
20 that cannot be put together. 706 clips are in `sound/A1/voz` (17.2 MB: 590 in the woman's voice, 83 in the man's and
the narrator's 33) and 76 in its `left-out/` (1.9 MB).

*The whole set, heard.* The 706 clips that stay, by the take that was kept:

| | Independent: CER, with the right letters | Large |
|---|---|---|
| 268 single words | 5.4 %, 233 | 4.7 %, 251 |
| 369 lines of two words or more | 9.1 %, 237 | 3.5 %, 310 |
| of them the woman's, 310 | 8.7 %, 213 | 3.2 %, 267 |
| of them the man's, 59 | 11.4 %, 24 | 5.0 %, 43 |
| 31 Guarani slow takes | 9.3 %, 19 | 3.7 %, 25 |
| 38 Spanish lines (33 the narrator's) | not judged | 1.3 %, 31 |

Unit 6's own 125: its 45 single words score 3.6 % and 4.6 % (43 with the right letters for each recogniser), its 71
lines 9.4 % and 4.4 % (48 and 55), its five slow takes 12.3 % and 4.6 %, and the large recogniser writes all four of the
narrator's lines. Of the 674 clips at the normal rate, 392 have their first take, 184 the second, 96 the third and 2 a
later one (a line said again with a seed of its own counts as a first take: the folder records the seed, not the tries
before it); of unit 6's 120, 67, 33 and 20. As the app plays them: 667 lines in 581 clips; none of the 303 clips of one
or two words is heard wrong by the rule, and 43 of the 624 Guarani lines are (41 recordings). 14 of the 43 are unit 6's,
against 8 of unit 5's and 7 of unit 4's: eight lines of its dialogues, five examples of one line and one line of a
listening lesson, «Ha ko jueves?». What goes wrong in them is short to list: *ndoumo'ãi* without its u (two lines),
*jueves* with an r or a b for its v (three), «Ka'akupépe» without its puso after *aháta* and *jaháta* (two), *ko'ẽrõ* at
the end of the man's questions (two), «Ana» at the end of a question («rejapo'áma»), the man's *jajapóta*, and three
lines with a slip of their own: «ajohuche» and «angerũme» in «Ko pyhareve ajuhu che angirũme távape.», *ka'aru* without
its puso in «Kuehe ka'aru amba'apo kokuépe.», the name and «mbo'ehaúpe» in «Tania ndohomo'ãi mbo'ehaópe: hasy.» The
table for a listener has them, and item 22 there says what to hear first.

*Unit 6 in the app.* 120 of the 125 keys of unit 6 that a screen can ask for have a clip: 48 of its 50 examples, nine of
them dialogues; both listening lessons, without their slower versions; 47 of the 48 words of the scenes (all but *vy'a
guasu*); the word that plays of each of the 20 pairs of its sound steps; and the three heard questions of its test. No
pair of unit 6 differs by a nasal vowel alone, so the nasal rule names none.

*What was not measured.* The measures of «Each sound the course teaches» (formants, gaps, levels, the stress) were taken
on units 1 to 4 and were not taken for unit 6's sound steps: the model is the same. Whether the stress stays where it
was when -ta and kuri are added, which is what days 1 and 2 teach and the recognisers' acutes only suggest, and whether
the g of *gueteri* is soft, no measure here says. The trial was stopped at eight seeds of the twelve it was set up for,
when the lesson's lines had a take. Nobody listened.
