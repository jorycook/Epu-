# gate-seams: notes (independent tester, lens: the seams, by taps)

Started 2026-12-03. Repo /home/user/epu- at fe29d8f (working tree has uncommitted edits to check/*.js by someone else; not mine).
Nothing is written under the repository. Everything is here.

## Harness (done, proven)
- lib.js: one server (127.0.0.1, port 0) whose folder can be swapped (site.dir), Playwright Chromium 390x844 isMobile hasTouch dsf 1,
  taps for a whole day (grammar, «Decir», words with «¿Te acordás?», writing pad, skill). report() -> exit 1 on a failing check.
- engine.js: the course engine in a Node vm (for reading content: sayings, mission, ruleOf).
- old/872e705/docs = the published build before the two groups (unit 5 in). old/8a9117c/docs = units 1-4.
- smoke.js: a1u01d1 sealed by taps in 60 s; save: done.a1u01d1 = {g:3,say:1,kq:8,kc:8,ks:1,kn:4,kw:1,k:1,r:1}, doneMore = {say:1,kn:4}, sealed {id,on}.

## Read so far
README, BRIEF-core, gn-app.js (whole), gn-course.js (ruleOf, sayings, mission, current, handlers), Words, Today, Main, Drill logic,
flows-test helpers + A4, H, Y4. say-list.js output: a1u05d4 has ONE «Decir» phrase (an answer, not a question), every other day 3.

## Candidates (to be turned into failing scripts or dropped)
A. Week path callout with the mission's row (+54): not in tools/smoke-boards.mjs's reckoning; measure in the browser.
B. a1u05d4: «Decir» round of one phrase; mission = same phrase.
C. kq/kc/km not in LATER: older build's save drops them -> lesson left in the round starts over (is anything read WRONGLY?).
D. Mission row «Una frase del día 6» while the path shows another week.

## Log
- seam 3 (callout + mission row): callout-scan.js at 390x844 and 375x667, 140 states each (units 1-5, each next day/test/after-test, review due 0/3, 1 or 2+ sessions a day): every OPEN callout names every day, nothing cut, between arrows and floor, doors 44 px. Only the path's END card (unit 5 whole, mini exam 1 open, mission row) names none of days 1-6 (documented fallback 'names those it has room for'; without the mission row it names 1-3 of them). Not a finding. Candidate A dropped.
- seams 1+7 by taps (words-seam.js study|review|typed): ALL RIGHT. Study day left in round (kq3 kc2 km1) reopens at Palabra 4 de 8; left in writing after 2/4 (kn2, doneMore kn2) reopens at 1 / 2; sealed page '4 escritas y 3 frases dichas'. Review day: Decir round Frase 1 de 3, round left/reopened, writing asks its 4 again, left after 2 -> kn 2 -> reopens 1 / 2 -> kn 4, '4 escritas'. Day 5 with angirũ typed on day 2: 1 / 3, kn 3, '3 escritas'. Every word typed before: no writing, kn absent, recap says nothing of escritas. Decir skipped: no 'frases dichas'.
- seam 6 by taps (sealed-seam.js): ALL RIGHT. Same day looked at again from stamp: still HOY · DÍA COMPLETO + MISIÓN DE HOY; looking writes only cur/tp/set (+ key order). Next day: DÍA SELLADO, En este día, MISIÓN DEL DÍA 1 with Lo usé open; Lo usé then -> 1 entry dated that day with s; not offered again (stamp or map); sealed never rewritten; seen not grown. Mission row gone once marked. NOTE (E only, not seam): with no profile the mission's place is 'otro', which has no chip on Progreso -> a mistaken «Lo usé» cannot be taken back anywhere.
- seam 2 by taps (oldbuild.js round|review; one server, folder swapped new -> 872e705 -> new, service workers blocked):
  * older build drops kq/kc/km/kn/say inside done, carries doneMore/used/sealed beside. say + kn come home. kq/kc/km lost = the
    round's place only; with ks written by the older build the round is skipped; nothing else reads them. LATER as it is: right.
  * review day left in writing (kn 2), older build writes one word, new build reopens at 1 / 2: right.
  * FINDING (low) F-oldbuild-kn: lesson left in the round on new; older build does the scene and writes 1 of 4 words; new build
    writes the other 3 -> sealed page says «Hoy: 2 formas, 8 palabras, 3 escritas y 3 frases dichas.» with 4 words in typed.
    Script: oldbuild.js round (exits 1).
- seam 5 by reading (content/a1/parts/u05-*.json, all 68 grammar questions against their pages): every `point` names the page that
  answers the question. Two arguable but defensible: a1u05d1.c1 (aike -> p1 while aike is listed on p2's row), a1u05d5.d4
  (Mávapepa…? -> p1 while Mávapepa is on p2). No `mission` field in unit 5 (all picked by rule). build-course.mjs checks shape and
  existence only (point is "pN"/a point id/"none"; mission is a clip key of a teach example of the unit, one speaker's single line).
- unit5-say.js (Node): exits 1. a1u05d4 «Preguntar dónde está y cuándo» has ONE phrase to say, «Che róga opyta Itauguápe.» =
  «Mi casa queda en Itauguá.», which is also its mission; no question among its phrases. Every other written day has 3.
  Unit 5 missions: d1 «Aipota ka'ay.», d2 «Ára ha ára apu'ã ha akay'u.», d3 «Asaje apytu'u peteĩ aravo.», d5 «Aipytyvõ che sýpe.»,
  d6 «Naikotevẽi mba'eve.». Other missions naming a place/people: a1u03d6 «Reikuaápa Ypakarai?», a1u04d2 «Che angirũnguéra Paraguaigua.»
- smoke-mission.mjs (Node; the repository's own week-path reckoning, tools/smoke-boards.mjs, with E's mission row added: sealed =
  the day before, today; used empty): exits 1. «104 of 1432 states leave a day without its name» (A1 4, A2 12, B1 0, B2 4, C1 24,
  C2 60). A1: «A1 unit 5, the week whole: no name for day 6» (4 states): callout top 80 h 324 «SIGUIENTE · SEMANA 6»
  «Día 1 · Decir qué vas a hacer: akarúta», rows for days 2-5, labels 1 and 7, mission «Una frase del día 6». Reachable only
  once unit 6 is written (today the path's end card shows instead). The repository's check says ok (1628 states) because it never
  reckons the row. runs/smoke-mission.txt.
- Suites with a cold eye, by mutants (mut/<name> = dist-land with one string replaced; runmut.sh <mutant> <PART> runs the COPY of
  flows-test.js in suite/check so its screenshots stay in scratch):
  * base R: 49 passed. kn-no-base R: PASSES (R2's «words written counted by the lesson» is one sitting). later-no-kn R: fails R2, R9.
  * kn-no-base W: fails W7 (review day). kn-no-slice W: fails W7. mission-no-height W: PASSES (W2 never has the mission's row).
  * 22:32 chain cut short (runs/SKIPALL) to free the browser for the tap scripts; the lean list goes to chain2.sh later.
- Prepared, to run one at a time: progreso-seam.js (sheets|tabs|notebook), rule-seam.js, d4-say.js, mission-week.js, relook.js.

## Second run, started 2026-12-06 22:35 UTC (the first was cut short on 12-03 22:37)
- Repo is now at f9d98cc (two commits later: the checks' midnight wait / late-typeface lines; docs/ rebuilt). project/, epua-app/src,
  content/, tools/, brief/ are unchanged since fe29d8f, and epua-app/dist-land is byte for byte docs/ at HEAD (diff -rq: nothing).
  So everything measured on 12-03 still stands for the build under test. suite/check is a copy of the OLD flows-test.js: refresh it.
- smoke.js again: a1u01d1 sealed by taps in 60 s, save as before. The harness holds.
- seam 4 by taps (progreso-seam.js sheets, 390x844 and 375x667; runs/progreso-sheets*.txt): ALL RIGHT. Chips, map door and
  «Acerca de» in view, 44 px; both sheets hold the focus, the back is inert, Tab never reaches behind, the system's back closes
  each and gives the focus back to its door; the erase question steps back to «Acerca de»; a sealed day opened from the map says
  «DÍA SELLADO» / «MISIÓN DEL DÍA 3» and moves neither cur, sealed nor used; back leads to that day's week (no callout, no mission
  row); «Hoy» returns to week 2 with «Misión de hoy Una frase del día 2».
- progreso-seam.js notebook: «Mis palabras» / «Reglas» / «Errores» and the save are back to the letter after erase and «Deshacer»
  (the one failing line was my own regex, /Semana 2/ for «SEMANA 2»; fixed; to re-run).
- progreso-seam.js tabs (runs/progreso-tabs.txt, exit 1): [map] a tab with the map open goes to the goal screen after an erase,
  nothing inert left: right. [day] FAILS, see the finding below.
- FINDING (medium, certain) F-erase-tab: erase-tab.js (runs/erase-tab.txt, exit 1, 3 checks fail; its one-tab control passes).
  Tab B stands on «Semana 2 · Día 2 HOY · DÍA COMPLETO» (opened from the level's map). Tab A: Progreso > Acerca de > «Sí, borrar
  todo» -> «Progreso borrado». Tab B: «Lo usé» -> «¡Iporã! Lo usaste: Ñande jakaru ko ka'aru. Quedó anotado: esta semana 3, en
  total 3.» The save after that tap: started false, plan null, done {}, used.log = [familia 12-06, whatsapp 12-05 a1u02d1,
  whatsapp 12-06 a1u02d2]. After a new start by taps Progreso reads «Hoy usé el guaraní esta semana 3 · en total 3» with «familia»
  and «WhatsApp» lit. Cause: gn-app.js replay() puts this tab's WHOLE used log (also typed, seen) onto the other tab's save;
  catchUp() only runs on the QUIET screens (Main, Goal, Notebook, ExamTab, Progress, Levels), so a tab left on a day page keeps the
  erased learner. Also: tab A still offers «Deshacer», which puts the old save back to the letter (B's later «Lo usé» is lost).
  The suites' second-tab erase checks (Y, R4d) only stand on quiet screens.
- rule-seam.js first run: 68 "BAD" were the script's own (a build question needs «Comprobar»; the way on reads «Oĩma · Listo»).
  Fixed (rule-one.js shows one question); second run in the background at 390x844 then 375x667 (runs/rule-seam-390.txt, -375.txt).
- rule-seam.js (fixed) at 390x844 and 375x667: ALL RIGHT. Each of unit 5's 68 grammar questions as today's one mistake, answered
  wrong in the review: «Ver la regla: <form>» names and opens the page its `point` names, «¿Algo raro? Avisar» and the way on
  («Oĩma · Listo») stand in view with it, 44 px, «Volver al repaso» gives the verdict back. (The mistake is seeded through the
  hook; the rest is taps.) runs/rule-seam-390.txt, runs/rule-seam-375.txt.
- unit5-say.js and smoke-mission.mjs run again on the current build: both still exit 1 (runs/unit5-say.txt, runs/smoke-mission.txt).
- Suites read cold (no run): nothing in flows-test reads `kn` or «N escritas» after a STUDY day's writing left part way and
  reopened (R2 is one sitting, W7 is the review day, F never reads kn). To confirm: mutant kn-no-base-study against F.
  platform-test's fullest callout (long titles, two a day, a review waiting) never has the mission's row; its mission-row states
  never have long titles.
- 22:56 chain3.sh started in the background (one browser at a time): erase-tab-taps, d4-say, mission-week, relook, relook on the
  mutant reseal-on-look, progreso-seam notebook, erase-tab2, oldbuild round; then the mutants (runs/chain3.log):
  kn-no-base-study F, mission-no-height Y/R, reseal-on-look W/Y/R, later-no-say R, later-not-back R, sealed-always-today Y,
  mission-row-stays Y, mission-offered-again Y. `touch runs/STOPCHAIN` stops it before the next mutant.
- erase-tab-taps.js (EVERYTHING by taps from the app's first screen; runs/erase-tab-taps.txt): exit 1, 3 checks fail.
  Tab B: first screens, voice off by its switch, day 1 done and sealed, Progreso «familia» + «calle» («esta semana 2 · en total
  2»), map > day 1 again («HOY · DÍA COMPLETO», «Lo usé» open). Tab A: «Sí, borrar todo» > «Progreso borrado» (save: fresh start).
  Tab B: «Lo usé» > «¡Iporã! Lo usaste: Jajotopáta ko ka'aru. Quedó anotado: esta semana 3, en total 3.» Save: started false,
  plan null, done {}, typed [], seen [], sealed null, used.log = [familia, calle, familia+a1u01d1]. New start by taps in B:
  Progreso «Hoy usé el guaraní esta semana 3 · en total 3», chips «familia» and «calle» lit (a fresh start says «Hoy usé el
  guaraní» with no count, no chip). This is F-erase-tab with nothing seeded.
- d4-say.js (unit 5 day 4 by taps; runs/d4-say.txt): exit 1. The round: «Decir · Frase 1 de 1» «Mi casa queda en Itauguá.»;
  said: «Che róga opyta Itauguápe.»; sealed: «Hoy: 2 formas, 8 palabras, 4 escritas y 1 frase dicha.» «MISIÓN DE HOY Mandá algo
  en guaraní por WhatsApp. Por ejemplo: Che róga opyta Itauguápe. Mi casa queda en Itauguá.» The round of one phrase works (saved
  say 1; the page counts «1 frase dicha»): what fails is the content under E's rule (one phrase, no question, a named town).
- mission-week.js (runs/mission-week.txt): exit 1 on ONE check (wording). Day 6 of week 1 sealed today and the week test taken
  today: on week 2's path the row reads «Misión de hoy Una frase del día 6» while that path shows its own «Día 6 Repaso de la
  semana» (not done); only its accessible name says «… del día 6 de la semana 1. Abrir ese día». Everything else right: the arrow
  to week 1 has no callout and no row; «Hoy» brings week 2 and the row back; the row opens week 1's day 6 («HOY · DÍA COMPLETO»,
  «MISIÓN DE HOY») without moving the day picked; back from it the path shows week 1 (as after any sealed day looked at).
- STOPCHAIN set at 22:58 so that the chain stops before the mutants (say-later.js to run first).
- progreso-seam.js notebook re-run (regex fixed): all checks passed (runs/progreso-notebook.txt).
- relook.js first run "failed" on my own step (a sealed day's page has no «Al examen»: after the round the drill leads back to
  the day's page). Fixed; re-run queued in chain4 (with the mutant reseal-on-look after it).
- erase-tab2.js (all taps; runs/erase-tab2.txt): exit 1. Tab B in day 1's writing step, 2 of 4 words written (grammar done,
  say 1); tab A erases; tab B writes «pyhareve» -> the save: started false, plan null, done {"a1u01d1":{"g":3,"say":1,"kq":8,
  "kc":8,"ks":1,"kn":3}}, typed ["Mba'éichapa?","Jajotopáta","pyhareve"]. So the erased learner's two words and the day's steps
  are written back too. Tab B's first screen then opens on step 3 «Jehupytyrã · Meta» (Goal: `known` = any day in done), not on
  «¿Para qué querés aprender guaraní?». (The script's last step, the notebook after a new start, stopped on my helper; fixed, to
  re-run.) Same cause as F-erase-tab: replay() adds the tab's WHOLE typed list / its whole day entry / its whole log.
- Seam 5, cold: in a scratch copy of tools/ + content/ (bc/), three points of a1u05d1 set to wrong pages (drill[0] -> a1u05d5.p2,
  drill[1] -> a1u01d2.p1, compare check -> p2): `node tools/build-course.mjs --check` says «Content checks passed.», exit 0
  (runs/bc-wrong-points.txt). And W's hand list of questions and pages (flows-test.js PAGES, 21 questions) has none of unit 5.
  So nothing but a reader stands behind unit 5's 68 points (read on 12-03: all right).
- oldbuild.js round again on the current build: exit 1 as on 12-03: «Hoy: 2 formas, 8 palabras, 3 escritas y 3 frases dichas.»
  (kn 3, typed 4) (runs/oldbuild-round.txt).
- Suites read cold, more:
  * Y4 «a day sealed by taps (what the day came to, counted from the course)»: the check itself writes say 1 and kn = the spell
    list's length into the save (done[R.id] = {g:3,k:1,say:1,kn:R.spell}); only the reading is tapped; «N escritas» is compared
    with the course's list. It cannot fail on what the words lesson saves (kn-no-base passes Y).
  * F (a lesson left after two of four words, reopened): after the last two words it reads kw and typed.length, never kn.
  * R9 «a save that an older build wrote last»: the older build is played by editing the stored text (the later steps dropped
    from `done`); no older build runs, so what it writes meanwhile (a word typed without kn) is not there.
  * Y / R4d «the progress erased … a second tab»: the second tab stands on Main / Progreso / Cuaderno / Examen only.
  * W «a sealed day looked at again … moves nothing»: compares cur, done, peek; never `sealed` or `used`; no lesson done again.
  * platform-test: Today «sealed today, <day>» expects «MISIÓN DE HOY» only where the engine gives a mission (d.mission ?
    'MISIÓN DE HOY' : '¡Día N completo!'); Main's mission-row states measure the callout's floor and top (gapFits), not the
    days' names; the states with every day named (W2, platform «days named in the callout») never have the row.
- relook.js rewritten: day 1 is now done and sealed BY TAPS first (the hand-written `typed` list of the old seed was wrong: the
  lesson asked for two words again, my error). chain5: relook, relook on mutant, erase-tab2 again, then the mutants.
- say-later.js (taps): ALL RIGHT. The «Decir» round left («Ahora no puedo hablar · Saltar»), the words lesson left in «¿Te
  acordás?» after 3 (one missed: kq 3, kc 2, km 1), the app closed and opened: the day's page still offers «Antes, decilo vos»;
  it opens the drill at «Frase 1 de 3»; say 1 saved, the words lesson's place untouched; after the exam the words lesson reopens
  at «Palabra 4 de 8»; sealed: «Hoy: 2 formas, 8 palabras, 4 escritas y 3 frases dichas.», done {g3,kq8,kc7,km1,say1,ks1,kn4,
  kw1,k1,r1} (runs/say-later.txt).
- GATE_DIR=mut/kn-no-base-study node words-seam.js study (runs/words-study-mut.txt): my script FAILS on that break, as it should:
  «Hoy: 2 formas, 8 palabras, 2 escritas y 3 frases dichas.» with kn 2 and four words typed. (On the build it passes.)
- relook.js (rewritten, all by taps after the seeded plan; runs/relook.txt): ALL RIGHT. Day 1 sealed today by taps; the next
  day it is opened from its stamp («DÍA SELLADO», «MISIÓN DEL DÍA 1») and its three lessons are done again: the grammar pages,
  the comparison, the questions and the «Decir» round (asked again: «Frase 1 de 3»; the drill then leads back to the day's page,
  a sealed day has no «Al examen»), the words lesson (no «¿Te acordás?», «Todo escrito», no word asked again), the listening.
  `sealed` keeps its date, the steps are as they were (kn 4), the page still says «DÍA SELLADO» / «En este día: …» / «MISIÓN DEL
  DÍA 1», the day picked does not move, the path has no «Misión de hoy» row. `seen` gains the new day (a lesson was studied).
- weak-check.sh <mutant> <PART…>: makes the broken copy, runs the part(s) of a scratch copy of check/flows-test.js against it,
  exits 1 when the suite does not notice. (Do not run it while a chain uses mut/.)
- 23:05 chain6 queued after chain5's tap scripts: mutants kn-no-base-study F; mission-row-stays Y, R, W; reseal-on-look W, Y, R;
  mission-no-height Y, R; later-no-say R; later-not-back R; sealed-always-today Y; mission-offered-again Y (runs/chain6.log).
  By reading, Y4's «on a later day the week path names no mission (none was sealed that day)» comes after «Lo usé» was tapped:
  the row is gone because the mission is done, whatever the date.
- relook.js against mut/reseal-on-look (runs/relook-mut.txt): 4 checks FAIL, as they should («HOY · DÍA COMPLETO», sealed on the
  new date, «Misión de hoy» back on the path): the script catches that break.
- erase-tab2.js re-run (runs/erase-tab2.txt): exit 1 on its two checks (the two words and the day's steps written back). The new
  start in that tab opens on step 3 («Jehupytyrã · Meta»); «Mis palabras» then shows no word (it lists sealed days' words only).
- FINDING, same cause, no erase: takeback-tab.js (all taps; runs/takeback-tab.txt): exit 1, 3 checks. Tab A: day 1 sealed,
  Progreso «calle» marked («esta semana 1 · en total 1»). Tab B: the week path, the mission's row, the sealed day («Lo usé»
  open). Tab A: «calle» tapped again (taken back; the log is empty). Tab B: «Lo usé» -> «¡Iporã! Lo usaste: Jajotopáta ko
  ka'aru. Quedó anotado: esta semana 2, en total 2.»; save used.log = [calle, familia+a1u01d1]. Tab A, Progreso again: «Hoy usé
  el guaraní esta semana 2 · en total 2», «familia» and «calle» lit. So replay()'s `used` branch brings back whatever the other
  tab removed, not only after an erase.
- 23:09 chain7: the mutants (runs/chain7.log).
- Mutants, chain7 (each line: the copy broken, the part of flows-test run against it, the result):
  * kn-no-base-study F: 7 passed, 0 failed -> NOT noticed.
  * mission-row-stays Y: 92 passed; R: 49 passed; W: 113 passed -> NOT noticed by any of the three.
  * reseal-on-look W: 113 passed -> not noticed by W (Y, R running).
  runmut2.sh now starts a part at once when midnight is 5-15 minutes away (the suite would wait for it).
- Wrappers for the fixer: weak-mission-row-later-day.sh, weak-kn-two-sittings.sh, weak-reseal-on-look.sh, weak-callout-row.sh
  (each: weak-check.sh <mutant> <parts>; exit 1 when the suite does not notice).
  * reseal-on-look Y: 92 passed; R: 49 passed (W: 113 passed) -> NOT noticed by any of the three: no check does a lesson of a
    sealed day again, and W's «moves nothing» never compares `sealed`. (relook.js catches it: 4 checks fail on that copy.)
- chain8 queued after kn-no-base-study W: kn-no-base-study R, Y; later-no-say R; later-not-back R. Not run (caught, by reading
  Y4's lines 2499, 2526, 2535): sealed-always-today, mission-offered-again.
  * mission-no-height Y: 92 passed; R: 49 passed (W: 113 passed on 12-03) -> NOT noticed by any of the three (platform-test's
    Main states with the row measure the callout's floor: not run here).
- Mutants, chain8 (runs/chain8.log):
  * kn-no-base-study W: 113 passed; R: 49 passed; Y: 92 passed (F: 7 passed) -> NOT noticed by any of the four: no check of
    flows-test reads `kn` or «N escritas» after a STUDY day's writing left part way and reopened (words-seam.js study catches it).
  * later-no-say R: NOTICED (R9: 4 checks fail, «the round said and the words written are saved twice …» first).
  * later-not-back R: NOTICED (R9: 3 checks fail, «read back from a save that an older build wrote last … still shows «Decir,
    hecho»» first). So the LATER / doneMore pair is held by R9 in both directions (with the older build played by hand).
- 23:57 row-later-day.js written: day 1 sealed by taps (mission NOT marked), the row on the path that day, the next day no row.
  weak-mission-row-later-day.sh now (1) makes the copy with the date test removed, (2) shows by row-later-day.js that the copy is
  broken in just that way, (3) runs Y, R, W of the suite against it and prints the suite's own line for the check. weak-check.sh
  takes SHOW="<words of a check>" for that.
- chain9 (runs/chain9.log; starts at 00:01 on 12-07 so that nothing straddles midnight): row-later-day on the build, the
  wrapper end to end, then every finding's script once more on the new date (a Monday).

## 2026-12-07 (after midnight)
- row-later-day.js on the build (runs/row-later-day.txt): all right. Day 1 sealed by taps, mission open: that day the path carries
  «Misión de hoy Una frase del día 1»; the next day no row.
- weak-mission-row-later-day.sh END TO END (runs/weak-mission-row-later-day.txt, 11.7 min): exit 1.
  * the copy with the date test removed, by taps (runs/row-later-day-mut.txt): the next day the path still carries «Misión de
    hoy Una frase del día 1» (aria «Misión de hoy: usar con alguien una frase del día 1. Abrir ese día») with used.log empty.
  * the suite against that copy: Y 92 passed, 0 failed, its own line «ok   on a later day the week path names no mission (none
    was sealed that day)»; R 49 passed; W 113 passed. FINDING (low, certain): that Y4 check passes for another reason (it
    looks after «Lo usé» was tapped, l.2495 -> l.2520).
- Two more unlisted seams prepared (chain10): marks.js (D's language marks on E's new texts: the «Decir» round, the mission,
  «¡Iporã! Lo usaste»), code-seam.js (the progress code offered by E's erase carries what both groups save: erase, paste,
  compare field by field). By reading: Today.dc.html l.179/193 and Drill.dc.html l.127/147 carry lang="gn"; the code is the save
  itself (exportProgress: every FIELD that holds something), read back through start()'s checks. The suite's own check («the
  code copied before erasing brings the progress back», Y) compares the number of days, typed, used.log.length and the goal's
  answers only: not the days' steps, `sealed` or doneMore.
- chain9, every finding's script once more on 12-07 (a Monday): all exit 1 on the same checks as on 12-06
  (runs/*-1207.txt): erase-tab-taps (3), takeback-tab (3), erase-tab2 (2), d4-say (3), mission-week (1), oldbuild round (1),
  smoke-mission (104 of 1432), unit5-say (3).
- marks.js (runs/marks.txt): ALL RIGHT. The «Decir» round's prompt is Spanish and its phrase lang="gn"; the round's last page
  marks each phrase said; the sealed day's mission phrase is gn and its gloss Spanish; «¡Iporã!» and the phrase in «Lo usaste: …»
  are gn, the count Spanish.
- code-seam.js (runs/code-seam.txt): ALL RIGHT (first run "failed" on my own comparison: the reader writes a day's steps in
  its own key order; compared by value now). By taps from the first screen: day 1 sealed (one word missed in the round: kq 8,
  kc 7, km 1; say 1; kn 4), «calle» marked, day 2 begun the same day (round left, words lesson left after three); the code
  offered by the erase («Listo, ya está copiado.», 786 characters), «Sí, borrar todo», notice closed, «Pegá tu progreso»,
  «Usar este progreso»: every field of the save has the same values as before the erase (done with all its steps, doneMore,
  used, sealed, typed, seen, cur); the path still names the mission, the day reads «HOY · DÍA COMPLETO» «Hoy: 2 formas, 8
  palabras, 4 escritas y 3 frases dichas.», Progreso «esta semana 1 · en total 1», day 2 offers «Antes, decilo vos» and reopens
  at «Palabra 4 de 8».
- Other processes seen on the machine at 00:23 (`node ../check/flows-test.js dist-k` with its browser): not mine, left alone.

## FINAL LIST (returned)
Findings (each script exits 1 on the build under test, f9d98cc / epua-app/dist-land):
 1. medium, certain  erase-tab-taps.js (+ takeback-tab.js, erase-tab2.js)  what one tab takes away comes back from a second tab
    left on a day's page or in a lesson (a «lo usé» mark taken back; everything after «Sí, borrar todo»).
 2. low, certain     d4-say.js (+ unit5-say.js)   unit 5 day 4: one phrase to say, no question, mission «Che róga opyta Itauguápe.»
 3. low, certain     mission-week.js              the mission's row on another week's path does not say which week's day it means.
 4. low, certain     oldbuild.js                  a word the older build wrote mid-lesson is not counted: «3 escritas» of 4.
 5. low, likely      smoke-mission.mjs            the names' reckoning never has the mission's row: with it 104 of 1432 states lose a name.
 6. low, certain     weak-mission-row-later-day.sh  Y4's «on a later day the week path names no mission» passes for another reason.
Weak checks, found right, not tested: as in the returned answer.
