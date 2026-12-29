export const meta = {
  name: 'improve-group',
  description: 'Build one group of improvements in its own worktree, have an independent tester try to break it, repair what is confirmed',
  phases: [
    { title: 'Build', detail: 'one builder in the group\'s worktree, a failing check first for every item' },
    { title: 'Test', detail: 'an independent tester, read-only, each finding a failing script' },
    { title: 'Repair', detail: 'the confirmed findings repaired in the same worktree' },
  ],
}

// args: { group, title, worklist, repo, scratch, wt, branch, backup, ports, dist, published, suites?, tester?, skipBuild?, skipTest? }
// suites: the paragraph that says what to run before finishing (default: the whole list); tester: a paragraph for the tester about this group
const A = args || {}
const G = A.group
const REPO = A.repo || '/home/user/epu-'
const SCRATCH = A.scratch + '/improve-' + G
const WT = A.wt
const BRANCH = A.branch
const BACKUP = A.backup
const PORTS = A.ports || '8941 to 8949'
const DIST = A.dist || ('dist-' + String(G).toLowerCase())
const WORKLIST = A.worklist
// which builds phones hold today, in the lead's words at launch (the commits whose docs/ they are)
const PUBLISHED = A.published

const PROJECT = 'THE PROJECT. Epu\'ã is a Paraguayan Guarani course for Spanish speakers: an installable web app for phones. Its repository is ' + REPO + ' (branch epua-design); YOUR copy of it is the worktree ' + WT + ' (branch ' + BRANCH + '). Read README.md first («What is where», «Build and check», «How the app works»). The screens are project/*.dc.html (boards of a design canvas that the app runs as they are; brief/BRIEF-core.md says how a board is built and what the engine project/gn-course.js gives the screens, brief/BOARDS.md what each board must do). The app around the screens is epua-app/src (gn-app.js: routing, the saved progress and its checks: FIELDS, checked(), PROG, the save\'s form number SAVE_V and its measure of the course, COURSE). The lessons are content/ (built into project/gn-course-a1.js by tools/build-course.mjs). The checks are check/flows-test.js (its header lists its parts), check/platform-test.js, check/sound-test.js and epua-app/check/app-check.js.'

const WORKTREE = 'YOUR WORKTREE. Work only in ' + WT + ', on the branch ' + BRANCH + '. If the folder does not exist, create it from the tip of the work\'s main branch: «git -C ' + REPO + ' worktree add -q -b ' + BRANCH + ' ' + WT + ' epua-design», then «ln -s ' + REPO + '/fonts-src ' + WT + '/fonts-src» and «ln -s ' + REPO + '/epua-app/node_modules ' + WT + '/epua-app/node_modules». If it exists, an earlier run of this task was cut short: look at «git log» and «git status» there and at ' + SCRATCH + '/PROGRESS.md, and go on from where it stopped. Never edit ' + REPO + ' itself, never touch docs/ (the lead builds the site), never merge, rebase or switch branches. Commit on your branch after each item is built and checked (plain sentences that say what changed for a learner; end every commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»). After each commit, back the branch up: «git push -q origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so in your report; never push to any other name).'

const CODE = [
  'THE RULES OF THIS CODE.',
  '- A board is one file; brief/BRIEF-core.md §2 lists what fails silently in one (holes, hints, closing tags, quotes). After touching a board run «node tools/lint-board.mjs project/*.dc.html», «node tools/smoke-boards.mjs» and «node tools/deep-holes.mjs ' + SCRATCH + '/holes.json» (426 unresolved holes is the count today; it must not grow). A board must still open alone on the canvas in its designed moments (its demo state) as well as inside the app.',
  '- Saved progress is the learner\'s: a new saved field, or a new key of a day\'s progress, goes through the engine\'s save, through checked() and FIELDS/PROG in epua-app/src/gn-app.js and the flows test\'s FIELDS. The save is in its second form (README says what that means: the form number, the measure of the course written into every save, the mark that ends another tab\'s progress, and the rule for when the form number is raised). ' + PUBLISHED + ' Think about the phones that hold a save written by any of them, about a tab that still runs one of them beside a tab that runs yours, and about two tabs of your own build: nothing a learner did may be lost, counted twice or shown wrongly. Prefer reckoning from what is already saved to saving something new.',
  '- Spanish on the screens is short, plain, Paraguayan voseo («Abrí», «Respondé», «Empezá»), in the voice the screens have; no exclamation marks except in praise. Guarani on a screen comes from the lessons or from the glossary in brief/BRIEF-design.md §6 and is never made up: where you need a word that is in neither, use Spanish.',
  '- Every number a screen states is reckoned from the course and the saved state, never written by hand, and is true in every state.',
  '- Each piece of text is marked with its language (lang="gn" on Guarani inside the Spanish page); controls are at least 44 by 44 px; a new sheet keeps the focus and gives it back, and closes by the system\'s back; nothing may run past the 390 x 844 frame or be cut at 375 x 667. check/platform-test.js checks these on every screen it can reach: make sure it reaches your new states (it has lists of states per feature; add yours).',
  '- After touching content/: «node tools/assemble-unit.mjs a1 <n>» for the unit, «node tools/build-course.mjs», «node tools/sound-list.mjs A1» (the list must say that nothing in it changed, unless the worklist says the list is meant to change, and then it changes exactly as the worklist says and in no other row: if any other text that is spoken changed, stop and tell the lead; the lead owns the voice and its clips, sound/: you make no clip and edit none).',
  '- Keep README.md, brief/BOARDS.md and brief/BRIEF-core.md true: where a sentence there describes what you changed, change the sentence, and say new behaviour where a reader would look for it, in the plain style those files are written in (whole sentences, no bullet fragments, no arrows).',
  '- A check never quotes the name of a person of the course\'s lessons; it reads names, titles and counts from the course.',
  '- THIS MACHINE IS SHARED (4 CPUs) with other agents and suites: one browser suite at a time, and close what you open. Use the ports ' + PORTS + ' when a suite or a server of yours wants one.',
  '- WAITING COSTS. A suite that runs for many minutes is started in the background with its output in a file, and you wait for it with «sleep 270» at most between two looks (never a longer sleep, and never a foreground command that takes five minutes or more): after five minutes of silence everything you have read so far is read in again at full price, and ten such waits cost more than the whole of your other work. Under five minutes a look costs almost nothing, so look every four and a half minutes, read only the tail of the output, and use the time between for reading code, not for a second suite.',
].join('\n')

const BUILT = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    worktree: { type: 'string' },
    branch: { type: 'string' },
    head: { type: 'string' },
    pushed: { type: 'string' },
    built: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string', description: 'what a learner now sees or keeps, in the screen\'s own words where it has any' }, where: { type: 'string', description: 'files and functions' }, check: { type: 'string', description: 'the check that failed before and passes now' } }, required: ['id', 'what', 'where', 'check'] } },
    not_built: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } },
    saved_data: { type: 'string', description: 'every change to what is saved, and what an older build makes of it' },
    suites: { type: 'string' },
    files: { type: 'array', items: { type: 'string' } },
    doubts: { type: 'string' },
    for_the_lead: { type: 'string' },
  },
  required: ['summary', 'worktree', 'branch', 'head', 'built', 'not_built', 'saved_data', 'suites', 'files', 'doubts', 'for_the_lead'],
}
const FINDINGS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] }, title: { type: 'string' },
      seen: { type: 'string' }, cause: { type: 'string' }, script: { type: 'string' }, fix: { type: 'string' }, sure: { type: 'string', enum: ['certain', 'likely'] },
    }, required: ['id', 'severity', 'title', 'seen', 'cause', 'script', 'fix', 'sure'] } },
    suspicions: { type: 'array', items: { type: 'string' } },
    found_right: { type: 'array', items: { type: 'string' } },
    weak_checks: { type: 'array', items: { type: 'string' } },
    not_tested: { type: 'string' },
  },
  required: ['summary', 'findings', 'suspicions', 'found_right', 'weak_checks', 'not_tested'],
}
const REPAIRED = {
  type: 'object',
  properties: {
    summary: { type: 'string' }, head: { type: 'string' }, pushed: { type: 'string' },
    fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string' }, check: { type: 'string' } }, required: ['id', 'what', 'check'] } },
    not_fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } },
    suites: { type: 'string' }, files: { type: 'array', items: { type: 'string' } }, for_the_lead: { type: 'string' },
  },
  required: ['summary', 'head', 'fixed', 'not_fixed', 'suites', 'files', 'for_the_lead'],
}

const SUITES = A.suites || 'BEFORE YOU FINISH, on your last build («cd ' + WT + '/epua-app && EPUA_OUT=' + DIST + ' EPUA_DOCS= node build.mjs» builds into epua-app/' + DIST + ' without touching docs/), run: «node ../check/flows-test.js ' + DIST + '» whole (about 75 minutes, and longer with your own part; it waits by itself when midnight is near, ends with the minutes each part took, and ends with exit code 3 and «FLOWS TEST INCOMPLETE» when it had to skip groups, which is not a pass; a single part runs with ONLY=<letter>, single steps with ONLY=<letter> STEPS=<names>), «PLATFORM_OUT=' + SCRATCH + '/platform node ../check/platform-test.js ' + DIST + '» (about 18 minutes), «EPUA_TESTDIR=dist-test-' + String(G).toLowerCase() + ' PORT=' + PORTS.split(' ')[0] + ' node check/app-check.js», and from the worktree\'s root «PORT=' + (+(PORTS.split(' ')[0]) + 1) + ' node check/sound-test.js»; all four must pass and you report their totals. A check that fails for a reason that is not yours (show it failing on the tree you started from) is reported, never hidden and never «fixed» by weakening it.'

// ---------- Build ----------
let built = null
if (!A.skipBuild) {
  phase('Build')
  built = await agent([
    'You are building one group of improvements to an app: group ' + G + ', «' + A.title + '». The worklist was drawn up by a survey of the app as it is and then decided by the lead; build what it says, no more.',
    PROJECT,
    WORKTREE,
    'THE WORKLIST is the file ' + WORKLIST + '. Read it whole before you start: it gives each item (its id, what is so today with the survey\'s evidence, what must become true, what must not change), the lead\'s decisions, and the order. Where the worklist and the code disagree about what is so today, the code is right: say so in your report and build what the item is for.',
    'HOW TO WORK. Item by item, in the worklist\'s order. First see the problem yourself on a build of your worktree (a short Playwright script, or the state made with the app\'s test hook: epua-app/src/gn-app.js, «gntest»; check/flows-test.js shows how states and a learner\'s taps are made). Then write the check into the repository\'s own suites (check/flows-test.js for a flow or saved data: add a part of your own, «' + G + '», listed in the file\'s header like the others, and run it alone with ONLY=' + G + '; check/platform-test.js for layout: add your new states to the ones it looks at), see it FAIL on the unrepaired build, build the item, see it pass. An item you cannot build well within what the worklist allows is reported as not built, with why; do not build something else in its place.',
    CODE,
    SUITES,
    'KEEP NOTES AS YOU GO in ' + SCRATCH + '/PROGRESS.md (create the folder): what is built, what is left, what you decided and why.',
    'RETURN what you built (for each item: what a learner now sees or keeps, where in the code, and its check), what you did not build and why, every change to what is saved, the suites\' totals on your last build, the files you changed, your branch\'s last commit, whether the backup push was accepted, your doubts, and what the lead must know or decide.',
  ].join('\n\n'), { label: 'build:' + G, phase: 'Build', schema: BUILT })
  if (!built) return { group: G, built: null, error: 'the builder returned nothing' }
}

// ---------- Test ----------
if (A.skipTest) return { group: G, built }
phase('Test')
const tested = await agent([
  'You are an independent tester. A group of improvements was just built in an app by someone else: group ' + G + ', «' + A.title + '». Nobody who built it is checking it with you; assume its own checks passing proves little. Find what is wrong with it: what does not do what it says, what it broke nearby, what it does to saved progress, what its checks do not prove.',
  PROJECT,
  'YOU CHANGE NOTHING in ' + WT + ' or in ' + REPO + ' (no edits, no git command that writes, no build into them). Work under your scratch folder ' + SCRATCH + '/test (create it). To get a build, copy: «cp -r ' + WT + '/epua-app/' + DIST + ' ' + SCRATCH + '/test/app» (the builder\'s last build; if «git -C ' + WT + ' status --short» shows changes or the build looks older than the last commit, say so in your report). Serve it from your own Node script on a free port (127.0.0.1, port 0) and drive it with Playwright in Chromium (require(\'playwright\') works from any folder; an iPhone-sized context: 390 x 844, isMobile, hasTouch, deviceScaleFactor 1). ' + PUBLISHED + ' A published build is read out of the repository\'s history («git -C ' + REPO + ' archive <commit> docs | tar -x -C <a folder>»): progress written by any of them, opened by the new build at the same address, is what real phones will do; an old tab beside a new one too. check/flows-test.js part R shows how a copy of the app with one unit fewer or one unit more is served at the same address (step R14).',
  'WHAT WAS BUILT, as the worklist asked for it: ' + WORKLIST + ' (read it). What the builder says was built: «git -C ' + WT + ' log --stat epua-design..' + BRANCH + '» and the diff. Do not take the builder\'s word, the commit messages or the README for what the app does: tap.',
  'HOW TO TEST. For each item: does the screen now say and do what the item is for, in every state a learner can reach (a fresh learner, mid-week, behind the plan, the end of the written path, every written unit, 375 x 667 as well as 390 x 844, the voice off, offline where it matters), by taps and by the system\'s back, after a reload, after the app is closed and opened again, in two tabs? What happens to it in the states the builder did not think of? Then what it sits next to: every screen the diff touches, walked once more. Then the saved data: old saves, a save that does not fit (wrong types in whatever is new: check/flows-test.js part D shows how), an older build writing over a newer save. Then the checks: for each new check, would it fail if the feature were broken? Break the feature in your copy of the built app (edit the copy\'s JavaScript) and run that part of the suite against the copy to see.',
  (A.tester || 'Test what a learner meets first.'),
  'A FINDING IS A FAILING SCRIPT. For everything you report, leave a script under your scratch folder that fails on the builder\'s build for the reason you give (node <script> exits 1 and prints what it saw). Quote the screen\'s words exactly. A suspicion you could not turn into a failing script goes under «suspicions». SEVERITY: high, a learner loses progress or work, the app stops, or a screen says something untrue about what the learner did or will get; medium, the feature fails or misleads in a state a real learner reaches in ordinary use, or something nearby that worked is broken; low, rare paths, wording, a check that proves less than it says. Be strict: do not pad the list. What you tested and found right, list briefly.',
  'THIS MACHINE IS SHARED (4 CPUs): never more than one browser script at a time, close every browser you open, and do not run the repository\'s long suites whole (a single part with ONLY=<letter> is fine when you need to see what a check really does).',
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/test/PROGRESS.md. If it is there when you start, an earlier run was cut short: read it, keep its scripts, go on.',
  'RETURN your findings (each with its failing script), your suspicions, what you found right, the checks that prove less than they say, and what you did not test.',
].join('\n\n'), { label: 'test:' + G, phase: 'Test', schema: FINDINGS })
if (!tested) return { group: G, built, tested: null, error: 'the tester returned nothing' }
log('test ' + G + ': ' + tested.findings.length + ' finding(s) (' + ['high', 'medium', 'low'].map((s) => tested.findings.filter((f) => f.severity === s).length + ' ' + s).join(', ') + '), ' + tested.weak_checks.length + ' weak check(s)')
if (!tested.findings.length && !tested.weak_checks.length) return { group: G, built, tested, repaired: null }

// ---------- Repair ----------
phase('Repair')
const list = tested.findings.map((f) => [
  f.id + ' [' + f.severity + ', ' + f.sure + '] ' + f.title,
  '  seen: ' + f.seen,
  '  cause: ' + f.cause,
  '  failing script: ' + f.script,
  '  must become true: ' + f.fix,
].join('\n')).join('\n\n')
const repaired = await agent([
  'You are repairing what an independent tester found in a group of improvements that was just built in an app: group ' + G + ', «' + A.title + '». Fix what is real, prove each fix with a check that failed before it, and break nothing else.',
  PROJECT,
  WORKTREE,
  'WHAT THE GROUP IS: the worklist ' + WORKLIST + ', and what was built: «git log --stat epua-design..' + BRANCH + '» in your worktree, and the builder\'s notes in ' + SCRATCH + '/PROGRESS.md.',
  'THE FINDINGS (' + tested.findings.length + '):\n\n' + (list || '(none)'),
  'CHECKS THE TESTER CALLS WEAK (' + tested.weak_checks.length + '):\n' + (tested.weak_checks.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'THE TESTER\'S SUSPICIONS (not proved; look at each for a minute, and say what you found):\n' + (tested.suspicions.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'HOW TO WORK. For each finding, in order of severity: run its script against a build of your worktree and see it fail for the reason given. If it does not fail, or fails for another reason, find out which of you is wrong before changing anything; a finding you cannot reproduce is reported as not fixed, with what you saw. Then write the check into the repository\'s own suites (the group\'s own part of check/flows-test.js, or check/platform-test.js for layout), see it fail on the unrepaired build, repair the cause (not the symptom: if a number is wrong on one screen, find every screen that reckons it the same way), and see it pass. A weak check is repaired by making it fail when what it names is broken; prove that by breaking the feature in a scratch copy of the built app.',
  CODE,
  SUITES,
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/repair/PROGRESS.md (create the folder).',
  'RETURN what you fixed (with the check for each), what you did not and why, the suites\' totals on your last build, the files you changed, your branch\'s last commit, whether the backup push was accepted, and what the lead must know or decide before merging.',
].join('\n\n'), { label: 'repair:' + G, phase: 'Repair', schema: REPAIRED })
return { group: G, built, tested, repaired }
