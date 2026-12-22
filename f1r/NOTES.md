# Review notes: commit c56a51a (old page writes form 1 over form 2)

Reviewer folder: /tmp/claude-0/s/063964463969/scratchpad/f1r
Started 2026-12-22. No browser run (rule). Pure node only.

## Reading log
- [x] git show c56a51a --stat; diff of gn-app.js read
- [ ] gn-app.js 1..1400 whole
- [ ] Shell.dc.html notices
- [ ] build.mjs PAGE/DOC
- [ ] flows-test R26-R28
- [ ] README paragraphs
- [ ] old shells f8b610e / d0aaaa3 / 4f8da7e
- [ ] engines

## Candidate faults (running)

## Tooling
- sim.js: pure-node model of tabs sharing one localStorage. Runs the REAL engine + the REAL save slice of each build's
  assets/gn-app.js (land = dist-land f9edcd, docs = e94f449159, and the seven served builds); the shell component
  (state / handlers / componentDidUpdate / catchUp) is modelled by hand from Shell.dc.html and the old screens.js.
- Facts found with it: all nine builds know the same 364 session ids (so no old page drops a day or a week test for an
  unknown id). Blind builds' FIELDS = started..exposure (15). 2d31297/4f8da7e add seen, seenLate, voice and carry
  unknown top-level fields as `extras`. Blind shell calls remember() at EVERY update (wrote=false -> first update writes).

## Candidate faults (running)
- C1 (R6) `older` is never reset by erase / importProgress / undoPaste / takeOver; Shell remount resets `closed` -> the
  notice «Una versión vieja guardó tu progreso · Acá no se perdió nada» can show on a fresh start / pasted progress.
- C2 (R3/R4) replaced()/start() on "another progress" (form 1 that does not go on) leave the stale COPY of the former
  progress in storage; once the other progress (growing in the old page) covers the copy's steps it is "made whole"
  from the former progress.
- C3 (R4) a tab of the pre-repair form-2 build (docs e94f449159, no COPY) writes KEY only -> COPY stale.

## Second half of the work (after the context was summarised)

All of this is pure node (the builds' real engine and the real save slice of their built gn-app.js in vm contexts,
a shared fake localStorage, storage events queued per tab, the shell modelled by hand). No browser was started.
Nothing under /home/user/epu- was changed (git status --short empty at the end, HEAD c56a51a).

### Experiments and what they showed
- t4.js (C1): after «Borrar mi progreso» or a pasted code IN THIS BUILD's tab, `older` stays true; once the
  «Progreso borrado/reemplazado» offer is closed or withdrawn the shell picks the notice «Una versión vieja guardó
  tu progreso» for the fresh / pasted progress, also when the learner had closed it before (closed is reset by the
  remount). Control: a new opening after the next change shows none. CONFIRMED in the model.
- t5.js (C2): (b) a form-1 code of ANOTHER progress with at least the copy's first steps, pasted in the old page:
  this build's tab stays, older=true, holds B's plan/profile/days WITH A's notebook entries, words, later steps,
  mini result, voice switch, days with study, log, sealed day, test under way; next change stores the mixture.
  (a)+(c) a code with less done: another progress (as R27 says), but the copy of the former progress stays in
  storage, and once the pasted progress, studied on in the old page, has the copy's first steps and week tests, it is
  "made whole" from the former progress. CONFIRMED in the model.
- fuzz.js: random walk, 250 seeds x {d0aaaa3, f8b610e} x {one, two tabs of this build}, events late and in pieces:
  0 broken rules (no tab of this build ended; nothing written on mere hearing; every step, later step, word,
  notebook entry, result, place, the voice switch held in the progress code after everybody heard). (The first run
  flagged "voice": my oracle was wrong, a tab that had not heard yet "set" the value it already showed: no change.)
- fuzz4.js: tabs of ONE build only (two and three), 200 seeds each: 0 violations for this build and for docs/.
  fuzz2/fuzz3 (same walk in land and docs): what a tab holds differs in WHEN it learns of a save (land takes what
  is stored when it hears, docs the event's text); after the first difference the walks diverge, so the end
  comparison says nothing more. No regression found for two tabs of this build.
- t6.js: «Borrar» in this build while an old page is in a lesson: the old page's next step writes form 1 (not
  started, one step) over the fresh save; this build's tab is replaced, the offer «Deshacer» is gone and the kept
  erased progress is dropped at the next opening; the voice switch is on again. Same before the repair (the copy is
  a not-started save, which nothing goes on from). A paste in this build's tab: the old page (already written once)
  writes nothing.
- t7.js: a rich save of this build echoed by d0aaaa3, f8b610e, 4f8da7e (their own readBack + textOf) and made
  whole: identical in all 21 fields to the save as this build reads it (with and without a mark; level exam under
  way, placement, plans.from, notebook entries cleared / on questions the old course lacks, typed words with every
  puso variant). A fresh (not started) copy: not made whole (by design).
- t8.js: C.norm is the same function in the old engines; addTyped round trip adds nothing; old C.reviewed and
  C.miss remove no entry (miss moves to the front).
- t9.js (later build): stored form 1 written by an old page over a LATER build's save, copy = the later build's:
  the tab of this build that was kept off is opened again with later=false (heard -> replaced, wholeAgain refuses a
  later copy), and its next change stores this build's form 2 over the save AND over the later build's copy
  ("course":{"A1":42}, the later build's unknown field gone). Same at opening (t10 row "form1 goes on x copy later").
- t10.js: start() over 11 stored x 8 copy combinations: nothing is written on opening in any; the flags are as
  designed; made whole only for form 1 going on from a form-2 copy of this build (with the copy's mark).
- t11.js / t12.js: the copy refused by the store -> copy removed, the repair then does nothing (tab ends as
  before), silently; the save refused -> canSave=false, copy and save unchanged. A write of the old page worked
  out from a read that misses this build's LAST save: made whole unless that save added a first step of a day or a
  week test result; then goesOn says no, the tab ends, and the next change stores form 2 without all that form 1
  cannot hold (as before the repair). Needs two processes interleaving; not reachable in one thread (fuzz).
- t13.js: erase / paste + «Deshacer» in this build while what is stored is the old page's form 1: the way back
  leads to the whole progress in form 2 and the copy comes back. The progress code is whole in the tab that heard
  and in a tab opened then (nothing written). 2d31297 / 4f8da7e not told (events lost): they look before writing,
  are kept off, write nothing, refuse a paste; 4f8da7e opened before this build ever saved and never told can
  paste (C2a through it) and its «Deshacer» stores this build's text back to the letter.
- t14.js: another level chosen in the old page by the old engine's own handler writes what R27 writes by hand;
  this build's tab stays in its lesson and holds the whole at the new level.

### Verdicts
R1 partly (C1 older never reset; later-build copy; stale copy after a replacement) · R2 holds · R3 partly (C2a,
C2c; cross-process false negative) · R4 holds · R5 holds · R6 partly (C1) · R7 holds · R8 partly · R9 partly.

### For someone with a browser
/tmp/claude-0/s/063964463969/scratchpad/f1r/repro.js (not run; `node --check` passes):
  node repro.js erase|paste|catchup|later|atomic|all [commit]   -> lines "FAULT <case>: …" confirm each.
