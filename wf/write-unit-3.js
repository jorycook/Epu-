export const meta = {
  name: 'write-unit',
  description: 'Write one A1 unit from the plan: two writers, two independent checkers, a fixer, a blind solver who never sees the answers, a resolver',
  phases: [
    { title: 'Write', detail: 'days 1 to 3, then days 4 and 5, the review day and the week test' },
    { title: 'Check', detail: 'two independent checkers, every form looked up, every question tried' },
    { title: 'Fix', detail: 'one fixer decides each objection on its evidence' },
    { title: 'Solve blind', detail: 'a solver answers every question without the key' },
    { title: 'Resolve', detail: 'disagreements settled; the notes for a native teacher and for the voice' },
  ],
}

// args: { unit, repo, wt, branch, backup, corpus, scratch, plan }
const A = args || {}
const N = +A.unit
const NN = String(N).padStart(2, '0')
const REPO = A.repo || '/home/user/epu-'
const WT = A.wt || '/home/user/epu-u6'
const BRANCH = A.branch || 'units-6-8'
const BACKUP = A.backup || 'epua-wip/units'
const CORPUS = A.corpus
const SCRATCH = A.scratch + '/unit-' + NN
const PLAN = A.plan || (WT + '/notes/PLAN-a1-u06-u08.md')
const PARTS = WT + '/content/a1/parts'

const PROJECT = 'THE PROJECT. Epu\'ã is a phone app that teaches Paraguayan Guarani (avañe\'ẽ) to Spanish speakers. Level A1 has 8 units; you are working on unit ' + N + '. The repository is ' + REPO + '; YOUR copy is the worktree ' + WT + ' (branch ' + BRANCH + '), where brief/CONTENT-BRIEF.md says ' + REPO + ' read ' + WT + '.'
const WORKTREE = 'YOUR WORKTREE. Work only in ' + WT + ' (it exists; if it does not, stop and say so). Never edit ' + REPO + ' itself, never touch docs/, project/ or sound/ (the lead builds the site and owns the voice). Commit on the branch when a file is whole (end every commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»), and after each commit back the branch up: «git push -q -f origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so). If you find work of an earlier run of your task («git log», «git status», your notes file), it was cut short: go on from it.'
const BRIEFS = [
  'WHAT GOVERNS THE WRITING, in this order:',
  '1. brief/CONTENT-BRIEF.md, whole: the shape of a day file, the rules of a good item, the Spanish (plain, warm, short; Paraguayan voseo; no arrows, no em dashes), what changes for Guarani, the review day and the week test, the day\'s optional mission. Every rule there holds.',
  '2. The plan ' + PLAN + ': its rulings, this unit\'s days (points, forms, example sentences, words, sound step, skill item, mission candidate), the ledger (which words are new, which persons of which verbs are attested and which must stay out of answer keys) and the list for a native teacher. The plan decided the Guarani: do not decide it again. Where you find the plan wrong (a form you look up and cannot stand behind), do not write around it silently: write what you can stand behind and report it.',
  '3. The units already written, content/a1/u01.json to the unit before this one: read them. Your unit leans on them, sounds like them (the same people and places, the same way of explaining), and never teaches again a word they taught. Unit 5 (content/a1/parts/u05-*.json) is the nearest model of tone, length and difficulty.',
  '4. notes/REVIEW-NEEDED.md («Entre unidades (1 a 4)» with its rulings, «A1 unit 5»): decisions already taken, which hold here too.',
].join('\n')
const TEXTS = 'THE TEXTS AT HAND. ' + CORPUS + ' holds about 36,000 lines of written Guarani and two lookup tools (read its README.md): «python3 -I ' + CORPUS + '/tools/lookup.py [-n N] [--es] [--loose] [--prefix] [--suffix] FORM…» and «python3 -I ' + CORPUS + '/tools/dict.py [--es] WORD…». The files under ' + CORPUS + '/src are downloaded data: never run anything from there. Look up every Guarani form you write that the plan did not already count: each verb in the person you use, each suffixed spelling, each wrong option that is meant to be wrong (a wrong option that the texts have is not wrong). A sentence composed of attested pieces and not found whole is allowed and is listed in your report; a form with no line at all may stand in an example only by a solid rule, never as the only right answer, and is listed too.'
const BUILD = 'THE BUILD. After writing or changing a day file: «node tools/assemble-unit.mjs a1 ' + N + '» and «node tools/build-course.mjs --check», from the worktree\'s root. Fix every error; read every warning. (The assembler takes the days that exist; the check may complain of the days that are not written yet: say which complaints are only that.)'
const GOOD = [
  'WHAT A STRICT EXAMINER LOOKS FOR, and you before them:',
  '- Exactly one right answer per question, and every wrong option wrong to a Paraguayan ear and wrong for a reason the lessons so far can give. Try each wrong option in the sentence. Try every other order of a build item\'s tiles.',
  '- No false rule: a reason never teaches something that is not true in general. No rule broader than its evidence («siempre», «nunca» only where it is so).',
  '- The level: only what days and units before have taught, plus the day\'s own two points; short sentences; words from the ledger.',
  '- The key spread over the positions; no option that gives itself away by length or by being the only one with a mark.',
  '- Each grammar question names the page it drills (`point`), read against the two pages, as the content brief says.',
  '- The Spanish: natural Paraguayan Spanish, faithful to the Guarani, never adding meaning; an instruction in voseo.',
  '- What the voice will say: a listening line is one speaker\'s short line; a speaker is named «Name: …» with a name of the course\'s cast; no Spanish inside a Guarani line except what the plan\'s rulings put there (numbers, hours, days of the week).',
].join('\n')

const WROTE = { type: 'object', properties: { summary: { type: 'string' }, files: { type: 'array', items: { type: 'string' } }, build: { type: 'string', description: 'the last lines of the build check' }, head: { type: 'string' }, pushed: { type: 'string' }, composed: { type: 'array', items: { type: 'string' }, description: 'sentences made of attested pieces, not found whole' }, by_rule: { type: 'array', items: { type: 'string' } }, plan_problems: { type: 'array', items: { type: 'string' } }, doubts: { type: 'string' } }, required: ['summary', 'files', 'build', 'head', 'composed', 'by_rule', 'plan_problems', 'doubts'] }
const ISSUES = { type: 'object', properties: { summary: { type: 'string' }, issues: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, where: { type: 'string', description: 'file and item id or field' }, severity: { type: 'string', enum: ['wrong', 'ambiguous', 'weak', 'polish'] }, what: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } }, required: ['id', 'where', 'severity', 'what', 'evidence', 'fix'] } }, found_right: { type: 'string' }, not_checked: { type: 'string' } }, required: ['summary', 'issues', 'found_right', 'not_checked'] }
const FIXED = { type: 'object', properties: { summary: { type: 'string' }, accepted: { type: 'array', items: { type: 'string' } }, rejected: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } }, build: { type: 'string' }, blind_questions: { type: 'string', description: 'absolute path of the file with this unit\'s questions and no answers' }, blind_keys: { type: 'string' }, head: { type: 'string' }, pushed: { type: 'string' }, for_the_lead: { type: 'string' } }, required: ['summary', 'accepted', 'rejected', 'build', 'blind_questions', 'blind_keys', 'head', 'for_the_lead'] }
const SOLVED = { type: 'object', properties: { answers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, answer: { type: 'string', description: 'for a choice: the number of the option, counted from 1, and its text; for a build: the tiles in order; for a spelling: the word' }, sure: { type: 'string', enum: ['sure', 'fairly', 'guess'] }, note: { type: 'string', description: 'only where the question has two right answers, none, or cannot be answered from what a learner knows' } }, required: ['id', 'answer', 'sure'] } }, remarks: { type: 'string' } }, required: ['answers', 'remarks'] }
const RESOLVED = { type: 'object', properties: { summary: { type: 'string' }, agreed: { type: 'string', description: 'on how many of how many items the solver and the key agree, before and after your changes' }, changed: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, what: { type: 'string' } }, required: ['id', 'what'] } }, kept: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, why: { type: 'string' } }, required: ['id', 'why'] } }, build: { type: 'string' }, review_section: { type: 'string', description: 'where the section for a native teacher was written' }, forms_file: { type: 'string', description: 'absolute path of the JSON for the voice' }, items: { type: 'string', description: 'counts: items in all, by kind' }, head: { type: 'string' }, pushed: { type: 'string' }, for_the_lead: { type: 'string' } }, required: ['summary', 'agreed', 'changed', 'kept', 'build', 'review_section', 'forms_file', 'items', 'head', 'for_the_lead'] }

// ---------- Write ----------
phase('Write')
const writeA = await agent([
  'You are writing the first three days of unit ' + N + ' of a Guarani course for Spanish speakers: the files ' + PARTS + '/u' + NN + '-d1.json, u' + NN + '-d2.json and u' + NN + '-d3.json.',
  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'Write one day, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-a.md (create the folder).',
  'RETURN the files written, the last lines of the build check, your branch\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, anything in the plan you could not follow and what you did instead, and your doubts (every Guarani form you are less than sure of, with why).',
].join('\n\n'), { label: 'write:u' + NN + ' d1-3', phase: 'Write', schema: WROTE })
if (!writeA) return { unit: N, error: 'the first writer returned nothing' }
const writeB = await agent([
  'You are writing the second half of unit ' + N + ' of a Guarani course for Spanish speakers: days 4 and 5 (' + PARTS + '/u' + NN + '-d4.json, u' + NN + '-d5.json), the review day (u' + NN + '-d6.json) and the week test (u' + NN + '-test.json, 20 items). Days 1 to 3 were written just now by someone else and are in the same folder: read them first; your days lean on them, and the review day and the test are made of the whole week.',
  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE REVIEW DAY AND THE TEST draw on all five days: every point of the week is asked at least once between them, no question repeats a sentence or a set of options that a day already used (unit 5 was found with one such pair), and the week test\'s three «respuesta rápida» questions are written so that they can be SAID: each is one named speaker\'s short Guarani line (or a short exchange of two named speakers) and then the Spanish question, as units 1 to 5 write them.',
  'Write one file, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-b.md.',
  'RETURN the files written, the last lines of the build check (now of the whole unit: it must pass), your branch\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, anything in the plan you could not follow, anything in days 1 to 3 that you think is wrong (you do not change them), and your doubts.',
].join('\n\n'), { label: 'write:u' + NN + ' d4-test', phase: 'Write', schema: WROTE })
if (!writeB) return { unit: N, writeA, error: 'the second writer returned nothing' }

// ---------- Check ----------
phase('Check')
const HALVES = [
  { key: 'a', files: 'u' + NN + '-d1.json, u' + NN + '-d2.json and u' + NN + '-d3.json', label: 'd1-3' },
  { key: 'b', files: 'u' + NN + '-d4.json, u' + NN + '-d5.json, u' + NN + '-d6.json (the review day) and u' + NN + '-test.json (the week test)', label: 'd4-test' },
]
const checks = (await parallel(HALVES.map((h) => () => agent([
  'You are an independent checker of lessons that someone else has just written: unit ' + N + ' of a Guarani course for Spanish speakers, the files ' + h.files + ' in ' + PARTS + '. You are the last person to read them before learners do, and before a voice says them. Assume there are mistakes; find them.',
  PROJECT,
  'YOU CHANGE NOTHING in ' + WT + ' or ' + REPO + '. Your notes and scripts go under ' + SCRATCH + '/check-' + h.key + ' (create it).',
  BRIEFS, TEXTS, GOOD,
  'HOW TO CHECK. (1) The Guarani: every form in every field, looked up: spelling, the accent of each suffixed form, the person and the prefix (oral or nasal root), the suffix (-pe or -me, -kuéra or -nguéra), each example whole, each wrong option (is it really wrong? is it attested?), each Spanish translation against its Guarani. Write a script that pulls every Guarani string out of the files with its place, so that none is skipped. (2) Each question, answered by you before you look at the key: one right answer? every other option wrong for a reason the lessons so far can give? each build item: every other order of the tiles? Does the reason given teach anything false? Does the question need anything not yet taught (read the earlier days and units; the plan\'s ledger)? (3) The shape and the rules of brief/CONTENT-BRIEF.md: counts per lesson, labels, areas, `point` on each grammar question read against the two pages, support marks only where allowed, the blank written «(   )», no arrows outside a rule, titles exactly the syllabus\'s (content/levels.json), words new to the course, four words to spell with the day\'s hard letters, the sound step\'s pairs real words that differ as the focus says, the mission (if named) something one would say or send and one speaker\'s single line. (4) The plan: is each day what the plan decided? Where the writer left the plan, was it right to? (5) What the voice will say: speakers named with the cast\'s names, lines short, Spanish inside Guarani only where the rulings allow.',
  'RETURN your issues (each: where, how bad (wrong: false, misspelled, two right answers or none; ambiguous: a learner could defend another answer; weak: teaches poorly, too hard, too easy, gives itself away; polish), what, the evidence (counts, the page that contradicts it), and the fix you propose, written out), what you found right in a sentence or two, and what you did not check.',
].join('\n\n'), { label: 'check:u' + NN + ' ' + h.label, phase: 'Check', schema: ISSUES }).then((r) => (r ? { half: h.key, report: r } : null))))).filter(Boolean)
const issues = checks.flatMap((c) => c.report.issues.map((i) => Object.assign({ half: c.half }, i)))
log('check u' + NN + ': ' + issues.length + ' issue(s) (' + ['wrong', 'ambiguous', 'weak', 'polish'].map((s) => issues.filter((i) => i.severity === s).length + ' ' + s).join(', ') + ')')

// ---------- Fix ----------
phase('Fix')
const issueList = issues.map((i) => i.half + '-' + i.id + ' [' + i.severity + '] ' + i.where + '\n  ' + i.what + '\n  evidence: ' + i.evidence + '\n  proposed: ' + i.fix).join('\n\n')
const fixed = await agent([
  'You are fixing unit ' + N + ' of a Guarani course for Spanish speakers after two independent checkers read it. The unit is in ' + PARTS + ' (u' + NN + '-d1.json … u' + NN + '-d6.json, u' + NN + '-test.json).',
  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE CHECKERS\' ISSUES (' + issues.length + '):\n\n' + (issueList || '(none)'),
  'WHAT THE WRITERS THEMSELVES DOUBTED:\n  days 1 to 3: ' + (writeA.doubts || '(nothing)') + '\n  days 4 to test: ' + (writeB.doubts || '(nothing)') + '\n  the plan, as the writers found it: ' + ([].concat(writeA.plan_problems, writeB.plan_problems).join(' | ') || '(nothing)'),
  'HOW TO WORK. Decide each issue on its evidence: look the form up yourself. Accept it and fix it (and whatever else leaned on what you changed: a reason, a translation, the review day, the test), or reject it with your reason in one line. A fix must not make a new fault: after changing a question, answer it again from nothing and try every wrong option. Do not rewrite what nobody objected to. When all are decided: assemble, build (it must pass; read the warnings), commit, back up.',
  'THEN PREPARE THE BLIND SOLVE. Run «node tools/build-course.mjs» (it writes project/gn-course-a1.js in your worktree: do NOT commit files under project/; «git checkout -- project» after the export puts them back) and «node tools/blind-export.mjs»: it writes every question of the course without its answer, and the keys apart. Copy ONLY this unit\'s questions (ids that begin «a1u' + NN + '») into ' + SCRATCH + '/blind/questions.json and this unit\'s keys into ' + SCRATCH + '/keys/keys.json (two different folders: the solver is given the first and must never see the second). Check that the questions file holds no answer, no reason and no key.',
  'RETURN what you accepted (ids), what you rejected and why, the last lines of the build, the two paths, your branch\'s last commit, whether the backup push was accepted, and what the lead must know.',
].join('\n\n'), { label: 'fix:u' + NN, phase: 'Fix', schema: FIXED })
if (!fixed) return { unit: N, writeA, writeB, checks, error: 'the fixer returned nothing' }

// ---------- Solve blind ----------
phase('Solve blind')
const solved = await agent([
  'You are sitting a test. The file ' + fixed.blind_questions + ' holds the questions of one unit of a Guarani course for Spanish speakers (A1, unit ' + N + '), without their answers. Answer every one.',
  'THE ONE RULE: you open that file and NOTHING ELSE of this project: no other file under ' + A.scratch + ', nothing under ' + WT + ' or ' + REPO + ' (the lessons, the keys and the plan are there; reading any of them makes your answers worthless). You may use what you know of Guarani, and the texts at hand: «python3 -I ' + CORPUS + '/tools/lookup.py FORM…» and «python3 -I ' + CORPUS + '/tools/dict.py WORD…» (read ' + CORPUS + '/README.md), nothing else under that folder.',
  'For a choice question give the option\'s number, counted from 1, and its text. For a build item give the tiles in the right order. For a spelling item give the word. Say how sure you are. Where a question has two answers you could defend, or none, or cannot be answered from what a first-year learner would know, answer as best you can and say so in the note: that is the most useful thing you can report.',
  'RETURN your answers, every item of the file, and any remarks on the test as a whole.',
].join('\n\n'), { label: 'solve:u' + NN, phase: 'Solve blind', schema: SOLVED })

// ---------- Resolve ----------
phase('Resolve')
const answers = solved ? solved.answers.map((a) => a.id + ' = ' + a.answer + ' (' + a.sure + ')' + (a.note ? ' NOTE: ' + a.note : '')).join('\n') : '(the solver returned nothing: solve the questions yourself from the questions file BEFORE opening the keys, write your answers down, and go on from there)'
const resolved = await agent([
  'You are closing unit ' + N + ' of a Guarani course for Spanish speakers. A solver who never saw the answers has answered every question of the unit; you compare those answers with the key, settle every disagreement, and write the two notes the unit needs.',
  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE SOLVER\'S ANSWERS:\n' + answers + '\n\nThe solver\'s remarks: ' + (solved ? solved.remarks : '(none)') + '\n\nThe questions as the solver saw them: ' + fixed.blind_questions + '. The keys: ' + fixed.blind_keys + ' (a choice\'s key counts from 0, as the files do).',
  '1. COMPARE, with a script, every item. For each disagreement, and for each item the solver was not sure of or left a note on: who is right? If the key is wrong, or a second answer can be defended, or the question cannot be answered from what was taught, change the QUESTION (not just the key) so that one answer is right for a reason the lessons give, and answer it again from nothing. If the solver simply erred on a fair question, keep it and say why in one line. Assemble, build, commit, back up.',
  '2. THE NOTE FOR A NATIVE TEACHER. Add a section «## A1 unit ' + N + ', «<the unit\'s title>»» at the end of notes/REVIEW-NEEDED.md, in the shape and the plain style of the section «A1 unit 5» there: how the unit was made (written from the plan of units 6 to 8; two writers, two checkers, a fixer, a blind solve and its result in numbers), then «Settle first» (questions that touch more than one day or unit), «Forms made by rule» (not found in the texts), «Composed sentences» (made of attested pieces, not found whole), «Notes that rest on inference», «Pedagogy and keys». Draw on the plan\'s list for a native teacher, the writers\' and checkers\' reports as they stand in the files and in ' + SCRATCH + ', and your own lookups. Every item is a question a teacher could answer, with the item\'s id.',
  '3. THE NOTE FOR THE VOICE. A synthetic voice will say this unit\'s examples, and two speech recognisers will check that each lesson\'s form is really heard. For that, write ' + SCRATCH + '/forms-u' + NN + '.json: one JSON object in the very shape of «forms» in sound/silent.json (read unit 5\'s 51 entries there, the keys that begin a1u05; do not edit that file): a key for each teach example of the unit whose point turns on a form that could be said wrong. The key is the clip\'s: the point\'s id, «.x», the example\'s place in the point counted from 0 (a1u' + NN + 'd1.p1.x0); an example that is an exchange of two named speakers has one entry per line (….x0.l0, ….x0.l1). The value: { "says": "<that line as it is written, without marks, braces or the speaker\'s name>", "not": ["<the same line with the wrong form the lesson warns against, one line per wrong form: the point\'s watch.bad, the wrong options of the day\'s questions on that point; [] when the entry is only about an accent>"], "point": "<a few plain English words: what must be heard and what must not>", "acute": ["<each word of the line, in lower case, whose written accent the lesson is about>"] }; leave "acute" out where the lesson is not about an accent. An example that turns on a whole word or on the order of the words gets no entry: say how many those are.',
  '4. COUNT the unit\'s items by kind and say the numbers.',
  'RETURN on how many items the solver and the key agreed, before and after; what you changed; what you kept and why; the last lines of the build; where the two notes are; the counts; your branch\'s last commit; whether the backup push was accepted; and what the lead must know or decide.',
].join('\n\n'), { label: 'resolve:u' + NN, phase: 'Resolve', schema: RESOLVED })
return { unit: N, writeA, writeB, checks, fixed, solved, resolved }
