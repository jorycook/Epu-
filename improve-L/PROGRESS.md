# Group L: the week test's «Escucha» questions are heard. Notes as I go.

Worktree /home/user/epu-iL, branch imp-L, started from 2800bed (the tip of epua-design).
Backup push after each commit: `git push -q origin HEAD:refs/heads/epua-wip/imp3`.
Never `git add -A` here: the worktree's two symlinks (fonts-src, epua-app/node_modules) show as untracked.

## State

- (13 Dec, second run after the context was cut) dist-l built from the unrepaired tree; question 18 seen printed
  with no player (see/q18-before.png).
- Setup done, everything read (worklist, survey F, runner, placement's player, engine's run table and sound states,
  shell's testOk, week test page, the fifteen items, sound list tool, course build, both suites' helpers).
- Item 1: BUILT, commit 96bf75b (tools/sound-list.mjs block + header, tools/hear-sound.py ITEM). Checked: the list is
  byte for byte what it was (sha1 of manifest.json and lista.csv unchanged, «nothing in it changed»); kind_of('a1u01t.18', 0)
  is 'item'; no row of today matches the new alternative. Pushed to epua-wip/imp3 (accepted, 13 Dec).
- Item 2: IN PROGRESS, nothing committed yet (13 Dec, fourth run after the context was cut three times).
  Done in the tree, uncommitted: engine (C.heard, C.RUN_PLAYS, RUN keys p and r), runner (player card, tune/keep/
  stand/halt/play, the 'audio' hold, result rows, view lever «listening», MUTE words for a clip that will not start),
  the fifteen items (q, audio, script; u01..u05-test.json, assembled, course rebuilt), build guard checkHeard,
  sound list regenerated (961 rows, 650 recordings; 30 rows gained, the last 30; 84 old rows moved later by 13 in
  `order` only; exactly the worklist's).
  Built: epua-app/dist-l is still the UNREPAIRED tree (to see part L fail); epua-app/dist-l2 is the changed tree.
  Seen by scratch scripts (see/see2.js) on dist-l2: every state of question 18 behaves as designed.
  Part L is written in the scratchpad (edit/partL.js, steps L0..L9), NOT yet in check/flows-test.js.
  Left: insert part L (hoist published/fromHome/older/buildOf out of partK; hearFirst in answerOne; K6 good() gets
  p and r; header + usage note), see it fail on dist-l and pass on dist-l2; platform-test answerIt + new states;
  CONTENT-BRIEF lines; lint/smoke/deep-holes; README, BOARDS, BRIEF-core; commit; push.
- Item 3: not started.
- Item 4: not started.
- F3-10 one-off look (the notebook's review hears a week-test question): not done.
- Final suites on dist-l: not run.

## Decisions (and why)

- New RUN keys must give a valid value for a run that has none (a check that returns null drops the whole run):
  plays as a list of zeros, read marks as a list of empty marks.
- The clock's second reason: 'audio'. release('audio') must not say «El reloj esperó mientras no estabas.»
  (release() sets `waited` for 'aside' only).
- `areas.listening.read` only when > 0, so results without read questions keep their shape.

### Item 2, as designed before writing (13 Dec, third run after the context was cut twice)

- Engine (project/gn-course.js): `C.heard(it)` (a choice item with audio lines), the plays limit `C.RUN_PLAYS = 2`,
  RUN gains `p` (plays per question; absent reads as zeros; wrong shape or an entry out of 0..2 on a heard question
  drops the run; a question that is not heard reads as 0) and `r` (marks per question: '' | 'none' | 'failed' | 'off'
  | 'read'; absent reads as empty marks; unknown mark drops the run; a question that is not heard reads as ''; a heard
  question BEHIND the one reached, or answered, with no play and no mark reads as 'read': that is what a run kept by
  the build before mine holds, since that build printed the line). Lists always materialised by runOk.
- Runner (project/Exam.dc.html): state `plays`, `read` (lists by question), `playing`, `progress`, `asked`;
  opening() restores p/r; keep() writes p and r, and is called when a play is counted and when a mark is set;
  locked = heard && plays 0 && no mark; a clip that is in and will not start: the placement's words
  («No se pudo reproducir el audio: así se dice.») during the silent turn, the line opens and stays, mark 'read',
  the clip stays for the plays left (changed from my first design, which marked it 'failed');
  a play stopped by the learner (leave, next, end) counts, one stopped by the page being hidden does not (unless at
  its end); hold('audio') while the question on screen is heard, not read, and 'coming'; band and timer say
  «Reloj en pausa: cargando el audio»; result rows «N · Escucha · sin audio» + «Transcripción».
- Third designed moment through the view lever («listening»), state «not recorded» on the canvas.
- answerOne (flows) and answerIt (platform): play or read first in one place.
- Item 4: `areas.listening.read` only when > 0. Item 3: the two lines; all 'none' is my own reading (to flag).
- Two tabs: last saver's plays/marks for the same question; the run further on wins whole.

## To tell the lead

(filled as I go)

## 13 Dec, fourth run: where item 2 stands

- check/flows-test.js: part L is IN (steps L0..L9), `hearFirst` in `answerOne`, K6's `good()` with p and r,
  published/fromHome/older/buildOf hoisted before part K, header paragraph and usage note (the minutes of L still say
  MINUTES: put the measured time in at the end).
  Seen: `ONLY=L` on epua-app/dist-l (UNREPAIRED): 27 FAIL, 3 ok (log L-unrepaired.log). On dist-l2 (changed tree):
  62 ok, 0 FAIL after one correction of the check itself (L9 compared the run with one read before the page closed).
  Part L alone takes about 2 min 20 s.
- check/platform-test.js: `hearIt` + `settle` in `answerIt`, `reach` takes { url, until }, four new states of Exam
  (as it opens, line opened to read, clip on its way with the clock waiting, the result's rows), the resumed-run state
  waits for the sound to settle, header says it. Seen: ONLY=screens CRAWL=0 WALK=0 on dist-l (UNREPAIRED): 1 FAIL
  («a week test with a question that is heard: the first written week test should have one»); on dist-l2: PASS, 6
  warnings as before; ONE WARNING'S COUNT GREW: «N of the course's Spanish strings quote Guarani with no lang="gn"»
  16 -> 33, because the week test's result page (its 20 explanations) is now among the states looked at. Tell the lead.
- brief/CONTENT-BRIEF.md, README.md, brief/BOARDS.md, brief/BRIEF-core.md updated for item 2.
- lint ok (all boards), smoke «all boards ran», deep-holes 436 (same). The view "listening" run through the smoke
  test with a temporary wrapper board (made, run, removed): ok (50 values). No canvas runtime here (project/support.js
  is not in the repository), so the moment was not looked at on the canvas itself.
- The fifteen items: replies, answers, labels, kinds and the replies' language marks the same as on the unrepaired
  build; every q is marked Spanish; three replies each (see/see4.js).
- F3-10 looked at once (see/see6.js): question 18 missed, notebook, «Repasar ahora»: with no clip the review says
  «Todavía no está grabado: tocá y leé lo que se dice.», options shut, a tap opens «Transcripción» + options; with a
  clip put there it plays («Sonando…»), options open at its end. Right as it is.
- Two tabs (see/see7.js): each tab can play the clip twice (a runner reads the run only when it opens): four plays in
  all; the saved plays of a question are the last saver's; the run further on wins whole, so a mark set by the tab
  behind is not kept; the tab behind, reloaded, opens on the other's question.
- Sound list facts for the lead: keys a screen can ask for 605 -> 620 (make-sound's rule), clips in the files 540.
  Two of the fifteen are `same` as lines already listed: a1u02t.18 (a1u02d1.r1.l1), a1u04t.20 (a1u04d1.r1.l6).
- NEXT: build dist-l from the tree, run ONLY=L and ONLY=K (answerOne changed) there, commit item 2, push. Then item
  3, item 4 (dist-l2 stays as «the build before items 3 and 4» to see their checks fail), then the four suites.

## 13 Dec, fifth run (after the summary)

- Item 2: two long comment lines of Exam.dc.html re-wrapped; lint, smoke, holes (436) again; dist-l2 rebuilt from the
  item-2 tree (version dcb1cbdcdb); ONLY=L on it: 62 ok, PASS, 2 min 14 s; ONLY=K on it: running (K-run1.log), 0 FAIL
  so far. The flows header says «L about two and a half» (to be raised after items 3 and 4).
- Item 3 DESIGN (decided, to flag): the first page's line is reckoned from gnCourse.soundState of each heard question,
  not from voice on/off alone. in/coming count as heard («N preguntas se escuchan. Si no podés escuchar ahora, las
  leés.»; singular «1 pregunta se escucha. … la leés.»); none heard: gnCourse.soundWhy(reason) + «: las N preguntas de
  escucha se leen.» (off, then failed, then none; singular «: la pregunta de escucha se lee.»). Why: with the letter
  (two lines by voice on/off) the page would say «3 preguntas se escuchan» while nothing is recorded (today), or of a
  line the lead silences. No line on a result, none for a test with no heard question.
- Item 3 code: project/WeekTest.dc.html edited (hears, hearLine, hearing()); lint ok, smoke ok, holes 436.
- Item 4 code so far: epua-app/src/gn-app.js testOk keeps `read` (whole, 0..of). Drafts not applied yet:
  edit/item4.py (Exam.dc.html areas(list, answers, marks); WeekTest bar), edit/L10.js, edit/L11.js (L11 + L12),
  edit/platform3.py, edit/docs3.py, edit/commit2.txt.
- ORDER NOW: K done → commit item 2 (files by name, NOT WeekTest.dc.html, NOT gn-app.js) → push → apply item 3 checks
  (L10, platform3, docs3) → see L10 fail on dist-l2 → build → pass → commit item 3 → item 4.

## 13 Dec, sixth run (after a second summary)

- Item 3 is committed and pushed: dc0abc5.
- Item 4 is built in the tree, not committed yet: project/Exam.dc.html (`areas(list, answers, marks)` writes
  `read`), epua-app/src/gn-app.js (`testOk` keeps it), project/WeekTest.dc.html (the bar says «sin audio» /
  «N sin audio»; the bars' loop is `as="b"` now, which brought deep-holes from 436 to 426: tell the lead),
  check/flows-test.js (L1's extra check, L11, L12 twice; header paragraph extended), check/platform-test.js
  (two states of the result's bar with `readFits`; the `going` evaluate gives each test `areas` and `heardIn`;
  header extended), README.md, brief/BOARDS.md, brief/BRIEF-core.md (sentences on `read`).
- Seen: `ONLY=L STEPS=L11,L12,"L1 a"` fails with 10 FAIL on the item-3 build and passes (27 ok) on the item-4
  build (73b0de51b1). dist-l2 was rebuilt as the ITEM-3 build (8c7c3f6657) for the platform's «before» run:
  P4-before.log. Then: rebuild dist-l, P4-after.log, ONLY=L whole (measure the time), commit item 4, push.
- Still to do after that: the usage note's times (flows header line 233 or so: «L about two and a half» is now
  about four: measure; «about 48 minutes» for the whole in the header and in README line 74; pastMidnight's 45),
  remove dist-l2, rebuild dist-l, the four suites, the report through StructuredOutput.
- Item 4 committed and pushed: 2f04fd2 (platform «before» on the item-3 build: 4 problems, all the two new
  states; «after»: PASS, 117 states, 0 cut-offs, 6 warnings; ONLY=L whole: 87 ok, 3 min 25 s).
- Housekeeping committed and pushed: fb19bf7 (flows header and README: «about 52 minutes», the midnight guard
  60 for the whole run, README's check row names the first page's line and the result's bar).
- dist-l2 removed; dist-l rebuilt from the final tree: version e173585785.
- FINAL SUITES (one at a time): flows whole started 06:17 UTC, log FLOWS-final.log (background bho7jkxgu);
  then platform whole (PLATFORM-final.log), app-check (APP-final.log), sound-test (SOUND-final.log).
- After them: if the whole flows run is far from 52 minutes, correct the number (comment only) and say so.
  Then the report through StructuredOutput (no report file).

## 13 Dec, the final runs

- Whole flows on dist-l (e173585785), FLOWS-final.log: 1222 ok, 1 FAIL, 50 min 44 s. The FAIL was MY check L7
  («a mini exam asks for the sound…»): `had` came from the whole run's server log, so after the other parts it
  held every file. Reproduced with ONLY=R,L STEPS=L7 on the old check (L7-before.log: FAIL), repaired (counts
  from the moment its learner is made), passes (L7-after.log). Committed and pushed: 8de3a83.
- THE WORLD WITH CLIPS: scratch copy of project/ in world/project with `c['a1u0Nt.18'] = c[<an example's clip
  of that file>]` and so on for the fifteen ids, built with EPUA_PROJECT into epua-app/dist-lc (14c81392aa; ignored
  by git; remove before finishing). ONLY=L on it: 87 ok, PASS, the same words as without clips (L-clips.log).
  Whole flows on it: running (FLOWS-clips.log, background bskubgwbd). Then the platform test on it.
- THEN the four final suites on dist-l again (the whole flows must be run again after the L7 repair):
  FLOWS-final2.log, PLATFORM-final.log, APP-final.log, SOUND-final.log.
- Whole flows in the world with clips (dist-lc), FLOWS-clips.log: 1223 passed, 0 failed, 52 min 9 s. Compared
  with the run without clips, no check reads differently (only random words, timings, and L7, which was the
  repaired check).
- Platform whole in the world with clips: running (PLATFORM-clips.log, background bn3ndq6s6, pictures in
  platform-clips/).
- Next: the four finals on dist-l: FLOWS-final2.log, PLATFORM-final.log, APP-final.log, SOUND-final.log.
- Platform whole in the world with clips (dist-lc), PLATFORM-clips.log: PASS, 13 warnings, 15 min 20 s
  (343 states of 21 screens; 117 states of the two groups, 0 cut-offs; warnings: 44 Spanish strings quoting
  Guarani, 42 aria-labels with Guarani, 4 states not starting on an <h1>, 1 Guarani word broken, the walks').
- Final flows on dist-l started 08:16 UTC (FLOWS-final2.log, background bfy27y4a9).
- For a baseline of the platform's warnings: the base tree (2800bed) extracted with git archive to
  improve-L/base (with the two symlinks); run ITS platform test on ITS docs/ after the finals:
  `cd improve-L/base/epua-app && PLATFORM_OUT=…/platform-base node ../check/platform-test.js` (BASE-platform.log).

## Facts for the report (notes, so that a cut context loses nothing)

- Commits on imp-L over 2800bed: 96bf75b (item 1), 8bf2400 (item 2), dc0abc5 (item 3), 2f04fd2 (item 4),
  fb19bf7 (times, README row, midnight guard 45 -> 60), 8de3a83 (L7 repaired). Every push to
  refs/heads/epua-wip/imp3 exit 0; the remote prints «This repository moved … github.com/jorycook/Epu-.git».
- «Fail before, pass after»: item 2: ONLY=L on the unrepaired build 27 FAIL / 3 ok, with item 2 62 ok; platform
  screens 1 FAIL before, PASS after. Item 3: ONLY=L STEPS=L10 11 FAIL / 3 ok before, 14 ok after; platform
  screens 5 problems before, PASS after. Item 4: ONLY=L STEPS=L11,L12,"L1 a" 10 FAIL / 17 ok before, 27 ok
  after; platform screens 4 problems before, PASS after. Item 1: list byte for byte the same before item 2.
- Sound list: 931 -> 961 rows; to record 637 -> 650 (F 528 -> 536, M 80 -> 85, N 29); composed 64 -> 79; same
  229 -> 231; the 13 new takes have order 638..650 (after the speaking game's 637, before the slower takes, now
  651 on); 84 old rows moved 13 later in `order` and changed in nothing else. Two lines are `same`:
  a1u02t.18.l0 = a1u02d1.r1.l1 (F), a1u04t.20.l0 = a1u04d1.r1.l6 (M). Keys a screen can ask for 605 -> 620,
  clips in the files 540 (README says «540 of the 620 … Fifteen of the other 80 …»: the lead rewrites that
  paragraph after the voice run). All fifteen lines, voices and Spanish as in the worklist's table; the course's
  own glosses agree with the drafts wherever it has one (a1u03t.20, a1u03t.19, a1u02t.20, a1u05t.19, a1u05t.20
  appear only in the tests, so the draft stands).
- deep-holes: 436 -> 426 (WeekTest's bars loop got its own name `b`: the ten holes that came from sharing `a`
  with the plan's loop are followed now; no new hole).
- Platform warning «Spanish strings quote Guarani» in the screens section: 16 -> 33 with item 2 (the week test's
  result page, with its 20 explanations, is now among the states).
- Old builds: bd85b6d knows runs and writes a run back WITHOUT p and r (answers and place kept): back in this
  build the plays are none again (two more plays possible) and a heard question answered or behind reads as
  'read' («sin audio»). f9d98cc does not know runs and carries the run untouched. Both drop `areas.<a>.read`
  from a result when they save and keep the rest.
- Two tabs: each tab can play twice (four plays in all); the saved plays and marks are the last saver's; the
  run further on wins whole; a mark set by the tab behind is not kept.
- Doubts to state: item 3's line by soundState (two extra reasons, singular forms, count of those in/coming);
  item 4: 0 read says nothing, `read` on any area, kept 0; the clip that will not start (placement's words, line
  stays, mark 'read'); the read button stays after the plays are spent; a stand-in turn counts as a play; a play
  the learner stops counts; two build guards beyond the three; CONTENT-BRIEF's audio line now says three fields;
  no moment board for the «listening» view and no canvas runtime here to look at it; the midnight guard 60;
  the first page asks for the unit's sound file one page earlier than the runner.
- FINAL flows on dist-l (e173585785, tree 8de3a83), FLOWS-final2.log: 1223 passed, 0 failed, 51 min 43 s. PASS.
- FINAL platform on dist-l: started 09:08 UTC (PLATFORM-final.log, background byyw1ybym). Then app-check
  (`cd epua-app && EPUA_TESTDIR=dist-test-l PORT=8951 node check/app-check.js`, APP-final.log), then sound-test
  (`cd /home/user/epu-iL && PORT=8952 node check/sound-test.js`, SOUND-final.log), then the base's platform test
  for the warnings' baseline, then remove dist-lc, dist-test-l (if app-check leaves it) and the report.
- FINAL platform on dist-l, first run (PLATFORM-final.log): 1 problem, 11 warnings, 15 min 42 s. The problem:
  «offline: Leer: console problems | error at ?gntest&screen=LevelExam…: Failed to load resource:
  net::ERR_FAILED». NOT MINE as far as I can tell: the offline loop (platform-test.js lines 1564-1592, untouched
  by this branch: my hunks are the header and the screens section from line 2398 on) allows LevelExam one such
  message (its sound file is not stored by design); here the message reached the test after the loop had moved
  on to the next screen (Leer), while the page's address was still LevelExam's. The offline section alone: 9 of 9
  runs pass on dist-l (OFF-1..9.log, 24 s each) and 9 of 9 on the base tree with its own test and docs
  (BASEOFF-1..9.log). The world-with-clips whole run passed it too. Could not make it fail on the base.
- Second whole platform run on dist-l: running (PLATFORM-final2.log, background b101ihskz).
- FINAL platform on dist-l, second run (PLATFORM-final2.log): PASS, 13 warnings, 15 min 18 s.
- FINAL app-check (APP-final.log): APP CHECK PASS, 1 min 59 s (EPUA_TESTDIR=dist-test-l PORT=8951).
- FINAL sound-test (SOUND-final.log): «sound path: all checks passed», 100 ok, 2 min 5 s (PORT=8952).
- Base's platform test on base's docs, for the warnings before: running (BASE-platform.log, background bez60xw2l).
- Then: compare warnings; remove epua-app/dist-lc; check no process of mine is left; StructuredOutput.
- Base's platform test on base's docs (BASE-platform.log): PASS, 13 warnings, 14 min 56 s, 109 states of the
  two groups (117 with this branch), 335 inspected (343). The one warning whose count differs: «N of the
  course's Spanish strings quote Guarani with no lang="gn"»: 27 on the base, 44 with this branch (the week
  test's result page is now among the states). All other warnings the same kinds and counts.
- dist-lc removed. Left in the worktree, ignored by git: epua-app/dist-l (final build e173585785), dist-test-l
  (app-check's), dist-sound (sound-test's). No process of mine left. HEAD 8de3a83 = origin epua-wip/imp3.
- ALL DONE but the report (StructuredOutput).
