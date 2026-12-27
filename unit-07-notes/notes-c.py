# the corrections after the three readers (27 December). Run from the repository's root:
#   python3 -I notes-c.py <order-sim output> [--check]
import io, sys, re, json
SIM = io.open(sys.argv[1], encoding='utf-8').read().rstrip('\n')
FILES = {}
def rep(path, old, new, count=1):
    FILES.setdefault(path, []).append((old, new, count))

V = 'sound/VOICE.md'
# ---- the head and «In one screen»
rep(V, """that had been silent got a clip with that cut, one word of unit 7 was silenced by the ear's test, and three lines
were said again by hand («27 December: unit 7», the last part of «What was measured»).""",
       """that had been silent got a clip with that cut, one word of unit 7 was silenced by the ear's test, and four lines
were said again by hand, one for its level and three for what the recognisers wrote of them («27 December: unit 7»,
the last part of «What was measured»).""")
rep(V, """  «huaa'a», «hua», «hu am» and «hu an» for it where the large one writes «juan»; «Ana» closes one, and both write it.
""",
       """  «huaa'a», «hua», «hu am» and «hu an» for it where the large one writes «juan»; «Ana» closes one, and both write it.
  Unit 6 says a name seven times and unit 7 eight, and both write it in five and in six of them: not «Ana» after
  *rejapo* («rejapo'áma» for both), and not *Tania* at the head of a line in three lines of four («Tarña», «tañia»
  and «Tanña» for the independent recogniser).
""")
rep(V, """7's; none a rule's case and none a week test's), and they are laid out for a listener, with what each recogniser
  wrote («What a native speaker should listen to first», 18).""",
       """7's; none a rule's case and none a week test's), and the 49 at the normal rate are laid out for a listener, with
  what each recogniser wrote («What a native speaker should listen to first», 18; the slow one is in item 23).""")
rep(V, """  that stays silent waits there as a clip, but the three lines of unit 6's two written examples and unit 7's written
  example and its word *kílo*, which were never said.""",
       """  that stays silent waits there as a clip, but the three lines of unit 6's two written examples and unit 7's written
  example and its word *kílo*, which were never said. Two of the 82 are takes that also play under another key:
  unit 7's *sapatu* and *ahase* are silent there as words of a sound pair whose other word is.""")

# ---- the part of 27 December
rep(V, """the scene. *aháta*, which waits in `left-out/` since unit 6 because no screen played it, is the word that plays of the
pair aháta / ahase on day 3 and on the review day,""",
       """the scene. *aháta*, which waits in `left-out/` since unit 6, heard «ahasa» there in pairs that no screen played, is
the word that plays of the pair aháta / ahase on day 3 and on the review day,""")
rep(V, """*Four words of earlier units get a clip.* With the tool as it is now, the short clips that had stayed silent by ear
were said again, and so were the words of the list of texts in `sound/silent.json` that the tool's test of 27 December
had found better at the onset (`--cut onset` with `--only` says a named short line that opens with ñ, m, n, h or ch
that way).""",
       """*Four words of earlier units get a clip.* With the tool as it is now, the three short clips a screen asks for that
had stayed silent by ear were said again, and so was the one word of the list of texts in `sound/silent.json` that
the tool's test of 27 December had found right at the onset in every take (`--cut onset` with `--only` says a named
short line that opens with ñ, m, n, h or ch that way).""")
rep(V, """onset, the tool's first cut for a v. *ndaipotái* (unit 5, «ndaipotáe» in two runs) is written letter for letter by
both. *hi'ag̃ui* (unit 5, «he'angui» and «hi'angui») is «hi'agui» for the independent recogniser, which has no g̃, and
«hiagui», without the puso, for the large one; its row of the review day shares the take.""",
       """onset, the tool's first cut for a v. *ndaipotái* (unit 5, «ndaipotáe» in two runs) is written letter for letter by
both in the take; of its MP3 the large one writes «jondaipotái» in two hearings of three. *hi'ag̃ui* (unit 5,
«he'angui» and «hi'angui») is «hi'agui» for the independent recogniser, which is right by the tool's rule (its marks
are the six nasal vowels, not the tilde of g̃), and «hiagui», without the puso, for the large one; its row of the
review day shares the take.""")
rep(V, """ear's test on their MP3. The other words of that list stay on it: *chero'y* (at the onset the independent recogniser
writes it in four takes of six and the large one in two, where neither did after a pause: better, and not yet
dependable), *ñúme* («Jume» for the independent recogniser in six takes of six), *roho* and *roju* (no take of three
with the right letters for the independent one), *angirũ* and *chemandu'a* (one take of six).""",
       """ear's test on their MP3. The other seven words of that list stay on it: *chero'y* (at the onset the independent
recogniser writes it in four takes of six and the large one in two, where neither did after a pause: better, and not
yet dependable), *ñúme* (at the onset the large recogniser writes «ñume» in four takes of six, and the independent
one «Jume» in four, «Jũme» and «Ndume» in the others: no take with its ñ for both), *roho* and *roju* (no take of
nine with the right letters for the independent one), *angirũ* (after a pause «angiro» in four takes of six,
«andiro», and «angiru» without its ũ) and *chemandu'a* («che manduha» in five takes of six), and *okẽ*, which opens
with a vowel and has no onset to cut at (six takes after a pause, none right for either).""")
rep(V, """*«ndivépa», with its accent.* Until that day the unit wrote «Máva ndivepa?», as six lines of the texts the course was
built from have it. The course's own rule gives «ndivépa»""",
       """*«ndivépa», with its accent.* Until that day the unit wrote «Máva ndivepa?», as the texts the course was built from
write the word: six lines have «ndivepa», three of them «Máva ndivepa», and none has «ndivépa». The course's own rule
gives «ndivépa»""")
rep(V, """the same texts write *pevépa* 57 times and never «pevepa»).""", """the same texts write *pevépa* in seven lines and never «pevepa»).""")
rep(V, """of unit 7's were heard wrong from their MP3: the test's «Máva ndivépa oiko Tania?» («oikóta ñiva», «oikóta ñia»: the
name run into the verb), the question""",
       """of unit 7's were heard wrong from their MP3: the test's «Máva ndivépa oiko Tania?» («oikóta ñiva» for the independent
recogniser, the name run into the verb, and «oiko táñia» for the large one), the question""")
rep(V, """apart for the large recogniser in the three hearings («máva ndivépa oiko tania») and «oikótania» for the independent
one;""",
       """apart for the large recogniser in the three hearings («máva ndivépa oiko tania», twice with an accent on the name,
«tánia») and «oikótania» for the independent one;""")
rep(V, """For «Mboýpa ovale pe pira?» the large recogniser writes
«mboýpa ovalépe pira», with its l, in every hearing of the fourth seed and of the eighth;""",
       """For «Mboýpa ovale pe pira?» the large recogniser writes
the l («mboýpa ovalépe pira») in every hearing of the fourth seed and of the eighth;""")
rep(V, """of day 2's lesson turns on «Ko pira hepyeterei!»; the take in the folder is written letter for letter by the
independent recogniser and as «hepyetevei» by the large one, in the three hearings, and two seeds of the trial are
written whole by both.""",
       """of day 2's lesson turns on «Ko pira hepyeterei!»; the take in the folder is written letter for letter by the
independent recogniser in the three hearings and by the large one in two («hepyetevei» in the other; of the trial's
own file of the same seed it wrote that in all three), and two seeds of the trial are written whole by both.""")
rep(V, """first instead was read off the takes the test's and the repair's reports already hold of 113 rows (`order-sim.py` in
`sound/trials/onset/`, which applies the tool's own rules to them and runs no voice; the tuned list was said with
three seeds, which makes 195 runs of a row). For every letter and in every group as many rows are left out, as many
are written by both recognisers and as many by one, whichever cut goes first, but for one run of a row, which ends
better with the onset first («roju mbo'ehaógui»); and the onset first says fewer takes (418 against 442 on the tuned
list). So the order stays. The simulation cannot follow the other order to its end in 84 of the 195 runs, which would
have asked for a take no report holds; its answer for those is the best of the takes that are there. Three things are left for a later round,""",
       """first instead was read off the takes the test's and the repair's reports already hold of 113 rows (`order-sim.py` in
`sound/trials/onset/`, which plays the tool's own loop again on them and runs no voice; the tuned list was said with
three seeds, which makes 195 runs of a row). Played in the tool's order, the loop gives for every run the take the
tool kept, the same verdict and the same number of takes. The other order is the script's reading, for the tool has
none: the same five takes at the most with the pause's first (pause 1, onset 1, pause 2, and then onset 2 and pause 3
while a recogniser writes wrong letters); no run then asks for a take the reports do not hold. For every letter and
in every group as many rows are left out, as many are written by both recognisers and as many by one, whichever cut
goes first, but for one run of a row, which ends better with the onset first («roju mbo'ehaógui»); and the onset
first says fewer takes (671 against 703; 421 against 443 on the tuned list). So the order stays. Three things are
left for a later round,""")
rep(V, """*ndahái* for *ndahaséi*, «che ndive» for *chendive*,""", """*ndahái* for *ndahaséi*, «nde ndive» for *nendive*,""")
rep(V, """786 clips at the normal rate, 463 have their first take, 209 the second, 111 the third and 3 a later one (a
line said again with a seed of its own counts as a first take: the folder records the seed, not the tries before it);""",
       """786 clips at the normal rate, 463 have their first take, 209 the second, 111 the third and 3 a later one, by the
report's count (a line said again with a seed of its own counts as a first take: the folder records the seed, not the
tries before it; and `takes.json` has a first take for 14 clips of units 1 and 2 that the report has as a second or a
third, as it had before unit 7);""")
rep(V, """and «Aipota mokõi kesu. Mboýpa ovale?» («ovave», «ovarẽ»; a recogniser writes the l in two of the unit's four
recordings with the word, *ovale* alone and the lesson's question);""",
       """and «Aipota mokõi kesu. Mboýpa ovale?» («ovave», «ovarẽ»; a recogniser writes the l in three of the unit's five
recordings with the word: *ovale* alone, the lesson's question and its slow take, where both write it);""")

# ---- 4(b), unit 7
rep(V, """  «Ko pira hepyeterei!»: the independent recogniser writes «kopira hepyeterei» in the three hearings, the large one
  in two and «hepyetevei» in the third.""",
       """  «Ko pira hepyeterei!»: the independent recogniser writes «kopira hepyeterei» in the three hearings, the large one
  in two and «hepyetevei» in the other.""")
rep(V, """  of the trial is in the folder: the large recogniser writes «mboýpa ovalépe pira» in the three hearings, the
  independent one «mboy pa ova nepepira». «Diez mil.» is unit 1's recording.""",
       """  of the trial is in the folder: the large recogniser writes «mboýpa ovalépe pira» in the three hearings, the
  independent one «mboy pa ova nepepira» and «mboy pa ova neẽpepiraa». «Diez mil.» is unit 1's recording.""")
rep(V, """  hearings, and the independent one «o tatéresa ndiveakarúta oñondive», the name whole and the words run together.""",
       """  hearings, and the independent one «o tatéresa ndiveakarúta oñondive» or close to it («ou tatéresa…»,
  «…ndivejakarúta oñondivée»), the name whole in the three and the words run together.""")
rep(V, """  answer («Oiko Ana ndive.», against «Oiko Itauguápe.» and «Oiko porã.») turns on *Máva ndivépa*, which both wrote
  in every hearing of the second take, so the question could be answered;""",
       """  answer («Oiko Ana ndive.», against «Oiko Itauguápe.» and «Oiko porã.») turns on *Máva ndivépa*, which the large
  recogniser wrote in every hearing of the second take and the independent one in two of three («máava» in the
  third), so the question could be answered;""")
rep(V, """  of the trial is in the folder: «máva ndivépa oiko tania» from the large recogniser in the three hearings and
  «mava ndivépa oikótania» from the independent one, right by the tool's rule in two.""",
       """  of the trial is in the folder: «máva ndivépa oiko tania» from the large recogniser in the three hearings (twice
  with an accent on the name, «tánia») and «mava ndivépa oikótania» from the independent one, right by the tool's
  rule in two.""")

# ---- the wait for a file
rep(V, """December, is 0.77 MB as a host sends it, 15.5 s at 400 kbit/s, the slowest line measured (there unit 1's, 0.45 MB,
was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s);""",
       """December, is 0.77 MB as a host sends it, 15.5 s of sending at 400 kbit/s by the arithmetic, the slowest line measured
(there unit 1's, 0.45 MB, was in 9.5 s after it was asked for, 9.1 s of them the sending, and 2.5 s at 1.6 Mbit/s);""")
rep(V, """unit in use, of the unit after it and of the speaking game ahead of time (1.03 MB as sent in a first session, where
all seven files, 2.26 MB, went before),""",
       """unit in use, of the unit after it and of the speaking game ahead of time (1.08 MB as sent in a first session today,
1.03 MB on 17 November, where all seven files of that day, 2.26 MB, went before),""")

# ---- what a native speaker should listen to first
rep(V, """16. **The levels** (as the app plays them; since 17 November every clip measures within 2 LU of the others): are the""",
       """16. **The levels** (as the app plays them; since 17 November every clip measures within 2 LU of the others, but for
    one since 27 December: *sapatu*, a word of unit 7 that is cut at the onset, is 2.9 LU under the target, item 23): are the""")
rep(V, """words, at their start too? And the loudest moments of 271 takes are turned down for an instant, by 1.8 dB at the
    median and 3 at the most for the take's own level:""",
       """words, at their start too? And the loudest moments of 271 takes (508 of the 823 on 27 December, by 1.7 dB at the
    median) are turned down for an instant, by 1.8 dB at the median and 3 at the most for the take's own level:""")
rep(V, """    the table. The woman's line numbers moved on 27 December: *sevói* and *aháta*, until then words of sound pairs
    that no screen played, are played in unit 7, and a recording in use stands in its own place in the list, the
    first as line 81 and the second as line 486; the lines after them are one and two further on.""",
       """    the table. The line numbers moved on 27 December. *sevói* and *aháta*, until then words of sound pairs that no
    screen asked for, are asked for by screens of unit 7 (*sevói* plays there; *aháta* stays silent by ear), and a
    recording that a screen asks for stands in its own place in the list: the first is the woman's line 81 and the
    second her line 486, and the lines of units 1 to 6 after them are one and two further on. What stands after the
    units' lessons in a voice's list (the placement test, the exam, the speaking game, the week tests' heard lines,
    the slow takes, the words no screen asks for) comes after unit 7's lines now: one row of the table,
    `a1u06t.19.l0`, was the woman's line 583 and is 678; the narrator's `a1x.4.l0` was line 32 and is 36; the man's
    lines from 59 on are eleven or twelve further on, none of them in the table.""")
rep(V, """184, «Che ru nosẽi ógagui: oky.» (the n- of the negation: is it *nosẽi*, or «mosẽi»?); line 180, «Vicente ndoúi
    ko ka'aru: oky.», is new that day as well.""",
       """184, «Che ru nosẽi ógagui: oky.» (the n- of the negation: is it *nosẽi*, or «mosẽi»?); line 180, «Vicente ndoúi
    ko ka'aru: oky.», is in the table since 22 November as well.""")
rep(V, """*viru*; «ryguasu rupi'a» (the independent recogniser writes «Pyvuasu»); *sópa*;""",
       """*viru*; «ryguasu rupi'a» (the independent recogniser writes «Pyvuasu» of the take and «Pyguasu» of its MP3); *sópa*;""")
rep(V, """`a1u07t.19.l0`, chosen among eight seeds because the
    name stands apart from the verb);""",
       """`a1u07t.19.l0`, chosen among eight seeds because one
    recogniser writes the name apart from the verb);""")
rep(V, """    (lines 648 and 650); and the man's «Jaha. Oĩpa y ho'ysã?» (line 70 of the man's voice). Then the words that wait""",
       """    (lines 648 and 650); the man's «Jaha. Oĩpa y ho'ysã?» (line 70 of the man's voice); and, in the slower version of
    day 2's lesson, his «Ndahepýi! Ko pira ituicha.» (`a1u07d2.r1.l4.slow`: «ndahetýi» for the large recogniser in two
    hearings; the lines of a slower version are not in the table of item 18). Then the words that wait""")

# ---------------------------------------------------------------- README.md
R = 'README.md'
rep(R, """and in `left-out/` the 82 clips that stay silent, kept for a native listener""",
       """and in `left-out/` 82 clips kept for a native listener, every recording that stays silent""")
rep(R, """the goal screen says so («5 de 8 unidades escritas · 35 sesiones», «Entra lo escrito, una
  sesión por día. Las otras 3 unidades se abren cuando estén escritas.»)""",
       """the goal screen says so («7 de 8 unidades escritas · 49 sesiones», «Entra lo escrito, una
  sesión por día. La otra unidad se abre cuando esté escrita.»)""")
rep(R, """(«Lo ideal: después de la unidad 8. Hoy hay 5 escritas.»)""", """(«Lo ideal: después de la unidad 8. Hoy hay 7 escritas.»)""")
rep(R, """cut another way: *ñemuhára*, *ndaipotái*, *hi'ag̃ui* and *vy'a guasu*), three examples of Teach in which both mishear
a word that is silent on its own (one of them a dialogue), two examples of unit 6""",
       """cut another way: *ñemuhára*, *ndaipotái*, *hi'ag̃ui* and *vy'a guasu*), two examples of Teach in which both mishear
a word that is silent on its own (one of them a dialogue), a third in which both still write «ñemohára» for
*ñemuhára*, which only its own clip, cut at the onset, says right, two examples of unit 6""")
rep(R, """names what lands more than 2 LU from the target (none of the
  synthetic voice's clips does: `sound/VOICE.md`, «The sound files»).""",
       """names what lands more than 2 LU from the target (one of the
  synthetic voice's clips does since 27 December, *sapatu*, a word of unit 7, at 2.9 LU under it: `sound/VOICE.md`,
  «The sound files» and «27 December: unit 7»).""")
rep(R, """unit 6's, 0.77 MB as sent, takes 15.5 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s""",
       """unit 6's, 0.77 MB as sent, is 15.5 s of sending at 400 kbit/s, the slowest line measured, where unit 1's 0.45 MB
  took 9.5 s on 17 November, 9.1 s of them the sending; 20 s""")
rep(R, """82 more in `left-out/`, every recording that stays silent, kept for a native listener; the three""",
       """82 more in `left-out/`, every recording that stays silent, kept for a native listener (two of them, unit 7's
  *sapatu* and *ahase*, are takes that also play under another key: there they are silent as words of a sound pair
  whose other word is); the three""")
rep(R, """still are stand in `sound/VOICE.md`, laid out for a native listener to go through with the studio page (`python3 tools/hear-sound.py sound/A1/voz --list` prints them).""",
       """still are stand in `sound/VOICE.md`: 49 laid out for a native listener to go through with the studio page (`python3 tools/hear-sound.py sound/A1/voz --list` prints them), and one, a line of a slower version, named in the day's part and in the listener's item 23.""")

# ---------------------------------------------------------------- the takes folder's README
Z = 'sound/A1/voz/README.md'
rep(Z, """| `left-out/` | 82 clips that stay silent in the app, kept for a listener: every recording that""",
       """| `left-out/` | 82 clips kept for a listener: every recording that stays silent in the app, which is every one that""")
rep(Z, """has the reason for each. 2.1 MB. |""",
       """has the reason for each. Two of the 82 are takes that also play, under another key: `a1u07d1.s1a` (*sapatu*) and `a1u07d3.s0b` (*ahase*) are silent as words of a sound pair whose other word is, and the same takes are `a1u07d3.w.sapatu.flac` and `a1u07d3.s1a.flac` in the folder above. 2.1 MB. |""")

# ---------------------------------------------------------------- the trial's README
T = 'sound/trials/onset/README.md'
rep(T, """Whether the cut after a pause should go first was asked of the reports that the test and the repair of that day had
made, without a new take:""",
       """Whether the cut after a pause should go first was asked of the reports that the test and the repair of that day had
made (and one of 13 December, the broad list after a pause), without a new take:""")
rep(T, """own seeds and with `--seed 1000` and `--seed 2000`, the 58 held-out rows, and 14 rows that had no report before: unit
7's short lines and six words that had no clip.""",
       """own seeds and with `--seed 1000` and `--seed 2000`, the 58 held-out rows, and 14 rows that had no report before: eight
of unit 7's nine short lines that open with one of those letters (*guampa* was not on the list) and six words that
had no clip.""")
rep(T, """python3 $T/order-sim.py tools/make-tts.py "tuned=<pause 1>=<now 1>" "tuned=<pause 2>=<now 2>" "tuned=<pause 3>=<now 3>" \\
        "held-out=<pause>=<now>" "unit 7 + no clip=<pause>=<now>" "unit 7 + no clip=<pause>=<now>"
""",
       """python3 $T/order-sim.py tools/make-tts.py \\
        "tuned (41 rows x 3 seeds)=<pause 1>=<now 1>" "tuned (41 rows x 3 seeds)=<pause 2>=<now 2>" \\
        "tuned (41 rows x 3 seeds)=<pause 3>=<now 3>" "held-out (58 rows)=<pause>=<now>" \\
        "unit 7 + no clip (14 rows)=<pause>=<now>" "unit 7 + no clip (14 rows)=<pause>=<now>"
""")
t = io.open(T, encoding='utf-8').read()
m = re.search(r"```\n==== tuned \(41 rows x 3 seeds\)\n.*?\n```\n", t, re.S)
assert m and t.count(m.group(0)) == 1, 'the block of the simulation was not found'
rep(T, m.group(0), "```\n" + SIM + "\n```\n")
rep(T, """For every letter, in every group, as many rows are left out, as many are written right by both recognisers and as
many by one, whichever cut goes first, but for one run of «roju mbo'ehaógui», which ends right for both with the
onset first and for one with the pause first. The onset first says fewer takes: 418 against 442 on the tuned list. So
the order stays. What the figures cannot say: with the pause first a row asks, in 84 of the 195 runs, for a take that
neither report holds (an onset take with a later seed), and the simulation then gives it the best of the takes that
are there; the last line is the check that the same rules, applied to the same takes in the tool's own order, give
the take the tool kept, for every row.""",
       """Each `<pause>` and `<now>` is the `tts-report.json` of a run; the reports of the tool as it is are those of the runs
said again with its last code, and the runs of the commit before give the same lines.

For every letter, in every group, as many rows are left out, as many are written right by both recognisers and as
many by one, whichever cut goes first, but for one run of «roju mbo'ehaógui», which ends right for both with the
onset first and for one with the pause first. The onset first says fewer takes: 671 against 703, and 421 against 443
on the tuned list. So the order stays.

What the figures can say, and what they cannot. The line «onset first» is the tool's own loop played again on the
takes of its report, and the last line is the check: for every one of the 195 runs it gives the take the tool kept,
the same verdict and the same number of takes. The line «pause first» is a reading of the script's, for the tool has
no such order: the same five takes at the most, the pause's first (pause 1, onset 1, pause 2, and then onset 2 and
pause 3 while a recogniser writes wrong letters). Read so, no run asks for a take the reports do not hold. Another
reading, one that gave the onset a third seed, would ask for takes that were never made. The rule of a pair's other
word is not in the script: four of the rows have a pair key, and none of their takes was heard as the other word.
And the figures speak of these 195 runs of 113 rows; *guampa*, which ships cut at the onset, is not among them.""")

# ---------------------------------------------------------------- the plan
P = 'notes/PLAN-a1-u06-u08.md'
rep(P, """Every line below that writes the phrase for a unit has the accent now; what this paragraph quotes from the texts keeps their spelling.""",
       """Every line below that writes the phrase for a unit has the accent now. This paragraph was written before the ruling and keeps the spelling of the texts, in what it quotes from them and in the three lines it names for the unit, which the unit writes «Máva ndivépa reiko?», «Máva ndivépa?» and «Máva ndivépa oiko Tania?».""")
rep(P, """The line keeps the frame of the texts («Máva ndivépa ha'e oiko.», cv)""",
       """The line keeps the frame of the texts («Máva ndivepa ha'e oiko.», cv, which writes it without the accent)""")

# ---------------------------------------------------------------- the rules files, the brief, a test's comment
S = 'sound/silent.json'
rep(S, """and it is said again so; its row keeps that cut when it is said again.""",
       """and it is said again so. Its row keeps that cut when the take is said again from its record (tools/make-tts.py --takes) and when the ear's test says it again (tools/hear-sound.py); a plain --redo of the row tries it after a pause only and needs --cut onset with --only, as on that day. The same holds for ndaipotái and hi'ag̃ui, which were left out by ear and were never on this list.""")
E = 'sound/respell.json'
rep(E, """(too like Tomás and Samanta, the children of the same unit); no clip says it today.\"""",
       """(too like Tomás and Samanta, the children of the same unit). Five clips say it since unit 7 (two of unit 6, three of unit 7): at the head of a line the independent recogniser writes «Tarña», «tañia» and «Tanña» in three of the four, and both write it at the end of the test's «Máva ndivépa oiko Tania?» (sound/VOICE.md, «What a native speaker should listen to first», 23).\"""")
B = 'brief/BOARDS.md'
rep(B, """  is: "5 de 8 unidades escritas · 35 sesiones";""", """  is (the examples are of the day five units were written): "5 de 8 unidades escritas · 35 sesiones";""")
rep(B, """then "Hoy hay 5 escritas. Lo entregado queda guardado.\"""", """then "Hoy hay 5 escritas. Lo entregado queda guardado." (with five written)""")
C = 'check/flows-test.js'
rep(C, """//   H  the last written week (whichever it is: A1 unit 5 today)""", """//   H  the last written week (whichever it is: A1 unit 7 today)""")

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
    if p.endswith('.json'): json.load(io.open(p, encoding='utf-8'))
    print(len(es), 'passages of', p, 'rewritten')
