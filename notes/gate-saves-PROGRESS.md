# gate-saves: saved progress across builds — notes

Scratch: /tmp/claude-0/s/063964463969/scratchpad/gate-saves
Builds: new = /home/user/epu-/epua-app/dist-land ("Epu'ã 0.1 · 2026-12-03 · 535ec9")
        old-872/docs = 872e705 (units 1-5, "2026-11-22 · 3e3497"); old-8a9/docs = 8a9117c (units 1-4, "ea0870")
        src-872, src-8a9: sources of those commits (epua-app/src, project, check)

## Status log
- [start] scratch was empty: fresh run.
- read README, gn-app.js (whole), engine diff 872e705..HEAD, Words.dc.html (constructor), Today.dc.html (logic).
- old builds' gn-app.js: PROG = {g,ks,kw,k,r}; FIELDS up to 'voice'; extras carried (used, sealed, doneMore survive as text).
  8a9 and 872 have the same gn-app.js save code; they differ in course content (unit 5).

## Code-reading leads (to turn into scripts or drop)
1. kn across builds: a words lesson left in the writing under the old build (typed has N words, no kn) and finished in
   the new build ends with kn = words written in the new build only -> sealed day «N escritas» undercounts.
2. kq/kc/km not in LATER: old build's save drops them; a lesson left in the round (no ks) opens at the start again.
3. `exposure` chips marked in the old build after the new build wrote `used.log`: usedOk ignores exposure when a log exists.
4. 8a9 build drops unit-5 mistakes (C.item unknown) -> pre-existing; does new build lose notebook entries after an 8a9 tab saves?
5. replay(): done merge by Math.max per key, km is a bitmask (max of bitmasks), kc could exceed truth.

6. old saves hold `cur` on a sealed day (old Main saved cur for any day opened): which week/day do path, Progreso, map show?
7. looking at a sealed day writes tp/set (PLACE) but must not write cur/sealed/used/seen; «Lo usé» twice?; mission on days
   sealed before the feature («MISIÓN DEL DÍA N» + «Lo usé» on every old sealed day).
8. a day sealed today by an old tab leaves `sealed` on an earlier day (wording only).
9. weak checks: flows-test R9 edits the stored text instead of running the old build; part D does not abuse used/sealed/
   doneMore/kq/kc/km/kn/say.
10. old catchUp() only leads to Goal from Main; erase in a new tab while an old tab sits on Notebook/Progress.
11. the progress code carries extras (old build exports used/sealed/doneMore it read from a new save).
12. sessionOk() passes every day of the syllabus, so 8a9 keeps unit-5 stamps; it drops unit-5 MISTAKES (C.item unknown).
    No SAVE_V bump with unit 5 or with this merge -> an older copy rewrites the save. Same hole when units 6-8 ship.
13. service worker: only on https or localhost?sw -> none in these tests; a tab of the old build keeps running old code
    until it is back on Main/Goal (restartIfUpdated) -> old tab + new tab is a real state.

## Infrastructure
- lib.js (helpers), walk872.js (one learner by taps on the OLD build, snapshots under saves/: w872-<name>.json holds every
  localStorage key byte for byte + the clock), trial1/2.js, ids.js, kinds.js, spellover.js (spell words typed before:
  a1u01d5 has angiru of d2; a1u04d1 jaryi; a1u04d4 angiru; review days repeat words).
- walk872: FROM=<stage> resumes from saves/w872-stage-<previous>.json. D0 = real today noon - 36 days.
  [running] FROM=d5 ... (was stopped at d5: teach button «Siguiente» without colon; lib.js grammar() fixed)

## Tested / found (fill in)

## Scripts written (status)
- walk872.js: resumed twice (lib.js fixes: teach button «Siguiente»; review plays a listening question first).
- walkB.js (learners L: two levels; V: voice off) - not run yet
- walknew.js (new-build learner by taps: n-d1, n-d2-round, n-d2-spell2, n-d2) - not run yet
- look.js <save> [days] [build] exploratory dump
- oldnew.js: every kept old save opened with the new build (regression net) - not run yet
- resume.js: part-way learners gone on with in the new build - not run yet
- back-forth.js (new -> old study -> new), two-tabs.js (ORDER=NO|ON), codes.js (ONLY=1|2|3), misfit.js - not run yet
- finding candidates: f-kn-undercount.js, f-kq-dropped.js, f-8a9-drops-notebook.js - not run yet

## Reasoned, to confirm by run
- old build's two-tab code re-reads extras at every save -> used/sealed/doneMore of the new tab are not clobbered.
- suite already abuses used/sealed (Y5), doneMore (R9b), kq/kc/kn (W6) -> lead 9 second half dropped; R9 still plays the
  old build's hand on the stored text (never runs 872e705).
- Levels' «Tu nivel · … · Semana N» goes by the session picked (app.unit), Progreso by the day that is next.

## Run 2 (resumed 2026-12-06)
- The first run was cut short after writing its scripts; the saves made by taps are all there (saves/: w872-* 16 learners
  + every stage; n-d1, n-d2-round, n-d2-spell2, n-d2 by the new build; w872-L-*, w872-V-voiceoff). walkB and walknew DID run.
- dist-land is still build 535ec9 (== docs/ at HEAD f9d98cc); item ids of 872 and new are the same (ids.js), 8a9 lacks unit 5.
- 8a9 and 872 have byte-identical gn-app.js; screens differ only in Today's tile size, Reading/Teach cosmetics; data: unit 5.
- Now running, one browser script at a time: oldnew → resume → sealed-again → back-forth → two-tabs → codes → misfit → f-*.
- oldnew.js (16 old saves opened with the new build, same day): all fine but test artifacts (plans {"A1":null} read as {}; the
  L saves' labels were kept unfiltered). Every field reads back, opening writes nothing, sealed days say «DÍA SELLADO» /
  «En este día: N formas y M palabras.» (no «escritas», no «frases dichas»), «MISIÓN DEL DÍA N» + «Lo usé», looking writes
  no sealed/used/doneMore/cur/seen; Progreso's counts equal the old build's; old chips counted («esta semana 0 · en total 1»).
- resume.js: drill resumes at the practice; u5 day 2 words resumes at «1 / 2»; levels and voice fine. (Two test artifacts.)
- f-kn-undercount.js FAILS (exit 1): «Hoy: 2 formas, 8 palabras y 2 escritas.» after 4 words written (2 old + 2 new). LOW.
- sealed-again.js passes (new build alone: a day sealed yesterday looked at today; «Lo usé» once; nothing else written).
- back-forth.js (872 and 8a9): say/kn come home; kq/kc/km gone; FAILS on (1) «En este día: 2 formas, 7 palabras y 2
  escritas.» for a lesson that wrote 3 (third word with the old build), (2) a chip marked in the old build after the log
  exists is not counted («esta semana 2 · en total 2», exposure {"week":"2026-11-23","with":["calle"]} ignored). Both LOW.
- two-tabs.js NO and ON: pass (after fixing my own expectation: the chip of n-d1 is «calle»).
- IDEA (code reading): progOk clamps kn to spellCount(id): 0 for a day this build has not written -> kn dropped from done AND
  from doneMore (worked out from done). Today's build as "the older build" once unit 6 ships loses kn it was meant to carry.
- codes.js 1, 2, 3: pass (old code -> new build; new code -> 872 and 8a9, study, update: say/kn come home, log whole;
  «Deshacer» restores every field). The save text after «Deshacer» is rewritten in the app's key order: fields equal.
- f-kq-dropped.js FAILS (exit 1): after the old build only OPENED day 1 from the path (nothing studied), the words lesson
  left at «Palabra 4 de 8» opens on the sound step again; saved {"g":3} (was {"g":3,"say":1,"kq":3,"kc":2,"km":1}).
- f-8a9-drops-notebook.js FAILS (exit 1): code of a unit-5 learner pasted into an 8a9117c copy: 20 of 21 notebook entries
  left (a1u05d1.d1 gone), still gone after that copy updates. Cause predates the merge (unit 5 shipped with v 1).
- misfit.js: 35 cases, all open/used/rewritten clean (3 "fails" were my strict key-order comparison; fixed, re-run).
- explore-new.js (w872-week1, w872-all-mini; old learners on the NEW surfaces): week arrows show each earlier week's sealed
  days, a sealed day of week 1 opens «DÍA SELLADO» from the path and from the map; the map's lines equal the save («6 de 6
  días sellados · Prueba: 17 de 20» … weeks 6-8 «En preparación»); a week test looked at again: «UNIDAD 5 DE 8 · COMPLETA
  ¡Tejiste el pétalo 5 de 8!», score and «N errores fueron a tu cuaderno» true; «Mis palabras» one page per sealed week,
  «Reglas» + a rule opened and left; «36 días con estudio» = the save's seen; nothing written but the place, the old chips
  taken into the log, doneMore {}. ALL TRUE. (The first run's 3 FAILs were my expectation: used/doneMore are written.)
- oldnew.js LATER=1 and LATER=10: all 16 learners fine (only the known {"A1":null} artifact). «esta semana 0 · en total 1».
  Note: the old build kept only the LAST week's chips, so «en total» for an old learner is that one week (w872 learner
  marked in 3 different weeks; «en total 1»). Nothing to repair: the old build never kept more.
- f-kn-undercount.js re-run (same-day variant): still exit 1, «Hoy: 2 formas, 8 palabras y 2 escritas.» for 4 written.
- f-old-chip-uncounted.js (new, by taps): exit 1. new build marks «familia» (log), 872 marks «WhatsApp» (exposure), new
  build says «esta semana 1 · en total 1», chip not pressed; exposure still in the save, ignored because a log exists.
- later-unit.js + f-later-kn-dropped.js + f-later-notebook-dropped.js (today's build as the older copy, hand-made save
  = w872-all-mini + a unit-6 day as a later build would write it, v 1): after ONE chip tap, done.a1u06d1 has no kn,
  doneMore.a1u06d1 = {"say":1} (kn 3 gone from both), and the notebook entry a1u06d1.d1 is gone (28 -> 27). Both exit 1.
  Also by reading: tests.a1m2 (mini exam 2, ready only when units 5-8 have tests) would be dropped the same way (testOk).
- Weak checks read in check/flows-test.js: R9 (line 3213) plays the older build's hand in three lines of its own (never runs
  872e705): would not fail for the round's place (kq/kc/km), the older build's chips (exposure), the words it typed (kn),
  the notebook entries it lacks. Part D 'fields of a newer build, in the same form' (line 1271): top-level fields only;
  what a newer build puts INSIDE done/mistakes/tests is dropped and not looked at. 'a later version (v 2)': the guard
  behind «never written over» has never been in play (unit 5 and this merge kept v 1).
- IMPORTANT for the summary: the only moment to repair "today's build as the older copy" (later-unit.js: kn, notebook
  entries, mini exam 2) is BEFORE this build is published; 8a9117c shows what happens after (cannot be repaired there).
- [running 23:10-] walk872.js BUILD=8a9 UNTIL=week1 -> saves/w8a9-*.json (a learner made by taps with 8a9117c).
- Written, to run next (one at a time): old-cur-sealed.js, old-erase-undo.js, later-unit.js mini, oldnew.js on w8a9-*,
  BUILD=8a9 f-kn-undercount.js / f-kq-dropped.js, f-8a9-drops-notebook.js again (now tolerates a refusal).

## Run 2, final state (all scripts re-run after the test-side corrections; outputs in out-*.txt)
PASS (exit 0): oldnew.js (21 learners: 16 of 872e705 + 5 of 8a9117c made by taps with walk872.js BUILD=8a9; 262 checks;
  LATER=1 and LATER=10 also fine), resume.js, sealed-again.js, two-tabs.js NO and ON, codes.js 1/2/3, misfit.js (35),
  explore-new.js (week1, all-mini), old-cur-sealed.js, old-erase-undo.js, old-review-new.js (week1 +1d, all-mini),
  old-review-day.js, old-exam-new.js (a level exam sitting put aside with 872e705, gone on with in the new build).
FAIL as findings (exit 1):
  f-kn-undercount.js (872 and BUILD=8a9)      «Hoy: 2 formas, 8 palabras y 2 escritas.» for 4 written          MEDIUM
  back-forth.js (872 and BUILD=8a9)           same class, other direction: «… 7 palabras y 2 escritas.» for 3; + chip
  f-8a9-drops-notebook.js (+ SAVE=w872-all-mini: 22 of 27 left)  notebook entries of unit 5 dropped by 8a9117c  MEDIUM
  f-later-notebook-dropped.js, later-unit.js mini   today's build as the older copy: a1u06d1.d1 gone, tests.a1m2 gone
  f-later-kn-dropped.js                       today's build as the older copy: kn gone from done AND doneMore   LOW
  f-kq-dropped.js (872 and BUILD=8a9)         the round's place lost after an older copy saves                  LOW
  f-old-chip-uncounted.js (872 and BUILD=8a9) a chip marked with an older copy after the log exists not counted LOW
Test-side artifacts settled (not findings): plans {"A1":null} == {}; key order after the app rewrites the save; used /
  doneMore written by the new build at its first save (old chips taken over; {}); exams read back in the app's form
  (p2Read false / prev null absent, comprension / again false): the old build reads its own save the same way.
Not tested: see the final report (service worker update itself, WebKit, erase with an old tab open at the same moment,
  two tabs with 8a9117c, levels A2+, a week test or mini exam left part way, seams 3/5/8 outside this lens).

## Run 2, before the report (2026-12-06)

- lib.js: the new build's folder can be named with `NEW=<folder of a built site>` (a repaired build to check). Default:
  /home/user/epu-/epua-app/dist-land, which is byte for byte the published site (`diff -rq epua-app/dist-land docs`
  prints nothing at f9d98cc); docs/ stands in when dist-land is gone.
- `NEW=/home/user/epu-/docs node f-kn-undercount.js` → exit 1, same words («Hoy: 2 formas, 8 palabras y 2 escritas.»):
  out-f-kn-docs.txt.
- Line numbers cited in the report re-read: gn-app.js 185–199 (PROG, progOk, the kn clamp at 195), 205 (LATER),
  222–224 (testOk), 307–311 (mistakesOk), 340 (usedOk); Words.dc.html 299, 939; Today.dc.html 406, 410;
  gn-course.js 960 (usedLog); flows-test.js 1270, 1271, 1336, 2956, 3213–3233, 3884; README 201–206, 264–267.
- Severities as reported: the written-words count is the one HIGH by the rubric's letter (a screen says something
  untrue about what the learner did) on the path every phone takes, though small; the older copy dropping what its
  course lacks is MEDIUM (a real loss, but only when an older copy writes last); the rest LOW.
- No browser of mine is running; the repository is untouched (git status --porcelain prints nothing).
- probe-v2-old.js (and BUILD=8a9): the new build's own save with only `v` raised to 2 by hand, opened with each older
  build. Both say on the week path «Hay una versión más nueva de la app Tu progreso lo guardó esa versión. Cerrá la
  app y abrila de nuevo: lo que hagas ahora no se guarda.» and write nothing (opening, a chip tapped on Progreso, the
  words lesson's last word written): out-probe-v2-872.txt, out-probe-v2-8a9.txt, both exit 0. So the guard the README
  describes is in the copies on phones and works; it has never been in play because unit 5 and this merge kept v 1.
  This corrects an earlier note: the dropping by an older copy is not beyond repair once a build is out (a newer
  build can still keep older copies from writing over its save); only today's build's own hand as the older copy
  cannot be changed after it is published.
- Report shape: 4 findings (the later unit's kn, notebook entry and mini exam result as today's build would drop them
  are told under the finding about the older course, with their scripts named there).
- Correction to the line above: the report has 5 findings. The later day's count of written words dropped from `done`
  and `doneMore` by today's build stays a finding of its own (low): its cause is in the merge's own doneMore and the
  kn clamp, not in the older reading of the notebook, and it can be repaired alone (f-later-kn-dropped.js). The later
  unit's notebook entry and the second mini exam's result are told under the finding about the older course.
- Final: 1 high (written count, f-kn-undercount.js), 1 medium (older course drops notebook entries,
  f-8a9-drops-notebook.js), 3 low (f-kq-dropped.js, f-old-chip-uncounted.js, f-later-kn-dropped.js).
