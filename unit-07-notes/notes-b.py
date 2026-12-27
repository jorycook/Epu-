# the notes after unit 7's clips, second part: sound/VOICE.md. Run from the repository's root:
#   python3 -I notes-b.py <listener table from hear-sound.py --list> <part-u7.md> [--check]
import io, sys, re
p = 'sound/VOICE.md'
s = io.open(p, encoding='utf-8').read()
LIST = io.open(sys.argv[1], encoding='utf-8').read().strip('\n')
NEW = io.open(sys.argv[2], encoding='utf-8').read()
E = []
def rep(old, new, count=1):
    E.append((old, new, count))

# ---------------------------------------------------------------- the head
rep("""to play marked «voz sintética» until the studio's recordings replace them. For A1 units 1 to 6 and the extras those""",
    """to play marked «voz sintética» until the studio's recordings replace them. For A1 units 1 to 7 and the extras those""")
rep("""three lines of a listening lesson said again by hand («22 December: unit 6», the last part of «What was measured»).
«In one screen», the table for a listener""",
"""three lines of a listening lesson said again by hand («22 December: unit 6», under «What was measured»). On 27
December unit 7 was given its clips, 121 recordings, by the tool with the onset cut in it; four words of earlier units
that had been silent got a clip with that cut, one word of unit 7 was silenced by the ear's test, and three lines
were said again by hand («27 December: unit 7», the last part of «What was measured»).
«In one screen», the table for a listener""")

# ---------------------------------------------------------------- In one screen
rep("""- **How well.** Of the 706 clips that stay, single words come back from the independent recogniser at 5.4 % CER and
  from the large one at 4.7 %, lines of two words or more at 9.1 % and 3.5 %, the slow takes that stay at 9.3 % and
  3.7 % (the best of up to three takes, or the take the ear's test on the MP3 kept; on 22 November the first take
""",
"""- **How well.** Of the 823 clips that stay, single words come back from the independent recogniser at 5.2 % CER and
  from the large one at 4.8 %, lines of two words or more at 9.2 % and 3.6 %, the slow takes that stay at 9.5 % and
  4.1 % (the best of up to three takes, of up to five for a short line that opens with v, g, r or s, or the take the
  ear's test on the MP3 kept; on 22 November the first take
""")
rep("""  ogakuéra; the words okẽ, ñúme, angirũ, roju, roho, chero'y, chemandu'a and ñemuhára wherever they are a clip; four
""",
"""  ogakuéra; the words okẽ, ñúme, angirũ, roju, roho, chero'y and chemandu'a wherever they are a clip (*ñemuhára* was
  one of them until 27 December, when the onset cut gave it a clip); four
""")
rep("""  oúta okaru ko domingo.», and the two lines of a dialogue): 72 rows.""",
"""  oúta okaru ko domingo.», and the two lines of a dialogue); and of unit 7 an example that is written only and the
  card of its word, named before a take was made because *kílo* has an l this voice does not say dependably («Aipota
  mokõi kílo mandi'o.»), and the word *vosa*, which the ear's test silenced after twelve seeds: 74 rows.""")
rep("""  hear with wrong letters (11 rows today that the rule does not name; a screen asks for four of them: in unit 5
  *ndaipotái* as a word of a scene, heard «ndaipotáe» in two runs, and *hi'ag̃ui*, heard «he'angui» and «hi'angui»,
  on its own day and on the review day; in unit 6 *vy'a guasu*, a word of a scene, heard «my'aguasu» and
  «mby'aguasu»; unit 6's *aháta* said alone, «ahasa» in two runs, is out too, in three rows of sound pairs that no
  screen plays), and every slow take that is heard worse than the normal take of its line: 29 of the 63.""",
"""  hear with wrong letters (17 rows today that the rule does not name; a screen asks for six of them, all of unit 7:
  *kurusu*, heard «purusu», the word that plays of a sound pair; *hũ*, heard «yu» and «ku», and *ha'eño*, heard
  «ha 'eiño» and «ha'ino», words of two scenes; «Tania ndive», heard «tañi'andive» and «táñi andive», the word that
  plays of a pair; and *aháta* said alone, «ahasa» in three runs, which plays in two pairs of unit 7 and in none of
  unit 6. The four rows a screen asked for until 27 December have a clip since, cut at the onset: unit 5's
  *ndaipotái* and *hi'ag̃ui*, on its own day and on the review day, and unit 6's *vy'a guasu*), and every slow take
  that is heard worse than the normal take of its line: 31 of the 70.""")
rep("""  rule of listening items (22 December). None of the 303 clips of one or two words is heard wrong now; 43 of the 624
  Guarani lines at the normal rate still are (41 recordings, 14 of them unit 6's; none a rule's case and none a week
  test's), and they are laid out for a listener, with what each recogniser wrote («What a native speaker should
  listen to first», 18).""",
"""  rule of listening items (22 December); of unit 7's clips the test silenced one word, *vosa*, and said one example
  again, and three lines were said again by hand: the heard line of a question of its test and one line of each of
  its listening lessons (27 December). None of the 361 clips of one or two words is heard wrong now; 50 of the 736
  Guarani lines still are, one of them a line of a slower version (48 recordings, 14 of them unit 6's and 7 unit
  7's; none a rule's case and none a week test's), and they are laid out for a listener, with what each recogniser
  wrote («What a native speaker should listen to first», 18).""")
rep("""- **In all,** 132 of the manifest's 1147 rows have no clip for one of these reasons, 20 of them clips that are put
  together from a line that is silent; 70 of the 132 are keys a screen asks for today. Fourteen of the sixteen
  listening lessons play (one of them has its slower version), two of the placement's three listening items, both of
  the level exam's, all eighteen heard questions of the week tests, 38 of the 40 dialogues of Teach and 249 of its
  255 examples in all. 706 clips are in the folder and 76 more in its `left-out/`, for a listener: every recording
  that stays silent waits there as a clip, but the three lines of unit 6's two written examples, which were never
  said.""",
"""- **In all,** 143 of the manifest's 1331 rows have no clip for one of these reasons, 21 of them clips that are put
  together from a line that is silent; 75 of the 143 are keys a screen asks for today. Sixteen of the eighteen
  listening lessons play (two of them have a slower version), two of the placement's three listening items, both of
  the level exam's, all twenty-one heard questions of the week tests, 48 of the 50 dialogues of Teach and 298 of its
  305 examples in all. 823 clips are in the folder and 82 more in its `left-out/`, for a listener: every recording
  that stays silent waits there as a clip, but the three lines of unit 6's two written examples and unit 7's written
  example and its word *kílo*, which were never said.""")
rep("""- **In the app:** nine sound files, 6.17 MB as they are and 3.82 MB as a server sends them gzipped: 581 clips, 18.0
  minutes. 675 of the 745 keys a screen can ask for have a clip. Every clip, and every line of a clip that is put
  together, ships within 2 LU of −16 LUFS (by the tool's own account on 22 December, −17.8 to −15.8 for the clips of
  one recording and −17.7 to −15.7 for the lines of the clips put together, −16.0 at the median of each; the
  review's measure was not taken on unit 6's file), and none peaks over −1.5 dBTP.""",
"""- **In the app:** ten sound files, 7.29 MB as they are and 4.51 MB as a server sends them gzipped: 682 clips, 21.2
  minutes. 793 of the 868 keys a screen can ask for have a clip. Every clip but one, and every line of a clip that is
  put together, ships within 2 LU of −16 LUFS (by the tool's own account on 27 December, −17.8 to −15.8 for the clips
  of one recording, but for *sapatu*, a word of unit 7 that is cut at the onset, at −18.9; −17.7 to −15.7 for the
  lines of the clips put together; −16.0 at the median of each; the review's measure was not taken on the files of
  units 6 and 7), and none peaks over −1.5 dBTP.""")
rep("""  single line (13 December, late), and unit 6 adds 11, in one of which the man's line is the higher («22 December:
  unit 6»): 15 of 69.""",
"""  single line (13 December, late), and unit 6 adds 11, in one of which the man's line is the higher («22 December:
  unit 6»): 15 of 69. Unit 7 adds 16, and in seven of them the man's line is the higher or less than a semitone
  lower: its dialogues open and close with lines of one or two words («27 December: unit 7»). 22 of 85.""")
rep("""- **The takes are `sound/A1/voz`** (FLAC, lossless, 19.1 MB with what was left out).""",
    """- **The takes are `sound/A1/voz`** (FLAC, lossless, 22.0 MB with what was left out).""")
rep("""  on 17 November with the ear's test at its end, on 22 November after unit 5, on 13 December after the week tests'
  clips and on 22 December after unit 6's, the whole line said nothing, heard nothing and left every file as it was,
  byte for byte.""",
"""  on 17 November with the ear's test at its end, on 22 November after unit 5, on 13 December after the week tests'
  clips, on 22 December after unit 6's and on 27 December after unit 7's, the whole line said nothing, heard nothing
  and left every file as it was, byte for byte.""")

# ---------------------------------------------------------------- the onset cut: its first clips ship
rep("""of that trial that open with ñ, m, mb, nd, h or ch it kept 16 where the cut after a pause kept 17. No clip made with the
onset cut ships yet: the figures of this file about the clips are unchanged. The trial's lists, its scripts and how to
run them again: `sound/trials/onset/`.""",
"""of that trial that open with ñ, m, mb, nd, h or ch it kept 16 where the cut after a pause kept 17. Ten clips cut at
the onset ship since 27 December: six of unit 7, and four words of earlier units that had been silent («27 December:
unit 7», under «What was measured», which also has why the onset stays the cut that is tried first). The trial's
lists, its scripts and how to run them again: `sound/trials/onset/`.""")

# ---------------------------------------------------------------- the new part of «What was measured»
rep("""the g of *gueteri* is soft, no measure here says. The trial was stopped at eight seeds of the twelve it was set up for,
when the lesson's lines had a take. Nobody listened.

## Each sound the course teaches
""",
"""the g of *gueteri* is soft, no measure here says. The trial was stopped at eight seeds of the twelve it was set up for,
when the lesson's lines had a take. Nobody listened.

""" + NEW.strip('\n') + """

## Each sound the course teaches
""")

# ---------------------------------------------------------------- 4(b): the listening lessons and the test of unit 7
rep("""  («Ahákuri távape.», against «Ko pyhareve.» and «Aháta távape.») turns on *Moõpa* and on *ko pyhareve*, asked at
  night: both are in all six hearings, the first once as «mo'õpa».

*(c) The short lines of dialogues""",
"""  («Ahákuri távape.», against «Ko pyhareve.» and «Aháta távape.») turns on *Moõpa* and on *ko pyhareve*, asked at
  night: both are in all six hearings, the first once as «mo'õpa».

*Unit 7 (27 December).* Its two listening lessons and the three heard questions of its test were read the same way.
All of them **stay**; one question of the test and one line of each lesson only after they were said again.

- «¿Qué dice Rosa del pescado?» (`a1u07d2.r1`, day 2; the answer is «Que es carísimo.»). It turns on the woman's
  «Ko pira hepyeterei!»: the independent recogniser writes «kopira hepyeterei» in the three hearings, the large one
  in two and «hepyetevei» in the third. The stem *hepy*, which the answer needs, is whole in all six. Two seeds of
  the trial are written whole by both in every hearing, and neither was taken: with either the line's slow take is
  heard worse than the line, and the lesson would lose its slower version («27 December: unit 7»). The two wrong
  replies are the man's own words, «Ndahepýi! Ko pira ituicha.», which the large recogniser writes in the three
  hearings («ndahepýi kopira ituicha»); the independent one loses the k of *ko* («opira»). The question «Mboýpa
  ovale pe pira?» was heard wrong in the take the run kept («ováveẽpepira», «ovave pepira»: no l). The eighth seed
  of the trial is in the folder: the large recogniser writes «mboýpa ovalépe pira» in the three hearings, the
  independent one «mboy pa ova nepepira». «Diez mil.» is unit 1's recording.
- «¿Con quién va a venir Rosa?» (`a1u07d4.r1`, day 4; the answer is «Con Teresa.»). It turns on the woman's last
  line, «Oúta Teresa ndive. Jakarúta oñondive.»: the large recogniser writes it letter for letter in the three
  hearings, and the independent one «o tatéresa ndiveakarúta oñondive», the name whole and the words run together.
  The reply «Con el hijo de Ana.» falls with «Ajúta che memby ndive.», which both write in the three hearings, and
  «Sola.» with *ndive* and *oñondive*, which both write in the last line. «Ha Rosa?», which points the question at
  Rosa, is written by both in the three hearings. The man's first line, «Rejútapa ko'ẽrõ? Máva ndivépa?», is written
  letter for letter by the large recogniser in the three hearings. The narrator's opening lost its first word in
  two hearings of the take the run kept («teléfono santiago prepara…»); the sixth seed of the trial is in the folder
  and is whole in two hearings of three («pteléfono» in the third, the bare one). The lesson has no slower version:
  the slow takes of its two long lines are heard worse than the lines.
- The test's three lines. «Ndaipóri mbujape. Mba'épa reipota?» (`a1u07t.18`): every letter from the large
  recogniser in the three hearings; the independent one runs the two sentences together and loses the m of the
  second («mbujape ba'épa reipota»). The answer («Aipota chipa.», against «Aipota mbujape.» and «Che sy ndive.»)
  turns on *Ndaipóri mbujape* and on *Mba'épa*, whole for the large one. «Mba'épa re'use?» (`a1u07t.20`): every
  letter from the large recogniser in the three hearings; the independent one writes «re'uchee», «re'ushe» and
  «re'usee», the verb and its -se there with another s. «Máva ndivépa oiko Tania?» (`a1u07t.19`) was heard wrong in
  the take the run kept and in the one made when the word got its accent: the independent recogniser wrote «oikóta
  ñiva», the name run into the verb, which makes *oikóta*, «va a vivir», of *oiko*, and the large one «táñia». The
  answer («Oiko Ana ndive.», against «Oiko Itauguápe.» and «Oiko porã.») turns on *Máva ndivépa*, which both wrote
  in every hearing of the second take, so the question could be answered; it was said again all the same, because
  the line is all the learner hears. The eighth seed
  of the trial is in the folder: «máva ndivépa oiko tania» from the large recogniser in the three hearings and
  «mava ndivépa oikótania» from the independent one, right by the tool's rule in two.

*(c) The short lines of dialogues""")
rep("""132 of 1147 with unit 6: «22 December: unit 6»)**:**""",
    """132 of 1147 with unit 6: «22 December: unit 6»; 143 of 1331 with unit 7: «27 December: unit 7»)**:**""")

# ---------------------------------------------------------------- the wait for a file
rep("""December, is 0.77 MB as a host sends it, 15.4 s at 400 kbit/s, the slowest line measured (there unit 1's, 0.45 MB,""",
    """December, is 0.77 MB as a host sends it, 15.5 s at 400 kbit/s, the slowest line measured (there unit 1's, 0.45 MB,""")
rep("""lessons whose clip has no slower take (nine on 17 November, thirteen of the fourteen that play since unit 6), says""",
    """lessons whose clip has no slower take (nine on 17 November, thirteen of the fourteen that played with unit 6,
fourteen of the sixteen that play since unit 7), says""")

# ---------------------------------------------------------------- the listener's table (item 18), item 22 and item 23
rep("""    Spanish line: the one recogniser that judges it): 75 recordings, 16 of them unit 6's (59 before unit 6; 60 from
    unit 5 until 13 December, 45 before unit 5: the man's «Araka'épa reho mbo'ehaópe?» left the list when its
    example became one line, the woman's, whose MP3 the large recogniser writes letter for letter), of which 48 are
    heard wrong by the tool's rule, two hearings of three (31 of the woman's and 10 of the man's Guarani lines,
    «Treinta.», and 6 of the narrator's).""",
"""    Spanish line: the one recogniser that judges it): 86 recordings, 11 of them unit 7's and 16 unit 6's (75 before
    unit 7, 59 before unit 6; 60 from unit 5 until 13 December, 45 before unit 5: the man's «Araka'épa reho
    mbo'ehaópe?» left the list when its example became one line, the woman's, whose MP3 the large recogniser writes
    letter for letter), of which 54 are heard wrong by the tool's rule, two hearings of three (36 of the woman's and
    11 of the man's Guarani lines, «Treinta.», and 6 of the narrator's). The lines of a slower version are not in
    the table. The woman's line numbers moved on 27 December: *sevói* and *aháta*, until then words of sound pairs
    that no screen played, are played in unit 7, and a recording in use stands in its own place in the list, the
    first as line 81 and the second as line 486; the lines after them are one and two further on.""")
rep("""    recogniser writes: line 82, «Aguyje ndéve, Sara.» (the lesson is that *aguyje* has a y: is it there?), and line
    183, «Che ru nosẽi ógagui: oky.» (the n- of the negation: is it *nosẽi*, or «mosẽi»?); line 179, «Vicente ndoúi""",
"""    recogniser writes: line 83, «Aguyje ndéve, Sara.» (the lesson is that *aguyje* has a y: is it there?), and line
    184, «Che ru nosẽi ógagui: oky.» (the n- of the negation: is it *nosẽi*, or «mosẽi»?); line 180, «Vicente ndoúi""")
m = re.search(r"\n\*La voz de mujer\* \(in the studio:.*?\n\nOf the 31 recordings the review of 16 November listed,", s, re.S)
assert m, 'the listener\'s tables were not found'
assert s.count(m.group(0)) == 1
rep(m.group(0), "\n" + LIST + "\n\nOf the 31 recordings the review of 16 November listed,")
rep("""    «ndomo'ãi» or «ndoomo'ãi» in the two examples that say it («Che sy ndoumo'ãi ko'ẽrõ.», line 534 of the woman's
    voice in the studio, and «Ndoumo'ãi. Omba'apóta.», 537): is the u there?""",
"""    «ndomo'ãi» or «ndoomo'ãi» in the two examples that say it («Che sy ndoumo'ãi ko'ẽrõ.», line 536 of the woman's
    voice in the studio, and «Ndoumo'ãi. Omba'apóta.», 539): is the u there?""")
rep("""    December): is the t a t when the word stands alone? *vy'a guasu* waits there too (`a1u06d5.w.vyaguasu`:
    «mby'aguasu», «my'aguasu»): is the v a v? Then «Ka'akupépe» after *aháta* and *jaháta* (lines 512 and 517: «aha
    taka akupépe», «jahataka akupépe», the puso written in one hearing of twelve; both write it in «Ore rohókuri
    Ka'akupépe.», and the large one loses it after *aha* in unit 3's line 276 as well); the man's «Ko'ẽrõ
    jajapóta so'o mbichy. Rejútapa?» (line 58 of the man's voice: «jejapóta» for both, and for one the question run
    into the word before it); «Ana» at the end of «Mba'épa rejapo, Ana?» (line 468: «rejapo'áma» for both);
    *jueves* in three lines (471, 474 and 546: «juéres», «huébes»; is the v a Spanish v, and the last s there?);""",
"""    December): is the t a t when the word stands alone? *vy'a guasu* waited there too until 27 December
    («mby'aguasu», «my'aguasu») and has a clip since, cut at the onset (item 23). Then «Ka'akupépe» after *aháta* and
    *jaháta* (lines 514 and 519: «aha taka akupépe», «jahataka akupépe», the puso written in one hearing of twelve;
    both write it in «Ore rohókuri Ka'akupépe.», and the large one loses it after *aha* in unit 3's line 277 as
    well); the man's «Ko'ẽrõ jajapóta so'o mbichy. Rejútapa?» (line 58 of the man's voice: «jejapóta» for both, and
    for one the question run into the word before it); «Ana» at the end of «Mba'épa rejapo, Ana?» (line 469:
    «rejapo'áma» for both); *jueves* in three lines (472, 475 and 548: «juéres», «huébes»; is the v a Spanish v, and
    the last s there?);""")
rep("""    the man's two questions (lines 53 and 54: «ko'ẽvo», «ko'ero»); and the woman's «Ajúta. Aguyje!», which is lower
    than the man's invitation before it (124 Hz after 136).
""",
"""    the man's two questions (lines 53 and 54: «ko'ẽvo», «ko'ero»); and the woman's «Ajúta. Aguyje!», which is lower
    than the man's invitation before it (124 Hz after 136).
23. **Unit 7, and the clips cut at the onset** («27 December: unit 7»). First the ten clips that begin at their own
    first sound, the first of their kind to ship: does each begin whole, with no click and no vowel before the word,
    and is its first consonant there? *viru*; «ryguasu rupi'a» (the independent recogniser writes «Pyvuasu»); *sópa*;
    *guampa* («guanpa» for the large one); *sapatu*, the quietest clip of all, 2.9 LU under the target: is it faint?;
    «Rejútapa chendive?»: is the r a tap?; and the four words that had no clip before: *vy'a guasu* (is the v a v?),
    *ndaipotái* (is the end *ái*, not «áe»?), *hi'ag̃ui* (is the puso there, and the g̃?) and *ñemuhára* (is it *mu*,
    not «mo»?). Then a spelling: the unit writes «Máva ndivépa?», with the accent the course's own rule gives the
    word. Is that how it is said, and how a teacher writes it? Then the words its lessons turn on: *hepyeterei* in
    «Ko pira hepyeterei!» (`a1u07d2.r1.l3`: «hepyetevei» for one recogniser in one hearing); the l of *ovale*
    (lines 589 and 592 of the woman's voice in the studio: «ovave», «ovarẽ»; and `a1u07d2.r1.l1`, chosen among
    eight seeds because one recogniser writes the l); *Tania* at the start and at the end of a line (line 633:
    «tañia», «taña»; and the test's «Máva ndivépa oiko Tania?», `a1u07t.19.l0`, chosen among eight seeds because the
    name stands apart from the verb); the y of *rogaygua* (line 628: «rogaigua» for both); the puso of *ha'use*
    (lines 648 and 650); and the man's «Jaha. Oĩpa y ho'ysã?» (line 70 of the man's voice). Then the words that wait
    in `left-out/`: *kurusu* («purusu»: is the k a k?), *hũ* («yu», «ku»), *ha'eño* («ha'ino»: this may be the
    recognisers' fault and not the voice's), «Tania ndive» and *vosa* (twelve seeds, «yosa» and «bosa»: is the v a
    v, as in *viru*?). And the pitch: in five exchanges the woman's line is lower than the man's («Jaha távape!» at
    107 Hz before his reply at 129), and his «Ha Rosa?» in day 4's lesson is six semitones under her lines.
""")

# ---------------------------------------------------------------- How to make the clips again
rep("""  and `git status` is as before. 10 minutes 33 seconds, most of them `make-sound.mjs`, which encodes every recording
  again to compare: 706 now.
""",
"""  and `git status` is as before. 10 minutes 33 seconds, most of them `make-sound.mjs`, which encodes every recording
  again to compare: 706 now.
- **Tried on 27 December, after unit 7's clips were in.** *Nothing changed*, the line as it stands above, in the
  repository: no clip said, no line heard, no model loaded, all ten sound files «as they were» and
  `mp3-heard.json` «as it was»; of the @@NFILES@@ files of `sound/` and `project/` not one differs afterwards, by checksum,
  and `git status` is as before. @@NOCHANGE_TIME@@, nearly all of them `make-sound.mjs`: 823 recordings now.
""")
rep("""  22 December the command above did not, and the two slow takes were said again afterwards (`--only
  a1u06d4.r1.l1.slow a1u06d4.r1.l4.slow --redo`, which takes the seed from the line's take in the folder).
""",
"""  22 December the command above did not, and the two slow takes were said again afterwards (`--only
  a1u06d4.r1.l1.slow a1u06d4.r1.l4.slow --redo`, which takes the seed from the line's take in the folder).
  On 27 December it was done for unit 7: the heard line of a question of its test and its two listening lessons,
  thirteen recordings, eight seeds in thirteen minutes. A line whose text is said already under another key
  ("same") needs a row of its own in `mini.json`, or the lesson cannot be put together there. And before a seed is
  taken for a line that has a slow take, make the slow take with it in a scratch folder (`python3 tools/make-tts.py
  --manifest sound/A1/manifest.json --silent none --out /tmp/slow --verify both --tries 1 --seed $((7919*7)) --only
  a1u07d2.r1.l1 a1u07d2.r1.l1.slow`): a slow take that comes out worse than its line is left out, and the lesson's
  slower version goes with it. Two seeds that both recognisers wrote letter for letter were passed over that day
  for that reason.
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
