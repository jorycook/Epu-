# Gate repair, branch gate-G (worktree /home/user/epu-gG): notes as the work goes

Started 13 Dec from 17cee10 (the tip of epua-design). Worktree made, the two links (fonts-src, epua-app/node_modules) untracked.
Build: cd /home/user/epu-gG/epua-app && EPUA_OUT=dist-g EPUA_DOCS= node build.mjs
Backup: git push -q origin HEAD:refs/heads/epua-wip/gate-G
Base proofs: work/base-run.sh runs a scratch copy of the worktree's flows test (FORM = 1 learners) against base/docs (17cee10 built).

## Done (in the tree; see «Under way» for what is committed)

Section A, all of it built and its new checks seen failing on the unrepaired build and passing on dist-g:
- A1 form 2 (SAVE_V), A2 the measure `course` beside `v`, A3 the later code's words (Goal, Progress), A4 the mark `kb`
  (the engine's save sets it when `ks` first goes to 1; «N escritas» only with kb or kn >= the list), A5 the chips of
  `exposure` in a form-1 save counted once (usedOk), A6 doneMore read from form 1 only and never written, A8 tp 0 from form 1.
- A7: nothing built (ruled out).
- Checks: flows R2, R9, R11, R12, R13, R14 (real older builds via published()/builtBefore(), a doctored course), K5/K6/L9/L12
  rewritten (ruling D), app-check and platform-test moved to form 2. README, BRIEF-core §6, BOARDS updated.

## Under way

Closing A: parts A, D, then R, Y, W, N, F whole on dist-g; app-check; the testers' scripts again; then the first commit and push.

## Left

B1 (a), (b), (c) with the three two-tab scripts and a new one for cur/tp; B2, B3, B5, B7; C3 (the weak checks still open:
Y4 later day, Y4 sealed by taps, W1 reseal on look, callout row, Y/R4d second tab on quiet screens only, build-course points,
platform «sealed today», Y code copied before erasing, Y5); the four suites at the end.

## Decisions

- A1: SAVE_V = 2. The storage key and the code's prefix EPUA1: stay (older builds know the prefix and refuse a code whose v is
  not 1). readCode takes any whole v from 1 up, then decides «later» (v above SAVE_V, or v equal and a larger course) or unreadable.
- A2: the save's text carries `course` beside `v`: per level with something written, C.written(lv).sessions. Written by textOf,
  not a FIELD, skipped by extrasOf like v. fromLater(s) = v > SAVE_V, or v === SAVE_V and some level's number above this build's.
- A4: NOT the anchor first thought of. A boolean mark `kb` in the day's progress, set by the engine's save when `ks` first
  goes to 1 on a day that had none of ks, kw, k (so: the writing began under a build that counts). Today says «N escritas»
  only if kb, or kn >= the list. Cost to report: a day sealed under a form-1 counting build with a list word typed on another
  day (kn < list, no mark) no longer says its number.
- A5: in checked(), for a form-1 save with an exposure week W: one entry { w, week: W } for each place of exposure.with
  the log does not hold for that week. Never for a form-2 save. Limit: a chip un-marked in the older copy stays counted.
- A6: a v 2 save writes no doneMore; a v 1 save's doneMore is read for good (laterBack), never carried as an extra.
- A8: tp read as 0 from every form-1 save.
- Limits to report (A1/A2): kq/kc/km (the round's place) lost in form-1 saves written last by the two oldest builds.
- B1 plan: (b) a top-level mark beside v and course, changed when a progress is replaced whole (erase, paste; undo puts the
  old text back with its own mark); a tab that finds another mark drops what it holds, saves nothing, opens the app again.
  (a) replay()'s `used`: only entries this tab added since it last read or wrote, minus the ones it took back.
  (c) replay(): cur and tp travel together.

## State at 19:45 UTC, 13 Dec (after the third part of the session)

Commits on gate-G (each pushed to epua-wip/gate-G, accepted): 860c1b6 Section A; 050cf5c B1 (two tabs: R15, R16, R17, K7, L18;
G,D,Y,R,S 337/0 on the B1 build); 29d6d76 B2 (u5d4 trimmed, build rule, R10 study-days check: fails on base for a1u05d4,
passes on dist-g e7b96e17ae; sound rows to tell the lead: a1u05d4.p1.x3, a1u05d4.p2.x0, a1u05d4.r1.l4; rows p2.x0.l0/l1 gone;
the built sound file still holds the old, longer takes).

Under way: B3 + B5 in project/Main.dc.html. Design: the mission's row gains a line «de la semana N» on another week's path
(row 58 px, +14); what gives way gains a step: the mission's door beside the button ([Misión de hoy · Día 6 | Empezar]) or,
with a review, three doors in one row ([Antes · Repasar 3][Misión · de hoy][Empezar]). MISSION_H 0..10 passes all 1432
states of mended/smoke-mission.mjs, 20 fails 12: so the compact form must cost nothing. The end card (shut) keeps the full
row: it names what it has room for (today A1 unit 5 whole: 2,4,5 named without the row, 2 with it): REPORT to the lead.
Scratch: work/b5/knob.mjs (row height as a knob), work/b5/real.mjs (real course states), work/teach-d4.js.

Then: smoke-boards reckons the row (three variants per state), flows W2 with the row, platform-test states (pair, trio,
other week); B7; C3; final four suites; StructuredOutput.

## State at 20:25 UTC, 13 Dec
- Committed and pushed: 860c1b6 (A), 050cf5c (B1), 29d6d76 (B2), 0187fb1 (B3 + B5). dist-g is version 5532138990 (built from 0187fb1's boards).
- Proofs on broken copies (mut/weak.sh): mission-no-height -> part W 114 passed, 5 failed (noticed); mission-no-week -> part W 116 passed, 3 failed (noticed).
- platform-test ONLY=screens on dist-g: PASS (13 warnings, none of Main), the three new way states among «17 more states».
- Next: B7 (holdsSomething + used/runs; take back «Lo usé» that day; points a1u05d1.c1 and a1u05d5.d4 to p2; unit 5 in W's PAGES + README; Progreso's «Practicar» with the week test in use; plan.from bound), then C3 weak checks 1-8, then the four suites whole.

## State at 21:40 UTC, 13 Dec

Committed and pushed: 3b636ad (B7, Progreso's «Practicar» with the week test in use: R21, platform state ATTEST,
BOARDS.md). Before it: lint ok, smoke-boards "all boards ran", deep-holes 426, flows part N 151 passed 0 failed on
dist-g version 21825b5c7a. Platform screens run started (work/run-platform-screens-2.log) to see the new states
(mission used today, used earlier, taken back; ATTEST).

Next: C3, the weak checks 1 to 7 (see the list in the notes above), then the four suites.
