# Lead's notes (things decided or owed that no worklist holds yet)

## Owed at the publication of unit 6 (before it goes to docs/)

- THE PLAN WHEN THE COURSE GROWS (from group N's builder, 6 Dec). Since group N the plan is laid over the WRITTEN
  sessions. A learner with a date that held 35 sessions one a day is laid out again over 42 when unit 6 is published:
  the squeeze moves the dates earlier and the learner may read «N días atrás» + «Rearmar mi plan» having missed nothing.
  Wanted: nothing about the learner's standing changes because the course grew; they are told there is more course
  («Se abrió la unidad 6…») and the plan takes it in when they make it again (or by a rule that calls nobody behind).
  Means: the gate repair's course measure in the save (per level; ruling A2 in gate-repair/LEAD.md) tells the new build
  that the course grew; the plan then needs to remember what it was laid over (a key of `plan`, through checked()) or
  be re-anchored. Decide with the code of N as landed. A save with no measure was written with at most 35 sessions of A1.
  THOUGHT THROUGH 7 Dec (so it is not derived again): this needs NO place in the gate repair and no third form
  number. The build that publishes unit 6 is the first that can meet a plan laid over fewer sessions, and it can tell
  from the save's course measure (ruling A2: the size of the course that last wrote the save; a form-1 save: at most
  35 of A1) what the plan was laid over. It then writes that number into the plan itself (say `plan.over`), lays the
  sessions past it AFTER the plan's last day, exactly as N already lays unwritten sessions, and offers «Rearmar mi
  plan» with words that say why («Se abrió la unidad 6…»); making the plan again sets the number to the course as it
  is. A key that arrives together with a larger course needs no new form number: every older build is already kept
  off that save by the measure (that is what «a larger course fences itself» buys).
- The mission row on the week path's callout can leave a day without its name once unit 6 exists (seams tester,
  smoke-mission.mjs: «104 of 1432 states»). To be fixed by the gate repair or checked here.
- The voice for the new unit; `sound/silent.json` forms from the resolver; suites with ONLY=screens FAR_DAY=1..6.

## For the final report to the user

- Group K reckons the level exam's listening part from the real clips: about 1 minute (the worklist guessed 2).
- Group N did not add «unos» to Main's review row (it does not fit: 166 px in 156); the worklist allowed that.
- The day's-length estimate uses assumed seconds, not timed with learners.

## The order after N and K land (decided 7 Dec, 01:50 UTC)

N lands, K lands, then GROUP L (build, test, repair, the voice for its 13 takes, land), and only THEN the gate repair.
Why L before the repair: the repair raises the save's form number to 2 and writes the rule «a build that starts to
save something an older build of the same form would lose or misread raises the form number». L saves new things (a
run's plays and read mark; `areas.listening.read` in a result). Landed after the repair, L would by that rule ask
for form 3 one day after form 2. Landed before, form 2 holds everything from its first build. The price: the repair
starts from a tree three groups away from the one the testers saw (section D of gate-repair/LEAD.md must then name
N, K and L, and K's and L's proofs «an older build carries / drops the field» are to be rewritten on real builds,
rulings C1 and C2; the newest form-1 build, the one that lands L, joins the older builds the checks run).
Never run L and the repair at the same time: both edit gn-app.js, flows-test.js, build-course.mjs and the sound list.

## Lead's own fixes owed at a landing

- (DONE by N's repairer, commit 0eaad62.) N, project/gn-course.js daySeconds: the listening clip's length is read from window.gnSound.ms when the sound file
  is in, and from the lines (2.5 s each) when it is not. A number on a screen must not depend on whether a file has
  loaded. Reckon from the lines only (drop `clip`), keep the comment true, rebuild, and see part N pass. (If N's
  tester or repairer did it already, nothing to do.)

- At L's landing (before its suites run, so the tested build has it): project/Escribir.dc.html line 433, a CSS
  comment, names a character of another script («the 済 landing»), left from the model the board was built after.
  The build counts it among the app's characters (172; «not in this typeface … 済» in every build's output). Reword
  the comment («the stamp's landing»), see the build say 171 characters and name no such character, and say so in
  the commit.

## Unit plan (planner's notes for the lead, 7 Dec) — to decide before unit 7 and 8 are written

1. The voice has no reliable l; unit 7 day 2's fixed sound focus is «La l: kílo, ovale». In unit 1 «Mboýpa ovale ko
   kesu?» was kept (the l between vowels came through: VOICE.md line 893). Before unit 7 is written: say kílo, ovale,
   limõ in both voices, three seeds each, and hear them (hear-sound.py). If the l between vowels holds and the l that
   opens a word does not, the sound step uses ovale and kílo and leaves limõ to a reading; if neither holds, the
   day's sound focus changes in levels.json (a title change: allowed to the lead, with the reason in REVIEW-NEEDED).
2. sábado, domingo: the voice has only «jueves». Try respellings (sávado, domíngo: the d after n holds; «sábado»
   has a d without n, which fails) or leave both names to readings as the planner did.
3. Prices in heard items: only the Vendedor (the Spanish voice), only the four recorded numbers.
4. A word that opens with r said alone is a hum: unit 8 day 1's pair reju / eju needs a frame («Reju. / Eju.» in a
   short sentence each).
5. G2 (the grammar note) says kuri apart; the plan follows the fixed title (ahákuri; 1,155 lines against 199).
   Bring G2 into line when unit 6 is written.
6. G7's table is out of date for u7d4 and u8d4; levels.json rules.
9. After u6d2 two right pasts (bare verb, kuri): no item sets one against the other; the audit checks drills, exams
   and tests for it.
12. Unit 5 day 4 point 2 has only dialogues among its examples, so the round «Decir» gets no phrase from it: look
    at it in the cross-unit audit.
13. For the audit of units 3 and 4: «Areko…» for owning and «Che ha'e…» for being are called Spanish syntax by the
    Academy-style guide in the texts; unit 4 has «Areko mbohapy memby», unit 3 day 3 teaches «X ha'e Y». A question
    for the native teacher (REVIEW-NEEDED), not a change to make alone.

## Before write-unit-3.js is launched (after L and the gate repair have landed)

- Merge epua-design into units-6-8 first (the worktree /home/user/epu-u6), so the writers have L's form of a week
  test's listening item (audio + script, CONTENT-BRIEF) and the build check that enforces it.
- In write-unit-3.js, writer B's paragraph on the week test still says «as units 1 to 5 write them»: change it to
  the form the content brief now gives (the line in `audio` and `script`, the scene and the Spanish question in
  `q`, the speaker and voice the plan names), and tell the checker of half b to check it against the plan's
  «heard quick answers» (who says it, the line, its Spanish).
- Add to GOOD or to the writers' paragraphs: the round «Decir» takes the phrases the plan marked for it; the
  day's mission is the id the plan names; check how the brief says the round picks its phrases before writing it.
- The resolver's forms file (sound/silent.json «forms») is as before.

## State on 7 Dec, 09:30 UTC (for a lead who restarts)

- epua-design = origin = 2800bed. K is landed: site rebuilt (bd85b6d, docs version f57c38d14d), canvas Version 25.
  The K worktree is removed (branch imp-K kept; backup epua-wip/imp2).
- GROUP L is running: workflow improve-3.js, run wf_486152a1-ea7 (task wwxif5kj2), worktree /home/user/epu-iL,
  branch imp-L, backup epua-wip/imp3 (a new name: imp2 holds K and a plain push over it would be refused),
  ports 8951 to 8959, dist-l. If it is cut short: Workflow({scriptPath: $SPR/wf/improve-3.js, resumeFromRunId:
  "wf_486152a1-ea7", args: the same}).
- The unit plan is running: plan-units.js, run wf_d34daa46-fa2 (task win6bo7r7): planner done, critic then reviser.
- After L: the lead's voice run (13 takes), the 済 comment fix, the landing pass, the site, the canvas; then L's
  paragraph in gate-repair/LEAD.md section D and the gate repair (gate-4.js, resume wf_0343ff25-8f0).

## State on 13 Dec, 03:20 UTC (the weekly limit stopped both runs on 7 Dec at about 09:38; it reset 13 Dec 02:00)

- Both resumed on 13 Dec 03:20 after the user's «Continue»:
  - plan-units.js, run wf_d34daa46-fa2 (task wzkrpka2z): planner and critic from cache (27 objections: 2 wrong,
    10 risky, 15 minor), the reviser runs, with the constant HEARD added to ITS prompt only (voice trial + the
    lead's answers to the planner's notes). Backup of the script before: wf/plan-units.before-heard.js.
  - improve-3.js, run wf_486152a1-ea7 (task wnqunn5mf): the builder had only read and set up (no commit; notes in
    improve-L/PROGRESS.md) and goes on from there.
- THE WEEK'S BUDGET IS A REAL LIMIT (last week it was spent in about 31 hours: gate verifiers, N, K, the plan and
  the start of L). Order of what the week must buy: L (build, test, repair, voice, land) -> the gate repair ->
  the plan revised -> unit 6, then 7, then 8. If the limit comes again, say plainly what is landed and what waits.
- Voice trial of 7 Dec ($SPR/voice/try-u678/out/tts-report.json): the voice says the l of «ovale» (woman's voice)
  and no other l: kílo is heard «kiro»/«kino», limõ «nimo»/«yimo». «Reju.» and «Eju.» alone fail in the woman's
  voice; «Nde reju.» and «Eju ko'ápe.» are heard right. Ejúke, Ejúpy, Ejumi, Eguerumi chéve y, Ahákuri távape,
  Aháta távape, Ndahamo'ãi, Ndaikatumo'ãi are heard right. Owed by the lead when the plan is revised: change
  unit 7 day 2's sound focus in content/levels.json to what the reviser proposes (with the reason in
  REVIEW-NEEDED), bring G2 into line on kuri.

## State on 13 Dec, 05:30 UTC

- PLAN REVISED: run wf_d34daa46-fa2 finished (reviser 363k tokens). Plan = /home/user/epu-u6/notes/PLAN-a1-u06-u08.md, 1,360 lines,
  commit 987e8c0 on units-6-8, backup epua-wip/units = 987e8c0. Reviser's result saved: $SPR/plan-units/revise-result.json
  (all 27 objections met; 8 by another remedy; its «for the lead» = plan section 7, items 1-17). Reviser's scripts: $SPR/plan-units/rev/
  (fmt.py, check_rounds.py, said.py, led.py, pairs.json).
- LEAD EDIT IN THE u6 WORKTREE, NOT YET COMMITTED: notes/G2-grammar-reference.md §2.6 «Propuesta» now says kuri and mo'ãi are
  written joined (1,157 / 197; 144), apart never a mistake. Commit it with the levels.json change below.
- OWED, waits for the voice trial: content/levels.json A1.units[6].sound[1] «La l: kílo, ovale» ->
  «Repaso: la v escribe la b y la v: vosa, ovale» (pairs vosa/ovale, vaka/sevói, viru/pakova) IF the v words said alone come out
  right; otherwise the h («hepy, heta»). Reason goes into notes/REVIEW-NEEDED.md. The built course does not carry this string
  (unit 7 is unwritten), so the change is made on units-6-8 and lands with the units.
- VOICE TRIAL OF THE PLAN'S LINES running in the background (task bqf21uk7b, started 05:25 UTC, nice 19, 2 threads):
  $SPR/voice/try-plan/ (mk.py makes manifest.json from the plan: 497 rows = every said line not already clipped; examples, words and
  pairs in F; dialogue, listening, test and round lines in F and M; extras: guampa / Guãpa., arro, hepy, heta, tatakua;
  respell-try.json = the repo's + guampa said as written). Report: $SPR/voice/try-plan/out/tts-report.json; log run.log (do NOT
  print its head: progress bars). When done: list what was left out, by kind; decide guampa (keep / no audio / tatakua), arro,
  the sound focus of 7.2, the three F lines that open with re-, «Eike, eguapy.» (fallback mission «Eju ko'ápe.» a1u08d1.p1.x0).
- THEN (before unit writing, after L and the gate repair in the budget order, but it may run beside L): ONE verify-and-fix pass on
  the revised plan: a verifier that tries to refute «all 27 objections are met» and reads every line the revision added against the
  texts; then a fixer that applies the confirmed findings AND the lead's voice findings, with the reviser's check scripts.
- Accepted from the reviser without change: arro -> kumanda, limõ -> pakova, «che angirũme» for Rosa-pe/Teresa-pe, «mamá»/«maní»
  quoted in 8.5, only «Diez mil.» heard as a price, no new Spanish take.
- Group L (run wf_486152a1-ea7, task wnqunn5mf): builder at work at 05:00 (item 1 committed 96bf75b on imp-L, item 2 nearly done).

## State on 13 Dec, about 05:45 UTC (the clock times of this and the next heading were guessed; the trial ended 05:57)

- Voice trial of the plan's lines DONE (32 min): 469 of 497 rows kept, 28 left out ($SPR/voice/try-plan/left-out.json; rep.js prints
  named / doubt / deep views; NEVER print run.log). All 14 test rows, all 40 listening rows, 47 of 48 round rows kept.
  Left out: words viru, vosa (head v -> «miru», «mosa»), gueteri, vy'a guasu (head g / v hum), ha'eño («ha'eiño»), guampa
  («yvuampa»; in a sentence it is right in both voices), achegety («achehety»), kílo; pairs aháta, guata, kurusu, Tania ndive,
  Nde reju., eguerúna, g̃uarã; «Eguerúna y.» F and M (heard «egueru na'y»: a puso before y only); «Jahápy, Ana!» F and M
  (a puso before Ana only); «Ag̃aite ajúta.», «Ha'use mbeju.», «Epu'ãke!», «Aguyje.» M; arro in every form («aro»).
  A clip's seed comes from its KEY (crc32), so a production key gives other takes than the trial: a known good seed can be
  reproduced for a production key with --only <key> --seed <good - crc32(key)> (mod 2^31).
- DEEP SEARCH running (task bkr2drkgc): 29 rows, up to 12 seeds each, $SPR/voice/try-plan/deep/ (mkdeep.js; report in deep/out).
  View: node $SPR/voice/try-plan/rep.js deep $SPR/voice/try-plan/deep
- PLAN WORKFLOW RESUMED with two new stages (Verify, Fix): run wf_d34daa46-fa2, task w82pbw3um; script backup
  plan-units.before-verify.js. The FIXER reads $SPR/plan-units/LEAD-VOICE-2.md: WRITE IT when the deep search is done
  (decisions: 7.2 sound focus and pairs; guampa or tatakua; lines to keep by the lead's ruling; pairs to change), and
  COMMIT content/levels.json on units-6-8 (worktree /home/user/epu-u6) BEFORE the verifier finishes. G2 is committed (9cfb9bf).

## State on 13 Dec, 06:15 UTC (by the scheduler's clock)

- DEEP SEARCH DONE (29 rows, 12 seeds) and a MINI trial (19 rows, 6 seeds): $SPR/voice/try-plan/deep, .../mini
  (node rep.js deep <folder>). NO TAKE: vosa («mosa» 12/12), achegety («achehety» 12/12; as «ache gety» one recogniser
  right at take 2), guata («guasa» 12/12), «Eguerúna y.» F and M («egueru na'y»: a puso only -> keep by ruling),
  «Jahápy, Ana!» F (puso only -> keep by ruling), ajaka («ajaha»), «Guarani achegety.». FOUND (seed in the report):
  viru (take 6, mms right), gueteri (3), vy'a guasu (10), ha'eño (1, ivan), guampa (6, mms), aháta (3), kurusu (8),
  Tania ndive (2), Nde reju. (3), eguerúna (4), g̃uarã (9), «Ag̃aite ajúta.» (1), «Ha'use mbeju.» (4), «Epu'ãke!» (2),
  «Aguyje.» M (10), «Jahápy, Ana!» M (6). Frames «pe vosa», «ko vosa», «che viru», «ko guampa» right. narã, jety, andai,
  guasu, guarani, jagua, Paraguái, ogueru, kavaju, ovecha right alone.
- AT CLIP TIME for units 6-8: reproduce a found take for a production key with
  --only <key> --seed <(found_seed - crc32(key)) mod 2^31> (seed_of(key, base, attempt) = crc32(key)+base+7919*attempt);
  respell.json: guampa (as written), achegety -> «ache gety» (try); silent.json: kílo, vosa (word cards), the three
  written-only examples (sábado, domingo, kílo); keep list: «Eguerúna y.», «Jahápy, Ana!» (puso before a vowel only).
- LEAD DECISIONS WRITTEN for the fixer: $SPR/plan-units/LEAD-VOICE-2.md (7.2 focus «Repaso: la v escribe la b y la v:
  sevói, ovale», pairs sevói/ovale · vaka/kavaju · viru/pakova; vosa stays a list word without audio; 6.5 focus
  «La g, suave también al empezar: guasu, gueteri», pairs gueteri/aguata · guasu/jagua · guarani/Paraguái; achegety not
  among the four to spell; guampa stays; arro out).
- COMMITTED on units-6-8 (worktree /home/user/epu-u6): 9cfb9bf (G2: kuri and mo'ãi joined), 9e330c1 (levels.json: the two
  foci; notes/REVIEW-NEEDED.md: new section «A1 units 6 to 8, before they were written»). Backup epua-wip/units = 9e330c1.
  The built course does not carry these strings; they land with the units.
- IDEA FOR A LATER GROUP «V» (the user asked to make the audio work): words that open with v, g or r, said alone, come
  with a hum because the tool cuts them after a pause («Words that open with r, v, ñ, a nasal or a vowel have no closure
  to cut in», VOICE.md line 390). In a frame they are right («pe vosa», «che viru», «ko guampa», «Nde reju.»). The tool
  already hooks the duration predictor (make-tts.py line 730): a run-in for these onsets cut at the token boundary by the
  model's own durations, with a short fade, might give word cards for vosa, viru, guata, guampa, reju, eju... and for
  the silent cards of units 1-5. Earlier attempt «where the carrier's vowel ends» left the vowel in the clip (for p).
  Worth one builder + tester AFTER L and the gate repair, BEFORE the clips of unit 6 are made. Not started.
- Fallback check-in now at 09:36 UTC (trig_01W1Hd5L3eqWYcERrSZzMX1N); the 06:16 one was deleted. Kit = 67ffeff36272.

## State on 13 Dec, 07:30 UTC — the plan for units 6 to 8 is final

- Workflow plan-units.js (run wf_d34daa46-fa2) finished: 5 agents in all, 526,054 subagent tokens for the verify
  and fix stages. Reports saved: plan-units/verify-result.md, plan-units/fix-result.md, the journal copy
  plan-units/journal-wf_d34daa46-fa2.jsonl.
- Verifier: all 27 first objections met, no remnant; six new objections V-1..V-6 (two stale sound foci after my
  levels.json change; oĩ beside opyta in 7.1's comparison; the he'ise bad form of 8.5 with guaraníme; the place of
  guaraníme in a build; four mistakes with two bad forms, kílo in written items, halves of a time phrase as tiles;
  three Spanish note sentences). Fixer: all six accepted and applied, all nine voice decisions applied.
  Its choices: marandu is the word to spell in place of achegety (8.5); fallback mission of 8.4 «Eguapýna.»
  (a1u08d4.p1.x0); unit 7 review's v pair viru / pakova; 7.1's comparison third form is ha'e; ruling 1.3/1.13 fence
  «ndaha mo'ãi» apart.
- Plan: /home/user/epu-u6/notes/PLAN-a1-u06-u08.md, 1,400 lines, commits 34f809a + a18e84e. I read the whole
  correction (plan-units/lead/fix-diff.txt, made by lead/segdiff.py) and found nothing to change; rev/all.sh ends
  «EVERY CHECK PASSES» (fmt, syl, check_rounds, said, voice_rules, plays, ledger); lookups confirm the time-phrase
  orders (day first: 9/12/3 lines; the other order 0).
- I fixed G2's unit labels (ndive is unit 7, -na unit 8; ndive apart after a noun, joined with che/nde/ha'e):
  commit f1a46dd on units-6-8; backup epua-wip/units = f1a46dd.
- The push notice «This repository moved … jorycook/Epu-.git» is only the letter case of the address; pushes work.
- NOTHING must be decided before the writers start. Still mine at clip time: silent.json keys (cards of kílo and
  vosa; 6.5 point 1 examples 4 and 5; 7.2 point 1 example 4), guampa in respell.json, achegety card audio
  («ache gety» to try), távape «al pueblo» vs unit 5's «al centro», unit 5 day 4 point 2 has only dialogues.
  Two things the build does not check and a writer must do by hand: a day's minutes, words.sound.focus equal to
  the syllabus → candidates for small build lines (do with the unit-6 landing).
- Review days' four words hold 36, 28, 37 letters (above a study day's «about 30»): left, a review day is short.
- L at 07:30 UTC: builder done with items 1–4 (commits 8bf2400, dc0abc5, 2f04fd2, fb19bf7, 8de3a83), running its
  final suites (whole flows ≈ 51 min each); tester and repairer follow.

## 13 Dec, about 08:00 UTC — group «V» is being tried (the soft run-in cut), and write-unit-4.js is ready

- wf/write-unit-4.js (made by wf/mk-unit-4.py from write-unit-3.js; dry-run with wf/dry-unit-4.js passes): the
  plan as it now is; a block SAID (what is said, what the app takes by its place, plan section 5.4, the focus string,
  «said_new» in every report); writer B writes the week test's three heard items in the brief's new form
  (`q` scene + question, `audio` one line, `script`), from the plan's lines; checkers work out rounds and missions
  with a script against 5.4, compare the focus with levels.json, list said_new, go through ruling 1.13; the fixer is
  given every said_new; the resolver returns `rounds` and `said_new`. Args as before: {unit, repo, wt, branch, backup,
  corpus, scratch, plan}. It needs the brief of L (merge epua-design into units-6-8 first).
- VOICE TRIAL «soft run-in» (voice/try-soft; softcut.py wraps tools/make-tts.py without changing it): a short line
  that opens with v, g, r, ñ, m, n, h, s, ch is said right after the carrier (no dash) and cut at the quietest 5 ms
  near the place the model's own alignment gives its first letter, with a fade-in (v 15 ms; g, r 5 ms; nasals 15;
  h, s, ch 10). 36 rows, 6 seeds, same keys and seeds for both cuts (cmp.js soft pause):
  vosa NEW kept at take 1 (ivan «Vosa», mms «bosa») / OLD left out («mosa» ×6); guata NEW kept take 6 (both exact) /
  OLD left out; viru take 2 both exact / OLD take 4 «Miru»; vaka, gueteri, guasu take 1 both exact; g̃uarã take 2
  both exact / OLD «Mouarã»; vy'a guasu kept / OLD left out; «Guãpa.» M kept / OLD left out; ñemuhára take 1 both
  exact / OLD left out; ñúme kept / left out; ndaipotái take 1 / take 5; chero'y kept / left out; he 5 of 6 right /
  2 of 6. No gain: m, mb, s. Worse: ñu, reju (r: the tap is lost when cut in its closure: «joho», «peju»).
- r variants (manifest-r.json, 15 rows): B = a filler word that ends in the word's own first vowel (ko roho, pe
  reju…) and 30 ms of that vowel kept, faded in: the tap is heard («oroho», «poroho», «Ereju») but so is the vowel.
  C, D, E, F, G (less of the vowel) and the usual cut on the same rows: running. Broad sample (manifest-broad.json:
  238 short rows of the course's list and the plan's that open with a soft letter; one take under each cut): running;
  stats.py gives the per-letter table with the tool's own right_letters.
- If the numbers hold: change tools/make-tts.py in a worktree (imp-V): soft letters only for lines of one or two
  words, the run-in cut tried first for v and g at least; existing clips do not change (their takes carry seed and
  cut; a kept clip with a soft first letter has cut «pause»). Then VOICE.md, the tool's header, and at clip time:
  vosa's card may get audio after all; the chosen takes of the deep search may no longer be needed.

## 13 Dec, 08:10 UTC — the soft cut is NOT better on average: it is a second chance, and a first one for v, g, r

- Broad sample (manifest-broad.json, 237 Guarani rows of one or two words that open with a soft letter; ONE take
  under each cut, same seeds; stats.py with the tool's own right_letters): rows where both recognisers hear wrong
  letters, new cut without a filler against the usual cut: ch 8/6, h 15/9, mb 6/4, m 5/2, nd 7/5, n 3/5, r 9/9,
  ñ 3/3, g 6/7, s 5/2, v 2/2; all 69 against 54; both right 100 against 120. So the first trial's 36 hard words
  overstated it: the new cut rescues words the usual cut cannot say (vosa, guata, ñemuhára, chero'y…) and is worse
  on words the usual cut says well (h above all).
- r, variant D (a filler word that ends in the word's own first vowel: «ko roho», «pe reju», «aju ru», «oguapy
  ryguasu», «upéva …»; cut at the quietest point, nothing of the vowel kept), 15 rows, 6 seeds: kept 13 against 8
  with the usual cut (roju, roho, ro'y, rehe, «Roho.» M rescued; rupi and «Ru.» M fail both ways). Variant C
  (30 ms of the vowel kept) is heard «iroho», «ireju» by both: the tap is right but the vowel is heard. Variant B
  (filler + 30 ms kept): «oroho», «poroho».
- Running: rE, rF, rG (15, 8, 15 ms kept), then bNEWF (broad sample, filler for every soft letter) and softF (the
  first 36 rows with the filler), then bOLD2 and bNEWF2 (second seed, --seed 7919) so that «a second kind of cut»
  can be compared with «a second seed» (stats2.py name=dir … -- strategy=name,name …).
- Design that the data must confirm: the «onset» cut is one more way for a line of one or two words that opens
  with a soft letter; tried FIRST where it wins (v, g, perhaps r with the filler), SECOND (same seed, after the
  usual cut) for the other soft letters or not at all; a third cut name in takes.json («onset»), so that no kept
  clip changes; hear-sound.py's retake passes the cut on.
- Group V will be run as a workflow (builder, tester, repairer, as improve-3.js) once L's workflow has returned;
  until then only CPU trials. Worktree /home/user/epu-iV (branch imp-V, at 2800bed, nothing changed yet).

## 13 Dec, 08:55 UTC — group V is designed: «onset» first for short lines that open with v, g, r, s

- r variants, all on manifest-r.json (15 rows, 6 seeds): usual cut kept 8; D (filler, nothing of the vowel kept) 13;
  E (filler + 15 ms kept) 13; F (filler + 8 ms) 13; G (no filler + 15 ms) 7; B (filler + 30 ms) 6; C (no filler +
  30 ms) 1. The filler word that ends in the line's own first vowel is what saves the tap; keep nothing of the vowel.
- The first 36 hard words with the filler for every soft letter (softF): kept 33 (left out: achegety, chemandu'a,
  ha'eño) against 28 without a filler and 21 with the usual cut; takes with a recogniser exact 61 / 40 / 27.
  With the filler vosa is kept only at take 5 (1 of 6 takes with a recogniser right: «Vosa.»/«bosa»; the others
  «Yosa/obosa», «Yosa/osa», «Yosa/goza», «Yvosa/cuosa», «Yosa/osa»); without it at take 1 (3 of 6). guata with the
  filler: take 1.
- Broad sample pooled over two seeds (bOLD+bOLD2 against bNEWF+bNEWF2; takes | usual: none right, both right |
  onset: none right, both right): ch 82 | 12 55 | 16 45; h 72 | 21 35 | 22 34; mb 62 | 11 40 | 15 21; m 62 | 6 43 |
  7 33; nd 58 | 9 27 | 11 25; n 30 | 7 15 | 3 14; r 30 | 18 0 | 6 5; ñ 26 | 7 15 | 6 10; g 22 | 11 4 | 1 13;
  s 20 | 3 5 | 1 13; v 10 | 6 1 | 4 1. So: onset FIRST for g, r, s (and v, where neither is good); for the other
  letters the usual cut stays first.
- Two takes per row (stats2.py): two seeds of the usual cut leave 37 rows out and get 145 rows with a take both
  hear right; usual cut + onset cut on ONE seed leave 24 out and get 159 (one-word lines 12 / 85 against 22 / 78;
  two-word lines 12 / 74 against 15 / 67). Three takes [pause, onset, pause seed 2]: 18 out / 169. Four: 14 out.
  A second kind of cut is worth more than a second seed.
- Price: one-word rows in the woman's voice are lower and shorter under the onset cut (110 Hz, 0.56 s against
  142 Hz, 0.64 s: pitch.js), as under any run-in cut.
- Longer lines (manifest-long.json, 16 lines of three words and more that open with v, g, r, s; three seeds):
  no gain. The onset cut is for lines of one or two words.
- Decision: a third cut, «onset», in tools/make-tts.py. Default: a Guarani row of one or two words that opens with
  v, g, r or s is tried onset first and the usual cut second, seed by seed; `--cut onset` with `--only` serves
  short rows that open with v, g, r, s, ñ, m, n, h, ch. Kept clips do not change (their takes carry «pause» or
  «closure»).
- Worklist: improve-V/WORKLIST.md with improve-V/evidence/. Workflow script: wf/voice-v.js (builder, independent
  tester, repairer; voice environment, nice 19, no browser suites; args {group, title, worklist, evidence, repo,
  scratch, wt, branch, backup, port}). To launch once L's workflow has returned; backup branch epua-wip/imp4.
- Still running: the continuants trial (manifest-cont.json, 35 rows: v, s, ñ and others; cP usual cut, cMin the
  reference, cA0/cA10/cA20 cut at the model's own place for the first letter, 0/10/20 ms before it). Question: for a
  continuous consonant the quietest 5 ms may fall inside the consonant and cut part of it off («Yosa», «osa»).

## 13 Dec, 09:15 UTC — V's cut is settled; L's thirteen lines are sayable; what waits for what

- Continuants trial (voice/try-soft cP, cMin, cA0, cA10, cA20; improve-V/evidence/TAKES-cont.txt): cutting at the
  model's own place for the first letter keeps 29 of 35 (reference 28, usual cut 28) but gets no v row with a take
  both hear right (reference 4 of 9); 10 and 20 ms before it keep 19 and 13: whatever is kept of the vowel is heard
  as a vowel. THE REFERENCE STANDS (SOFT_FILLER=all, nothing else). The worklist has the paragraph, the corrected
  sentence on vosa (kept at take 5 of softF: «vosa» / «bosa») and guata (take 1), and the exact letters for
  `--cut onset`.
- L's thirteen new takes, said in a scratch copy of imp-L's sound/ and tools/ (improve-L/pretry/tree; the line of
  «How to make the clips again»: --out sound/A1/voz --verify --changed; threads 3): all 13 kept, none left out
  (a1u01t.18 run in; a1u05t.18 «…che rajy» is heard «raje» by both, 1 letter off; a1u03t.18 «Ndepochýpa, Juan?»
  ivan «ndepochúpa hu am», mms «nde pochýpa juan»). The landing's run will give the same takes (same seeds).
- I read the whole product diff of L's builder (Exam, WeekTest, gn-course.js, gn-app.js, build-course, sound-list,
  hear-sound): nothing to change; the tester and the repairer are still to come (workflow wf_486152a1-ea7).
- BUDGET: the week began 13 Dec 02:00; by 09:15 the subagents have used 889k for the plan and L's builder since
  about 03:30 (unknown, large). The limit hit after about 2.4 to 3M in the last week. So: nothing that costs
  tokens before L has landed. V is NOT launched beside L. Idle time goes to CPU-only references (below).
- V's references, made detached with the tool BEFORE the change (improve-V/ref/run-ref.sh; STATUS says where it is):
  ref/tree-before = tools/ and sound/ of 2800bed; ref/before-takes = `--takes sound/A1/voz/takes.json` (threads 3)
  with before-takes.cmp.txt (how many are the kept clips sample for sample: cmpclips.py); ref/before-t3 and
  ref/before-t2 = the unchanged tool's default on manifest-broad.json, `--tries 3` and `--tries 2`, in the trials'
  environment (OMP/MKL threads 2). When they are done, say so in the worklist (V1 proof B and V2 compare against
  them).
- How V is built is decided when L has landed: (A) wf/voice-v.js whole (builder, tester, repairer), or (B) the lead
  ports the reference into the tool (about 150 lines; proofs A and B by script) and the workflow runs with
  skipBuild (independent tester, repairer). B costs fewer tokens and can start in idle time.
- The fallback check-in (trig_01W1Hd5L3eqWYcERrSZzMX1N) is moved to 13:30 UTC.

## 13 Dec, 13:50 UTC — L is in its repair's final suites; the fifteen lines ruled on ahead; V's references done

- **L's workflow (run wf_486152a1-ea7, task wnqunn5mf) is alive.** Journal: builder (index 0) and tester (index 1)
  results in; dumped to `improve-L/lead/built.md` and `tested.md`. Tester: no high or medium finding, five low
  (L-T1 leave sheet's clock sentence while a clip loads; L-T2 a question heard twice and met again without its clip
  could not be read; L-T3 a mini exam's sound file that failed once never asked again; L-T4 the notebook's
  «Elegí lo que escuchaste.» on a question that asks for the reply; L-T5 check L7 passed with the feature out) and
  weak checks. Repairer's commits 7582bbd, f65d0be, 343650a, c06a117, 7e04858, 5c61866, 531fa1e (imp-L = origin
  epua-wip/imp3 = 531fa1e at 13:25); its final flows run started 13:25 (about 53 min), then platform etc.
  **I read the repair's product diff (Exam.dc.html, Review.dc.html, gn-course.js, README, brief): right, nothing to
  change** (plays stay clamped at two: `Math.min(most(), plays[k] + 1)`; soundState asks again through
  needSoundFile's one try a screen). The repair's check diffs (flows +342, platform +107, sound-test +44) not read.
- **Lesson: no CPU-heavy job of mine while an agent runs its suites.** The builder's first whole platform run
  (09:08–09:24) had one failure in the offline loop that it could not reproduce (9 of 9 passes alone, on both
  trees); my reference voice job started 09:14 with 3 threads. Likely my load. It cost the builder 18 reruns.
- **V's references are done** (`improve-V/ref/STATUS`: a, b, c exit 0, 09:54). before-takes: «568 the same sample
  for sample, 0 different, 0 missing». before-t3: 238 rows, 24 left out, 573 takes; before-t2: 34 left out, 413
  takes. The paragraph «The lead's references» is in `improve-V/WORKLIST.md`. After L lands the takes are 581:
  make before-takes again from the new tree (7 min) before V is built.
- **The fifteen heard questions under VOICE.md «4 … (b)» (tests measure the learner: no line heard with wrong
  letters by both, and the words the answer turns on there for both).** Script: `improve-L/lead/heard15.py
  <worktree> <pretry report> <committed report>` prints each question, its options, its explanation and every
  hearing. From the pre-try's takes (the landing run gives the same):
  - stay, both right or the independent one right and the large one off only in the name Juan / a space / an
    accent: a1u01t.18 (ivan «Jajotopátahuaa'a», mms right), a1u01t.19 (both exact), a1u01t.20 (ivan exact, mms
    «mande'o»), a1u02t.18 (= a1u02d1.r1.l1: «rejapovisénte» / exact), a1u02t.20 («Rejúpako pyhare ána» / exact),
    a1u03t.20 (both exact), a1u04t.18 («Máva pape kuñah» / exact), a1u04t.19 («Mmboypa ovaléko kamby» / exact),
    a1u04t.20 (= a1u04d1.r1.l6: both exact), a1u05t.20 («Mavape pa rehecha» / exact).
  - stay, the large one a letter off in a word, the answer's words there for both: a1u02t.19 (ivan «Moóguipa reju
    hua», mms «moõ guipa reju juan»: the answer turns on -gui and reju), a1u03t.18 (ivan «Ndepochúpa hu am», mms
    «nde pochýpa juan»: turns on nde-), a1u03t.19 (ivan «Ndéipa chukokue hu an», mms exact: turns on nde and -pa;
    precedent a1x.4 «mbohapyichipa»), a1u05t.19 (ivan «Mbare aravópa oho mboʼehaupe, nemembykuéra», mms right
    letters: turns on aravópa).
  - **a1u05t.18 fails as it is**: «Mba'éichapa reiko, che rajy?» M: both write «che raje» in all three takes. The
    answer turns on «Mba'éichapa reiko» (right for both), but the line has a wrong letter for both. Elsewhere
    «rajy» at the end of a line is «raje» for mms (a1u04d1.w.rajy, a1u04d4.p1.x3.l1) and right inside a line
    (a1u04d3.r1.l4). TO DO when the machine is free: `--only a1u05t.18.l0 --tries 12` in the pre-try tree. If no
    take has «rajy» right for one of them: either the line is silent (the test's first page then says «2 preguntas
    se escuchan…», the question is read) or the vocative goes first / becomes «Ana» (a content change: corpus
    check, review list). Decide then.
- At the landing, mine to write: VOICE.md line 1443 («The app plays 17 items as clips … the week tests ask for no
  clip»), a paragraph for the week tests under 4(b), every count that the new takes change (568 takes, 540 clips of
  620 keys, sizes), README's «540 of the 620 …» paragraph, sound/A1/voz/README.md.

## 13 Dec, 15:45 UTC — group L: clips made, notes written, pushed; landing suites running

- origin/epua-design = **6307622** (9ff45c7 squash of L → 16a0d90 unit 5's line «Che rajy, mba'éichapa reiko?» →
  5f8ef66 the fifteen clips → 6307622 the notes). Working tree clean.
- CORRECTION to the 13:50 block: "the large recogniser" = mms (facebook/mms-1b-all), "the independent one" = ivan.
  That block has the two labels swapped in its prose; the quoted hearings are right.
- Clips: 13 new takes (F 8, M 5); 581 takes in sound/A1/voz; three said again: a1u05t.19 by hear-sound itself (seed
  10), a1u01t.20 by hand (`--only a1u01t.20.l0 --redo --seed 39595 --tries 1`), a1u02t.19 by hand (`--seed 15838`).
  Trial of 12 seeds: `$SPR/land/L/retake/` (run.sh, mini.json, k0..k11). No-change run: 727 files identical, 412 s.
- Notes scripts (all applied): `$SPR/land/L/notes1.py`, `notes2.py`, `notes3.py`; figures: `figs.py`, `files.py`.
- Landing build: `epua-app/dist-land`, EPUA_BUILD_DATE=2026-12-13, version **efd5bda82f**, 47 files, 7.84 MB,
  171 characters. Suites started 15:36:05 UTC (task bqstml018; `$SPR/land/suites/all.log`), expected ≈ 16:30.
- STILL TO DO for L: read the 13 exit lines; build docs with the same date (`cd epua-app && EPUA_BUILD_DATE=2026-12-13
  node build.mjs`), `diff -rq docs epua-app/dist-land`, commit «The site rebuilt with the heard questions of the week
  tests», push; canvas publish (compare published hashes with 2800bed's project files first); remove
  /home/user/epu-iL (symlinks fonts-src and epua-app/node_modules first) and branch imp-L; task #4 done.
- THEN: gate repair (task #3): add L's paragraph to section D of `$SPR/gate-repair/LEAD.md`; resume
  `wf/gate-4.js` (resumeFromRunId wf_0343ff25-8f0) with args {repo, scratch, build: epua-app/dist-land,
  wt: /home/user/epu-gG, branch: gate-G, backup: epua-wip/gate-G}.
- Group V: `REF/before-takes` must be made again from the new tree (581 takes) before V is built.
- Lesson kept: no CPU-heavy job of mine while suites or an agent's suites run.

## 13 Dec, 17:05 UTC — group L LANDED; the gate repair starts

- origin/epua-design = **17cee10** «The site rebuilt with the heard questions of the week tests» (docs version
  efd5bda82f, EPUA_BUILD_DATE=2026-12-13). Suites on that build: flows 1251 passed, 0 failed (53 min 52 s); platform
  PASS 13 warnings (347 states, 15 min 50 s); far days 1, 3, 4, 5, 6 PASS; app-check, sound-test, content, lint,
  smoke PASS; deep-holes 426. Canvas Version 26 (version id 1797181165-5d14) = project files of 17cee10.
- /home/user/epu-iL and the local branch imp-L are removed (backup epua-wip/imp3 = 531fa1e stays on origin).
- GATE REPAIR: new script `$SPR/wf/gate-5.js` (Repair → Re-check → Re-repair; the old gate-4.js and its resume are
  NOT used: the two testers' reports were written out of the old journal into `$SPR/gate-repair/FINDINGS.md`, and
  the repairer reads that file and `$SPR/gate-repair/LEAD.md`, which now has L's paragraph and today's numbers).
  Dry run: `node $SPR/wf/dry-gate-5.js [out.txt]`. Args: {repo: "/home/user/epu-", scratch: "$SPR" (expanded),
  wt: "/home/user/epu-gG", branch: "gate-G", backup: "epua-wip/gate-G", tip: "17cee10"}.
  Repairer's notes: `$SPR/gate-repair/PROGRESS.md`; re-check: `$SPR/gate-recheck/PROGRESS.md`; second repair:
  `$SPR/gate-repair/PROGRESS-2.md`. If cut short: launch the same script with `resumeFromRunId` of that run and the
  same args (finished stages come back from the journal; an unfinished agent starts again and reads its notes).
- After the gate workflow: review the diff, squash-merge gate-G, `node tools/sound-list.mjs A1` (two rows of
  a1u05d4 change by ruling B2) and the clips line for them, the landing pass, the site (THE FIRST BUILD OF FORM 2),
  the canvas; then the app-shell re-check (gate C); then units 6, 7, 8; group V when the machine is free.
- 17:01 UTC: gate workflow LAUNCHED: task wncrwktyq, run **wf_ea972af8-e8f**, journal
  /root/.claude/projects/-home-user-epu-/430b6c9f-00ab-547a-bf2b-cc44a7533d75/subagents/workflows/wf_ea972af8-e8f/journal.jsonl
  Fallback check-in set for 21:15 UTC.

## 13 Dec, 21:25 UTC (read from the clock)

- Gate workflow wf_ea972af8-e8f (task wncrwktyq) is still on its Repair stage (agent a94c02d2430e85257, 680 turns, 742k output tokens).
  Commits on gate-G, each pushed to epua-wip/gate-G: 860c1b6 (A: form 2), 050cf5c (B1 two tabs), 29d6d76 (B2 u5d4),
  0187fb1 (B3 + B5 mission row), 55a6fd2, b43e1d3, 463831e, 3b636ad (B7). Doing now: C3 (the weak checks), then the four suites
  whole, then its report. Its «21:40» stamp in PROGRESS.md is its own guess; the clock said 21:17.
- B2's sound rows (for the clips line at landing): a1u05d4.p1.x3, a1u05d4.p2.x0, a1u05d4.r1.l4 changed; p2.x0.l0/l1 gone.
- USAGE, measured (node wf/usage-weeks.js <session dir>; output / cache-write / cache-read tokens of every transcript, by window
  from Sunday 02:00 UTC): window of 6 Dec, cut by the limit on 7 Dec 09:38: 3.73M / 22.1M / 700M.
  Window of 13 Dec up to 21:18: 3.43M / 21.9M / 630M. So this week stands at 90 to 99 % of where last week was cut:
  the wall is probably one or two hours of agent work away. The «subagent tokens» a workflow reports is NOT this measure.
- PLAN (decided 21:25):
  1. A watcher (background until-loop on the journal's first result line, 2 h) and a fallback check-in at 00:25 UTC, 14 Dec.
  2. When the repair reports: TaskStop wncrwktyq before the re-check spends what is left. Land the repair's SOURCE on epua-design:
     squash-merge gate-G, build-course, sound-list, the clips line for the changed rows, dist-land + run-suites.sh, commit, push,
     canvas. docs/ STAYS at 17cee10's build: the first published build of form 2 waits for the independent re-check.
     Keep /home/user/epu-gG and its epua-app/dist-g: the re-check copies it.
  3. Re-check: resume with Workflow {scriptPath: wf/gate-5.js, resumeFromRunId: "wf_ea972af8-e8f", same args (tip 17cee10)} when
     the budget allows (reset presumably 20 Dec 02:00 UTC). After it (and the re-repair): suites again, docs/, canvas.
  4. Units 6-8 from the merged tree (write-unit-4.js is light on the CPU: may run beside the re-check).
- If the limit cuts the repair agent before it reports: its commits are on epua-wip/gate-G; its notes, scratch scripts and the
  uncommitted patch of 21:20 (C3 under way: check/flows-test.js, check/platform-test.js over 3b636ad) are in the kit under
  gate-repair/agent/. After the reset: land the committed state by step 2 (my suites are the gate), then a smaller workflow for
  what is left of C3 and the re-check (a resume would start the repair stage anew: its call never finished).
