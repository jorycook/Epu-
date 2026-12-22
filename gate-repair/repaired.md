
## summary
All eleven findings are repaired or closed the way the rulings ask, the small things of B7 are done, and every check the two testers called weak now fails on a broken copy of the built app or is renamed to what it proves. Ten commits on gate-G, from 860c1b6 to b6a635e (the worktree started from 17cee10), each pushed to epua-wip/gate-G. The four suites pass on the last build (/home/user/epu-gG/epua-app/dist-g, version 21825b5c7a).

What changed for a learner, in short. The save is form 2 and carries a measure of the course, so no published older build and no copy with less course writes over a learner's progress or takes its code, and this build reads every form-1 save and code whole. A sealed day says «N escritas» only where the save proves the number. Two open tabs no longer undo each other: a tab adds only what was done in it since it last read or wrote, and a progress replaced whole in another tab ends this tab's at once, on any screen. Unit 5 day 4 asks for three phrases, two of them questions. The mission's row says which week its day belongs to and no day loses its name to it. A «Lo usé» tapped by mistake can be taken back that day; Progreso's «Practicar» leads to the week test when that is next; a plan cannot count days nobody studied as days behind.

Left for the lead to decide: the card where the written path ends (it names fewer days with the mission's row), the voice's three rows of unit 5 day 4, and the testers' suspicions that no ruling covers (listed under not_fixed).

## worktree
/home/user/epu-gG

## branch
gate-G

## head
b6a635ed11686d862fd3ad6a6e003fc7a9a59d86

## fixed (25)

### fixed[0]
**id:** SV-1 and older-build-word-not-counted (rulings A4, B4)
**what:** A sealed day never says fewer written words than its lesson wrote. The engine's save marks a day whose writing begins under a build that counts (one new key of a day's progress, kb, set when ks first goes to 1; it goes through the engine's save, checked() and the step table). The day's page says «N escritas» only when the count is the day's whole list or the day carries the mark, and otherwise leaves the written words out, as a day from before the count does. The review day is treated the same way.
**check:** check/flows-test.js part R, step «R12 «N escritas» is said only where the save proves it», with the real builds 8a9117c, 872e705 and 17cee10 served beside mine: «a lesson whose writing the build of 872e705 began (2 of its 4 words, which that build does not count) and this build ended: the sealed day does not say «2 escritas» of a lesson that wrote 4; it leaves the written words out» (the same for 8a9117c); «a lesson that the newest build of form 1 began (kn 2) and one of the two first builds ended and sealed: read by this build, the day does not say «2 escritas»…»; «the whole lesson with this build, in two visits (1 word, then 2), one word of its list typed on another day: … sealed it says «3 escritas»»; and the review day. Failed on the unrepaired site, passes now. The tester's f-kn-undercount.js passes on my build.

### fixed[1]
**id:** SV-2 (rulings A1, A2)
**what:** The save's form number is 2, and its text carries beside it a measure of the course (for each level, its written sessions). Every published build keeps off a save of form 2 and refuses its code; a copy of this form with less course keeps off a save with more, shows the same notice and refuses its code. This build reads a save and a code of form 1 whole and writes form 2.
**check:** flows part R, step «R11 a save of form 2, and every build published in form 1», for each of 8a9117c, 872e705, f9d98cc, bbaeee0, bd85b6d and 17cee10 read from the repository's history: «the build of <commit> opened on the save of form 2 shows the week path with «Hay una versión más nueva de la app» and writes nothing (a place marked, a day opened)», «a tab of the build of <commit> that was open before this build saved writes nothing over the save of form 2…», «a progress code copied from this build is refused by the build of <commit>…», «the save that the build of <commit> wrote (form 1) is read whole by this build…». Step «R14 a copy with less course keeps off the save of a copy with more» (the course doctored in the test, one unit fewer and one unit more): «the copy with one unit fewer, opened on a save of this build, shows the week path with «Hay una versión más nueva de la app» and writes nothing: the days, the week test and the notebook entry of the unit it lacks stay in the save».

### fixed[2]
**id:** SV-3 (ruling A1)
**what:** A words lesson left in «¿Te acordás?» keeps its place: no published older build writes over this build's save any more, so the steps those builds do not know (kq, kc, km) are no longer dropped. Nothing is carried through older copies.
**check:** The R11 checks above («…writes nothing…»). The tester's f-kq-dropped.js passes on my build: «after the old build saved once, the lesson still opens where it was left («Palabra 4 de 8»)».

### fixed[3]
**id:** SV-4 (ruling A5)
**what:** When a save of form 1 comes home in which an older copy marked chips in `exposure` after the log existed, each place of that week that the log does not hold for that week is counted once (in checked(), for saves of form 1 only). After that the log alone counts.
**check:** flows part R, step «R9 a save that an older build wrote last», with 8a9117c and 872e705 run after the newest build of form 1: «the place marked in the older copy counts once, beside the one in the log: Progreso says «esta semana 2 · en total 2»» and «opened again, the count is the same: a place taken over from the older copy's chips is not taken a second time».

### fixed[4]
**id:** SV-5 (ruling A2)
**what:** This build keeps off a save of its own form made with more course, so a later unit's day, its count of written words and its notebook entries stay as the later build saved them. Nothing is carried for days this build does not know.
**check:** flows R14: «this build, opened on a save of the copy with one unit more, shows «Hay una versión más nueva de la app» and writes nothing, by a place marked or by a code pasted: the day of the unit it lacks, its count of written words and that unit's notebook…» and «the tab of this build, open before the larger copy saved, writes nothing over that save…».

### fixed[5]
**id:** A3 a code from a later build
**what:** A code of a higher form, or of this form and more course, is refused and the screen says why, on the goal screen and inside Progreso's sheet. Any other code that cannot be read keeps today's words.
**check:** flows R14: «a progress code of a build with more course is refused by the copy with less, and its first screen says why: «Ese código es de una versión más nueva de la app. Cerrá la app, abrila de nuevo y pegalo otra vez.»; nothing is saved», «a progress code of a build with more course, pasted on Progreso: the sheet says … inside its box, and the progress here is untouched», «a code that cannot be read keeps its own words there».

### fixed[6]
**id:** A6 doneMore and A8 the page of a rule
**what:** doneMore is read from saves of form 1 for good and is never written by a save of form 2; README says what is read from form-1 saves and why. The saved page of a rule (tp) is read as 0 from every save of form 1.
**check:** flows R9: «and the next save is form 2: the round and the count are inside `done` again, nothing stands beside it…», «a doneMore in a save of form 2 is not read (the day's round is not done) and not kept». flows step «R13 the page of a rule in a save of form 1»: «the build of f9d98cc leaves the page of a sealed day's rule in its save while another day is the one picked (tp 1, form 1). This build reads the page of a save of form 1 as 0: the rule of the day picked, never opened, is offered with «Empezar con la regla»…».

### fixed[7]
**id:** two-tabs-removed-comes-back (ruling B1 a and b)
**what:** (a) What a tab adds to another tab's save is what was done in that tab since it last read or wrote: of the «lo usé» log, the words typed and the days with study only what it added since, and an entry it took back is taken out. The count a screen says is reckoned from what is saved. (b) A progress replaced whole in another tab (erased, begun again, a code pasted, an erase or a paste taken back) carries a new mark in the save, `born`. A tab that finds another mark saves nothing it held and opens the app again on what is stored, at once and on any screen: a day's page, a lesson, a week test, a part of the level exam, a heard question; also when the browser did not tell it (at its next save, or when it is shown again). The first screen after an erase is the first question. «Deshacer» of an erase or a paste is withdrawn once the other tab has studied on the new progress.
**check:** flows part R: step «R15 two tabs: a mark taken back in one tab stays taken back when the other saves» («tab B marks the mission: the save holds the mission's entry alone (the mark that tab B merely still held, and tab A took back, is not written again)», «and the day's page counts what is saved: «Quedó anotado: esta semana 1, en total 1.»»); the steps R16 («a tab left on a sealed day's page, its mission open, when the other tab erases everything («Sí, borrar todo»): at once it is on the goal screen, at its first question…», «and it wrote nothing: the save is the fresh start the other tab wrote, to the letter…», the same for a tab left in a lesson, for a tab that was not told, and for a code pasted and taken back; «the tab that erased no longer offers «Deshacer»…»). Part K step K7 («a week test on its third question (it is in the save), and the other tab erases everything: this tab is at once on the goal screen…», the same for part 1 of the level exam) and part L step L18 («a heard question, its clip sounding…, and the other tab erases everything: … the sound stops, and the save is the fresh start the other tab wrote, to the letter»). The tester's takeback-tab.js passes; mended copies of erase-tab-taps.js and erase-tab2.js pass (see for_the_lead).

### fixed[8]
**id:** B1(c) the session picked and the page of its rule travel together
**what:** When a tab changed the session picked or the page of its rule since it last read or wrote, replay() writes both from that tab, so a page turned in one tab is never the page of the day the other tab picked.
**check:** flows step «R17 two tabs: the page of a rule is saved with its day»: «tab 1 stands on the first form of the rule of a1u01d1; tab 2 has done that day's grammar lesson (the day is sealed) and opened the next day, a1u01d2: the save picks it, on page 0», «tab 2, back from the week path on a1u01d2: «Empezar con la regla», and the rule opens on its first form (nobody opened it)», «the app opened again: the next day's button is «Empezar con la regla»». The two-tab script was made first and seen failing.

### fixed[9]
**id:** u5d4-one-phrase-to-say (ruling B2)
**what:** Unit 5 day 4 gives its round three phrases, two of them questions: a1u05d4.p1 example 3 is the question alone («Moõpa oĩ che aranduka?») and a1u05d4.p2 example 0 the question alone («Araka'épa reho mbo'ehaópe?»). No Guarani was written. The day's mission is now «Moõpa oĩ che aranduka?». tools/build-course.mjs refuses a written study day whose round has fewer than three phrases, and lists as a warning a form with no phrase to say (two today: a1u01d4 point 0, a1u03d4 point 1).
**check:** flows part R, step «R10 small things said right»: «the round of each of the 25 written study days asks for three phrases, one at least of each of the day's forms that has a line to say (2 forms have none, and the course's build lists them)»; it failed on the unrepaired course for a1u05d4. The tester's d4-say.js: the finding's three checks pass («…is more than one phrase», «the learner says at least one question aloud…», «the mission of the day is not «Che róga opyta Itauguápe.»»); its two checks of the state as it was found fail, as they should.

### fixed[10]
**id:** mission-row-other-week (ruling B3)
**what:** On the path of another week the mission's row says which week its day belongs to: «Una frase del día 6» and, on a line of its own, «de la semana 1». Where the row has given way to a door beside the button, the door says «Misión de hoy · Semana 1». It fits at 375 px.
**check:** flows part W: «on the path of the week after its day's, the mission's door beside the button names that week («Misión de hoy · Semana 1»)», «and among three doors it names no day («Misión · de hoy»): its accessible name says the day and the week», «and that door opens the day it means, with its mission»; check/platform-test.js has Main states with the row on another week's path. On a copy of the build where the row does not name its week, part W fails (116 passed, 3 failed). The tester's mission-week.js passes.

### fixed[11]
**id:** names-check-without-mission-row (ruling B5)
**what:** The layout was repaired, not only the check: with the mission's row every day of the week on show keeps its name in every state a learner can reach, at every level. Where the callout would cover a name, the row gives way to a door beside the button, and with a review waiting three doors stand in one row. tools/smoke-boards.mjs now reckons the row, and the browser checks of the names have states with it.
**check:** tools/smoke-boards.mjs: «Main.dc.html [every day named]: ok (4508 states of the 52 units of the six levels, as if all were written. Without a mission, 1628…; With the mission's row, 2880…)». flows part W, W2: «and in each of the 114 of them looked at again with the mission's row of a day sealed today (406 rows): every day still shows its name, the mission's door is 44 px, inside the callout, its words whole, and it says which day it means…», «with a week of long titles and the mission of a day sealed today, the mission's row gives way: its door stands beside the button («Misión de hoy · Día 6», «Empezar»), and every day is still named», «with a review waiting as well, the three doors stand in one row…». The tester's smoke-mission.mjs, mended to the new reckoning, says ok for its 1432 states (104 lost a name before).

### fixed[12]
**id:** check-mission-row-later-day (rulings B6, C3)
**what:** A check now looks at the week path the day after a day was sealed, while its mission is still open, and fails when the row is there. The older check, which looked after «Lo usé», is renamed to what it proves.
**check:** flows part Y, Y4: «the next day, the mission still open, the week path names no mission: its row is for the day the day was sealed» (and «and the day's page, opened again from the path that next day, keeps the mission open and calls it that day's»). On a copy of the build with the date test of Main's sealed day removed, part Y fails in exactly that check. Renamed: «eight days on, the mission marked as used, the week path still names none…».

### fixed[13]
**id:** B7 what counts as a progress (holdsSomething)
**what:** A save that holds only marks of «lo usé», or only a week test or mini exam left under way, counts as a progress: it has a code, its code is taken, and an erase keeps it for the way back. A draft of the level exam counted already (it is in `exams`); the day sealed last alone says nothing without its day and is not asked.
**check:** flows part R, step «R18 what counts as a progress»: «a save that holds «lo usé» marks and nothing else is a progress: the app says there is one to take along, and its code, pasted on a phone with nothing, is taken and brings it», «and erased, it is kept for the way back, which stores it again to the letter», the same two for a week test left under way, and «a save that holds nothing is no progress…». Before the repair R18 and R19 together: 4 passed, 6 failed.

### fixed[14]
**id:** B7 plan.from larger than the sessions done
**what:** Where a save is read, a plan's count of sessions behind it is bounded to the sessions done at its level (also for the plans kept of other levels).
**check:** flows step «R19 a plan cannot claim more sessions behind it than were done»: «a plan begun today that claims 46 sessions behind it, with one day done: Progreso says «Vas al día», and counts no day behind» (it said «45 días atrás» before), «and the next thing saved writes the plan with the one session that is behind it…», «a plan made again after two days done keeps its two sessions behind it».

### fixed[15]
**id:** B7 a «Lo usé» tapped by mistake
**what:** On the day of the tap the day's page offers «Deshacer» beside «Lo usaste». It takes the mission's entry out of the log and nothing else, under whatever place it was logged, and the mission is open again. Nothing new is saved: the engine's usage now tells which missions were marked today.
**check:** flows step «R20 a «Lo usé» tapped by mistake is taken back on the day's page, that day»: «the mission of a learner who named no place is logged under «otro», a place with no chip on Progreso; the day's page, that day, offers «Deshacer» beside «Lo usaste», 44 px at least, outside the line a screen reader is told», ««Deshacer» takes the entry out of the log and nothing else: the mission is open again, with «Lo usé»», «the next day the sealed day still says «Lo usaste», and «Deshacer» is not offered…», «a place marked on Progreso and the mission of that same place, both today: «Deshacer» on the day's page takes the mission's entry alone…». Before the repair: 2 passed, 4 failed. check/platform-test.js looks at the three states (used today with the way back, used on an earlier day, taken back).

### fixed[16]
**id:** B7 the two points of unit 5, and the hand list of pages
**what:** a1u05d1.c1 and a1u05d5.d4 point to page 2 of their days, where the words the question asks about are taught; no spoken text changed. flows W's list of questions placed by hand has 41 questions, 20 of them of unit 5, with a tripwire for a unit that has none. tools/build-course.mjs says in its own comment that it checks that a point is written, not that it is the right page, and README says the points were read by a person, not proven.
**check:** flows part W: «for 41 questions placed by hand (of review days, of week tests, of days whose two forms are easily mixed), the engine gives the page each one drills», «every written unit whose questions name their pages has questions in that list, placed by a reader: three of each unit at least», «a mistake at a1u05d1.c1 offers «Ver la regla: jai- / ñai- · roi- · pei-», and it opens that page (Semana 5 · Día 1)». On the unrepaired course part W: 117 passed, 4 failed (the two points named, and what follows from them).

### fixed[17]
**id:** B7 Progreso's «Practicar» with the week test in use
**what:** With an area under the line and a week test still to take as the session in use, the step's line reads «Sigue la prueba de la semana: la vuelve a medir.» and its button, «A la prueba», opens the test's own page with that test picked. A pick left on a test that already has its result leads to the practice of the next day, which it picks.
**check:** flows step «R21 Progreso's step for an area under the line, when the session in use is a week test»: «with the week test next and an area under the line, the step says «Gramática: 3 de 8, bajo la línea», «Sigue la prueba de la semana: la vuelve a medir.», and its button says where it leads: «A la prueba»», «the words fit: the title and its line end before the button, the button is 44 px and stands inside the card», «the button opens the week test's own page («Empezar la prueba»), with that test picked: no lesson that is not written», and two more for a day next and for a pick left on a taken test. Before the repair: 4 passed, 3 failed (the learner read «En preparación»). Platform state «behind the plan, a weak area, the week test next»; part N whole still passes (151 checks).

### fixed[18]
**id:** weak checks: the older build played by hand, the later version that no build wrote, R2 (rulings C1, C2)
**what:** R9 runs the real builds 8a9117c and 872e705 after the newest build of form 1, served at this build's address from the repository's history (helper published(), which part K already had; a shallow clone makes the run say SKIPPED and end on «PASS, BUT N GROUP(S) OF CHECKS NOT RUN»). The hand-edited older build is gone. A save of a later form is now a state that occurs, and R11 runs every published build on it. Parts K and L were rewritten as section D of the rulings asks (K5, K6, L9, L12): an older build on a save of form 2 writes nothing, and a form-1 save with a run, plays, marks and read counts is read whole.
**check:** flows R9, R11 and R12 as quoted above; part L: «a heard question played once … in a save of form 2; then the build published before … opens the save: its week path says «Hay una versión más nueva de la app», and it writes nothing…», «a week test left with the newest build of form 1 …: this build … reads the run whole…». In the final run no group of checks was skipped.

### fixed[19]
**id:** weak check: Y4 «a day sealed by taps»
**what:** The day's three lessons are now done by taps in that flow (the grammar lesson with its round said, the words lesson with every word written, the reading), so «3 escritas» and «3 frases dichas» on the sealed day are what the lessons saved, not a count the check wrote into the save.
**check:** flows part Y, Y4: «the sealed day says what it came to: the forms and the words counted from the course, the words written as the words lesson saved them and the phrases said as the round saved them, all three lessons done by taps («Hoy: 2 formas, 7 palabras, 3 escritas y 3 frases dichas.»)». Broken copies: a words lesson that writes without counting → part Y 98 passed, 1 failed (this check alone); a round that does not save that it was said → this check and three of Y1 fail.

### fixed[20]
**id:** weak check: W1 «the map opens the sealed day again, and nothing saved moves»
**what:** The save in that flow now holds a day sealed yesterday and a mark of «lo usé»; the check compares the day sealed last, the log and every step; and a lesson of the sealed day is done again to its end, after which nothing may have moved and no mission may come back to the path.
**check:** flows part W, W1: «a lesson of the sealed day done again to its end (its reading) seals nothing a second time: the save still names the day sealed last and yesterday's date, the log of «lo usé» and every step are as they were, and the page still says «DÍA SELLADO» and «En este día», not a day complete today»; «the app closed and opened again: the path opens on the learner's own week 2, with the callout of the day that is next, and no mission's row beside it». On a copy where a lesson done again seals the day anew: part W 121 passed, 2 failed (these two). The tester's relook.js passes on my build.

### fixed[21]
**id:** weak checks: the callout's height with the mission's row; the words written over two sittings
**what:** Both have checks that fail on a broken copy. The callout: W2 and the long-titles states with the row (see names-check-without-mission-row). Two sittings: step R12's lesson done in two visits.
**check:** On a copy whose callout forgets the row's height: part W 114 passed, 5 failed. On a copy whose count forgets what an earlier sitting wrote: step R12 7 passed, 1 failed («the whole lesson with this build, in two visits (1 word, then 2) … sealed it says «3 escritas»: what the lesson wrote over both visits…»).

### fixed[22]
**id:** weak check: platform-test «sealed today, <day>»
**what:** The page of every written day sealed today must name its mission, whatever the engine answers when asked for one: every written day has a mission (a study day has three phrases to say or more, which the build now enforces, and a review day takes its phrases from its week). A day that lost its mission is no longer passed over as a day that never had one.
**check:** check/platform-test.js, section screens: «sealed today, with its mission, <day>» says «MISIÓN DE HOY» for all 30 written days. On a copy whose review days give no mission the section ends with 8 problems: the five review days in that state, and three Main states that need a review day's mission.

### fixed[23]
**id:** weak check: Y «the code copied before erasing brings the progress back…»
**what:** The learner's save in that flow is one that lessons leave (a day sealed today with its round said, its words counted and its round «¿Te acordás?» kept, the mission's mark and a chip, a second day under way, a mistake that waits), written once by the app itself; after the paste every field of what a learner did and chose is compared with it to the letter.
**check:** flows part Y, Y6: «the code copied before erasing brings the progress back to the letter: the steps of each day (the round said, the words counted, the round «¿Te acordás?», a day left under way), the day sealed and its date, the log of «lo usé» with the mission's mark, the words written, the days with study, the mistake that waits and the goal's answers», «and nothing else of the save differs but what is the pasted copy's own (its place on the path, its mark, the measure of its course)», «and Progreso counts the uses as before the erase». On a copy whose code leaves out the day sealed and the round said, the first of them fails and names `done` and `sealed`.

### fixed[24]
**id:** weak checks renamed to what they prove: two tabs on quiet screens, Y5's chips
**what:** Y's two-tab checks say that both tabs stand on Progreso, and the erase check that the second tab stands on the week path; their comments and R4d's name the steps that look at a tab on a day's page, in a lesson or in a test (R15, R16). Y5's check says that its save holds no log yet and that the chips an older copy marks once the log exists are step R9's, with the older builds themselves.
**check:** flows part Y: «two tabs, both on Progreso: a place marked in each is in the log, neither written over», «a mark taken back in one of them goes, and the other tab's mark stays (both tabs on Progreso)», «another tab of the app, standing on the week path, takes the fresh start by itself…», «a save that holds no log yet (the chips of the builds from before it, in `exposure`): the chips marked this week count in the week and in the total…». What they did not prove is proved by R15, R16 and R9, quoted above.

## not_fixed (7)

### not_fixed[0]
**id:** the card where the written path ends, with the mission's row
**why:** Not touched, and it names fewer days with the row. In A1's last written week, on the day its last day is sealed and its test taken, four of the six days stay unnamed where two did, and with a mini exam open all six. The brief has a standing exception for this card, so whether it should give way as the open callout now does is the lead's decision. Every other state names every day (smoke-boards, 4508 states).

### not_fixed[1]
**id:** SV-3 for saves written before this build
**why:** The place in «¿Te acordás?» (kq, kc, km) is gone from a form-1 save that one of the two oldest builds wrote last: nothing in such a save holds it, so it cannot come back. From a save of this build on, no older build writes over it (ruling A1).

### not_fixed[2]
**id:** SV-4: a chip un-marked in an older copy
**why:** It stays counted: the save cannot tell it from a chip still marked. Ruling A5 says to leave it.

### not_fixed[3]
**id:** the price of ruling A4
**why:** A day that a counting build of form 1 sealed whole, with one word of its list typed on another day (a count short of the list and no mark), no longer says its number: the save cannot prove it, and the two states the testers made cannot be told from it. Such a day reads «Hoy: 2 formas, 8 palabras.» without the written words.

### not_fixed[4]
**id:** f-later-kn-dropped.js as written (SV-5's script)
**why:** It still ends with 2 failed checks on its hand-made save: form 1 holding a day of unit 6. No build can write that save, and rulings A2 and A7 say not to carry what this copy does not know. What stands in its place is the fence, proved in R14 with a build that has one unit more. Likewise f-old-chip-uncounted.js (2 checks), f-8a9-drops-notebook.js (it stops) and the seams tester's oldbuild.js cannot walk their paths any more, because the older build now writes nothing over this build's save and refuses its code; their form-1 versions are R9, R11 and R12.

### not_fixed[5]
**id:** the testers' suspicions that no ruling covers
**why:** Not touched, only reported. «En total» for a learner of an older build counts one week's chips (a wording question: should it say since when). Two tabs in the same round of the same words lesson: steps are merged by the larger value, and km is a mask, so two tabs' misses are not joined (rare; reasoned by the tester, not run). The mission's row tapped on another week's path: the way back shows the week of that day, as after any sealed day looked at (perhaps meant; mission-week.js names it as right). A wrong answer of the level exam's part 1 that is not in the notebook (outside both lenses). An older build that erases beside a tab of this build on a save still in form 1 writes no mark, so this build's tab is not ended by it (a narrow case that ends with the first save of this build).

### not_fixed[6]
**id:** missions that name a place: a1u03d6 and a1u04d2
**why:** Not among the findings or rulings; the tester's unit5-say.js prints them beside day 4's: «Reikuaápa Ypakarai?» and «Che angirũnguéra Paraguaigua.». Content, for the lead: a `mission` field on each day would name another of its phrases.

## suites
All four on the last build, /home/user/epu-gG/epua-app/dist-g (version 21825b5c7a, built from the tree of b6a635e's app sources), one after the other, 21:54 to 23:19 UTC on 13 Dec.

1. node ../check/flows-test.js dist-g, whole: 1406 checks passed, 0 failed, FLOWS TEST PASS, no group skipped; 65 min 37 s (it was 1251 checks and about 53 minutes). Minutes by part, from the run's own last line: A 2.9, B 0.6, C 0.6, D 1.2, F 0.7, G 0.2, H 1.6, I 3.6, Y 6.1, R 10.4, V 2.6, S 2.6, W 3.6, N 4.3, K 19.1, L 5.6.
2. PLATFORM_OUT=… node ../check/platform-test.js dist-g, whole: PLATFORM TEST PASS (11 warnings), 352 states of 21 screens, 15 min 10 s. The warnings are of the kinds the suite had before (decoration of Hablar and Escribir past the frame, words of a reading and keys narrower than 44 px, Guarani inside Spanish strings and labels, one Guarani word broken across lines, four states that do not start on an h1); none is of a screen or a state I changed.
3. EPUA_TESTDIR=dist-test-g PORT=8965 node check/app-check.js: APP CHECK PASS (its six groups checked).
4. PORT=8966 node check/sound-test.js: «sound path: all checks passed» (its seven sections).

After that run I changed only the flows test's usage note (the timings, read from the run's line), the margin a run keeps before midnight (80 minutes for a whole run, 35 for one or two parts; it was 60 and 15) and README, in commit b6a635e; parts G and F run with the committed file: 11 passed, 0 failed.

Also on the last tree: tools/build-course.mjs --check «Content checks passed.» with two warnings (forms with no phrase to say: a1u01d4 point 0, a1u03d4 point 1); tools/lint-board.mjs every board ok; tools/smoke-boards.mjs «all boards ran»; tools/deep-holes.mjs 426 unresolved holes, as before; tools/sound-list.mjs A1 «nothing in it changed» since the commit of B2.

Logs: /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/final-flows.log, /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/final-platform.log, /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/final-appcheck.log, /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work/final-sound.log.

## files (22)
- /home/user/epu-gG/README.md
- /home/user/epu-gG/brief/BOARDS.md
- /home/user/epu-gG/brief/BRIEF-core.md
- /home/user/epu-gG/brief/CONTENT-BRIEF.md
- /home/user/epu-gG/check/flows-test.js
- /home/user/epu-gG/check/platform-test.js
- /home/user/epu-gG/content/a1/parts/u05-d1.json
- /home/user/epu-gG/content/a1/parts/u05-d4.json
- /home/user/epu-gG/content/a1/parts/u05-d5.json
- /home/user/epu-gG/content/a1/u05.json
- /home/user/epu-gG/epua-app/check/app-check.js
- /home/user/epu-gG/epua-app/src/gn-app.js
- /home/user/epu-gG/project/Goal.dc.html
- /home/user/epu-gG/project/Main.dc.html
- /home/user/epu-gG/project/Progress.dc.html
- /home/user/epu-gG/project/Today.dc.html
- /home/user/epu-gG/project/gn-course-a1.js
- /home/user/epu-gG/project/gn-course.js
- /home/user/epu-gG/sound/A1/lista.csv
- /home/user/epu-gG/sound/A1/manifest.json
- /home/user/epu-gG/tools/build-course.mjs
- /home/user/epu-gG/tools/smoke-boards.mjs

## for_the_lead
BEFORE MERGING
1. docs/ is untouched: the site is yours to build. The save is form 2 from this build on. Its text carries `v`, `course` (for each level with something written, its written sessions) and, once a progress was replaced whole (erased, pasted, an erase or paste taken back), a mark `born`; a save from a first visit has no mark until then. One new key inside a day's progress: `kb`. README tells the rule (a build that starts to save something an older build of the same form would lose or misread raises the form number; a larger course fences itself), what is read from form-1 saves, and the mark.
2. check/flows-test.js changed by about 2,000 lines (part R steps R9 to R21, K5 to K7, L9, L12, L18, W and Y; three helpers that walk a lesson from the day's page moved to the top of the file, where parts Y, R and W use them). A merge with another branch that touches that file will need care. project/gn-course-a1.js is the built course, rebuilt after B2 and the two points.
3. A whole flows run now takes about 66 minutes (part R 10, part K 19): it serves six published builds from the repository's history. The run ends with a line of the minutes each part took; the usage note, README and the margin before midnight (80 and 35 minutes) are set from it. A shallow clone skips the older builds' checks and says so loudly.

THE VOICE (B2; I made no clip and ran no voice)
Rows to record or re-key: a1u05d4.p1.x3 (F, now «Moõpa oĩ che aranduka?»); a1u05d4.p2.x0 (now one clip, F, «Araka'épa reho mbo'ehaópe?»; it was a dialogue put together from a man's line and a woman's, so the question changes voice); a1u05d4.r1.l4 (F, «Pyhareve, ára ha ára.», text unchanged: it was «said already» by a1u05d4.p2.x0.l1, which is gone, so that take can be re-keyed). The rows a1u05d4.p2.x0.l0 and .l1 are gone, 16 rows only moved in the order, the list went from 961 rows to 959. That is more than the «two rows» the ruling expected, though no other spoken text changed. tools/sound-list.mjs rewrote sound/A1/lista.csv and sound/A1/manifest.json, which are in the commit. Until the sound file is rebuilt the app plays the old, longer takes under a1u05d4.p1.x3 and a1u05d4.p2.x0.

WHERE I BUILT THE NEAREST THING, OR DECIDED
- A4: not a reckoning from `typed`, but the mark kb (see fixed, and its price under not_fixed). A6: a save of form 2 writes no doneMore. A7: nothing built, as ruled.
- B1: the ruling's «at once» makes two of the tester's three scripts impossible as written (they tap in a tab that is now ended); mended copies that check the ended tab instead are in /tmp/claude-0/s/063964463969/scratchpad/gate-repair/mended and pass, and takeback-tab.js passes unchanged. The ended tab shows no notice of its own: it lands on the goal screen's first question, or on the week path of what is stored. The words typed and the days with study follow the same «only what was added since» rule as the log. K's branches of replay() for `runs` and `exams` are untouched and sit after the mark check. The seams tester's code-seam.js fails one check on my build for the mark alone (`born` differs after a paste); every other field comes back.
- B3 and B5: in the full row the ruling's words stand on two lines; beside the button the door says the week in the day's place («Misión de hoy · Semana 1»), and among three doors it names no day («Misión · de hoy», its accessible name says both). The row gives way last, so every state that held before is unchanged. tools/smoke-boards.mjs now takes about 43 seconds.
- B7: neither save of «what counts as a progress» can be reached by taps, so R18 asks the app's own doors (window.gnApp), not screens. I moved a1u05d5.d4 to page 2 because the question word «Mávapepa» and a model exchange are there; page 1 holds the answer's form, so you may judge it the other way. The other 66 points of unit 5 agreed with my reading. «Practicar» also handles a pick left on a test that has its result, which the ruling did not name.
- C3: Y4 walks a whole day by taps now (part Y takes about a minute more). The platform test demands a mission of every written day sealed today: a day that legitimately has none would have to be excused there in words.

NEW SPANISH ON SCREENS, for your eye (no Guarani was written): «Deshacer» (accessible name «Deshacer: todavía no la usé») and the status line «Deshecho: la misión sigue abierta.»; «A la prueba» and «Sigue la prueba de la semana: la vuelve a medir.»; the mission row's «de la semana N», «Misión de hoy · Semana N», «Misión · de hoy»; «Ese código es de una versión más nueva de la app. Cerrá la app, abrila de nuevo y pegalo otra vez.»

THE TESTERS' SCRIPTS ON THE LAST BUILD
Pass: f-kn-undercount, f-kq-dropped, mission-week, row-later-day, relook, takeback-tab, the mended erase-tab-taps, erase-tab2 and smoke-mission. d4-say: the finding's checks pass. Cannot run as written, for the reasons under not_fixed: f-old-chip-uncounted, f-8a9-drops-notebook, f-later-kn-dropped, oldbuild, code-seam (the mark).

PROOFS ON BROKEN COPIES
The tool and its logs are in /tmp/claude-0/s/063964463969/scratchpad/gate-repair/mut (mutate.py, weak.sh, run-*.txt); nothing of it is in the repository. My notes are in /tmp/claude-0/s/063964463969/scratchpad/gate-repair/PROGRESS.md.

The remote answers every push with «This repository moved» and a new address, and takes the push.

## pushed
Accepted after every commit, to origin refs/heads/epua-wip/gate-G and to no other name; ls-remote shows it at b6a635ed11686d862fd3ad6a6e003fc7a9a59d86, the branch's last commit. The remote prints «This repository moved. Please use the new location» each time and takes the push.
