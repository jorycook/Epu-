export const meta = {
  name: 'voice-group',
  description: 'Build a change to the course\'s voice tool in its own worktree, have an independent tester try to break it, repair what is confirmed',
  phases: [
    { title: 'Build', detail: 'one builder in the worktree, from the lead\'s trials; proofs that the tool does what the trial did and that no kept clip changes' },
    { title: 'Test', detail: 'an independent tester, read-only, each finding a failing script' },
    { title: 'Repair', detail: 'the confirmed findings repaired in the same worktree' },
  ],
}

// args: { group, title, worklist, evidence, repo, scratch, wt, branch, backup, port, skipBuild?, skipTest? }
const A = args || {}
const G = A.group || 'V'
const REPO = A.repo || '/home/user/epu-'
const SPR = A.scratch
const SCRATCH = SPR + '/improve-' + G
const WT = A.wt
const BRANCH = A.branch
const BACKUP = A.backup
const WORKLIST = A.worklist
const EVIDENCE = A.evidence
const PORT = A.port || 8961

const PROJECT = 'THE PROJECT. Epu\'ã is a Paraguayan Guarani course for Spanish speakers: an installable web app for phones. Its repository is ' + REPO + ' (branch epua-design); YOUR copy of it is the worktree ' + WT + ' (branch ' + BRANCH + '). The course has no recorded speaker yet: a synthetic voice says its lines, and the screens mark it «voz sintética». This task is about the tool that makes that voice, not about the app. What is where: tools/make-tts.py is the voice (its long header says how a clip is said, cut and judged; read it whole, and the code of Voice, of main\'s loop over the takes and of the report); sound/VOICE.md is the record of how the voice was made and of everything that was measured (long: read «How a clip is said», the table of what the voice renders and does not, and search the rest for what you touch); sound/A1/manifest.json is the list of lines to say (written by tools/sound-list.mjs from the lessons); sound/A1/voz holds the clips that were kept, with takes.json (the seed, the cut, the rate and the pitch of every clip), manifest.json and README.md; sound/respell.json and sound/silent.json are the lead\'s rulings on how names are said and which clips stay silent; tools/hear-sound.py hears the clips that ship and can say one again; tools/make-sound.mjs packs the clips into project/gn-sound-*.js. README.md («What is where», «Build and check», and its part on the sound) says the same in short.'

const VOICE = [
  'THE VOICE ON THIS MACHINE. The models and both speech recognisers are in a local cache, and a Python with torch is ready. Before any run of the tool: «export HF_HOME=' + SPR + '/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=' + SPR + '/venv-tts/bin:$PATH». Nothing is downloaded and nothing needs the network.',
  '- A run prints progress bars by the thousand: ALWAYS send its output to a file («> run.log 2>&1») and never print that file whole. Read the tool\'s own lines with «tr \'\\r\' \'\\n\' < run.log | grep -E "^\\s+[0-9]+\\s"», or read the tts-report.json it writes (per row: tried[], each take with seed, cut, heard_ivan, heard_mms, cer_ivan, cer_mms; left_out).',
  '- THIS MACHINE IS SHARED (4 CPUs) with other agents and their browser suites, whose timings matter: run every voice job with «nice -n 19», one at a time. A take costs about 3 s with both recognisers and about 1.5 s without.',
  '- WAITING COSTS. A job that runs for many minutes is started in the background with its output in a file, and you wait for it with «sleep 270» at most between two looks (never a longer sleep, and never a foreground command that takes five minutes or more): after five minutes of silence everything you have read so far is read in again at full price, and ten such waits cost more than the whole of your other work. Under five minutes a look costs almost nothing: look every four and a half minutes and read only the tail of the output.',
  '- The samples depend on the thread count in the sixth decimal (the tool says so at THREADS). A comparison «sample for sample» between two runs needs the same thread count in both: for the trial\'s reports that is «OMP_NUM_THREADS=2 MKL_NUM_THREADS=2», as in ' + EVIDENCE + '/run3.sh; for the clips in sound/A1/voz it is what takes.json says under «with».',
  '- The trial\'s wrapper ' + EVIDENCE + '/softcut.py loads tools/make-tts.py as a module and replaces one method: it shows how the tool can be driven from Python without changing it, and it is the reference for the cut (with SOFT_FILLER=all and no other SOFT_ variable).',
  '- Write scripts to files and run the files; a script given inline to a shell breaks on the apostrophes of Guarani.',
].join('\n')

const WORKTREE = 'YOUR WORKTREE. Work only in ' + WT + ', on the branch ' + BRANCH + ' (it exists, made from the tip of epua-design; if it does not, create it: «git -C ' + REPO + ' worktree add -q -b ' + BRANCH + ' ' + WT + ' epua-design»). If «git log epua-design..' + BRANCH + '» or ' + SCRATCH + '/PROGRESS.md shows work, an earlier run of this task was cut short: go on from where it stopped. Never edit ' + REPO + ' itself, never touch docs/, never merge, rebase or switch branches. Commit on your branch after each item is built and checked (plain sentences that say what changed; end every commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»). After each commit, back the branch up: «git push -q origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so in your report; never push to any other name; a notice that the repository has moved is only the letter case of its address).'

const RULES = [
  'THE RULES OF THIS WORK.',
  '- The lead owns the voice\'s clips and rulings: you make no clip in sound/, change no row of sound/A1/voz, sound/silent.json, sound/respell.json or sound/A1/manifest.json, and nothing under project/, content/, docs/ or epua-app/. Everything you say with the voice goes into folders under ' + SCRATCH + '. «node tools/sound-list.mjs A1» must say that nothing in the list changed.',
  '- A take that exists is said again exactly as before: its record (seed, cut, rate, pitch) must give the same samples after your change as before it. This is the first thing a change to this tool can break and the last thing anyone would notice.',
  '- The tool\'s header, sound/VOICE.md, sound/A1/voz/README.md and README.md are part of the tool: every sentence there that describes what you changed is changed, and new behaviour is said where a reader would look for it, in the plain style those files have (whole sentences, figures with what they were counted on and where the files are, no arrows, no bullet fragments). A figure is never written from memory: it comes out of a report by a script, and the script or the report is named.',
  '- Code in the tool\'s own manner: plain names, a comment where the reason is not obvious, with what was measured.',
  '- A check never quotes the name of a person of the course\'s lessons; it reads names and lines from the course.',
].join('\n')

const CHECKS = 'CHECKS. The repository has no check of this tool today. Add one, check/voice-test.py, listed in README.md under «Build and check» with what it proves and how long it takes, in two parts. Part 1 needs no model and no torch and runs in seconds with plain python3: for rows written into the script (kinds, not people: a short line that opens with each letter of the worklist, a longer line, a row of two sentences, a Spanish row, a line that opens with a capital, with g̃, with a nasal or accented first vowel, with no vowel before its second word), which ways the tool tries and in which order, with and without each «--cut»; the filler a line gets; that a take\'s record goes through takes.json and back with its cut; that tools/hear-sound.py passes the cut of the take it replaces. Part 2 runs only where the cache is («HF_HOME» set and the models there; otherwise it says in one line that it was skipped, and exits 0): a fixed handful of the kept takes of sound/A1/voz (a word cut after a pause, a word run in, a line, a slow take, a man\'s line), said again into a temporary folder, are the kept clips sample for sample or, where this machine\'s libraries give other samples than the kept ones (say so), the same before and after your change; and a fixed handful of words said with the onset cut start where the cut is meant to be (state what you assert: for instance that nothing louder than a set level stands before the first letter\'s place, and that the clip is not longer than the word\'s span plus a margin). For every item of the worklist see the check FAIL on the tool as it was (run the check against «git stash» or against a copy of the old file) before you see it pass. BEFORE YOU FINISH: check/voice-test.py whole; «python tools/make-tts.py --dry-run» with the course\'s list (every text rule still holds); «node tools/sound-list.mjs A1»; and, from the worktree\'s root, «PORT=' + PORT + ' node check/sound-test.js» once (the app\'s own sound test: nothing of yours should touch it, show that it passes as before). Report the totals. A check that fails for a reason that is not yours (show it failing on the tree you started from) is reported, never hidden and never weakened.'

const BUILT = {
  type: 'object',
  properties: {
    summary: { type: 'string' }, worktree: { type: 'string' }, branch: { type: 'string' }, head: { type: 'string' }, pushed: { type: 'string' },
    built: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string' }, where: { type: 'string', description: 'files and functions' }, check: { type: 'string', description: 'the check that failed before and passes now' } }, required: ['id', 'what', 'where', 'check'] } },
    not_built: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } },
    proof_a: { type: 'string', description: 'the tool against the trial\'s reports: rows compared, rows that differ and why' },
    proof_b: { type: 'string', description: 'the kept takes before and after the change: how many said, how many the same sample for sample, how many the same as the clips in sound/A1/voz' },
    measured: { type: 'string', description: 'the figures of item V2, with the files they come from' },
    cards: { type: 'string', description: 'item V4: the path of the list for the lead, and its totals' },
    checks: { type: 'string', description: 'the totals of every check run at the end' },
    files: { type: 'array', items: { type: 'string' } },
    doubts: { type: 'string' },
    for_the_lead: { type: 'string' },
  },
  required: ['summary', 'worktree', 'branch', 'head', 'built', 'not_built', 'proof_a', 'proof_b', 'measured', 'cards', 'checks', 'files', 'doubts', 'for_the_lead'],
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
    wrong_figures: { type: 'array', items: { type: 'string' }, description: 'each figure or sentence of the notes that the reports do not bear out: where, what it says, what the reports say' },
    not_tested: { type: 'string' },
  },
  required: ['summary', 'findings', 'suspicions', 'found_right', 'weak_checks', 'wrong_figures', 'not_tested'],
}
const REPAIRED = {
  type: 'object',
  properties: {
    summary: { type: 'string' }, head: { type: 'string' }, pushed: { type: 'string' },
    fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string' }, check: { type: 'string' } }, required: ['id', 'what', 'check'] } },
    not_fixed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } },
    proofs: { type: 'string', description: 'proofs A and B run again on the repaired tool: their results' },
    checks: { type: 'string' }, files: { type: 'array', items: { type: 'string' } }, for_the_lead: { type: 'string' },
  },
  required: ['summary', 'head', 'fixed', 'not_fixed', 'proofs', 'checks', 'files', 'for_the_lead'],
}

// ---------- Build ----------
let built = null
if (!A.skipBuild) {
  phase('Build')
  built = await agent([
    'You are building one change to the tool that makes a language course\'s synthetic voice: group ' + G + ', «' + A.title + '». The lead tried the change with a wrapper around the tool, measured it, and decided what is to be built; build what the worklist says, no more.',
    PROJECT, WORKTREE, VOICE,
    'THE WORKLIST is the file ' + WORKLIST + '. Read it whole before you start: what is so today, what the trials found (with the files in ' + EVIDENCE + ': the wrapper, the row lists, every run\'s tts-report.json, and the tables the worklist quotes), what must become true item by item with its proofs, what must not change, and the order. Where the worklist and the code disagree about what is so today, the code is right: say so in your report and build what the item is for. Where a figure of the worklist does not come out of the evidence when you count it again, say so and use the figure you can show.',
    'HOW TO WORK. Read the tool first (the header, Voice, the loop over the takes in main, the report and takes.json, --takes and --changed, the slow takes) and the wrapper. Then item by item, in the worklist\'s order: the check first, failing on the tool as it is; then the change; then the proofs the item names. Port the reference faithfully before you improve anything: proof A compares your tool with the trial\'s reports row by row, and a difference there is a bug until shown otherwise. An item you cannot build well within what the worklist allows is reported as not built, with why; do not build something else in its place.',
    RULES, CHECKS,
    'KEEP NOTES AS YOU GO in ' + SCRATCH + '/PROGRESS.md: what is built, what is left, what you decided and why, where each run\'s folder is. Your scratch folders go under ' + SCRATCH + '/build.',
    'RETURN what you built (for each item: what the tool now does, where in the code, and its check), what you did not build and why, the results of proof A and proof B, the figures of V2 with their files, where the list of V4 is and its totals, the totals of the checks at the end, the files you changed, your branch\'s last commit, whether the backup push was accepted, your doubts, and what the lead must know or decide.',
  ].join('\n\n'), { label: 'build:' + G, phase: 'Build', schema: BUILT })
  if (!built) return { group: G, built: null, error: 'the builder returned nothing' }
}

// ---------- Test ----------
if (A.skipTest) return { group: G, built }
phase('Test')
const tested = await agent([
  'You are an independent tester. A change was just built, by someone else, in the tool that makes a language course\'s synthetic voice: group ' + G + ', «' + A.title + '». Nobody who built it is checking it with you; assume its own checks and proofs passing proves little. Find what is wrong with it: what does not do what it says, what it broke nearby, what it would do to the clips that exist, what its checks and its figures do not prove.',
  PROJECT, VOICE,
  'YOU CHANGE NOTHING in ' + WT + ' or in ' + REPO + ' (no edits, no git command that writes, no run of the tool that writes into them: every «--out» is a folder of yours). Work under ' + SCRATCH + '/test (create it). To run the tool as built, run it from the worktree by its path, or from a copy («cp -r ' + WT + '/tools ' + WT + '/sound ' + SCRATCH + '/test/tree/» keeps the layout the tool expects); the tool before the change is «git -C ' + WT + ' show epua-design:tools/make-tts.py».',
  'WHAT WAS BUILT, as the worklist asked for it: ' + WORKLIST + ' (read it, and the evidence it names in ' + EVIDENCE + '). What the builder says was built: «git -C ' + WT + ' log --stat epua-design..' + BRANCH + '», the diff, and the notes in ' + SCRATCH + '/PROGRESS.md. Do not take the builder\'s word, the commit messages or the notes for what the tool does: run it.',
  'HOW TO TEST. (1) The clips that exist. Say again, with the tool before and after the change, kept takes the builder\'s proof did not single out: every kind there is in sound/A1/voz/takes.json (cut after a pause, run in, slow takes, the man\'s lines moved in pitch, the narrator\'s Spanish, rows of several sentences, rows that open with each letter of the worklist), with --takes, with --changed, with --redo on a scratch copy of the folder, and through tools/hear-sound.py\'s retake. Is anything said differently, judged differently, written differently into takes.json, manifest.json or the report? (2) The new cut, on lines the course really has and on the edges: a line that opens with a capital, with g̃, with a quotation mark, with a nasal or accented first vowel, with a word that has no vowel the filler table knows, a two-word line whose second word opens with a consonant of the worklist, a row of two sentences, a Spanish row that opens with v, g, r or s, a respelled name, a slow take of a line that was kept with the onset cut, --cut onset on rows it cannot serve, --cut with each other option the tool has. (3) The clip itself, by measuring and not by the recognisers alone: where does the clip start against the model\'s place for the first letter; is a piece of the filler\'s vowel left before the word (level before the consonant), is a piece of the consonant cut off (compare the consonant\'s length with the same word after a pause and in the middle of a sentence), is there a click at the cut (the first milliseconds), does the word trail off or come out quieter than the tool\'s other clips (sound/VOICE.md, «A word run in can trail off», says how that was measured), what are pitch and length against the same word cut after a pause? (4) The figures: count again, from the reports, every figure the diff writes into sound/VOICE.md, the tool\'s header and the READMEs, and every figure of the worklist the builder relied on; run the tool\'s default on rows the trials did not have (other seeds: --seed) and see whether the gain the notes claim for v, g, r and s holds there too, and whether any other first letter got worse. (5) The checks: for each new check, would it fail if the feature were broken? Break the feature in a copy of the tool and run the check against the copy.',
  'A FINDING IS A FAILING SCRIPT. For everything you report, leave a script under your scratch folder that fails on the builder\'s tool for the reason you give (it exits 1 and prints what it saw). A suspicion you could not turn into a failing script goes under «suspicions». A figure or sentence of the notes that the reports do not bear out goes under «wrong_figures», with what the reports say. SEVERITY: high, a clip that exists would be said differently or lost, a record (takes.json, manifest.json, the report) says something untrue about a clip, or a clip is cut so that part of the word is missing while the tool keeps it; medium, the change fails or misleads on lines the course has or will have (units 6 to 8: the plan is notes/PLAN-a1-u06-u08.md on the branch units-6-8 of the repository, readable with «git -C ' + REPO + ' show units-6-8:notes/PLAN-a1-u06-u08.md»), or something nearby that worked is broken; low, rare paths, wording, a check that proves less than it says. Be strict: do not pad the list. What you tested and found right, list briefly.',
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/test/PROGRESS.md. If it is there when you start, an earlier run was cut short: read it, keep its scripts, go on.',
  'RETURN your findings (each with its failing script), your suspicions, what you found right, the checks that prove less than they say, the figures that do not hold, and what you did not test.',
].join('\n\n'), { label: 'test:' + G, phase: 'Test', schema: FINDINGS })
if (!tested) return { group: G, built, tested: null, error: 'the tester returned nothing' }
log('test ' + G + ': ' + tested.findings.length + ' finding(s) (' + ['high', 'medium', 'low'].map((s) => tested.findings.filter((f) => f.severity === s).length + ' ' + s).join(', ') + '), ' + tested.weak_checks.length + ' weak check(s), ' + tested.wrong_figures.length + ' figure(s) that do not hold')
if (!tested.findings.length && !tested.weak_checks.length && !tested.wrong_figures.length) return { group: G, built, tested, repaired: null }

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
  'You are repairing what an independent tester found in a change that was just built in the tool that makes a language course\'s synthetic voice: group ' + G + ', «' + A.title + '». Fix what is real, prove each fix with a check that failed before it, and break nothing else.',
  PROJECT, WORKTREE, VOICE,
  'WHAT THE GROUP IS: the worklist ' + WORKLIST + ' with its evidence in ' + EVIDENCE + ', and what was built: «git log --stat epua-design..' + BRANCH + '» in your worktree, and the builder\'s notes in ' + SCRATCH + '/PROGRESS.md.',
  'THE FINDINGS (' + tested.findings.length + '):\n\n' + (list || '(none)'),
  'CHECKS THE TESTER CALLS WEAK (' + tested.weak_checks.length + '):\n' + (tested.weak_checks.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'FIGURES AND SENTENCES OF THE NOTES THAT THE TESTER SAYS DO NOT HOLD (' + tested.wrong_figures.length + '):\n' + (tested.wrong_figures.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'THE TESTER\'S SUSPICIONS (not proved; look at each for a minute, and say what you found):\n' + (tested.suspicions.map((w) => '  - ' + w).join('\n') || '  (none)'),
  'HOW TO WORK. For each finding, in order of severity: run its script against your worktree\'s tool and see it fail for the reason given. If it does not fail, or fails for another reason, find out which of you is wrong before changing anything; a finding you cannot reproduce is reported as not fixed, with what you saw. Then write the check into check/voice-test.py, see it fail on the unrepaired tool, repair the cause (not the symptom), and see it pass. A weak check is repaired by making it fail when what it names is broken; prove that by breaking the feature in a scratch copy of the tool. A figure that does not hold is counted again from the reports by a script and the notes are corrected to what the script gives. When all is repaired, run the worklist\'s proofs A and B again on the repaired tool: a repair must not change a clip that exists nor leave the trial\'s reports behind (where a repair is MEANT to change how a line is cut, say exactly which rows of the trial\'s reports now differ and how they are heard).',
  RULES, CHECKS,
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/repair/PROGRESS.md (create the folder).',
  'RETURN what you fixed (with the check for each), what you did not and why, the results of proofs A and B on the repaired tool, the totals of the checks at the end, the files you changed, your branch\'s last commit, whether the backup push was accepted, and what the lead must know or decide before merging.',
].join('\n\n'), { label: 'repair:' + G, phase: 'Repair', schema: REPAIRED })
return { group: G, built, tested, repaired }
