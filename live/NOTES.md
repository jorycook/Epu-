# Update from the builds that really went live (4-18 Nov) to the build about to be published — running notes

Started 22 Dec 2026, 10:00 UTC. Everything is under /tmp/claude-0/s/063964463969/scratchpad/live (scripts/, out/, phones/).
Nothing in /home/user/epu- is changed.

## Tools (scripts/lib.js)
- startServer(): node server on port 8951, folder switched with setDir('<commit>'|'new'|'empty'); serves as Pages does
  (Cache-Control max-age=600 on everything, ETag + Last-Modified, 304 on If-None-Match, 404 html for unknown paths;
  none of the builds has a 404.html). Every request is logged with the folder it was answered from.
- The phone: a persistent Chromium profile (phones/<commit>/...) = stored data + service worker + HTTP cache.
  390x844, iPhone user agent, touch. Address used everywhere: http://localhost:8951/?sw (the worker registers on
  localhost only with ?sw). Save key: epua.v1:/
- The learner's clock: Date is moved for the page (shiftClock) so that the old build is used on days when it was live
  (BUILDS[commit].day and the day after); the new build is opened on the real date (22 Dec 2026).
- Learner by taps (firstRun, dayOne, dayTwoBegun, weekTest, review, usedIt, examPartOne): the taps of each commit's own
  check/flows-test.js part A (the same in all seven: checked by diff of partA/partA4..A8 between f8b610e, d0aaaa3, 4f8da7e).

## Read in the sources before running anything
- Small shell (<= d0aaaa3): remember() reads what is stored with checked() when another tab saved (there !== lastSaved),
  keeps only the 15 fields and inside `done` only g ks kw k r, and writes '{"v":1' + fields. importProgress() takes a
  code only if from.v === 1.
- New shell: SAVE_V 2; textOf writes {"v":2,"course":{..},"born"?,fields...}; a save of a lower form found where the tab
  last read/wrote form 2 is "another progress" (gone() -> replaced(): the tab ends and opens again on what is stored).

## 10:07-10:22 the seven tapped learners (scripts/make-phone.js <commit>; logs/make-<commit>.log; out/<commit>-old.json)
- One learner per build, made only by taps in that build, clock moved to a day when the build was live
  (f8b610e 5+6 Nov, 322ec06 9+10 Nov, a55427c 10+11, b15a8cb 10+11, d0aaaa3 12+13, 2d31297 17+18, 4f8da7e 18+19 Nov):
  day 1: install page -> goal (2 reasons, work, places, levels, target in 3 months, 45 min) -> day 1 whole and sealed
  (drill item 1 wrong, exam item 2 wrong, 4 words written, listening) -> day 2's reading answered wrong -> week test 18/20.
  day 2: notebook review of the 5 entries (one wrong again) -> «lo usé» familia -> level exam part 1 handed in (2 of 3),
  sitting put aside.
- The phone (profile) is kept in phones/<commit>/profile; every test works on a copy.
- Seen: all seven write {"v":1,... 15 fields} (2d31297/4f8da7e + seen, seenLate, voice); 4f8da7e also keeps a second
  localStorage key epua.v1:/.browser (a time). The old build opened TODAY (22 Dec) changes nothing by opening; looking at
  a day's page rewrites the save (cur -> null, exams.A1 loses p2Read:false/prev:null, gains comprension:false, again:false).
- The taps are the same for all seven (no step failed in any build: grep "FAILED|NOT " logs/make-*.log is empty).

## Scripts written (not all run yet)
- scripts/update-pw.js <commit> [home] [nocache]  heads 1,2 and a Playwright pass of 3 -> out/<commit>-update-pw.json
- scripts/update-raw.js <commit> [home] [nocache] [slow=ms] [lesson] [reload] [empty]  head 3 in a hand-started Chromium
  (DevTools on the page only) -> out/<commit>...-update-raw.json/.log
- scripts/tabs.js <commit> old-first|new-first [inlesson]  head 4 -> out/<commit>-tabs-<order>.json
- scripts/codes.js <commit>  head 5 -> out/<commit>-codes.json

## 10:22 first results, d0aaaa3 (tapped learner)
- scripts/ids.js (static, out/ids.json): no question id of any of the seven old courses is missing from the new course
  (103 questions in f8b610e/322ec06, 379 in the other five, 563 in the new one) -> no notebook entry can be dropped for
  a question that is gone. (a55427c: 14 questions have another answer index or number of options now.)
- update-pw.js d0aaaa3 (logs/pw-d0aaaa3.log, out/d0aaaa3-update-pw.json): opens on Main 3 s after the switch, one opening;
  stored text to the letter the old one until a day's page is opened (that writes form 2: cur); new build reads all 15
  fields the same but exams.A1 (p2Read:false and prev:null gone, comprension:false, again:false added: the old build
  does the same to its own save); adds seen [], seenLate true, voice true, used (from exposure), sealed null, runs {}.
  Screens old(today) vs new(today): same stamps, week, days left, notebook 5 due/5 in it, week test 18 of 20 and areas,
  levels 2 de 56, exam sitting "EN CURSO Pasaron más de 7 días … vuelve a empezar" in BOTH builds.
  My first "OFFLINE" finding there was the test's fault (the rule's button has another label once the rule is begun): fixed.
- update-raw.js d0aaaa3 (hand-started Chromium; logs/raw-d0aaaa3.log): old page up at 0.2 s, newer worker found at 1.69 s,
  in charge at 1.76 s, the page restarts at once, new build on Main at 2.99 s; 1 opening. One store, 0 old files.
  Offline (server closed): Main, the rule of day 2 opens.

## 10:28 heads 1-3 on all seven (tapped learners), both browsers: all exit 0
- update-pw.js <commit> (Playwright, max-age=600): logs/pw-<commit>.log, out/<commit>-update-pw.json — all seven exit 0.
- update-raw.js <commit> (hand-started full Chromium, DevTools on the page only): logs/raw-<commit>.log,
  out/<commit>-update-raw.json/.log — all seven exit 0. ONE opening; the new build on Main 2.92-3.05 s after the switch
  (f8b610e 2953 ms, 322ec06 2924, a55427c 3022, b15a8cb 2977, d0aaaa3 2988, 2d31297 3047, 4f8da7e 2993): old page up at
  0.2 s from the old store, sw.js asked ~1.65 s, new worker in charge ~1.75 s, the old page restarts itself at once.
  One store epua:/:e94f449159, 0 old files, 0 unknown; no page ran files of both builds; offline Main + the rule of day 2.
- HTTP cache: the hand-started full Chromium does NOT take over the headless shell's HTTP cache (its requests are
  unconditional) -> the «warm HTTP cache» condition rests on the Playwright runs: there the requests of the install are
  conditional (stale copies: 304/200), and for b15a8cb (learner made 9 min before, copies still fresh) the worker got the
  OLD files from the browser's cache, saw the hash was wrong and fetched 11 files again under ?v=<hash> (cache: reload):
  store judged new 22, old 0 (out/b15a8cb-update-pw.json). update-raw.js has a `shell` flag (headless shell started by
  hand with Playwright's switches, out/playwright-cmdline.txt) to repeat that without the debugger on workers.
- Old workers (all three shells) answer from the store first, then the network: with the site empty they keep serving.

## 10:29 head 5, d0aaaa3 (scripts/codes.js, out/d0aaaa3-codes.json): exit 0
- old code (2018 chars; the old build leaves out plans {}, tp 0, placement null) pasted on the new build's goal screen:
  taken whole, stored form 2 with course and born; nothing dropped.
- the new build's code (form 2) pasted into d0aaaa3: «Ese código no sirve: no cambió nada. Copialo de nuevo, entero, y
  pegalo acá.»; importProgress() false; nothing stored. (The code IS whole; the old build cannot read form 2.)

## 10:32 head 4, d0aaaa3, old tab first (scripts/tabs.js d0aaaa3 old-first, out/d0aaaa3-tabs-old-first.json): FINDING
- the old tab stands on the week path; the new tab turns the voice off: it writes form 2 (voice false); 11 ms later the
  OLD tab writes form 1 over it WITHOUT ANY TAP (old shell: storage event -> catchUp -> remember(), and `!wrote` makes
  the first remember() of a tab write). The new tab finds a lower form where its save was, ends and opens again on the
  week path: the switch is on again; NO notice (Shell.dc.html has notices only for later/stuck/refused/pasted/week).
- later a «lo usé» tap in the old tab writes form 1 again (1540 chars): gone course, seen, seenLate, voice, used, sealed,
  runs; the new tab, which stood in the practice of day 2's rule, is on the week path again, no notice.
- at the end (new tab used again): form 2, seen [] (the day with study of today no longer counted), used.log rebuilt
  from exposure (the November entry gone), voice on.

## 10:38 heads 4 and 5 across the shells
- codes.js (out/<commit>-codes.json) on ALL SEVEN, exit 0: the new build takes each old build's code whole (nothing
  dropped; it stores form 2 with course and born); each of the seven old builds answers the new build's code with
  «Ese código no sirve: no cambió nada. Copialo de nuevo, entero, y pegalo acá.», stores nothing (shell C too).
  `codes.js <commit> strict` exits 1 on that sentence (it blames a code that is whole).
- tabs.js old-first: f8b610e (shell A) = d0aaaa3 (shell B): FINDING TABS-LOST (old tab writes form 1 13 ms / 11 ms after
  the new tab's first save, with no tap; and again at its own tap). 2d31297 and 4f8da7e (shell C): the old tab shows
  «Hay una versión más nueva de la app. Tu progreso lo guardó esa versión. Cerrá la app y abrila de nuevo: lo que hagas
  ahora no se guarda.», writes nothing; the new tab keeps its place; nothing lost (exit 0). The old tab's Progreso does
  show its chip pressed and «3 días con estudio» from memory; it had said that nothing is saved.
- tabs.js new-first: d0aaaa3: the old page opened anew does not write by opening; its «lo usé» tap writes form 1 over
  form 2 (voice false -> gone, seen -> gone, used -> gone, course -> gone); the new tab is thrown from its practice to
  the week path, no notice; at the end voice on again, seen []. 4f8da7e: the old page says «Hay una versión más
  nueva…», writes nothing; nothing lost.
- The tab tests clear the worker and open without ?sw (each tab runs the folder's build). `tabs.js <commit> old-first sw`
  keeps the worker (as on the site): to run.
- update-raw.js d0aaaa3 lesson (hand-started): the learner taps day 2 at 0.8 s; the newer worker takes charge at 1.78 s;
  the old page stays (not on a quiet screen), opens the rule with no error and loads no file (shell B loads everything
  at start); back on the week path it restarts itself: new build at 6.9 s. No page with files of both builds.

## 10:43 variants of the hand-over, head 1 without the offline copy, head 6, the richer learner
- update-raw.js <commit> lesson (hand-started; d0aaaa3, 4f8da7e): exit 0 both. 4f8da7e like d0aaaa3: worker changes at
  1.8 s while the learner is on day 2's page; the old page stays, opens the rule, loads no file then; back on the week
  path it restarts: new build at 7.0 s. (Not tried: an old page of shell C asking for a sound file of ANOTHER unit while
  the new worker is in charge: it would get the new build's file.)
- update-raw.js <commit> slow=900 (every answer 0.9 s late; hand-started; d0aaaa3, 4f8da7e): exit 0 both. The newer
  worker is found at 2.6 s and takes charge at 13.4 s (d0aaaa3) / 6.3 s (4f8da7e): past the 5 s in which an old page
  restarts itself -> the old page STAYS on the week path (30 s watched), the store is already the new one; the second
  opening runs the new build (0.26 s). So: fast line 1 opening ~3 s; slow line 2 openings (or a return to the week path).
- update-raw.js <commit> empty (d0aaaa3, 4f8da7e): with 404 for everything the old build opens from its store, worker
  and store stay (sw.js 404), save untouched; then the new build in one opening, 3.0 s. exit 0.
- bare.js <commit> (Playwright; nothing on the phone but localStorage) on ALL SEVEN: exit 0. Install page first (a new
  tab), then Main; stored text untouched; own install: one store, 38 files, all the new build's; opens offline.
- update-pw.js <commit> home (navigator.standalone true; browser-made learner's phone; d0aaaa3, 4f8da7e, f8b610e):
  exit 0: the old build opens straight on Main (no install page), the new build likewise 2.9-3.0 s after the switch.
- rich.js <commit> (STATE PUT ON THE PHONE, read and saved again by the old build after a «lo usé» tap; no worker):
  d0aaaa3 24 days/4 tests/379 notebook entries/79 words; 4f8da7e the same; f8b610e 6 days/1 test/103 entries/18 words.
  The new build reads every one of them the same (0 read differently), opens on Main, writes form 2 whole.
  Differences seen: (a) «Para repasar hoy»: d0aaaa3 345 -> new 16, f8b610e 94 -> 16 (the new engine sizes a day's
  review: C.sittingSize; shell C already did: 4f8da7e 16 -> 16); the notebook holds the same number in both.
  (b) a learner who had done ALL the old course: old «Semana 4 de 8 … SEMANA 4 · COMPLETA … Vas al día», new «Semana 5
  de 8 … HOY · 3 LECCIONES … 12 días atrás» (f8b610e: «Semana 1 COMPLETA, Vas al día» -> «Semana 2, 40 días atrás»):
  the course went on, the plan's dates did not move. (The first rich.js counted (a) as a finding: corrected.)

## 10:47 with the worker; the sitting in course; warm HTTP cache without the debugger
- tabs.js f8b610e old-first sw (worker kept, ?sw, max-age=600; Playwright): the second tab restarts itself into the new
  build while its install page is up; the OLD tab (open > 5 s) stays old on the week path under the new worker; then
  the same as without the worker: +0 new tab form 2 voice false | +12 ms OLD tab form 1 (no tap) | … TABS-LOST.
  (First try for d0aaaa3/4f8da7e failed by the test's fault: the script tapped «Seguir en el navegador» at once, and an
  old page that was tapped does not restart itself; it now waits 4 s on the install page as a person would. Re-queued.)
- sitting.js <commit> (the phone's clock one day after the tapped learner's exam sitting began; no worker): f8b610e,
  d0aaaa3, 4f8da7e exit 0: old and new build both «EN CURSO 1 de 5 partes entregadas. Seguí hasta el <día>. Seguir con
  la parte 2»; going on opens the exam's page with part 1 «entregada»; nothing stored differently.
- make-phone.js d0aaaa3 home short (learner made with navigator.standalone true from the first page: goal + day 1) then,
  2 min later, update-raw.js d0aaaa3 homephone shell (headless shell started by hand, no debugger on workers, the HTTP
  cache of that visit still fresh): old build straight on Main; ONE opening, new build at 2905 ms; of 25 requests 10
  were second fetches under ?v=<hash> (the worker had got the old copy from the browser's cache and refused it);
  store new 20 + same 18, old 0; no page with both builds' files; offline Main + rule. exit 0.
- lib.js server: st.cut (drop the connection after n files); update-raw.js cut=<n>: queued.

## 10:50 more results
- out/weektest-score.json (from the saved texts): the week test's page shows «18 / 20» in every old build today and in
  the new build, all seven. (update-pw.js first read «14» for the five small shells: its regex had caught the time used,
  «0:14 de 20:00»; corrected in the script; the saved factsOld.weekTest.score of those five runs is that wrong reading.)
- update-raw.js 4f8da7e homephone shell: old build straight on Main; 1 opening, 3033 ms; 14 requests, 13 of them second
  fetches under ?v=<hash> (warm HTTP cache refused by the worker); store new 13 + same 25, old 0. exit 0.
- update-raw.js d0aaaa3 nocache / 4f8da7e nocache (hand-started, Cache-Control: no-cache): 1 opening, 3029 / 3011 ms,
  same store, same pages: nothing that depends on the cache header.
- rich.js on ALL SEVEN (state put on the phone, re-saved by the old build after a tap): 0 read differently everywhere;
  first change writes form 2 with every day, test, notebook entry and word. The plan line: old «Vas al día» (all the old
  course done) -> new «40 días atrás» f8b610e, «36» 322ec06, «14» a55427c, «14» b15a8cb, «12» d0aaaa3, «7» 2d31297,
  «6» 4f8da7e. `rich.js <commit> pace` exits 1 on that (out/<commit>-rich-pace.json).
- gn-app.js is one file, byte for byte, in 322ec06, a55427c, b15a8cb, d0aaaa3 (sha256 36388fc73026…, 38449 bytes);
  f8b610e e807054fef94 (37858); 2d31297 0cbe5fe6de7e (80895); 4f8da7e 1131cf5cc188 (82119). screens.js and gn-course.js
  differ between them, so the tab test is queued for the other three of shell B too.
- codes.js d0aaaa3 strict: exit 1 (OLD-BLAMES-NEW-CODE), out/d0aaaa3-codes-strict.json.
- summary.js [brief]: reads out/*.json and prints per build what each script established (out/summary.json).

## 10:57 chains 5 and 6 read
- tabs.js old-first on 322ec06, a55427c, b15a8cb (the three other builds of shell B): exit 1, TABS-LOST, the same as
  d0aaaa3 and f8b610e: the old tab writes form 1 over the new tab's first save after 11 / 14 / 13 ms with no tap; its
  «lo usé» tap writes form 1 again; the new tab is on the week path, no notice (flags all false).
  => F1 is now SHOWN on all five builds f8b610e, 322ec06, a55427c, b15a8cb, d0aaaa3 (out/<c>-tabs-old-first.json).
- tabs.js d0aaaa3 old-first sw (worker kept, max-age=600): exit 1, the same (12 ms). The second tab restarts itself into
  the new build on its install page; the old tab (open 6.5 s) stays old under the new worker and store.
- tabs.js 4f8da7e old-first sw, 2d31297 new-first: exit 0; the old tab says «Hay una versión más nueva … lo que hagas
  ahora no se guarda», writes nothing.
- tabs.js d0aaaa3 old-first inlesson (first try): the old tab left INSIDE a lesson (Teach) does not write when the new
  tab saves (0 writes in 7 s) and the new tab keeps its place. The script then could not tap the old tab's nav from
  inside the lesson (test fault). Script changed: the old tab now leaves the lesson («Cerrar la lección», «Volver al
  camino…») and the write on its arrival on the week path is recorded. Re-run queued (chain 8), also for 4f8da7e.
- update-pw.js <c> home on 322ec06, a55427c, b15a8cb, 2d31297: exit 0 (now all seven): old build straight on Main, the
  new build on Main 3 s after the switch, one store, offline Main + rule.
- update-raw.js d0aaaa3 shell / 4f8da7e shell (headless shell started by hand, the phone's HTTP cache 'stale', i.e. the
  tapped learner's visit older than 600 s): one opening, 2955 / 2960 ms; 38 req (25 conditional, 14 x 304) / 14 req
  (14 conditional, 0 x 304); store new only + shared; exit 0.
- update-raw.js d0aaaa3 cut=12 (connection drops after 12 files of opening 1): the old page stays on Main, no error,
  save untouched, TWO stores for the moment (old whole + new unfinished, never used); opening 2: new build 3.0 s after
  that opening began; one store, old 0. exit 0.
- update-raw.js 4f8da7e cut=12: the install needs only 13 files from the line here, so it was whole before the cut; the
  requests without answer were a sound file outside the install (stored when first used). The script called that
  CUT-BROKEN by a wrong rule (it expected the old build); rule corrected; re-run + cut=5 queued (chain 7).
- sitting.js on 322ec06, a55427c, b15a8cb, 2d31297: exit 0 (now all seven): the sitting in course reads the same and
  goes on in the new build.
- update-raw.js f8b610e lesson / 2d31297 lesson: exit 0: learner in a lesson when the worker changes -> the old page
  stays, new build on return to the week path (6973 / 7042 ms). (Now one build of each shell + d0aaaa3 + 4f8da7e.)
- codes.js f8b610e strict / 4f8da7e strict / d0aaaa3 strict: exit 1 OLD-BLAMES-NEW-CODE (one build of each shell).
- lib.js: folder-path mode added (EPUA_PREFIX=/epu-/ EPUA_OUT=… EPUA_PHONES=…): the site served under a folder as a
  project site of Pages stands; default (root) unchanged. Queued in chain 7 for d0aaaa3 and 4f8da7e:
  make-phone.js, update-pw.js, update-raw.js -> logs/prefix-*.log, out/prefix/*.

## 11:01 folder path, dropped connection
- update-raw.js 4f8da7e cut=12 (rule corrected): exit 0; new build at 3032 ms; the files without answer were a sound
  file outside the install (store 12 new + 25 shared = 37; the sound is stored when first used).
- update-raw.js 4f8da7e cut=5: exit 0; the install is cut short: the old page stays on Main, no error, save untouched,
  two stores for the moment; opening 2 runs the new build (3.1 s into that opening); one store, old 0.
- UNDER THE FOLDER PATH /epu-/ (as a project site of Pages stands), d0aaaa3, a learner tapped there anew
  (logs/prefix-make-d0aaaa3.log, out/prefix/d0aaaa3-old.json):
  update-pw.js (Playwright): exit 0. Key `epua.v1:/epu-/`; store `epua:/epu-/:dded30a2dc` -> one store
  `epua:/epu-/:e94f449159`; new build on Main 3 s after the switch; stored text to the letter; first change form 2,
  nothing dropped; offline Main + rule. (out/prefix/d0aaaa3-update-pw.json)
  update-raw.js (hand-started): exit 0. One opening, 2979 ms; store new 20 + shared 18, old 0.
  (out/prefix/d0aaaa3-update-raw.json)
  All seven shells and the new one name the key `'epua.v1:' + location.pathname.replace(/[^/]*$/, '')` and the worker's
  home `new URL('./', self.location.href).pathname` (read in builds/*/assets/gn-app.js, builds/*/sw.js, dist-land).
- The new shell reads the same second key as shell C (`KEY + '.browser'`, src/gn-app.js line 1723).
- STILL RUNNING at 11:01: the same under /epu-/ for 4f8da7e; rich.js <c> pace for d0aaaa3, 4f8da7e, f8b610e;
  tabs.js d0aaaa3 / 4f8da7e old-first inlesson (re-run with the lesson left by its own buttons).

## 11:13 last results (work stops here: the 100 minutes end at about 11:40)
- UNDER THE FOLDER PATH /epu-/, 4f8da7e (learner tapped there anew): update-pw.js exit 0 (keys `epua.v1:/epu-/` and
  `epua.v1:/epu-/.browser`, store `epua:/epu-/:4825426a30` -> one store `epua:/epu-/:e94f449159`, new build 3.1 s after
  the switch, text to the letter, first change form 2, nothing dropped); update-raw.js exit 0 (one opening, 3014 ms).
  Outputs out/prefix/4f8da7e-update-pw.json, out/prefix/4f8da7e-update-raw.json; logs/prefix-*.log.
- rich.js <c> pace (d0aaaa3, 4f8da7e, f8b610e): exit 1 RICH-BEHIND: old build today «Vas al día» (its week path
  «Semana 4 de 8, COMPLETA»; f8b610e «Semana 1 de 8, COMPLETA»), new build today «12 / 6 / 40 días atrás».
  out/<c>-rich-pace.json. (This is the lead's pending group P; reported as a low finding, rests on the put-on learner.)
- tabs.js d0aaaa3 old-first inlesson (re-run): exit 1 TABS-LOST. The old tab INSIDE a lesson writes nothing while the
  new tab saves (4 saves); leaving the lesson for the week path writes nothing either (it had written before in this
  page life, so the «first write of a page's life» does not come); its «lo usé» tap then writes form 1 over form 2:
  course, seen, seenLate, voice (false), used, sealed, runs gone; the new tab is thrown from its practice to the week
  path with no notice; at the end voice on again, seen [], the November «lo usé» entry gone.
- tabs.js 4f8da7e old-first inlesson (re-run, script now reads what the old tab says when back on the week path):
  exit 0: back on the week path the old tab reads «Hay una versión más nueva de la app … lo que hagas ahora no se
  guarda», writes nothing; nothing lost. (In the lesson itself it had said nothing.)
- NEW SCRIPT oldpage.js <commit> [tabsfirst] (Playwright, worker kept, max-age=600): an old page that lives on under
  the new worker and the new store. 4f8da7e, d0aaaa3 (both orders), f8b610e (tabsfirst): exit 0 all five runs.
  The old page goes through day 2, its rule, an example heard, the lesson closed / the tabs Cuaderno, Examen, Progreso
  with no error box, no console/page/request problem, and BECOMES THE NEW BUILD the moment it is back on the week path.
  Files it takes meanwhile: none, except 4f8da7e on the Examen tab: `assets/gn-sound-a1-x.js` of the NEW build (the
  exam's sound, made again on 17 Nov: same clip names a1x.4, a1x.5, same lengths and cues as in 2d31297/4f8da7e).
  out/<c>-oldpage[-tabsfirst].json.
- /home/user/epu-: `git status --porcelain` empty, HEAD 7852e24 (09:54 UTC, before this work began). Nothing of mine
  is running (pgrep).

## FINDINGS (final)
- F1 medium, builds f8b610e 322ec06 a55427c b15a8cb d0aaaa3: an old tab writes form 1 over the new build's save
  (tabs.js <c> old-first: exit 1 on all five; new-first on f8b610e, d0aaaa3; with the worker on f8b610e, d0aaaa3;
  inlesson on d0aaaa3). 2d31297 and 4f8da7e keep off and say so (exit 0).
- F2 low, all seven: the old build answers the new build's code «Ese código no sirve … Copialo de nuevo, entero»
  (codes.js <c> strict: exit 1 on f8b610e, d0aaaa3, 4f8da7e; the same sentence recorded in out/<c>-codes.json of all).
- F3 low, all seven (put-on learner): «Vas al día» -> «N días atrás» (rich.js <c> pace).

## NOT TRIED
- a real iPhone (seven-day limit, Home Screen app's own storage, its worker timing); real Pages/CDN;
- a week test, mini exam or words lesson under way in the new tab when an old tab writes (runs, kq/kc/kn/km);
- the old tab going on INSIDE its lesson and saving there (only leaving it and tapping «lo usé» was run);
- head 4 and 5 under the folder path; head 4 with the worker on 322ec06, a55427c, b15a8cb, 2d31297;
- a learner with a placement result, a second level's plan, or a week test left half done in the old build;
- the exam's listening part played in an old 4f8da7e page under the new worker;
- warm-HTTP-cache hand-over in the hand-started browser for builds other than d0aaaa3 and 4f8da7e;
- update-raw.js `reload` (a learner who reloads by hand during the hand-over).
