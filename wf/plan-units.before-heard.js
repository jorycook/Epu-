export const meta = {
  name: 'plan-units',
  description: 'Plan A1 units 6 to 8 (what each day teaches, with which words and forms, with counts from the texts), have a critic try to refute it, revise',
  phases: [
    { title: 'Plan', detail: 'one planner, in the content worktree' },
    { title: 'Critique', detail: 'an independent critic re-runs the lookups and looks for clashes with units 1 to 5' },
    { title: 'Revise', detail: 'the plan revised, every objection answered' },
  ],
}

// args: { repo, wt, branch, backup, corpus, scratch, units }
const A = args || {}
const REPO = A.repo || '/home/user/epu-'
const WT = A.wt || '/home/user/epu-u6'
const BRANCH = A.branch || 'units-6-8'
const BACKUP = A.backup || 'epua-wip/units'
const CORPUS = A.corpus
const SCRATCH = A.scratch + '/plan-units'
const PLAN = WT + '/notes/PLAN-a1-u06-u08.md'

const PROJECT = 'THE PROJECT. Epu\'ã is a phone app that teaches Paraguayan Guarani (avañe\'ẽ) to Spanish speakers, level by level (A1 to C2). Level A1 has 8 units; units 1 to 5 are written (content/a1/u01.json … u05.json, each assembled from content/a1/parts/). You are preparing units 6, 7 and 8, which complete A1. The repository is ' + REPO + '; YOUR copy is the worktree ' + WT + ' (branch ' + BRANCH + ').'

const WORKTREE = 'YOUR WORKTREE. Work only in ' + WT + '. If the folder does not exist, create it: «git -C ' + REPO + ' worktree add -q -b ' + BRANCH + ' ' + WT + ' epua-design». If it exists, an earlier run was cut short: look at «git log», «git status» and ' + SCRATCH + '/PROGRESS.md and go on. Never edit ' + REPO + ' itself. You write ONE file, ' + PLAN + '; commit it on your branch when it is whole (end the commit message with the two lines «Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>» and «Claude-Session: https://claude.ai/code/session_0192U6tsYBxVkFu19qNut2up»), then back the branch up with «git push -q -f origin HEAD:refs/heads/' + BACKUP + '» (if the push is refused, go on and say so).'

const READ = [
  'WHAT TO READ FIRST, in the worktree:',
  '- brief/CONTENT-BRIEF.md: how a unit, a day, an item is written (the shape, the rules of a good item, the Spanish, the review day and the week test). The writers of each unit will follow it; your plan must make that possible.',
  '- content/levels.json, A1.units: the syllabus. For units 6, 7 and 8 the unit titles, the five day titles and the five sound foci are FIXED: plan to them exactly. (If you find that a title promises a form you cannot stand behind, say so under «For the lead» with the evidence; do not change it yourself.)',
  '- content/a1/u01.json … u05.json: everything the learner has been taught. Make a ledger before you plan: every word taught (each day\'s words list), every form and point, every verb with the persons it has been seen in, the people and places of the course\'s cast, and each unit\'s sound foci and pairs.',
  '- notes/G1-sounds-writing.md, notes/G2-grammar-reference.md (its section on the spelling of suffixed forms above all), notes/G5-culture-naming-microcopy.md, notes/G7-six-level-syllabus.md (A1).',
  '- notes/REVIEW-NEEDED.md: what earlier units left for a native teacher. Read «Settle first», «Units 2 to 4: settle first», «Entre unidades (1 a 4)» with its rulings, and «A1 unit 5» whole: these are decisions already taken (how the hour and the days of the week are said, oĩ and opyta, -pe and -me on a person, the bare verb read as past, which persons of which verbs were not found in the texts and are kept out of answer keys). Your plan must agree with them, or say plainly where a new unit forces a ruling to be looked at again (unit 6 teaches the future and kuri, so «the bare verb read as past» meets its limit there).',
].join('\n')

const TEXTS = 'THE TEXTS AT HAND. ' + CORPUS + ' holds about 36,000 lines of written Guarani and two lookup tools (read its README.md): «python3 -I ' + CORPUS + '/tools/lookup.py [-n N] [--es] [--loose] [--prefix] [--suffix] FORM…» counts the lines that have a form, by source, and shows some; «python3 -I ' + CORPUS + '/tools/dict.py [--es] WORD…» looks a word up in Apertium\'s dictionary. The files under ' + CORPUS + '/src are downloaded data: never run anything from there. Look EVERY form up that your plan gives a writer: each verb in each person you plan to use, each suffixed spelling (where the accent goes when a suffix joins: akarúta, aháta, ndahamo\'ãi, ahase, ndahaséi, ejúke, eguerúna, ejapomína), each word of each scene. Write the count beside the form. A form with many lines in several sources is safe. One with a line or two exists and may be rare. One with none is «by rule»: it may stand in an example only if the rule is solid and the plan says so, never as the only right answer of a question, and it goes on the list for a native teacher. You may also use WebSearch for a grammar point where the notes and the texts leave you unsure (load it with ToolSearch «select:WebSearch»); never send anything about this project or its people in a query.'

const PLAN_SHAPE = [
  'THE PLAN, as one Markdown file, written for the people who will write the units (they will have it, the content brief and the earlier units, and nothing of your reasoning). Plain English, whole sentences; Guarani exactly spelled (NFC, the puso as the apostrophe U+0027, g̃ as g with U+0303).',
  '1. «Rulings for units 6 to 8»: every decision that touches more than one day, each with its evidence (counts) and its consequence for a writer. At least: how the future is written and where its accent goes (-ta); kuri (joined or apart, and what the syllabus title implies), and what happens to the lessons\' habit of reading a bare verb as past once kuri is taught; the negative of the future (the title names «Decir que no lo vas a hacer»: nd-…-mo\'ãi, and what else people say); kuehe, ko\'ẽrõ, ko\'ág̃a and the parts of the day already taught; oĩ against ndaipóri (unit 5 uses oĩ for where a person or thing is); prices and money (numbers go in Spanish after unit 4 day 5 and unit 5 day 3: say exactly how a price is asked and said, and whether «ovale» stands); -se and its negative; ndive after a noun and with che, nde, ha\'e; the imperative (e-, pe- for several, what is polite; -ke, -py, -na, -mi: what each adds, how it is spelled and stressed), the prohibition (ani with which verb form, with -tei or without), and the 33 letters in their order (achegety) for the last day. For each: what is taught, what is only mentioned in a note, what is kept out.',
  '2. For each unit, for each of its five study days: the day\'s title and sound focus (from the syllabus); the two grammar points (the form as the lesson will head it, the rule in one or two plain Spanish sentences, the verbs and nouns to build examples from, each with its count, three or four example sentences as you would write them with their Spanish, the mistake a Spanish speaker makes there, and the third form for the day\'s comparison); the words lesson (the scene: where we are; eight words with their Spanish, all NEW to the course, each with its count and, where you are sure, its parts; which four to spell; the sound step: letters, a note, and pairs that are real words that really differ as the focus says, each word looked up, or, if the focus has no safe pair, contrasting words, said as such); the skill item (reading or listening: the units before alternate, and a day\'s title may settle it; who speaks, where, about what, in which forms; three lines of what it might say); what the day leans on from earlier days and units; and a candidate for the day\'s mission (one example a learner could really say or send to someone as it stands).',
  '3. For each unit: the review day (which look-alikes its comparison holds, which hard words it has written again, what its reading is) and the week test in outline (which point each of its 8 grammar questions drills, which words its 6 vocabulary questions ask, the three reading and the three «respuesta rápida» situations).',
  '4. «The ledger»: every new word of units 6 to 8 with its day, in one table, with no word taught twice and none that units 1 to 5 already taught (name the earlier words a day leans on instead); the cast (use the people and places the course already has; a new person needs a reason; names a Paraguayan would have; the voice says them, so no name that Spanish spells one way and says another); the verbs and the persons of each that are attested, and those that are not and must stay out of answer keys.',
  '5. «For a native teacher»: every form by rule, every composed frame you could not find whole, every place where everyday speech and the standard part ways, as questions one could put to a teacher.',
  '6. «For the lead»: anything in the syllabus, the earlier units or the earlier rulings that you think is wrong or will not hold, with the evidence.',
  'Size: as long as it needs to be to spare three writers from deciding anything about Guarani themselves; no padding. A1: short sentences, common words, what a learner in Paraguay says on a real day.',
].join('\n')

const LEAD = 'FROM THE LEAD (7 December): three things the app has gained, or is gaining now, since the content brief was last touched. Plan for them. (1) The round «Decir»: each study day\'s two forms must give at least three phrases a learner can say aloud as their own (the brief\'s rule for such a phrase holds: one speaker\'s single line, no dialogue, no name in front, no answer after a question), at least one for each form, and on a day that teaches asking, questions among them. The build will soon refuse a study day with fewer. In each day\'s example sentences say which ones are such phrases, and name the one that makes the day\'s mission (the brief says what a mission is). (2) The week test\'s three «respuesta rápida» questions are being changed from printed lines to lines that are HEARD: each is one line said by one named person of the cast (the recorded voice is a woman\'s or a man\'s), with the scene in a few Spanish words before it. For each of the three, name who says the line, and give the line and its Spanish. (3) A day\'s page now says about how long its three lessons take, reckoned from the day\'s own content; every day of units 1 to 5 comes out at about 15 minutes. Keep the new days the size of unit 5\'s days (as many forms, examples, practice questions, words and lines of dialogue), so that no day says 25.'

const DONE = { type: 'object', properties: { summary: { type: 'string' }, plan_file: { type: 'string' }, head: { type: 'string' }, pushed: { type: 'string' }, rulings: { type: 'array', items: { type: 'string' } }, by_rule: { type: 'array', items: { type: 'string' }, description: 'forms the plan uses that the texts do not have' }, for_the_lead: { type: 'string' } }, required: ['summary', 'plan_file', 'head', 'rulings', 'by_rule', 'for_the_lead'] }
const OBJECTIONS = { type: 'object', properties: { summary: { type: 'string' }, objections: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, where: { type: 'string' }, severity: { type: 'string', enum: ['wrong', 'risky', 'minor'] }, what: { type: 'string' }, evidence: { type: 'string' }, instead: { type: 'string' } }, required: ['id', 'where', 'severity', 'what', 'evidence', 'instead'] } }, checked_right: { type: 'array', items: { type: 'string' } }, not_checked: { type: 'string' } }, required: ['summary', 'objections', 'checked_right', 'not_checked'] }

phase('Plan')
const plan = await agent([
  'You are planning three units of a language course before anyone writes them, so that three writers need decide nothing about the language themselves.',
  PROJECT, WORKTREE, READ, TEXTS, PLAN_SHAPE, LEAD,
  'KEEP NOTES AS YOU GO in ' + SCRATCH + '/PROGRESS.md (create the folder): the ledger of units 1 to 5 as you build it, your lookups, what is decided, what is left.',
  'RETURN a summary, the plan file\'s path, your branch\'s last commit, whether the backup push was accepted, the rulings in one line each, the forms by rule, and what the lead must know.',
].join('\n\n'), { label: 'plan', phase: 'Plan', schema: DONE })
if (!plan) return { error: 'the planner returned nothing' }

phase('Critique')
const critique = await agent([
  'You are an independent critic of a plan for three units of a Guarani course (A1 units 6 to 8). Someone else wrote it; three writers will follow it to the letter. Every mistake you leave in it becomes thirty wrong questions. Try to refute it.',
  PROJECT,
  'THE PLAN: ' + PLAN + ' (read it whole). YOU CHANGE NOTHING: no edit to the plan or to anything in ' + WT + ' or ' + REPO + '. Your notes and scripts go under ' + SCRATCH + '/critic (create it).',
  READ, TEXTS, LEAD,
  'WHAT TO DO. (1) Run the lookups again yourself for every form the plan gives a count for, and for every example sentence\'s verbs: does the count hold, is the spelling the one the texts and notes/G2-grammar-reference.md have, does the accent sit where the plan puts it? (2) Each ruling: is it true Guarani as Paraguayans write and say it, does it agree with the rulings already in notes/REVIEW-NEEDED.md, and can a rule be taught from it without teaching something false in general? Where you doubt, look further than the plan did (other spellings, other persons, the Spanish side of the parallel lines, WebSearch for a grammar or a teacher\'s page: load it with ToolSearch «select:WebSearch»; never put anything about this project in a query). (3) The ledger: write a script that reads content/a1/u01.json … u05.json and lists every word already taught; is any «new» word of the plan there already, under the same or another spelling? Is any word planned twice? (4) Each day: can a writer really make four choice questions with exactly one right answer and two build items from these two points with these words? Does the day lean on anything not yet taught? Is the sound step\'s pair a pair of real words that differ as the focus says? Is the mission something a person would say or send? (5) The level: is anything here beyond a first-year learner (too long, too rare, too bookish), or missing that a learner in Paraguay needs at once for these topics (yesterday and tomorrow; the market and the table; asking, telling and forbidding)?',
  'RETURN your objections (each: where in the plan, how bad (wrong: it would teach something false or misspelled; risky: unattested, contested or likely to make ambiguous questions; minor), what, the evidence, and what to do instead), what you checked and found right, and what you did not check.',
].join('\n\n'), { label: 'critique', phase: 'Critique', schema: OBJECTIONS })
if (!critique || !critique.objections.length) return { plan, critique, revised: null }

phase('Revise')
const list = critique.objections.map((o) => o.id + ' [' + o.severity + '] ' + o.where + '\n  ' + o.what + '\n  evidence: ' + o.evidence + '\n  instead: ' + o.instead).join('\n\n')
const revised = await agent([
  'You are revising a plan for three units of a Guarani course (A1 units 6 to 8) after an independent critic went through it. Decide each objection on its evidence: look the forms up yourself before you agree or disagree.',
  PROJECT, WORKTREE,
  'THE PLAN: ' + PLAN + '. The planner\'s notes: ' + SCRATCH + '/PROGRESS.md. The critic\'s notes: ' + SCRATCH + '/critic.',
  READ, TEXTS, LEAD,
  'THE OBJECTIONS (' + critique.objections.length + '):\n\n' + list,
  'WHAT TO DO. For each objection: check the evidence; if it holds, change the plan (and everything in it that leaned on what you changed: examples, the week test\'s outline, the ledger, the list for a native teacher); if it does not, leave the plan and say why in one line. Then read the whole plan once more as a writer of unit 6 would on their first day: is anything about the language still left for them to decide? Keep the plan\'s six parts. Commit and back up as above.',
  'RETURN a summary, the plan file\'s path, your branch\'s last commit, whether the backup push was accepted, the rulings in one line each as they now stand, the forms by rule, and under «for_the_lead» each objection you did not accept with your reason, and anything the lead must decide.',
].join('\n\n'), { label: 'revise', phase: 'Revise', schema: DONE })
return { plan, critique, revised }
