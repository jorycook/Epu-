# Group K (exams and the clock): progress notes

Worktree /home/user/epu-iK, branch imp-K, started from f9d98cc (epua-design). Backup push target: origin epua-wip/imp2.

## State (update as I go)

- 6 Dec 22:35 UTC: run started. The worktree existed at f9d98cc with nothing committed and no PROGRESS.md: starting from item 1.
- Item 1 committed as 6efbccd and pushed to origin epua-wip/imp2 (accepted). Part K at that commit: 25 passed, 0 failed.
  Platform test (ONLY=screens) passed with the two new Exam states.
- Item 2 committed as 936534a and pushed (accepted). Part K: 63 passed. Platform screens: PASS (6 warnings; the pause
  sheet's state is labelled as reached inside a screen, so its h2 is a warning as in the lead's full run).
- Item 3 committed as 5d04e2c and pushed (accepted). The K3 checks failed on the build without it (the stopwatch
  counted the 5 minutes; the cut play was counted) and pass with it; whole part K: 73 passed, 0 failed. Board tools:
  lint ok, smoke all boards ran, 436 holes. The placement walk goes to the first listening question whose clip is in
  and at least 2.5 s long (today the second question, pl.5); the first one (pl.3) has no clip.
- Part K's steps can be run alone: ONLY=K STEPS=K3 (a filter in part K's step helper).
- Item 4 committed as e4ceda6 and pushed (accepted). K4: 9 of its 15 checks failed on the build without it, all pass
  with it; whole part K: 87 passed, 0 failed; platform screens PASS (6 warnings) with the new state «ExamTab (what each
  part takes, the exam's audio in)». Board tools: lint ok, smoke ran, 436 holes. The commit was made from the index
  (item 5's code was already in the worktree's files): an export of the index builds the same files as the tested
  dist-k but for the build's date.
- Item 5 under way (7 Dec 00:40): code in the worktree (LevelExam, ExamTab, the engine's drop rule, replay() tweak);
  K5 checks, K2 checks to adapt, platform state, documents still to do.

## How I run things

- Build: cd /home/user/epu-iK/epua-app && EPUA_OUT=dist-k EPUA_DOCS= node build.mjs
- Part K alone: cd /home/user/epu-iK/epua-app && ONLY=K PORT=8953 FLOWS_NOWAIT=1 node ../check/flows-test.js dist-k
- Platform, screens only: ONLY=screens CRAWL=0 WALK=0 PORT=8955 PLATFORM_OUT=…/improve-K/platform node ../check/platform-test.js dist-k
- Boards: node tools/lint-board.mjs project/*.dc.html ; node tools/smoke-boards.mjs ;
  node tools/deep-holes.mjs /tmp/claude-0/s/063964463969/scratchpad/improve-K/holes.json (436 today)
- A look at a state: node work/shoot.js <dist> 8954 work/steps-N.js (screenshots in work/shots; playwright is at
  /opt/node-tools/node_modules/playwright)
- The published builds are extracted in work/pub-f9d98cc/docs and work/pub-872e705/docs (git archive <commit> docs).
- Another agent runs its own flows test (dist-n) on this machine: only one browser suite of MINE at a time.
- A foreground sleep is blocked: wait for background-task notifications.

## Items

1. B2-1 Exam.dc.html clock waits while aside — DONE, committed 6efbccd
2. B2-2 LevelExam timed parts wait behind the pause sheet — DONE, committed 936534a
3. B2-5 Reading stopwatch, B2-6 Placement play cut by hidden page — DONE, committed 5d04e2c
4. B1-3 + exam tab half of B1-6: the level exam's minutes — DONE, committed e4ceda6
5. B2-4 LevelExam keeps the part under way (draft) — IN PROGRESS
6. B2-3 `runs`: a week test / mini exam under way survives a reload — TODO (design below)

## Decisions and why

- Exam runner (item 1): the hold has reasons (hold(why)/release(why); today only 'aside') because a later group will
  hold the clock while a listening question plays. The sentence «El reloj esperó mientras no estabas.» shows in the
  note's place from the return until the next «Siguiente» (or the run's end), in a permanent role="status" element
  stacked in the same grid cell as the note; the note keeps its room (visibility: hidden) so nothing moves. It is
  also said after a late tick (> 3 s), which covers a page frozen with no visibility event and the phone's clock
  put forward.
- Level exam (item 2): the pause sheet of a part on its own clock stands on an opaque ink ground (#1B2440), so «the
  sheet covers the questions» is true and a pause gives no reading time; the listening part with audio keeps its
  translucent ground. When a sheet that asks is up (the reading's answer sheet, the hand-in sheet, the quit sheet)
  the clock waits silently while the page is hidden and goes on at the return with no pause sheet over it; a late
  tick there gives the gap back. So «El reloj sigue mientras decidís.» stays true at the screen.
- Main's callout for the test day already leads to WeekTest, so item 6 probably needs no change in Main.

## Designs for what is left

- Item 3 Placement: play() keeps `this.cut` for a play with sound; the board's visibilitychange listener calls it when
  the page is hidden (gn-sound.js has already stopped the clip then). The play ends uncounted unless the clip was in
  its last 250 ms. The silent stand-in is left alone. Checks (one question): cut by hiding → still «Podés escucharlo
  dos veces.»; heard out → «una vez más»; cut again → unchanged; stopped another way (gnSound.stop()) → counted.
- Item 4: one engine function C.examTimes(lv, alone) in gn-course.js (limits with the A1 fallback, the listening
  part's state and time, the oral part's time, the sum rounded up to 5) and C.EXAM_PACE (read 5000, breath 400,
  answer 6000, answerMore 8000) which LevelExam's phasesOf/partMs read too. With the real clips the listening part is
  54.5 s = 1 minute («cerca de 1 min», not the worklist's «unos 2 min»: say so in the report); sum 52 → «hasta 55 min»;
  sound file refused: 71 → «hasta 75 min». While the clips are 'coming': the row says «cargando el audio…» and no sum
  is given. Tab sentence: «Lo ideal: después de la unidad 8.» + «Hoy hay 5 escritas.» while the last unit is not
  written (written as Progreso counts it: every session of the unit ready).
- Item 5 (as built): the draft lives in exams[lv] (partial) with the existing fields; saveDraft() = savePartial with
  used.Pn = limit − seconds left for a part on its own clock (the audio-paced listening part keeps its picks only: it
  is heard again). Saved on each pick (parts 1, 2, 3), when the writing box loses the focus, when the page is hidden,
  and when the message is handed in. The engine's save: { exam: { level, drop: true } } gives up a sitting with
  nothing handed in (the last finished result it carried in `prev` goes back, else the sitting is deleted); a draft
  save or a drop is not «a part handed in», so it does not make today a day with study (the rule stays: a part handed
  in). replay(): a sitting this tab gave up goes from the merged save too, unless a part was handed in elsewhere.
  «Salir» with parts handed in saves the sitting without the answers/picks/text/take/ratings/used of the part under
  way. Resume: clock = limit − used.Pn (never under 1 s), the line «Seguís con el tiempo que te quedaba.» in a
  permanent role="status" strip under the band until the learner moves on inside the part. Part 4 opened again after
  its message was handed in opens the box with the text and the time that was left (no saved field says it was handed
  in: a doubt for the lead); when its time had run out the rating opens directly. Tab at 0: «Todavía no entregaste
  ninguna parte.» with «Seguir con la parte 1». An older build shows such a sitting as «0 de 5 partes entregadas» and
  opens part 1 with the picks and a full clock.
- Item 6: `runs` through C.fresh/C.view, an engine save rule (set or remove one run; removal in the save that writes
  `result`), FIELDS.push('runs'), checked() per run, replay() branch (replace changed runs, remove runs this tab
  removed), the flows test's FIELDS; older builds served from work/pub-* (the test extracts them with git archive) to
  prove the field is carried.

## Item 5 (B2-4) DONE: commit e24fa24, pushed to epua-wip/imp2 (accepted, exit 0)
- K5 on the build without it: 7 passed, 14 failed (work/flowsK-5-before.log); with it 24 of 24 (work/flowsK-5-after.log).
- Whole part K on dist-k 444cf37ca3: 110 passed, 0 failed (work/flowsK-5-whole.log). Platform screens: PASS, 6 warnings
  (work/platform-5.log); the warning «states reached inside a screen do not start on an <h1>» now lists two states of
  LevelExam (the pause sheet's h2, and the part opened again: a running part has no heading at all, as before).
  Parts A, D, G: 154 passed, 0 failed (work/flowsADG-5.log). Lint ok, smoke ok, 436 holes.
- To tell the lead: the engine's drop rule ({ exam: { level, drop: true } }), a part kept under way is not a day with
  study, replay() takes a dropped sitting away, part 4's message after a reload opens the box again (no saved field
  says it was handed in), the published builds are read with git archive into check/out/published.

## Item 6 (B2-3) DONE: commit 7dfc49f, pushed to epua-wip/imp2 (accepted, exit 0)
Design as built:
- Engine (gn-course.js, after the mini exams): C.TEST_SECONDS, C.askable (the runner's `usable`, moved), C.asked(id),
  C.runOk(run, id, tests) with the table RUN (one check per key: ids, a, i, left, at), the save rule ({ run } keeps,
  { run: { id, drop } } gives up, a result takes its run away), C.view gives `runs` read back through runOk.
- Shell (gn-app.js): FIELDS.push('runs'), checked() one line, replay() branch (changed runs replace their own entry,
  runs this tab took away are taken away), the test hook's `runs`.
- Boards: Exam.dc.html (runId, opening, begun, keep at «Siguiente» and when hidden, drop at «Salir sin guardar» and at
  the cross with nothing answered, the band's «Seguís donde estabas.»), WeekTest.dc.html (the intro's line and
  «Eku'ejey · Seguir con la prueba»), ExamTab.dc.html (the mini card's line and «Seguir»). Main untouched.
- K6 on the build without item 6: 7 passed, 14 failed (work/flowsK-6-before.log). On the item 6 build: 36 passed, 2
  failed, both in the checks (a page that is unloaded is told it is hidden, so the runner keeps the run once more: the
  checks now read the run again after the reload); then 38 of 38 (work/flowsK-6-after.log).
- Added after that: a K6 step for a day's three questions (never kept), three platform states (the week test's first
  page with a run, the Examen tab's card with a run, the runner opened again), the K1 wordings («nothing of it was
  handed in»), the documents (README, BOARDS, BRIEF-core) and the flows test's header.
- Decisions: the checks of a run live in the engine (C.runOk, table RUN) because C.view, the engine's save and the
  shell's checked() must read a run the same way; a key the table does not know is not kept (group L adds its key
  there); answers left behind must be whole, the ones after the question reached empty; a run kept is not a day with
  study; `runs` is not in C.fresh(); a `runs` change withdraws «Deshacer» after a paste (it is not a place).
- Checked before the commit on dist-k 1f4f9d6aca: whole part K 149 passed, 0 failed (work/flowsK-6-whole.log, 7 min 40 s
  on the shared machine); platform screens PASS, 6 warnings, 98 states (work/platform-6.log); parts A, D, G, S 239
  passed, 0 failed (work/flowsADGS-6.log); lint ok, smoke ran, 436 holes.
- The builder's check (epua-app/check/app-check.js) pins the save's fields: `runs` added to its list, in place.
- The platform's two new measures first failed because a hole is drawn in a <span class="sc-interp"> (the line's div
  has a child): they look for the leaf now. The tab's line at its longest («Vas por la pregunta 20 de 20 y te quedan
  19:59.») is 240.6 px in a box of 240.9 px on the 390-px phone: the measure lets it take two lines, as the card's
  «Último resultado…» line does. Tell the lead.
- The flows test's header says the whole takes about 34 minutes and part K about seven.

## Final suites (on the last build, after 7dfc49f)
- flows whole on dist-k 1f4f9d6aca: 943 checks passed, 0 failed, FLOWS TEST PASS, 33 min 57 s (work/final-flows.log)
- platform whole on dist-k: PLATFORM TEST PASS, 13 warnings, 324 states of 21 screens inspected, 14 min 11 s
  (work/final-platform.log). The warning about headings lists 4 states: 2 of LevelExam (mine: the pause sheet's h2, the
  part opened again) beside Placement's and Hablar's, which were there before.
- app-check (EPUA_TESTDIR=dist-test-k PORT=8951): APP CHECK PASS, its six sections checked (work/final-appcheck.log)
- sound-test (PORT=8952, from the worktree root): «sound path: all checks passed», 100 checks (work/final-sound.log)
- All four on the build of 7dfc49f (dist-k 1f4f9d6aca). Nothing of mine left running. NEXT: the StructuredOutput call.
