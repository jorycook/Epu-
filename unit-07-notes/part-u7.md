**27 December: unit 7, and the first clips cut at the onset.** Unit 7, «En el mercado y en la mesa», was written on 27
December and its clips were made the same day, with the line of «How to make the clips again» as it stands and on the
machine of 13 December (four shared CPUs, three threads; `takes.json` has the libraries). It was the first run of the
tool with the onset cut in it («The onset cut (December 2026)», under «How a clip is said»): a line of one or two words
that opens with v, g, r or s is cut at the onset of its own first sound first and after a pause second, and has up to
five takes.

*Before a clip was said.* The plan of units 6 to 8 had been put to the voice on 13 December. Day 2's example «Aipota
mokõi kílo mandi'o.» is written only, and the card of *kílo* has no audio: the voice has no dependable l («How the text
is prepared»), and the word is in no phrase of a «Decir» round, no mission, no listening line, no heard line of the
test, no pair and no word to spell. Both rows were named in `sound/silent.json` by rule before a take was made, so they
were never said and have no clip in `left-out/`, like unit 6's written examples. The l of *ovale* is said all the same:
«Mboýpa ovale…?» is what day 2 teaches, and units 1 and 4 say it already. `sound/silent.json` also has the unit's
"forms", below. `sound/respell.json` got one entry, *guampa*, as it is written: the tool stops at a word with two
consonants in a row until the word is listed.

*The run.* The list grew from 1147 rows to 1331 (905 recordings: F 756, M 112, N 37; 70 of them slow takes). `--verify
--changed` said 121 clips (F 103, M 14, N 4; seven of them slow takes), kept the 704 it had and passed two takes on
without saying them again, in 36 minutes 37 seconds. The two are «Mba'épa reipota?» and «Rejútapa ko'ẽrõ?» in the man's
voice, until then the heard lines of the tests of units 1 and 6 (`a1u01t.19.l0`, `a1u06t.20.l0`): a week test's lines
come last in the list, two dialogues of unit 7 open with the same lines, and a take belongs to a text, so the recording
is listed under the dialogues' keys now (`a1u07d2.p1.x4.l0`, `a1u07d4.p1.x4.l0`) and the tests play the same sound as
before. Thirteen takes were cut at the onset. `make-sound.mjs` wrote one new file, `gn-sound-a1-u07.js`,
and left the other nine byte for byte as they were (8 minutes 59 seconds).

*What `--verify` left out.* Five short clips that both recognisers heard with wrong letters in the best of their takes,
and two slow takes. *kurusu* came back «purusu» from both; it is the word that plays of a pair of day 1's sound step
(sapatu / kurusu), so the pair's other word went with it, as the tool's rule for pairs has it, and *sapatu* keeps the
clip it has as a word of day 3's scene. *hũ*, a word of day 3's scene, came back «yu» and «ku», and *ha'eño*, of day
4's, «ha 'eiño» and «ha'ino». «Tania ndive», the word that plays of a
pair of day 4 (Tania ndive / hendive), came back «tañi'andive» and «táñi andive»; *hendive* keeps its clip as a word of
the scene. *aháta*, which waits in `left-out/` since unit 6 because no screen played it, is the word that plays of the
pair aháta / ahase on day 3 and on the review day, so it was said again under unit 7's key: «ahasa» and «aháza», as on
22 December. For these four pairs the Words step shows the pair's words to read, as it does wherever the word that
plays has no clip. The two slow takes are the man's and the woman's long lines of day 4's listening lesson
(`a1u07d4.r1.l1.slow`, `.l4.slow`), so that lesson has no slower version; day 2's has one, the second of the course's
eighteen lessons that does.

*The ear's test on what ships.* `hear-sound.py` heard the 118 lines whose MP3 was new, three ways with both
recognisers, in 16 minutes 45 seconds, and two short clips failed its rule. *vosa*, cut at the onset, was «yosa» and
«kosa» for the independent recogniser and «vosa», «bosa», «bosa» for the large one; it was said again with twelve
seeds, no take passed, and it is silent by key now, with what was heard (`sound/silent.json`). The example «Rejútapa
chendive?» had a t for its r in both («teju tapa chendive», «tejútapa che ndive»); the sixth seed is in the folder, cut
at the onset like the first, and both write the r in the three hearings.

*Four words of earlier units get a clip.* With the tool as it is now, the short clips that had stayed silent by ear
were said again, and so were the words of the list of texts in `sound/silent.json` that the tool's test of 27 December
had found better at the onset (`--cut onset` with `--only` says a named short line that opens with ñ, m, n, h or ch
that way). *vy'a guasu* (unit 6, «my'aguasu» and «mby'a guasu» after a pause) is «Vy'aguasu.» and «vy'a guasu» at the
onset, the tool's first cut for a v. *ndaipotái* (unit 5, «ndaipotáe» in two runs) is written letter for letter by
both. *hi'ag̃ui* (unit 5, «he'angui» and «hi'angui») is «hi'agui» for the independent recogniser, which has no g̃, and
«hiagui», without the puso, for the large one; its row of the review day shares the take. *ñemuhára* (unit 3), which
every take cut after a pause had as «ñemohára», was written letter for letter by both recognisers in five seeds of
five in a scratch folder; it was taken off the list of texts and said. The example «Che ru chokokue ha che sy
ñemuhára.» stays silent by its key: inside the sentence the voice still says «ñemohára». The four clips passed the
ear's test on their MP3. The other words of that list stay on it: *chero'y* (at the onset the independent recogniser
writes it in four takes of six and the large one in two, where neither did after a pause: better, and not yet
dependable), *ñúme* («Jume» for the independent recogniser in six takes of six), *roho* and *roju* (no take of three
with the right letters for the independent one), *angirũ* and *chemandu'a* (one take of six).

*One clip is quieter than the rest.* *sapatu* ships at −18.9 LUFS, 2.9 LU under the target and the only clip or line
of the 788 more than 2 LU from it. It is cut at the onset; both recognisers write it; its vowels are at the ceiling
already, so the level cannot bring it up without bringing a peak down by more than the 3 dB the tool allows itself
(«The onset cut» has the measure: a clip that begins with its own s or g has less to sound with). The same seed cut
after a pause would ship at −16.3 LUFS, and there the independent recogniser writes «Ssapatu» in three seeds of
three. It stays as it is, and a listener is asked whether it sounds faint. «Jaha távape!», the woman's line that
opens a dialogue of day 3, shipped at −18.0 LUFS as a line of its clip; it was said again with its next seed (`--only
a1u07d3.p2.x4.l0 --redo --seed 7919 --tries 1`) and ships at −16.6.

*«ndivépa», with its accent.* Until that day the unit wrote «Máva ndivepa?», as six lines of the texts the course was
built from have it. The course's own rule gives «ndivépa» (unit 1 day 5 and unit 3 day 5: a suffix without stress,
-pa among them, leaves the stress on the stem, which takes the acute when the stressed vowel is no longer the last;
the same texts write *pevépa* 57 times and never «pevepa»). The unit writes «ndivépa» since, a teacher is asked which
is right (`notes/REVIEW-NEEDED.md`), and the six recordings with the word were said again: two examples, the card,
the man's line of day 4's lesson with its slow take, and the test's heard line. With the acute the large recogniser
writes «máva ndivépa» in the five that stay (the slow take is left out, as it was).

*A test's line and two lines of the listening lessons, said again by hand.* A line of a listening item or of a test is
a person's decision («What must stay without audio», 4(b), has the rule and the reading of each). After the run three
of unit 7's were heard wrong from their MP3: the test's «Máva ndivépa oiko Tania?» («oikóta ñiva», «oikóta ñia»: the
name run into the verb), the question of day 2's lesson, «Mboýpa ovale pe pira?» («ováveẽ», «ovave»), and the
narrator's opening of day 4's, whose first word a recogniser lost in two hearings («teléfono santiago…»). The two
lessons' lines, their keys and the test's line were put in a scratch list (thirteen recordings), and eight seeds of it
were made and heard as the app would play them, in thirteen minutes. For the test's line the eighth seed has the name
apart for the large recogniser in the three hearings («máva ndivépa oiko tania») and «oikótania» for the independent
one; five of the eight seeds are heard wrong by the rule, the run's take among them. For «Mboýpa ovale pe pira?» the large recogniser writes
«mboýpa ovalépe pira», with its l, in every hearing of the fourth seed and of the eighth; the fourth has an l for the
independent one too, but its slow take is heard worse than its line (a scratch run with `--verify`), which would have
taken the lesson's slower version, and the eighth's slow take stays. For the narrator's line the sixth seed is whole in
two hearings of three. Those takes are in the folder (`--only a1u07t.19.l0 a1u07d2.r1.l1 a1u07d2.r1.l1.slow --redo
--seed 55433 --tries 1`, and `--only a1u07d4.r1.l0 --redo --seed 39595 --tries 1`; 7919 times the number of the try,
counted from 0), and the line run once more heard them as the trial had. One thing was left as it was made. The answer
of day 2's lesson turns on «Ko pira hepyeterei!»; the take in the folder is written letter for letter by the
independent recogniser and as «hepyetevei» by the large one, in the three hearings, and two seeds of the trial are
written whole by both. With either of them the slow take is heard worse than the line («hepyetéi»; «kopita»), and the
lesson would lose its slower version for one letter of one recogniser. In that slower version the man's «Ndahepýi! Ko
pira ituicha.» is now heard wrong by the rule («ndahetýi» for the large recogniser in two hearings, the k of *ko* gone
for the other); the answer does not turn on it.

*Which cut first, decided.* The tool tries the onset first for v, g, r and s. Whether the cut after a pause should go
first instead was read off the takes the test's and the repair's reports already hold of 113 rows (`order-sim.py` in
`sound/trials/onset/`, which applies the tool's own rules to them and runs no voice; the tuned list was said with
three seeds, which makes 195 runs of a row). For every letter and in every group as many rows are left out, as many
are written by both recognisers and as many by one, whichever cut goes first, but for one run of a row, which ends
better with the onset first («roju mbo'ehaógui»); and the onset first says fewer takes (418 against 442 on the tuned
list). So the order stays. The simulation cannot follow the other order to its end in 84 of the 195 runs, which would
have asked for a take no report holds; its answer for those is the best of the takes that are there. Three things are left for a later round,
none of them a fault: the tool ranks two takes by the sum of their error rates and breaks a tie by how many
recognisers write wrong letters, and ranking by the wrong letters first would change 9 of the 782 rows of the folder
as it was; a pair's two words can come out with different cuts; and a slow take is measured from its own cut.

*The examples and their lessons.* `sound/silent.json` lists 43 lines of unit 7's examples under "forms", for 40 of
its 50 examples: for every one the line as its lesson says it must not be said, 160 wrong lines in all (*oĩ* for
*ndaipóri*, *hepy* for *ndahepýi*, *aha* and *aháta* for *ahase*, *ndahái* for *ndahaséi*, «che ndive» for *chendive*,
*ha'u* for *ho'u*), and for eight a word whose stress the lesson marks (*ndahaséi*, *ndahepýi*, *ndohoséi*, *opáma*,
*re'usépa*). No clip is nearer to a wrong line than to its own in two hearings of three, and each marked acute is
written by a recogniser in two hearings of three or more: the ear's test raised neither.

*Two speakers.* Unit 7 has 16 exchanges of a man's line and a woman's. By the tool's pitch tracker the man's line is
lower by a semitone or more in nine, less than a semitone lower in two and the higher one in five. In four of those
five the woman's line has one or two words, which the tool does not move: «Ahase távape.» at 123 Hz after the man's
question at 132, «Jaha távape!» at 107 before his «Ndahaséi. Chekane'õ.» at 129, «Ha'use. Heterei!» at 114 after his
question at 127, and «Jaterere!» at 118 before his «Jaha. Oĩpa y ho'ysã?» at 126. In the fifth the short line is the
man's: «Diez mil.» at 140 Hz, unit 1's recording, before «Ko pira hepyeterei!» at 134. And in day 4's lesson the man's «Ha Rosa?» is at 107 Hz between two
lines of the woman's at 148 and 151, 5.6 and 6.0 semitones under them, where his other line of the lesson is 2.1
under. The rule that would place a short line by the lines around it is still not written. The review's second
tracker was not run on these files.

*The files, as they are now.*

| File | Size | Clips | Keys that point at a clip of the file | Audio |
|---|---|---|---|---|
| `gn-sound-a1-u01.js` | 753,021 bytes (455,839 gzipped) | 81 | 7 | 130.2 s |
| `gn-sound-a1-u02.js` | 927,081 (571,837) | 85 | 19 | 162.1 s |
| `gn-sound-a1-u03.js` | 856,642 (524,955) | 86 | 20 | 148.7 s |
| `gn-sound-a1-u04.js` | 1,030,839 (636,354) | 97 | 14 | 179.9 s |
| `gn-sound-a1-u05.js` | 1,180,003 (739,592) | 112 | 19 | 205.9 s |
| `gn-sound-a1-u06.js` | 1,226,693 (774,717) | 105 | 16 | 215.6 s |
| `gn-sound-a1-u07.js` | 1,095,088 (673,050) | 97 | 16 | 192.1 s |
| `gn-sound-a1-x.js`, the level exam | 93,912 (57,465) | 3 (two items and the test tone) | 0 | 17.0 s |
| `gn-sound-pl.js`, the placement check | 46,137 (29,835) | 2 | 0 | 8.3 s |
| `gn-sound-sp.js`, Hablar | 80,647 (47,458) | 14 | 0 | 13.1 s |
| all ten | 7,290,063 bytes (4,511,102) | 682 | 111 | 1273.0 s, 21.2 minutes |

Three files of earlier units changed with the four words: unit 3's has *ñemuhára* now, unit 5's *ndaipotái* and
*hi'ag̃ui*, unit 6's *vy'a guasu*. Unit 6's is still the largest, 0.77 MB as a server sends it: 15.5 s on a line of 400
kbit/s, inside the 20 seconds a control waits for a file, which cover a line down to about 310 kbit/s. By the tool's
account, as the clips ship (each decoded from its MP3): the 547 clips of one recording are at −16.0 LUFS at the median,
from −18.9 (*sapatu*; −17.8 without it) to −15.8, and the 241 lines of the 91 clips put together at −16.0, from −17.7
to −15.7; no clip peaks over −1.5 dBTP, which `make-sound.mjs` takes on each clip's MP3 decoded again.

*Which keys have no clip now.* The list has 1331 keys. 868 are keys a screen can ask for, and 793 of them have a clip:
the 675 of 22 December, the five rows of the four words above (*hi'ag̃ui* is a word of its day and of the review day)
and 113 of unit 7's 123. The other 75 are silent: 48 by the
rule (the 46, less *ñemuhára*, with unit 7's written example, *kílo* and *vosa*), 6 left out by ear (all unit 7's:
*kurusu*, *hũ*, *ha'eño*, «Tania ndive», and *aháta* in two pairs) and 21 clips that cannot be put together because a
line of theirs is out (the 20, and the slower version of unit 7's second listening lesson). The remaining 463 keys are
ones no screen asks for: 320 lines and the 143 words of sound pairs that do not play. In all 143 of the 1331 rows have
no clip: 74 by the rule, 48 left out by `--verify` (17 short clips by ear, 31 slow takes) and the 21 that cannot be
put together. 823 clips are in `sound/A1/voz` (19.9 MB: 690 in the woman's voice, 96 in the man's and the narrator's
37) and 82 in its `left-out/` (2.1 MB).

*The whole set, heard.* The 823 clips that stay, by the take that was kept:

| | Independent: CER, with the right letters | Large |
|---|---|---|
| 307 single words | 5.2 %, 267 | 4.8 %, 284 |
| 438 lines of two words or more | 9.2 %, 281 | 3.6 %, 368 |
| of them the woman's, 368 | 8.8 %, 251 | 3.2 %, 316 |
| of them the man's, 70 | 11.5 %, 30 | 5.2 %, 52 |
| 36 Guarani slow takes | 9.5 %, 22 | 4.1 %, 30 |
| 42 Spanish lines (37 the narrator's) | not judged | 1.1 %, 35 |

The 115 clips under unit 7's keys, the two takes that were passed on among them: its 36 single words score 3.3 % and 5.2 % (31 with the right letters for each recogniser), its
70 lines 9.7 % and 4.0 % (44 and 59), its five slow takes 11.1 % and 6.7 %, and the large recogniser writes all four of the narrator's lines. Of the
786 clips at the normal rate, 463 have their first take, 209 the second, 111 the third and 3 a later one (a
line said again with a seed of its own counts as a first take: the folder records the seed, not the tries before it);
of unit 7's 110, 68, 26, 15 and one the fifth (*sa'yju*, which no take at the onset gave). Ten of the
clips are cut at the onset: six of unit 7 (*viru*, «ryguasu rupi'a», *sópa*, *guampa*, *sapatu* and «Rejútapa
chendive?») and the four words above. As the app plays them: 788 lines in 682 clips; none of the 361 clips of one or
two words is heard wrong by the rule, and 50 of the 736 Guarani lines are (48 recordings), 49 of them at the normal
rate. The 43 of 22 December are among them as they were. Seven are unit 7's: three examples of one line, three lines
of its dialogues and the slow line named above. What goes wrong in them: the l of *ovale* in «Mboýpa ovale pe vosa?»
and «Aipota mokõi kesu. Mboýpa ovale?» («ovave», «ovarẽ»; a recogniser writes the l in two of the unit's four
recordings with the word, *ovale* alone and the lesson's question); the y of *rogaygua* in «Akaru che rogaygua
ndive.» («rogaigua» for both); the name in «Tania oĩ hendive.» («tañia», «taña»); the puso of *ha'use* in «Ha'use.
Heterei!» («ha uche», «ha use»); and the man's «Jaha. Oĩpa y ho'ysã?» («ĩ pa'y» for one, the puso before the y for
both). The table for a listener has them, and item 23 there says what to hear first.

*Unit 7 in the app.* 113 of the 123 keys of unit 7 that a screen can ask for have a clip: 49 of its 50 examples, all
ten dialogues among them; both listening lessons, one with its slower version; 44 of the 48 words of the scenes (all
but *kílo*, *vosa*, *hũ* and *ha'eño*); the word that plays of 14 of the 18 pairs of its sound steps; and the three
heard questions of its test. No pair of unit 7 differs by a nasal vowel alone, so the nasal rule names none.

*What was not measured.* The measures of «Each sound the course teaches» (formants, gaps, levels, the stress) were
taken on units 1 to 4 and were not taken for unit 7's sound steps: the model is the same. Whether the stress moves
to *se* in *ahase* and stays there in *ndahaséi*, which is what day 3 teaches and the recognisers' acutes only
suggest; whether the s of *sevói* and *asuka* is the sound a speaker gives the Spanish z and c; whether the l of
*ovale* is an l; and whether a clip that begins at its own first sound sounds whole, no measure here says. The trial
was stopped at eight seeds of the twelve it could have had, when each line had a take. Nobody listened.
