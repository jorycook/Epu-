# The lead's rulings for the repair (read before anything else)

Where a ruling here and a finding's «must become true» differ, the ruling counts. Where you find a ruling
cannot be built as written, build the nearest thing that keeps its purpose and say so in your report.

## A. The saved progress across builds (findings SV-1 to SV-5)

What the testers showed, taken together: every published build (8a9117c, 872e705, the docs/ of f9d98cc and any
build published since without this repair) loses something when it writes after a newer build did: the notebook
entries and test results of sessions its course lacks, the steps of a day it does not know, the chips it writes
where the newer build no longer reads. None of those builds can be changed any more. All of them keep off a save
whose form number `v` is higher than theirs (probe-v2-old.js, and by reading: start(), the save path's
`there !== lastSaved` branch, the storage event), and refuse a progress code whose v is not 1 (readCode).
Carrying things through older copies (extras, doneMore) has now leaked four times. So:

A1. The save's form number goes to 2 in this repair. The new build reads a v 1 save and a v 1 code whole, as
    today, and writes v 2. From then on no published older build writes over that learner's save. This closes
    SV-2's reachable half, SV-3, SV-4 and the «other way round» of SV-1 for everything saved from now on. Prove
    it with the real older builds (see C), not with a save edited by hand: an older build opened on a save the
    new build wrote shows the notice and writes nothing, also in a tab that was already open when the new build
    saved; a code copied from the new build is refused by an older build.

A2. A copy of the app whose course is smaller never writes over a save made with a larger course. The save
    carries, beside v, how much course the build that wrote it had: per level, the number of written sessions
    (and the ready mini exams, if a mini exam can be published without a session; it must grow when a unit or
    a mini exam is published and at no other time). Per level, because the build that publishes the next unit
    will use it to see that the course grew under a learner's plan. A save of the same form whose measure is
    larger than this copy's at any level is «from a later build» exactly as a higher v is: read what this copy
    understands, write nothing, the same notice.
    The measure counts only between saves of the same form number, so that content withdrawn one day (the form
    number is then raised) cannot lock a learner out. This closes the other half of SV-2 and SV-5 for the
    builds from this one on, without carrying entries this copy does not know. Prove it by doctoring the
    course in the test (a build with one unit more, a build with one unit fewer), not by quoting ids.
    README's rule, to write there in plain words: a build that starts to save something an older build of the
    same form would lose or misread raises the form number; a larger course fences itself.

A3. A code from a later build (higher v, or the same v and a larger course) is refused, and the screen says
    why, in the voice of the other notices, for instance «Ese código es de una versión más nueva de la app.
    Cerrá la app, abrila de nuevo y pegalo otra vez.» (shorten it if the place needs it). Any other code that
    cannot be read keeps today's words.

A4. SV-1, «N escritas». A sealed day never says fewer written words than its lesson wrote, and never more.
    Where the save can prove the number, say it; where it cannot, leave the written words out, as a day from
    before the count already does. The two states the testers made must both come out right: a lesson whose
    writing an older build began (typed words, no kn) and the new build finished; a lesson the new build began
    (kn 2) and an older build finished and sealed. Mind the trap: a word of this lesson's list that was typed
    on ANOTHER day is rightly not asked again and is not a word this lesson wrote. The review day has the same
    hole (a suspicion of the tester): look, and treat it the same way.

A5. SV-4. When a v 1 save comes home in which an older copy marked chips in `exposure` after the log existed,
    each place of that week the log does not hold for that week is counted once. After that the log alone
    counts. A chip un-marked in the older copy cannot be known: leave it.

A6. doneMore. Keep reading it from v 1 saves for good (a learner may update months from now). Whether a v 2
    save still writes it is yours to decide by the smaller, safer change; either way README says what is read
    from v 1 saves and why, and no sentence there promises a carrying that no longer happens.

A7. Do not build carrying of unknown notebook entries, test results or steps through older copies: A1 and A2
    replace it. Top-level fields this build does not know are still carried as today (extras).

A8. (Added 7 Dec, from group N's repair.) The saved page of a rule, `tp`, is read as 0 from every save of
    form 1. Since group N the page saved belongs to the session picked (`cur`) and the day's button «Seguir con
    la regla» goes by it; the builds before N saved a page with no owner (a sealed day's rule read again while
    another day was picked left its page under that day), and nothing in a form-1 save says which kind it is.
    The price is one rule opening at its first form once, at the update. Check it with a save a real older
    build wrote in that state (N's tester has the taps: /tmp/claude-0/s/063964463969/scratchpad/improve-N/test/f-tp-stale.js).

## B. The seams (the second tester's findings)

B1. two-tabs-removed-comes-back. Two rules, and the smallest change that makes the three scripts pass
    (erase-tab-taps.js, takeback-tab.js, erase-tab2.js); replay() is not to be redesigned.
    (a) What a tab adds to another tab's save is what the learner did in that tab since it last read or wrote:
        for the «lo usé» log that is the entries this tab added since then (and the ones it took back are
        taken out), never the entries it merely still held. The count a screen then says («esta semana N, en
        total N») is reckoned from what was saved, not from the tab's older state.
    (b) A progress replaced whole by another tab (erased with «Sí, borrar todo», started again after that, or
        replaced by a pasted code) ends this tab's own progress at once, on any screen, also in a lesson: the
        tab saves nothing it held from before and opens the app again on what is stored. It does not wait for
        a quiet screen: everything it shows is of a progress that is gone. If you need a mark in the save to
        tell «replaced whole» from «another tab saved a bit more», add one (this repair raises the form
        number anyway): say it in README. The tester's notes on what follows from this go with it: the first
        screen after such an erase is the first question, not step 3; «Deshacer» in the tab that erased is
        withdrawn once another tab has studied on the fresh start (look; repair if it is small, else report).
    (c) (Added 7 Dec, from group N's repair.) `cur` and `tp` travel together: when this tab changed either
        of them since it last read or wrote, replay() writes both from this tab. Today a tab that only turned
        a page of day X adds its `tp` to a save in which the other tab has picked day Y, and Y's button then
        offers «Seguir con la regla» for a rule nobody opened (reasoned from the code by N's repairer, not run:
        make the two-tab script first and see it fail).
B2. u5d4-one-phrase-to-say. Content, and no Guarani is written that the day does not already hold. The day is
    «Preguntar dónde está y cuándo»: its round must make the learner ASK. Wanted: three phrases, a question of
    each form among them, by trimming two examples to their question where the answer's words stand elsewhere
    in the day: a1u05d4.p1 example 3 becomes the question alone («{Moõpa oĩ} che aranduka?» / «¿Dónde está mi
    libro?»: «Upépe» stays in example 0), and a1u05d4.p2 example 0 becomes the question alone («{Araka'épa}
    reho mbo'ehaópe?» / «¿Cuándo vas a la escuela?»: the whole exchange stays in the day's listening). Check
    that nothing else points at the trimmed words (a question's `why`, a `point`, the unit's test), that the
    teach page still reads well, and that the mission the rule then picks is one a learner can send as their
    own (else name one with `mission`). Two spoken texts change, so «node tools/sound-list.mjs A1» will say
    two rows changed: that is expected here; do NOT run the voice, list the changed keys in your report (the
    lead records them). If you find a better trim that keeps to «no new Guarani», take it and say why.
    tools/build-course.mjs then reports a written study day whose round has fewer than three phrases as an
    error, and lists (as a warning, or an error if no written day fails it) a form with no phrase to say.
B3. mission-row-other-week. The row's visible words name the week when the week on show is not the sealed
    day's («Una frase del día 6 de la semana 1»), as its accessible name does; it must fit at 375 px.
B4. older-build-word-not-counted: the same matter as SV-1; ruling A4.
B5. names-check-without-mission-row. Repair the layout, not only the check: with the mission's row every day
    of the week on show keeps its name in every state a learner can reach, at every level; then
    tools/smoke-boards.mjs reckons the row, and the browser checks of the names have states with it.
B6. check-mission-row-later-day, and every other check the two testers call weak: ruling C3.
B7. Small things the testers suspect, each to look at and to repair only if the repair is small and certain,
    else to report: holdsSomething() not counting `used`; a «Lo usé» tapped by mistake when the mission's
    place is 'otro' cannot be taken back anywhere (a way to take it back on the day's page, that day, would
    do); the two `point` fields of unit 5 the tester calls arguable (a1u05d1.c1, a1u05d5.d4: correct them if
    the page named does not answer the question; no spoken text changes).
    tools/build-course.mjs cannot know whether a `point` names the right page: do not pretend it does; add
    unit 5 questions to flows-test W's PAGES list and say in README that the points were read, not proven.
    (Added 7 Dec, found in passing by group N's repairer; both were so on f9d98cc.) Progreso's «Practicar»
    for an area under the line opens the practice of the session in use; when that session is the week test
    the learner lands on «En preparación · La práctica de este día todavía no está escrita»
    (/tmp/claude-0/s/063964463969/scratchpad/improve-N/repair/probe-practicar.js). Ruling: with the week test as the session in use, the step's
    button leads to the week test's own page and says so (the step's line already says that the next week test
    measures the area again), the words fit, and a check walks it. And `plan.from` larger than the sessions
    done (the app writes no such save) gives «46 días atrás» for a plan begun today: bound it where a save is
    read, if that is small and certain.

## C. The checks

C1. Checks about older builds run the real older builds: the built sites are in the repository's history
    («git archive <commit> docs»: 8a9117c, 872e705, f9d98cc, and the three published since the testers ran:
    bbaeee0, bd85b6d and 17cee10, the newest build of form 1). If a part of check/flows-test.js already serves
    older builds that way when you start (look for it), use its helper instead of writing a second one. Where
    the history is not there (a shallow clone), the checks say loudly that they were skipped; they never pass
    silently.
C2. R9's hand-edited «older build» goes, or stays only beside a check that runs a real one.
C3. Every weak check the testers name is made to fail when what it names is broken (prove each on a broken
    copy), or is renamed to what it does prove.

## D. What moved since the testers ran

The testers ran on f9d98cc. Since then these groups were merged into epua-design (read «git log f9d98cc..HEAD»
and the README before you trust a line number of a finding; find the code by its words):

GROUP N, «numbers that are true, and places that are kept» (squash 44eb1e4; flows part N).
- The plan is laid over the WRITTEN sessions (gnCourse.written, laid(); Goal, Progress, Main). B5's reckoning of
  the week path's callout (the mission row's 54 px) must be made on this tree.
- Words.dc.html: beside `knBase` there is now `wBefore`, the counter's «words written before this visit». A4
  (SV-1, «N escritas») touches the same lines: keep the counter's checks (N9) passing.
- The page of a rule: `tp` belongs to the session picked (`cur`); handlers.save keeps it so, `ptp` is the host's
  page of a look (never saved), Main, Progress and Review send no `tp` with a pick. Rulings A8 and B1(c) follow
  from this.
- gnCourse.daySeconds / dayMinutes / levelMinutes (the minutes a day says). Nothing saved.

GROUP K, «exams and the clock» (flows part K).
- ONE NEW SAVED FIELD, `runs` (a week test or mini exam left under way, by the test's id), and one new key of a
  level exam's sitting, `p4In`; a sitting with nothing handed in is now a saved state (a draft). gnCourse.runOk
  (table RUN) reads every run back; checked() calls it. All of this is form 1 today and must be in form 2 from
  its first build: a v 1 save's `runs`, drafts and `p4In` are read whole.
- replay() has grown: a branch for `runs` (a run this tab changed replaces that run only; `runAhead`), a guard
  for `exams` (`examAhead`: what the other tab saved further on stays; a sitting this tab gave up goes).
  B1 is about the same function: do not undo these, and say in your report how B1(a) and B1(b) sit beside them
  (a progress replaced whole, B1(b), must also end a tab that is inside a test or a part of the level exam: its
  run or draft is of the progress that is gone, and it must not be written back).
- gnCourse.studied() no longer counts a sitting with nothing handed in; holdsSomething() (B7) should be read
  with that in mind (a draft or a run IS something a learner would lose by an erase: decide and say).
- Part K proves «the two builds published before carry `runs` whole, and a run left stale that way is dropped»
  by serving the real older builds (helper `published(commit)`, check/out/published/<commit>/docs: this is the
  helper C1 means). Once the form number is 2 those builds keep off the save, so THESE CHECKS MUST BE REWRITTEN:
  an older build opened on a v 2 save with a run shows the notice and writes nothing; a v 1 save with a run,
  written by the newest form-1 build, is read whole by the new build. The newest form-1 build is the one in
  docs/ of the commit your worktree starts from: add it to the older builds the checks run (C1).
- The clock of the runner and of the level exam's parts waits while the page is hidden (hold/release); the
  seams tester's suspicion «Deshacer after another tab wrote» and its two-tab scripts were written before this:
  run them again on this tree before you repair.

What K's repairer left for this repair to know (two tabs, all by its own account, none run as a failing script):
with equal standing the last save wins (a part handed in in both tabs: the later hand-in); a new attempt begun
from a stale briefing after the other tab finished the exam is not in the save until it is finished; a run
thrown away in one tab can come back from a stale tab's runner; a stale tab's first page of a test still says
«Empezar la prueba» (nothing is lost: the run that is further on stays).

GROUP L, «the week tests' Escucha questions are heard» (squash 9ff45c7; then the clips and their notes, 16a0d90,
5f8ef66 and 6307622; the site, 17cee10; flows part L, steps L0 to L17).
- NO new top-level field, and the form number is still 1. Three things are new INSIDE what was already saved. All
  three must be in form 2 from its first build and be read whole from a v 1 save:
  `runs[<test id>].p` (the plays of each question, 0 to gnCourse.RUN_PLAYS), `runs[<test id>].r` (a mark for each
  question: '', 'none', 'failed', 'off' or 'read') and `tests[<id>].areas.<area>.read` (how many of the area's
  heard questions were read). The engine's run table (RUN and runOk, project/gn-course.js) and testOk
  (epua-app/src/gn-app.js) check them; a run without `p` and `r` reads as no plays and no marks, with one rule: a heard question that is answered or behind, with no play
  and no mark, reads as 'read'.
- What the published builds do with them today: bd85b6d writes a run back without `p` and `r` (answers and place
  kept), f9d98cc leaves the run untouched, and both drop `read` from a result they save. Part L proves that with
  the real builds (steps L9 and L12, helper `published(commit)`; L8 and L11 read a run and a result back). Once the form number is 2 those builds
  keep off the save, so THESE CHECKS MUST BE REWRITTEN as K's are (above): an older build on a v 2 save shows the
  notice and writes nothing; a v 1 save with a run that has `p` and `r` and a result that has `read`, written by
  the newest form-1 build, is read whole by the new build. The newest form-1 build is L's: docs/ of the commit
  your worktree starts from.
- replay() was not touched by L. Two tabs on one test: each counts its own plays, and the last writer's count is
  kept (left so on purpose: do not tie the tabs' plays together). B1(b) must also end a tab that is on a
  question that is heard: its plays and marks are of the progress that is gone.
- The runner's clock has a second reason to wait: while the clip of the question on screen is on its way, also
  under the leave sheet (which then says «El reloj espera mientras se carga el audio.»). And the engine asks once
  more for a sound file that failed, from the next screen whose controls ask about it (C.soundState,
  C.needSoundFile).
- Every heard question has its clip now, and unit 5's test has one line written another way for the voice
  (a1u05t.18, «Che rajy, mba'éichapa reiko?»). Ruling B2 (the two examples of a1u05d4 trimmed to their question)
  is still to do, and still without running the voice: the list will say that two rows changed, and those two only.

THE NUMBERS OF TODAY, where your instructions or a finding give others: check/flows-test.js whole has 1251 checks and takes about 54 minutes
(part K, the exams, about 17 minutes of it; part L about 5); check/platform-test.js takes about 16 minutes (347 states);
tools/deep-holes.mjs counts 426 unresolved holes. In STEPS a number is a step's whole number (STEPS=K1 runs K1
alone, STEPS=L every step of part L).
