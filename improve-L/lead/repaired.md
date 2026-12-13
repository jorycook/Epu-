
## summary
All five findings of the independent test of group L are repaired on branch imp-L in /home/user/epu-iL, each with a check that fails on the unrepaired build (version e173585785) and passes on the last one (version 6a56b54de8). Four of the seven weak checks were real weaknesses and are repaired (L7, the clock inside a play, the replies brought into view, the platform's clip-in states; and STEPS now matches a step's whole number). The nine suspicions were each looked at: one is covered by the engine repair, eight are left as they are, with the reason for each below. Three files of the app changed (the runner, the engine's sound rule, the review's one sentence), three checks, and the three documents that describe them. No clip was made or edited, content/, sound/ and docs/ are untouched, no saved field was added. The four suites pass on the last build: flows 1251 of 1251, platform PASS with 11 warnings, app-check PASS, sound-test all passed. Seven commits, each backed up; the backup ref is at the branch's head.

## head
531fa1ed5262c870716794352b625f32fd9df7e0 (531fa1e «The platform test looks at a heard question with its clip in, and at the two repaired states»); the seven commits since the builder's 8de3a83 are 7582bbd, f65d0be, 343650a, c06a117, 7e04858, 5c61866, 531fa1e.

## fixed (9)

### fixed[0]
**id:** L-T1
**what:** The leave sheet of the week test and of a mini exam said «El reloj sigue mientras decidís.» while the clock was in fact held for the clip of the question behind it. I kept the hold (the replies are shut then, so a clock that ran under the sheet would take seconds the learner could not use) and made the sentence true: for as long as the clock waits the sheet's last sentence is «El reloj espera mientras se carga el audio.», and it turns back by itself to «El reloj sigue mientras decidís.» when the file is in, failed or late, the sheet no taller or shorter. Changed: /home/user/epu-iL/project/Exam.dc.html (constant HELD, the sheet's text follows `loading`). Commit f65d0be.
**check:** Flows step «L13 the leave sheet while the clock waits for a clip», on both phones, with the sound file held back and a made clock: the sentence, the clock standing still for 6 seconds behind the sheet, the sentence turning back when the file arrives, the same sheet height, the clock running again, «Seguir con la prueba». On the unrepaired build 2 checks of L13 fail; on the last build all pass. The platform test has the state «the leave sheet while the clock waits for a clip» on 390x844 and 375x667 (the sentence, the sheet whole on the screen, its words above its first button): 2 problems on the unrepaired build, none now. The tester's own script find-sheet-clock.js failed before and passes now.

### fixed[1]
**id:** L-T2
**what:** A question whose two plays were spent, met again with no clip to play (the voice turned off since, the sound file refused, or nothing recorded under its id), showed «…: tocá y leé lo que se dice.» over a round button that was shut, so the line could not be opened. The round button now stays open there until the line is open, whatever the plays so far; the tap opens «Transcripción» and the replies, the question is kept as read with its reason, the plays stay at two, and after the silent turn the button shuts. With the clip in or on its way two plays still shut the button. Changed: /home/user/epu-iL/project/Exam.dc.html (`opens` in renderVals, the plays' guard in play()). Commit 343650a, which also puts the comment of HELD back over its constant (f65d0be had left it one line off; no code was affected).
**check:** Flows step «L14 both plays spent, and then no clip to play»: the three ways by a saved run with two plays, then the clip-in case with the way to read (13 checks). On the unrepaired build 9 of them fail (with a forced tap, so each way reports its own); on the last build all pass. The platform test has the state «a question heard twice, the voice turned off since» on both phones: on the unrepaired build it reports «the round button is shut while the player's line says to tap it»; none now. The tester's find-spent-noread.js failed before and passes now.

### fixed[2]
**id:** L-T3
**what:** A sound file that could not be fetched was never asked for again in the same visit when only a screen's controls ask for it (a mini exam's heard questions are other units'; the same held for an older week's test and for a notebook word of another unit): gnCourse.soundState answered 'failed' from memory. The engine's rule is now one for every sound file, whoever asks: one try a screen, and once more from the next screen that wants it (C.needSoundFile already kept to one try a screen). Changed: /home/user/epu-iL/project/gn-course.js (C.soundState). Commit c06a117.
**check:** Flows step «L15 a mini exam's sound file that could not be fetched is asked for again»: a file that only the mini exam asks for is refused once; the phone's own requests are counted (once on the screen it failed on, also after soundState is asked three more times; once more when the mini exam is opened again; the clip then plays under its question). On the unrepaired build 2 checks fail (asked again: 0 times); all pass now. The sound test has a third block in its section 7 (the placement check's file on the week path: asked only when a control asks, once on the failing screen, once more from the next screen, in when the connection is back): 2 checks fail on the tree before (a copy of the starting tree with the new block), 103 of 103 pass now. The tester's find-mini-sound-stuck.js failed before and passes now.

### fixed[3]
**id:** L-T4
**what:** The notebook's review said «Elegí lo que escuchaste.» after the clip of a week test's «Escucha» question, which asks what is answered to the line that was heard, so no reply is what was heard. It now says «Elegí según lo que escuchaste.», which is true of that question and of a day's listening question. Changed: /home/user/epu-iL/project/Review.dc.html (playNote). Commit 7e04858.
**check:** Flows step «L16 the notebook's review, once the clip has played»: a missed week-test question and a day's listening question (read from the course), each due in the notebook with a clip put under its key; before the play the replies are shut, after it the card's note is the new sentence, the old one is nowhere on the screen, the replies are open. On the unrepaired build 2 checks fail; all pass now. The tester's find-review-words.js failed before and passes now.

### fixed[4]
**id:** L-T5 (weak check 1, and the mutation «miniask»)
**what:** Step L7 passed on a build whose runner asks for no sound file when it opens, because the check's own wait called gnCourse.soundState, which fetches the file it then counted. L7 now counts the phone's own requests for sound files (a log the part's `learner` helper keeps on every page, page.__asked), waits on that log, and asks the app nothing about sound before the count. Changed: /home/user/epu-iL/check/flows-test.js. Commit 7582bbd.
**check:** The tester's broken copy of the build (the runner's asking on opening taken out; script weak-L7-mini.js, kept in /tmp/claude-0/s/063964463969/scratchpad/improve-L/repair/t): step L7 passed 4 of 4 on it before the rewrite, and now fails 1 of 4 there; on the last build L7 passes 4 of 4.

### fixed[5]
**id:** Weak check 2 (L2, «the clock runs while it plays»)
**what:** The old claim was met by a clock that stood still for the length of a play (margin of one second on a short clip). The clock is now read twice inside one play of a long clip (16.8 s, put under the next question), 7 seconds apart, «Escuchando…» at both readings, and must show 6 to 8 seconds fewer. The old line is reworded to what it does see (the timer's look and label of a clock that runs). Commit 5c61866.
**check:** On a copy of the build whose clock stands still while a clip plays (/tmp/claude-0/s/063964463969/scratchpad/improve-L/repair/builds/clockstands) step L2 fails in 3 runs of 3 («show 0 seconds fewer on the clock»), while the reworded old line passes there; on the last build it passes (7 seconds in every run).

### fixed[6]
**id:** Weak check 3 («all in view», the runner's reveal)
**what:** The course's questions are short, so the replies showed whole on a runner that moved nothing. Step «L17 a long question that is read: its replies are brought into view» makes a long question of the course's own words (what the first heard question asks, twelve times over) and walks it twice: no clip and the round button at 390x844, the clip in and «No puedo escuchar: leer lo que se dice» at 375x667. The question's box must scroll, move down at the tap, and show every reply whole above the foot with the first line of what is said in view. Commit 5c61866.
**check:** On a copy of the build without the runner's reveal call (/tmp/claude-0/s/063964463969/scratchpad/improve-L/repair/builds/noreveal) both walks of L17 fail («the box moves down (from 0 to 0 px)»); on the last build both pass (the box moves 172 and 161 px).

### fixed[7]
**id:** Weak check 4 (the platform's clip-in states)
**what:** The platform test looked at a heard question with its clip in only on a build that has the clips, which none has yet. It now makes both worlds itself on every build: «not recorded» (the unit's sound file served with the test's heard questions taken out) and «the clip in» (served with a clip of that file, 0.7 to 5 s, under the first heard question's id where the build has none). Four states: the question as it opens and with its line opened, in each world; with the clip in, the way to read must be 44 px or more and inside the player's card. Commit 531fa1e.
**check:** The screens section reaches 121 made states now (117 before); all four pass on the last build and on the unrepaired one, as meant (they are layout states the builder's code already satisfied); the two new states of L-T1 and L-T2 are the ones that fail on the unrepaired build (3 problems there).

### fixed[8]
**id:** Weak check 7 (STEPS=L1 also ran L10 to L12)
**what:** A number in STEPS is now a step's whole number: STEPS=L1 runs L1 alone, STEPS=L runs every step of part L. The same rule holds for part K (STEPS=K1 no longer runs K10 and those after it). The usage lines say so. Commit 7582bbd.
**check:** The matching tried by itself in node (L1 gives L1 only; L1,L12 gives both; L gives all; K5 gives K5) and used in every STEPS run above.

## not_fixed (12)

### not_fixed[0]
**id:** Suspicion 1: an old tab of build bd85b6d drops a run's p and r
**why:** Not something this build can repair: an older build rewrites the run without the keys it does not know. This build reads such a run on the cautious side (a heard question it had answered is taken as read, no play is given back), and part L already walks a run through the two published builds.

### not_fixed[1]
**id:** Suspicion 2: published builds drop `read` from a result
**why:** The same case: only the older build's own writing loses it, and the effect is that a result shows no «sin audio» count, never a false one. Left.

### not_fixed[2]
**id:** Suspicion 3: the first page says «3 preguntas se escuchan…» while the file is on its way
**why:** Looked at in WeekTest.dc.html (hearing): a clip on its way counts as heard, because the engine cannot know yet whether it will come. The line draws again by itself when the file arrives or fails, and step L10 states this. It is momentary and not false once settled; left.

### not_fixed[3]
**id:** Suspicion 4: with clips for only some questions, the first page says nothing of those that are read
**why:** True as suspected, and a decision of wording rather than a fault: with two of three clips the page says «2 preguntas se escuchan. Si no podés escuchar ahora, las leés.» and is silent about the third. No test is mixed today (no week-test key is recorded, and sound/silent.json names none). It matters only if the 13 takes leave a test mixed; see the notes for the lead.

### not_fixed[4]
**id:** Suspicion 5: two tabs each have two plays
**why:** Each tab counts its own plays and the last writer's count is kept. Nothing is at stake in a practice test, and tying two tabs' plays together would need a new saved rule. Left.

### not_fixed[5]
**id:** Suspicion 6: a reload in the middle of a play gives the play back
**why:** That is the builder's stated rule for a play that the page being hidden cut short (it is not counted), checked in L2. Left as designed.

### not_fixed[6]
**id:** Suspicion 7: the shell keeps `read` on any area of a hand-made save
**why:** The general rule of the save's check (a count of questions read, per area) rather than a fault; only a save written by hand shows it on an area other than listening, and it then prints a true «sin audio» of that save. Left.

### not_fixed[7]
**id:** Suspicion 8: an older week's test may get stuck on a sound file that failed
**why:** Not a separate fault: it is L-T3's (the runner asks through gnCourse.soundState when it opens, whatever the test), so the engine repair covers it. I did not walk an older week's test by hand and wrote no check of its own; L15 and the sound test's block go through the same call.

### not_fixed[8]
**id:** Suspicion 9: a run marked 'none' keeps «Este audio todavía no está grabado…» after the clip exists
**why:** The builder's checked decision (step L5: what was opened stays for that question, nothing flips under the learner). The sentence is about that moment of the run; changing it means changing a rule the worklist set. Left.

### not_fixed[9]
**id:** Weak check 5: the mutations «spentplays» and «readcountall»
**why:** Neither is a hole. «spentplays» is still an equivalent edit after my repair (the button itself is shut when the plays are spent and there is a clip, a clip on its way or an open line; the guard in play() is a second line behind it). «readcountall» is caught by three checks of L11 when the whole part runs, as the tester found.

### not_fixed[10]
**id:** Weak check 6: the platform's layout faults
**why:** Six of six were caught; nothing to repair.

### not_fixed[11]
**id:** Seen while reading, not in the findings: both plays spent and the clip on its way
**why:** The clock still waits for the clip then (tune() does not look at the plays) although the replies are open and the clip can no longer be played. It is in the learner's favour and ends within 20 seconds. I did not change behaviour beyond the findings; one condition in tune() would end it if the lead wants.

## suites
All four on the last build, /home/user/epu-iL/epua-app/dist-l, version 6a56b54de8 (built from the tree at 531fa1e with EPUA_OUT=dist-l EPUA_DOCS=), run one at a time. (1) node ../check/flows-test.js dist-l, whole: 1251 checks passed, 0 failed, FLOWS TEST PASS, 52 minutes 29 seconds, all 21 screens reached; part L alone (ONLY=L): 115 passed, 0 failed, 4 minutes 35 seconds. (2) PLATFORM_OUT=/tmp/claude-0/s/063964463969/scratchpad/improve-L/platform node ../check/platform-test.js dist-l, whole: PLATFORM TEST PASS (11 warnings), no problem, 15 minutes 34 seconds, 347 states of 21 screens inspected, 121 of them the made states, 0 cut-offs at 375x667. The warnings are the test's standing ones (inline words, keyboard keys, Guarani inside Spanish strings and labels, one broken word, four states without an h1) and five lines of the random walk («decoration runs past the frame» in Hablar and Escribir), whose number changes from run to run; none comes from my states. (3) EPUA_TESTDIR=dist-test-l PORT=8951 node check/app-check.js: APP CHECK PASS, its six sections «checked», 1 minute 53 seconds. (4) PORT=8952 node check/sound-test.js from the worktree root: «sound path: all checks passed», 103 ok lines, 2 minutes 11 seconds. Also: node tools/lint-board.mjs project/*.dc.html, every board ok; node tools/smoke-boards.mjs, «all boards ran»; node tools/deep-holes.mjs, 426 unresolved holes, the list identical to the builder's. No check failed for a reason that is not mine, so there is none to report. Logs: /tmp/claude-0/s/063964463969/scratchpad/improve-L/repair/logs (flows-final.log, platform-final.log, appcheck-final.log, sound-final.log, L-final.log, and the before and after runs of each new check).

## files (9)
- /home/user/epu-iL/project/Exam.dc.html
- /home/user/epu-iL/project/gn-course.js
- /home/user/epu-iL/project/Review.dc.html
- /home/user/epu-iL/check/flows-test.js
- /home/user/epu-iL/check/platform-test.js
- /home/user/epu-iL/check/sound-test.js
- /home/user/epu-iL/brief/BOARDS.md
- /home/user/epu-iL/brief/BRIEF-core.md
- /home/user/epu-iL/README.md

## for_the_lead
To decide before merging. (1) L-T1 could be repaired two ways; I kept the clock's hold under the leave sheet and made the sentence true («El reloj espera mientras se carga el audio.»). If you would rather have the clock run under the sheet, that is another repair, and L13 and the platform's state would have to expect the opposite. (2) Two sentences on screens are mine and want your eye: «El reloj espera mientras se carga el audio.» (the runner's leave sheet) and «Elegí según lo que escuchaste.» (the review, after a clip). No Guarani was written. (3) The first page of a test with clips for only some of its heard questions says how many are heard and nothing of those that are read. It is not false, and no test is mixed today; if the 13 takes leave one mixed, a second clause there would be a wording decision of yours, with new states in L10 and in the platform test. (4) With both plays spent and the clip on its way the clock still waits up to 20 seconds though the replies are open; I left it (see not_fixed).

To know. The engine's rule changed for every sound file, not only a mini exam's: a file that failed is asked for once more from the next screen whose controls ask about it. On a phone with no connection that is one failed request on each later screen that wants such a file, where before there was none; README («Sound»), brief/BRIEF-core.md and brief/BOARDS.md say the new rule. A question heard twice and then read for want of a clip counts as read («sin audio») in the result, by the worklist's letter. No saved field was added, so save, checked() and FIELDS are as they were.

For the merge. README.md line 29 (the one long row about check/) changed in three places and line 74 says «about 53 minutes»; that row is edited by other groups too, so expect a conflict there and keep both sides. check/flows-test.js gained steps L13 to L17, a rewritten L7, a longer L2, the helper's page.__asked, and the STEPS rule, which also changes part K (STEPS=K1 is K1 alone). Part L now takes about four and a half minutes and the whole run about 53 (measured 52 minutes 29 seconds; the midnight wait still allows 60). The platform test's two made worlds will hold when the real takes land: it takes the test's heard ids out of the unit's file, or keeps the real clip and borrows one only where there is none. The message of commit 5c61866 says that STEPS=L1 now runs L1 alone; that change went in with 7582bbd. I did not amend a pushed commit.

Housekeeping. The worktree is clean but for its two untracked symlinks (fonts-src, epua-app/node_modules), which I never added. epua-app/dist-l is the last build; dist-test-l and dist-sound are what the app check and the sound test built; my scratch build of the unrepaired tree is removed, and no program of mine is left running. Evidence and notes are in /tmp/claude-0/s/063964463969/scratchpad/improve-L/repair (PROGRESS.md, logs/, builds/ with the unrepaired build and the two broken copies, t/ with the tester's scripts). On every push the remote prints «This repository moved» with a new address and still accepts the push; you may want to point origin at the new address.

## pushed
Accepted after each of the seven commits (git push -q origin HEAD:refs/heads/epua-wip/imp3, exit 0 every time; no other name was pushed to). git ls-remote shows refs/heads/epua-wip/imp3 at 531fa1ed5262c870716794352b625f32fd9df7e0, the branch's head.
