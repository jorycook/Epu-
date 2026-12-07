# Group N: numbers that are true, and a place that is kept

Decided by the lead on 3 December 2026 from a survey of the app as it is. The survey's full findings, with what was
seen on the screens word for word, are in `/tmp/claude-0/s/063964463969/scratchpad/improve-B/survey-B.json` (read the
findings whose ids are named below; `today` is the evidence, `change` the surveyor's proposal, `risk` and `test` what
to watch). The surveyor's scripts and outputs are in `/tmp/claude-0/s/063964463969/scratchpad/explore-B/` (lib.js
shows how a state is made on the saving path and with the test hook; count.py is the count behind the day's estimate).
Where this worklist and the survey differ, this worklist is the decision.

## What this group is for

A learner must be able to trust every number the app tells them about their plan and their day, and must not lose
their place in a lesson for looking at the rule again. Today the plan reckons with sessions that are not written, the
«Minutos por día» do not say what a day asks, nothing says how long today takes, and three small places are lost.

## Who else is working

Another group («K», exams and the clock) is being built at the same time in another worktree, and a repair of saved
progress may be merged while you work. The lead merges all of it. So:

- You do NOT edit `project/Exam.dc.html`, `project/LevelExam.dc.html`, `project/ExamTab.dc.html`,
  `project/Reading.dc.html`, `project/Placement.dc.html`, `project/WeekTest.dc.html`, nor anything in
  `epua-app/src/gn-app.js` except, if you need it, the test hook (`gntest`). If an item seems to need one of them,
  stop and report it under `not_built`.
- In `project/gn-course.js` you own the plan (`C.plan`, `C.status`, `C.fits`, `C.sessions`, `C.levels`) and the new
  reckoning of a day's length. Leave the save, the notebook, the sound and the exams alone.
- No new saved field and no new key of a day's progress in this group. Every item below can be built from what is
  already saved and from the course. If you find you need one, report it instead.
- Do not reformat, reorder or tidy code you are not changing. In `check/flows-test.js` add ONE part of your own,
  «N», as one block after the existing parts, with its entry in the file's header; where an existing check pins a
  text you change (the survey names two: «Entra todo, una sesión por día» and the tap on `/^\s*45 min/`), change that
  check in place and as little as possible.

## The items, in order

### 1. B1-1 (must) The plan reckons with what is written

Today (finding B1-1): A1 has 56 sessions and 35 are written, and the plan's arithmetic takes all 56: «8 unidades ·
56 sesiones», «unas 8 semanas», «Entra todo…», «56 sesiones en 13 días: hasta 5 por día», «Tu plan pide 4 sesiones
por día.», and at the end of what is written «Vas al día · faltan 30 días», or «Rearmar mi plan» when the date has
passed.

Must become true:

- While a level is partly written, the plan's arithmetic (the room, the squeeze, `C.fits`, `perDay`, `behind`, the
  goal screen's `rest`, `weeks`, `most`, `reach`) runs over the written sessions. The unwritten ones stay in the list
  (the map, «Semana N de 8», the petals «de 8» need them) and take no room: they come after the last written one.
  One helper in the engine gives the count; `C.levels` already counts «30 de 48 días escritos», so reckon it the same
  way and in one place.
- A level that is fully written reckons exactly as today, to the day. A1 will be fully written soon (units 6 to 8
  are being written now): when they are published, every text below must read the new count by itself, with nothing
  written by hand.
- The goal screen's plan card, for a partly written level (W written units of U, R = U − W; numbers reckoned):
  - title: «5 de 8 unidades escritas · 35 sesiones»; for a plan made again: «Te quedan N de 35 sesiones» (the
    written count).
  - no date: «Una sesión por día, a tu ritmo: unas 5 semanas para las 5 unidades escritas.»
  - a date that holds them one a day: «Entra lo escrito, una sesión por día. Las otras 3 unidades se abren cuando
    estén escritas.» (with R = 1: «La otra unidad se abre cuando esté escrita.»)
  - «Meter todo», short: the same two sentences as today, on the written count («35 sesiones en 13 días: hasta 3
    por día. Es mucho: probá una fecha más lejana.»; «35 sesiones en 28 días: algunos días tienen dos. …»).
  - «Una por día»: «Una sesión por día: para la fecha terminás 3 de las 5 unidades escritas, y lo demás sigue
    después.»
  - everything written already done: «Ya hiciste todo lo escrito de A1. Las otras 3 unidades se abren cuando estén
    escritas.»
  A fully written level keeps today's sentences word for word.
- Main: «Tu plan pide N sesiones por día.» follows the new `perDay` (date at +20 days: 3, not 4).
- Progreso: when no written session is left to do in a partly written level, the pace chip reads «Al día con lo
  escrito» (never «Vas al día», never «fecha pasada») and the card «Rearmar mi plan» is not shown, whatever the date.
  Look also at what Main says in that state with the date past, and make it say nothing untrue.
- Must not change: «Semana N de 8»; the map's «En preparación»; the petals «de 8»; the saved plan (start, target,
  pace, minutes, from); «La semana 6 se abre cuando esté escrita.»; Niveles' line; what a fully written level says.

Checks (part N):
- The engine's arithmetic, in the app's page (or in Node if the suite has a way): a first plan with the date at
  +42 days gives one session a day over the written sessions and `perDay` 1; at +20, `perDay` 3 with today's course.
  State the expected numbers from the course's own counts, not by hand.
- The goal screen's cases by taps (no date; three months; +20 with «Meter todo» and with «Una por día»; +42): each
  note is the sentence above with the course's numbers.
- A learner with every written session done, the date ahead and the date past: neither «Vas al día» nor «Rearmar
  mi plan»; the chip reads «Al día con lo escrito».
- THE CHECKS MUST OUTLIVE UNITS 6 TO 8. When A1 is fully written the real course no longer has a partly written
  level. So the partly written case must be made by the test itself (for example, the test's own server serving a
  copy of the course file in which the last written unit is not written; flows-test already runs servers of its own
  that hold files back), and the fully written case too (today: a copy in which the unwritten units borrow written
  ones, or the engine driven with a small course of your own). Prefer doctoring the course on the test's side to new
  code in the app. Say in your report how each case is made.

### 2. B1-5 A level with nothing written says so, and nothing else

Today (finding B1-5): at A2 with a date, Main shows «faltan 90 días» and Progreso «Vas al día · faltan 90 días»
beside «En preparación».

Must become true: with no written session in the level (the helper of item 1), the pace chip reads «En preparación»
and the date chip is not shown, on Main and on Progreso. Must not change: the card that sends the learner to A1,
«Empezar en A1». (The exam tab is group K's file: leave it.)

Check: the A2 state shows no «Vas al día» and no «faltan N días» on the two screens.

### 3. B4-1 The day page says about how long today's three lessons take

Today (finding B4-1): nothing says it. Counted from the content, a written day's three lessons take about 11 minutes
brisk and 20 careful.

Must become true:

- The engine reckons a day's minutes from the day's own content: the words of explanation, the counts of each kind
  of question, the lengths of the clips (from the sound index when it is in; a fixed seconds-per-line when it is
  not), the reading's suggested seconds. The table of seconds per kind is the surveyor's (finding B4-1, «Seconds I
  chose»): put it in ONE commented table in the engine, take the middle of brisk and careful, round to the nearest
  5. A day that is not written has no estimate. Write one sentence in README.md («How the app works») that says the
  estimate is reckoned from the content with assumed seconds per kind of step and has not been timed with learners,
  and add the same line to `notes/REVIEW-NEEDED.md` so a teacher can correct the table.
- The day page shows it on its kicker line, only while the day is untouched or under way: «HOY · TRES LECCIONES ·
  UNOS 15 MIN», «SIGUIENTE · TRES LECCIONES · UNOS 15 MIN». Not on a sealed day, not on the test day, not on a day
  in preparation. No row is added to the page and nothing else on it moves.
- Must not change: Main's callout (it has no room; its kicker stays), the review row, the cards, the page's floor
  on the long-title days (commit fe29d8f made the gaps give way because the page is full; flows-test part R measures
  every written day's page: it must still pass with the longer kicker, at 390 x 844 and at 375 x 667).

Checks: the reckoning gives a number between 10 and 25 for every written day and none for an unwritten one; the
kicker carries it; the page still ends on its floor on every written day (extend the existing measure rather than
copying it).

### 4. B1-2 «Minutos por día» says what a day asks

Today (finding B1-2): the chips «15 min Suave», «30 min Normal», «45 min Intenso» only size the review sitting (8,
16 or 25 questions: 5, 10 or 15 minutes); the lessons are the same for all three.

Decision: the chips show what the choice gives, reckoned: the level's lessons (the median of item 3's estimate over
the level's written days) plus the review sitting's minutes (`C.reviewMinutes(C.sittingSize(...))`). Today that is
«20 min», «25 min», «30 min»; the small words «Suave», «Normal», «Intenso» stay. The heading becomes «Minutos por
día · lecciones y repaso» if it fits on one line at 375 px (measure it; if it does not, keep «Minutos por día»).
The saved values stay 15, 30 and 45: they are names of the three sizes, nothing is migrated, and the review row on
Main and the sitting's size do not change. Nothing else on the goal screen moves: with a near date it is full.

Checks: the three chips equal the engine's reckoning for the level; the saved `plan.minutes` is still 15, 30 or 45
after each tap; the review row on Main is unchanged for each.

### 5. B1-4 Progreso's next step promises only what can happen

Today (finding B1-4): «Escucha: con 1 respuesta más pasás la línea» with «Practicar»: the bars come from week tests
only, a week test cannot be taken again, and the count is wrong.

Must become true, in `project/Progress.dc.html` only: the title says what is so, «Escucha: 1 de 3, bajo la línea»;
the line under it says what moves it: while a week test is still ahead in what is written, «La próxima prueba de la
semana la vuelve a medir. Mientras, practicá.»; when none is, «Practicá con las lecciones de esta área.». The button
stays. Must not change: the 60 % line, the bars, the other next steps. Measure the longest title («Gramática: 12 de
24, bajo la línea») at 375 px: one line, or a clean wrap that moves nothing off the screen.

Check: the step's title holds the area's right and total and no «respuestas más»; both lines, each in its state.

### 6. B1-6 (Main's half) The review's minutes are said the same way everywhere

Today (finding B1-6): the day page says «16 para repasar · unos 10 min»; Main's row «Antes de empezar · 10 min» and
the greeting «…16 para repasar, 10 minutos.»

Must become true: «unos» on Main too («Antes de empezar · unos 10 min», «…16 para repasar, unos 10 minutos.»), if
the row still fits its line at 375 px with the longest case (15 min, 25 para repasar); if it does not fit, leave
Main as it is and say so. One minute stays «un minuto». (The exam tab's sentence in the same finding is group K's.)

### 7. B3-1 The practice questions keep their place for the visit

Today (finding B3-1): two of six answered, the cross or the system's back, «Seguir con la práctica»: question 1
again.

Must become true, in `project/Drill.dc.html`: the place and the marks are kept for the visit in the page's memory,
keyed by the session (as Main keeps `window.__gnGoalDraft`), dropped when the questions end, when another day is
opened, or when the day's questions are not the ones it was kept for (compare the ids). Nothing new is saved: after
a reload the practice starts at question 1, as today. Must not change: `g: 2` saved at the end; mistakes sent as
they happen (a question answered wrong before leaving is not sent twice); the «Decir» round after the questions; a
sealed day opened again starts at question 1.

Check: two answered, the cross, «Seguir con la práctica»: question 3, the two marks kept, and the notebook holds
each mistake once; the same by the system's back; after a reload: question 1.

### 8. B3-2 The rule opens on the page it was left on

Today (finding B3-2): Teach saves `tp`, and the day page's button resets it.

Must become true, in `project/Today.dc.html`: while the grammar lesson is not finished and `tp` is past the first
page, the button reads «Seguir con la regla» and opens that page. Must not change: a sealed day's «Abrir de nuevo»
opens at the first form; `tp` is reset when another session is picked.

Check: page 2, the cross, the button's words and the page it opens; a sealed day still opens at the first form.

### 9. B3-3 The writing counter counts the whole list

Today (finding B3-3): word 2 on its second pass shows «2 / 4»; left and reopened it shows «1 / 3».

Must become true, in `project/Words.dc.html`: the counter counts the words written before this visit as well. Look
at the review day too (there `kn` slices the week's queue): the counter must be true in both. Must not change: what
`kn` means and what is saved.

Check: one word written, the lesson closed and opened: «2 / 4»; the review day's counter after one word and a
reopening.

## Not in this group

B2-1 to B2-6 and B1-3 (exams and clocks) are group K's. B1-7, B2-7 and B3-4 are right as they are: leave them, and
keep their checks passing.
