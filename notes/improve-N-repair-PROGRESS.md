# Group N: repair of what the independent tester found

Worktree /home/user/epu-iN, branch imp-N, tip 5c57ad8 when the repair began (7 December 2026).
Build: `cd /home/user/epu-iN/epua-app && EPUA_OUT=dist-n EPUA_DOCS= node build.mjs`.
The tester's scripts: /tmp/claude-0/s/063964463969/scratchpad/improve-N/test (lib.js, f-*.js, mutate.js, mut-proof.js).
My scratch: /tmp/claude-0/s/063964463969/scratchpad/improve-N/repair.

## State

- [x] N-T1 tp belongs to a session («Seguir con la regla» for a rule never opened): commit eec4d58, pushed
- [x] N-T2 the rule's page survives the week path and a reopening: the same commit eec4d58
- [x] N-T3 the bar's spoken name ends at the state: commit 6f9f643, pushed
- [x] weak checks (8): commits 0eaad62 (N3, N4 figures; the estimate from the lines) and 4de4637 (N1, N5, N7, N9; header), each proved by a mutant; pushed
- [x] suspicions (6): looked at; (1) and (3) repaired, the others reported (see the log)

## Log

- Built the worktree at 5c57ad8 (version 5e86baddd2) and ran the tester's four scripts with APP_DIR on that build:
  f-tp-stale exits 1 («Eku'ejey · Seguir con la regla», opens «Página 2 de 3» for week 2 day 1, never opened; saved
  tp 1, cur null), f-tp-plan-again exits 1 (the same for week 2 day 2 after «Guardar el plan», saved tp 1, cur null),
  f-rule-reopen exits 1 (the week path's callout and a reopening both save tp 0 for the same day), f-bar-aria exits 1
  («… Te falta 1 respuesta» in the bar's name). All four fail for the reason the tester gave.
- Decision for N-T1/N-T2: no new saved field and no change to the save's form. The engine keeps one rule: the saved
  page (tp) is the page of the session in `cur`; it is 0 whenever the session in use changes without a pick.
- N-T1 + N-T2 (one repair). New checks in part N8 first: on the unrepaired build 111 passed, 10 failed (9 new checks
  and the stop that followed from them: log repair/n-before.log). Then the engine: `handlers.save` keeps the page
  (tp) with the session picked (cur): a pick of another session, or of none, sets it to 0; the same session picked
  again keeps it; a look (peek) pages in the host's `ptp` and saves no page; a page turned with no session picked
  picks the session in use. `C.view` gives tp only while the session in use is the session picked. The doors (Main,
  Progress, Review) send no tp with a pick. After: part N 127 passed, 0 failed (repair/n-after2.log); the tester's
  f-tp-stale, f-tp-plan-again and f-rule-reopen exit 0. lint ok, smoke ok, 436 holes.
  Existing checks changed in place: N8's «a sealed day opened again…» no longer asks that the saved page be 0 once
  the sealed day is picked (the look now leaves the picked day's page alone), and its last check («the page is reset
  when another session is picked») is now two: the picked day keeps its own page through a look, and the page of the
  sealed day's rule is not saved and does not pass to the day picked.
  platform-test: the state «the rule left on its second page» is reached by taps, no longer by tp in the address.
- Found in passing, not mine: with the week test next and an area under the line, Progreso's «Practicar» opens Drill,
  which says «En preparación · La práctica de este día todavía no está escrita» (the session in use is the week
  test). The same on the site published today (repair/probe-practicar.js with APP_DIR=test/old-f9/docs). For the lead.
- Residuals of N-T1 that need the lead: (b) a save written by f9d98cc in which a sealed day's rule was turned during
  a look while another day was picked and not begun (f9d98cc saved that page under the picked day); and two tabs
  whose saves are merged field by field (one tab's tp over the other tab's cur). Both need either the page saved
  with its session (a new field: the save's form) or the form raise to read tp as 0 from a form-1 save.

- Commit eec4d58 (N-T1 + N-T2), pushed to epua-wip/imp (accepted). Commit 6f9f643 (N-T3: Progress.dc.html, the bars'
  names check in N5, BOARDS.md), pushed (accepted). The check failed on the build without the board fix
  (repair/n-t3-before.log) and the tester's f-bar-aria.js exits 0 on the build with it.
- Working tree after 6f9f643: edit10 (engine: listening from its lines only, C.daySeconds; BRIEF-core, README),
  edit11 + edit12 (N3 figures, N4 medians, the same seconds with and without clips), edit9 (N1 four cases, N5 title
  break, N7 as sent + paste + erase, N9 kn 60). Part N on build b731c3c091: 150 passed, 0 failed (repair/n-all1.log).
  hold2/ has these files. To rebuild this tree from 6f9f643: node edit10.js && node edit11.js && node edit12.js &&
  node edit9.js; then edit13.js (the header's entry; not applied yet).
- Mutant proofs: run-chain.sh runs ONLY=screens of the platform test on the real build, then groups A to F of
  mutate.js through run-mut.sh (logs repair/mut/<group>.log, chain.log). Still to run: view-no-page for the platform
  state by taps.
- Planned commits: (iii) the estimate from the lines + C.daySeconds + N3/N4 checks; (iv) the strengthened checks of
  N1, N5, N7, N9 + header (edit13).

## Mutant proofs (repair/mutate.js on build b731c3c091; part N of the flows test; logs repair/mut/*.log)

The build itself: part N 150 passed, 0 failed (n-all1.log). Each mutation below made the named checks fail.
- A (13 failed): progreso-nodate → N1 «no date: Progreso says Al día con lo escrito» (+ the chip's line check);
  seconds-exam → N3 the made day of every step (569.5 s wanted, 704.5 got) and its minutes; level-first → N4 both
  made levels (4 checks); bar-count → N5 the bars' names; title-spaces → N5 the title's break; miss-twice → N7 the
  way back and «Siguiente» (as it was sent); counter-unbounded → N9 kn 60 («5 / 8» shown).
- B (6 failed): main-today → N1 the week path's chip on the date itself; round-up → N3 the minutes (and N4's made
  levels through their days); place-no-owner → N7 the code pasted (question 3 came back), then the part stopped.
- C (8 failed): careful-only → N3 the minutes; clip-length → N3 the same seconds with and without clips; level-mean
  → N4 both made levels; tp-any-session → N8 the save of an earlier build (route 5), then the part stopped.
- D (3 failed): look-saves-page → N8 the picked day keeps its page through a look; the look's page is not saved;
  then the part stopped.
- E (2 failed): unpick-keeps-page → N8 the next day picked (route 3) and the plan saved again (route 4).
- F (4 failed): pick-resets → N8 the kept page through the week path, a reload and Progreso (N-T2), and the look.
- On the unrepaired build (n-before.log) routes 1, 2, 4 and 5 of N8 and the three N-T2 checks failed, each by name.
- The engine outside the browser (node vm on the built files): each of the 30 written days says 15 minutes with
  the listening reckoned from its lines, and would say 15 from its clip as well (0 of 30 change).
- Still running (run-chain2.sh): part N on the build with the erase route begun on a page loaded again (edit9b)
  and the header (edit13); mutant G (place-no-owner alone: the paste and the erase checks must both fail, the part
  going on); mutant P (view-no-page) under ONLY=screens of the platform test.

- G (2 failed, the part going on): place-no-owner alone → N7 the code pasted AND the progress erased (the erase
  route now begins on a page loaded again, so it is asked whatever the paste left). P: view-no-page under
  ONLY=screens of the platform test → 1 problem, «Today (the rule left on its second page, a1u01d1): the screen
  should be in that state (it says «Seguir con la regla»)»; the same section passes on the build (11.5 minutes).
- Commits 0eaad62 and 4de4637 pushed (accepted).
- Found while reading the doors once more: ExamTab's mini exam start saves { set: 'miniN', tp: 0 } and picks no
  session, so the picked day's page went back to 0 through a mini exam (a door of N-T2's kind that the tester did
  not list; ExamTab.dc.html is not this group's to edit). The engine now drops a tp that comes with a set and no
  cur. New N8 check (the first day after mini exam 1's weeks whose rule has two forms): failed on build b731c3c091
  (n-mini-before.log: 150 passed, 1 failed, the page saved 0), passes on build 8e7b7e4cfe (n-mini-after.log: 151
  passed, 0 failed). Commit 8e43eda, pushed (accepted). README, BOARDS, BRIEF-core say it.
- Suspicion 6 measured with the engine in node (repair/vm.js): plan.from 46 with nothing done → the first day dated
  46 days before the start, behind 46. Not changed: C.status could bound from by C.reached(state), but N1's
  arithmetic check asks C.status with from and nothing done (it would have to hand in the sessions done), and the
  app writes no such save.
- Final suites on build 8e7b7e4cfe (commit 8e43eda): run-final.sh → flows-final.log, platform-final.log,
  appcheck-final.log, sound-final.log, final.log.

## The last build: version 8e7b7e4cfe, commit 8e43eda (branch imp-N), 7 December 2026

- node ../check/flows-test.js dist-n (whole): 945 checks passed, 0 failed, FLOWS TEST PASS (30 minutes, another
  agent's suite running beside it). Log repair/flows-final.log.
- PLATFORM_OUT=… node ../check/platform-test.js dist-n: PLATFORM TEST PASS, no problem, 13 warnings (the walks into
  Hablar and Escribir, inline targets, the keyboard's keys, Guarani inside Spanish strings and labels: none on a
  screen this repair touched). Log repair/platform-final.log.
- EPUA_TESTDIR=dist-test-n PORT=8941 node check/app-check.js: APP CHECK PASS (its six sections checked).
- PORT=8942 node check/sound-test.js: sound path: all checks passed (100 lines ok).
- lint-board ok, smoke-boards «all boards ran», deep-holes 436 (not grown).
- The backup push to refs/heads/epua-wip/imp was accepted after each of the five commits; the remote holds 8e43eda
  (git ls-remote). The remote prints that the repository has moved; the push exits 0.
- The tree is clean (epua-app/node_modules and fonts-src are untracked and were so before).

Commits: eec4d58 (N-T1, N-T2), 6f9f643 (N-T3), 0eaad62 (the estimate from the lines, N3/N4 figures), 4de4637 (N1,
N5, N7, N9 checks and the header), 8e43eda (the mini exam's door).
