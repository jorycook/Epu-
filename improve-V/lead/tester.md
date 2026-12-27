## summary
Tested the tool as built on branch imp-V (6fe0b9b) from copies under /tmp/claude-0/s/063964463969/scratchpad/improve-V/test. Nothing was written into /home/user/epu-iV or /home/user/epu- (the units worktree was only read). Two sittings: the first was cut short by a restart; its notes and scripts were kept and its results checked again (one measurement of it was wrong and is withdrawn in the notes).

THE CLIPS THAT EXIST ARE SAFE. Said again from takes.json, all 706 come out the same sample for sample with the same records. The tool before and the tool as built give the same clips, records and reports with --takes, with --redo of every other kind of row, with --changed and with hear-sound.py's retakes. No high finding.

THE CUT DOES MOST OF WHAT IT SAYS. Over 195 rows (the trial's 41 with three seeds, 58 short lines the trial did not have, unit 7's 8 rows with their own keys, the 6 course rows without a clip) rows left out fall from 44 to 23, and rows with a take both recognisers write right rise from 64 to 95. g and s gain clearly; r gains before o, u and y and little before e; v least.

TWO MEDIUM FINDINGS.
(1) at_onset cuts where the level never falls. That is half the cuts of lines that open with «Rejútapa» (four rows of units 6 and 7); both recognisers then write the line without its r, and unit 6's week-test line, said again with the defaults, keeps a take both write wrong.
(2) With three tries the cut after a pause gets one seed where it had three. 19 of the 195 rows are heard worse than before, 6 of them left out where they were kept, and three of unit 7's eight rows lose the take both wrote right. «No row that was kept is lost» holds for the trial's seeds only.
Until these are mended, new clips of such lines are safer with --tries 6, which says every take the tool before said.

Two low findings (a count line that adds up earlier runs; a check that passes on nine broken copies) and eight sentences or figures of the notes that do not hold.

Every finding has a script that exits 1 on the tool as built; all seven were run again at the end. Three trial copies of mine, which are experiments and not repairs, show that both medium findings can be mended without losing the gain: rows heard worse fall from 19 to 11 or to 2, none is lost, and the builder's check still passes on them.

Notes: /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/PROGRESS.md
How to run the scripts: /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/README.txt

## findings
  - [0]
    ## id
    V-T1

    ## severity
    medium

    ## title
    The onset cut is made where the level never falls: half the cuts of lines that open with «Rejútapa» lose the r, and unit 6's week-test line comes out worse

    ## seen
    Script 1 (the 12 short r rows of the course, three seeds each, the tool's own at_onset): 36 onset cuts. At 4 of them the level at the cut is within 3 dB of the loudest 10 ms on both sides (0.4 to 2.4 dB before, 1.3 to 2.3 dB after): a1u06d5.p2.x0 takes 1 and 2 and a1u06t.20.l0 takes 2 and 3, both «Rejútapa ko'ẽrõ?». Three of the four lie 22 to 32 ms before the model's place for the r, and both recognisers write them without it: «Eju tapa ko'ẽvo.» / «ejútapa ko'ẽvo». Over every onset cut I measured (/tmp/claude-0/s/063964463969/scratchpad/improve-V/test/scripts/dip2.py): lines that open with «rejútapa» 12 of 24, other «re-» lines 1 of 54, r before another vowel 2 of 63, g, v and s 1 of 237. Of the 8 such takes that were heard, the independent recogniser writes an r in none, and none was kept.
Script 2: a1u06t.20.l0, the man's line of unit 6's week test, has in the folder its second seed cut after a pause («Leju tapa ko'ẽrõ.» / «rejútapa ko'érõ», the large recogniser right). Said again with --redo --verify both, the tool tries onset seed 1 («Peju tapa ko'ẽmo.» / «rejútapa ko'ẽvo»), pause seed 1, onset seed 2 («Eju tapa ko'ẽvo.» / «ejútapa ko'ẽvo»). It keeps the first, which both write wrong, and reports that it stays as a line of a dialogue; the folder's take is never said.
Unit 7's a1u07d4.p1.x4.l0, the same line with its own key: both onset tries lose the r, and the kept take falls from one both write right to «Peju tapã ko'ẽrõ.» (script of V-T2).

    ## cause
    Voice.at_onset in /home/user/epu-iV/tools/make-tts.py takes the argmin of the level in its window and cuts there whatever the level is. It has no test that anything is quiet, where after_vowel returns None when the closure is not 15 dB under the vowel and say() then cuts after a pause. In these takes the model makes no tap: the level is flat within 2 to 3 dB from 80 ms before the cut to 120 ms after it, so the quietest 5 ms is an arbitrary instant, often in the filler's vowel, against the docstring and VOICE.md («Nothing of the vowel before the word is kept»). at_onset returns None only when its window is empty, so the fallback the code has is never taken. Each such cut uses up one of the three tries, and a retake by hear-sound.py of a line that has an onset take (--cut onset --tries 1) has no way back to the pause.

    ## script
    /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/f_no_quiet_place.py ; /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/f_weektest_line.py

    ## fix
    In at_onset, return None when the level at the cut is not a few dB under the loudest 10 ms on both sides; say() then cuts the same seed after a pause and records 'pause', as for a consonant with no closure. My trial copy /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/fix/quiet/tools/make-tts.py does this in two lines, with 3 dB over 80 ms before and 120 ms after: script 2 passes against it and the week-test line keeps the folder's take. With the same test in /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/fix/both/tools/make-tts.py, script 1 passes, unit 7's line gets back the take both write right, and the trial's 41 rows still come out 8 → 2 left out and 13 → 24 with a take both write right. The test refuses 15 of the 141 r cuts and 1 of the 237 g, v, s cuts I measured. The threshold is mine: measure it again, run proof A again (its r rows include «Rejútapa…»), add a line without a tap to check/voice-test.py, and correct the sentence about the vowel.

    ## sure
    certain

  - [1]
    ## id
    V-T2

    ## severity
    medium

    ## title
    With three tries the cut after a pause gets one seed where it had three: rows the tool before kept are left out or kept with a worse take; «no row that was kept is lost» holds for the trial's seeds only

    ## seen
    Script 1 says six rows with both tools (the tool before is read from git). All six are kept by the tool before and left out by the tool as built: «ru» and «Reikuaápa Ka'akupe?» (rows of the trial, --seed 1000), «réra», «vera», «veve», «Vy'apavẽ!» (lines the trial did not have). For ru: before, pause take 2 «Yru.» / «ru»; as built, onset «Yu.» / «lu», pause «Ndou.» / «do», onset «u.» / «du».
Script 2 says three of unit 7's eight rows with their own keys. Each goes from a take both recognisers write right to one the independent recogniser writes wrong: sa'yju «Ssa'yju.», the man's «Rejútapa ko'ẽrõ?» «Peju tapã ko'ẽrõ.», «Rejútapa chendive?» «Tejú tapa chendive».
Counts, before → as built (/tmp/claude-0/s/063964463969/scratchpad/improve-V/test/scripts/table_fix.py): the trial's 41 rows left out 8 → 2 with the builder's seed (none lost), 9 → 6 with --seed 1000 (2 lost), 10 → 3 with --seed 2000 (none lost). 58 other short lines: 10 → 9 with 4 lost; there r (20 rows) goes 3 → 4 left out and 9 → 7 with a take both write right, v (13 rows) 3 → 3 and 3 → 2. Over all 195 rows, 19 have more recognisers writing wrong letters than before.

    ## cause
    ways_to_try gives ['onset', 'pause'] and the take loop goes seed by seed and way by way up to --tries takes: onset seed 1, pause seed 1, onset seed 2. The tool before said the pause with seeds 1, 2 and 3. A line whose good take is the second or third seed after a pause never gets it: all six rows of script 1, sa'yju, and the man's «Rejútapa ko'ẽrõ?», whose two onset tries are the cuts of V-T1. The builder's table compares the tools on the 41 rows and the seeds the cut was tuned on.
The third row of script 2 is the judge's doing: its third try is written right by both bar the acute, the score (the CERs added up, older than the change) ties it with «Tejú tapa chendive», and the first of two equal takes stays.

    ## script
    /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/f_held_out.py ; /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/f_unit7_lines.py

    ## fix
    Give the cut after a pause its other seeds back. Two trial copies of mine, on the same rows and seeds:
(a) /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/fix/both/tools/make-tts.py goes on with the pause's untried seeds only when the tries end with no take a recogniser writes right (it also has the test of V-T1). Script 1 passes. Over the 195 rows: left out 44 → 17, none lost, 11 heard worse, 536 takes said (before 532, as built 495).
(b) /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/fix/five/tools/make-tts.py goes on whenever the tries end without a take both write exactly, five takes at most. Left out 17, a take both write right 106 (as built 95), 2 heard worse, 749 takes.
Either way, say in VOICE.md which seeds the sentence «no row that was kept is lost» is for. Until then --tries 6 says every take the tool before said (V4 was run that way: «ru» is kept at its fifth take and is left out with the default three). A tie of the score broken by the number of recognisers that write wrong letters would mend the third row of script 2.

    ## sure
    certain

  - [2]
    ## id
    V-T3

    ## severity
    low

    ## title
    «onset cuts made: N» adds up the cuts of every run of the process

    ## seen
    The script calls the tool's main() twice in one process. Run 1 says «roho» (one onset cut) and prints «onset cuts made: 1, 0 of them after the second carrier». Run 2 says «aju», cut after a pause with no onset cut, and prints the same line. In my driver, which like hear-sound.py calls main() several times in one process, every retake after a redo of the short v/g/r/s rows printed «onset cuts made: 42 …», also the retakes cut after a pause or run in; that line is the only difference between the two tools' output there.

    ## cause
    ONSET_MADE in /home/user/epu-iV/tools/make-tts.py is a module-level list that at_onset appends to and nothing empties; main() prints its length. It also counts the cut made only to measure the normal take of a slow take, from which no clip is written.

    ## script
    /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/f_onset_count.py

    ## fix
    Empty the list at the start of main(), or drop the global and count the onset cuts from the takes this run tried.

    ## sure
    certain

  - [3]
    ## id
    V-T4

    ## severity
    low

    ## title
    check/voice-test.py passes on nine broken copies of the tool: it does not prove that the filler is said nor where the cut falls

    ## seen
    The check passes with all 14 checks on copies of the tool in which: the filler is never said; the second carrier uses the first carrier's filler; the cut is at the start of the window, at its loudest 5 ms, or at its end; the windows and fades of v, r and g are other numbers; a cut that could not be made is recorded as onset; --cut onset is not made for ñ, m, n, h and ch; hear-sound.py gives the voice tool no --cut for a retake (the text the check looks for left in a comment). It fails, as it should, on six others: a slow take said after a pause, no fade, the cut put at the start of the vowel before, ñ made a default, the pause tried first, a recorded onset take said again after a pause.

    ## cause
    Part 1 tests filler_of and ways_to_try as functions and looks for one line of text in hear-sound.py. Part 2 asks only that the cut lies inside the window, that the sound fades in and that the clip ends with the word. Nothing looks at what the voice is given to say, at the level at the cut, at the numbers of the ONSET table, or calls say_again; no row goes through --verify, so the order in which takes are really said is not checked either.

    ## script
    /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/findings/w_check_vs_broken.py (reads the check's output on each copy; /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/scripts/mutants.py makes the copies)

    ## fix
    Let the check look at what it names. Require the filler in the text Voice.run is given, after each carrier. Compute the level at the cut again and require it to be the lowest of the window. Compare the ONSET table with the numbers VOICE.md gives. Call hear-sound.py's say_again with a stub in place of the voice tool and look at its arguments. Say one row that opens with ñ with --cut onset. Run one short row through --verify with stub recognisers and require the order of its takes. Once V-T1 is mended, add a take without a tap that must fall back to the pause and be recorded so.

    ## sure
    certain


## suspicions
  - v: the filler's vowel may still be heard. The large recogniser writes the filler's own vowel before the word in 22 of 317 onset takes (7 %) against 11 of 492 takes after a pause (2 %), and in 11 of 50 onset takes of v words («evera», «avai eterei», «ovokói»). Two kept clips have it («avai eterei», «asaite»), none after a pause. The level at the cut does not tell these takes from the others and the independent recogniser does not write it, so I could not make a failing script (/tmp/claude-0/s/063964463969/scratchpad/improve-V/test/scripts/lead_vowel.py).
  - g: the cut falls inside the consonant. About 20 ms of the 50 ms the model gives the g are kept, and the cut is at the window's far edge in 12 of 33 takes. The independent recogniser writes the g more often than after a pause (86 % of onset takes against 50 %), but the large one writes the word without its g in 14 of 73 onset takes against 5 of 116 («uata», «uarani», «ueteri»), and three kept clips of 42 are among them (guata twice, guarani). For the listener's list (/tmp/claude-0/s/063964463969/scratchpad/improve-V/test/scripts/first_cons.py).
  - r: the gain rests on the recogniser from the voice's own project. The independent one writes the r in 35 % of onset takes (44 of 126) against 38 % after a pause (71 of 188); the large one in 80 % against 68 %. Kept r clips are typically written with another consonant by the independent one («Koho.», «Pyvuasu rupi'a.», «Tejú tapa chendive»). For lines in «re-» the share of takes nobody writes right does not fall (29 % both ways), though more are written right by both (26 % against 16 %).
  - s: whole, but weaker and shorter. At the onset the hiss lasts about 60 ms against 122 ms after a pause and lies 25 dB or more under its vowel in 13 of 18 takes (1 after a pause). Both recognisers write it.
  - Slow takes: slow_ratio is measured from the cut, and the cut can fall at another place of the consonant in the slow take. In 16 of 84 onset cases (14 words, two seeds, three rates) the tool's ratio differs by more than 0.05 from the ratio by the model's own places, and the verdict differs in 2: «reju» is taken down to rate 0.68 (×1.50) where 0.8 would have done (×1.19 by the places). After a pause the two never differ by that much.
  - Pair words can now come out with different cuts: said again, sa'i stays after a pause (0.63 s, 114 Hz) while sa'y goes to the onset (0.43 s, 103 Hz); sevo'i has 118 Hz and sevói 81 Hz. A length or a pitch that tells the two apart is not the sound the pair teaches. The run-in cut has the same property.
  - hear-sound.py retakes a line that has an onset take with --cut onset alone. For a line the onset cut does not serve («Rejútapa ko'ẽrõ?»: seed 2 gives «Eju tapa ko'ẽvo.») no retake can then pass until V-T1 is mended. Seen through retake_of and say_again on a scratch copy; the whole flow was not run.
  - Older than the change, but it now decides which take is kept: takes are ranked by the CERs added up, so a missing acute weighs as much as a wrong first consonant and the first of two equal takes stays («Tejú tapa chendive» over «reju tapa chendive»). A respelled word is scored against its respelling («Veinte.» / «veinte» loses to «Vvéinte.» / «véinte»).
  - Peak over loudness: the onset takes of guasu stand 18.3 to 19.0 dB over their loudness and those of sa'y 18.0 to 18.3, under the 19.6 dB of the two words that trail off but above the other clips VOICE.md names. After make-sound.mjs they are within 2 LU of the target.
  - The second carrier's path was seen only by forcing it in a broken copy (cuts at like places, 12 words, two seeds); the recognisers did not hear those takes.
  - Not the change's: unit 7's list has «guampa» (a1u07d5.w.guampa), which the tool refuses as not Guarani spelling until sound/respell.json has the entry that /home/user/epu-iV/sound/trials/onset/respell-try.json has.

## found_right
  - --takes on the whole list (3 threads): 706 of 706 clips the same sample for sample as /home/user/epu-iV/sound/A1/voz; takes.json, manifest.json and voices.json the same, the date aside.
  - Tool before against tool as built, the same commands on scratch copies: --takes of 313 takes of every kind identical; --redo --verify both of 45 rows of every kind that is not a short v/g/r/s line gives 782 identical clips, records and reports; --changed with nothing changed says nothing with either; --dry-run prints the same 1565 lines.
  - hear-sound.py's retakes (ryguasu, remba'apo with its slow take, ka'a, vaka; two seeds each) give the same folders and reports with both tools. Every one of the 706 records has a cut (pause 613, closure 93), so a retake of an existing clip always passes --cut and never meets the onset cut. A recorded onset take is retaken at the onset with the expected seed, and its slow take follows.
  - --redo of the 21 existing short v/g/r/s clips and the slow take of Remba'apo: none is lost, 17 become onset takes, 4 keep the same clip, 6 are heard better and 1 worse (a1u06t.20.l0, finding V-T1). After make-sound.mjs all are within 2 LU of the target.
  - The gain holds with other seeds on the trial's rows: left out 8, 9, 10 → 2, 6, 3 and a take both write right 13, 11, 13 → 24, 19, 20 (the builder's seed, --seed 1000, --seed 2000). g and s gain on the 58 other lines too (g: left out 4 → 2, both right 6 → 11).
  - Unit 7's own rows, with their keys: vosa and ryguasu rupi'a are kept where the tool before leaves them out; sapatu, viru and vosa are written right by both at the first take.
  - Edge runs, 45 rows with every option (capitals, quotation and question marks, g̃, a nasal or accented first vowel, first vowel i, two words, two sentences, Spanish rows, respelled names, slow takes; --cut with --seed, --tries 1, --redo, --pitch, --voices, --verify ivan, --format wav, --changed, --takes, --prune): no crash. The onset cut is tried exactly where the notes say, the fallback to the pause works, and --takes from takes.json and from tts-report.json gives 37 of 37 and 36 of 36 clips the same sample for sample.
  - Proof A again with the tool as built: 15 of 15 r rows and 36 of 36 hard words equal the builder's port and the reference, take for take. The refactor changed nothing (42 of 42 rows of V2 the same).
  - Figures recounted and right: the V2 table for the 41 Guarani rows (8 → 2, 13 → 24; 12 → 3, 10 → 19; the 196 others the same take for take), the worklist's trial table, 21 and 33 of 36, 13 and 8 of 15, the m of vosa in 18 of 18 takes, 361 onset cuts with none after the second carrier, 69 against 54 without a filler, 29, 19 and 13 against 28, «no gain» for the long lines, and V4's 45, 27 and 7 of 9.
  - Measured on the clips: the final trim takes nothing off the start of an onset take (0 of 197); no onset clip reaches the trail-off mark of 19.6 dB (highest 19.3); the s is whole.
  - Nothing else reads a take's cut (the tools, the check, the app's build); sound/trials is not taken into the app's lists; the diff touches no clip, no list and no file the app reads; the clips are in git, so a fresh checkout has them and --changed says nothing.
  - The builder's check passes on the tool as built (14 checks) and fails, as it should, on six of fifteen broken copies.

## weak_checks
  - /home/user/epu-iV/check/voice-test.py passes on nine broken copies of the tool (finding V-T4). What it calls «the onset cut's filler» and «where the onset cut falls» is the function filler_of and a cut that lies somewhere in the window. It never runs a row through --verify, so the order in which takes are really said is not checked: my trial copy that says five takes passes all 14 checks.
  - Its part 2 says kept takes again «one of each kind», but the folder has no onset take yet, so that kind is not checked until the first one ships (the check says so itself).
  - The V2 table and proof A are in-sample: the same 41 rows and seeds the cut's windows were chosen on. Proof A runs --cut onset --tries 6, the onset cut alone, so it proves that the port equals the reference and nothing about the default order of three tries.
  - «A recogniser writes one more letter before the word in 2 of the kept clips, against 5» holds by the builder's measure, which mostly counts the independent recogniser's «Y…» and «Ss…» after a pause. The filler's own vowel, written by the large recogniser, is not what it counts (first suspicion).
  - V4's «kept with the defaults 27 of 45» is with --tries 6, as the worklist asked: 7 of the 27 are kept at their fourth to sixth take. With the default three tries and the course's keys, of the six short v/g/r/s rows without a clip the tool as built keeps roho, vy'a guasu and ro'y and leaves out roju, ru and vúrro (the tool before leaves out five); my run is in /tmp/claude-0/s/063964463969/scratchpad/improve-V/test/out/noclip/after.
  - «Kept» needs one recogniser of two, and for r that one is nearly always the large recogniser, which is from the voice's own project (third suspicion).
  - node check/sound-test.js was not run by the builder in the worktree (the builder says so), and not by me.

## wrong_figures
  - /home/user/epu-iV/sound/VOICE.md, «The onset cut», the table and its lead-in («238 rows», «s | 11», «r, g, s, v together | 42», «the kept one-word clips of the 42 rows», «two seeds of the same 238 rows»), and the header of /home/user/epu-iV/tools/make-tts.py («Measured with this tool on 42 such lines»): one of the 42 is b135.f «Siete.», a row of the Spanish voice, cut after a pause in every run and heard by one recogniser. The reports have 237 Guarani rows, 41 that open with v, g, r or s, 10 with s, and 474 takes for the two seeds. The counts themselves stand for the 41 (8 → 2, 13 → 24). VOICE.md's own next paragraph has «s 5 → 13 of 20» and the tool's docstring «12 takes of 82».
  - VOICE.md «(the three it leaves out fail inside the word: achegety, chemandu'a, ha'eño)»: in the reports under /tmp/claude-0/s/063964463969/scratchpad/improve-V/evidence chemandu'a is kept by the cut after a pause (three of its six takes are written right by both, «Che mandu'a.» / «che mandu'a») and left out by the onset cut, whose six takes go wrong at the first letter («Ssemandu'a.» / «ese mandua»). It fails at the cut, not inside the word.
  - VOICE.md «in the trial of 35 lines that gained ñemuhára, ñúme and chero'y, and lost ñu, chipa and chemandu'a»: the reports of that trial lose ha'eño as well (and, among its v lines, vera).
  - The header of /home/user/epu-iV/tools/make-tts.py «no better for ch, h, nd, n and ñ, worse for m and mb»: by VOICE.md's own figures (takes both write right, after a pause → at the onset) ch falls 55 → 45 of 82 and ñ 15 → 10 of 26, as much as m, 43 → 33 of 62. Only h, nd and n are «no better» (35 → 34, 27 → 25, 15 → 14).
  - VOICE.md «no row that was kept is lost»: true for the trial's seeds. With --seed 1000 two of the same 41 rows are lost (ru, Reikuaápa Ka'akupe?), and of 58 other short lines four (réra, vera, veve, Vy'apavẽ!): finding V-T2.
  - VOICE.md and the docstring of at_onset, «Nothing of the vowel before the word is kept»: at 15 of the 141 r cuts I measured the level does not fall at the cut, and in three of the four on the course's own rows the cut lies 22 to 32 ms before the model's place for the r and both recognisers write «Eju tapa…»: finding V-T1.
  - VOICE.md line 371 still says «There are two cuts.»; the tool has three, and the two old ones are described before the new one is named.
  - VOICE.md, «Takes and seeds» (line 540), still says «for a line that opens with p, t, k or j: the other cut with the same seed, then the next seed»: a short line that opens with v, g, r or s now alternates the same way, and so gets one seed of the cut after a pause where it had three.

## not_tested
Nothing was heard by ear: everything about how a clip sounds comes from two recognisers, the level contour and the model's alignment.

The app's suites (node check/sound-test.js and the browser suites) were not run: the diff touches no file the app reads, and their timings on this shared machine are other agents'.

hear-sound.py end to end on an onset take (make-sound.mjs, the MP3, its three hearings, try_seeds) was not run; only retake_of, say_again and the loudness of the 22 redone clips.

Unit 8 is not written. Unit 7 was read at commit 41aa8e7 of branch units-6-8 and its sound list built in my scratch copy; the unit is still being edited (its worktree had uncommitted changes when I finished), so its rows and keys may change.

Thread counts 2 and 3 on this machine only; no other machine.

The second carrier's cuts were made by forcing the path and were not heard by the recognisers.

My three trial copies were run on the rows named and pass the builder's check, but proofs A and B were not run again with them, and the 3 dB threshold rests on the 378 cuts I measured.
