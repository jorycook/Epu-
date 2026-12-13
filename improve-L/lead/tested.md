
## summary
Group L holds: no high or medium finding. Five low ones, each with a script that exits 1 on the builder's build: four in the app (three of them show only once clips exist, i.e. from the voice run on) and one check that proves less than it says (L7).

State of what I tested: `git -C /home/user/epu-iL status --short` shows only two untracked symlinks (epua-app/node_modules, fonts-src); HEAD is 8de3a83; dist-l (08:16) is newer than the last commit (07:04), its engine, course and sound files are byte-identical to project/, and it was still identical to my copy at the end. Nothing in /home/user/epu-iL or /home/user/epu- was changed.

I tested two worlds throughout: the build as it is (no clip for the fifteen questions: every one is read) and a copy with an existing clip put under each of the fifteen ids (the world after the voice run).

- By taps: every written week test (units 1 to 5) from the path to its result and the week test's page, in both worlds and with the voice off, at 390x844 and 375x667 (143 checks, all pass); mini exam 1 to its result in both worlds; a day's three questions.
- States: fresh learner, mid-week, day 6 left, behind the plan, end of the written path; reload, app closed and opened, system back, hidden page, time-out, leave sheet, two tabs, offline with the worker.
- Saved data: 18 wrong types in the run's new keys and 9 in the result's `read`; the four published builds reading and writing the same save.
- Checks: part L of the flows test passes on the build (87 passed, 0 failed). Of 37 edits that break the feature in a copy, 34 were caught by the steps I aimed at them and one more by step L11 once all of part L was run; one is equivalent (the button stays disabled anyway), and one shows a real hole (L7). The platform test's «screens» part passes on both worlds, and caught 6 of 6 layout faults I put in.

All scripts, logs and notes are under /tmp/claude-0/s/063964463969/scratchpad/improve-L/test (notes in PROGRESS.md); each finding script runs there with `node <script>`.

## findings (5)

### findings[0]
**id:** L-T1
**severity:** low
**title:** The leave sheet says «El reloj sigue mientras decidís.» while the clock is paused for a clip
**seen:** Week test of unit 1, question 18, while the unit's sound file is on its way: the band says «Reloj en pausa: cargando el audio», the player «Cargando el audio…», the timer 15:00. The cross opens «¿Salir de la prueba? Si salís ahora se pierden tus respuestas: la prueba empieza de nuevo, desde la primera pregunta. El reloj sigue mientras decidís. Eku'ejey · Seguir con la prueba Salir sin guardar». With the sheet open the timer reads 15:00 and still 15:00 after 3.2 s, the band unchanged. Same in the build as it is and in the copy with clips. It lasts as long as the file is on its way (20 s at most), and the error is in the learner's favour.
**cause:** project/Exam.dc.html: `quit.text` is a fixed string ('… El reloj sigue mientras decidís.'), while `tune()` keeps the 'audio' hold on the clock whatever sheet is open (hold/release/held).
**script:** /tmp/claude-0/s/063964463969/scratchpad/improve-L/test/find-sheet-clock.js
**fix:** While `loading` is true, leave that sentence out of the sheet or say that the clock waits for the audio. If the clock is meant to run while the learner decides, let go of the 'audio' hold while the sheet is open instead.
**sure:** certain

### findings[1]
**id:** L-T2
**severity:** low
**title:** After the two plays, a clip that can no longer sound leaves «tocá y leé lo que se dice.» with nothing to tap
**seen:** Copy with clips, by taps: question 18 played twice («Ya lo escuchaste dos veces.», plays kept 2), app closed, the voice turned off in Progreso, back to the test. The first page says «Apagaste la voz sintética: las 3 preguntas de escucha se leen. Vas por la pregunta 18 de 20 y te quedan 14:53.» Question 18 says «Apagaste la voz sintética: tocá y leé lo que se dice.», but the round button «Escuchar el audio» is disabled, there is no «No puedo escuchar: leer lo que se dice», and no «Transcripción» opens after a tap. Same with the sound file refused on coming back: «No se pudo cargar el audio: tocá y leé lo que se dice.» The replies are open (the learner heard it twice), so the test goes on; only the line cannot be read, against what both lines promise. Reachable only once clips exist.
**cause:** project/Exam.dc.html: `noPlay: spent` disables the round button, and `play()` returns on `this.playsNow()[k] >= most()` before it reaches the no-clip branch that opens the line; `canRead: hasClip && !mark` hides the way to read when there is no clip; the note for `!hasClip && !reading` always invites the tap.
**script:** /tmp/claude-0/s/063964463969/scratchpad/improve-L/test/find-spent-noread.js
**fix:** When the question has no clip to play and no read mark, let the round button open the line whatever the count of plays (skip the `spent` test in `noPlay` and in `play()` for that case), or show the «Transcripción» at once.
**sure:** certain

### findings[2]
**id:** L-T3
**severity:** low
**title:** A mini exam's sound file that failed once is never asked for again in the same visit
**seen:** Copy with clips. Mini exam 1 opened while the server refuses gn-sound-a1-u02.js: question 18 (a1u02t.19) says «No se pudo cargar el audio: tocá y leé lo que se dice.»; the file was asked once. «Salir sin guardar», the server answers again, Camino, Progreso, Examen, the mini exam started again: question 18 still says «No se pudo cargar el audio: tocá y leé lo que se dice.», state `failed`, the file asked 0 times since, no sound file asked at all. Only a reload or the browser's `online` event brings it back; a week test's own file is asked again on every screen change. The learner can still read the line, so nothing is lost but the hearing.
**cause:** project/gn-course.js `C.soundState`: `if (typeof was === 'number') return 'failed';` comes before `C.needSoundFile(f)`, so a file whose last request failed is never asked again through `soundState`. The runner asks for its heard questions' sound only through `C.soundState` (componentDidMount in Exam.dc.html), and `C.view` asks again only for the unit in use. The engine's own comment at `needSoundFile` says «the next screen that wants it asks once more». The rule is older than this group, but this group is the first to need other units' files this way.
**script:** /tmp/claude-0/s/063964463969/scratchpad/improve-L/test/find-mini-sound-stuck.js
**fix:** When the runner opens, call `C.needSoundFile(C.soundFileOf(q.clip || q.id))` for each heard question before reading `C.soundState` (needSoundFile already limits itself to one try per screen); or have `soundState` ask again when the failure is from an earlier screen (`was !== soundTurn`).
**sure:** certain

### findings[3]
**id:** L-T4
**severity:** low
**title:** The notebook's review says «Elegí lo que escuchaste.» of a missed week-test question that asks for the reply
**seen:** Copy with clips, by taps: unit 1's test, question 18 heard and answered wrong, the test ended; the next day Cuaderno shows «Para repasar hoy 1 pregunta · un minuto», «Repasar ahora» opens «Escuchá primero: después se abren las respuestas.», and after the clip the review says «Elegí lo que escuchaste. ¿Qué le responde Juan? 1 Mba'éichapa, Rosa? 2 Tereg̃uahẽ porãite, Rosa. 3 Jajotopáta, Rosa.» What was heard is Rosa's line («Jajotopáta, Juan.»), which is not one of the replies; the question asks what Juan answers. With no clip (the build as it is) the review says «Elegí según lo que se dice.», which fits. Wording only; shows from the voice run on, for any of the fifteen questions a learner misses.
**cause:** project/Review.dc.html (not in the diff), `playNote`: `… silent ? 'Elegí según lo que se dice.' : 'Elegí lo que escuchaste.'`, written for the days' heard items, whose replies are spoken in the clip. This group's content change (the line moved from `q` to `audio`) brings the fifteen «Respuesta rápida» questions into that path; before it the review showed them as plain questions.
**script:** /tmp/claude-0/s/063964463969/scratchpad/improve-L/test/find-review-words.js
**fix:** One wording for both cases, for example «Elegí según lo que escuchaste.»
**sure:** certain

### findings[4]
**id:** L-T5
**severity:** low
**title:** Check L7 passes on a build whose runner asks for no sound file when it opens
**seen:** The builder's build asks for gn-sound-a1-u02.js, gn-sound-a1-u03.js and gn-sound-a1-u04.js within 3 s of opening mini exam 1. A copy with the runner's asking taken out asks for none. Step L7 of part L run against that copy: «4 checks passed, 0 failed», with «ok mini exam 1 asks 3 questions that are heard, of 3 units: when it opens, on its first question (the first that is heard is question 18), it asks for the sound files of those units that the phone did not have yet».
**cause:** check/flows-test.js, step L7: before it reads the server's log it waits with `page.waitForFunction((keys) => keys.every((k) => window.gnCourse.soundState(k) !== 'coming'), …)`. `soundState` itself asks for the file, so the check fetches what it then counts. Commit 8de3a83 repaired where the count starts but left this wait.
**script:** /tmp/claude-0/s/063964463969/scratchpad/improve-L/test/weak-L7-mini.js
**fix:** Take `asked` from `net.hits` after a fixed wait (or wait on the server's log for the files) before the test calls `soundState` at all; settle the sound only afterwards.
**sure:** certain

## suspicions (9)
- An old tab of the published build (bd85b6d) that saves between two visits of the new build drops the run's `p` and `r`. Back in the new build a question that was heard and answered then reads as read: its row says «18 · Escucha · sin audio» and the result keeps `read` 1, which is untrue. It needs clips and an old tab that saves. The builder's step L9 states this outcome as expected, and I see nothing the new build alone can do about it (explore6.js, e6.log). The usual upgrade path (run begun in the old build, ended in the new) gives a true «sin audio».
- All four published builds drop `read` from a result they save, so an old tab that saves afterwards takes «sin audio» off the bar (step L12 declares it).
- While the unit's sound file is on its way, the first page says «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.» even in today's build, where nothing is recorded; it corrects itself to «Todavía no está grabado: las 3 preguntas de escucha se leen.» when the file is in (step L10 declares it; the engine cannot know before the file arrives).
- With a clip under one of the three questions only, the first page says «1 pregunta se escucha. Si no podés escuchar ahora, la leés.» and nothing about the two that are read. The real builds cannot reach this: a week test's three clips come in one file.
- Two tabs on the same heard question each have their own two plays, and the last writer wins (the kept count went 2 to 1). No console problem and no lost answer; whether two-tab plays matter was not in what I was asked to hold.
- A reload in the middle of a play gives that play back, as a hidden page does by design, so a clip can be heard more than twice by reloading mid-play.
- The shell keeps `read` on any area of a hand-made save: `vocab.read: 4` shows as «Palabras 5 / 6 · 4 sin audio». The runner never writes that.
- An older week's test opened while another unit is in use may get stuck on a failed sound file the same way as the mini exam (L-T3); not tried.
- A run marked 'none' (read because nothing was recorded) keeps «Este audio todavía no está grabado: leé lo que se dice.» after the clip exists, for instance a run begun today and resumed after the voice run. This follows the stated rule that a mark stays.

## found_right (12)
- Every written week test (units 1 to 5) by taps to its result and the week test's page, in the build as it is, with clips, and with the voice off, at both phone sizes: the first-page line, the player's words, replies shut until a play ends or the line is opened, «Siguiente» waiting for an answer, the «Transcripción» with the speaker the course names, result rows «18 · Escucha · sin audio» only for questions that were read, saved `areas.listening` with `read`, the bar «Escucha 2 / 3 · sin audio» (aria «Escucha: 2 de 3, sin audio»), nothing sounding on the result, no console problem (walk-all.js: 65 + 65 + 13 checks).
- With clips: «Podés escucharlo dos veces.», «Escuchando…», «Podés escucharlo una vez más.», «Ya lo escuchaste dos veces.»; the way to read stays after a play; reading during a play; a double tap; a clip that will not start («No se pudo reproducir el audio: así se dice.», then «Leé lo que se dice.»).
- Clock: it waits only while the clip of the question on screen is on its way («Reloj en pausa: cargando el audio»), gives up after 20 s («No se pudo cargar el audio: tocá y leé lo que se dice.»), and runs during plays and reading; time-out, «Terminar», «Salir sin guardar» and the leave sheet stop the sound.
- Reload, app closed and opened, system back, hidden page: plays and read marks are kept at once; a play cut by a hidden page is not counted.
- First page: the line is right in every sound state in both worlds, in singular and plural, redraws by itself, and fits in all 80 cases measured (5 units, 4 sound states, with and without the line about a test left under way, both sizes). The test's door opens with the line for a fresh learner, mid-week, with day 6 left, and behind the plan; unit 5's result ends the written path with «Tapykue · Volver».
- Layout: the replies are in view on all fifteen questions at both sizes, after a play and after reading; the round button is 60x60 and the way to read 235x44 design px.
- Mini exam 1 to its result in both worlds (heard questions at 18, 19, 20; rows and marks right); the notebook entry and review of a missed heard question work in both worlds (the wording in L-T4 aside); a day's three questions have no player and ask for no clip.
- Offline with the worker (?sw): the week test works in both worlds; with the file not on the phone it says «No se pudo cargar el audio: las 3 preguntas de escucha se leen.» and recovers when online again.
- Saved data: 18 wrong types in the run's `p` and `r` drop that run alone and 9 wrong values of `listening.read` are dropped alone, with the rest of the save kept and no console problem. A run begun in bd85b6d and ended in this build gives a true «sin audio». The three older builds (bbaeee0, f9d98cc, 872e705) carry a run through whole.
- Content and tools: exactly the 15 items differ from the published course, only in q, audio and script. `build-course.mjs --check` passes; the course file, the five assembled units, manifest.json and lista.csv rebuild byte for byte; the manifest gains 30 rows and loses none (13 new takes: 8 F, 5 M; 2 `same`). The build stops on a missing or empty audio line, a missing or short script, the line left in `q`, and a wrong voice code. The sound files and the worker's map are byte-identical to the published ones.
- The studio page (estudio/) opens with «Nivel A1 · 650 clips» and no console problem.
- Suites: part L of the flows test passes on the build (87 passed, 0 failed); the platform test's «screens» part passes on the build and on the copy with clips.

## weak_checks (7)
- L7 (flows test): see finding L-T5; it passes with the feature it names taken out.
- L2 «the clock runs while it plays» asks for 2 s on a 2.7 s clip. On a copy whose clock stands during a play it failed in 3 of 3 reruns («1 s went by») but passed once in the mutation run («2 s went by»). The margin is one second; the 16.8 s clip the suite already uses in L6 would settle it.
- The «all in view» checks (L1, L3, and the platform test's player fit) look at question 18 of unit 1 only. With the scroll that brings the replies into view (`reveal`) taken out, L1 and L3 still pass (mut/noreveal.log: 45 passed, 0 failed). Nothing is hidden on any of the fifteen questions at either size in either world without it (m3-none.log, m3-clips.log), so today this is untested code, not something a learner can hit.
- On today's build the platform test's new states see only the no-clip player. The states with the clip in (two plays offered, the way to read, the «voz sintética» tag) are looked at only when the build has clips. I ran it against the copy with clips: it passes, and it caught a way to read made 30 px high.
- Mutations of part L: 37 edits. 34 were caught by the steps aimed at them, and `readcountall` by L11 once all of part L was run (mut/readcountall-all.log: 84 passed, 3 failed). `spentplays` is not caught but equivalent (the button stays disabled, which L2 checks). `miniask` is the L7 hole. Results are in mut/summary-30.txt and mut/summary2.txt.
- Platform «screens» with layout faults: bar tag on its own row, round button 40x40, result row's line and runner's line not marked as Guarani, first-page line on 4 rows, way to read 30 px high: 6 of 6 caught (platform-layout.log, platform-layout2.log).
- A quirk of the driver: STEPS=L1 also runs L10 to L12 (prefix match).

## not_tested
- The canvas moment `view="listening"` of Exam.dc.html (no canvas runtime here).
- WebKit and a real iPhone: the audio unlock on the tap, a call or the lock screen during a play, screen readers.
- The real voice takes: I used clips the sound files already have, put under the fifteen ids.
- The voice tools run for real (make-sound, hear-sound.py with audio); only the course build, the manifest and the list were rebuilt and compared.
- The suites whole: only part L of the flows test, and the «screens» part of the platform test with CRAWL=0 WALK=0. The platform test's other sections (offline, update, install, fonts) were not run against this build.
- «Pegar un progreso» with a save written by this build.
- Mini exam 2; a mini exam walked offline to its end.
- An older week's test opened again from the path.
- The studio page beyond opening it (its list of the 13 new takes was not walked).
- A live old tab beside a new one beyond the read-and-save sequences of explore6.js and the two new-build tabs of explore8.js.
