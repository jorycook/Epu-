export const meta = {
  name: 'gate-merged-improvements',
  description: 'Independent re-check of two improvement groups that were merged by hand: the seams and the saved data across builds, then a repair of what is confirmed',
  phases: [
    { title: 'Verify', detail: 'two independent testers, each with its own lens; read-only' },
    { title: 'Repair', detail: 'one repairer in its own worktree, a failing check first for every finding' },
  ],
}

// args: { repo, scratch, build, wt, branch, backup, only?, skipRepair? }
const A = args || {}
const REPO = A.repo || '/home/user/epu-'
const SCRATCH = A.scratch
const BUILD = A.build || (REPO + '/epua-app/dist-land')
const WT = A.wt || '/home/user/epu-gG'
const BRANCH = A.branch || 'gate-G'
const BACKUP = A.backup || 'epua-wip/gate-G'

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

const RULES = [
  'YOU CHANGE NOTHING IN THE REPOSITORY. Do not edit, create or delete any file under ' + REPO + ', and run no git command that writes there. Work under your scratch folder. To get an older commit\'s files use «git -C ' + REPO + ' archive <commit> <path> | tar -x -C <your folder>» (the published site of a commit is its docs/ folder: 872e705 is the build phones have today, 8a9117c the one before it, units 1 to 4).',
  'THE APP TO TEST. A build of the current tree is in ' + BUILD + ' (static files, every address relative). Serve folders yourself from your own Node script on free ports (127.0.0.1, port 0; an older build and the new one must be served at the SAME origin and path one after the other, or the saved progress, which is kept under a key that carries the folder\'s address, is not shared: use one server whose folder you swap, as check/platform-test.js does for its update checks). Drive it with Playwright in Chromium: require(\'playwright\') works from any folder. Use an iPhone-sized context (390 x 844, isMobile, hasTouch, deviceScaleFactor 1). On localhost the app has a test hook (epua-app/src/gn-app.js, look for «gntest») that opens any screen in any saved state; check/flows-test.js shows how states and a learner\'s taps are made. A state made through the hook proves less than a state reached by taps: for anything about what gets saved, tap.',
  'THIS MACHINE IS SHARED (4 CPUs) with other agents and test suites. Never run more than one browser script at a time, close every browser you open, and do not run the repository\'s long suites whole (flows-test takes 25 minutes; «ONLY=R» or another single part is fine when you need to see what a check really does).',
  'A FINDING IS A FAILING CHECK. For everything you report, leave a script in your scratch folder that fails on the current build for the reason you give (node <script> exits 1 and prints what it saw), so that whoever repairs it can turn it into a check. Quote the screen\'s words exactly. Say how sure you are. A suspicion you could not turn into a failing script goes under «suspicions», not «findings». What you tested and found right, list briefly: it tells the next person where not to look.',
  'SEVERITY. high: a learner loses saved progress or work, the app stops, or a screen says something untrue about what the learner did. medium: a feature of one group breaks or misleads on a path the other group added; a state a real learner reaches in ordinary use looks broken. low: rare paths, wording, a check that proves less than it says. Be strict: do not pad the list.',
  'KEEP NOTES AS YOU GO in <scratch>/PROGRESS.md (what you tested, what you found, what is left). If the file is already there when you start, an earlier run of this task was cut short: read it, keep its scripts, and go on from where it stopped.',
].join('\n\n')

const LENSES = {
  seams: {
    title: 'the seams, by taps',
    brief: [
      'YOUR LENS: THE SEAMS, AS A LEARNER MEETS THEM. Go through the eight seams above on the current build, by taps, and try to break each. Then look for the seams nobody listed: every place where a feature of one group shows on a screen or in a state that the other group added or changed. Some to start from: the «Decir» round on a review day and on a day whose words lesson was left in «¿Te acordás?»; a day sealed (group E\'s page) and then looked at again from a stamp and from the map (group D) on the same day and on a later day; the mission\'s row on the week path while the arrows show another week, and after «Hoy»; the callout with the review\'s row, the mission\'s row and a long day title together, on every day of unit 5 (its titles are the longest) at 390 x 844 and 375 x 667; Progreso with the «lo usé» chips, the ñandutí\'s door to the map and «Acerca de» all on one page, and the progress erased from «Acerca de» while the map or a looked-at day is open in a second tab; the notebook\'s «Mis palabras» and «Reglas» after the progress was erased and taken back; «Ver la regla» from a mistake of unit 5 (do the 68 `point` fields lead to the page that really explains the question? Read each question against its page: content/a1/parts/u05-*.json and the teach pages in the same files); the mission of each day of unit 5 as the rule picks it (does it read as something one would send or say? is it one speaker\'s single line?) and the «Decir» round\'s phrases for each day of unit 5 (unit 5 has many dialogues, which the round must not use: is there a day with fewer than two phrases, or none, and what does the drill do then?).',
      'Also read the joined suites with a cold eye: for each seam, which check covers it, and would that check fail if the seam were broken? Break the seam in a copy of the built app in your scratch folder (edit the copy\'s JavaScript, never the repository) and run the single part of the suite against the copy to see.',
    ].join('\n\n'),
  },
  saves: {
    title: 'saved progress across builds',
    brief: [
      'YOUR LENS: SAVED PROGRESS ACROSS BUILDS. Phones hold progress written by the published builds; when the site is updated, the new build opens that progress. And for a while a phone can run both: a tab or an installed copy still on the old build, another on the new one. Make real progress with the OLD builds by taps (the published site of 872e705, and of 8a9117c: git archive, above) and open it with the new build at the same address; then the other way round; then both at once in two tabs of one browser context.',
      'Learners to make with the old build (at least these): one part way through day 1 (the grammar lesson left in the drill; another with the words lesson left with two words written); one with a week done, its week test taken with mistakes, the notebook holding entries due on different days; one in unit 5 (872e705 only) at day 3 with day 2\'s words lesson half written; one who finished everything that was written at the time; one with the voice switched off; one who has changed level and has a plan in two levels. For each, with the new build: does it open without an error or a console warning; is every stamp, mistake, test result and typed word still there; does the day in progress open where it was left; what do the new features say about days that were sealed before they existed (the sealed day looked at again: «N escritas», «frases dichas», the mission; the «lo usé» log; «Mis palabras», «Reglas», the map; the unit\'s petal; the days with study); are the numbers they show true of what this learner really did, or at least never false (a day done under the old build has no `kn`, no `say`, no kq/kc/km: what does each screen say then?).',
      'The other way: progress written by the new build (a day with the «Decir» round said, the round «¿Te acordás?» passed, a mission marked «Lo usé», a sealed day), opened and added to by the old build (study something there), then opened by the new build again: what did the old build drop or damage, and does the new build put it right (LATER and doneMore are meant to; kq, kc and km are not in LATER)? And two tabs at once, old and new: study in each, in both orders, then close and open: is anything a learner did lost, counted twice or shown wrongly? Read epua-app/src/gn-app.js closely here (load, checked, remember, the storage event, fromLater, extrasOf): the answers are in how a tab merges what another tab saved.',
      'Also: the progress code («Acerca de» → erase → the code offered; a paste taken back): a code made by the old build pasted into the new one and a new code pasted into the old; a save that does not fit (wrong types in the new fields `used`, `sealed`, `doneMore`, and in a day\'s kq, kc, km, kn, say: check/flows-test.js part D shows how the old fields are abused; do the same to the new ones).',
    ].join('\n\n'),
  },
}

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

phase('Verify')
const which = (A.only && A.only.length ? A.only : Object.keys(LENSES)).filter((k) => LENSES[k])
const reports = (await parallel(which.map((k) => () => {
  const L = LENSES[k]
  const scratch = SCRATCH + '/gate-' + k
  const prompt = [
    'You are an independent tester. Nobody who built or merged this code is checking it with you; assume the suites passing proves little. Your lens: ' + L.title + '.',
    PROJECT,
    HISTORY,
    'YOUR SCRATCH FOLDER: ' + scratch + ' (create it).',
    RULES,
    L.brief,
    'RETURN your findings (each with its failing script), your suspicions, what you found right, the checks that prove less than they say, and what you did not test.',
  ].join('\n\n')
  return agent(prompt, { label: 'verify:' + k, phase: 'Verify', schema: FINDINGS }).then((r) => (r ? { lens: k, report: r } : null))
}))).filter(Boolean)

const all = reports.flatMap((r) => r.report.findings.map((f) => Object.assign({ lens: r.lens }, f)))
const weak = reports.flatMap((r) => r.report.weak_checks.map((w) => r.lens + ': ' + w))
log('verify: ' + all.length + ' finding(s) (' + ['high', 'medium', 'low'].map((s) => all.filter((f) => f.severity === s).length + ' ' + s).join(', ') + '), ' + weak.length + ' weak check(s)')
if (A.skipRepair || (!all.length && !weak.length)) return { reports, repair: null }

phase('Repair')
const list = all.map((f) => [
  f.id + ' [' + f.severity + ', ' + f.sure + ', lens ' + f.lens + '] ' + f.title,
  '  seen: ' + f.seen,
  '  cause: ' + f.cause,
  '  failing script: ' + f.script,
  '  must become true: ' + f.fix,
].join('\n')).join('\n\n')
const repairPrompt = [
  'You are repairing what two independent testers found in an app after two groups of improvements were merged by hand. Fix what is real, prove each fix with a check that failed before it, and break nothing else.',
  PROJECT,
  HISTORY,
  'YOUR WORKTREE. Work only in ' + WT + ', on the branch ' + BRANCH + '. If the folder does not exist, create it from the tip of the main branch of the work: «git -C ' + REPO + ' worktree add -q -b ' + BRANCH + ' ' + WT + ' epua-design», then «ln -s ' + REPO + '/fonts-src ' + WT + '/fonts-src» and «ln -s ' + REPO + '/epua-app/node_modules ' + WT + '/epua-app/node_modules». If it exists, an earlier run of this task was cut short: look at «git log» and «git status» there and at ' + SCRATCH + '/gate-repair/PROGRESS.md, and go on from where it stopped. Never edit ' + REPO + ' itself, never touch docs/ (the lead builds the site), never merge, rebase or switch branches. Commit on your branch after each finding is fixed and checked (plain sentences that say what changed for a learner; end every commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»). After each commit, back the branch up: «git push -q origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so in your report; never push to any other name).',
  'THE LEAD\'S RULINGS. Before anything else read ' + SCRATCH + '/gate-repair/LEAD.md: the lead of this work has decided there between the ways some findings could be repaired, says which checks must run real older builds, and says what was merged into the tree after the testers ran (their line numbers may have moved, and newer code may touch the same functions). Where a ruling and a finding\'s «must become true» differ, the ruling counts. If the file is missing, say so in your report and go by the findings.',
  'THE FINDINGS (' + all.length + '):\n\n' + (list || '(none)'),
  'CHECKS THE TESTERS CALL WEAK (' + weak.length + '):\n' + (weak.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'HOW TO WORK. For each finding, in order of severity: run its script against a build of your worktree («cd ' + WT + '/epua-app && EPUA_OUT=dist-g EPUA_DOCS= node build.mjs» builds into epua-app/dist-g without touching docs/) and see it fail for the reason given. If it does not fail, or fails for another reason, find out which of you is wrong before changing anything; a finding you cannot reproduce is reported as not fixed, with what you saw. Then write the check into the repository\'s own suites (check/flows-test.js part R is where checks of this kind live; a layout matter belongs in check/platform-test.js; content matters in tools/build-course.mjs), see it fail on the unrepaired build, repair the cause (not the symptom: if a number is wrong on one screen, find every screen that reckons it the same way), and see it pass. A weak check is repaired by making it fail when what it names is broken; prove that by breaking it in a scratch copy of the built app.',
  'THE RULES OF THIS CODE. A board is one file; brief/BRIEF-core.md §2 lists what fails silently in one (holes, hints, closing tags, quotes): after touching a board run «node tools/lint-board.mjs project/*.dc.html», «node tools/smoke-boards.mjs» and «node tools/deep-holes.mjs <scratch>/holes.json» (436 unresolved holes is the count today; it must not grow). After touching content/: «node tools/assemble-unit.mjs a1 <n>» for the unit, «node tools/build-course.mjs», «node tools/sound-list.mjs A1» (the list must say that nothing in it changed: if a text that is spoken changed, stop and tell the lead instead; the lead owns the voice). A new saved field, or a new key of a day\'s progress, goes through the engine\'s save, checked() and FIELDS/PROG/LATER in epua-app/src/gn-app.js, and the flows test\'s FIELDS: think about the builds that do not know it. Spanish on the screens is short, plain, Paraguayan voseo, in the voice the screens have; Guarani on a screen comes from the lessons or from the glossary in brief/BRIEF-design.md §6 and is never made up. Keep README.md, brief/BOARDS.md and brief/BRIEF-core.md true: where a sentence there describes what you changed, change the sentence, in the plain style those files are written in. A test never quotes the name of a person of the course\'s lessons; it reads names from the course.',
  'THIS MACHINE IS SHARED (4 CPUs). One browser suite at a time. Use the ports 8961 to 8969 when a suite wants one (PORT=…). Before you finish, on your last build, run: «node ../check/flows-test.js dist-g» whole (about 25 minutes; it waits by itself if midnight is near), «PLATFORM_OUT=' + SCRATCH + '/gate-repair/platform node ../check/platform-test.js dist-g» (about 15 minutes), «EPUA_TESTDIR=dist-test-g PORT=8965 node check/app-check.js», and from the worktree\'s root «PORT=8966 node check/sound-test.js»; all four must pass, and you report their totals. A check that fails for a reason that is not yours (say which, and show it failing on the unrepaired tree too) is reported, not hidden and not «fixed» by weakening it.',
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/gate-repair/PROGRESS.md (create the folder): what is fixed, what is left, anything you decided.',
  'RETURN what you fixed (with the check for each), what you did not and why, the suites\' totals on your last build, the files you changed, your branch\'s last commit, whether the backup push was accepted, and anything the lead must know or decide before merging.',
].join('\n\n')
const repair = await agent(repairPrompt, { label: 'repair', phase: 'Repair', schema: REPAIRED })
return { reports, repair }
