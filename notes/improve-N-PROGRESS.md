# Group N: progress notes

Worktree /home/user/epu-iN, branch imp-N, made from epua-design at f9d98cc (3 December 2026, 22:35).
Build: `cd /home/user/epu-iN/epua-app && EPUA_OUT=dist-n EPUA_DOCS= node build.mjs` (3 seconds).
Scratch harness: /tmp/claude-0/s/063964463969/scratchpad/improve-N/try/lib.js (the surveyor's, pointed at dist-n, port 8949).

Resumed on 6 December 2026 (22:35 UTC) after the container was replaced: the worktree was as the first run left it
(no commit beyond f9d98cc, nothing modified), dist-n rebuilt (version 4ab2523c06), try/see1.js run: items 1 and 2
seen as the survey says (perDay 4 at +20, «8 unidades · 56 sesiones», «Vas al día · faltan 30 días» / «Rearmar mi plan»
with everything written done, A2 «Vas al día · faltan 90 días»).
Playwright: /opt/node-tools/node_modules (NODE_PATH), browsers in /opt/pw-browsers.
Readable copies of the boards (path data elided, line numbers kept): improve-N/skel/*.txt (skel.mjs makes them).

## State

- [x] 1 B1-1 the plan reckons with what is written: commit 53f84c0, pushed to epua-wip/imp (accepted). Part N of flows (46 checks then), A, B, W pass.
      Platform states added (a level written in part, made by route); ONLY=screens run started 23:00 on the item-1 build.
- [x] 2 B1-5 a level with nothing written: commit 2a507da, pushed. Progreso «En preparación» alone; Main draws no date chip.
- [x] 3 B4-1 the day page's minutes: engine C.dayMinutes / C.levelMinutes (table SECONDS), Today's kicker; flows N3 + R1 (seen failing on dist-n0, the build without it: «dayMinutes is not a function»), platform dayFits extended (not yet run).
- [x] 4 B1-2 «Minutos por día»: chips from C.levelMinutes(lv) + C.reviewMinutes(C.sittingSize({minutes})) («20/25/30 min»), heading «Minutos por día · lecciones y repaso» (219 of 350 design px, one line at every phone size: the stage is scaled whole). Flows N4 (8 checks seen failing before), part A tap changed in place (/Intenso\s*$/; part A not yet re-run), platform minutesFit on two goal states (not yet run).
- [x] 5 B1-4 Progreso's next step: commit b786e5a, pushed. Title in two halves held by no-break spaces (breaks after the comma), sub by a written week test still ahead; the column's gaps are flexible spacers (6 px, down to 3; 4 under the hero) because the card grew 16 px and the page had 3 to 6 px to spare behind the plan. Platform: WEAK state's words changed in place, GRAM state added (not yet run).
- [-] 6 B1-6 «unos» on Main: NOT BUILT, as the worklist says for this case. Measured (try/see6.js, design px, the same on every phone since the stage is scaled whole): the row's text column is 156 px; «Antes de empezar · unos 15 min» and «… unos 10 min» are 166.4 px, «… unos 5 min» 159.8 (today's «… 15 min» is 138.4); with «unos» the head would run 6 px under the chevron. The greeting alone would fit («Empezá por el repaso: 25 para repasar, unos 15 minutos.» stays on two lines, the callout stays 352 px: try/see6b.js), but the worklist says to leave Main as it is when the row does not fit.
- [x] 7 B3-1 the practice keeps its place: Drill keeps window.__gnDrillPlace = { owner: go, sid, ids, st } in componentDidUpdate while g < 2 and no «Decir» round; the constructor takes it (same owner, sid, ids; g < 2; no say note) or drops it; the last question drops it; Today's componentDidMount drops a place of another day (the worklist: «dropped when another day is opened»). Nothing saved. Flows N7 (14 checks): seen failing on the build without it (question 1 after the cross, then the part stops), 101 checks pass with it. Board tools clean, 436 holes.
- [x] 8 B3-2 the rule opens on its page: Today's CTA reads «Eku'ejey · Seguir con la regla» and opens page tp while g = 0 and tp > 0 (toRule saves nothing then); the card's head («Abrir la regla», toTeach) still saves tp 0 and opens the first form (the pages only turn forward: it is the way back to page 1). Flows N8 (10 checks): seen failing on the build without it (the button read «Empezar con la regla» after the cross; 104 passed, 2 failed), 111 pass with it. Platform state added (Today, tp=1), not yet run. Board tools clean, 436 holes.
- [x] 9 B3-3 the writing counter: Words keeps this.wBefore = min(knBase, the list's words no longer asked for) at its constructor and the counter reads (wBefore + qi + 1) / (wBefore + Q), drawn and named. Nothing saved changes (kn as before). Flows N9 (6 checks; 4 seen failing on the build without it: «1 / 3» for «2 / 4», on a study day, after a reload, with a word typed elsewhere, on the review day). Two existing checks pinned the old text and were changed in place: flows F («1 / 2» is now «3 / 4») and flows W7 («1 / N-2» is now «3 / N»). F, N, W together: 235 checks pass. Board tools clean, 436 holes.

## Decisions and why

- Item 1. The helper is gnCourse.written(lv, from) → { sessions, of, left, days, dayCount, units, unitCount, whole, none, part }; C.levels reads it.
  The plan (laid(settings) inside the engine) lays only written sessions when the level is written in part; unwritten ones after the last written.
  A level with nothing written is laid out as before (classic), there is nothing to reckon.
- Item 1, Progreso: «Al día con lo escrito» stands ALONE (no date beside it): with «faltan 30 días» the row is 217 px in 216, wraps, and the page ran 2 px past its floor.
- Item 1, Main, date past and everything written done: the chip says «al día» (aria «Estás al día con lo escrito. Cambiar el plan»); my wording, the worklist left it open. «al día con lo escrito» does not fit the header.
- Item 1, Goal for a level with NOTHING written: left as it was (the board already replaces the plan card by «Las lecciones de A2 están en preparación…» there).
- Item 1, existing checks changed in place: flows A step 3 («Entra todo…» or «Entra lo escrito…» by gnCourse.written('A1').whole); flows B own date (40 days → half the laid sessions + 7, so that «Tu plan pide 2 sesiones por día.» holds whatever is written); flows W and platform «twoADay» (count of the sessions the plan lays out).
- Tests' levels: PART = first max(2, W0-2) units written of U0; ONE = 2 of 3; WHOLE = the W0 whole units and no other; NONE = 0 of U0. All by page.route on assets/gn-course-a1.js (hook pages run no service worker).
- For the lead: when units 6-8 are published, a learner whose date held the 35 one a day is laid out again over 56 and may read «N días atrás» + «Rearmar mi plan».
- Item 2: Progreso chip «En preparación» (grey), no date, no offer; Main draws no date chip (sc-if hasLeft).
- Item 3 draft: ins/minutes.js (engine), try/mins.js (Node trial): every written day of A1 reckons 15 min today (mid 12.55 to 17.44 min), same with and without clip lengths; unwritten 0.
- Item 3: the words of a text are told by letters without a range of characters (a range or \uXXXX escapes would add two characters to the font subset: fonts.py reads the app's sources).
- Item 3: the app never holds an unwritten day open while another day is written (C.current), so «EN PREPARACIÓN» is reached in a level with nothing written; the check does that.
- Method for «see it fail»: hold/ keeps my versions, HEAD's files are put in place, built into epua-app/dist-n0, mine restored and dist-n rebuilt. Never stash.
- Item 4: a level with nothing written has no lessons to reckon, so its chips say the review alone («5 min», «10 min», «15 min»). To report as a doubt.
- Editing: use improve-N/ed.js (function replacer); String.replace with a text holding $' corrupted flows-test once (restored from git).
- Item 5: the bars' spoken label still says «Te falta N respuesta(s)» (the worklist: the bars must not change). To report.
- Item 7: the place ends where ANOTHER day's page opens (two lines in Today's componentDidMount, beside the say note's). Without them a look at another day's page would leave the place; the worklist asks for the drop. To report: removing those lines is all it takes if the lead prefers the place to outlive a look at another day.
- Item 7: my first verdict probe in N7 looked for a button whose text STARTS with «Siguiente»; the button reads «Upeigua · Siguiente». Corrected to «ends with».
- Item 8: after a reload, or a return through the week path, the rule still opens at its first form: Main's open(s) saves tp 0 whenever a session is picked, also the same one. Keeping tp there is NOT safe: a sealed day looked at again moves the same pointer (its rule paged to 2 leaves tp 1 while cur is the day not begun), and there is no saved field that says whose page tp is. Today may trust tp because every way into a day's page from outside the day sets it to 0 (Main, Progress, Review's way on; checked in f9d98cc and 872e705 too). To report.
- Item 5: five areas (a week test with «Sonido y letra» questions) with «Rearmar mi plan» ran 24 px past the floor before this group and runs 22 px past it now; no written week test holds such a question. To report.

## The last build and its suites (7 December 2026, 00:47 to about 02:20 UTC)

Build: dist-n, version 5e86baddd2, made from the tree of ff47999 (967ab90 changed a check file only).
- Platform test, whole (PLATFORM_OUT=improve-N/platform): PASS, 13 warnings, all of the tree's own kinds (the same kinds and counts as on the item-1 build: Hablar and Escribir decorations, inline targets, keyboard keys, 27 Spanish strings quoting Guarani, 42 aria-labels, 1 Guarani word broken, 4 states without an h1). Log: try/platform-final.log.
- Flows test, whole, first run: 909 passed, 2 failed: part I3's «Te quedan 48 de 56 sesiones» and «Te quedan 54 de 56 sesiones» pinned the count item 1 changed (the screen says «27 de 35» and «33 de 35»). Changed in place (the count read from gnCourse.written), commit 967ab90; part I alone: 109 pass. Whole run again: try/flows-final2.log.
- App check (EPUA_TESTDIR=dist-test-n PORT=8941): APP CHECK PASS. Log: try/app-check-final.log.
- Sound test (PORT=8942): all checks passed (100). Log: try/sound-final.log.

Existing checks changed in place, all told: flows A step 3 (the plan note), flows A's tap on «45 min» (now «Intenso»), flows B's own date, flows W and platform twoADay (the count of sessions laid out), flows R1 (kicker «HOY» or «SIGUIENTE», with minutes), platform dayFits (the kicker's minutes), platform's weak-area state's words, flows F («1 / 2» is «3 / 4»), flows W7 («1 / N-2» is «3 / N»), flows I3 twice (the sessions left, read from the course).
- Flows test, whole, second run (after 967ab90): FLOWS TEST PASS, 911 checks passed, 0 failed. Log: try/flows-final2.log.
- Part N on a build of the tree the branch started from (f9d98cc, exported to a scratch folder and built there; the worktree was not touched): 20 passed, 43 failed, the part stopping at N3 where the engine has no dayMinutes. Log: try/flows-N-base.log.
- Last commit 5c57ad8 (README wrapped; no change to the build: version 5e86baddd2 again). Pushed to epua-wip/imp, accepted (the remote ref equals HEAD).
