
## summary
Group L is built whole, in the worklist's order, on branch imp-L: six commits over 2800bed, tip 8de3a83, backed up after each commit. The fifteen «Escucha» questions of the five week tests are heard in the exam-style runner through the placement check's counted player, and can be answered in every state of the sound; the test's first page says what is heard before the clock starts; the saved result remembers how many questions were read and the week test's bar says so. I made no clip and edited none: until the voice run each of the fifteen says «Todavía no está grabado: tocá y leé lo que se dice.», which is true. On the final build the flows test, the platform test, the app check and the sound test all pass (the flows and platform tests each on their second whole run: the first flows run failed on a check of my own that I then repaired, the first platform run on one offline check in code this branch does not touch; both are told under suites). The flows and platform tests also pass, with the same words, on a build that has a stand-in clip under each of the fifteen ids, so no check should change its verdict when the real clips come.

## worktree
/home/user/epu-iL

## branch
imp-L

## head
8de3a83ee0980b0b11a81537ef3cefeeb59244a6 (commits over 2800bed: 96bf75b item 1; 8bf2400 item 2; dc0abc5 item 3; 2f04fd2 item 4; fb19bf7 the flows test's times, the README's row on the checks and the midnight guard; 8de3a83 the repair of my own check L7)

## built (4)

### built[0]
**id:** 1 (F2-1, F2-2): the tools
**what:** Nothing a learner sees or hears changes. The sound list tool now lists a week test's questions that have `audio` lines: each line, and the clip put together from it under the question's own id, in the unit's sound file, labelled «U1 · prueba de la semana · pregunta 18». The hearing tool takes a week-test key for a question's line, so a person rules on it and the tool never silences it by itself.
**where:** /home/user/epu-iL/tools/sound-list.mjs (the block after the speaking game's and before the slower takes are put last; the header), /home/user/epu-iL/tools/hear-sound.py (ITEM and its comment)
**check:** Before item 2 the tool's output was byte for byte what it was (the same sha1 of sound/A1/manifest.json and lista.csv, and the tool said «nothing in it changed»); kind_of('a1u01t.18', 0) gives 'item', and no row of that day's list matched the new pattern. After item 2 the list gained exactly thirty rows, none went and no existing row changed its recording or its `same` (compared row by row with the manifest kept from before).

### built[1]
**id:** 2 (F3-1 to F3-6): the questions are heard
**what:** «Pregunta 18 de 20», «Escucha · Respuesta rápida»: the card asks only the scene and the Spanish question, and the line is nowhere on the screen. Between the card and the replies stands the placement check's player, the round button «Escuchar el audio». Today, with nothing recorded: «Todavía no está grabado: tocá y leé lo que se dice.», the replies and «Siguiente» shut, «Emoñe'ẽ · Tocá reproducir y leé lo que se dice; después elegí.»; one tap opens «Transcripción» (who speaks and the line, marked as Guarani) under «Este audio todavía no está grabado: leé lo que se dice.», and the replies with it. With a clip: «Podés escucharlo dos veces.», «Ehendu · Escuchá primero; después elegí.», the tag «voz sintética», nothing starts by itself, the replies stay shut until the first play ends, then «Podés escucharlo una vez más.»; under the player «No puedo escuchar: leer lo que se dice», which opens the line and the replies and says «Leé lo que se dice.». While the clip is on its way: «Cargando el audio…», nothing stands in, and the band and the timer say «Reloj en pausa: cargando el audio» until the engine says the clip is in, failed or late. The file refused, the voice off and a clip that will not start each have the placement's or the engine's own words. A page dropped and opened again gives no play back and keeps what was read. The sound stops when the clock runs out, on the way out, at «Siguiente» and at «Terminar». On the result page the row of such a question prints «Transcripción» with what was said and says «18 · Escucha · sin audio» when it was read. Every question that is not heard is as it was.
**where:** /home/user/epu-iL/content/a1/parts/u01-test.json to u05-test.json (the fifteen items: `q`, `audio`, `script`), /home/user/epu-iL/content/a1/u01.json to u05.json and /home/user/epu-iL/project/gn-course-a1.js (assembled and built by the tools); /home/user/epu-iL/project/gn-course.js (C.heard, C.RUN_PLAYS, runPlays, the run table's `p` and `r`); /home/user/epu-iL/project/Exam.dc.html (the player's markup; player(list), tune(i), playsNow(), marksNow(), stand(), halt(), play(), keep(), the hold 'audio', the result rows, the view lever's third value «listening»); /home/user/epu-iL/tools/build-course.mjs (checkHeard); /home/user/epu-iL/sound/A1/manifest.json and lista.csv (written by the tool); /home/user/epu-iL/brief/CONTENT-BRIEF.md; /home/user/epu-iL/check/flows-test.js (part L, steps L0 to L9; hearFirst in answerOne; K6's good()); /home/user/epu-iL/check/platform-test.js (hearIt in answerIt; four states of the heard question); README.md, brief/BOARDS.md, brief/BRIEF-core.md
**check:** ONLY=L of check/flows-test.js: 27 FAIL and 3 ok on the unrepaired build, 62 ok with item 2. The platform test's screens section: 1 FAIL on the unrepaired build (no heard question to look at), PASS with item 2. Part K, whose walks answer whole week tests through the changed helper: 193 ok, 0 FAIL.

### built[2]
**id:** 3 (F3-7): the first page says it before the clock starts
**what:** On the week test's first page, one muted line over the button, and over the line about a test left under way where there is one. Today, with nothing recorded: «Todavía no está grabado: las 3 preguntas de escucha se leen.» With the clips in or on their way: «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.» With the voice turned off: «Apagaste la voz sintética: las 3 preguntas de escucha se leen.» With the sound file refused: «No se pudo cargar el audio: las 3 preguntas de escucha se leen.» The number is counted from the test's questions that are heard and from where the clip of each stands; a test with no such question has no line. The line is drawn again by itself when the sound file comes in. It fits at 390 x 844 and at 375 x 667 with the line of a saved run under it (two rows at most).
**where:** /home/user/epu-iL/project/WeekTest.dc.html (hearing(), `hears` and `hearLine` in renderVals, the line's markup over the button); /home/user/epu-iL/check/flows-test.js (step L10; learner() takes a small phone and a course served changed); /home/user/epu-iL/check/platform-test.js (hearFits; the states «its first page: what is heard, said over the button», «its first page, the voice turned off», and the state of a test left under way); README.md, brief/BOARDS.md
**check:** ONLY=L STEPS=L10: 11 FAIL and 3 ok on the build before it, 14 ok after. The platform test's screens section: 5 problems before (the line missing in three states), PASS after with nothing cut at 375 x 667.

### built[3]
**id:** 4 (F3-9): the saved result remembers how many were read
**what:** On the week test's result page the bar of the area says, after its score and on its own line, «Escucha 3 / 3 · sin audio» when every question was read and «Escucha 1 / 3 · 2 sin audio» when some were, over «Punto débil» where the area is weak; the bar's name for a screen reader says «Escucha: 3 de 3, sin audio» or «Escucha: 1 de 3, 2 sin audio, punto débil». The number is kept with the saved result, so the page says it on every later visit; when none was read the bar says its score alone, as before.
**where:** /home/user/epu-iL/project/Exam.dc.html (areas(list, answers, marks), called from finish()); /home/user/epu-iL/epua-app/src/gn-app.js (testOk); /home/user/epu-iL/project/WeekTest.dc.html (the bars: `read`, `readSays`, `hasRead`, `aria`; the bars' loop is now `as="b"`); /home/user/epu-iL/check/flows-test.js (one more check in L1, steps L11 and L12); /home/user/epu-iL/check/platform-test.js (readFits and two states of the result's bar); README.md, brief/BOARDS.md, brief/BRIEF-core.md
**check:** ONLY=L STEPS=L11,L12,"L1 a": 10 FAIL and 17 ok on the build with item 3 alone, 27 ok after (among them: nine saved values read back, of which 2, 0 and 3 are kept and 4, 1.5, "2", -1, true and null are left out alone; a result with the number through the builds of bd85b6d and of f9d98cc). The platform test's screens section: 4 problems before (the two new states), PASS after.

## not_built (0)

## saved_data
No new top-level field: FIELDS, PROG and LATER in epua-app/src/gn-app.js are unchanged and the save's form number stays 1. Three things are new inside what was already saved.

1. `runs[<test id>].p`: one number of plays for each question (0 to gnCourse.RUN_PLAYS, which is 2; 0 for a question that is not heard). The engine's run table checks it: a run without it reads as no plays; a list of another length or a number that is no count of plays drops the run, as any key that does not fit does.

2. `runs[<test id>].r`: one mark for each question: '' (not read), 'none', 'failed' or 'off' (the line was opened for want of a clip, by the clip's state at that tap), or 'read' (the learner chose to read, or the clip would not start). A run without it reads as no marks, with one rule: a heard question that is answered or behind, with no play and no mark, reads as 'read', because a build that kept no marks printed the line. A mark the table does not know drops the run.

3. `tests[<id>].areas.<area>.read`: how many of the area's heard questions were read, written by the runner only when it is more than 0 (in practice `areas.listening.read`; a mini exam's result gets it the same way). testOk keeps a whole number from 0 to the area's `of` and leaves anything else out alone; the area's score and the other areas stay.

A phone holding a save from a build published before: its runs have no `p` and `r` and are read as above (a run of bd85b6d left on question 19 comes back on question 19 with its answers, its heard questions behind counted as read, which they were); its results have no `read` and their bars say the score alone. Proved in part L (L8, L9, L11, L12).

An older build beside mine, or opened after it. bd85b6d (published today, the first build that keeps runs) offers a run that carries my keys and writes it back with its answers and its place but without `p` and `r`. Back in my build no answer is lost and the test goes on from the question it had reached; two small things follow: the question on screen has its two plays again, and a heard question that was played and left behind now reads as read, so its row and the area's bar will say «sin audio» of a question that was in fact heard. f9d98cc does not know runs and what it writes still holds the run untouched, plays and marks with it. Both builds leave `read` out of a result when they save and keep everything else (score, time, every area's score, the moment), after which the bar says the score alone: the harmless loss the worklist expected.

Two tabs of my build on the same test (replay() is untouched): a runner reads the run only when it opens, so each tab can play a clip twice, four plays in all; the saved plays and marks of a question are those of the tab that saved last; the run that has reached a later question wins whole (runAhead), so a mark set by the tab behind is not kept, and that tab, reloaded, opens on the other's question. Nothing is counted twice, since plays are never added across tabs.

## suites
All on the final build, /home/user/epu-iL/epua-app/dist-l, version e173585785, made from the tree at 8de3a83.

Flows test, whole: 1223 checks passed, 0 failed, FLOWS TEST PASS, 51 min 43 s. This is its second whole run. The first (same build) gave 1222 ok and 1 FAIL in my own step L7 («a mini exam asks for the sound of its heard questions when it opens»): the check took «the files the phone already had» from the test server's log of the whole run, so after the other parts it found nothing left to ask for. Alone, part L had always passed. I reproduced it with ONLY=R,L STEPS=L7 (FAIL), made the check count from the moment its own learner is made, saw it pass there, committed it (8de3a83) and ran the whole again. Part L alone: 87 ok, about three and a half minutes.

Platform test, whole: PLATFORM TEST PASS, 13 warnings, 15 min 18 s; 343 states of 21 screens, 117 states of the two groups on both phones, 0 cut-offs at 375 x 667. This is its second whole run. The first gave 1 problem and 11 warnings: «offline: Leer: console problems | error at ?gntest&screen=LevelExam…: Failed to load resource: net::ERR_FAILED». That is in the offline section's loop (check/platform-test.js lines 1564 to 1592), which this branch does not touch (my changes there are the header and the screens section from line 2398 on). The loop allows the level exam's screen one such message, because its sound file is not stored by design; in that run the message reached the test after the loop had moved on to the next screen, while the page's address was still the level exam's. I could not make it fail again: the offline section alone passed 9 times of 9 on my build and 9 times of 9 on the tree I started from (its own test on its own docs/), and the whole test passed on the build with stand-in clips. So I could not show it failing on the starting tree, and report it as a rare race in that loop, not hidden and not touched.

App check (EPUA_TESTDIR=dist-test-l PORT=8951): APP CHECK PASS, 1 min 59 s.

Sound test (PORT=8952): «sound path: all checks passed», 100 ok lines, 2 min 5 s.

The world with clips: a scratch copy of project/ whose five unit sound files give each of the fifteen ids a clip the file already has (an example's, 1.2 to 1.9 s), built with EPUA_PROJECT into a folder that I removed afterwards; nothing in sound/ or project/ was touched. On it the flows test whole gave 1223 passed, 0 failed, 52 min 9 s, and the platform test whole PASS with 13 warnings. Compared line by line with the runs without clips, no check reads differently.

The platform test of the starting tree on its own docs/, for comparison: PASS, 13 warnings, 109 states of the two groups. One warning's count differs with this branch: «N of the course's Spanish strings quote Guarani with no lang=\"gn\"» goes from 27 to 44, because the week test's result page, with its twenty explanations, is now among the states looked at. The other warnings have the same kinds and counts.

Also: node tools/lint-board.mjs project/*.dc.html ok for every board; node tools/smoke-boards.mjs «all boards ran»; node tools/deep-holes.mjs 426 unresolved holes (it was 436: see for_the_lead); assembling the five units, building the course and making the sound list again change nothing.

## files (26)
- /home/user/epu-iL/README.md
- /home/user/epu-iL/brief/BOARDS.md
- /home/user/epu-iL/brief/BRIEF-core.md
- /home/user/epu-iL/brief/CONTENT-BRIEF.md
- /home/user/epu-iL/check/flows-test.js
- /home/user/epu-iL/check/platform-test.js
- /home/user/epu-iL/content/a1/parts/u01-test.json
- /home/user/epu-iL/content/a1/parts/u02-test.json
- /home/user/epu-iL/content/a1/parts/u03-test.json
- /home/user/epu-iL/content/a1/parts/u04-test.json
- /home/user/epu-iL/content/a1/parts/u05-test.json
- /home/user/epu-iL/content/a1/u01.json
- /home/user/epu-iL/content/a1/u02.json
- /home/user/epu-iL/content/a1/u03.json
- /home/user/epu-iL/content/a1/u04.json
- /home/user/epu-iL/content/a1/u05.json
- /home/user/epu-iL/epua-app/src/gn-app.js
- /home/user/epu-iL/project/Exam.dc.html
- /home/user/epu-iL/project/WeekTest.dc.html
- /home/user/epu-iL/project/gn-course-a1.js
- /home/user/epu-iL/project/gn-course.js
- /home/user/epu-iL/sound/A1/lista.csv
- /home/user/epu-iL/sound/A1/manifest.json
- /home/user/epu-iL/tools/build-course.mjs
- /home/user/epu-iL/tools/hear-sound.py
- /home/user/epu-iL/tools/sound-list.mjs

## doubts
Each of these is a reading of mine that the lead may want to rule on.

1. Item 3 goes past the worklist's letter. The line is reckoned from where the clip of each heard question stands (gnCourse.soundState), not from the voice's switch alone. The two lines the worklist names are kept word for word. I added a count of only the questions whose clip is in or on its way, the singular forms («1 pregunta se escucha. Si no podés escuchar ahora, la leés.», «…: la pregunta de escucha se lee.»), and two more reasons made from the engine's own opening words: «Todavía no está grabado: las 3 preguntas de escucha se leen.» and «No se pudo cargar el audio: las 3 preguntas de escucha se leen.» By the letter the page would say «3 preguntas se escuchan» today, with nothing recorded, and of a line the voice run silences. Those added wordings are mine. The count describes the test, not what is left of a run under way. The first page now asks for the unit's sound file, one page earlier than the runner did; with the voice off it asks for none.

2. Item 4. When none was read the bar says nothing more: I took «N sin audio otherwise» to mean one or more. `read` is written for whatever area the heard questions belong to, and testOk keeps it on any area, 0 included. A question the learner chose to read and then played still counts as read. Progreso's summed bars do not use the number, and a mini exam's card shows only its score.

3. A clip that is in and will not start (the phone's audio held elsewhere) uses the placement check's words, «No se pudo reproducir el audio: así se dice.»; its line opens and, unlike in the placement, stays, the question counts as read, and the clip stays for the plays that are left.

4. «No puedo escuchar: leer lo que se dice» stays under the player after both plays are spent, until the question has been read. The silent stand-in's turn counts as a play, as in the placement check; a play the learner stops (the cross, «Siguiente», «Terminar») counts; one that the page being hidden cut short does not.

5. The engine's rule that a heard question answered or behind with no play and no mark was read is right for a run kept by bd85b6d, and it also catches a run my build kept and bd85b6d wrote back (see saved_data).

6. The build has two guards beyond the worklist's three: an audio line must be a voice (N, F or M), the line and the line in Spanish, and audio lines belong to a choice item. brief/CONTENT-BRIEF.md's general line on `audio` now says three fields; it said two, and the files have three.

7. The designed moment for the canvas is the view lever's third value, «listening». No moment board shows it, and this repository has no canvas runtime, so I did not look at it on the canvas: it ran through the smoke test with a temporary wrapper board, which I removed.

8. The flows test's midnight guard now gives the whole run 60 minutes (it gave 45, which the run had already passed before this group). I left the 15 minutes for one or two parts, though part K alone takes 17.

9. The platform test's offline check failed once and I could not show it failing on the starting tree (see suites). I believe it is a race in a loop this branch does not touch, and I did not change it.

## for_the_lead
FOR THE VOICE RUN.
The list (node tools/sound-list.mjs A1) went from 931 to 961 rows, exactly the thirty the worklist expected: for each of the fifteen questions the line `<id>.l0` and the clip `<id>` put together from it, in its unit's file, with the places «U1 · prueba de la semana · pregunta 18 · línea 1 de 1» and «U1 · prueba de la semana · pregunta 18». To record: from 637 to 650 (F from 528 to 536, M from 80 to 85, N 29 as before); put together from lines: from 64 to 79; `same`: from 229 to 231. No row went, and no existing row changed its recording or its `same`: the 84 rows after the new ones (the 55 slower takes and the 29 recordings no screen plays) moved 13 later in `order` and changed in nothing else.
The thirteen new takes, in recording order 638 to 650: a1u01t.18.l0 F «Jajotopáta, Juan.»; a1u01t.19.l0 M «Mba'épa reipota?»; a1u01t.20.l0 F «Oĩpa mandi'o?»; a1u02t.19.l0 F «Moõguipa reju, Juan?»; a1u02t.20.l0 F «Rejúpa ko pyhare, Ana?»; a1u03t.18.l0 F «Ndepochýpa, Juan?»; a1u03t.19.l0 F «Ndépa chokokue, Juan?»; a1u03t.20.l0 M «Ha'épa nde ru?»; a1u04t.18.l0 M «Mávapa pe kuña?»; a1u04t.19.l0 F «Mboýpa ovale ko kamby?»; a1u05t.18.l0 M «Mba'éichapa reiko, che rajy?»; a1u05t.19.l0 M «Mba'e aravópa oho mbo'ehaópe ne membykuéra?»; a1u05t.20.l0 F «Mávapepa rehecha?». That is 8 in the woman's voice and 5 in the man's.
The two other lines are `same` as lines already recorded: a1u02t.18.l0 is a1u02d1.r1.l1 (F, «Mba'épa rejapo, Vicente?») and a1u04t.20.l0 is a1u04d1.r1.l6 (M, «Mba'éichapa héra ne memby?»); the clips a1u02t.18 and a1u04t.20 are put together from those. Rule 4(b) still applies to them as week-test questions.
No line, speaker or voice differs from the worklist's table, and the files agreed with the surveyor's reading. The Spanish is the table's in all fifteen: where a lesson glosses the same words its Spanish is the same, and five lines are found only in the tests («Rejúpa ko pyhare, Ana?», «Ndépa chokokue, Juan?», «Ha'épa nde ru?», «Mba'e aravópa oho mbo'ehaópe ne membykuéra?», «Mávapepa rehecha?»), so the draft stands there.
Which checks change their verdict once the clips exist: none that I can find. I built the app from a scratch copy of project/ in which each of the fifteen ids has a clip its unit's file already holds, and ran the flows test and the platform test whole on it: both pass, and no check reads differently (see suites). What changes is what the walks do (they play the clip and wait for its end where today they open the line), the flows run's length (about a minute and a half more), and what a learner reads: the first page will say «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.», or «2 preguntas se escuchan…» for a test of which you silence one line; a silenced line stays «Todavía no está grabado: tocá y leé lo que se dice.» and can be read. Part L sets up its own sound for every check (it takes the entries out, or puts a clip the file already has under the id, and says so in the check's name), so it reads the same in both worlds. Two cautions: my stand-ins were single clips without cues, and a real clip put together from one line may carry a cue; the runner was exercised with a dialogue's cues (a 16.8 s clip in part L) but not with exactly that shape.
After the voice run, README.md's paragraph that begins «540 of the 620 keys a screen can ask for have a clip. Fifteen of the other 80 are the lines of the week tests' «Escucha» questions…» is yours to rewrite, with sound/VOICE.md. brief/CONTENT-BRIEF.md needs nothing: it speaks of a line «until it has its clip».

OTHER THINGS TO KNOW.
The deep-holes reference number is now 426, not 436. Item 4's two new holes could not be followed while the result's bars shared the loop name `a` with the first page's plan; I gave the bars their own name, `b`, and the ten holes that had come from the shared name are followed too. No hole is new.
The platform test's warning about Spanish strings that quote Guarani counts 44 where the starting tree counts 27, because the week test's result page is now looked at. No other warning's count changed.
Two tabs and the builds published before: see saved_data. The one thing a learner could see wrongly is a heard question shown as «sin audio» after bd85b6d wrote the run back in the middle of a test.
The notebook's review (F3-10), looked at once as asked: question 18 missed, the notebook, «Repasar ahora». With no clip the review says «Todavía no está grabado: tocá y leé lo que se dice.», its options shut, and a tap opens «Transcripción» and the options; with a clip put there it plays and the options open at its end. It is right as it is.
The flows test whole takes about 52 minutes now (51 min 43 s and 52 min 9 s measured); its header and the README say so.
Left in the worktree, all ignored by git: /home/user/epu-iL/epua-app/dist-l (the final build), dist-test-l (the app check's copy) and dist-sound (the sound test's). The two symlinks fonts-src and epua-app/node_modules are untracked as before and in no commit. docs/ is untouched. My notes are in /tmp/claude-0/s/063964463969/scratchpad/improve-L/PROGRESS.md, and the logs of every run named here are beside them.

## pushed
Yes. After each of the six commits, «git push -q origin HEAD:refs/heads/epua-wip/imp3» ended with exit 0, and the remote's ref epua-wip/imp3 is at 8de3a83ee0980b0b11a81537ef3cefeeb59244a6, the tip of imp-L. Each push printed the remote's note «This repository moved. Please use the new location: https://github.com/jorycook/Epu-.git»; the push was accepted all the same. Nothing was pushed to any other name, and nothing was merged, rebased or switched.
