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
