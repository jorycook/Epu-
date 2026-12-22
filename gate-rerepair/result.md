
## summary
All four findings of the re-check are repaired on the side this build controls, each with a flows step that failed on the build as it was and passes now, and the six weak checks now fail on the broken copies that name them. Two things in the findings cannot be changed from here because they are the published builds' own code (see not_fixed).

What changed for a learner:
- F2. A tab writes the save only when something saved changed, never because it was opened or looked at, so the app opened in a second tab no longer takes the lesson under way in the first out of the save. A tab that finds a later build's save ends where it stands and opens again on its week path under «Hay una versión más nueva de la app». A copy that keeps off the save lets the learner look around, and the first change it could not keep puts it back on the week path; that change is never drawn, so no screen of it says a day is sealed or a result kept.
- F1. The build now refuses to make a site with fewer written sessions at a level than the site published before it under the same form number. And a copy opened a second time, as the same build, on a save of its own form with more course no longer repeats the advice that did not help: its notice says «Esta versión no guarda tu progreso» and offers «Seguir acá», with «Deshacer» back to the save to the letter; erasing and pasting work there too.
- F3. «Copiar mi progreso» in a copy that keeps off the save gives that save whole, under its own form and measure.
- F4. A save of form 1 found where a tab last read or wrote form 2 is another progress: the tab ends at once and writes nothing on it. README says what the older builds really keep off.

The five suspicions, each looked at:
1. A week test or a part of the level exam in a tab that no longer saves: the first answer ends it on the week path with nothing written (now in R23).
2. Both tabs erase: confirmed and left as it is. The second tab reads the store, finds it already empty, keeps nothing and offers nothing, and its new mark ends the first tab's offer; the copy beside the save stays, so the app opened again offers «Deshacer». Nothing is lost.
3. The price of ruling A4: as ruled, unchanged. A day of a form-1 save without the mark `kb` may hold words a form-1 build wrote and did not count, so «N escritas» is left out there.
4. A save whose `course` no build writes (a level that is none, 35.5, 1e400) now gets «Seguir acá» at the second opening (R24 checks two such measures); v 2.5 reads as a higher form and stays kept off at every opening, as ruling A1 has it.
5. 17cee10 changing its own `exams` entry: it rewrites its save when Progreso is opened and spells the sitting again (`p2Read: false` and `prev: null` dropped, `comprension` and `again` added), nothing lost; the refused paste changes nothing. This build writes nothing in the same walk.

Notes and outputs are in /tmp/claude-0/s/063964463969/scratchpad/gate-repair/PROGRESS-2.md and /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work2/out/ (the tester's scripts run before and after, the suites' outputs, the broken copies' results in /tmp/claude-0/s/063964463969/scratchpad/gate-repair/work2/mut/results.txt).

## worktree
/home/user/epu-gG

## branch
gate-G

## head
42d460ac2d41499b19743ce0e8ca6649a6b39b07

## fixed (10)

### fixed[0]
**id:** F1-same-form-smaller-course-locks-out
**what:** Two parts. (a) epua-app/build.mjs reads the form number and the measure of the site published before (docs/ of the last commit, or the folder EPUA_PUBLISHED names) and stops when this build's form is lower, or the form is the same and a level has fewer written sessions. (b) A copy that keeps off a save leaves a note beside it (the save's key with `.fenced`); the same build opened again on a later save of its own form says «Esta versión no guarda tu progreso» and offers «Seguir acá» (the save as this build reads it, under a new mark, with «Deshacer» back to the letter until something is studied or the app is closed), and erasing and pasting work there with their own way back. A save of a higher form stays kept off at every opening.
**check:** flows-test.js part R, step «R22 this build beside the site published before it» (failed on a build with unit 5 withdrawn) and the block of epua-app/check/app-check.js «the build beside the site published before (the same, a higher form, more course)» (failed with the old build.mjs). Step «R24 a copy opened again on a save that says more course than it has»: «opened again, and still this build: the notice no longer asks to open the app again. It says «Esta versión no guarda tu progreso», why, and offers «Seguir acá»; nothing is written yet», with the checks after it for «Deshacer», erasing, pasting, two measures no build writes and a save of form 3. On the build as it was the second opening said the same notice and offered nothing. Broken copies stuck-never and undo-not-kept-off fail R24. The tester's script, with the smaller build taken from my tree, exits 0.

### fixed[1]
**id:** F2-fenced-tab-says-day-sealed
**what:** A tab writes only when a saved field changed. A tab that finds a later build's save ends where it stands (at once when the browser tells it, at its next change or when shown again when it did not) and opens again on its week path under the notice. The shell asks the engine before a change lands in the app's memory (gnApp.takes), so a change that cannot be kept is never drawn.
**check:** flows-test.js part R, step «R23 a tab that saves nothing more ends where it stands»: «the app opened in a second tab that is a build with more course …, every tab and the day's page looked at there: nothing is written …, and the first tab is still in its lesson»; «the first tab, in its lesson, is on the week path at once with «Hay una versión más nueva de la app», and wrote nothing»; «this build opened on a save of the larger build, its first day one lesson from sealed: … the answer of its third lesson, the step that would seal the day, puts the copy back on the week path with the notice»; and the same for a week test and a part of the level exam. Three of these failed on the build as it was (a look rewrote the save; the day's page said «¡Día 1 completo! Quedó sellado en tu tarjeta.» with nothing sealed). Broken copies takes-always, write-on-look and later-tab-goes-on fail R23. The tester's script, mended for a tab that ends at once, exits 0 for this build beside a larger one.

### fixed[2]
**id:** F3-fenced-copy-code-thinner
**what:** exportProgress() in a copy that keeps off a later build's save gives the stored save whole, under the form and the measure it names and without its mark. The later build takes it whole; a copy like this one refuses it with the words for a later build's code.
**check:** flows-test.js part R, step «R25 the progress code of a copy that keeps off the save», by the button and a clipboard: ««Copiar mi progreso» in a copy that keeps off a save of a build with more course: the code says that save's own form and measure … and holds every field of it as stored, the day and the notebook entry of the unit this build lacks among them; nothing is written»; «pasted on another phone where the build with one unit more runs, that code is the whole progress»; «pasted where this build runs, the code is a later build's». All three failed on the build as it was. Broken copy export-usual fails R25. The tester's script, with the larger build from my tree, exits 0.

### fixed[3]
**id:** F4-older-tab-erase-over-form-2
**what:** The engine remembers the form of the save as the tab last read or wrote it. A save of a lower form found there is another progress, like a save with another mark: the tab ends at once and writes nothing, and a tab that was not told ends at its first change. What the older tab erased is still offered back when the app is opened again. README says that the builds published before keep off form 2 only when they study.
**check:** flows-test.js part R, step «R26 a tab of a build published before that was not told, and what it erases or pastes over», run with the real build of 17cee10 from the repository's history: «this build's tab, in a lesson: a save of form 1 where it last wrote form 2 is another progress. At once it is on the goal screen, at its first question, and it wrote nothing»; «and a tab of this build that was not told stays where it was until the first thing it would save …, which is not written»; «the app opened again offers «Progreso borrado · Deshacer» …, and «Deshacer» stores the save of form 2 again to the letter»; the same walk for a pasted code. These failed on the build as it was. Broken copy lower-form-same fails R26. The tester's script now passes its two checks about this build.

### fixed[4]
**id:** weak-1-R14-fence-at-the-save
**what:** R14 has two tabs that are not told (of the smaller copy and of this build), whose first saved change must not be written.
**check:** flows R14: «a tab of the copy with one unit fewer that was not told of that save stays where it was, and the first thing it would save (a place marked) is not written …» and the same for this build's tab. The broken copy fence-not-at-save fails R14 with 2 checks; it passed before.

### fixed[5]
**id:** weak-2-R14-level-with-no-session
**what:** R14 has a save whose `course` names a level this build has no written session of (the level is read from the course, and the case is skipped loudly if every level is written).
**check:** flows R14, its first scenario. The broken copy course-level-unknown fails R14 with 1 check; it passed before.

### fixed[6]
**id:** weak-3-R15-what-a-tab-merely-held
**what:** R15 has a third tab that was not told and still holds «calle» when it marks the mission.
**check:** flows R15: «a tab that was not told that the other took «calle» back, and still holds it, marks the mission: the save holds the mission's entry alone …». The broken copy used-held-added fails R15 with 1 check; it passed before.

### fixed[7]
**id:** weak-4-R16-mark-after-Deshacer
**what:** After «Deshacer» the tab that took the paste back saves first, before the other tab writes anything, and the saved mark is read. My first version of this check let the broken copy through, because the other tab's write put the mark right; the order was the fault.
**check:** flows R16: «after «Deshacer», the first thing saved by the tab that took the paste back (a place marked, before the other tab wrote anything) is saved under the old progress's own mark …». The broken copy undo-keeps-mark fails it (the save carries the paste's mark); it passed before.

### fixed[8]
**id:** weak-5-exit-code-when-groups-are-skipped
**what:** The flows suite ends with exit code 3 and «FLOWS TEST INCOMPLETE: every check that ran passed, but N GROUP(S) OF CHECKS WERE NOT RUN» when groups were left out for lack of git history.
**check:** The suite copied outside any git repository and run with ONLY=R STEPS=R13,R22: two groups skipped, the line above printed, exit 3 (/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work2/out/nogit-exit.txt). It was exit 0.

### fixed[9]
**id:** weak-6-R-steps-from-hand-written-saves
**what:** R23 to R26 reach their states by taps (the goal screen, whole lessons, Progreso's buttons, the notice's buttons, «Copiar mi progreso» into a clipboard), in this build, in a build with one unit more and in the newest published build. The suite's header says which steps start from a save put on the phone as text and what those prove. R25 holds the copy button against gnApp.exportProgress().
**check:** flows R25: «in an ordinary copy (that phone, after the paste) «Copiar mi progreso» puts on the clipboard the very text gnApp.exportProgress() gives, which is how the steps before this one read a code …». This one is a renaming plus one new check, not a broken-copy proof.

## not_fixed (5)

### not_fixed[0]
**id:** F2-fenced-tab-says-day-sealed (a tab of a published build)
**why:** A tab of 17cee10 that is in a lesson when this build really saves still goes to the end of its day and says «¡Día 1 completo! Quedó sellado en tu tarjeta.» with nothing saved. Those are that build's own screens and code, running until the tab is closed. What this build does is write nothing at a look, so opening it beside such a lesson no longer starts this. The tester's script for that pair still fails this one check (/tmp/claude-0/s/063964463969/scratchpad/gate-repair/work2/out/f2-17cee10-after.txt). README says so.

### not_fixed[1]
**id:** F4-older-tab-erase-over-form-2 (the older tab's own write)
**why:** A tab of a published build that was not told still erases, or pastes a code, over a save of form 2: its erase and paste ask only what the tab remembers. The tester's check that it «writes nothing over it» cannot pass. After its erase the form-2 save is kept beside the fresh start and offered back; after its paste the only way back is «Deshacer» in that old tab while it stays open (I did not test that last step).

### not_fixed[2]
**id:** suspicion-2-both-tabs-erase
**why:** Confirmed, not changed. No tab offers «Deshacer» on screen after the second erase; the app opened again does, and nothing is lost. A fix is small (erase() could offer the copy kept beside an already empty save), but it touches erase(), and a tab that was never told is hard to reach on a phone, where a tab shown again looks at the store before any tap.

### not_fixed[3]
**id:** the-exam-rule-in-a-copy-kept-off
**why:** The Examen tab and the level exam's briefing still say «Lo entregado queda guardado.» in a copy that keeps off the save, where the first answer ends the sitting on the week path. It states the exam's rule before anything is done, so R23 does not count it as a claim that something was kept. Changing it means touching two boards in project/, which I left alone.

### not_fixed[4]
**id:** a-save-of-a-higher-form
**why:** Kept off at every opening with erasing and pasting refused, as ruling A1 has it, also for a hand-made v 2.5. «Seguir acá» is only for a save of this build's own form.

## suites
All four on the last build, /home/user/epu-gG/epua-app/dist-g («Epu'ã 0.1 · 2026-12-22 · bf6f45»; app sources unchanged since), one after the other on 22 Dec UTC:
1. flows, whole: 1447 checks passed, 0 failed, FLOWS TEST PASS, exit 0, 74.3 minutes (A 3.0, B 0.6, C 0.6, D 1.5, F 0.7, G 0.2, H 1.6, I 3.6, Y 6.2, R 17.4, V 2.6, S 2.7, W 3.9, N 4.4, K 19.6, L 5.7). No group skipped.
2. platform: PLATFORM TEST PASS, 11 warnings (the same number as before this repair), 356 states of 21 screens. The run does not list each state, so I know the two new notices were reached from their checks not failing and from my own measurement, not from a line of its output.
3. app check (EPUA_TESTDIR=dist-test-g PORT=8965): APP CHECK PASS, its seven groups checked. The timed check «opened with a newer build waiting…», which failed once earlier, passed.
4. sound test (PORT=8966, from the worktree root): «sound path: all checks passed», 103 ok lines.

An earlier whole flows run on the same build had 1433 passed and 14 failed: one check of part I and thirteen of part K that read the stored save after only looking, or held a save put on the phone by the check against the one the app wrote. They leaned on the old rewrite at a look. I adapted them (commit 42d460a), ran part I (109 passed) and K2, K5, K6 (153 passed), then the whole run above.

Broken copies of the built app against the suite as committed, every run exit 1: R14 fence-not-at-save, course-level-unknown; R15 used-held-added; R16 undo-keeps-mark; R23 takes-always, write-on-look, later-tab-goes-on; R24 stuck-never, undo-not-kept-off; R25 export-usual; R26 lower-form-same.

Not run: tools/lint-board.mjs on project/, smoke-boards, deep-holes and sound-list, because no board in project/ and nothing in content/ changed.

## files (9)
- /home/user/epu-gG/epua-app/src/gn-app.js
- /home/user/epu-gG/epua-app/src/Shell.dc.html
- /home/user/epu-gG/epua-app/build.mjs
- /home/user/epu-gG/epua-app/check/app-check.js
- /home/user/epu-gG/check/flows-test.js
- /home/user/epu-gG/check/platform-test.js
- /home/user/epu-gG/README.md
- /home/user/epu-gG/brief/BOARDS.md
- /home/user/epu-gG/brief/BRIEF-core.md

## for_the_lead
Decisions that are yours:

1. «Seguir acá» departs from the letter of ruling A2. A2 says a copy with less course never writes over a save with more; the finding showed that this locks a learner out when no newer build exists. I built the nearest thing: the build guard stops such a site from being made, and only the second opening of the same build on such a save offers the take-over, which then does write over the larger save, by the learner's choice and with «Deshacer». If you want A2 to the letter, the guard alone stays and these go: `stuck`, the note `.fenced`, takeOver, the shell's two notices, R24 and the two platform states.

2. The note `.fenced` is a new key beside the save, written the first time a copy keeps off a save. So such an opening writes a key, though never the save. It is no saved field.

3. New Spanish on the shell, for your eye: «Esta versión no guarda tu progreso» / «Es de una más nueva, que acá no está. Si seguís acá, se pierde lo que esta no conoce.» / «Seguir acá»; then «Seguís con esta versión» / «Si no era lo que querías, todavía podés volver atrás.» / «Deshacer». Both lie exactly over the week card at 390x844 and 375x667 and cover no control.

4. A copy that keeps off the save can no longer be studied in at all. Before, it let the learner study and said things were kept. It also cannot open Leer, Escribir or Hablar when today is not yet a day with study, because opening them adds the day.

5. A save of form 1 now becomes form 2 at the first change, not at opening. Misfit data in a save is likewise cleaned in what is stored at the first change, not at a look.

6. The build guard compares with docs/ of the last commit, or with the folder EPUA_PUBLISHED names. If the site that is live is not what HEAD:docs holds, point EPUA_PUBLISHED at the live one.

7. The flows suite now exits 3 when groups of checks were skipped; anything that reads its exit code should know.

8. The commits are fewer than the findings. F2, F1(b), F3 and F4 share one mechanism in the engine and I could not split them into states I had run, so they are one commit (88c1a9f) whose message says everything it holds. F1(a) is 9bfa748, the notes 8fd4a7b, and three small commits of checks follow (e1742c7, 09d2910, 42d460a).

9. gate-G still lacks 8affadd (the clips of unit 5 day 4, sound/ only). I made and edited no clip.

10. I changed no board in project/ and nothing in content/ or docs/. BRIEF-core.md now tells board writers that a change may not be taken, so a screen says «kept» from what `app` shows after the change. Left in the worktree, ignored by git: epua-app/dist-g (the build the suites ran on), dist-test-g and dist-sound.

## pushed
Accepted, to refs/heads/epua-wip/gate-G and to no other name, after each commit. The remote prints «This repository moved. Please use the new location», the push exits 0, and git ls-remote shows the ref at 42d460a.
