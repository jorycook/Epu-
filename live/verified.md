
## summary
All three findings reproduce, the four «all is well» claims hold on the three builds I ran (one per shell), and I found one new low-severity fault plus a graver consequence of F1. Work ran 11:18 to 12:17 UTC. Nothing in /home/user/epu- or dist-land was changed (git status empty).

**Findings**
- **F1 confirmed.** An old tab of f8b610e or d0aaaa3 writes form 1 over the new build's form 2; 4f8da7e keeps off. My own run adds that a week test under way in the new tab is thrown away without a word (F1-b below).
- **F2 confirmed.** Low: the old build blames a good code; nothing is lost.
- **F3 confirmed in part.** It reproduces only on a learner put on the phone, not on one made by taps; I ran two builds.

**Claims** hold on f8b610e, d0aaaa3 and 4f8da7e, on learners I made by taps, with my own scripts:
- The new build opens on the old save.
- Nothing of the progress is lost.
- One store «epua:/:e94f449159» remains and the app opens with no connection.
- Opening writes nothing.

They also hold for a learner carried through three old builds, one above A1 by the placement check, one who closed inside the placement check, one with a passed target date, and a phone with only the save left. In hand-started Chromium the hand-over takes one opening (2.8 to 3.3 s) with no worker left waiting. I did not run 322ec06, a55427c, b15a8cb or 2d31297; those rest on the tester.

**New**
- **N1 (low).** A page reloaded about 1.76 to 1.79 s after the first opening can come out as the old index.html with the new build's files, and stays so until the next opening. From f8b610e that page runs the new build without its sound index and says «Este audio todavía no está grabado». From d0aaaa3 nothing wrong was met.
- **F1-b (medium).** Same cause as F1; see the finding.

**Different without harm**
- A reload at about 1.7 s can leave the whole old build on screen for that opening (d0aaaa3, 2 of 2 rounds); the next opening is new after 0.2 s.
- A week test or exam part left under way starts anew, as it does in the old builds.
- A cold start also sends the navigation to the network, but the page still comes from the old worker.

**Not said by the tester:** README.md line 266 («Every build published before this one wrote form 1 and keeps off a save of a higher form when it studies») is untrue of f8b610e and d0aaaa3.

**Rests on the tester only:** the /epu-/ folder path, standalone runs, slow or dropped line, the 404 month, cache variants, sitting.js, oldpage.js, ids.js.

Browsers: pw, bare, f1 and above ran under Playwright; raw, raw cold, reload and mixed ran in hand-started Chromium with DevTools on the page target only.

Everything is in /tmp/claude-0/s/063964463969/scratchpad/live/verify (scripts v.js, own.js, above.js, f1.js, mixed.js, rerun-tester.sh; outputs in out/); notes are in /tmp/claude-0/s/063964463969/scratchpad/live/VERIFY-NOTES.md.

## verdicts (3)

### verdicts[0]
**id:** F1
**verdict:** confirmed
**what_i_ran:** Read /tmp/claude-0/s/063964463969/scratchpad/live/scripts/tabs.js with lib.js and make-phone.js: it tests what the finding says, on learners made by taps in the old build, and I saw no failure of its own (it must run on port 8951, where those phones' storage lives). Re-ran it with outputs to verify/out/tester: `tabs.js d0aaaa3 old-first`, `tabs.js f8b610e old-first`, `tabs.js d0aaaa3 new-first`, `tabs.js 4f8da7e old-first` (logs verify/out/tester/run-tabs-*.log). Then my own /tmp/claude-0/s/063964463969/scratchpad/live/verify/f1.js (own helpers, own learner made by taps, worker kept, a week test under way in the new tab) on d0aaaa3, f8b610e and 4f8da7e (verify/out/<commit>-f1.json, verify/out/f1-<commit>.log). All under Playwright. Read the old source checks/d0aaaa3/epua-app_src_gn-app.js.
**what_i_saw:** Tester's script: exit 1, 1, 1, 0. On d0aaaa3 old-first the old tab wrote form 1 (1534 chars) 10 ms after the new tab's first form-2 save, with no tap; a «lo usé» tap in the old tab then wrote form 1 (1540) over form 2 (1729) and the new tab was put back on the week path. Lost: the day studied on 2026-12-22, a «lo usé» entry, and the voice setting. On 4f8da7e the old tab reads that a newer version exists and writes nothing. My script: d0aaaa3 exit 1 and f8b610e exit 1 (see F1-b), 4f8da7e exit 0. Cause in remember(): `var dirty = !same(now, was) || !wrote;`. The old tab stays old by the old build's own rule (restartIfUpdated: only on the week path or goal screen, and within 5 s only if untouched), not through a worker left waiting. 322ec06, a55427c and b15a8cb have a gn-app.js byte-identical to d0aaaa3's; I did not run them.
**severity_as_i_see_it:** Medium. When it happens the learner silently loses what the new tab did in that sitting; the older progress is not lost, because the old tab writes its own copy back. It is unlikely: it needs two live pages of the app in one browser, one still a build of 4 to 14 Nov, which means a phone that has not opened the app since before mid-November and a learner who touched the first tab within 5 s or left it in a lesson, then opened the app again in another tab. 2d31297 and 4f8da7e keep off. Whether an iPhone keeps such a background tab alive cannot be tested here.

### verdicts[1]
**id:** F2
**verdict:** confirmed
**what_i_ran:** Read /tmp/claude-0/s/063964463969/scratchpad/live/scripts/codes.js: it tests what it says, on the tester's tapped phones. Re-ran `codes.js d0aaaa3 strict` and `codes.js 4f8da7e strict` under Playwright (verify/out/tester/run-codes-*.log, verify/out/tester/<commit>-codes-strict.json). Read the refusing line in the old sources. I wrote no script of my own for this one.
**what_i_saw:** Exit 1 on both. Given a code made by the new build, the old build answers «Ese código no sirve: no cambió nada. Copialo de nuevo, entero, y pegalo acá.»; importProgress() returns false and nothing is stored. The other way round, the new build takes the old code whole (started, level, plan, cur, done, tests, exams, mistakes, set, typed, profile, exposure the same; nothing dropped; stored as form 2). Cause: `if (obj(from) && from.v === 1) return from;` (d0aaaa3 line 471, 4f8da7e line 660 of epua-app_src_gn-app.js).
**severity_as_i_see_it:** Low. Nothing is lost. The learner is told wrongly that the code is bad and is sent to copy it again, which cannot help; the cure (open the app once with a connection so it updates) is not said. It needs a phone still running an old page when the code arrives, and an old page lasts only until its next quiet moment online, so in practice a phone that is offline.

### verdicts[2]
**id:** F3
**verdict:** confirmed in part
**what_i_ran:** Read /tmp/claude-0/s/063964463969/scratchpad/live/scripts/rich.js. Re-ran `rich.js d0aaaa3 pace` and `rich.js 4f8da7e pace` under Playwright (verify/out/tester/run-rich-*.log, verify/out/tester/<commit>-rich-pace.json). Counted the written units in each build's assets/gn-course-a1.js. Compared with my own tapped learners (verify/out/d0aaaa3-pw.json).
**what_i_saw:** Exit 1 on both. d0aaaa3: the old build says «Vas al día» («Semana 4 de 8», complete) and the new build says «12 días atrás» («Semana 5 de 8»). 4f8da7e: «6 días atrás». The script does what it says, but its learner is put on the phone (a state written by the script, then re-saved by the old build), not made by taps; nobody has made such a learner by taps. On learners made by taps, both builds show the same count (mine on d0aaaa3: «37 días atrás» in both). The course grew from 4 written units of A1 in d0aaaa3 and 4f8da7e to 6 in the new build. I ran two of the builds and did not check the arithmetic of 12 and 6.
**severity_as_i_see_it:** Low. Nothing is lost and the count is true of the longer course. But it reaches the most diligent learner, the one who did all the old course had (reachable by taps in the five weeks 4f8da7e was live), who is told «N días atrás» on the day the new units arrive with no word that the course grew.

## claims_checked (7)

### claims_checked[0]
**claim:** The new build opens on every old save
**holds:** true
**how:** Held on the three builds I ran (f8b610e, d0aaaa3, 4f8da7e: one per shell); 322ec06, a55427c, b15a8cb and 2d31297 rest on the tester. `own.js pw <commit>` (Playwright, context kept open across the switch), on learners made by taps in the old build: after the switch the new build runs after 2.9 to 3.1 s in one opening, on the week path, with no error box and no console, page or HTTP error; 25, 26 and 26 claims, no FAIL (verify/out/<commit>-pw.json). Hand-started Chromium: `own.js raw <commit>` and `own.js raw <commit> cold` exit 0 on all three (verify/out/<commit>-raw.json, -raw-cold.json). Also exit 0: a learner carried f8b610e to d0aaaa3 to 4f8da7e (`own.js chain`: chain-pw.json, chain-raw-cold.json); `above.js level|placement|pastdate d0aaaa3` (d0aaaa3-above-*.json); `own.js bare <commit>` with only the save left (<commit>-bare.json).

### claims_checked[1]
**claim:** Nothing of the progress is lost
**holds:** true
**how:** Same runs and files. Opening leaves the stored text the old build's, to the letter. With the clock set to the same day, the new build shows the same sealed days, test result, notebook count, sessions, «N días atrás» and four areas as the old build. The first text the new build writes is form 2 with every old field value for value (only cur and set moved by the tap itself), plus course, used, sealed and runs. A practice left at its first step offers «Seguir con la práctica» and saved when finished; a level above A1, both plans and the placement result are kept. Apart, and no loss of the update: a week test left after 7 of 20 answers (4f8da7e) and an exam part answered but not handed in (f8b610e) start anew, because the old builds never stored them.

### claims_checked[2]
**claim:** The offline copy is replaced and the app opens offline after
**holds:** true
**how:** After the hand-over there is one store, «epua:/:e94f449159», with no file of the old build and none unknown (d0aaaa3: 20 new, 18 shared); the registration is active with nothing waiting or installing. With my server destroying every connection, the app opens on the week path and a day's page opens, with no write. Playwright: verify/out/<commit>-pw.json. Hand-started Chromium, one opening (2.8 to 2.9 s; cold start 3.1 to 3.3 s), no mixed load: verify/out/<commit>-raw.json and -raw-cold.json for d0aaaa3, 4f8da7e, f8b610e and the chain learner. Not tested: sound with no connection (sound files are stored only when first used).

### claims_checked[3]
**claim:** The new build never writes by being opened
**holds:** true
**how:** A spy on Storage.prototype.setItem, removeItem and clear for the save's key counted 0 writes on opening and after visiting the four tabs, and the stored text stayed the old build's to the letter (`own.js pw`, verify/out/<commit>-pw.json, on f8b610e, d0aaaa3, 4f8da7e and the chain learner). In hand-started Chromium the save is still the old build's to the letter after the hand-over and after the opening with no connection (verify/out/<commit>-raw.json). `own.js bare` and `above.js` also saw no write. The first write comes with the learner's first change; a tap on a day changes cur and set, and that write is form 2.

### claims_checked[4]
**claim:** The hand-over never shows a page made of two builds
**holds:** false
**how:** It holds for an opening left alone: in hand-started Chromium no load mixed old and new files on d0aaaa3, 4f8da7e, f8b610e or the chain learner, warm or cold (verify/out/<commit>-raw.json, -raw-cold.json). It does not hold when the page is reloaded as the new worker takes charge: `mixed.js d0aaaa3` gave the old index.html with the new build's files in 5 of 10 reloads between +1759 and +1785 ms (verify/out/d0aaaa3-mixed.json), and `mixed.js f8b610e` in 3 of 11 reloads between +1763 and +1777 ms (verify/out/f8b610e-mixed.json, -mixed-run3.json, -mixed-deep.json). See N1.

### claims_checked[5]
**claim:** 4f8da7e keeps off a save of a higher form (an old tab of it never writes over the new build's save)
**holds:** true
**how:** Tester's `tabs.js 4f8da7e old-first` exit 0 (verify/out/tester/run-tabs-4f8da7e-old-first.log): the old tab writes nothing. My `f1.js 4f8da7e` exit 0 (verify/out/4f8da7e-f1.json): the old tab wrote nothing and the new tab stayed in its week test with its runs kept. 2d31297, said to behave the same, was not run by me. The same claim is false for f8b610e and d0aaaa3 (F1).

### claims_checked[6]
**claim:** A learner who reloads by hand during the hand-over still gets the new build in that opening
**holds:** false
**how:** `own.js raw <commit> reload=<ms>` in hand-started Chromium. d0aaaa3: reload at 1500 ms gave the new build at 4466 ms, 1800 at 3008 ms, 2000 at 2916 ms; reload at 1700 ms (2 of 2 rounds) left the old build, whole, on screen for the 18 to 20 s watched, and the next opening ran the new build after 0.2 s with one store, nothing waiting, the save untouched and offline working (verify/out/d0aaaa3-rawreload1700.json, verify/out/raw-d0aaaa3-reload1700.log and -b.log). 4f8da7e: 1700 gave 3130 ms, 1750 gave 1991 ms. No hang in any round. The old-build-stays case harms no one; the mixed case is N1.

## new_findings (2)

### new_findings[0]
**id:** N1
**severity:** low
**builds:** Seen with harm on f8b610e. Seen without harm on d0aaaa3; 322ec06, a55427c and b15a8cb have the same index.html and gn-app.js byte for byte but were not run. 2d31297 and 4f8da7e have an index.html byte-identical to the new build's, so this mix cannot differ from the whole new build there (not run).
**what_the_learner_meets:** On the first opening after the new build is published, a learner who reloads the page about 1.76 to 1.79 s after opening can get the old build's page loaded with the new build's files. It does not restart itself and stays so until the app is opened again. From f8b610e the new build then runs without its sound index: the words lesson says its pairs have no sound yet, and the day's listening says «Este audio todavía no está grabado: leé lo que se dice y elegí tu respuesta.» with the answers open at once. On the whole new build, same learner and same walk, the words lesson says «Mirá cómo se escribe y escuchá la diferencia en cada par.» and the listening opens its answers only after the audio. So the learner is told wrongly and does a listening exercise by reading. Nothing is lost: there was no error box and no exception, the save written is a sound form 2, and the next opening is the whole new build. From d0aaaa3 the mixed page has the sound index and nothing wrong was met; it only lacks the new page's splash and its «No se pudo cargar…» notice, and keeps the old viewport.
**cause:** The old page restarts itself only when it hears `controllerchange` (restartIfUpdated, checks/d0aaaa3/epua-app_src_gn-app.js lines 605 to 716). On this machine the new worker takes charge about 1.77 s after the opening (sw.js asked at about 1.69 s). A load whose document the old worker answered just before that gets its scripts and styles from the new worker a moment later, never hears the event, and stays as loaded. f8b610e's index.html does not list assets/gn-sound-index.js (d0aaaa3's and the new one do), so the new gn-app.js runs with window.__gnSoundFiles undefined and treats every sound as not recorded. Not established: the exact order of worker events (no debugger on the workers, by the rule), and f8b610e's own restart code (I read d0aaaa3's). On a real phone the moment depends on the line and the width on the phone; I cannot say what Safari does.
**script:** `node /tmp/claude-0/s/063964463969/scratchpad/live/verify/mixed.js f8b610e 1768 1770 1772 1774 1766 1769 1771 1773 1775 1767` (hand-started Chromium, DevTools on the page target only; a fresh copy of my tapped learner verify/phones/f8b610e/profile for each moment). It exits 1 when a mixed page runs the new build without its sound index, shows an error box or throws; it exits 0 otherwise and prints how many mixed pages it met without harm. The window is tens of ms wide and moves from run to run, so an exit 0 means little unless many moments were tried. `DEEP=1` walks on to the day's listening; `CONTROL=1 DEEP=1` does the same walk with no reload.
**output:** verify/out/mixed-f8b610e-final.log: «reload at +1773 ms: all new», «reload at +1777 ms: MIXED; it runs Epu'ã 0.1 · 2026-12-22 · e94f44 on Install», «FAULT: the new build runs without its sound index», exit 1 (verify/out/f8b610e-mixed.json). verify/out/mixed-f8b610e-deep.log: reload at +1774 ms, old index.html plus 13 new files; globals {soundIndex: [gnSound], stuck: undefined}; listening answers «opened after 3 ms» (verify/out/f8b610e-mixed-deep.json). Control, verify/out/mixed-f8b610e-control.log: answers «opened after 18606 ms», «Ya podés elegir tu respuesta.» (verify/out/f8b610e-mixed-control.json). d0aaaa3, verify/out/mixed-d0aaaa3-final.log: exit 0, «mixed pages met without harm: 5 (at +1767, +1766, +1771, +1769, +1785 ms)» (verify/out/d0aaaa3-mixed.json).

### new_findings[1]
**id:** F1-b
**severity:** medium
**builds:** f8b610e and d0aaaa3 (both run). 322ec06, a55427c and b15a8cb have a gn-app.js byte-identical to d0aaaa3's; not run. Not 4f8da7e (run, keeps off); 2d31297 not run.
**what_the_learner_meets:** This is a graver consequence of F1 that the tester's run did not show; it has the same cause and one repair closes both. The learner has the new build in one tab and an old page of the app still alive in another. Their first tap on the week test in the new tab is undone: they are back on the week path and must tap again. After five answers, one tap in the old tab («lo usé») writes the old form over the save. The test under way and its clock are gone, the new tab is thrown from the test to the week path with no word, and the test page offers «Empezar la prueba» as if never begun.
**cause:** The old shells write their whole state as form 1 on the first save of a page's life even when nothing changed (`var dirty = !same(now, was) || !wrote;` in remember()), and again on any tap. They know nothing of the new build's fields (course, used, sealed, runs) and do not look at the form number of what they overwrite. The new tab then takes the form-1 text it hears as the truth and leaves the test. The old tab stays old by the old build's own rule: it restarts only on the week path or goal screen, and within 5 s of opening only if untouched.
**script:** `node /tmp/claude-0/s/063964463969/scratchpad/live/verify/f1.js d0aaaa3` (also f8b610e, 4f8da7e). Playwright, one context, two tabs, worker kept; the learner is made by taps in the old build by the script itself. It exits 1 when the old tab writes form 1 over form 2, 0 when it keeps off, 2 if the run stopped.
**output:** verify/out/f1-d0aaaa3.log: «B tapped the week test on the path: stored form 1 (325) … tab B on Main», «tab B was put off the week test page: tapping again», «B answered five questions of the week test: stored form 2 (924), runs {a1u01t: …}», «tab A, «lo usé» familia: it WROTE; stored form 2 -> 1; runs … -> undefined», «tab B after that: on Main (it was in the week test, five answered)», «the week test page in tab B now offers: Ñepyrũ · Empezar la prueba», then «FAULT: the old tab wrote form 1 over form 2 (2 time(s)); the week test under way in the new tab is gone from the screen», exit 1 (verify/out/d0aaaa3-f1.json). f8b610e: the same, exit 1 (verify/out/f8b610e-f1.json). 4f8da7e: «the old tab kept off», exit 0 (verify/out/4f8da7e-f1.json).

## not_tried_by_anyone (13)
- A real iPhone: Safari's seven-day limit on stored data, the Home Screen app's separate storage, Safari's own service worker timing, and whether a background tab is kept alive (F1's likelihood rests on that; N1's window too). None of this can be tested here.
- The real host: GitHub Pages and its CDN, with their own cache headers, their 404, and a phone that gets sw.js from one publication and files from the next while a publish is under way.
- My own checks under the folder path the site really has: all of mine ran at «/» on localhost:8953; the /epu-/ variant rests on the tester's runs.
- My own tools on 322ec06, a55427c, b15a8cb and 2d31297. The first three share d0aaaa3's gn-app.js and index.html byte for byte, but their course content differs.
- F3 on a learner made by taps: someone who really did every day of an old course, then meets the two new units.
- F1 between the installed app and a browser tab on Android, which share one storage; with two old tabs; and with an old tab left inside a lesson for hours.
- Storage full or refused at the moment of the first form-2 write (private browsing, quota): does the learner keep the form-1 save and get told?
- A mix inside the script list (an old course file with the new gn-app.js, say): not seen in about 25 reload rounds, but possible in principle; and the mixed page on a slow line or slow phone, where the window is at another moment and may be wider.
- Sound with no connection after the update: whether a sound heard under the old build is still there, and what an old page that stays on screen under the new worker gets when it asks for its sound files.
- A notebook entry or mistake that points at a question whose text changed between builds (a55427c's changed questions), opened in the new build.
- The estudio page (present from 322ec06 on): its stored recordings across the update.
- A phone whose clock or time zone changed between the last old sitting and the update (dates in the save later than today).
- A deep address opened on a phone with no worker (the host answers 404 and the builds have no 404.html of their own to send it back).
