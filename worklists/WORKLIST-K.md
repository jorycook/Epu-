# Group K: exams and the clock

Decided by the lead on 3 December 2026 from a survey of the app as it is. The survey's full findings, with what was
seen on the screens word for word, are in `/tmp/claude-0/s/063964463969/scratchpad/improve-B/survey-B.json` (read the
findings whose ids are named below; `today` is the evidence, `change` the surveyor's proposal, `risk` and `test` what
to watch). The surveyor's scripts and outputs are in `/tmp/claude-0/s/063964463969/scratchpad/explore-B/`:
`clocklib.js` is how the app was «put aside» in a test (this headless Chromium never reports a hidden page by
itself: `document.visibilityState` and `document.hidden` are overridden, a `visibilitychange` event is dispatched,
and Playwright's `page.clock.fastForward` jumps the time, which is what a suspended page meets on return);
`exam1.js`, `exam2.js`, `level1.js`, `level2.js` are the trials. Where this worklist and the survey differ, this
worklist is the decision.

## What this group is for

A phone call, a locked screen or a page the phone dropped must not end an exam, hand a part in, or throw answers
away. Today the week test, the mini exam, the day's exam step and three parts of the level exam run their clock
while the app is aside and save a result the learner did not produce; a reload loses a run of twenty questions or a
written message; and the exam tab's minutes are a sum of limits.

## Who else is working

Another group («N», the plan's numbers and the lessons' places) is being built at the same time in another worktree,
and a repair of saved progress (`epua-app/src/gn-app.js`: `LATER`, `replay()`; the engine's save) may be merged by
the lead while you work. The lead merges all of it. So:

- Your files: `project/Exam.dc.html`, `project/LevelExam.dc.html`, `project/ExamTab.dc.html`,
  `project/WeekTest.dc.html`, `project/Reading.dc.html`, `project/Placement.dc.html`; in `epua-app/src/gn-app.js`
  what a saved field needs (`FIELDS`, `checked()`, `replay()`); in `project/gn-course.js` what the exams and the
  save need. In `project/Main.dc.html` only the smallest change the way in to a saved run needs (item 7).
- You do NOT edit `project/Goal.dc.html`, `project/Progress.dc.html`, `project/Today.dc.html`,
  `project/Drill.dc.html`, `project/Teach.dc.html`, `project/Words.dc.html`, nor the engine's plan (`C.plan`,
  `C.status`, `C.fits`, `C.sessions`). If an item seems to need one of them, stop and report it under `not_built`.
- Keep every edit to `gn-app.js` small, additive and local; do not reformat, reorder or tidy code you are not
  changing. In `check/flows-test.js` add ONE part of your own, «K», as one block after the existing parts, with its
  entry in the file's header; where an existing check pins something you change, change that check in place and as
  little as possible.
- A later group will make the week test's three listening questions heard, in the same runner. It will ask the clock
  to wait while a clip is on its way and will keep each listening question's plays with a saved run. Build the
  clock's hold as one small mechanism with a reason (hold, release), and the saved run as a record that another key
  can be added to (with its own check in `checked()`), so that group can use both without rewriting them.

## The items, in order

### 1. B2-1 (must) The week test, the mini exam and the day's exam step: the clock waits while the app is aside

Today (finding B2-1): the clock is a wall-clock deadline. After 25 minutes away from a week test with 5 answers:
«Se acabó el tiempo 5 / 20 20:00 de 20:00», the result saved, 15 questions in the notebook as «Sin respuesta», and a
week test cannot be taken again.

Must become true, in `project/Exam.dc.html`:

- The clock counts only time at the screen. When the page is hidden, the seconds left are kept; when it is visible
  again the deadline is set from them. A tick that comes more than 3 s late (a page suspended without the event, or
  the phone's clock moved forward) gives the gap back. These are the two guards the level exam's listening part
  already has.
- On the return the band's note says once, in the note's own place (no new row): «El reloj esperó mientras no
  estabas.» It is a status line: say it to a screen reader once, politely.
- `used` in the saved result is then time at the screen.
- Must not change: the result is saved in `finish()`, when the run ends; the sheet «¿Salir de la prueba?» and its
  sentence «El reloj sigue mientras decidís.» (true: the page is visible then); a day's three questions are left at
  once; the guard for a clock set back; the sets' seconds; time-up with the page visible still ends the run.
- The comment in the board, and the sentences about exam-style runs in README.md and brief/BOARDS.md, say the new
  rule.

Checks (part K): with the time faked and the page «aside» for 25 minutes, the week test is still on its question,
its clock within 1 s of where it was, the band says the sentence once, `tests` is unchanged and the notebook
untouched; the same for a mini exam and for a day's step; the first tick after the return does nothing wrong (try
the return with the event before the tick and after it); with the page visible the clock still runs out and the run
ends; after «Terminar», `tests[id].used` equals the seconds at the screen; the phone's clock set forward one hour
mid-run does not end it, set back one hour changes nothing.

### 2. B2-2 (must) The level exam's timed parts wait too, behind the pause sheet

Today (finding B2-2): parts 1, 3 and 4 lose the time away and, past the limit, are handed in «como estaban», for
good; «Apto» needs every part at 40 %, and a new sitting waits 7 days. The listening part already pauses.

Must become true, in `project/LevelExam.dc.html`:

- When the page is hidden during reading, mediation, writing (the stage where the message is written) or a listening
  part read from its transcript, the part's clock is held and the pause sheet that listening already has is shown,
  with its own words («En pausa», «La parte se detuvo porque la app se interrumpió. Cuando sigas, continúa desde
  donde estaba.», «Seguir», «Salir del examen»). The deadline starts again at «Seguir». The late-tick guard (more
  than 3 s) does the same. The sheet covers the questions, so a pause gives no free reading time.
- The briefing's line becomes: «Cada parte tiene su reloj; si la app se interrumpe, espera. En la escucha manda el
  audio.»
- Must not change: the listening part's own pause; the save at each hand-in; the 7 days; «Una parte entregada ya no
  se cambia.»; the break, which never starts part 2 by itself; the quit sheet and its sentences. The pause sheet
  must not open over the hand-in sheet or the quit sheet, and a part whose time runs out with the page visible is
  still handed in.

Checks: part 1 with one pick, 30 minutes aside: still part 1, the sheet up, after «Seguir» the clock within 1 s of
before and `exams` unchanged; the same for part 3 and for part 4 with text typed; the existing checks of the
listening pause still pass.

### 3. B2-5 and B2-6 Two small clocks

- B2-5, `project/Reading.dc.html`: the reading lesson's stopwatch stands still while the page is hidden (the same
  guard). Nothing depends on it; nothing of it is saved. Check: 5 minutes aside leave it within 1 s.
- B2-6, `project/Placement.dc.html`: a play that stopped before its end because the page was hidden is not counted
  as one of the two. Only that case: a clip stopped any other way counts as today. Check: a clip stopped by the
  page being hidden leaves the count of plays as it was.

### 4. B1-3 and the exam tab's half of B1-6: the level exam's minutes are what the parts take

Today (finding B1-3): «5 partes · unos 80 minutos»: a sum of limits (25, 20, 10, 15, 11), while the listening part
is two clips of 7 and 8 seconds, each twice, and the oral task is one minute.

Must become true, in `project/ExamTab.dc.html` and the briefing of `project/LevelExam.dc.html`, reckoned by one
function from the exam file and the clips, so that every level says its own:

- A part with a clock says its limit as a limit: «hasta 25 min», «hasta 10 min», «hasta 15 min».
- The listening part, when its clips are in: the time it takes (for each audio: the time to read, the clip twice,
  the time to answer; summed and rounded up to a whole minute): «2 audios · unos 2 min». When its clips are not
  there it is read from its transcript on its clock: then «hasta 20 min».
- The oral part: what its task allows, rounded up to a minute: «hasta 1 min».
- The card and the briefing give the sum, rounded up to 5: «5 partes · hasta 55 min · podés hacerlo en varios
  días»; the briefing: «Hasta 55 minutos, en una sesión o en varias.» The pause is named where it is today.
- The tab's sentence about when to take it (finding B1-6), while the level's last unit is not written: «Lo ideal:
  después de la unidad 8. Hoy hay 5 escritas.»; when the level is fully written it stays as it is.
- Must not change: the limits themselves, the pass marks, «Lo entregado queda guardado.»

Checks: the tab's and the briefing's numbers equal the sums from the exam file and the clips' lengths, with the
clips and with the sound file refused; the sentence about the last unit, read from the course.

### 5. B2-4 The level exam keeps what is being answered inside a part

Today (finding B2-4): a reload in part 4 loses the message (up to 15 minutes of writing) and gives the whole clock
back; the message is not saved until it is rated.

Must become true, in `project/LevelExam.dc.html`, with the fields that exist and are already checked (`a`, `picks`,
`text`, `used` in `EXAM_FIELDS`): the part under way is saved on each pick, when the writing box loses the focus,
when the page is hidden, and when the message is handed in; `used.Pn` holds the seconds spent so far. Opened again,
the part shows what was picked or written and its clock starts from what was left, with the line «Seguís con el
tiempo que te quedaba.» No new saved field. «Salir» from the quit sheet (and from the pause sheet) drops the draft,
so the sheet's sentence about losing the part stays true. Must not change: `done` gains a part only at hand-in;
«Una parte entregada ya no se cambia.»; the 7 days; the last finished result carried in `prev`; the tab's «N de 5
partes entregadas» reads well at 0 (a first run with a draft and nothing handed in).

Checks: part 4 with text, a reload: «Seguir con la parte 4» opens with the text in the box and the clock below its
limit; part 1 with two picks, a reload: the picks are marked; quitting by the sheet leaves no draft; a save written
by the published build (docs/ of commit f9d98cc) with a part handed in opens as before.

### 6. B2-3 A week test or a mini exam under way survives a reload

Today (finding B2-3): the place, the answers and the seconds live in the page; a reload, or the phone dropping the
page, opens the test again at question 1 with a whole clock, and nobody asked.

Decision: one new saved field, `runs`, keyed by the test's id (a week test, a mini exam): for each run the ids of
its questions in order, the answers so far, the question reached, the seconds left and when it was last saved.
Keyed by test so that starting one test never throws another's run away.

- Written on each «Siguiente» and when the page is hidden; removed in the same save that writes the result
  (`finish()`), and by «Salir sin guardar». Never written for a day's three questions.
- The ways in say so while a run is saved: the week test's first page offers «Seguir con la prueba» with one line
  that says where it stands, reckoned («Vas por la pregunta 6 de 20 y te quedan 14:26.»), in place of «Empezar la
  prueba»; the exam tab's card of a mini exam the same way («Seguir»); Main's callout for the test day leads there
  as it does today. The runner opens on the question reached, with the answers kept and the seconds that were left,
  and the band says once «Seguís donde estabas.»
- A run is dropped when it is read back if its test's questions are no longer the ones it holds, if anything in it
  does not fit (`checked()`: each value checked; a run that does not fit is dropped alone, never the save), or if
  its test has a result that is not older than the run (a week test: any result).
- It goes through everything a saved field goes through: `FIELDS` and `checked()` in `gn-app.js`, the flows test's
  `FIELDS`, and `replay()` for two tabs: a tab's change to a run replaces that run only, and a run the tab removed
  is removed (look at how `replay()` treats a key that is gone: today it only adds and replaces).
- The builds published before this one (docs/ of commit f9d98cc, and before it 872e705) do not know the field:
  they carry it along untouched. Prove that a save that went through such a build comes back whole, and that a
  stale run brought back that way (its test finished meanwhile) is dropped by the rule above.
- Must not change: the result is saved when the run ends, once; the quit sheet throws the answers away, as it says;
  with nothing answered the cross leaves at once and nothing is saved; a mini exam can be taken again.

Checks: 5 answered, a reload: the way in reads «Seguir con la prueba» and its line, the runner shows question 6 of
20 with the five answers kept and the clock no higher than it was; «Terminar» saves the result once and leaves no
run; «Salir sin guardar» leaves no run; junk in `runs` (wrong types, a test that does not exist, answers that are
no option, too many seconds) is dropped and the rest of the save kept; two tabs; the older build in between; a mini
exam's run beside a week test's.

## Not in this group

B1-1, B1-2, B1-4, B1-5, B4-1, B3-1, B3-2, B3-3 and Main's half of B1-6 are group N's. B1-7, B2-7 and B3-4 are right
as they are: leave them, and keep their checks passing.
