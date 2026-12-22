# Group K repair (what the independent tester found): notes

Worktree /home/user/epu-iK, branch imp-K, started from 7dfc49f. Backup push: origin HEAD:refs/heads/epua-wip/imp2.
Scratch: /tmp/claude-0/s/063964463969/scratchpad/improve-K/repair (t/: copies of the tester's scripts, with `app`
linked to my build epua-app/dist-k; logs/: outputs).

## How I run things
- Build: cd /home/user/epu-iK/epua-app && EPUA_OUT=dist-k EPUA_DOCS= node build.mjs
- A finding's script: cd repair/t && node f3-pause-sheet-exit-drops-the-part.js   (exit 1 = the fault is there)
- Part K alone: cd /home/user/epu-iK/epua-app && ONLY=K PORT=8953 FLOWS_NOWAIT=1 node ../check/flows-test.js dist-k
  (STEPS=K5 runs the steps whose names begin so)
- Another agent (group N's repair) runs its own browser suites on this machine: one suite of mine at a time.

## State
- 7 Dec 04:30 UTC: started. No earlier run of this repair (no repair/ folder). Reading done: README, BRIEF-core,
  WORKLIST, builder's and tester's notes, LevelExam, gn-app.js (checked, replay), the engine's save, part K.
- 7 Dec ~05:10: all four findings reproduced on my build (dist-k 1f4f9d6aca, the tester's own copy): f3, f1, f4, f2
  each exit 1 for the reason given (logs/before-*.txt); the w1 probe exits 0 on the build, as the tester said.
  Nothing edited yet at this point; HEAD 7dfc49f.

## Decisions
- F3: keep the part on the pause sheet's exit (the sheet's own sentence promises the part goes on from where it was;
  closing the app keeps it too). New handler for that link: saveDraft, then leave as «later» does. The quit sheet's
  «Salir» keeps dropping (it says so). Tell the lead: this reverses the worklist's parenthetical; how to switch back.
- F1: a new checked key `p4In` in the sitting (EXAM_FIELDS), set at «Entregar» of the message; part 4 opens at the
  rating whenever it is set.
- F4: in replay() (the shell): a sitting that is behind never replaces the same sitting that is further (same
  `started`, fewer parts in `done`), nor an exam passed; same rule for a run (same ids, smaller i).
- F2: C.studied does not count a sitting that is partial with nothing in `done` and no `prev`.
- W1: a return in K1 and K3 with page.clock.runFor while hidden; prove on a copy with the hold at visibilitychange
  taken out.

## Log
- F3 DONE (commit b12cbfe, pushed to epua-wip/imp2: accepted). Board: the pause sheet's link calls `pausedOut`
  (saveDraft, then leaves as «later» does); `toTab` (the quit sheet's «Salir») still drops. Checks: K2 «the two
  orders…» (last two checks), K2 «the listening part» (an answer marked, left by the pause sheet), new step
  «K5 «Salir del examen» on the pause sheet keeps the part» (part 4 and part 1). Seen failing on 1f4f9d6aca
  (logs/f3-checks-before.txt: 7 failed), passing on the repaired build (logs/f3-checks-after.txt: 22 ok); the
  tester's f3 script exits 0 (logs/after-f3.txt). Lint, smoke, deep-holes 436. README, BOARDS, flows header updated.
- F1 DONE (commit after b12cbfe, pushed: accepted). Board: `p4In` in BASE/restore/handInWriting/savePartial (written
  only while P4 is not in `done`)/dropDraft (false)/finishWriting; startPart('P4') goes to the rating when it is set.
  Shell: EXAM_FIELDS.p4In. Check: in step «K5 part 4 with a message, the page dropped» (hand in, reload before any
  rating: rating page, no box, no clock, the message shown; the sitting says p4In; after the part's hand-in the mark
  is gone; a mark that is not `true` is left out). Seen failing before (logs/f1-checks-before.txt), passing after
  (logs/f1-checks-after.txt); tester's f1 exits 0 (logs/after-f1.txt). NOT changed, to tell the lead: the quit
  sheet's «Salir» during the rating still gives the whole part up, message included (its sentence says so; the
  published build does the same; the worklist says the quit sheet and its sentences must not change).
- F4 DONE (commit after 92ba6a8). Shell (gn-app.js, replay): `examAhead(theirs, mine, old)` and `runAhead(...)`:
  what the other tab saved meanwhile stays when it is further on (more parts in `done`, or the same and `p4In`; a
  finished result, but not the one this tab's sitting began from, its `prev`; an exam passed; a sitting out of its
  days never beside one that is not); a run of the same questions that reached a later question stays, also when
  this tab takes its own run away. Checks in part K: «K5 what one tab hands in stays when another tab is put aside»
  (part 1; the message of part 4; the exam passed), «K5 a tab that is behind: a second attempt given up, and a sitting
  out of its days» (three cases), «K6 two tabs with the same test» (suspicions 1 and 2 confirmed there: i 5 → 2 and
  5 → 1 on the build before). Before: logs/f4-checks-before.txt (8 failed), f4-runs-before-guard.txt,
  f4-prev-before.txt (the result put back stayed in the way of the part handed in: my own first rule was too wide).
  After: logs/f4-checks-final.txt (29 ok). Each rule proved on a broken copy (repair/broken, made by mkbroken.py
  from dist-k 39c15a1d30): noahead fails 8 checks of the two K5 steps, noover the out-of-days check, noprev the
  second-attempt check, norunahead the three checks of the K6 step (logs/broken-*.txt). Tester's f4 exits 0
  (logs/after-f4.txt).
  To tell the lead: with equal standing the last save wins (a part handed in in both tabs: the later hand-in);
  a new attempt begun from a stale briefing after the other tab finished the exam is not in the save until it is
  finished (a sitting has no name of its own: on the same day it cannot be told from the sitting the result came
  from); a run thrown away in one tab can come back from a stale tab's runner; the test's first page of a stale tab
  still says «Empezar la prueba» (nothing is lost now: the run that is further stays).
- F2 DONE. Engine: C.studied counts an `exams` entry unless it is partial with nothing in `done` and no `prev`.
  Check: step «K5 a part kept with nothing handed in is no study» (a learner with no day: part 1 left under way,
  page dropped, opened again: not marked, no days line; part 1 handed in: «1 día con estudio.» and no «desde el»;
  and a save with no days whose exam holds a part handed in, a finished result, or a second attempt with `prev` is
  still marked). Before: logs/f2-checks-before.txt (2 failed: seenLate true, «desde el 7 de diciembre»); after:
  logs/f2-checks-after.txt (4 ok). Tester's f2 exits 0 (logs/after-f2.txt). BRIEF-core and README say it.
- SUSPICION 3 CONFIRMED AND FIXED (same commit). Engine save: the parts «it had» are counted only for the same
  sitting (`started` equal, or missing on either side). Check: step «K5 the first part of an exam begun again is a
  day with study» (expired sitting with two parts; begun again; part 1 handed in with nothing marked: today is in
  `seen`). Before: logs/s3-check-before.txt (seen unchanged); after: logs/s3-check-after.txt.
  Lint ok, smoke ok, deep-holes 436.
- W1 DONE (weak clock checks). Part K: K1 (week test, mini exam, a day's step) and K3 (reading) have one more
  return each with the page hidden while its timers run (hide, page.clock.runFor, show); K2 too (each timed part
  behind its pause sheet, and with the answer sheet open). Proof: broken/nohold (Exam's hold at visibilitychange and
  Reading's `hidden` test taken out of screens-more.js, the late-tick guards left): the old K1/K3 checks all pass
  on it (22 ok) and the new ones fail (logs/broken-nohold.txt: 7 problems, «Se acabó el tiempo», stopwatch 6 → 307);
  broken/nohold-exam (LevelExam's holdPart at visibilitychange out): the new K2 checks fail
  (logs/broken-nohold-exam.txt), and so does the old «event before the late tick» one. On the real build:
  logs/w1-checks-after.txt (29 ok), logs/w1-k2-after.txt (39 ok).
- Junk mark check proved: broken/nomark (EXAM_FIELDS.p4In out) fails «a sitting whose mark is not `true`…»
  (logs/broken-nomark.txt).
- W4 DONE (platform test's `inside` switch). Found: a running part of the level exam has no heading on purpose
  (gn-app.js focusAfter: the shell gives the focus to a page's <h1> after a tap; «a question page of an exam has
  none: there every tap would say the same thing again»), and the platform test reported the same two kinds of
  state as WARN before group K (land/suites/platform.log: «LevelExam | no heading [LevelExam → Empezar la parte 1]»,
  «LevelExam | its first heading is an h2 [ExamTab walk …]»). So the WARN is the rule's own class for such states,
  not a failure hidden. What can still be wrong there is now an error: seeState, for `inside` states, fails on a
  page heading that is not an <h1> first and on a sheet that is up without a heading of its own (HEADS_APART).
  Proof: broken/nohead (the pause sheet's <h2> made a <div>; the line «Seguís con el tiempo…» made an <h3>):
  ONLY=screens CRAWL=0 WALK=0 gives 2 FAILs, one per state (logs/broken-nohead-platform.txt).
  Also new in flows K2: the pause sheet's heading takes the focus, the paper behind is inert, «Seguir» gives the
  focus back (to the top of the screen when a writing box had it: the shell never focuses a text box by itself).
  Fails on broken/nohead (logs/broken-nohead-flows.txt); passes on the build (logs/w4-focus-after.txt, 28 ok).
- F3, ONE MORE CASE (found reading my own handler again): a second attempt («Otra vez») whose part holds nothing yet,
  and a pause that came with the late tick alone (a frozen page: nothing of the sitting saved before): `pausedOut`
  kept the part and then, in the same tap, took the mark `again` off the last result, which put that result back
  over the sitting just saved. Now `saveDraft` says whether it kept the part, and the mark is taken off only when
  nothing was kept (a practice attempt). Check: third case of step «K5 «Salir del examen» on the pause sheet keeps
  the part». Before: logs/f3b-before.txt (fails: partial false); after: logs/f3b-after.txt (36 ok). Lint, smoke,
  deep-holes 436. Tester's f1-f4 exit 0 on build 315ecc536e; w1 probe 0 on the build, 1 on broken/nohold.
- SUSPICIONS, the rest: 4 (placement: a play cut by hiding is never counted, however often) is what the worklist
  decided («Only that case»); a learner can hear a clip again by hiding the page each time, with no stake but their
  own placement. 5 (Main's callout while a run is kept) is as the worklist allows: the callout leads to the test's
  first page, which says «Seguir con la prueba» and the line. 6 (C.runOk rebuilds a run from its own table): true,
  and on purpose (README: every value checked); it means this build strips a key a later build adds to a run. 7
  (part 4's message saved at blur, hidden and hand-in, not while typing): as the worklist says; what is typed since
  the box last lost the focus is lost only if the page dies while it is in front. 8 (the published build beside
  this one: «0 de 5 partes entregadas.» for a sitting with nothing handed in, and its «Salir» leaves that sitting):
  reads well, harmless, and the published build cannot be changed.

## The four suites on the last build (dist-k 315ecc536e, built from HEAD 9ab74c9; nothing under project/,
## epua-app/src or content/ is newer than the build)
- flows, whole: 987 checks passed, 0 failed, FLOWS TEST PASS, exit 0, in 43 min 16 s on a quiet machine
  (logs/final-flows.txt). The usage notes said «about 34 minutes» and «K about seven»: to be measured and corrected.
- platform: started 7 Dec 07:15 UTC (logs/final-platform.txt).
