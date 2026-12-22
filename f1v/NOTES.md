# NOTES (independent tester, repair c56a51a)

Started 2026-12-22T14:52:31 UTC

## Setup
- Copied /tmp/claude-0/s/063964463969/scratchpad/f1/t/lib.js to t/lib.js (read first; it writes no save by hand).
- Env for every run: EPUA_NEW=/home/user/epu-/epua-app/dist-land EPUA_OUT=<f1v>/out EPUA_PHONES=<f1v>/phones PORT=8951
- Read the repair (git show c56a51a -- epua-app/src/gn-app.js) and the old build's remember()/replay()/storage listener (builds/d0aaaa3/assets/gn-app.js).

## E0 probe (t/e0-probe.js d0aaaa3) — out/e0-d0aaaa3.log
- old d0aaaa3 page knows every session id (a1u05d1, a1u05t, a1u06t are sessions) but no item of units 5/6; no C.mini.
- the old page writes form 1 once at its first remember() (a tab tapped), so a page that was used does NOT write by itself on hearing.
- new build: weeks 2+ locked for this learner (days and week test «bloqueada»), mini exam 1 «Después de la semana 4»: units 5/6 cannot be reached by taps without four weeks of lessons.
- new build writes `exposure` never; its chips are today's log entries (`used.log`).

## S1 (t/s1.js <commit> <lesson|progreso|cuaderno>) — out/s1-*.log, out/s1-*.json
cmd: EPUA_NEW=/home/user/epu-/epua-app/dist-land PORT=8951 node t/s1.js d0aaaa3 lesson
- d0aaaa3 lesson: 20 ok, 1 "failed" that is my own script's doing (N3 tapped «familia», which the old page had marked the same day: the log then has familia twice for the week; see finding on the chips).
  New tab stayed on Words while the old page went through the rule of day 2 (3 saves in form 1); wrote nothing by hearing; third word stored form 2 with g3 say1 kq7 kc6 kn3 km1 kb1, 7 typed, voice false, seen today; notice shown on the week path, covers no control, closes; reopened with no new tab alive: nothing written, notice shown, code whole.
- d0aaaa3 progreso: 23 ok, 0 failed. «calle» marked in the new tab first and then in the old page: once in the log. A new sitting of the level exam with part 1 handed in survived the old page's next saves.
- the week-1 test of the profile's learner is taken and cannot be taken again (WeekTest page offers only «Ver errores»): the test-under-way part needs another learner (S2).
- f8b610e cuaderno (old page reviewing its notebook, 5 answers = 5 saves): 23 ok, 0 failed. The old page's review results (step/due/last) are in what the new build holds; new tab stayed in Words / LevelExam.

## S3 (t/s3.js <commit> ab|c) — out/s3-*.log
- a (d0aaaa3): code with LESS done pasted in the old page (taps: Pegar un progreso / textarea / Usar este progreso): new tab left Words, on the week path of the pasted progress, no «versión vieja» notice, voice on again (as before the repair). HOLDS.
- b in that run is not valid as a test of "whole": it ran after the paste (the stored save was then another progress than the copy). To redo in a clean phone (s3b).
  Seen there all the same: after a paste in the old page the copy stays the REPLACED progress (stale copy) -> hypothesis X: a code with MORE done pasted in the old page "goes on" from the copy and is merged with the replaced progress. To test (s3x).
- c (d0aaaa3): an old page left UNTOUCHED on the week path (it never wrote), the new tab's first save is an ERASE: the old page writes the fresh start in form 1 by itself (194 chars), the new tab takes that for another progress, and «Progreso borrado … Deshacer» is NOT on the screen (checked 1 s and 2.5 s after the tap). The way back is offered again only when the app is opened again (reload): then «Deshacer» brings the progress back. FINDING candidate (compare with docs/).

## S2 (t/s2.js <commit> <progreso|main>) — out/s2-*.log
cmd: EPUA_NEW=/home/user/epu-/epua-app/dist-land PORT=8951 node t/s2.js d0aaaa3 main
- learner made by taps in d0aaaa3 (first run), old page left untouched on the week path; new tab: week test begun, 5 answers.
- the untouched old page did not write by itself here (0 writes while the new tab saved 6 times).
- old page marks «familia» (form 1 stored): new tab stays in its test, writes nothing, holds the run at question 5; sixth answer stores form 2 with run at 6 and its clock (left 1194).
- second new tab: nothing written at opening or by its four tabs; notice shown on the week path, covers no control.
- test tab hidden/shown: still in test; finished: 17/20 stored in form 2, three notebook entries, voice off kept.
- TAPS AT THE SAME MOMENT (Promise.all of two real taps): old page wrote at t, new tab at t+1 ms: the old page's mark («calle», later «WhatsApp») is LOST (the new tab had not seen it and wrote its own save over it). To compare with two new tabs alone (C7).
- ORDER old -> new of one place in one week: the old page marked «familia»; the new tab shows «familia» free (its chips are today's entries) and "esta semana" counts it; tapped there it is in the log twice (familia@2026-12-21 from the old page's week chips + familia@2026-12-22) -> «esta semana 3» for two places. (new -> old order counts once: s1 progreso run.)
- note: held.voice undefined == on (the code leaves out defaults): the two "FAIL round" lines are my script's, not the app's.

## S3b (t/s3b.js <commit> b|d|x) — out/s3b-*.log
cmd: EPUA_NEW=/home/user/epu-/epua-app/dist-land PORT=8951 node t/s3b.js d0aaaa3 b   (then d, x)
- b (clean phone, stored = form 1 the old page wrote over this build's): erase -> «Progreso borrado … Deshacer» offered, covers nothing -> «Deshacer»: WHOLE progress stored in form 2 + copy (voice off, rule of day 2 with say, both places once), week path. Old page marks again (form 1) -> paste in new tab -> «Progreso reemplazado» (no «versión vieja») -> «Deshacer»: whole in form 2 + copy. 8 ok / 0 failed. C3 second half HOLDS.
  (after each «Deshacer» the week path shows «Una versión vieja guardó tu progreso»: this tab did read one.)
- d (untouched old page; the new tab's first save is a PASTE of the progress's own code): the old page wrote form 1 by itself (1534); «Progreso reemplazado … Deshacer» still offered; «Deshacer» stores the save as it was to the letter. ok.
- x (a code with MORE done pasted in the OLD page): new tab erased + started again by taps (S2: rule of day 1 with one drill mistake a1u01d1.d3, voice off, «calle»); old page pasted L's code (day 1 whole, test, 5 notebook entries). RESULT: the new tab did NOT end (stayed on Today of S2's day 1) and holds L + S2's leftovers: voice off, calle@2026-12-22, notebook entry a1u01d1.d3, say:1, seen today. FINDING (another progress is taken for the same one when it has at least the copy's first steps and week tests).
- s3 c with EPUA_NEW=/home/user/epu-/docs (the build before the repair): the same loss of the «Deshacer» notice after an erase that an untouched old page hears -> not a regression of c56a51a; the repair does not cover it.

## S5 (t/s5.js d0aaaa3) — out/s5-d0aaaa3.log  (the copy and filler keys written BY HAND in the lines marked so; saves by taps)
- copy missing / not JSON: no crash, opens on the week path, nothing written; the learner has the form-1 save as the old page wrote it: voice ON again (was off), no day with study, log = only the old page's week chips (the new build's «calle» of today gone). Next change: form 2 + copy again.
- copy = ANOTHER learner's form-2 save (the learner of run s2): no crash; but the learner then holds a MIX: the other's voice setting (off), day with study, «lo usé» log, and the other's notebook entries a1u01t.10, a1u01t.2 in the notebook; notice «Una versión vieja guardó tu progreso · Acá no se perdió nada»; the next change stores the mix in form 2 for good.
- copy impossible to store (5.2 M chars of filler; room for the save to grow, none for a copy): the save is written (form 2), the copy is tried and taken away, no crash. A save of the old page after that: the new tab is thrown from Progreso to the week path and holds the form-1 save plainly (voice on again, log = week chips only): the behaviour of before the repair. With room again: form 2 + copy.
- x2 (rerun of s3b x): on the week path the new tab says «Una versión vieja guardó tu progreso · Acá no se perdió nada» after the more-done paste; its next change stores the mix in form 2 under the replaced progress's mark (notebook with a1u01d1.d3 of the replaced progress, voice off, calle@2026-12-22).

## S7 (t/s7.js land|docs; EPUA_NEW=dist-land or docs) — out/s7-land.log, out/s7-docs.log : two tabs of the new build alone
- land and docs behave alike: B opens writing nothing; A's place shows in B on Progreso without a write; a deaf tab (storage events stopped: a frozen tab) shown again catches up (place and voice switch) and writes nothing; an erase in A puts A, B (stood in a lesson) and the deaf tab on the goal screen, «Progreso borrado … Deshacer» in A only; «Deshacer» brings both back (voice off kept, place kept).
- six alternating taps 80 ms apart: stored = what both hold = what both show (each toggled twice -> empty log), same in docs.
- taps at the SAME moment in two new tabs (A familia, B trabajo; 4 ms apart in land, 1 ms in docs): A's place is lost (log calle, trabajo) in BOTH builds; in docs the two tabs even showed different chips afterwards, in land both show the stored state. So the same-millisecond loss seen in S2 with an old page is the same race two tabs of the new build have, before and after the repair.

## S6 (t/s6.js a|b|c) — out/s6-*.log : the page's mark
- a (EPUA_NEW=dist-land vs docs, real service worker of d0aaaa3 / f8b610e from the copied profiles, address ?sw, 2 runs each): identical: builds seen [old, new], new build up after 2.9 s, 2 page loads (1 the old page from the worker's store, 1 the worker's own reload), 1 document request at the server; in dist-land the mark is on the page (26356a1717) and sessionStorage '.doc' is NOT set (the mark's reload was not used); stored save still form 1 (nothing written by opening).
- b (f8b610e's index.html at the first navigation only, new scripts): 2 document loads, then build f9edcd, mark there, sound index loaded; first run by taps to the words' sound page: a clip played (buffer 635 ms), no «todavía no está grabado»; no page error.
- c (f8b610e's index.html at every navigation): 2 document loads in all (exactly one extra), '.doc' = 26356a1717 kept, the app starts and the first run can be tapped through; clips: «estos pares todavía no tienen audio» (the old page has no sound index: what the old page shows).

## S1 again: f8b610e lesson, d0aaaa3 cuaderno — out/s1-f8b610e-lesson.log, out/s1-d0aaaa3-cuaderno.log
- both: 23 ok, 0 failed (phase H cannot run: the week test is already taken). So S1 passed for d0aaaa3 lesson/progreso/cuaderno and f8b610e lesson/cuaderno.

## S8 (t/s8.js <commit> new|old): every tap of the new tab's lesson sent together with a chip tap in the old page — running
- s8 d0aaaa3 new (new tap sent first): 65 double taps through the rule and the words lesson of day 2; both sides wrote in 15; the old page always wrote 1-18 ms BEFORE the new tab; stored ended form 2 each time; nothing the new tab wrote was lacking; the lesson went through (g 3, ks 1, kq 7, kc 6, kn 2, km 1, say 1, kb 1; voice off, day with study kept).
- s8 d0aaaa3 old (old tap sent first): the same; in 3 of the 15 rounds the place the old page had just marked was not in what the new tab held (the S2 race), in none did the new tab lose a step or get thrown out.
- s8 d0aaaa3 late (old tap sent 0-7 ms later): see out/s8-d0aaaa3-late.log

## S2 f8b610e progreso — out/s2-f8b610e-progreso.log : 13 ok, 4 "failed" (2 are my script's: voice on reads undefined in the code)
- test under way kept through old-page saves, two new tabs, hide/show; result 17/20 in form 2; nothing written by looking; notice on the week path of the second new tab, covering nothing.
- same-moment taps (N2 «familia», old «WhatsApp», old wrote 2 ms before): «WhatsApp» not held right after (it came back with the old page's next save, which writes its own whole week).
- «familia» marked in the old page, then in the new tab the same day: familia@2026-12-21 + familia@2026-12-22 -> «esta semana 5 · en total 5» for four places.
- s8 d0aaaa3 late: 15 rounds where both wrote; the stored save ended in form 1 in 5 (old page wrote 0-12 ms after, once 2 ms before by its clock and still last in the store = a save made without the new tab's latest); in all 5 the new tab stayed in its lesson and held everything it had written (later steps given back from the copy). The bad order ON a tap that completes a first step (g, ks, kw, k, r) was not hit: by reading goesOn it would end the tab; only suspected.
- s6 b/c with d0aaaa3's page: b 2 document loads, app whole, clip played; c 2 loads in all, app starts (this old page loads the sound index itself: a clip plays).

## s3b y (less-done paste in the old page, then the rule of day 2 done in the OLD page) — out/s3b-d0aaaa3-y.log, -y2.log
- y (first run): after the paste the new tab holds the pasted progress alone (ok). The old page's lesson stopped at g 2 (my taps left out the last one), the copy has g 3: still another progress, nothing came back. Rerun y2 with the last tap.
- y2: with the old page's last tap (g 3 on the pasted progress, no mistake made there): the new tab (it had changed nothing since the paste) now holds the REPLACED progress's leftovers again: voice off, calle@2026-12-22, notebook entry a1u01d2.d2 (a mistake made only in the replaced progress), say 1, day with study 2026-12-22, and shows «Una versión vieja guardó tu progreso · Acá no se perdió nada». The copy is not renewed when the tab takes another progress (seen in s3 ab: after the paste the copy is still the replaced progress), and goesOn only asks for the copy's first steps and week tests. FINDING (same root as x).

## End (15:32 UTC): what was not tried
- mini exam (result, under way) and notebook entries of units 5/6: not reachable by taps in the time (weeks 2+ locked for both learners).
- an old page inside a part of the level exam handing it in while the new tab has another sitting.
- the builds 322ec06, a55427c, b15a8cb (blind) and 2d31297, 4f8da7e: no run of mine.
- a frozen (deaf) OLD tab; storage so full that the save itself cannot be written; a site under a folder (EPUA_PREFIX).
- the stale-order race on a tap that completes a first step (only suspected).
