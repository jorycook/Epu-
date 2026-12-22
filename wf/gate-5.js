export const meta = {
  name: 'gate-repair-and-recheck',
  description: 'Repair what two independent testers found after the merges (saved progress across builds, two tabs, the seams), then an independent re-check of the repair and a repair of what it confirms',
  phases: [
    { title: 'Repair', detail: 'one repairer in its own worktree, a failing check first for every finding' },
    { title: 'Re-check', detail: 'an independent tester on the repaired build: real older builds, two tabs, the new checks broken on purpose' },
    { title: 'Re-repair', detail: 'what the re-check confirms, repaired with a failing check first' },
  ],
}

// args: { repo, scratch, wt, branch, backup, tip, skipRecheck? }
const A = args || {}
const REPO = A.repo || '/home/user/epu-'
const SCRATCH = A.scratch
const WT = A.wt || '/home/user/epu-gG'
const BRANCH = A.branch || 'gate-G'
const BACKUP = A.backup || 'epua-wip/gate-G'
const TIP = A.tip
const G = SCRATCH + '/gate-repair'

const PROJECT = 'THE PROJECT. ' + REPO + ' is the repository of Epu\'ã, a Paraguayan Guarani course for Spanish speakers: an installable web app for phones (branch epua-design). Read README.md first («What is where», «Build and check», «How the app works»). The screens are project/*.dc.html (boards of a design canvas that the app runs as they are; brief/BRIEF-core.md says how a board is built and what the engine project/gn-course.js gives the screens, brief/BOARDS.md what each board must do). The app around the screens is epua-app/src (gn-app.js: routing, the saved progress and its checks: FIELDS, checked(), PROG, LATER and doneMore). The lessons are content/ (built into project/gn-course-a1.js by tools/build-course.mjs). The checks are check/flows-test.js (its header lists its parts), check/platform-test.js, check/sound-test.js and epua-app/check/app-check.js.'

const HISTORY = [
  'WHAT WAS MERGED. Two groups of improvements were built in branches of their own, each tested there by an independent tester and repaired, and then merged by hand onto a tree that had meanwhile gained a new unit of lessons (A1 unit 5, commit 872e705, which is also the build now published in docs/):',
  '  712bf30 «Saying it yourself, and the good moments» (group E): the «Decir» round that ends a day\'s drill (saved as `say`), a right answer\'s sheet, «¿Algo raro? Avisar», a sealed day that says what the day came to (project/TodaySealed.dc.html) with a mission («Copiar», «Lo usé», the log `used`, `sealed`), Progreso\'s «Acerca de» with the progress erased and taken back, the unit complete on a week test\'s result, the first thread\'s sheet.',
  '  8f4554a «Finding your way, and words» (group D): the week path\'s arrows and «Hoy», a sealed day looked at again without anything moving, every day named beside the callout (seat() in project/Main.dc.html), the level\'s map from Progreso\'s ñandutí, the notebook\'s three segments («Errores», «Mis palabras», «Reglas»), «Ver la regla» from a mistake (each grammar question names its page, `point`), the words asked back before the writing («¿Te acordás?»; saved as kq, kc, km), a lesson left part way that opens where it was left, each piece of a question marked with its language.',
  '  e3e2459 and fe29d8f: sizes written down, and the day page\'s gaps made flexible because unit 5\'s long titles ran past the page\'s floor.',
  'Read the two commits (git show --stat, then the diffs of the files you care about) and the README\'s account of these features.',
  'THE SEAMS, where the two groups touched the same thing and one person joined them by hand. These have been run through the test suites and nothing else:',
  '  1. Both groups had added a saved key named `kn` to a day\'s progress. It is now ONE count: the words this lesson\'s writing step has written (project/Words.dc.html: knBase, wFinished; epua-app/src/gn-app.js: PROG, spellCount). Group E reads it for the sealed day\'s «N escritas»; group D reads it to reopen a lesson at the word it had reached.',
  '  2. epua-app/src/gn-app.js keeps the later steps of a day a second time beside `done` (LATER = [\'say\', \'kn\'], `doneMore`), so that a save written by an older build of the app (another tab, a phone that has not updated yet) does not lose them. Group D\'s keys kq, kc and km are NOT in LATER. Is that right, or does an older build\'s save now leave a day in a state the new build reads wrongly?',
  '  3. The week path\'s callout (project/Main.dc.html) has, in this order: the review\'s row, the mission\'s row (group E; it adds 54 px to the card), the button, and the pair that stands side by side when rows do not fit (group D\'s seat(), which shortens the callout so that every day keeps its name).',
  '  4. Progreso (project/Progress.dc.html) has two sheets now: «Acerca de» (group E) and the level\'s map (group D); each keeps the focus, closes by the system\'s back, and gives the focus back.',
  '  5. tools/build-course.mjs checks both a day\'s optional `mission` (E) and each grammar question\'s `point` (D). Unit 5 was written before either existed: its 68 `point` fields were put in by a script and looked over once; its missions are all picked by rule.',
  '  6. The sealed day: group E shows a sealed day\'s summary and mission when a day is sealed; group D lets a sealed day be opened again «to look», from a stamp or the map, with nothing moving. What does a day sealed yesterday show when it is looked at today? Is the mission offered again, can «Lo usé» be logged twice, does looking write `sealed` or `used`?',
  '  7. The words lesson: group D put the round «¿Te acordás?» between the scene and the writing; group E counts the words written for the sealed day. A lesson left in the round, in the writing, on a review day; a word typed on an earlier day (which is not asked again); a lesson whose every word was typed before.',
  '  8. The check suites themselves were joined (check/flows-test.js parts W, Y and R; check/platform-test.js states). A check that passes for the wrong reason is a finding.',
].join('\n')

const FINDINGS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          title: { type: 'string' },
          seen: { type: 'string', description: 'the state, the taps, what the screen or the saved data said, quoted exactly' },
          cause: { type: 'string', description: 'where in the code it comes from, as far as you found' },
          script: { type: 'string', description: 'absolute path of the script that fails on the current build for this reason' },
          fix: { type: 'string', description: 'what a repair should make true; not how' },
          sure: { type: 'string', enum: ['certain', 'likely'] },
        },
        required: ['id', 'severity', 'title', 'seen', 'cause', 'script', 'fix', 'sure'],
      },
    },
    suspicions: { type: 'array', items: { type: 'string' } },
    found_right: { type: 'array', items: { type: 'string' } },
    weak_checks: { type: 'array', items: { type: 'string' }, description: 'checks of the suites that would not fail if what they name were broken' },
    not_tested: { type: 'string' },
    notes_file: { type: 'string' },
  },
  required: ['summary', 'findings', 'suspicions', 'found_right', 'weak_checks', 'not_tested'],
}

const REPAIRED = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    worktree: { type: 'string' },
    branch: { type: 'string' },
    head: { type: 'string', description: 'the commit your work ends on' },
    pushed: { type: 'string', description: 'whether the backup push was accepted, and to which name' },
    fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string' }, check: { type: 'string', description: 'the check that failed before and passes now: suite, part and its words' } }, required: ['id', 'what', 'check'] } },
    not_fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } },
    suites: { type: 'string', description: 'which suites you ran on your last build, with their totals' },
    files: { type: 'array', items: { type: 'string' } },
    for_the_lead: { type: 'string', description: 'anything the person who merges must know or decide' },
  },
  required: ['summary', 'worktree', 'branch', 'head', 'fixed', 'not_fixed', 'suites', 'files', 'for_the_lead'],
}

const BUILDS = 'THE BUILDS THAT WERE PUBLISHED, oldest first: the folder docs/ of the commits 8a9117c (units 1 to 4), 872e705 (unit 5), f9d98cc (the two merged groups the testers ran on), bbaeee0, bd85b6d (the first that keeps a test left under way) and ' + TIP + ' (the tip of epua-design that the repair started from: the newest build whose saves have the form number 1). «git -C ' + REPO + ' archive <commit> docs | tar -x -C <a folder>» gives any of them. An older build and a newer one must be served at the SAME origin and path one after the other, or the saved progress, which is kept under a key that carries the folder\'s address, is not shared: one server whose folder is swapped, as check/platform-test.js does for its update checks and check/flows-test.js with its helper published(commit).'

const NOW = 'WHAT THE TREE IS TODAY. The two testers ran on commit f9d98cc (where the account of the merges says that 872e705 is the build «now published», that was so when it was written: the builds published since are listed below). Three more groups have been merged since (N, K and L): section D of ' + G + '/LEAD.md says what each changed and what that means here. Line numbers in the findings have moved: find the code by its words. ' + BUILDS

const WORKTREE = 'YOUR WORKTREE. Work only in ' + WT + ', on the branch ' + BRANCH + '. If the folder does not exist, create it from the tip of the main branch of the work: «git -C ' + REPO + ' worktree add -q -b ' + BRANCH + ' ' + WT + ' epua-design», then «ln -s ' + REPO + '/fonts-src ' + WT + '/fonts-src» and «ln -s ' + REPO + '/epua-app/node_modules ' + WT + '/epua-app/node_modules» (leave the two links untracked: never «git add -A», add the files you changed by name). If it exists, an earlier run of this task was cut short: look at «git log» and «git status» there and at ' + G + '/PROGRESS.md, and go on from where it stopped. Never edit ' + REPO + ' itself, never touch docs/ (the lead builds the site), never merge, rebase or switch branches. Commit on your branch after each finding is fixed and checked (plain sentences that say what changed for a learner; end every commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»; no other mention of a program or a model anywhere). After each commit, back the branch up: «git push -q origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so in your report; never push to any other name).'

const CODE = [
  'THE RULES OF THIS CODE.',
  '- A board is one file; brief/BRIEF-core.md §2 lists what fails silently in one (holes, hints, closing tags, quotes). After touching a board run «node tools/lint-board.mjs project/*.dc.html», «node tools/smoke-boards.mjs» and «node tools/deep-holes.mjs ' + G + '/holes.json» (426 unresolved holes is the count today; it must not grow). A board must still open alone on the canvas in its designed moments (its demo state) as well as inside the app.',
  '- Saved progress is the learner\'s. A new saved field, or a new key of a day\'s progress, goes through the engine\'s save, through checked() and FIELDS/PROG/LATER in epua-app/src/gn-app.js and the flows test\'s FIELDS. Think about the phones that hold a save written by any published build, and about a tab that still runs one of them beside a tab that runs yours: nothing a learner did may be lost, counted twice or shown wrongly. Prefer reckoning from what is already saved to saving something new.',
  '- Spanish on the screens is short, plain, Paraguayan voseo («Abrí», «Respondé», «Empezá»), in the voice the screens have; no exclamation marks except in praise. Guarani on a screen comes from the lessons or from the glossary in brief/BRIEF-design.md §6 and is never made up: where you need a word that is in neither, use Spanish.',
  '- Every number a screen states is reckoned from the course and the saved state, never written by hand, and is true in every state.',
  '- Each piece of text is marked with its language (lang="gn" on Guarani inside the Spanish page); controls are at least 44 by 44 px; a sheet keeps the focus and gives it back, and closes by the system\'s back; nothing may run past the 390 x 844 frame or be cut at 375 x 667. check/platform-test.js checks these on every screen it can reach: make sure it reaches a state you add.',
  '- After touching content/: «node tools/assemble-unit.mjs a1 <n>» for the unit, «node tools/build-course.mjs», «node tools/sound-list.mjs A1». The list must say that nothing in it changed, except for the rows ruling B2 names: if any other text that is spoken changed, stop and tell the lead. The lead owns the voice and its clips (sound/): you make no clip and edit none.',
  '- Keep README.md, brief/BOARDS.md and brief/BRIEF-core.md true: where a sentence there describes what you changed, change the sentence, and say new behaviour where a reader would look for it, in the plain style those files are written in (whole sentences, no bullet fragments, no arrows).',
  '- A check never quotes the name of a person of the course\'s lessons; it reads names, titles and counts from the course.',
].join('\n')

const SUITES = 'THIS MACHINE IS SHARED (4 CPUs). One browser suite at a time, and nothing else heavy beside a suite that is timed (a second heavy job has made a timing check fail before). Use the ports 8961 to 8969 when a suite or a server of yours wants one (PORT=…). While you work, run a single part of the flows test (ONLY=<letter>; where a part has numbered steps, STEPS=<step> runs that step alone: a number in STEPS is a step\'s whole number). BEFORE YOU FINISH, on your last build («cd ' + WT + '/epua-app && EPUA_OUT=dist-g EPUA_DOCS= node build.mjs» builds into epua-app/dist-g without touching docs/), run, one after the other: «node ../check/flows-test.js dist-g» whole (1251 checks and about 53 minutes before your changes; it waits by itself when midnight is near), «PLATFORM_OUT=' + G + '/platform node ../check/platform-test.js dist-g» (about 16 minutes), «EPUA_TESTDIR=dist-test-g PORT=8965 node check/app-check.js», and from the worktree\'s root «PORT=8966 node check/sound-test.js»; all four must pass, and you report their totals. A check that fails for a reason that is not yours (show it failing on the tree you started from) is reported, never hidden and never «fixed» by weakening it.'

const HOW = 'HOW TO WORK. For each finding, in order of severity: run its script against a build of your worktree and see it fail for the reason given. The scripts were written for the tree of f9d98cc: where one no longer runs on today\'s tree for a reason that is not the finding (a screen that changed, a helper that moved), mend a copy of it under your scratch folder first. If it does not fail, or fails for another reason, find out which of you is wrong before changing anything; a finding you cannot reproduce is reported as not fixed, with what you saw. Then write the check into the repository\'s own suites (check/flows-test.js part R is where checks of this kind live, parts K and L hold the checks about tests left under way that the rulings say must be rewritten; a layout matter belongs in check/platform-test.js; content matters in tools/build-course.mjs), see it fail on the unrepaired build, repair the cause (not the symptom: if a number is wrong on one screen, find every screen that reckons it the same way), and see it pass. A weak check is repaired by making it fail when what it names is broken; prove that by breaking it in a scratch copy of the built app.'

const listOf = (fs) => fs.map((f) => [
  f.id + ' [' + f.severity + ', ' + f.sure + '] ' + f.title,
  '  seen: ' + f.seen,
  '  cause: ' + f.cause,
  '  failing script: ' + f.script,
  '  must become true: ' + f.fix,
].join('\n')).join('\n\n')

// ---------- Repair ----------
phase('Repair')
const repair = await agent([
  'You are repairing what two independent testers found in an app after two groups of improvements were merged by hand. The largest part is about the learner\'s saved progress across builds of the app and across two open tabs. Fix what is real, prove each fix with a check that failed before it, and break nothing else.',
  PROJECT,
  HISTORY,
  NOW,
  WORKTREE,
  'THE LEAD\'S RULINGS AND THE FINDINGS. Before anything else read two files whole. ' + G + '/LEAD.md: the lead of this work has decided there between the ways the findings could be repaired (section A, the save\'s form number and what follows from it; section B, the seams), says which checks must run real older builds (C), and says what was merged into the tree after the testers ran and what that means for you (D). ' + G + '/FINDINGS.md: the eleven findings with their failing scripts, the fifteen checks the testers call weak, their suspicions and what they found right. Where a ruling and a finding\'s «must become true» differ, the ruling counts. Where a ruling cannot be built as written, build the nearest thing that keeps its purpose and say so in your report.',
  'THE ORDER. Section A first and whole (the form number, the measure of the course, the codes, «N escritas», the chips, doneMore, the page of a rule), with its checks on the real older builds, since everything else is tested on top of it; then B1 (two tabs); then the rest of B; then the weak checks (C3). Commit after each.',
  HOW,
  CODE,
  SUITES,
  'KEEP NOTES AS YOU GO in ' + G + '/PROGRESS.md: what is fixed, what is left, anything you decided. If your work is cut short, these notes and your commits are what the next run starts from.',
  'RETURN what you fixed (with the check for each), what you did not and why, the suites\' totals on your last build, the files you changed, your branch\'s last commit, whether the backup push was accepted, and anything the lead must know or decide before merging (among it: the keys of the spoken rows that ruling B2 changed).',
].join('\n\n'), { label: 'repair', phase: 'Repair', schema: REPAIRED })
if (!repair) return { repair: null, error: 'the repairer returned nothing' }
log('repair: ' + repair.fixed.length + ' fixed, ' + repair.not_fixed.length + ' not fixed; head ' + repair.head)
if (A.skipRecheck) return { repair, recheck: null, rerepair: null }

// ---------- Re-check ----------
phase('Re-check')
const T = SCRATCH + '/gate-recheck'
const said = [
  'summary: ' + repair.summary,
  'fixed:\n' + repair.fixed.map((f) => '  - ' + f.id + ': ' + f.what + ' [check: ' + f.check + ']').join('\n'),
  'not fixed:\n' + (repair.not_fixed.map((f) => '  - ' + f.id + ': ' + f.why).join('\n') || '  (nothing)'),
  'suites: ' + repair.suites,
  'for the lead: ' + repair.for_the_lead,
].join('\n')
const recheck = await agent([
  'You are an independent tester. Someone has just repaired what two earlier testers found in this app, and in doing so changed the form of the learner\'s saved progress (its form number went from 1 to 2) and how two open tabs share it. Nobody who made the repair is checking it with you; assume its own checks passing proves little. Find what is wrong with the repair: a learner who loses saved progress or work, a build that writes where it must keep off, a learner locked out of their own progress, a screen that says something untrue, a check that would not fail if what it names were broken.',
  PROJECT,
  'WHAT WAS REPAIRED. ' + G + '/LEAD.md (read it whole: sections A and B say what must be true now, C how it must be proved, D what else is in the tree) and ' + G + '/FINDINGS.md (what the two testers had found, on commit f9d98cc). The repair is the branch ' + BRANCH + ' in the worktree ' + WT + ': «git -C ' + WT + ' log --stat ' + TIP + '..' + BRANCH + '» and the diff. Do not take the repairer\'s word, the commit messages or the README for what the app does: tap. What the repairer says:\n' + said,
  'YOU CHANGE NOTHING in ' + WT + ' or in ' + REPO + ' (no edits, no git command that writes, no build into them). Work under your scratch folder ' + T + ' (create it). To get the repaired build, copy: «cp -r ' + WT + '/epua-app/dist-g ' + T + '/app» (the repairer\'s last build; if «git -C ' + WT + ' status --short» shows changes to tracked files, or the build is older than the last commit, say so in your report and build your own copy from an archive of the branch: «git -C ' + WT + ' archive ' + BRANCH + ' | tar -x -C ' + T + '/tree», link fonts-src and epua-app/node_modules into it as the worktree has them, «EPUA_OUT=dist EPUA_DOCS= node build.mjs» in its epua-app). Serve folders from your own Node script on free ports (127.0.0.1, port 0) and drive them with Playwright in Chromium (require(\'playwright\') works from any folder; an iPhone-sized context: 390 x 844, isMobile, hasTouch, deviceScaleFactor 1). On localhost the app has a test hook (epua-app/src/gn-app.js, «gntest») that opens any screen in any saved state; a state made through the hook proves less than a state reached by taps: for anything about what gets saved, tap.',
  BUILDS,
  [
    'WHAT TO TRY, at least:',
    '1. Each published build\'s real progress, made by taps in that build, then opened by the repaired build at the same address: a learner part way through a lesson; a week done, its test taken with mistakes, notebook entries due on different days; with the newest older build a week test left under way after a question that is heard was played, and a part of the level exam handed in; the voice off; a plan in two levels. Is everything there, is every number true, and is the save now of form 2?',
    '2. The other way: each older build opened on a save the repaired build wrote. The notice, and NOTHING written: compare the stored value before and after, byte for byte, after trying to study, in a tab that was already open when the repaired build first saved, after the storage event, after a reload, with the installed copy\'s service worker of the older build still in control.',
    '3. A smaller course against a larger one of the same form (ruling A2): two builds of the repaired tree, one with a unit more or fewer (doctor the course in your own copy of the tree, in another way than the repairer\'s check does), opened one after the other and side by side. Which writes over which? Can a learner be locked out for good, for instance after content is withdrawn?',
    '4. Progress codes (A3): a code of form 1 from each older build pasted into the repaired one; a code of form 2 pasted into each older build; a code from a larger course; codes cut short or altered; what each screen says.',
    '5. Two tabs of the repaired build (B1): the three scripts\' cases and those nobody listed. Erase in one tab while the other is in a lesson, in a week test on a question that is heard, in a part of the level exam, on Progreso with a sheet open; a code pasted in one tab; «Deshacer» afterwards; «Lo usé» marked and taken back in both tabs; a rule\'s page turned in one tab while the other picks another day.',
    '6. A4, A5 and A8 as the rulings state them: «N escritas» in the two states the testers made and on a review day; chips an older copy marked; the saved page of a rule from each older build.',
    '7. A save that does not fit, in whatever is new in form 2 (wrong types, missing, very large; check/flows-test.js part D shows how the old fields are abused).',
    '8. The checks. For each check the repairer added or rewrote: would it fail if the thing it names were broken? Break it in your copy of the built app (edit the copy\'s JavaScript) and run that single part or step of the suite against the copy.',
  ].join('\n'),
  'A FINDING IS A FAILING SCRIPT. For everything you report, leave a script under your scratch folder that fails on the repaired build for the reason you give (node <script> exits 1 and prints what it saw). Quote the screen\'s words exactly. Say how sure you are. A suspicion you could not turn into a failing script goes under «suspicions». SEVERITY: high, a learner loses saved progress or work, is locked out of it, the app stops, or a screen says something untrue about what the learner did; medium, the repair fails or misleads in a state a real learner reaches in ordinary use, or something nearby that worked is broken; low, rare paths, wording, a check that proves less than it says. Be strict: do not pad the list. What you tested and found right, list briefly.',
  'THIS MACHINE IS SHARED (4 CPUs): never more than one browser script at a time, close every browser you open, and do not run the repository\'s long suites whole (a single part with ONLY=<letter>, or a step with STEPS=<step>, is fine when you need to see what a check really does).',
  'KEEP NOTES AS YOU GO in ' + T + '/PROGRESS.md. If it is there when you start, an earlier run was cut short: read it, keep its scripts, go on.',
  'RETURN your findings (each with its failing script), your suspicions, what you found right, the checks that prove less than they say, and what you did not test.',
].join('\n\n'), { label: 'recheck', phase: 'Re-check', schema: FINDINGS })
if (!recheck) return { repair, recheck: null, rerepair: null, error: 'the re-check returned nothing' }
log('re-check: ' + recheck.findings.length + ' finding(s) (' + ['high', 'medium', 'low'].map((s) => recheck.findings.filter((f) => f.severity === s).length + ' ' + s).join(', ') + '), ' + recheck.weak_checks.length + ' weak check(s)')
if (!recheck.findings.length && !recheck.weak_checks.length) return { repair, recheck, rerepair: null }

// ---------- Re-repair ----------
phase('Re-repair')
const rerepair = await agent([
  'You are repairing what an independent tester found in a repair that was just made to an app: the repair changed the form of the learner\'s saved progress (form number 2) and how two open tabs share it. Fix what is real, prove each fix with a check that failed before it, and break nothing else.',
  PROJECT,
  NOW,
  WORKTREE,
  'WHAT THE REPAIR IS. ' + G + '/LEAD.md (the lead\'s rulings: they still count), ' + G + '/FINDINGS.md (what the first two testers found), the first repairer\'s notes in ' + G + '/PROGRESS.md and its commits («git log --stat ' + TIP + '..' + BRANCH + '» in your worktree). The tester\'s notes and scripts are in ' + T + '.',
  'THE FINDINGS (' + recheck.findings.length + '):\n\n' + (listOf(recheck.findings) || '(none)'),
  'CHECKS THE TESTER CALLS WEAK (' + recheck.weak_checks.length + '):\n' + (recheck.weak_checks.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'THE TESTER\'S SUSPICIONS (not proved; look at each for a minute, and say what you found):\n' + (recheck.suspicions.map((w) => '  - ' + w).join('\n') || '  (none)'),
  HOW,
  CODE,
  SUITES,
  'KEEP NOTES AS YOU GO in ' + G + '/PROGRESS-2.md.',
  'RETURN what you fixed (with the check for each), what you did not and why, the suites\' totals on your last build, the files you changed, your branch\'s last commit, whether the backup push was accepted, and what the lead must know or decide before merging.',
].join('\n\n'), { label: 're-repair', phase: 'Re-repair', schema: REPAIRED })
return { repair, recheck, rerepair }
