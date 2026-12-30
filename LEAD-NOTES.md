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

## 13 Dec, 23:30 UTC

- The repair agent FINISHED at 23:22 (its notes): gate-G ends on b6a635e (10 commits, pushed to epua-wip/gate-G). Its four
  suites on that tree's build (dist-g, version 21825b5c7a): flows whole 1406 passed, 0 failed, 65 min 37 s; platform PASS
  (11 warnings, 352 states, 15 min 10 s); app-check PASS; sound-test passed. Its report (the journal's result line) was still
  to come at 23:24; a Monitor (blmx4h2xj, 25 min) waits for it.
- USAGE at 23:22: this week 3.50M output / 26.0M cache-write / 649M cache-read; last week's cut was at 3.73M / 22.1M / 700M.
  So the cut is NOT at last week's cache-write figure; by a cost-like weight this week is at about 100 % of last week's cut.
- PLAN CHANGED (23:26), step 2 of the 21:25 plan: I do NOT stop the workflow. Reasons: a stop between the stages risks the
  cached repair result; the re-check agent's first quarter of an hour is reading; and the source landing is small.
  Done: epua-design fast-forwarded to b6a635e (the ten commits carry the trailers and say what they do) and PUSHED
  (the agent's whole suites ran on exactly this tree). Regenerating (assemble-unit, build-course, sound-list) changes nothing.
  Running: the clips line for the three rows of a1u05d4 (p1.x3, p2.x0, r1.l4), log land/G/clips.log; before-state in land/G/.
  Then: figures (land/L/files.py, figs.py), VOICE.md/README, build dist-land, sound-test + app-check (the light gate), commit,
  push, canvas. NOT now: the whole landing suites (they wait until the workflow is over: no timed suite of mine beside an
  agent's), and docs/ (held at 17cee10's build until the re-check has passed).

## 21 Dec, 19:50 UTC (read from the clock)

- WHAT HAPPENED: on 13 Dec at 23:39 UTC the repair reported (result in the journal; dumped to gate-repair/repaired.md); the
  re-check started and was cut at once by the weekly limit («resets Dec 20, 2am (UTC)»). My own turn was cut too, with the
  clips of a1u05d4 made but not committed. The user wrote «please continue»; the worker restarted on 21 Dec with the tree,
  the worktrees and the scratch folder intact. (The block «13 Dec, 23:30» above was written at 23:25 by the clock.)
- DONE TODAY: the notes for the clips (land/G/notes-G.py: VOICE.md part «13 December, late», figures, the listener's
  table, README, one comment of gn-course.js); commit 8affadd «Unit 5, day 4: the two examples that are questions now have
  their clips», PUSHED (origin/epua-design = 8affadd). Build dist-land (EPUA_BUILD_DATE=2026-12-21, version 3678d437c0,
  47 files, 7.85 MB); app-check PASS; the other quick checks in land/G/light.log.
  Figures now: u05 1,169,443 bytes (733,538 gz), 110 clips, 18 shared, 204.2 s; all eight 4,951,697 (3,053,769), 477, 78,
  862.5 s; 959 rows; 620/555; 339 = 234 lines + 105; 119 silent; 581 clips 13.7 MB, 71 left out; F 481, M 71, N 29;
  woman's lines 249: 8.8 %, 170 | 3.1 %, 218; man's 49: 10.6 %, 19 | 4.2 %, 37; 549 lines in 477 clips, 29 of 510 wrong;
  Teach 29 of 30 dialogues, 201 of 205 examples; listener's table 59 recordings (39 + 11 + 9).
- RUNNING (both launched 19:47 UTC, 21 Dec):
  1. Gate, resumed: Workflow {scriptPath: wf/gate-5.js, resumeFromRunId: "wf_ea972af8-e8f", same args} → task w6vefvcg6.
     The repair came from the journal; the re-check runs (agent a44eefdba375e1c3f), then the re-repair if it finds anything.
     The re-check copies /home/user/epu-gG/epua-app/dist-g (built from b6a635e). gate-G stays at b6a635e; epua-design is one
     commit ahead (8affadd: clips, notes, a comment): a re-repair's commits get merged into epua-design afterwards.
  2. Unit 6: Workflow {scriptPath: wf/write-unit-4.js, args {unit 6, wt /home/user/epu-u6, branch units-6-8, backup
     epua-wip/units, corpus, scratch}} → task wdg8uf6c2, run wf_0539b2c3-4e5. units-6-8 = ae4d1af (merge of 8affadd,
     no conflicts, content checks pass), pushed to epua-wip/units.
- NEXT: canvas publish (project files that differ from 17cee10: Goal, Main, Progress, Today boards, gn-course-a1.js,
  gn-course.js, gn-sound-a1-u05.js) after the quick checks. When the gate workflow ends: merge gate-G if it moved, the whole
  landing suites (run-suites.sh; no agent's suites beside it: unit writers are light), docs/ (first build of form 2), canvas.
  When unit 6 is written: review, voice (CPU-heavy: not beside an agent's suites), land. Then unit 7, unit 8, group V.
- BUDGET: the weekly limit cut last week at about 3.5M output / 26M cache-write / 655M cache-read tokens (wf/usage-weeks.js).
  This week (from 20 Dec 02:00 UTC) both workflows and my turns draw on it; a unit is seven agents.
- OPEN DECISIONS from the repairer's report (gate-repair/repaired.md, «not_fixed», «for_the_lead»): the end-of-path card
  with the mission's row (names fewer days); missions that name a place (a1u03d6 «Reikuaápa Ypakarai?», a1u04d2);
  a1u05d5.d4's point (moved to p2 by the repairer); suspicions without a ruling («En total» wording; km of two tabs in one
  round; the level exam's part 1 wrong answers and the notebook; an older build erasing beside this build's tab).

- 19:52 UTC: quick checks all passed (app-check PASS, sound path, content, lint, smoke, deep-holes 426). Canvas updated: Version 27
  (version id 1797882630-084b) = the project files of 8affadd (7 files sent: Goal, Main, Progress, Today, gn-course-a1.js,
  gn-course.js, gn-sound-a1-u05.js).

## 21 Dec, 19:55 UTC (clock read): rulings on what the repairer left for the lead (no file of the repository changed)
- Missions that name a place: BOTH STAY. a1u03d6 «Reikuaápa Ypakarai?» and a1u04d2 «Che angirũnguéra Paraguaigua.» are
  explicit `mission` fields of group L (commit 712bf30), not the rule's blind pick. The brief asks for an example a
  learner could really say to someone as it stands (a greeting, a question, a plan): «¿Conocés Ypacaraí?» is one. Without
  the field the rule would pick «Che ru hasy.» (Mi papá está enfermo) for u3 d6 and «Jaguakuéra oyta.» (Los perros nadan)
  for u4 d2. The rule's «names nobody» is about a person's name; a place can be said to anyone.
- a1u05d5.d4 on page 2: STAYS. Its clue is ^Mávapepa^; two of its three wrong options are answers to another question
  word (Moõpa, Araka'épa), and page 2 holds «Mávapepa rehenói? Che jarýipe.», the model of question and answer.
- The level exam's part 1 and the notebook: BY DESIGN. LevelExam.finishExam sends the misses of parts 1 and 2 when the
  whole exam ends (a sitting put aside sends none); the tester handed in part 1 only.
- The mission's row tapped on another week's path, back shows that day's week: MEANT (as after any sealed day opened).
- «En total» after an older build, km of two tabs in one round, an older build erasing beside this build's tab on a
  form-1 save: LEFT. Each needs a save or a tab of a build before form 2, and no such build was ever public (Pages is off).
- The card where the written path ends, with the mission's row (four of six days unnamed, all six with a mini exam
  open): NOT decided by a ruling: it is a layout job (Main, smoke-boards, flows W, platform). It goes to the app-shell
  re-check (gate C) as a named item: there the row gives way to a door, as on the open callout, or the card is made shorter.

## 21 Dec, 20:03 UTC (clock read): GROUP P prepared (not launched: it waits for the gate to land, both edit gn-app.js and the suites)
- What: (1) THE PLAN WHEN THE COURSE GROWS (owed before unit 6 is published): `plan.more` = pairs [count, day]; the
  plan's own sessions keep their days and pace; new sessions come after, one a day, from the later of the day after
  the last laid day and the day the save met the larger course; the arrival is read in checked() from the save's
  course measure (form 1: 35 for A1); a date the new sessions do not fit before → Progreso says why and offers
  «Rearmar mi plan»; a plan made again carries no `more`; form number stays 2 (more is only written by a copy with
  more course, which fromLater already fences). (2) THE CARD WHERE THE WRITTEN PATH ENDS: made shorter so every day
  is named at rest; the mission costs no name there.
- Worklist: improve-P/WORKLIST.md. Script: wf/improve-4.js (improve-3.js with the save's form 2, 426 holes, flows
  about 66 min, and a new arg `published`: the builds phones hold, in the lead's words). Dry run passes
  (wf/dry-improve-4.out.txt: build 8200, test 5116, repair 8201 characters).
- Launch (after the gate has landed and docs/ holds the first build of form 2, commit X):
  Workflow {scriptPath: wf/improve-4.js, args: {group: "P", title: "a plan that takes in a new unit, and the card
  where the written path ends", worklist: "<SPR>/improve-P/WORKLIST.md", repo: "/home/user/epu-", scratch: "<SPR>",
  wt: "/home/user/epu-iP", branch: "imp-P", backup: "epua-wip/imp5", ports: "8941 to 8949", dist: "dist-p",
  published: "The builds phones hold: docs/ in your worktree is the build published today, the first that saves in
  form 2 (commit X). Before it, six builds saved in form 1: docs/ of commits 8a9117c, 872e705, f9d98cc, bbaeee0,
  bd85b6d and 17cee10 (the newest of form 1, with 35 sessions of A1)."}}
- ORDER NOW: gate lands (suites, docs = form 2) → P (build, test, repair; land) → unit 6 (review, voice, suites with
  FAR_DAY 1..6, land) → V → unit 7 → unit 8 → audit of units 5-8 → gate C (an independent re-check of the app around
  the screens on the build with unit 6: offline, update from each published build, sound fetched late, storage refused).
  Unit 6 is NOT published to docs/ before P has landed.
- This week's allowance so far (20:00 UTC): 144k output / 1.3M cache-write / 35M cache-read of about 3.5M / 26M / 660M.

## 21 Dec, 22:59 UTC (clock read): the check-in fired; both workflows alive

- GATE (run wf_ea972af8-e8f): the re-check ended 21:57 with FOUR findings and SIX weak checks (its whole result:
  $SPR/gate-recheck/result.md). The re-repair agent (aa8759581c5408374) started 21:58; notes in
  $SPR/gate-repair/PROGRESS-2.md; first commit on gate-G: 9bfa748 «A site with less course than the one published
  before it is no longer built under the same form number» (build.mjs saveOf() guard, app-check, flows R22).
  Findings: F1 (medium) a course made smaller at the same form locks learners out; F2 (medium) a tab that stopped
  saving still says «¡Día 1 completo! Quedó sellado en tu tarjeta.», and a mere look in a second tab is what stops it;
  F3 (low) a fenced copy's code is thinner; F4 (low) an older tab not told can erase over the form-2 save and the
  repaired tab merges into the fresh start.
  The re-repairer's design (its notes): a look writes nothing (drop «|| !wrote»); a running tab that finds a later
  save ends at once as replaced() does; a copy that opens fenced is sent back at the first change it cannot save;
  F1(b) a marker beside the save and, at the second opening on a later save of THIS form, an offer to go on here
  (it says this conflicts with the letter of ruling A2 and will report); F3 the fenced copy exports the stored save
  whole; F4 a stored save of a lower form than the tab last read = another progress; the weak checks; exit code 3
  when groups are skipped.
- What I will look at in F1(b) when it reports (the workflow's agents cannot be messaged): the offer must not be
  reachable in an ordinary update (two tabs across a publish; the old worker's few seconds); the words true; what is
  lost said before the tap; the taken-over save well formed; checks and broken copies for it. If it is not safe,
  the ruling is: keep F1(a) (the build's guard + R22 + README's rule) and take the offer out.
  A sounder gate than «second opening», should a third round be needed: ask the site (save.json fetched from the
  network, never from the worker's cache): offer only when what is published has no more course than this copy.
- UNIT 6 (run wf_0539b2c3-4e5): two writers and two checkers done (results dumped to $SPR/unit-06/lead/r0..r3.md);
  the fixer started 22:20. Checker B: no wrong key, no false form, no broken voice rule; one ambiguous option
  (a1u06d6.d2 «Ko'ág̃a»), two weak sentence builds, test item 1 weak, wording. For me at the voice: silent.json has
  no unit 6 key yet; written-only examples a1u06d5.p1.x3 and .x4.
- Next check-in: trig_012cAkvfxfYwUccHVxH17QPD, 01:29 UTC 22 Dec.

## 22 Dec, 00:30 UTC (clock read): UNIT 6 WRITTEN (workflow wf_0539b2c3-4e5 ended, 7 agents, no error)

- Branch units-6-8 in /home/user/epu-u6: d41b25a (the resolver's last) + my 689f7bf (voice preparation), backed up to
  epua-wip/units. Results dumped: $SPR/unit-06/lead/r0..r6.md (writers A, B; checkers A, B; fixer; blind solver; resolver).
- 92 items (73 choice, 19 build), week test 20 items (3 heard: a1u06t.18 to 20). Blind solve 92 of 92; a1u06d3.e3 was
  changed AFTER it (tiles re, japo, ta: rejapóta) and not solved blind since: accepted (a three-tile word build; the
  other five orders are no word). 22 checker issues, all accepted by the fixer. Build passes with the two old warnings.
- MY READ (rules, examples, words, skills of all six days; the test's list): nothing false found. Rulings on the
  fixer's and resolver's «for the lead»:
  1. Day 2's listening asks about Vicente (hangs on «Nahániri. Ohókuri Paraguaýpe.», kept in both voices on 13 Dec):
     ACCEPTED; if the clip is not kept at production, go back to the plan's question (only a1u06d2.r1 + skill change).
  2. The four changes of the plan's own wording (a-A04, a-A06, b-B4, b-B10) and the three fixes that are not the
     checker's own proposal: ACCEPTED.
  3. távape in Spanish: unit 2's card says «en el pueblo, en la ciudad»; unit 5 writes «al centro» (10 places), unit 6
     «al pueblo» (31) with a bridge in a1u06d1.p1.x0's parts. FOR THE AUDIT of units 5 to 8 (one word, or the bridge).
  4. Minutes 16.3 to 16.9 by the reckoner under a page that says 15 (limit 1,050 s): fine.
  5. «Pyhareve» as a wrong answer for «mañana» (a1u06d3.c1, a1u06t.10): the teacher's question, recorded by them.
- VOICE PREPARATION DONE (689f7bf): sound/silent.json names a1u06d5.p1.x3 and a1u06d5.p1.x4.l? (written only) and holds
  the resolver's 43 form entries (forms now 225); notes/REVIEW-NEEDED.md's opening counts unit 6.
  Dry run on the units branch (after build-course + sound-list; generated files put back, NOT committed):
  A1 1147 rows; «130 clips to say (F 112, M 14, N 4; 8 slow takes), 581 keep the take they have», every check passed.
  THE RUN (CPU-heavy, about 20 to 30 min with make-sound and hear-sound; ONLY when no agent runs suites), in
  /home/user/epu-u6:  node tools/build-course.mjs && node tools/sound-list.mjs A1 && python3 tools/make-tts.py --out
  sound/A1/voz --verify --changed && node tools/make-sound.mjs sound/A1/voz --manifest sound/A1/voz/manifest.json
  --kind synthetic && python3 tools/hear-sound.py sound/A1/voz   (env: HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1
  HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH; never print the log raw). Then: rulings on what was left out (a
  listening line: a person rules; the four narrator lines are new), VOICE.md's table, commit with the generated files.
- Unit 6 is NOT merged into epua-design and not published before group P has landed.
- Unit 7 is not launched yet: the week's allowance goes to the gate and to group P first.
- Week's usage at 23:55 UTC 21 Dec: 2.49M out / 9.2M cw / 333M cr = about 286 of about 580 weighted units (out×25 +
  cw×6.25 + cr×0.5 per million; the two full weeks both ended at 581 and 584): 49 %.

## 22 Dec, 01:34 UTC: THE SITE HAS NOT DEPLOYED SINCE 17 NOV (found by asking GitHub)
`gh api 'repos/jorycook/Epu-/deployments?per_page=100'` (the /pages path itself is refused by the proxy; the site's
host jorycook.github.io is not reachable from here). `has_pages` is true; the site's address is
https://jorycook.github.io/Epu-/. 26 deployments: every push to epua-design from 4 Nov (f8b610e) to 17 Nov 19:51 UTC
(4f8da7e) deployed; then ONE deployment from `main` at 4c41744 on 18 Nov 18:39 UTC (success; the 17 Nov one turned
`inactive`), and nothing since. `main` holds only the initial commit (.gitattributes). So someone set the site's source
to `main` on 18 Nov (only the owner can), and since then the address serves a branch with no page.
WHAT IT MEANS
 - Nothing landed after 17 Nov has been visible to the user: units 5, the improvement groups, the voice as it ships.
 - The six builds the checks call «published before» (FORM1 in check/flows-test.js: 8a9117c, 872e705, f9d98cc,
   bbaeee0, bd85b6d, 17cee10) never reached a phone. The comment «f9d98cc is the build the phones ran» is not so.
 - The builds a phone may hold are the seven distinct docs/ that deployed (sw.js VERSION): 0023d94a7e (f8b610e, 4–8 Nov),
   6921b49bee (322ec06, 8–10 Nov), 3d02b1e85c (a55427c), cd02b5f64f (b15a8cb), dded30a2dc (d0aaaa3, 10–17 Nov, the
   longest), 1d792818a7 (2d31297), 4825426a30 (4f8da7e, 17–18 Nov, the last). gn-app.js is 38 KB up to d0aaaa3 and
   81 KB from 2d31297; 4f8da7e's gn-app.js and engine are NOT byte-equal to 8a9117c's (16 docs files differ).
 - Pushing docs/ publishes nothing until the owner sets Settings → Pages → Branch `epua-design`, folder `/docs`.
   When they do, the tip's docs/ goes live at once and every later push deploys again.
OWED (task #8): tell the user first thing; after the gate lands, run the save-read and update steps from d0aaaa3 and
4f8da7e (flows-test.js has builtBefore(commit); line ~3846 loops over FORM1) to the form-2 build; correct the comments;
give group P's `published` text and gate C the right list. Not to do: push to main or touch the setting (the owner's).
Usage at 01:30 UTC: 2.60M out / 11.5M cw / 363M cr = about 318 units of about 580 (55 %).
The gate agent at 01:26: its first whole flows run ended with 14 problems in OLD steps (I4, K2 ×8, K5, K6 ×4), all
checks that read the stored save after the app had only read it (the app now writes at a change, not at a look);
it adapted those checks (uncommitted then: USED_CHIP, `kept`/`handed` take a missing field for an empty one) and
is re-running part I and K2, K5, K6. My read of that diff: the adaptations are right, none hides a loss.

## 22 Dec, 03:15 UTC (clock read): WHAT THINGS COST, AND THE ORDER FROM HERE
Measured per workflow from the agents' transcripts (units = out x 25 + cache-write x 6.25 + cache-read x 0.5, per
million; a week is about 580): UNIT 6's WRITING WORKFLOW COST 176.7 UNITS (seven agents, 26 to 32 each), not the 65 I
had guessed: a week buys three units' writing and nothing else. The gate workflow so far 295 (first repair 151,
re-check 49, re-repair 95). The week 20 Dec stands at 349 (60 %) at 03:05.
WAITING IS WHAT COSTS: agents have a five-minute cache. The re-repair agent woke 18 times after more than 300 s and
each time wrote its whole context again (about 330k tokens, 2.1 units): 35 units for waiting alone. A wake inside
five minutes is a cache read (0.17 units). RULE now in improve-4.js and voice-v.js and in live-1.js: «sleep 270» at
most, never a foreground command of five minutes. (My own turns have the one-hour cache.)
ORDER (decided now): 1. gate reports; I review, merge gate-G into epua-design. 2. Unit 6's voice run (epu-u6, when
no timed suite runs), commit, merge into epua-design: gate and unit 6 land in ONE build (trial merges of both are
clean: git merge-tree). 3. Build dist-land, then the whole landing suites pinned to processors 0-2 (taskset -c 0-2)
WHILE the live-builds check runs on processor 3: Workflow {scriptPath: $SPR/wf/live-1.js, args: {repo:
"/home/user/epu-", scratch: "$SPR", dist: "/home/user/epu-/epua-app/dist-land", ports: "8951 to 8959", cpu: "3"}}
(a tester on the seven builds that really deployed, then a verifier; dry-run output wf/dry-live-1.out.txt).
4. docs/, push, canvas. A finding of the live-builds check that needs the app changed means a second docs build.
5. Group P, then V. Units 7 and 8 after the reset of 27 Dec.
Why unit 6 before P after all: P guards plans against a unit that appears later; no phone holds a plan from a build
with five units (none deployed), and the old phones' plans meet units 5 and 6 at once whatever P does.

## 22 Dec, 03:43 UTC (clock read): THE SECOND REPAIR REPORTED AND IS ON THE WORK BRANCH
Workflow wf_ea972af8-e8f ended (3 agents, no error). Result of the re-repair: $SPR/gate-rerepair/result.md (head of
gate-G 42d460a; flows whole 1447 passed 0 failed 74.3 min, platform PASS 356 states 11 warnings, app check PASS,
sound test passed; 11 broken copies each fail the step that names them). Its ten points for the lead: all accepted
(«Seguir acá» stays; the `.fenced` note; the Spanish as it is; a copy kept off cannot study; form 1 becomes form 2
at the first change; the guard reads HEAD:docs; exit code 3).
DONE: `git cherry-pick b6a635e..gate-G` on epua-design: 44b02d6, 50e9a9c, 8f65345, 2e351d4, 9d475e5, e6a4117 (tree
equals the trial merge); pushed (8affadd..e6a4117). docs/ untouched (still 17cee10's build).
DONE: units-6-8 rebased onto e6a4117 in /home/user/epu-u6: tip bb37b77 (tree equals the trial merge of both).
NOT yet pushed to epua-wip/units (force push owed after the voice commit).
RUNNING since 03:42:44: unit 6's voice run, background task b6ju0nn4e, log $SPR/unit-06/voice-run.log (stages end with
«exit <stage> <code>»; never print the log raw: grep the exit lines and the totals).
NEXT: read the run's totals and what it left out; rulings; VOICE.md's table; commit with the generated files
(project/gn-course-a1.js, gn-sound-*.js, sound/A1/manifest.json, lista.csv, voz/); fast-forward epua-design to it;
build dist-land (EPUA_OUT=dist-land EPUA_DOCS= EPUA_BUILD_DATE=2026-12-22); bash $SPR/land/run-suites.sh (two streams,
about 85 to 100 min, nothing else on the machine); docs; push; canvas. THEN the live-builds check (live-1.js),
sequential, not beside the suites (tokens, not hours, are what is scarce; a flaky run costs tokens).

## 22 Dec, 04:02 UTC (clock read): A RESTART AT ABOUT 03:57; THE DISK KEPT EVERYTHING
The container restarted while unit 6's voice run was in make-sound.mjs (task b6ju0nn4e lost). The scratch folder, the
worktrees, the venv and the models are all there. The voice tool's stage had ENDED (exit 0, 03:56:22, 13.5 min): 130
clips said, 581 kept; log $SPR/unit-06/voice-run.log (lines 23 to 223). Left out by --verify for unit 6: the single
word «aháta» (a1u06d1.s1b, and the rows that share it: a1u06d2.s2a, a1u06d6.s0b; heard «ahasa» / «aháza»),
«vy'a guasu» (a1u06d5.w.vyaguasu; «my'aguasu» / «mby'a guasu»), two slow takes (a1u06d2.r1.l2.slow,
a1u06d4.r1.l2.slow: the slower versions of those two listening lessons cannot be put together, as in unit 5).
«ahákuri» (a1u06d2.s2b): no recogniser writes its acute; not left out.
RUNNING: a second run of the two words with other takes (task b8m08cuxr, log $SPR/unit-06/voice-run2.log:
--only a1u06d1.s1b a1u06d5.w.vyaguasu --redo --seed 7919 --tries 6). THEN make-sound.mjs and hear-sound.py again
(the restart cut make-sound at clip 322; no sound file had been written).

## 22 Dec, 04:45 UTC (clock read): UNIT 6'S CLIPS ARE MADE; THREE LINES OF DAY 4'S LISTENING ARE BEING SAID AGAIN
- Second run of «aháta» and «vy'a guasu» (6 tries each): both wrong again; they stay out. No screen asks for «aháta»
  alone (its three pair rows are the unused halves); «vy'a guasu» is one scene word of day 5.
- The whole line (voice-run3.log): nothing to say, make-sound 9 min 20 s (u06 written, 8 files «as they were»),
  hear-sound 9.5 min: 667 lines in 581 clips of 9 files, 303 clips of one or two words none heard wrong, 45 of the
  624 Guarani lines heard wrong (29 of 510 before: 16 are unit 6's), 0 may not ship.
- My ruling by 4(b): day 4's listening lesson (a1u06d4.r1) turned on «Upévare che aháta nde rógape.», which both
  recognisers wrote «che raháta» / «he'rahata» in every hearing. Trial of seven seeds in $SPR/unit-06/retake (k0..k6;
  read with node $SPR/unit-06/retake/read.js $SPR/unit-06/retake '<row regex>'). The fourth seed (k3, --seed 23757)
  gives: l4 «che aháta» from the large recogniser in all three hearings; l1 right letters from the large one in all
  three and from the independent one in one; l0 (narrator) right in all three (the folder's take: «visitar a a la
  mañana», «casa de kin»). RUNNING (task bikgyfbbi, log $SPR/unit-06/voice-run4.log): --only a1u06d4.r1.l0
  a1u06d4.r1.l1 a1u06d4.r1.l4 --redo --seed 23757 --tries 1, then the whole line again.
- Left as they are, for the listener's table: «ndoumo'ãi» heard «ndomo'ãi» / «ndoomo'ãi» by both in both examples
  that say it (a1u06d4.p2.x1, a1u06d4.p2.x4.l1; the sixth seed gives the u to both and «ko'ẽvo» for ko'ẽrõ: not
  taken); the man's «Ko'ẽrõ jajapóta so'o mbichy. Rejútapa?» («jejapóta»); «Ka'akupépe» after aháta/jaháta without
  its puso; «Ana» at the end of a question («áma»); «jueves» («juéres», «huébes»).
- Two speakers: 11 exchanges in unit 6, the man higher in one: «Ko'ẽrõ jajapóta so'o mbichy. Rejútapa?» 136 Hz
  before the woman's «Ajúta. Aguyje!» 124 Hz (121 to 124 in five seeds: the model's way with it).
- Figures scripts: $SPR/unit-06/lead/files.py (the files table, python gzip 9 as the notes use), totals.js (keys,
  silent rows by reason, examples, lessons), u6-facts.js (unit 6's keys and exchanges), $SPR/land/L/figs.py (the
  table «The whole set, heard»). Unit 6's file is the largest: 0.77 MB as sent, 15.4 s at 400 kbit/s, 20 s covers
  down to about 310 kbit/s (before the retakes; measure again).
NEXT: figures → notes script ($SPR/unit-06/lead/notes-u6.py, anchors as $SPR/land/L/notes1.py) → engine comment
(project/gn-course.js 1210) → commit in /home/user/epu-u6 → push epua-wip/units → ff epua-design → dist-land →
bash $SPR/land/run-suites.sh → docs → push → canvas → live-1.js.

## 22 Dec, 05:21 UTC (clock read): UNIT 6 WITH ITS VOICE IS ON epua-design (9c83432, pushed); THE LANDING IS NEXT
- After the hand retake I found the slow takes of a1u06d4.r1.l1 and .l4 still had the old seed (the manual says to
  name <key>.slow in the same command). Said again (voice-run6.log): l4.slow stays, l1.slow left out by --verify.
  Final folder: 706 clips (F 590, M 83, N 33; 17.2 MB), left-out 76 (1.9 MB); 132 of 1147 rows without a clip
  (72 rule, 40 --verify = 11 short + 29 slow, 20 cannot be put together); 70 of them asked by a screen.
- «Nothing changed» trial after that (voice-run7.log, 05:09:02 to 05:19:35): SUMS EQUAL 858 files, STATUS EQUAL.
  (An earlier one, voice-run5.log, before the slow takes: equal too.)
- The trial of seeds had EIGHT complete seeds (k0..k7), not seven: the notes say eight, seventeen minutes.
- Notes applied with $SPR/unit-06/lead/notes-a.py (README, briefs, voz README, engine comment; vals-final.json) and
  notes-b.py (sound/VOICE.md: head, In one screen, 4(b) «Unit 6 (22 December)», the 20 s paragraph, listener's
  item 18 tables and new item 22, the manual's bullets, the part «22 December: unit 6» from part-u6.md). Every
  figure was checked against the logs and the final files before applying.
- Committed in /home/user/epu-u6 as 9c83432 (147 files), pushed to epua-wip/units, epua-design fast-forwarded and
  pushed. docs/ is still the build of 17cee10.
- NEXT: cd /home/user/epu-/epua-app && EPUA_OUT=dist-land EPUA_DOCS= EPUA_BUILD_DATE=2026-12-22 node build.mjs →
  bash $SPR/land/run-suites.sh (13 exit lines in $SPR/land/suites/all.log; nothing else on the machine) → docs/ →
  commit «The site rebuilt with …» → push → canvas (adds project/gn-sound-a1-u06.js; changed gn-course-a1.js,
  gn-sound-index.js, gn-course.js) → live-1.js (re-read it first) → group P → group V.

## 22 Dec, 05:24 UTC (clock read): THE LANDING SUITES RUN (task bp61x27pe, started 05:22:18); I WAIT FOR THEM
- dist-land built at 05:22 with EPUA_BUILD_DATE=2026-12-22: 48 files, 9.23 MB, version caa1188bfa; form 2, {"A1":42}.
- Kit pushed: epua-wip/probe = 9f802d6 (unit 6's lead scripts, retake scripts, run logs, LEAD-NOTES).
- USAGE at 05:22 UTC: week of 20 Dec = 396 units of about 580 (out 2.94 M, cache-write 16.9 M, cache-read 433 M).
  My solo work costs about half a unit a turn (47 units since 03:05). 184 left until 27 Dec 02:00 UTC.
  Plan for them: the landing (about 10), the live-builds check (live-1.js, two agents, perhaps 100 to 140), the
  rest for solo fixes. Group P, group V, units 7 and 8, the audit and gate C wait for the reset.
- A fallback check-in is scheduled for about 07:18 UTC (send_later «Check the landing suites»): delete it
  (delete_trigger) when the suites' own notification has woken me.
- live-1.js re-read: unchanged in intent (tester about two hours, verifier about ninety minutes, CPU 3, ports
  8951 to 8959, dist = /home/user/epu-/epua-app/dist-land). Launch it only after the suites have ended.

## 22 Dec, 07:37 UTC (clock read): THE LANDING SUITES ENDED 07:09: 11 OF 13 PASSED; TWO FAILED AND ARE BEING REPAIRED
- all.log: platform, platform-d1/d3/d4/d5/d6, content, lint, smoke, deep-holes, sound-test = exit 0. flows = exit 1
  (1446 passed, 1 failed). app-check = exit 1 (1 problem). dist-land is unchanged (version caa1188bfa).
- FLOWS, W4: «every written unit whose questions name their pages has questions in that list, placed by a reader:
  three of each unit at least» → [{"unit":6,"inTheList":0}]. The list is PAGES in check/flows-test.js (≈ line 7286):
  question id → page id, written by a reader. Unit 6 has 68 questions that name a page (c1, d1..d6, e1..e3 of six
  days; t.7..t.14) on ten pages. Blind material: /tmp/claude-0/s/063964463969/scratchpad/unit-06/w4/blind/{pages.md,questions.md,questions-rev.md,ids.json}
  (dump.js makes it; the lesson's own answers are in /tmp/claude-0/s/063964463969/scratchpad/unit-06/w4/key.json, outside the readers' folder).
  Workflow place-unit-questions (task w038ym8w0, run wf_2d923154-363): two blind readers, then a judge for the
  disputed ones. NEXT: read its result; add unit 6's entries to PAGES (those on which both readers and the lesson
  agree; the review day's and the week test's first); where the readers agree against the lesson, read the question
  myself and correct the lesson's «point» if they are right (that changes the build: ALL suites again).
- APP-CHECK: «opened with a newer build waiting, the app should switch to it before the first tap». A RACE IN THE
  CHECK, not in this build: the page that has just restarted looks for a newer build 1.7 s after it opened; the check
  built the next build at once, which holds the script (and its server) four seconds; the look is answered the instant
  the build ends, the check reloads at that instant, the newer worker installs while the reloaded page is loading,
  Chromium stops the old worker, a request of the loading page restarts it, and the newer worker stays «installed»
  (waiting). With Playwright (a debugger on every worker) it waits until the page goes, and a reload then hangs 30 s+.
  Probes: /tmp/claude-0/s/063964463969/scratchpad/land/L/update-probe.js (8 rounds: 1 failed), update-probe-2.js (12 rounds on this build: rounds 9 and 12
  failed so, round 10 in their wake; 12 rounds on the build before unit 6, /home/user/epu-gG: round 10, and 11 in its
  wake). With WAITCHECK=1 (the look answered before the build): 22 rounds of 22 switched; worker changed at 1726 ms.
  REPAIR in epua-app/check/app-check.js (uncommitted): the server counts answered sw.js requests («looks»); the first
  update step waits for controllerchange (not 2500 ms); the second waits for the restarted page's look before building.
  Six runs in a row started 07:36 (/tmp/claude-0/s/063964463969/scratchpad/land/suites/app-check-fix-N.log, .all).
- STILL TO LEARN (for learners, not for the check): in a browser with no debugger on its workers, how long does a
  newer worker left waiting that way wait, and does a reload hang? Script ready: /tmp/claude-0/s/063964463969/scratchpad/land/L/update-raw.js (Chromium
  started by hand, page-only DevTools session). Run it when the six runs have ended. This is task #8's ground too.
- The fallback check-in (trig_015DPqvebRxLb8FrdKjGhS2e) is deleted.

## 22 Dec, 08:06 UTC (clock read): BOTH FAILURES REPAIRED AND PUSHED (c21fa2c); SECOND FULL SUITE RUN STARTED 08:06 (task bk93eo6oc)
- epua-design = origin = c21fa2c «Unit 6's questions read against its pages: three name another page, and all 68 are
  in the readers' list». dist-land rebuilt 08:01 with EPUA_BUILD_DATE=2026-12-22: 48 files, 9.23 MB, version e94f449159.
- W4: workflow place-unit-questions (wf_2d923154-363; 3 agents, 392 k subagent tokens, 21 min): readers A and B agreed
  with each other on all 68 and with the lessons on 65; the judge sided with the readers on the other three:
  a1u06d1.d1 p1 → p2; a1u06d3.d5 → a1u06d1.p1; a1u06d3.e3 → a1u06d1.p2 (changed in content/a1/parts/u06-d1.json and
  u06-d3.json; u06.json and project/gn-course-a1.js rebuilt; content check passes; sound list unchanged). PAGES in
  check/flows-test.js now has 109 entries (68 of unit 6). ONLY=W on the new dist-land: 123 passed, 0 failed (4 min).
  Readers' files: /tmp/claude-0/s/063964463969/scratchpad/unit-06/w4/{table.json,journal-results.json,key.json,blind/}. brief/CONTENT-BRIEF.md says how
  a page is chosen and that two readers place a unit's questions before it is published; README says what was moved.
  FOR UNITS 7 AND 8: write-unit-4.js must get a stage that does this reading (dump.js + two blind readers + judge),
  and the PAGES list must get the unit's entries, BEFORE the landing suites.
- APP-CHECK: repaired (waits for the restarted page's look before the next build; waits for controllerchange instead
  of 2.5 s). Six runs in a row passed (07:38 to 07:48). Experiments without a debugger on the workers
  (/tmp/claude-0/s/063964463969/scratchpad/land/L/update-raw.js, logs update-raw-2.log and -3.log): 23 racy rounds + 6 racy rounds with the page asking
  its old worker for a file every 4 ms: the newer worker took charge at about 0.15 s in all 29. So the hold-back and
  the hung reload are Playwright's (a debugger on every worker), not learners'. No app change.
- A fallback check-in is scheduled for 10:05 UTC (trig_016Ekm5uqHyThwZjmC3MF75r): delete it when the suites' own
  notification has woken me.
- NEXT when the 13 exit lines are all 0: cd /home/user/epu-/epua-app && EPUA_BUILD_DATE=2026-12-22 node build.mjs
  (dist → docs) → diff -rq docs epua-app/dist-land → commit «The site rebuilt with …» → push → canvas (list files
  first; adds project/gn-sound-a1-u06.js; changed gn-course-a1.js, gn-sound-index.js, gn-course.js) → remove
  /home/user/epu-gG → kit push → then task #8 (live builds), minding the week's units.

## 22 Dec, 08:09 UTC (clock read): WAITING FOR THE SECOND SUITE RUN (ends about 09:55 UTC); READY FOR AFTER IT
- /tmp/claude-0/s/063964463969/scratchpad/wf/place-unit-2.js: the placement workflow, general in the unit (dry-run with stand-in agents: parses, sends
  a disputed question to the judge). Steps for units 7 and 8: /tmp/claude-0/s/063964463969/scratchpad/unit-06/w4/STEPS.md (kit: unit-06-w4/STEPS.md).
- /tmp/claude-0/s/063964463969/scratchpad/wf/live-2.js = live-1.js + (a) a rule about the service worker under Playwright (wait for the page's own look
  before switching the folder; a hold-back or a hung reload is no finding until seen in a hand-started Chromium;
  head 3's timing in the hand-started one for d0aaaa3 and 4f8da7e), (b) args.shared === false says the machine is
  free (no taskset). LAUNCH AFTER THE LANDING, machine free:
  Workflow {scriptPath: "/tmp/claude-0/s/063964463969/scratchpad/wf/live-2.js", args: {repo: "/home/user/epu-", scratch: "/tmp/claude-0/s/063964463969/scratchpad",
  dist: "/home/user/epu-/epua-app/dist-land", ports: "8951 to 8959", shared: false}}
  Measure the week's units first (nice -n 19 node /tmp/claude-0/s/063964463969/scratchpad/wf/usage-weeks.js /root/.claude/projects/-home-user-epu-).
- Canvas after the landing: four files changed since Version 27: project/gn-course-a1.js, gn-course.js,
  gn-sound-index.js and the new gn-sound-a1-u06.js.

## 22 Dec, 10:00 UTC (clock read): LANDED. docs/ = the tested build, pushed (7852e24); canvas Version 28
- Second suite run (08:06–09:53 UTC): 13 of 13 exit 0 (flows 1447 passed, 0 failed, 76 min; platform PASS 12 warnings,
  365 states; far days PASS; app check PASS; sound path, content, lint, smoke passed; deep-holes 426 as before).
- docs/ rebuilt with EPUA_BUILD_DATE=2026-12-22 from c21fa2c: 48 files, 9.23 MB, version e94f449159; diff -rq against
  epua-app/dist-land: identical. Commit 7852e24 «The site rebuilt with saved progress safe between versions and unit 6
  «Ayer y mañana»», pushed; origin/epua-design = 7852e24.
- Canvas: Version 28 (version id 1797933319-8f1c): gn-course-a1.js, gn-course.js, gn-sound-index.js changed,
  gn-sound-a1-u06.js new; every other project file has the checksum of the repo's.
- /home/user/epu-gG removed, local branch gate-G deleted (its six commits are in epua-design as the same patches:
  git cherry said so); origin's epua-wip/gate-G (42d460a) is still there: deletable.
- Fallback check-in trig_016Ekm5uqHyThwZjmC3MF75r deleted.
- USAGE at 09:55 UTC: week of 20 Dec = out 3.311 M, cw 17.617 M, cr 455.19 M = 420.5 units of ≈ 580 (≈ 160 left;
  reset 27 Dec 02:00 UTC). The two earlier weeks ended at 581.7 and 584.3.
- LIVE-BUILDS CHECK (task #8): scouted by the lead: builds unpacked in /tmp/claude-0/s/063964463969/scratchpad/live/builds/<commit>, each commit's
  checks and sources in /tmp/claude-0/s/063964463969/scratchpad/live/checks/<commit>. Three shells: f8b610e alone; 322ec06 = a55427c = b15a8cb = d0aaaa3
  byte for byte (gn-app.js 38,449); 2d31297 and 4f8da7e the larger. All seven: same key, save text {"v":1,…fields},
  fields up to d0aaaa3 = started … exposure (15), the two last add seen, seenLate, voice (= today's list); same
  cache prefix, same hand-over design (skipWaiting, claim, restart at a quiet moment), a «wrote» flag (first change
  rewrites the save in the build's own form). Only the larger shell has fromLater (keeps off a higher form).
  Script: /tmp/claude-0/s/063964463969/scratchpad/wf/live-3.js (= live-2 + these facts + time boxes by args). LAUNCHED at 10:00 UTC with
  {repo: "/home/user/epu-", scratch: "/tmp/claude-0/s/063964463969/scratchpad", dist: "/home/user/epu-/epua-app/dist-land", ports: "8951 to 8959",
   shared: false, minutesTest: 100, minutesVerify: 70}. Expected cost 85–110 units. While it runs: NO browser and no
  CPU-heavy job of mine (the tester times hand-overs); text work only.

## 22 Dec, 10:01 UTC (clock read): WAITING FOR THE LIVE-BUILDS CHECK (workflow task wrougts8v, run wf_0db86f03-a3f)
- Launched 10:00 UTC; tester ≈ 100 min, then verifier ≈ 70 min: expected end ≈ 13:00 UTC (fallback check-in trig_01BUkkuyzJer5pXT4b8fvKgs at 13:27 UTC: delete it once the notification has come). Its transcript dir:
  /root/.claude/projects/-home-user-epu-/430b6c9f-00ab-547a-bf2b-cc44a7533d75/subagents/workflows/wf_0db86f03-a3f
  (journal.jsonl holds each agent's result). The tester's notes: /tmp/claude-0/s/063964463969/scratchpad/live/NOTES.md; scripts /tmp/claude-0/s/063964463969/scratchpad/live/scripts;
  the verifier's: /tmp/claude-0/s/063964463969/scratchpad/live/VERIFY-NOTES.md, /tmp/claude-0/s/063964463969/scratchpad/live/verify. Resume if cut off:
  Workflow({scriptPath: "/tmp/claude-0/s/063964463969/scratchpad/wf/live-3.js", resumeFromRunId: "wf_0db86f03-a3f", args: the same}).
- AFTER IT: read both results; for each confirmed finding decide: can the new build help? (a fix in epua-app/src or
  project/, with its check, then the suites again and a new docs/), or is it to be told to the user. Then correct
  README («Every build published before this one wrote form 1 and keeps off a save of a higher form when it
  studies»: the five small-shell builds wrote form 1 too but have no fromLater) and the comments at FORM1 in
  check/flows-test.js (the six builds there never reached a phone; the seven that did are f8b610e 322ec06 a55427c
  b15a8cb d0aaaa3 2d31297 4f8da7e). Measure the week's units before anything else large.
- UNITS 7 AND 8 (after 27 Dec 02:00 UTC), runbook: (1) /home/user/epu-u6 (units-6-8) is at 7852e24 now, backup
  epua-wip/units too; (2) Workflow {scriptPath: "/tmp/claude-0/s/063964463969/scratchpad/wf/write-unit-5.js", args: {unit: 7, repo: "/home/user/epu-",
  wt: "/home/user/epu-u6", branch: "units-6-8", backup: "epua-wip/units", corpus: "/tmp/claude-0/s/063964463969/scratchpad/corpus", scratch: "/tmp/claude-0/s/063964463969/scratchpad"}}
  (= write-unit-4 + the rule on «point» for writers and checkers; dry-run with stand-ins passed); (3) the lead reads
  the result, builds, sound list, the voice line; (4) the page reading: /tmp/claude-0/s/063964463969/scratchpad/unit-06/w4/STEPS.md with
  /tmp/claude-0/s/063964463969/scratchpad/wf/place-unit-2.js; (5) merge, dist-land, ONLY=W, the suites, docs/, push, canvas.

## 13:03 UTC 22 Dec — LIVE-BUILDS CHECK DONE; F1 REPAIR WRITTEN; LANDING SUITES RUNNING (started 13:02 UTC)

Live-builds check (workflow wrougts8v; tester + verifier; results in /tmp/claude-0/s/063964463969/scratchpad/live/found.md and verified.md):
- A plain update from each of the seven November builds loses nothing (one opening, 2.8–3.3 s; offline; codes taken).
- F1 (+F1-b): a page of one of the FIVE small-shell builds (f8b610e, 322ec06, a55427c, b15a8cb, d0aaaa3) left open
  writes form 1 over the new build's form-2 save (echo 10–14 ms after the first save, and at every own change);
  the new tab was thrown to the week path; voice, seen, used log, runs, later steps lost. 2d31297/4f8da7e keep off.
- F2: every old build calls the new build's progress code «Ese código no sirve». No change; told in README.
- F3: «N días atrás» for a learner who had finished the old course (40/36/14/14/12/7/6). Group P's subject:
  added to /tmp/claude-0/s/063964463969/scratchpad/improve-P/WORKLIST.md (script: /tmp/claude-0/s/063964463969/scratchpad/live/scripts/rich.js <commit> pace).
- N1: a reload at the instant of hand-over gives old page + new scripts (f8b610e's page has no sound index).

REPAIR (uncommitted until the suites pass; files: epua-app/src/gn-app.js, Shell.dc.html, index.html, build.mjs,
check/flows-test.js [R27, R28, SERVED, SERVED_BLIND], README.md):
- F1: the save is stored twice (KEY and KEY + '.copy'; put()). A lower-form save that goes on from the copy
  (goesOn: both started; no first-five step and no week test of the copy missing; level/plan NOT required since
  ~12:55 UTC: the old engine's level change is an ordinary write) is read made whole (wholeAgain/raise) at start,
  heard, remember, takes, holding, keptNow. Nothing written on reading. Notice «Una versión vieja guardó tu
  progreso» (kit.older; Shell). Storage listener now reads stored() instead of e.newValue.
- N1: data-gn-doc on <html> = hash of the page as built; gn-app.js reloads once when the page is not its build's
  (sessionStorage KEY + '.doc').
- Scratch tests: /tmp/claude-0/s/063964463969/scratchpad/f1/t/tabs2.js (all seven builds: exit 0 in both orders, in a lesson, with the worker),
  /tmp/claude-0/s/063964463969/scratchpad/f1/t/vf1.js (week test under way: goes on; a fresh tab offers «Seguir con la prueba»),
  repo steps R27 (20 checks with R28) pass on dist-f1 (version f9edcd4529 = dist-land now).
- Old engines: remember() replays over what is stored at write time (f8b610e and d0aaaa3 read); notebook entries
  are never removed (cleared: true); a level pick writes { level, plans[was] = plan, plan: plans[lv] || null,
  cur: null, tp: 0 }; an A1 learner cannot pick A2 by taps in Levels (only levels they were placed at).
- Known leftovers (README): a copy with nothing done is gone on from by any started save; an old page's own
  wording; F2.

NEXT: suites end ≈14:50 UTC → commit + push (source + checks + README; docs/ later) → measure units → ONE
adversarial verifier (workflow) on the repaired build → fixes → affected suites → docs/ → push → canvas untouched
(project/ unchanged). Units at 12:48 UTC: 488.6 (≈91 left of 580).

## 14:52 UTC 22 Dec — REPAIR COMMITTED (c56a51a, pushed); TWO CHECKERS RUNNING (workflow wteozwq17, run wf_59142a4e-63e)

- All 13 suites passed on dist-land (version f9edcd4529; flows 1468 checks; /tmp/claude-0/s/063964463969/scratchpad/land/suites/all.log, 13:02–14:50 UTC).
- Commit c56a51a «An old version's page left open no longer undoes what this build saved» = source + checks + README;
  docs/ NOT rebuilt yet (still the build of 7852e24, version e94f449159).
- Workflow: tester (folder /tmp/claude-0/s/063964463969/scratchpad/f1v, NOTES.md there) + reader (folder /tmp/claude-0/s/063964463969/scratchpad/f1r), launched 14:55 UTC, ≈50 and ≈25 min.
  Script: /root/.claude/projects/-home-user-epu-/430b6c9f-00ab-547a-bf2b-cc44a7533d75/workflows/scripts/verify-old-page-repair-wf_59142a4e-63e.js
  Result: journal.jsonl in .../subagents/workflows/wf_59142a4e-63e (node /tmp/claude-0/s/063964463969/scratchpad/wf/jdump.js <journal> <idx> <out.md>).
- Units before the launch (14:51 UTC): 499.1 of ≈580. Expect ≈35–40 for the two.
- AFTER THEM: fix what is confirmed (solo), re-run R27/R28 + scratch scripts (/tmp/claude-0/s/063964463969/scratchpad/f1/run-all.sh with DIST=dist-land
  after a rebuild), then flows + app-check at least (bash /tmp/claude-0/s/063964463969/scratchpad/land/run-suites.sh runs all 13 on dist-land),
  then docs/: cd epua-app && EPUA_BUILD_DATE=<date> node build.mjs; diff -rq docs epua-app/dist-land; commit
  «The site rebuilt with …»; push. Canvas untouched (project/ unchanged since Version 28).
- Do not run anything CPU-heavy while the tester runs (it times service workers).

## ≈16:25 UTC 22 Dec — TWO CHECKERS DONE; THEIR GAPS CLOSED (uncommitted until the suites pass)
- Workflow wteozwq17 (run wf_59142a4e-63e) finished: results in f1v/result-3.json (tester, 8 findings) and result-4.json
  (reader, 6). Main claims hold (nothing written on reading; the tab stays in lesson/test; whole restored on all runs).
- Fixed in epua-app/src/gn-app.js (NOT in c56a51a):
  1. goesOn: + every plan the copy has is begun the same day in the save (planAt/levelOf); a progress not begun goes
     on only from a save equal in OLD_FIELDS (the 15 fields those builds know) -> the «Progreso borrado · Deshacer»
     offer stays when an untouched old page echoes the erase. (FIELDS has 21 names here, voice among them: comparing
     all of them broke the case "voice off + erase"; R27 caught it.)
  2. stale(theirs): a lower-form save that does not go on from this build's own copy -> the copy is removed
     (replaced(), start() at first opening). Old pages listen for KEY only (checked in f8b610e/d0aaaa3/4f8da7e).
  3. underLater(theirs): lower form + a later build's copy beside -> gone() true, replaced() keeps `later` (kept off).
     start() does NOT (a fresh load on such a pair only happens after a rollback). THE NEXT BUILD (units 7+) MUST
     WRITE ITS SAVE UNDER KEY AND `.copy` AS THIS ONE DOES, so that tabs of this build keep off.
  4. older: only of a whole that holds something; reset by erase/importProgress/takeOver, restored by undoPaste
     (was.older).
  5. raise: planAt(m, levelOf(t)) (a level written as 'A1' against a copy with level null).
- Tests: R27 extended (erase+undo in the tab with the notice; stale copy + catch-up; fuller paste of another day;
  erase with an untouched old page; a rich save with all that form 1 cannot hold; a later build's copy; the build of
  17 Nov beside a copy), R28 + a page with another mark. On the committed build (dist-land c56a51a) the new checks
  fail as they should (6 failures). On dist-f1: R26+R27+R28 = 53 passed, 0 failed (before the 4f8da7e block).
- The checkers' own scripts on dist-f1: tester s3b x (3 ok), y (3 ok), s3 c (2 ok, both builds), s3b b (8), d (2),
  s5 (8 ok, was 7/1), s1 x3 (23 ok each), s2 (13 ok, 4 known: same-day place twice / simultaneous taps / script's own);
  reader repro.js: FAULT x4 on dist-land, "no fault" x4 on dist-f1.
- LEFT AS IT IS (README says so): a same-day-start fuller code pasted in an old page; a place marked in both the same
  day counted twice; a crossed write within 1-2 ms (SEEN ONCE by the tester's s8 "late" on dist-f1: tap 41, the new
  tab completed g 2->3, the old page wrote 2 ms later without it -> another progress, loss as before the repair;
  needs taps in two tabs at once); no copy when storage is full; a step in an old page after an erase closes the way
  back. POSSIBLE LATER REFINEMENT for the crossed write: keep the copy before the last too (KEY+'.prev'); a save that
  goes on from prev, which the copy also goes on from, is raised with the copy. Not done: unreachable with one
  finger, and one more key in the save path.
- Units at 15:41 UTC: 535.7 of ~580. Solo since.
- 16:37 UTC: dist-land rebuilt (version a8478825b9, source = working tree: gn-app.js + flows-test.js + README.md
  changed, uncommitted) and all 13 suites started (land/suites/all.log; the c56a51a run's all.log kept in
  land/suites-c56/). AFTER 13x «exit 0»: commit source («What two independent checks found in the old-page
  repair …»), `cd epua-app && EPUA_BUILD_DATE=2026-12-22 node build.mjs`, `diff -rq docs epua-app/dist-land`,
  commit «The site rebuilt with …», push. NOTHING ELSE ON THE MACHINE UNTIL THEN.

## 18:28 UTC 22 Dec — THE CHECKERS' GAPS CLOSED AND LANDED: epua-design = f5affd5 (pushed)
- 467dbb9 «What two independent checks found in the old-page repair is closed» (gn-app.js, flows-test.js, README)
  + f5affd5 «The site rebuilt with the repair for pages of older versions left open» (docs/ = version a8478825b9,
  file for file the tested dist-land). All 13 suites exit 0 (16:37–18:26 UTC; flows 1492 checks, 78 min 24 s;
  platform 12 known warnings). Task #10 completed.
- Canvas NOT touched (project/ unchanged; Version 28 of the artifact stays).
- Pages: latest deployment still 2026-11-18 from `main` (4c41744) -> the public site is down until the owner sets
  Settings -> Pages -> Branch epua-design, folder /docs. Asked several times, unanswered. NOT mine to change.
- Units at 18:27 UTC: out 4,724,877 / cw 20,978,804 / cr 604,204,374 -> ~551 of ~580-585. NO MORE AGENT WORKFLOWS
  UNTIL THE RESET (27 Dec 02:00 UTC).
- Kit: epua-wip/probe still holds ~170 MB of browser profiles (kit/live/verify-scripts/*/…; my slip of 14:52);
  the cleanup (rm + force-push) was DENIED by the permission check -> do not do it another way; the user was told.
  Later kit pushes are plain child commits of the branch tip (no force): `git commit-tree $tree -p <tip>`.
- NEXT (after the reset): units 7 and 8 (wf/write-unit-5.js; steps unit-06/w4/STEPS.md; ~177 units each), then
  group P (improve-P/WORKLIST.md, F3 «días atrás» in it), group V (voice-v.js; imp-V 2800bed to bring up to
  epua-design), gate C last. THE NEXT BUILD WITH MORE COURSE must store its copy under KEY + '.copy' as this one
  (this build keeps off a lower-form save with a later copy beside it) and be run against this build in R26-R28.
- Regression kit for the save code: f1/ (my two-tab scripts, run-all.sh, regress.sh, final.sh), f1v/ (the tester's
  scripts: `cd f1v && EPUA_NEW=<dist> EPUA_OUT=$PWD/out2 EPUA_PHONES=$PWD/phones PORT=8951 node t/<script> <args>`;
  phones are made from live/builds by t/make-phone.js), f1r/ (the reader's model sim.js, fuzz*.js, repro.js).
- 18:43 UTC: the batch on the landed build (DIST=dist-land bash f1/final.sh -> f1/final-land.out): two-tab scripts on
  all seven builds exit 0; tester's scripts as on dist-f1 (s3 "ab" 3 lines and s2 4 lines are the scripts' own, see
  f1v/NOTES.md); reader's repro: no fault x4. Follow-up scheduled for 2026-12-27T02:30Z
  (trig_01KcUeMCHW9xoXMETEDipZq1; the user was told and can cancel). Kit = child commits of the branch tip, no force.

## 20:41 UTC 22 Dec — THE PUBLIC SITE IS LIVE AGAIN (the owner set Pages back); epua-design = 24cb383
- The user switched Pages at ~20:27 UTC: deployment of f5affd5 = success; then 24cb383 = success (20:40).
- THE ADDRESS IS https://jorycook.github.io/Epu-/ — CAPITAL E. The same address in small letters answers 404
  (GitHub Pages spells the folder as the repository). The README said /epu-/ (wrong) until 24cb383.
- From now on A PUSHED docs/ IS PUBLIC within a minute or two. docs/ only after all 13 suites passed (as before).
- Host jorycook.github.io is allowed in the «Guarani» environment (the user approved the card, 20:29 UTC).
- New in the repo: check/live-test.js (every file served == docs/, byte for byte; first visit by taps on an
  iPhone's screen to the first lesson; a clip played; offline again; README names no dead address). 20 checks pass
  on the live site. Run after each push that changes docs/, once Pages has deployed. Not one of the 13 suites.
  The live save's key is epua.v1:/Epu-/ and the cache epua:/Epu-/:<version>.
- UNDER WAY (background task bety9hbdc, started 20:40 UTC, ~1 h): check/platform-test.js with PREFIX '/Epu-/'
  (12 replacements of /epu-/) run from the scratch worktree /tmp/claude-0/s/063964463969/scratchpad/wt-prefix on epua-app/dist-land: the whole test,
  then far days 1 3 4 5 6; lines in /tmp/claude-0/s/063964463969/scratchpad/prefix/all.log. IF 6 x «exit 0»: apply the same replacement to
  /home/user/epu-/check/platform-test.js, commit «The platform test serves the folder as GitHub Pages spells it»,
  push, then remove the scratch worktree (git worktree remove --force <SPR>/wt-prefix). If not: read /tmp/claude-0/s/063964463969/scratchpad/prefix/platform*.log first.
- The follow-up of 27 Dec 02:30 UTC (trig_01KcUeMCHW9xoXMETEDipZq1) was reworded (site live, live-test).

## 22:07 UTC 22 Dec — THE PLATFORM TEST SERVES /Epu-/ (test-only change landed); epua-design = d135f5d
- Background task bety9hbdc ended at 22:03 UTC: 6 x «exit 0» (the whole test 16 min 25 s, then far days 1 3 4 5 6),
  six times «PLATFORM TEST PASS». Compared with the landing run in small letters (land/suites/platform*.log):
  the same ok lines (13 for the whole test, 4 for each far day), no FAIL, the same KINDS of warning; only the
  number of walk warnings moves by one or two (Escribir walk 4 -> 3 on days 3 and 5, no Hablar walk on day 4):
  those depend on the word a game draws, as in every run before. The fixed counts (aria-labels, strings without
  lang, keys, inline words) are equal day by day.
- Applied to /home/user/epu-/check/platform-test.js as a patch of the tested file (cmp: the same file), one
  sentence in the README (the test serves the build under the site's own folder name), committed and pushed:
  d135f5d «The platform test serves the folder as GitHub Pages spells it». docs/ NOT touched.
- Pages deployed d135f5d (deployment 8773258772, success 22:05:56Z); `node check/live-test.js` again: 20 checks
  passed, 0 failed. No tracked file outside docs/ spells the site's folder in small letters any more, and nothing in
  docs/ or in epua-app/src names the folder at all (every address is relative).
- The scratch worktree wt-prefix is removed (its changed file was equal to the committed one). Worktrees now:
  /home/user/epu- (epua-design), /home/user/epu-iV (imp-V 2800bed), /home/user/epu-u6 (units-6-8 7852e24).
- prefix/ keeps run.sh, all.log, the six logs and the patch (in the kit); prefix/out (125 MB of screenshots) is NOT
  in the kit and need not be kept.
- NOTHING IS RUNNING. No agent workflow until the reset of 27 Dec 02:00 UTC; the follow-up of 02:30 UTC stands.
- Kit pushed 22:08 UTC as a child commit: epua-wip/probe = 06ff59cf1314 (parent c7751bb07dd2), no force. The
  garbled notes line of the push before is repaired in it.

## 17:31 UTC 26 Dec — «continue» from the user; THE LEAD PORTS GROUP V IN IDLE TIME (no agents until 27 Dec 02:00 UTC)
- Usage at 17:17 UTC: out 4.81M / cw 21.48M / cr 619.9M = ~565 units of ~582: ~15 left -> NO WORKFLOW before the
  reset; solo work only, few calls, a reserve of 5. The machine restarted (uptime 0) but the disk kept everything.
- Way B of the notes of 13 Dec: the lead ports the reference (improve-V/evidence/softcut.py, SOFT_FILLER=all) into
  tools/make-tts.py, in the worktree /home/user/epu-iV (branch imp-V, fast-forwarded to d135f5d first).
  Commit bbb2807 on imp-V, pushed as the backup branch epua-wip/imp4. tools/hear-sound.py passes 'onset' on a retake.
  Decision the worklist left open: after the second carrier a line whose first vowel is i gets «he'i» before it
  (FILLER_I). The tool prints «onset cuts made: N, M of them after the second carrier».
- Scratch: improve-V/port/ (run-port.sh stages A2 A1 B1 B2 V2a V2b; run-v4.sh; cmp-report.py; STATUS; v4-keys.json =
  the 48 rows of the list that are a line of their own and have no clip). tools/make-tts-before.py in the worktree
  is the tool of d135f5d (untracked, for stage B1; delete after).
- PROOF A on the r rows (A2): 15 rows the same as evidence/rD (seed, take, length, every hearing, every tried
  take), 0 different; 13 of 15 kept, as in the trial.
- RUNNING (background task bei2yzdkc, started 17:29, ~70 min): A1 (the 36 hard words against evidence/softF), B1
  and B2 (every recorded take said again by the tool before and after), V2a/V2b (the broad sample at the default,
  tries 3 and 2, against ref/before-t3 and before-t2). THEN: bash improve-V/port/run-v4.sh (V4: the 48 unvoiced
  lines, at the tool's own thread count), then V3 (the notes: sound/VOICE.md «How a clip is said», lines 408-409,
  the table «Each sound the course teaches», line 2415; the tool's header; README), then compare and report.
- AFTER THE RESET: the independent tester + repairer for V (wf/voice-v.js with skipBuild), beside or before unit
  7's writing; V's tool must be merged before unit 7 is voiced (its v, g, r, s words gain from it).
- Of the 48 unvoiced lines the short ones open with: r 4 (roju, roho, ru, ro'y), v 2 (vúrro, vy'a guasu), ñ 3, m 3,
  n 2, h 4, ch 3; p/t/k 11 and vowels 9 are not touched by this group; 7 are longer lines.

## 18:38 UTC 26 Dec — GROUP V IS PORTED AND PROVED BY THE LEAD (imp-V = 2416262, backup epua-wip/imp4); it waits for its independent tester
- Usage 18:36 UTC: 570.8 units of ~582 -> STOP solo work now (reserve). Reset 27 Dec 02:00 UTC.
- imp-V (worktree /home/user/epu-iV) = epua-design d135f5d + bbb2807 (the cut: tools/make-tts.py, tools/hear-sound.py)
  + 2416262 (sound/VOICE.md, the tool's header, sound/trials/onset/ = the trial's lists, v2-stats.py, cmp-report.py).
  No clip, no list, nothing under project/ content/ docs/ epua-app/ changed; `node tools/sound-list.mjs A1`: nothing
  in the list changed.
- PROOF A: `--cut onset` on the 36 hard words and the 15 r lines = the trial's reports (evidence/softF, rD) row for
  row: seed, take, length, every hearing, every tried take; 0 different; left out 3|3 and 2|2.
- PROOF B: the 706 recorded takes said again by the tool before (d135f5d's) and after: 706 the same sample for
  sample, 0 different; and the same as the clips in sound/A1/voz (706, 0, 0). (improve-V/port/B*.cmp.txt)
- V2 (broad sample, 238 rows, the tool before = ref/before-t3, -t2; after = port/after-t3, -t2; port/v2-stats.py):
  tries 3: v g r s (42 rows) left out 8 -> 2, a take both hear right 13 -> 24; the 196 others identical; all 24 -> 18
  and 154 -> 165; no row lost; gained roho, ro'y, ryguasu, vosa, guata, guãpa. tries 2: 12 -> 3, 10 -> 19 (all 34 ->
  25, 143 -> 152). Price: kept one-word clips of the 42 rows 130 Hz 0.58 s -> 101 Hz 0.47 s. A letter before the
  word: 5 -> 2 kept clips. The second carrier was needed in 0 of 361 onset cuts (and 0 of 60 in V4).
- V4 (port/V4-LIST.txt; port/v4-default, port/v4-onset; the tool's own thread count; 45 of the 48 unvoiced lines:
  three of unit 6 hold «domingo»/«sábado», which the Guarani voice is not given): kept with the defaults 27 of 45
  (MOST OF THE 45 ARE SILENT BY RULE, sound/silent.json: a kept take does not free them). What the cut changes:
    by default:      vy'a guasu KEPT, onset take 1, both right («vy'aguasu» / «vy'a guasu»; today «mby'aguasu»);
                     roho kept, onset take 1 («koho»* / «roho»); ru kept, onset take 5 («ydu»* / «ru»);
                     roju still left out («yoju» / «rdu»); vúrro left out (rr, by rule anyway).
    --cut onset:     ñemuhára KEPT take 1, both right; ndaipotái KEPT take 1, both right; hi'ag̃ui kept take 1
                     («hi'agui» / «hiagui»*); chero'y kept take 2 («chero'y» / «échero'y»*) -> its pair ro'y is
                     heard right by both after a pause; ñúme kept take 1 («jume»* / «ñume») -> its pair ñu is right
                     after a pause (take 4); mbo'y and mboy kept (mms «mbo'y» / «mboyo»*; a pair by rule: read the
                     rule first); héẽ and ñu: left out with it too.
  THE LEAD DECIDES after the tester, by sound/VOICE.md and sound/silent.json: candidates for a clip are vy'a guasu
  (default), ñemuhára, ndaipotái, hi'ag̃ui, chero'y + ro'y, ñúme + ñu (named with --cut onset), roho and ru (default;
  one recogniser each: read silent.json's rule for the r that opens a word first).
- AFTER THE RESET, for V: Workflow wf/voice-v.js with args {group:'V', title, worklist: improve-V/WORKLIST.md,
  evidence: improve-V/evidence, repo:/home/user/epu-, scratch: improve-V/…, wt:/home/user/epu-iV, branch:'imp-V',
  backup:'epua-wip/imp4', port, skipBuild:true} (independent tester, then repairer): tell them the lead built it,
  where the proofs are (improve-V/port/: STATUS, run-port.sh, run-v4.sh, cmp-report.py, v2-stats.py, B*.cmp.txt,
  V4-LIST.txt) and the one decision (FILLER_I «he'i» after the second carrier). Then merge imp-V into epua-design
  BEFORE unit 7 is voiced, make the clips the lead decides on (`--changed` + `--only … --cut onset`), land.
- 18:39 UTC: the follow-up trig_01KcUeMCHW9xoXMETEDipZq1 is moved to 2026-12-27T02:10Z and reworded (V's tester
  first, then units 7 and 8, then P). Kit = 595cc648d4e3. NOTHING IS RUNNING; the lead stops until the reset.

## 02:38 UTC 27 Dec — THE WEEK HAS RESET; TWO WORKFLOWS RUN: UNIT 7's WRITING AND V's INDEPENDENT TESTER
- The follow-up fired 02:10 UTC. usage-weeks.js shows a new row 2026-12-27 (the week's count starts again).
- UNIT 7: Workflow task wlp3yv9fa, run wf_8504fe6f-af6, started ~02:13 UTC. Script wf/write-unit-6.js (= write-unit-5
  with three sentences made general: the two units before are the models, REVIEW-NEEDED's sections from unit 5 on,
  the forms of silent.json from a1u05 on). Args {unit: 7, repo: /home/user/epu-, wt: /home/user/epu-u6, branch:
  units-6-8, backup: epua-wip/units, corpus: $SPR/corpus, scratch: $SPR} -> scratch folder $SPR/unit-07.
  Before it: units-6-8 fast-forwarded 7852e24 -> d135f5d (= epua-design) and pushed to epua-wip/units.
  If a restart kills it: Workflow({scriptPath: "$SPR/wf/write-unit-6.js", resumeFromRunId: "wf_8504fe6f-af6",
  args: the same}). Unit 6's run took 7 agents and ~177 units.
- GROUP V: imp-V = 6fe0b9b (pushed to epua-wip/imp4): + check/voice-test.py (part 1 without models: 9 checks; part
  2 with them: 5; 14 pass; ~1 min 40 s; fails at its first check on the old tool), the choice of cuts moved into
  module functions shape_of / ways_to_try / filler_of / way_of, README lists the check. After the move: the r rows
  again = the trial (15, 0 different) and proof B again (706 the same before/after, 706 = sound/A1/voz);
  `--dry-run`: every check passed; sound-list: nothing in the list changed. The builder's notes for the tester:
  improve-V/PROGRESS.md. NOT run in the worktree: check/sound-test.js (no build tools there; it runs at landing).
  Workflow task wqfev0cyu, run wf_8e7d1da1-164, started 02:37 UTC: wf/voice-v.js with skipBuild:true (tester, then
  repairer if it finds anything). Resume: Workflow({scriptPath: "$SPR/wf/voice-v.js", resumeFromRunId:
  "wf_8e7d1da1-164", args: the same}).
- BESIDE THEM the lead may: read sound/silent.json's rules for V's candidates (V4-LIST.txt) and decide the clips;
  NO voice run in sound/A1/voz and NO merge of imp-V before the tester and repairer have returned.
- ORDER AFTER: V merged into epua-design -> clips (`--changed`, then `--only … --cut onset` for the named rows) ->
  unit 7: lead's read, build, sound list, voice, page reading -> ONE landing (13 suites) for V's clips + unit 7 ->
  docs/, live-test, canvas -> unit 8 -> audit of units 5-8 -> P if the week holds it.

## 02:42 UTC 27 Dec — V's CANDIDATES: THE LEAD'S DECISION (to carry out after the tester and the merge)
Counted by the tool's own measure (right_letters) on every tried take of V4: improve-V/port/V4-TAKES.txt.
STANDARD: (A) a word no rule names, left out by --verify alone -> a clip when the tool's own rule keeps it now and
the MP3 ear test (hear-sound.py) passes. (B) a word named in silent.json 'texts' -> off the list only by the measure
that freed kesu, kamby, peju on 10 Nov (why.texts: «heard right by the independent recogniser in 5, 4 and 5 takes of
5»): with the new cut, the independent recogniser (ivan, the first) writes the right letters in >= 4 of the row's
first 5 seeds. (C) a pair named by key stays as it is in this round.
- (A) vy'a guasu a1u06d5.w.vyaguasu: default ways; onset 3 takes: independent 3, large 2; pause 0 of 3. -> CLIP:
      --only a1u06d5.w.vyaguasu --redo --verify
- (A) ndaipotái a1u05d1.w.ndaipotai: --cut onset take 1 both right (pause 0 of 6 both). -> CLIP (--cut onset).
      Seeds 2-5 still to say for the record.
- (A) hi'ag̃ui a1u05d4.w.hiagui, a1u05d6.w.hiagui: --cut onset 6 takes: independent 4 right, large 0 (writes
      «hiagui», no puso); pause 0 of 6 both («he'angui»). The tool's rule keeps it. -> CLIP (--cut onset), if the
      ear test passes.
- (B) ñemuhára a1u03d3.w.nemuhara: --cut onset 1 take, both right (pause 0 of 6: «ñemohára»). Say seeds 2-5; if the
      independent one is right in >= 4 of 5 -> take «ñemuhára» out of 'texts' (and say so in why.texts) -> CLIP.
      Its sentence a1u03d3.p1.x3 stays silent by key (the voice says «ñemohára» inside it).
- (B) chero'y: onset first five seeds: independent right in 3 (4 of 6), large 2 of 6, pause 0 of 6 -> STAYS on the
      list (below the measure); its pair word ro'y stays with it. For the listener's list: the puso is written now.
- (B) ñúme: onset: independent 0 of 6 («Jume»), large 4 of 6 -> STAYS (and ñu of its pair).
- (B) roho 0 of 3, roju 0 of 3 (independent) -> STAY. angirũ, chemandu'a (pause, more tries): 1 of 6 -> STAY.
- (C) the r pairs (ru: independent 0 of 3; rr never a trill) STAY. mbo'y / mboy STAY: with the onset cut both
      recognisers write the puso of mbo'y in 12 of 12 hearings (0 of 12 after a pause, «mbohy»), but the large one
      writes a vowel before it in 6 of 6 («ombo'y») and mboy is right for the independent one in 2 of 6 only.
      Worth a line in VOICE.md («What a native speaker should listen to first»): a listener could free the pair.
COMMAND at clip time (main tree, after imp-V is merged; --redo because a left-out take waits and would come back
as it is): python3 tools/make-tts.py --out sound/A1/voz --verify --redo --only <keys> [--cut onset]; then
make-sound.mjs and hear-sound.py as in the line. Before that, the 5-seed count for ñemuhára and ndaipotái:
--manifest sound/A1/manifest.json --silent none --verify both --tries 1 --seed $((7919*k)) k=1..4 --cut onset
--only a1u03d3.w.nemuhara a1u05d1.w.ndaipotai --out <scratch> (NOT while the tester runs).

## 04:31 UTC 27 Dec — THE MACHINE RESTARTED AT 04:30 UTC; BOTH WORKFLOWS WERE RESUMED BY THE HARNESS
- Scratchpad, repository and both worktrees are intact (epu-u6 = 41aa8e7: unit 7 written whole, days 1-6 + test,
  nine commits; epu-iV = 6fe0b9b clean). The harness says: «These workflows are being resumed automatically after
  the restart: wlp3yv9fa, wqfev0cyu. Each will report back, so do not start it again or do its work yourself.»
  Unit 7: both writers done; the two checkers started again as new agents. V: the tester started again as a new
  agent (its notes improve-V/test/PROGRESS.md are 149 lines long, so it has its own log to go on from).
  A background task of an agent (bdzn5ysea «Start the batch that runs after the others») died with the machine;
  it was the tester's, and the tester's new run will redo what it needs. NOT mine to re-create.
- WHAT THE TESTER HAD FOUND BEFORE THE RESTART (read from its notes; its report is still to come):
  * held-out rows (58 short rows, seeds no trial had, tries 3): g left out 4 -> 2, both right 6 -> 11; s 0 -> 0,
    5 -> 6; r left out 3 -> 4, both right 9 -> 7; v 3 -> 3, 3 -> 2. So the gain holds for g (and s a little), NOT
    for r and v: «the gain for r is the large recogniser's» (the independent one writes the r no more often).
    => the lead will probably narrow ONSET_FIRST to the letters the held-out rows confirm; wait for the report.
  * at_onset has no «nothing quiet here» test: for r the cut can fall in a steady vowel (no dip in 13 of 45 takes)
    and the clip then starts in full voice with a piece of the filler's vowel («eju tapa»); after_vowel has such a
    test (15 dB) and falls back to the pause.
  * ONSET_MADE is never cleared between runs in one process (hear-sound.py calls the tool's main repeatedly).
  * said again with --redo, the heard line a1u06t.20.l0 [M] «Rejútapa ko'ẽrõ?» gets a worse take (the pause take of
    its third seed is no longer reached in three tries). No clip changes in this group, but new rows of the kind
    would meet it.
  * figures: the broad sample's 238 rows hold one Spanish row («Siete.», counted as an s row: 41 Guarani v/g/r/s
    lines, s 10, 237 lines); three sentences of VOICE.md and one of the tool's header do not hold; check/voice-test.py
    passes on 9 of 16 broken copies of the tool (it does not look at the filler, the window, the parameters).
- A fallback check-in is scheduled for 05:13 UTC (trig_01Y8abxfsNoHVpNzsfpr3qdf).

## 07:05 UTC 27 Dec (clock read) — UNIT 7 IS WRITTEN (workflow wf_8504fe6f-af6 ended 06:59, 7 agents, no error); V's REPAIRER STILL RUNS
- Both workflows were alive at 05:13; usage then 234. USAGE at 07:00: out 3.03 M, cw 10.6 M, cr 414 M = about 349 of ~583
  (115 units in 106 minutes with three agents). 234 left until 3 Jan 02:00 UTC.
- UNIT 7 «En el mercado y en la mesa»: branch units-6-8 in /home/user/epu-u6, the resolver's last commit ac9f139, then
  MINE: 4b632d9 (voice lists: silent.json keys a1u07d2.p1.x3 + a1u07d2.w.kilo, 43 form entries → 268; respell.json
  guampa, note PROVISIONAL until voiced) and 8785dd2 (tools/blind-export.mjs writes label / underlined / marked).
  Backed up: epua-wip/units = 8785dd2. Results dumped: $SPR/unit-07/lead/{writeA,writeB,check-0,check-1,fixed,solved,
  resolved}.md, the days as text u07-d1..d6.txt, u07-test.txt.
- 92 items (74 choice, 18 build), week test 20 (3 heard: a1u07t.18 to 20). Blind solve 92 of 92. 17 checker issues,
  16 taken. AFTER the blind solve the resolver changed EIGHT items (a1u07d1.d2, d3.d1, d5.c1, d5.d1, d5.d2 [new
  question], d5.e1, d5.e2, t.14): karu with a food is no longer offered as wrong anywhere (the texts have it: 4 lines
  + 6 with rehe; plan rulings 1.12/1.13 carry dated lines). Not solved blind again.
- MY READ (all six days: rules, examples, watches, compares, every item, words, skills; the test's 20): nothing false
  found. RULINGS on «for the lead»:
  1. karu: ACCEPTED (a course must not refuse what the texts have). Unit 8's writers read ruling 1.13.
  2. The eight changed items: I read each; every key is the one answer (seven only swap a wrong option for another
     person of 'u; d5.d2 is re'u against ha'u/ho'u/pe'u; d5.c1 Ha'u kamby against Akaru/Akay'u). ACCEPTED without a
     second blind solve for now; they go to the cross-unit AUDIT of units 5 to 8 with the export that now has labels.
  3. vosa: the plan left its card without audio (said alone it was «mosa» 12 of 12). NOT named in silent.json: the
     tester of V saw vosa, viru and sapatu written right by both recognisers at the first take with the onset cut.
     The voice tool decides at the voice run; no item hears through the card (not a pair word, not a word to spell).
  4. «Diez mil.» goes to the Spanish voice by respell.json's rule (a line of number words, one marked voice es); the
     list has it as M gn rows a1u07d2.p2.x4.l0, a1u07d2.r1.l2 (+ .slow): look at them in the run's report.
  5. The fixer's b-B3 (chendive never the right answer) and the writers' accent pairs: tools/build-course.mjs line 93
     refuses choice options that are equal after fold() (acutes, spaces, punctuation removed), so «che ndive» /
     chendive and ndahasei / ndahaséi cannot be options of one item. The app compares a choice by its place, not by
     text (C.fold is for typed answers). CANDIDATE for next week: an item may say that its options differ by marks
     (opt-in field), then the audit rewrites a1u07t.13, a1u07d3.d3, a1u07t.11, a1u07d2.d4. Not done now.
  6. Open points left for the teacher (asuka tile of a1u07d6.d5; seven two-tile builds; ka'avo mostly «planta»; ko and
     pe in day 2's listening; ajúta … ndohoséi in the test's reading; ja'u … orendive): ACCEPTED as recorded in
     notes/REVIEW-NEEDED.md (section «A1 unit 7», 17 things to settle first).
- Dry run on the units branch (build-course, sound-list, make-tts --dry-run; generated files put back): A1 1331 rows,
  184 of unit 7 (F 144, M 19, N 4 said; 17 put together); «862 clips to say … 81 rows left silent», every check
  passed. With --changed only the new ones are said.
- V's TESTER REPORTED (journal of wf_8e7d1da1-164; my copy $SPR/improve-V/lead/tester.md): no high finding; all 706
  clips safe. V-T1 medium (at_onset cuts where the level never falls: half the cuts of «Rejútapa…» lose the r),
  V-T2 medium (with three tries the pause gets one seed where it had three: 19 of 195 rows heard worse, 6 lost),
  V-T3 low (ONSET_MADE adds up runs), V-T4 low (the check passes on 9 broken copies), 8 wrong figures/sentences.
  THE REPAIRER (agent a6bc38cbd34167703, since 05:52) has committed C1 (a «nothing quiet here» test, r only), C2
  (the pause gets its other seeds back while a recogniser writes the best take wrong), C2b (tie-break), C3 (count per
  run), C4 (the check: 44 broken copies all fail); it is at the final measurements and the notes
  ($SPR/improve-V/repair/PROGRESS.md).
- NEXT: V's report → my decision on the default letters (g and s hold on held-out rows; r and v do not) → merge imp-V
  into epua-design → rebase units-6-8 on it → unit 7's voice run in /home/user/epu-u6 (quiet machine) + V's candidate
  clips → notes → page reading (STEPS.md) → PAGES → dist-land → 13 suites → docs → push → live-test → canvas.
  Unit 8's writing only after that, with what the week leaves (it resumes from its journal after the reset).

## 07:32 UTC 27 Dec (clock read) — UNIT 7's PAGES ARE PLACED (workflow wf_fe11ce39-1f9, 3 agents, 368 k tokens, 22 min); V's REPAIRER MEASURES
- Page reading: readers and lesson agree on 66 of 68 ($SPR/unit-07/w4/table.json, result.json). The other two named a
  page of an earlier unit, which the readers' folder did not hold. MY RULING after reading both pages against the
  brief: a1u07d2.d3 (ko/amo/umi/pe) → its day's own p1 (changed in content/a1/parts/u07-d2.json; the sound list is
  what it was); a1u07d1.d5 (Itaugua + pe) KEEPS a1u03d5.p2 (the brief's own example; precedent a1u04d3.d5).
  check/flows-test.js has the 68 entries with their comment (PAGES now 177 entries); the brief says «in unit 7 one».
  Commit b979232 on units-6-8, backed up (epua-wip/units = b979232). ONLY=W is still to run on a build with unit 7.
- units-6-8 = b979232 = ac9f139 + 4b632d9 (voice lists) + 8785dd2 (blind export) + b979232 (pages).
  `git merge-tree --write-tree imp-V units-6-8` is clean (exit 0) with imp-V at a83f214.
- V's repairer (still running; imp-V = a83f214, backed up as epua-wip/imp4): 7612cb2 C1 quiet test (r only,
  ONSET_FALL 3 dB), 33330d7 C2 the pause gets its other seeds back, 1b0fc00 C2b tie-break by the number of
  recognisers that write wrong letters (changes what a --redo keeps in 13 of 782 rows; none is said again), b1b10a0
  C3 count per run, dcd730c C4 the check (46 broken copies all fail), a83f214 C6 scores compared to nine places.
  Its held-out table (tool b1b10a0): 58 rows: left out 10 before / 9 as built / 5 repaired; both right 23 / 26 / 33;
  lost 0 / 4 / 0; worse 0 / 8 / 0; takes 153 / 148 / 203. Unit 7's 8 rows: out 2 / 0 / 0; both right 3 / 4 / 7.
  It also ran node check/sound-test.js in the worktree: 103 ok.
- THE ORDER OF CUTS, my thinking so far (decide on the repairer's per-letter table): the run-in cut is already tried
  FIRST for short p/t/k/j lines on the same kind of evidence, and its takes are lower and shorter too (93 in the
  folder), so «onset first» has a precedent; with the repair no held-out row is worse or lost. If r and v show no
  loss per letter, ACCEPT the repaired tool as it is and put the suspicions (v: the filler's vowel written by the
  large recogniser in 11 of 50 onset takes; s: a weaker, shorter hiss; g: part of the closure cut; pair words with
  different cuts) on the native listener's list. The alternative (pause first, onset second, both over three seeds)
  is a superset of takes and can only do as well by the recognisers; it costs new figures and a changed check.
- USAGE 07:32: out 3.36 M, cw 11.4 M, cr 449 M = about 380 of ~583. 203 left.

## 09:37 UTC 27 Dec (clock read) — V: THE ORDER OF CUTS IS DECIDED (onset first, as repaired); the repairer still measures (meas3)
- The repairer went on after 07:32: 5691191 C5 (notes and figures counted again by scripts in sound/trials/onset),
  b692838 C7 (its own slip in 7612cb2: `fall < ONSET_FALL.get(letter, 0.0)` asked EVERY letter for 0 dB, so --cut
  onset on ñ/m/n/h/ch could refuse a cut whose fall is under zero; default v/g/s untouched in every run; now a
  letter without a test is not measured; check 53 with the voice, 44 plain; 47 of 48 broken copies fail, the
  control passes). It is saying every run again with the tool of b692838 (meas3/, batch-meas4.sh since 08:51),
  then proofs A and B, C8 docs, closing checks, its report. STATUS: $SPR/improve-V/repair/logs/STATUS.
- MY OWN COUNT, from the reports (no voice): $SPR/improve-V/lead/per_letter.py and sim_order.py
  (outputs per-letter-meas2.txt, sim-order-meas2.txt). sim_order.py makes the repaired tool's own choice again in
  195 of 195 rows before it is asked anything else.
  * «pause first, onset second» (p1 o1 p2, then o2 p3 while a recogniser writes wrong letters) ENDS THE SAME for the
    recognisers: 195 rows: left out 17 = 17, both right 112 / 111 (one row: «roju mbo'ehaógui», where a take with a
    wrong first letter for one recogniser has the lower CER sum than a take both write with right letters but
    without the acute), kept at the onset 131 / 107, takes 666 / 700. So the order only decides which of two right
    takes is kept (24 rows of 195 would keep the take after a pause) and costs 5 % more takes.
  * per letter, FIRST take, same row and seed (after a pause → at the onset; both recognisers right):
      tuned 41 x 3: v 3 → 4 of 15, g 6 → 17 of 33, r 2 → 10 (of 45 / 39 cuts made), s 6 → 16 of 30
      held-out 58:  v 2 → 0 of 13 (independent 2 → 6, large 5 → 0), g 4 → 9 of 13, r 4 → 1 (of 20 / 18),
                    s 2 → 5 of 12 (independent 2 → 6, large 12 → 10)
    So: g gains with both recognisers on rows it was not tuned on; s gains with the independent one and loses a
    little with the large one; v splits the two; r shows NO first-take gain on held-out rows. The rows still END
    better or the same for every letter (held-out: better v 4, g 5, r 2, s 2; worse 0; lost 0) because both cuts
    get their seeds.
- DECISION: the repaired tool stays as it is: onset first for v, g, r, s. Reasons: the ends are the same either way;
  onset first is what was built, tested by an independent tester, repaired and measured; it says fewer takes; the
  run-in cut for p/t/k/j is first on the same kind of evidence. NOT decided by ear: nobody has heard them. To go on
  the native listener's list (VOICE.md) with the figures above: r and v at the onset; the short weak s; pitch and
  length of onset takes; pair words with different cuts. CANDIDATES for a later voice round: (1) rank takes by the
  number of recognisers that write wrong letters BEFORE the CER sum (today only on equal sums); (2) bring an onset
  or run-in take of a word card towards the voice's own pitch, as dialogue lines are; (3) r pause-first if a
  listener prefers it.
- After the report: my sim_order.py goes into sound/trials/onset/ (arguments: the tool, then pairs of report
  folders) with four lines in its README and two sentences in VOICE.md, as my own commit on top of imp-V.

## 09:52 UTC 27 Dec (clock read) — imp-V (b692838) MERGED INTO units-6-8 (6711e51); THE CHECK FOUND A LIST EFFECT; unit 7's voice run starts
- Why now and not after the repairer's report: its batch (meas3) runs until about 10:50 and changes no code for
  v/g/r/s; I read the whole code diff 6fe0b9b..b692838 of tools/make-tts.py (nothing wrong found; my sim_order.py
  reproduces the loop's choices 195 of 195). If its last commits change code again: compare with its
  scripts/same_code.py and say unit 7's v/g/r/s rows again if the choice logic differs.
- NO REBASE of units-6-8 (a rebase would need a forced push of epua-wip/units, which is a backup branch I do not
  rewrite): imp-V is MERGED into units-6-8, and merged again when the repairer has finished; epua-design then
  fast-forwards to units-6-8.
- FOUND by `python check/voice-test.py` in the merged tree (51 passed, 1 failed): with unit 7 in the list, two
  recorded rows of week tests are no rows to say any more, because tools/sound-list.mjs lists the week tests after
  every unit's days (and after the exam, the placement and Hablar), so a NEW unit's line with the same voice and
  text stands first and owns the recording: a1u01t.19.l0 «Mba'épa reipota?» → a1u07d2.p1.x4.l0, and a1u06t.20.l0
  «Rejútapa ko'ẽrõ?» → a1u07d4.p1.x4.l0. NOT a loss: make-tts.py --changed says «2 take over a clip that was under
  another key» (the take passes, `recorded_as` keeps the old key; one such take is in the folder already,
  a1u05d4.r1.l4). The audio of the two week-test questions stays the same take. I KEEP that design (the list is a
  pure function of the course) and did NOT build «a recording stays with its row» (it would make the list depend on
  the list before it). Only the check assumed the old key: fixed (11c1a90: it skips a line without a row of its own;
  a1u06d5.p2.x0 seed 2, 1.6 dB, is its line now; 52 checks pass with the voice; plain python3 44).
  TO SAY IN THE NOTES (VOICE.md, voz/README): the two takes that passed; the tester's finding about a1u06t.20.l0
  is about the take now kept under a1u07d4.p1.x4.l0. WATCH with unit 8: a new unit's row can also take the
  recording of an exam, placement or Hablar row (same mechanism; harmless, but look at the dry run's «take over»).
- make-tts.py --changed --dry-run in the merged tree: «121 clips to say (F 103, M 14, N 4; 7 slow takes), 704 keep
  the take they have, 2 take over a clip that was under another key; 134 rows left silent (40 by an earlier
  --verify, the rest by silent.json)».

## 27 Dec, 11:04 UTC — UNIT 7 IS VOICED; THE REPAIRER REPORTED; RULINGS; THE SECOND PASS OVER THE CLIPS

- Voice run (bp5sghv2a) ended 10:55:23, every stage exit 0. 121 clips written, 2 takes passed to unit-7 keys,
  13 onset cuts. --verify left out 12 unit-7 rows; hear-sound silenced a1u07d2.w.vosa (12 seeds, none passed) and
  said a1u07d4.p2.x0 «Rejútapa chendive?» again (seed 5, both recognisers right in 3 hearings).
  gn-sound-a1-u07.js: 98 clips + 16 shared, 1077 KB; the other nine files byte for byte as they were.
- Repairer (wqfev0cyu) reported: head 0f9f7d8 (notes + sound/trials/onset/shipped-loudness.py only; code = b692838,
  checked by its same_code.py and by my own AST comparison). Merged into units-6-8: 5e1476f (no rebase).
  Its report: $SPR/improve-V/lead/repairer.json. Open rulings it leaves to me: loudness of onset clips of words
  with s/g (12 of 123 in its runs > 2 LU under), pair words with different cuts, wrong letters before the CER sum,
  the slow take's measure from the cut. Listener's list: roho, guata, «vai eterei», saite + the onset clips.
- Usage 10:58 UTC: 442 units of ~583 (out 3,762,785; cw 12,337,891; cr 541,292,875). ~141 left.
- Fallback trigger trig_015Dmw5ueAV8Hs9K1ZEmk42K DELETED (both events handled).

RULINGS (mine, as lead):
1. The sound step PLAYS one word of each pair (the other row is "unused" in the list). Unit 7 has 18 pairs in six
   steps; 4 have no clip for the played word and show their words instead (Words.dc.html does that by design):
   kurusu (d1 pair 2: «purusu» ×2 after a pause, «kusu», «kuvusu» at the closure), aháta (d3 pair 1 and d6 pair 3:
   «ahasa» / «aháza», as in unit 6), «Tania ndive» (d4 pair 3: «tañi'andive» / «táñi andive»). They stay silent.
2. hũ («yu», «ku», «pu», «ou») and ha'eño («ha'eiño», «ha'ino» in three seeds) stay silent; ha'eño goes on the
   listener's list as a likely false alarm (a glide before ñ).
3. Day 4's listening has no slow version (l1.slow, l4.slow heard worse than their normal takes); same as
   a1u01d4.r1 and a1u04d5.r1. Candidate for later: a slow dialogue could take the normal take of such a line.
4. vosa stays silent (MP3 test: «yosa»/«kosa»/«yosa», «vosa»/«bosa»/«bosa»; 12 seeds).
5. sapatu (a1u07d3.w.sapatu, the take of a1u07d1.s1a) KEEPS its onset take although it ships at -18.9 LUFS:
   both recognisers write it; after a pause the same seed ships at -16.3 but the independent one writes «Ssapatu»
   in 3 seeds of 3. Its vowels are at the ceiling (peaks turned down 3.2 dB); three voiceless consonants in 0.56 s
   leave little to measure. Named in the notes; not a tool rule.
6. «Jaha távape!» (a1u07d3.p2.x4.l0) was 2.0 LU under as a line (-18.0): said again with --seed 7919 --tries 1
   (-16.6 as a line in the scratch trial; both recognisers exact in seeds +1, +2, +3).
7. V's candidates, said with the repaired tool in the course's folder (11:01): vy'a guasu KEPT at the onset
   («Vy'aguasu.» / «vy'a guasu»; after a pause «My'aguasu» / «mby'a guasu»); ndaipotái KEPT with --cut onset (both
   exact); hi'ag̃ui KEPT with --cut onset («hi'agui» / «hiagui»: no n any more; d6 follows d4).
   ñemuhára: 5 seeds of 5 exact for both with --cut onset (scratch: $SPR/unit-07/clips2/nemuhara-*), so it is OFF
   silent.json's texts list (why rewritten) and said: a1u03d3.w.nemuhara, cut onset. The example a1u03d3.p1.x3
   stays silent by its key.
   All of these still have to pass the MP3 ear test: voice-run3 (task bfr705glf, started 11:04) = build-course,
   sound-list, make-tts --changed (must say nothing), make-sound, hear-sound. Log $SPR/unit-07/voice-run3.log.
8. Open (not done now): Tania → a respelling that keeps n and i apart («táñia» for both recognisers in two rows);
   the l of ovale (10 rows: written as l by a recogniser in 4).

NEXT: read voice-run3's end; figures (files.py, figures.js, totals.js adapted); notes-a (README etc.) and notes-b
(VOICE.md) for unit 7 + V's decision and candidates; sim_order.py into sound/trials/onset; commit on units-6-8;
push epua-wip/units; ff epua-design; dist-land; ONLY=W; 13 suites; docs; push; live-test; canvas. Then one
independent reader of the notes' figures, and unit 8's writing with what the week leaves.

## 27 Dec, 11:46 UTC — «ndivépa» CORRECTED; THE CANDIDATES PASS THE MP3 EAR TEST; A SEED TRIAL FOR UNIT 7's HEARD LINES; THE CHOSEN TAKES ARE IN

Usage at 11:46 UTC: ≈ 461 of ≈ 583 units (out 3.88 M, cw 12.72 M, cr 568.9 M). ≈ 122 left. My own turns cost ≈ 24 units an hour.

1. **voice-run3** (11:04–11:11, all exit 0): --changed said 0; make-sound wrote u03, u05, u06, u07 anew; as shipped only
   a1u07d3.w.sapatu is more than 2 LU from the target (−18.9); hear-sound: «0 recordings may not ship as they are» — the four
   rescued words (vy'a guasu, ndaipotái, hi'ag̃ui ×2 rows, ñemuhára) and «Jaha távape!» pass the MP3 ear test.
2. **The spelling «ndivépa»** (my correction as lead, 27 Dec ≈ 11:10): unit 7 wrote «Máva ndivepa?» in 12 + 3 places after six
   unaccented corpus lines; the course's own accent rule (G1 R6, taught in unit 1 day 5 with «Ikatupa aike?» as the mistake,
   and in unit 3 day 5) gives «ndivépa»; analogues in the source texts: pevépa 57 / pevepa 0, guivépa 5 / 0. Scripts:
   unit-07/lead/ndivepa.py (content + silent.json forms; three explanations added in unit 1's wording) and ndivepa-notes.py
   (plan line 114 ruling; teacher's list item 10 rewritten, «Forms made by rule» bullet). assemble + build + --check passed.
   The sound key a1u07d4.w.mavandivepa keeps its name.
3. **voice-run4** (11:12–11:21, all exit 0): 6 clips said (the six rows whose text changed), u07 the only file written anew,
   hear-sound heard 11 lines, «51 of the 736 Guarani lines heard wrong in all; 0 recordings may not ship».
   Unit 7's lines heard wrong from the MP3 by the rule (9): a1u07d2.p1.x1, a1u07d2.p1.x4#2, a1u07d2.r1#2 (all three: ovale's l),
   a1u07d4.p1.x2 (rogaygua → «rogaigua»), a1u07d4.p2.x2 (Tania), a1u07d4.r1#1 (narrator: «Por» lost in 2 hearings),
   a1u07d5.p1.x4#2 («Ha'use. Heterei!»), a1u07d5.p2.x4#2 («Oĩpa y ho'ysã?»), a1u07t.19#1 (Tania at the end).
4. **Seed trial** (unit-07/retake: mini.json = t.19 + the two listening lessons with their own lines; run.sh, 8 seeds, 13 min;
   read.js prints the hearings). The folder's takes are k2 (t.19.l0), k0 (d4.r1.l0), k2 (d2.r1.l1), k1 (d2.r1.l3): folder
   seed = k0's seed + 7919 × k. CHOSEN, and put in the folder at 11:45 (`--redo --seed 7919k --tries 1`):
   - a1u07t.19.l0 → k7 (+55433): large «máva ndivépa oiko tania/tánia» ×3, independent «…oikótania»; wrong in 0 hearings of 3
     (k0, k1, k2, k4, k5 wrong in 3/3: «oikóta ñiva»…). The rule of tests is met.
   - a1u07d4.r1.l0 (narrator's opening) → k5 (+39595): «por teléfono…» whole in 2 hearings of 3 (k0: «Por» lost in 2).
   - a1u07d2.r1.l1 «Mboýpa ovale pe pira?» → k7 (+55433), with its slow take in the same command: large «mboýpa ovalépe pira»
     ×3 (the l written); independent «mboy pa ova neẽpepiraa». k3 has an l for both, but its slow take would be left out
     (scratch check retake/slow.sh) and the lesson would lose its slower version; with k7 the slow take stays.
   - a1u07d2.r1.l3 «Ko pira hepyeterei!» STAYS as made (k1: independent exact ×3, large «hepyetevei» ×3; not wrong by the
     rule). k4 and k5 are exact for both in 3 hearings, but with either the slow take is left out by --verify («hepyetéi»;
     «kopita») and day 2's lesson, the only one of unit 7 with a slower version, would lose it. Listener's list.
   - d4's other lines stay (l1 take 3: large exact; l3 «Ha Rosa?» k1: both exact; l4 k0: large exact ×3).
5. **voice-run5** (task b8ksad3tb, started 11:46): the whole line once more (expect: 0 said, u07 written anew, the new
   takes heard). THEN: the «nothing changed» run with checksums; the figures (unit-07/lead/files.py [ten files, python gzip 9],
   unit-06/lead/figures.js, totals.js, u6-facts.js <root> 7, unit-07/lead/heard.py <root> a1u07 [the CER table]); the notes
   (notes-a.py README etc.; notes-b for VOICE.md); commit on units-6-8; push epua-wip/units; ff epua-design; dist-land;
   ONLY=W; 13 suites; docs; push; live-test; canvas. Then one independent reader of the notes' figures; unit 8 with what is left.

## 27 Dec, 12:19 UTC — UNIT 7 VOICED, NOTED, COMMITTED (51a9cca); LANDING SUITES RUN; THREE READERS RECOUNT THE NOTES
- voice-run5 (11:46-11:55, all exit 0) after the chosen takes: 0 said, u07 the only file written anew; hear-sound 19 lines:
  «788 lines in 682 clips of 10 sound files: 361 clips of one or two words, 0 heard wrong; 50 of the 736 Guarani lines
  heard wrong in all; 0 recordings may not ship». same-run (11:56-12:04): files 998, differing 0, status same, 482 s.
- NOTES written by script: $SPR/unit-07/notes/notes-b.py (VOICE.md: 26 passages; new part = notes/part-u7.md; listener's
  table = lead/list.md) and notes-a.py + vals.json (README 20 passages, BOARDS, BRIEF-core, gn-course.js comment 15.5 s,
  voz/README 5). respell.json guampa entry: the run's takes. sound/trials/onset: order-sim.py + README section «Which
  cut first» (output = lead/order-sim.txt). Checks: build-course --check passed; voice-test 44 passed.
- COMMIT 51a9cca on units-6-8 (on top of merge 5e1476f); pushed to epua-wip/units; epua-design fast-forwarded to it and
  PUSHED (docs/ untouched: the site is still build a8478825b9).
- LANDING: dist-land = build 4a3225b75e (49 files, 10.49 MB), EPUA_BUILD_DATE=2026-12-27. ONLY=W passed (123 checks,
  log land/only-w-u7.log). The 13 suites started 12:14:52 UTC (land/suites/all.log); follow-up trigger at 14:09 UTC
  (trig_0179DD64q3bDJjawikyfH9bB). THEN: cd epua-app && EPUA_BUILD_DATE=2026-12-27 node build.mjs; diff -rq docs
  epua-app/dist-land; commit; push; Pages; node check/live-test.js; canvas (project/ changed); kit push.
- READERS: workflow wf_f5796fde-6c8 (task wep8gop4p), three agents (part / screen / readme), scratch in
  unit-07/readers/. They read HEAD 51a9cca of /home/user/epu-u6: DO NOT edit that worktree until they return. Their
  findings: repeat each count, then fix in a notes-only commit on units-6-8 -> ff epua-design (notes are not in the
  build; if a fix touches project/ or content/, the build changes and the suites must run again).
  KNOWN, to fix with theirs: trials/onset/README command shows short group names («tuned=…») while the output block
  has the long ones («tuned (41 rows x 3 seeds)»).
- USAGE at 12:15 UTC: ~475 of ~583 (msgs 2574, out 3.99M, cw 12.96M, cr 587.9M). Readers ~15-25, landing ~10.
  Then unit 8's writing with what is left (wf/write-unit-6.js, unit: 8; it will stop at the wall: resume from its
  journal after 3 Jan 02:00 UTC; set a wake-up for 3 Jan 02:10). Give the user the closing report BEFORE the wall.
- Tasks #5/#6 updated. Not done yet: kit push (after the suites, the machine must stay quiet).

## 27 Dec, 13:24 UTC — READERS' 39 FINDINGS FIXED (c87e27d on units-6-8 = epua-wip/units); SMOKE FALSE ALARM; USAGE AT THE WALL

- USAGE at 13:21 UTC: ~578 units of ~582-584 ({"out":4791889,"cw":15255704,"cr":726047329}). The three readers cost
  ~85 units, not 20. LESSON: a reader agent that recounts notes costs ~28 units (cache reads dominate); budget so.
  => nothing substantial can start before the reset, 3 Jan 02:00 UTC. Wake-up set for 3 Jan 02:10 UTC.
- DONE: notes-c.py (54 passages, 9 files) + 3 more in VOICE.md; order-sim.py rewritten (plays the tool's loop; 671/703
  takes, 421/443 tuned, check line 0); tools/smoke-boards.mjs flags only holes printed outside lang="gn" (probe board
  unit-07/smoke-mut/project/ZzProbe.dc.html: fixed tool flags t and not g; the old tool both). build-course --check
  and voice-test pass. Commit c87e27d, pushed to epua-wip/units. epua-design is still 51a9cca (the suites read it).
- SMOKE SUITE exit 1 in the landing run = a false alarm: Escribir draws its sample word at random; with unit 7 written,
  the first unwritten day whose title quotes Guarani is a2u02d1 («peteĩ abogado-kue») and the sample word can be
  «peteĩ»; both holes stand inside lang="gn". Fixed in the tool (c87e27d). After the suites: run
  `node tools/smoke-boards.mjs` on the final tree (52 s); it must exit 0.
- SUITES at 13:23: platform, d1, d3, d4, content, lint, deep-holes exit 0; smoke exit 1 (above); still running:
  flows, app-check, sound-test, platform-d5, platform-d6 (end ~14:03; my follow-up fires 14:09).
- LANDING (only when the other twelve are 0): in /home/user/epu-: `git merge --ff-only units-6-8`; smoke; then
  `cd epua-app && EPUA_BUILD_DATE=2026-12-27 node build.mjs`; `diff -rq docs epua-app/dist-land` must be empty
  (c87e27d changes no build input: then build 4a3225b75e and the suites' result stand); commit docs; push; Pages
  deployment; `node check/live-test.js`; canvas (project/ changed since Version 28); tasks #5/#6; kit.
- NOT DONE, for 3 Jan: (1) the proof run with checksums after the `why` wording changes (unit-07/same-run.sh;
  VOICE.md «Tried on 27 December» says the run was not made again: amend it when done); (2) ONE independent reader
  over c87e27d's diff (my corrections hold new statements: the takes of okẽ, ñúme, angirũ, chemandu'a; the names of
  units 6-7; the studio's line numbers); (3) unit 8's writing workflow (args in the block of 12:16); (4) the audit of
  units 5-8; group P; the candidate «--redo keeps a recorded onset cut».

## 27 Dec, 14:11 UTC — THE MACHINE RESTARTED WHEN MY TURN ENDED: FIVE SUITES RUN AGAIN

- LESSON: when a turn ends and nothing harness-tracked is running, the machine is stopped after ~4 minutes and every
  `nohup` job dies with it (flows.log's last write 13:28:47; `uptime` at 14:09 = 0 min; the disk is kept). A long job
  that must outlive a turn is started with the Bash tool's run_in_background (harness-tracked), never with nohup.
- Stream 2 had ended (platform, d1, d3, d4, content, lint, deep-holes 0; smoke = the false alarm). Stream 1 died in
  flows, 74 minutes in; app-check, sound-test, platform-d5, platform-d6 never ran.
- NOW: epua-design fast-forwarded to c87e27d and pushed (docs/ unchanged: the site is still build a8478825b9).
  `bash land/run-rest.sh` runs as a background task of the harness (two streams: flows | app-check, sound-test, d5,
  d6, smoke with the fixed tool) on dist-land = 4a3225b75e; results in land/suites/all2.log (6 exit lines expected,
  ~80 min). A ping at ~15:05 UTC keeps my cache warm. Usage at 14:09: ~579.5 of ~582-584.
- WHEN ALL SIX ARE 0: `cd epua-app && EPUA_BUILD_DATE=2026-12-27 node build.mjs`; `diff -rq docs epua-app/dist-land`
  (must be empty); commit docs; push; Pages; `node check/live-test.js`; then notes and kit; canvas and tasks only if
  the limit allows (else 3 Jan).

## 27 Dec, 15:32 UTC — UNIT 7 IS LIVE (docs = build 4a3225b75e, commit 5f1b4e1); WHAT IS LEFT FOR 3 JAN

- usage at 15:32 UTC:  {"msgs":3205,"out":4825927,"cw":15312305,"cr":729716016,"inp":6416}
- All thirteen suites passed on build 4a3225b75e: platform, d1, d3, d4, content, lint, deep-holes in the first run;
  app-check, sound-test, d5, d6, smoke (fixed tool) and flows (1492 checks, 78 min) in the rerun (land/suites/all2.log).
  `node build.mjs` on c87e27d gave the same 49 files as dist-land (diff -rq empty); docs committed as 5f1b4e1, pushed
  15:30 UTC; Pages deployment success; `node check/live-test.js`: 20 checks passed («42 days written, 7 whole units of
  A1»), log land/live-u7.log. epua-design = origin = 5f1b4e1, clean. units-6-8 / epua-wip/units = c87e27d (behind by
  the docs commit only: `git -C /home/user/epu-u6 merge --ff-only epua-design` before unit 8).
- A background Bash task of the harness (run_in_background) kept the machine up for 78 minutes with no turn open.
- FOR 3 JAN, in this order:
  0. the canvas (artifact TysCAZdWadFE5kHVbAhYnY, Version 28, is one unit behind): guide(pages), get_artifact,
     list_files, publish_files with project/gn-sound-a1-u07.js (new) and the changed gn-course-a1.js, gn-course.js,
     gn-sound-index.js, gn-sound-a1-u03.js, -u05.js, -u06.js (check `git diff --stat 7852e24..5f1b4e1 -- project/`);
     tasks #5 (unit 7 live; unit 8 next) and #6 (done).
  1. the proof run with checksums after the `why` wording changes (unit-07/same-run.sh), then amend «Tried on 27
     December» in sound/VOICE.md.
  2. ONE independent reader over c87e27d's corrections (budget ~28 units).
  3. unit 8's writing workflow (args in the block of 12:16; ~180-200 units; writers one after the other).
  4. the audit of units 5-8; group P; the candidate «--redo keeps a recorded onset cut».

## 29 Dec, 19:45 UTC — THE USER SAID «keep going» (29 Dec): CANVAS V29, PROOF RUN, READERS 2, UNIT 8 STARTS

- The user wrote «keep going» on 29 Dec ~19:33 UTC. Usage then 582.4 units (the old wall estimate 582-584) and the
  session still answers: either the estimate is low or extra usage is on. Go on until stopped.
- Canvas: Version 29 (version id 1798572902-a53c): the 7 changed project/ files sent with publish_files (patch).
  Tasks: #5 retitled (unit 8 next), #6 completed.
- PROOF RUN after the `why` wording changes (same-run.sh in epu-u6 at c87e27d, 19:34-19:44 UTC): files 999,
  differing 0, status same, 613 s (beside the readers). TO WRITE into sound/VOICE.md «Tried on 27 December»: replace
  «the run was not made again after them» by the run of 29 December (999 files, none differs, 10 min 13 s).
- READERS, ROUND 2: workflow wf_56d536c8-94b (task wicis6y4f), three readers (voice / rest / closure) over c87e27d;
  scratch unit-07/readers2/. Their findings: repeat each count, fix on epua-design (notes only), merge into
  units-6-8 later (no rebase).
- UNIT 8: units-6-8 fast-forwarded to 5f1b4e1 and pushed to epua-wip/units; workflow write-unit-6.js with unit 8
  launched right after this note (run id in the next block).

## 29 Dec, 19:45 UTC — UNIT 8's WRITING RUNS: wf_c5d8bff7-1ea (task wtpxtrjlq)

- Launched: Workflow {scriptPath: wf/write-unit-6.js, args: {unit: 8, repo: /home/user/epu-, wt: /home/user/epu-u6,
  branch: units-6-8, backup: epua-wip/units, corpus: <scratch>/corpus, scratch: <scratch>}}. Resume after a stop:
  Workflow({scriptPath: the same, resumeFromRunId: "wf_c5d8bff7-1ea", args: the same}). Its scratch: unit-08/.
- While it runs: nothing of mine may touch /home/user/epu-u6. The readers' fixes go on epua-design in /home/user/epu-.
- AFTER the writing: read the report (new said lines; «composed»; what the resolver left for a teacher), my own
  review, then the voice (unit-07/voice-run.sh copied for unit 8; day 1's pair reju / eju: the onset cut may do
  what the frame was for — try it; watch the dry run's «take over» lines), notes, readers, dist-land, ONLY=W,
  13 suites STARTED WITH run_in_background (never nohup), docs, push, live-test, canvas.
- THEN: the audit of units 5-8; group P (task #7); the candidate «--redo keeps a recorded onset cut».

## 29 Dec, 19:49 UTC — GROUP P LAUNCHED: wf_17735a82-cec (task w8z29pb21); THREE WORKFLOWS RUN

- Usage at 19:47 UTC 29 Dec: ~609.5 units, past the old «wall» of 582-584 by 26: the limit is not where I put it
  (or extra usage is on). Keep going; measure now and then.
- GROUP P: improve-P/WORKLIST.md brought up to date (29 Dec; the 21 Dec text is WORKLIST-21dec.md): units 6 and 7
  were published WITHOUT P; P IS PUBLISHED IN THE SAME BUILD AS UNIT 8 (the first build that knows plan.more is the
  first with 56 sessions: design point 6 leans on it; if P were published alone, docs/ of 5f1b4e1 (49, no `more`)
  could read a save with `more`: the builder is asked to show what that copy does). Plans already laid again on
  22/27 Dec are not mended (the save does not say when its course grew).
  Launch: Workflow {scriptPath: wf/improve-4.js, args: {group: "P", title: "a plan that takes in a new unit, and the
  card where the written path ends", worklist: <SPR>/improve-P/WORKLIST.md, repo: /home/user/epu-, scratch: <SPR>,
  wt: /home/user/epu-iP, branch: imp-P, backup: epua-wip/imp5, ports: "8941 to 8949", dist: dist-p, published:
  «seven November builds (SERVED, form 1); 7852e24 and f5affd5 (42 sessions), 5f1b4e1 (49), form 2; FORM1's six
  never served»}}. Resume: resumeFromRunId "wf_17735a82-cec" with the same args.
- RUNNING: readers 2 (wf_56d536c8-94b), unit 8 (wf_c5d8bff7-1ea, in /home/user/epu-u6), group P
  (wf_17735a82-cec, in /home/user/epu-iP; its builder runs browser suites: NO CPU-heavy job of mine beside a suite
  of P: before unit 8's voice run, look with `pgrep -f "flows-test|platform-test|app-check|sound-test"`).
- LANDING PLAN: merge units-6-8 (unit 8 written + voiced) and imp-P into epua-design; ONE dist-land; ONLY=W; the
  13 suites with run_in_background; docs; push; live-test; canvas.

## 29 Dec 20:48 UTC — READERS ROUND 2 FIXED: 18ba6cd (epua-design, pushed); CHECKERS ROUND 3 RUN
- Round 2 (wf_56d536c8-94b): voice 7 / rest 6 / closure 13 findings (reports: unit-07/readers2/reports.json). Each
  recounted by me; fixed with unit-07/notes/notes-d.py (30 passages, 7 files; --check first) + tools/smoke-boards.mjs
  by hand: the lang="gn" check walks the tags with a stack now (VOID, outsideGn; nearest lang decides; a board whose
  tags do not pair up is reported). Proofs: unit-07/smoke3/ (sets.mjs: 504 text holes, 439 -> 435 unmarked, the four
  that changed = Exam q.before/q.after, Review it.before/it.after; tree/ = nine probe boards Zz*.dc.html, new tool vs
  smoke-old.mjs; real tree exit 0, 188 ok lines). build-course --check passed; voice-test PASS.
- Measured 29 Dec: the public site sends gn-sound-a1-u01.js 459,569 + u02 576,246 + sp 47,864 = 1,083,679 B gzipped
  (1.08 MB). zlib 9: 1,075,134; GNU gzip -9: 1,073,667. 17 Nov files (d4e393c): zlib 9 1,037,672, seven 2,273,059.
- NOT FIXED ON PURPOSE (project/ is a build input; fix when unit 8 + P are merged, before the landing's build):
  * project/gn-course.js line 38 comment: «30 de 48 días escritos» -> the count is 42 of 48 today (56 with unit 8:
    write it without a figure).
  * project/ExamTab.dc.html line 148 comment: «Hoy hay 5 escritas.» -> 7 today, 8 with unit 8 (no figure).
- CHECKERS ROUND 3: workflow wf_bbcc2a5d-1d9 (task wnrz92r17): «break the tag walk» (browser truth for 43 boards +
  hostile markup) and «recount the rewritten statements» (the diff of 18ba6cd). Scratch: unit-07/readers3/.
  When done: fix what is confirmed (tool: re-prove with sets.mjs + probes + real run), commit, push.
- Still running: unit 8's writing wf_c5d8bff7-1ea (epu-u6), group P wf_17735a82-cec (epu-iP).
- epua-design is one commit ahead of units-6-8 again (18ba6cd): merge into units-6-8 AFTER unit 8's workflow ends.

## 29 Dec 21:40 UTC — CHECKERS ROUND 3 DONE; 2bd2133 PUSHED; GROUP M LAUNCHED (wf_61b35e65-d46, task w1eajh57q)
- Round 3 (wf_bbcc2a5d-1d9; reports: unit-07/readers3/reports.json, keys tool / notes).
  NOTES: 53 of 55 new statements recounted, 51 true, 2 loose -> reworded in 2bd2133 (+3 «true under one reading»).
  TOOL (smoke-boards walk): right on the 43 boards (504 holes, 435 outside = Chromium; 550 occurrences / 476), but
  (T10) the unwritten-day run never depends on the lang check on real boards (titles are printed through a loop:
  <sc-for list="{{ noneSegs }}" as="tx"><sc-if value="{{ tx.gn }}"><span lang="gn">{{ tx.t }}</span>…), and off
  today's markup 53 of his 150 forms are silent misses (T1..T9), 17 false alarms, 10 valid forms reported.
  T1 (new with 18ba6cd: a raw < and a later > swallow holes) closed in 2bd2133 (walk.text.replace(/</g,' ')).
  His bench: unit-07/readers3/breaker/ (probes.mjs, attack.mjs, attack.txt, truth.mjs, silent.mjs, planted/).
- GROUP M = the rebuild: worklist improve-M/WORKLIST.md; script wf/improve-5.js (improve-4 + args.suites, args.tester);
  worktree /home/user/epu-iM, branch imp-M, backup epua-wip/imp6, ports 8951-8959, dist-m.
  M1: part «M» of check/flows-test.js: the four lesson pages of a day in preparation mark the title's Guarani (DOM).
  M2: smoke-boards.mjs: one HTML-rule reading of the markup, nearest lang by the browser's notion, reports what it
      cannot follow, a stored bench of forms (expectations drawn in Chromium by a script under check/), lint: no lang
      on sc-if/sc-for, no «/>» on a non-void HTML element outside svg/math.
  M3: notes. Light suites only (no whole flows). Resume: scriptPath wf/improve-5.js + same args + resumeFromRunId.
  MERGE: M touches check/flows-test.js (own part + header), tools/, README, brief/ -> merge into epua-design after
  P and unit 8 or before, whichever is ready; flows-test.js header lists will conflict lightly with P's part.
- FOUR workflows have run today; running now: unit 8 (wf_c5d8bff7-1ea), P (wf_17735a82-cec), M (wf_61b35e65-d46).
- Usage at 20:5x UTC 29 Dec: week ≈ 775 units before round 3 (+≈ 58 for round 3). No wall seen.

## 30 Dec, 01:20 UTC — UNIT 8 WRITTEN (wf_c5d8bff7-1ea done); VOICE RUN STARTED; AUDIT OF UNITS 5-8 LAUNCHED

- UNIT 8's WRITING ENDED (7 agents, 5 h 21 min): units-6-8 = e7f4f86 after the resolver. 92 items (74 choice, 18
  build), blind solve 92 of 92; SEVEN items changed after it (a1u08d1.d6, d1.e3, d5.r1, d6.r1, t.15, t.16, t.17:
  two builds that had two orders; «ne» before a nasal noun in three readings). Result saved: unit-08/result.json
  (keys writeA, writeB, checks, fixed, solved, resolved). Said and new: only the four Spanish narrator lines of the
  two listenings (a1u08d2.r1, a1u08d4.r1: lines 0 and 5). forms file: unit-08/forms-u08.json (45 keys).
- MINE since (all on units-6-8 in /home/user/epu-u6, each pushed to epua-wip/units WITHOUT force):
  fbb14d5 merge of epua-design (2bd2133); 04bf61d three rulings (a1u08t.9 «al final de la palabra, nunca suelta
  adelante»; «¡…!» kept in the Spanish of a line said in a scene + brief/CONTENT-BRIEF.md says so + a1u08d6.d5's
  stray full stop; the review day's reading kept); f5dda58 the 45 form entries in sound/silent.json (313 in all).
  Script of the rulings: unit-08/lead/rulings.py; of the forms: unit-08/lead/forms.py.
- DRY RUN with unit 8 (unit-08/lead/dry-run.log): every check passed; 1515 rows (184 unit 8's), 1042 recordings in
  the list, 137 to say (F 118, M 15, N 4; 8 slow), 0 take over, nothing needed in respell.json.
- VOICE RUN: background task bh7symaae, started 01:12:06 UTC at f5dda58, log unit-08/voice-run.log (read its
  «exit <stage> <code>» lines; unit 7's first run took 62 min). AFTER IT: read what --verify left out (the card of
  achegety? day 1's frames «Nde reju.» / «Eju…»?), hear-sound's totals, then commit sound/ + project/ as unit 7's
  voice commit did (51a9cca is the model), figures, notes (VOICE.md part «30 December: unit 8», README, voz/README),
  an independent check of the notes' figures.
- BLIND: the questions that changed since their unit's blind solve (old exports compared with a fresh one, labels
  ignored): unit 6: a1u06d3.e3; unit 7: 11 (d1.d2, d3.d1, d4.d6, d4.r1, d5.c1, d5.d1, d5.d2, d5.e1, d5.e2, t.14,
  t.19); unit 8: 8 (the seven + d6.d5's full stop). List: unit-08/lead/changed-since-blind.json. Unit 5's and units
  1-4's old exports are gone; units 1-4 had 73 items changed by their cross-unit fixer and never solved blind since.
- AUDIT: worktree /home/user/epu-au, branch audit-5-8 at f5dda58 (READ ONLY for the auditors; the later fixer works
  there). Workflow wf_9b50596f-2ef (task w4uk7fhbi), script wf/audit-1.js, args {wt: /home/user/epu-au, scratch:
  <scratch>/audit-5-8, corpus: <scratch>/corpus}; resume with the same + resumeFromRunId. 21 agents: inventory ->
  7 auditors (path, rules-56, rules-78, cast, spanish, items-56, items-78) -> a verifier each; 6 blind solvers
  (u01..u05 whole, «rest» = the 20 changed of units 6-8 + the 11 extras). Questions: audit-5-8/blind/*.json; keys
  (never given to an agent): audit-5-8/keys/keys.json. AFTER IT: compare the solvers with the keys (script), read the
  confirmed findings, RULE (távape's Spanish; the names for stress), then a FIX workflow in epu-au (fixer, re-check,
  blind solve of what it changed, the section «Entre unidades (5 a 8)» of REVIEW-NEEDED.md), merge audit-5-8 into
  units-6-8, voice for any said line that changed.
- USAGE at 01:18 UTC: the week (since 27 Dec 02:00) stands at about 1183 units; no wall met.
- STILL RUNNING: group P wf_17735a82-cec (its builder is done: imp-P = 3bda180, flows 1612 passed on dist-p; the
  tester works), group M wf_61b35e65-d46 (imp-M = 41ea18d and more).
- LANDING ORDER, decided: whichever is ready first. If P and unit 8's voice are ready before the audit's fixes, land
  unit 8 + P (+ M) and land the audit's fixes in a second build; else one build with all.
- CANDIDATE for a later group (screens): a word build that opens its sentence shows its first slot with a capital;
  the pieces stay pieces (slots with a hairline) and `full` shows the accent after the answer (so no fault today).
