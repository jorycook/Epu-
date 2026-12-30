export const meta = {
  name: 'audit-units-5-to-8',
  description: 'Read units 5 to 8 of the A1 course against one another and against units 1 to 4: an inventory, seven auditors with different lenses, a verifier who tries to refute each auditor, and blind solvers who answer the questions without the keys',
  phases: [
    { title: 'Inventory', detail: 'one agent lays the eight units out as tables and runs the mechanical comparisons' },
    { title: 'Audit', detail: 'seven auditors: the learner\'s path, the rules (two), the cast and the glosses, the Spanish, the questions (two)' },
    { title: 'Verify', detail: 'one verifier per auditor tries to refute every finding' },
    { title: 'Solve blind', detail: 'six solvers answer units 1 to 5, the changed questions of units 6 to 8 and the extras without the keys' },
  ],
}

// args: { wt, scratch, corpus }
const A = args || {}
const WT = A.wt || '/home/user/epu-au'
const SCR = A.scratch
const CORPUS = A.corpus
const INV = SCR + '/inventory'

const PROJECT = [
  'THE PROJECT. ' + WT + ' is a checkout of Epu\'ã, a Paraguayan Guarani course for Spanish speakers (an installable web app for phones). Level A1 has 8 units; a unit has five study days, a review day and a week test of 20 questions. A study day has a grammar lesson of two pages («points», each with a form, rule rows, five examples, a «watch» with one mistake), a comparison, a drill of six questions and an exam of three, a words lesson (eight cards, a sound step with pairs, four words to spell, one words check) and a reading or a listening with one question.',
  'WHERE THINGS ARE. content/a1/uNN.json is unit NN as assembled; content/a1/parts/uNN-dD.json and uNN-test.json hold the same content, one day or one test to a file (these are what a writer edits). content/levels.json is the syllabus: every day\'s title and sound focus. content/extra/*.json: the placement test, the level exam, the practice lists. brief/CONTENT-BRIEF.md says how a lesson is written and what every field means: read it first. notes/PLAN-a1-u06-u08.md is the plan units 6 to 8 were written from: its rulings 1.1 to 1.13 (what the course decided about the future, the past, prices, commands, what may never be a wrong option…), its ledger 5.1 to 5.4 (every new word with its day, the cast, the verbs, the missions and rounds) and its section 7 «For the lead». notes/G1 to G7 are the course\'s own references on sounds, grammar and the syllabus. notes/REVIEW-NEEDED.md lists, unit by unit, what a native teacher is asked to settle: a doubt that is already written there is KNOWN, and is not a finding unless the course contradicts itself about it.',
  'THE TEXTS AT HAND, for looking a Guarani form up: read ' + CORPUS + '/README.md; «python3 -I ' + CORPUS + '/tools/lookup.py FORM…» and «python3 -I ' + CORPUS + '/tools/dict.py WORD…». A form without a line is not thereby wrong (the texts are small and mostly written press); a form WITH lines that the course calls wrong is a finding.',
  'HOW THE UNITS WERE MADE. Units 1 to 4 were written first, then read against one another by two auditors and mended by a fixer (REVIEW-NEEDED.md, «Entre unidades (1 a 4)»). Units 5, 6, 7 and 8 were written later, one after the other, each by two writers, two checkers, a fixer, a blind solver and a resolver; units 6 to 8 from the plan. Units 5 to 8 have never been read against one another, nor against units 1 to 4. Units 1 to 7 are published; unit 8 is about to be.',
].join('\n')

const RULES = [
  'RULES OF THIS WORK.',
  '- READ ONLY. You change nothing under ' + WT + ' and nothing else under /home/user. Never run «node tools/build-course.mjs» without «--check», and run no other tool of the repository that writes (tools/sound-list.mjs, tools/make-*.py, tools/assemble-unit.mjs): another job is working beside you. Your scripts, tables and notes go under the folder named in your task, nowhere else.',
  '- Count with scripts, and keep them: a figure in your report must be one a script of yours printed. Read JSON with a parser, never with a regular expression over the raw file. The puso is U+0027 in the data; g̃ is g followed by U+0303; compare Guarani text in NFC and never strip marks with NFD (that turns ñ into n).',
  '- Do not search the web and contact nobody. Use what you know of Guarani, the course\'s own references and the texts at hand.',
  '- Keep the output of your commands short (cut, head): a long print fills your memory.',
  '- A finding names the place by id or by file and field, QUOTES what is written, and says what a learner meets because of it. Do not report taste. Do not report what REVIEW-NEEDED.md already lists as a doubt for a teacher, unless two places of the course contradict each other about it. Say for each finding whether mending it would change something that the VOICE says (a Teach example or a line of its dialogue, a word card\'s word, a pair word, a word to spell, a line of a listening or a heard test line): those cost a new recording.',
  '- Severity: high = a learner is taught something false, is marked wrong for a right answer, or cannot answer from what was taught; medium = two places of the course disagree, or a learner would notice the slip; low = polish.',
].join('\n')

const FINDINGS = {
  type: 'object',
  properties: {
    summary: { type: 'string', description: 'what you read, how (the scripts), and what you found, in plain sentences with the counts' },
    covered: { type: 'string', description: 'exactly what you covered and what you did NOT get to' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'your own short id for the finding, e.g. P-07' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          kind: { type: 'string', description: 'one of: used-before-taught, contradiction, second-answer, wrong-key, giveaway, cast, gloss, spanish, reference, sound, ledger, coverage, other' },
          where: { type: 'string', description: 'every place, by item id or by file and field' },
          seen: { type: 'string', description: 'what is written there, quoted exactly' },
          why: { type: 'string', description: 'why it is wrong or inconsistent, with the evidence (the other place quoted, the rule, the lines of the texts with their counts)' },
          remedy: { type: 'string', description: 'what a mend should make true; one wording if you have it' },
          known: { type: 'string', description: '«no», or where REVIEW-NEEDED.md or the plan already has it' },
          said: { type: 'string', enum: ['yes', 'no', 'unsure'], description: 'would the mend change something the voice says' },
        },
        required: ['id', 'severity', 'kind', 'where', 'seen', 'why', 'remedy', 'known', 'said'],
      },
    },
    files: { type: 'array', items: { type: 'string' }, description: 'absolute paths of the scripts and tables you leave' },
  },
  required: ['summary', 'covered', 'findings', 'files'],
}

const VERDICTS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'the finding\'s id' },
          verdict: { type: 'string', enum: ['confirmed', 'refuted', 'known', 'unclear'] },
          evidence: { type: 'string', description: 'what you opened and what it says, quoted; for a refutation, exactly why the finding does not hold' },
          remedy: { type: 'string', description: 'the remedy as you would word it, if the auditor\'s needs correcting; else empty' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['id', 'verdict', 'evidence', 'severity'],
      },
    },
    missed: { type: 'string', description: 'anything of the same kind you came across that the auditor did not report (with place and quote), or empty' },
  },
  required: ['summary', 'verdicts', 'missed'],
}

const SOLVED = { type: 'object', properties: { answers: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, answer: { type: 'string', description: 'for a choice: the number of the option, counted from 1, and its text; for a build: the tiles in order, separated by spaces; for a spelling: the word' }, sure: { type: 'string', enum: ['sure', 'fairly', 'guess'] }, note: { type: 'string', description: 'only where the question has two right answers, none, or cannot be answered from what a learner knows' } }, required: ['id', 'answer', 'sure'] } }, remarks: { type: 'string' } }, required: ['answers', 'remarks'] }

// ---------- the blind solvers (they need nothing from the others) ----------
const SOLVERS = [
  { key: 'u01', files: ['u01.json'], what: 'the questions of unit 1 (92)' },
  { key: 'u02', files: ['u02.json'], what: 'the questions of unit 2 (92)' },
  { key: 'u03', files: ['u03.json'], what: 'the questions of unit 3 (92)' },
  { key: 'u04', files: ['u04.json'], what: 'the questions of unit 4 (92)' },
  { key: 'u05', files: ['u05.json'], what: 'the questions of unit 5 (92)' },
  { key: 'rest', files: ['changed-u06-u08.json', 'extras.json'], what: 'twenty questions of units 6 to 8 and the eleven questions of the level exam and the placement test' },
]
const solve = (s) => agent([
  'You are sitting a test. ' + s.files.map((f) => SCR + '/blind/' + f).join(' and ') + ' hold' + (s.files.length > 1 ? '' : 's') + ' ' + s.what + ' of a Guarani course for Spanish speakers (level A1), without their answers. Answer every one.',
  'THE ONE RULE: you open ' + (s.files.length > 1 ? 'those files' : 'that file') + ' and NOTHING ELSE of this project: no other file under ' + SCR + ', nothing under /home/user, and nothing else under ' + SCR.replace(/\/[^/]+$/, '') + ' but the two tools of the texts named below (the lessons, the keys, the plan and other people\'s notes are in those places; reading any of them makes your answers worthless). You may use what you know of Guarani, and the texts at hand: «python3 -I ' + CORPUS + '/tools/lookup.py FORM…» and «python3 -I ' + CORPUS + '/tools/dict.py WORD…» (read ' + CORPUS + '/README.md), nothing else under that folder. Do not search the web.',
  'Each question carries what its screen shows: «context» (the unit and day, and whether it is practice, an exam or a test), «label» (the heading over the question), «underlined» and «marked» (the words the screen underlines or marks), a «passage» or a «script» where there is one. For a choice question give the option\'s number, counted from 1, and its text. For a build item give the tiles in the right order, separated by spaces. Say how sure you are. Where a question has two answers you could defend, or none, or cannot be answered from what a first-year learner would know by that day, answer as best you can and say so in the note: that is the most useful thing you can report. A question of unit N may lean on what units 1 to N taught; say so only where you cannot see how a learner would know.',
  'RETURN your answers, for every item of ' + (s.files.length > 1 ? 'the files' : 'the file') + ', and any remarks on the test as a whole (patterns that give answers away, a key always in one place, options that are not Guarani).',
].join('\n\n'), { label: 'solve:' + s.key, phase: 'Solve blind', schema: SOLVED })

// ---------- the inventory, then the auditors, each followed by its verifier ----------
const INVENTORY = [
  'You are making the inventory for an audit of a Guarani course: the tables four auditors will work from, and the comparisons a script can make by itself.',
  PROJECT,
  RULES,
  'YOUR FOLDER: ' + INV + ' (make it). Write your scripts there (node or python3) and the tables they print. Units 1 to 8, all of them: the auditors read units 5 to 8 AGAINST the whole level.',
  'THE TABLES (tab-separated, one header line, UTF-8, NFC; every row carries unit, day or «test», and the item id or the JSON path, so a row can be found again):',
  '1. strings.tsv: every string of content/a1/u01..u08.json that a learner reads or hears, with its field path, and a column that says what it is: Guarani that is taught (form, example line, card word, pair word, word to spell, listening line, passage), its Spanish (gloss, translation), Spanish that explains (rule row, note, watch, why, explain, hint, strategy, intro), a question\'s text, an option. Learn the fields from brief/CONTENT-BRIEF.md and from the files, and say in a README.md there how you read each field and the inline marks (_…_, ^…^, [gn|es], {…}, «…», the parenthesis that opens a question with its scene).',
  '2. words.tsv: every word card (unit, day, the word, its Spanish, its note, its parts, its example if any), and for every card word every OTHER place of the level where a word card, a gloss, a parts column or a note gives a Spanish for the same word (so one can see two glosses for one word).',
  '3. examples.tsv: every Teach example and every line of a dialogue, listening, reading or note, with its Spanish and its speaker.',
  '4. items.tsv: every question (drill, exam, comparison check, words check, skill question, week test; the extras too): id, kind, area, label, point, the question, the options or tiles, the key (as text), and what the item says about each option (why / explain / hint).',
  '5. forms.tsv: every Guarani word form that stands in Guarani text anywhere in the level (tokenise the Guarani strings: lower case for comparing, puso and marks kept), with: the first place it appears at all (unit.day and where), the first place it is TAUGHT (a card word, a form or rule row of a grammar page, a pair word with a gloss, a «parts» column, a gloss in brackets), how many places per unit have it, and whether a question\'s KEY or a deciding option holds it before it is taught. Say in the README what you count as «taught» and what your tokeniser cannot do.',
  '6. cast.tsv: every name of a person in the level with every string that states a fact about them (kin, age, work, where they live or come from, what they like), by unit and day, so that two facts that disagree stand next to each other. Find the names from the data (speakers of dialogues, names in scenes), not from a list of your own; the plan\'s 5.2 is the cast as planned for units 6 to 8.',
  '7. refs.tsv: every cross-reference a Spanish text makes to another place of the course («unidad 3», «el día 2», «como viste en…», a `point` of a question, a `connect` of a grammar page), with what stands at the place it names.',
  '8. sound.tsv: for each of the 48 days, the title and the sound focus in content/levels.json beside the day\'s own title and words.sound.focus (flag any difference, letter for letter); the pairs; the words to spell and whether each is one of the day\'s eight cards (and their letters in all); on review days the round\'s three phrases as the app takes them (the last one-line example of days 1, 3 and 5; see the plan\'s 5.4 and section 7, item 17) and the mission. For units 6 to 8 compare each of these with the plan\'s day sections and its 5.4, and flag any difference.',
  'THE MECHANICAL COMPARISONS (report each as a finding only when it is a real disagreement; list the rest in a file for the auditors):',
  'a. one Guarani word or sentence with two different Spanish renderings in two places (cards, glosses, translations of the same sentence), e.g. távape as «al pueblo» and as «al centro»: list EVERY such word, with all places, in glosses.tsv;',
  'b. nde written before a nasal word where unit 4 day 1 teaches ne (and the reverse), everywhere in the level and the extras; «Máva ndivepa» without its accent; kuri or mo\'ãi written apart; a puso that is not U+0027; a Guarani string that is not NFC; a capital inside a digraph (MBa, CHe) outside the items that ask about it;',
  'c. a sentence that is the key of two questions, or a question of a week test or a review day whose key sentence is a day\'s own example or another question\'s key (the same string after lower-casing);',
  'd. where the keys stand: per unit and per day, how often the right option is 1st, 2nd, 3rd, 4th (the screens do not shuffle);',
  'e. options of one question that differ only by marks, capitals or a puso, per unit (the build refuses some of these; list those that exist);',
  'f. the ledger: for units 6 to 8, every new word of the plan\'s 5.1 against the cards of the day it names, and every card that 5.1 does not have.',
  'Check your tables against the data before you hand them over: pick twenty rows at random from each and find them again in the JSON by hand.',
  'RETURN the paths of every table and script, how many rows each has, what your tokeniser and your «taught» rule do, and the mechanical findings.',
].join('\n\n')

const PATH = [
  'YOUR LENS: THE LEARNER\'S PATH. Walk the level in the order a learner meets it, unit 1 day 1 to unit 8\'s week test, and ask at every place of units 5 to 8: does the learner have what this place needs?',
  '1. USED BEFORE TAUGHT. A Guarani word or form in a question\'s key or deciding option, in a line the learner must understand to answer (a reading\'s or listening\'s asked detail), or in a Teach example, that no earlier place taught and this place does not gloss. Start from the inventory\'s forms.tsv, but judge each case by opening the place: a form made by a rule the learner has (a taught prefix on a taught verb) is taught; a new word that the item itself translates is glossed. Report the ones a learner would stumble on, the worst first; give the count of the rest.',
  '2. TAUGHT ONE WAY, USED ANOTHER. A word whose card says one thing and whose later use needs another sense that nobody gave; a form the earlier unit spelled or accented differently; a verb taught with one person-prefix class and used later with another.',
  '3. PROMISED AND NOT DONE. A page that says «ya viste…», «como en la unidad N», «lo vas a ver en…» where the learner did not or will not (the inventory\'s refs.tsv); a `connect` that names the wrong lesson; a review day or week test that asks what its own unit did not teach, or that leaves a page of its unit out altogether (say which pages of units 5 to 8 no review or test question touches).',
  '4. THE STEP FROM UNIT TO UNIT. Does unit 5 lean on anything of units 1 to 4 as those units read TODAY (they were mended after unit 5 was planned)? Does unit 6, 7 or 8 teach as new what an earlier unit taught, in other words (the plan\'s section 7, item 21, names the words counted as new on purpose)?',
  '5. THE SYLLABUS, THE LEDGER AND THE SOUND STEPS. From the inventory\'s sound.tsv and its ledger comparison: every difference between a day and content/levels.json (title, sound focus, letter for letter), between a day of units 6 to 8 and the plan (its day section, 5.1, 5.4), a word to spell that is not one of the day\'s cards, a review day\'s round or mission that is not what 5.4 names or that cannot be said alone. Confirm each by opening both places.',
]
const RULES_LENS = [
  'YOUR LENS: THE RULES AS THE COURSE STATES THEM. Collect every place where your units state a rule or explain why something is right or wrong (rule rows, forms and glosses of a grammar page, watches, comparison texts, sound notes, word notes, and the why / explain / hint of every question), and read each against (a) every statement of the same matter anywhere in units 1 to 8, (b) the course\'s own examples and keys in all eight units, (c) the plan\'s rulings 1.1 to 1.13 and notes/G1 and G2, (d) the texts at hand.',
  '1. TWO STATEMENTS THAT DISAGREE, in any two places of the level (one of them in your units).',
  '2. A STATEMENT THE COURSE\'S OWN LINES REFUTE: a «nunca», «siempre», «solo», «todas», «ninguna» that an example, a key, a reading or a card elsewhere in the level breaks (as «-ke va pegada al final del verbo, nunca adelante» was broken by the same unit\'s «Aníke repyta»). Search for such absolute words by script and test each one.',
  '3. A STATEMENT THE TEXTS REFUTE: the course says a form is wrong, or «no se dice», and the texts at hand have it in lines that mean what the learner would mean. Gather by script every form your units call wrong (`watch.bad`, the wrong options, the forms quoted in explanations as wrong) and look each up. The plan\'s 1.13 lists what must never be offered as wrong (karu with a food, kuri written apart, the bare verb against kuri, he\'ise with the language named, guaraníme before the word…): check that your units honour every line of it; unit 5 was written before that ruling existed.',
  '4. AN EXPLANATION THAT DOES NOT FIT ITS QUESTION: a why that argues for another option, names a rule the page it points to does not have, or translates the line differently from the Teach example of the same line.',
  '5. THE SOUND AND SPELLING RULES across units: where the stress falls and when the acute is written (with -pa, -pe, -ta, -se, -ke, -py, -na, -mi, -kuéra), nasal harmony (nde / ne, -pe / -me, -kuéra / -nguéra, mb / m), the capital of a digraph, the 33 letters: is each said the same way in every unit that says it, and does every Guarani string of your units obey it (write the check)?',
]
const CAST = [
  'YOUR LENS: ONE WORLD, AND ONE SPANISH FOR ONE GUARANI. The eight units tell of the same people in the same town.',
  '1. THE CAST. From the inventory\'s cast.tsv and your own reading: every person of units 5 to 8, with every fact the level states (who is whose mother, child, grandparent, friend, teacher; ages; work; where they live and come from; what they own or like). Report every pair of facts that disagree, inside units 5 to 8 or with units 1 to 4, and every scene that an earlier fact makes odd (a child who teaches, a person in two towns, a mother who is younger than her child). The plan\'s 5.2 is the cast as planned; units 1 to 4 were made one by their own audit (REVIEW-NEEDED.md, «Entre unidades (1 a 4)», its rulings on the cast).',
  '2. ONE SPANISH FOR ONE GUARANI. From the inventory\'s glosses.tsv and your own reading: a word, a phrase or a whole sentence that is put into Spanish in two ways in two places, where the difference is not the point of the lesson. The lead already knows of távape («al pueblo» in the plan, «al centro» in unit 5, «en el pueblo, en la ciudad» on its card): list EVERY place of each such word, in all eight units and the extras, so that one rendering can be chosen. Likewise the names of things Paraguayan (tereré, chipa, mandioca, yerba, guampa, asado…): one spelling, one gender, one accent throughout.',
  '3. THE HEADINGS AND FRAMES. The label over a question («Elegí la forma», «Cuál está bien escrita»…) against what the question asks (a label that says «escrita» over a stem that says «escrito» is known and is the lead\'s); the scene in parentheses that opens a question: one shape in all four units (how it closes, how it quotes a line); the frame of a reading\'s help («Una ayuda:»); how a cross-reference is written («unidad 3», «día 2»); the names of the parts in the Spanish (día, unidad, repaso, prueba). Report where one unit does it differently from the others, with the counts.',
  '4. THE WORDS THE COURSE EXPLAINS WITH. The Spanish names the lessons give to things of the language (the stress: «golpe», «sílaba fuerte», «acento»; the acute: «tilde», «acento»; the nasal mark; the puso; «raíz», «terminación», «pegado»; a verb\'s person): list, by script, which word each unit uses for which thing, and report where the level uses two names for one thing or one name for two.',
  '5. THE EXTRAS. content/extra/*.json (the placement test, the level exam, the practice lists for speaking, typing and reading): which of them say anything of units 5 to 8, which stop at an earlier unit, and whether anything they say disagrees with units 5 to 8 as written (a word glossed differently, a rule, a name, a spelling). Report the gaps as kind «coverage»: they are for the lead to plan, not faults.',
]
const SPANISH = [
  'YOUR LENS: THE SPANISH, read as a copy editor from Paraguay would read it: every Spanish string of units 5 to 8, once (rule rows, notes, intros, questions, options, explanations, hints, strategies, translations). The inventory\'s strings.tsv has them in order; read them unit by unit and keep a tally of what you have read.',
  '1. THE COURSE\'S OWN RULES (brief/CONTENT-BRIEF.md, «The Spanish»): the voseo of Paraguay and the River Plate for what the course says to the learner (vos sabés, elegí, fijate) and never tú or usted forms; short plain sentences; no em dash; exclamation marks only in praise and in the Spanish of a line that someone says in a scene; «…» for quotations and never straight quotes; the opening ¿ and ¡. Write a script for what a script can find (tú forms, straight quotes, dashes, double spaces, a missing ¿ or ¡, a doubled word) and give its counts per unit.',
  '2. SPELLING AND GRAMMAR: accents, agreement, a word left over from an edit, a sentence that does not parse, a sentence a Paraguayan would not write. Quote each.',
  '3. THE SPANISH OF A GUARANI LINE. For every Guarani line of units 5 to 8 that has its Spanish beside it (Teach examples and the lines of their dialogues, card examples, the `es` of a build, the translations inside explanations and whys, the lines under a listening): does the Spanish say what the Guarani says: the person, the number, who is included (ñande / ore), the tense or its absence (-ta, kuri, -ma, -se), the negation, the question, the tone of a command (-ke, -py, -na, -mi)? And the same Guarani line put into Spanish in two ways in two places. This needs your Guarani: where you are not sure, look the form up and say how sure you are.',
  '4. WHAT A LEARNER IS TOLD TO DO: the instructions and strategies («Buscá…», «Fijate…») against what the screen then asks (a strategy that names a line the passage does not have, a hint that gives the answer away outright, a help that explains a word the passage does not contain).',
]
const ITEMS = [
  'YOUR LENS: THE QUESTIONS, read against the whole level. A unit has 92 questions (72 in the days, 20 in the week test); each was checked inside its own unit. Nobody has read them against the other units.',
  '1. A SECOND RIGHT ANSWER BY SOMETHING TAUGHT ELSEWHERE. For every choice question of your units: is a «wrong» option right by what ANOTHER unit teaches, by the plan\'s rulings, or by the texts at hand, for the stem as worded? (After unit 6 day 2 the bare verb and kuri are both right for something that is over; after ko\'ẽrõ the bare verb is as real as the -ta form; opyta and oĩ both say where a place is; karu with a food is said; ruling 1.13 has the whole list.) For every build item: is another order of the tiles good Guarani for the same Spanish?',
  '2. A WRONG OPTION THAT THE COURSE ITSELF USES AS RIGHT: an option marked wrong in one question that is the key, an example or a card elsewhere in the level with the same meaning in play; or that the item\'s own explanation calls «no se dice» while the texts at hand have it (look it up).',
  '3. THE KEY ITSELF: a key whose form no earlier or same-day page gives the learner; a key the texts do not have, where REVIEW-NEEDED.md does not already list it; an `answer` number that points at another option than the one the explanation argues for (compare by script: the form the explanation quotes as right against the keyed option).',
  '4. GIVEAWAYS ACROSS PLACES. A question whose stem, options or scene print the answer of another question that the learner meets in the same sitting or later the same day (the drill before the exam; the words check; the reading\'s help before its question), or of a week-test question (the review day comes right before the test); a week-test question that asks a day\'s own sentence with the same options; the same question twice in two units.',
  '5. THE SHAPE OF THE SET. Per unit: where the keys stand (the inventory counts them), the key as the only longest or only shortest option, options that are not the same kind of thing as the key, two-tile builds, and questions whose `point` names a page that does not teach what they ask (units 6 to 8 were read for this by two blind readers; unit 5\'s `point`s were put in by a script and looked over once: if unit 5 is yours, read all of its grammar questions for this).',
  '6. THE CHANGED ONES. These questions were changed after their unit\'s blind solve: a1u06d3.e3; a1u07d1.d2, a1u07d3.d1, a1u07d4.d6, a1u07d4.r1, a1u07d5.c1, a1u07d5.d1, a1u07d5.d2, a1u07d5.e1, a1u07d5.e2, a1u07t.14, a1u07t.19; a1u08d1.d6, a1u08d1.e3, a1u08d5.r1, a1u08d6.d5, a1u08d6.r1, a1u08t.15, a1u08t.16, a1u08t.17. Read those of your units as an examiner: one right answer, a fair question, an explanation that is true.',
]
const HALF = (u) => 'YOUR UNITS: ' + u + ' (another auditor has the other two units of 5 to 8 with the same lens). Read them against ALL eight units.'
const AUDITORS = [
  { key: 'path', id: 'P', lens: PATH },
  { key: 'rules-56', id: 'R5', lens: RULES_LENS.concat([HALF('5 and 6')]) },
  { key: 'rules-78', id: 'R7', lens: RULES_LENS.concat([HALF('7 and 8')]) },
  { key: 'cast', id: 'C', lens: CAST },
  { key: 'spanish', id: 'S', lens: SPANISH },
  { key: 'items-56', id: 'Q5', lens: ITEMS.concat([HALF('5 and 6')]) },
  { key: 'items-78', id: 'Q7', lens: ITEMS.concat([HALF('7 and 8')]) },
]

const audit = (a) => agent([
  'You are one of seven auditors reading units 5 to 8 of a Guarani course against one another and against units 1 to 4. Each auditor has one lens; yours is below. An inventory has been made for you.',
  PROJECT,
  RULES,
  'THE INVENTORY: ' + INV + ' (read its README.md first; its tables are your starting point, not your evidence: open the place itself before you report it, and say so if a table is wrong). What its maker reported: ' + (inventory ? inventory.summary : '(the inventory agent returned nothing: build the tables you need yourself)'),
  'THE INVENTORY\'S MECHANICAL FINDINGS are leads, not verdicts. Check yourself those that fall in your lens and report them as findings of your own if they hold (say «from the inventory»); leave the others to the auditor whose lens they are:\n' + leads,
  a.lens.join('\n'),
  'YOUR FOLDER: ' + SCR + '/' + a.key + ' (make it). Number your findings ' + a.id + '-01, ' + a.id + '-02…',
  'BE EXHAUSTIVE INSIDE YOUR LENS AND STAY IN IT: the other auditors have the other lenses (the learner\'s path with the syllabus and the sound steps; the rules as stated; the cast, the glosses and the frames; the Spanish; the questions). Cover all of units 5 to 8 for every numbered part of your lens, by script where a script can and by reading where it cannot, and say in «covered» exactly what you did not get to. A finding that needs the lead\'s choice (which of two renderings, which of two rules) is still a finding: lay out both sides with every place.',
  'RETURN your findings, the worst first.',
].join('\n\n'), { label: 'audit:' + a.key, phase: 'Audit', schema: FINDINGS })

const verify = (found, a) => {
  if (!found || !found.findings || !found.findings.length) return { auditor: a.key, found, verdicts: null }
  const list = found.findings.map((f) => [f.id + ' [' + f.severity + ', ' + f.kind + ', known: ' + f.known + ', said: ' + f.said + ']', 'WHERE: ' + f.where, 'SEEN: ' + f.seen, 'WHY: ' + f.why, 'REMEDY: ' + f.remedy].join('\n')).join('\n\n')
  return agent([
    'An auditor has read units 5 to 8 of a Guarani course against the whole level and reports the findings below. You are the second pair of eyes: for each finding, try to REFUTE it. A fixer will change published lessons on the strength of what you confirm, so a finding stands only if you have opened the places yourself and it holds.',
    PROJECT,
    RULES,
    'HOW TO JUDGE. Open every place a finding names and read what is there now (the auditor may have misquoted, or read a table instead of the file). «confirmed»: the thing is written as quoted, and it is wrong or inconsistent for the reason given (or for a better reason: say it). «refuted»: it is not written so, or it is right as it stands, or the auditor\'s rule is not the course\'s rule; say exactly why. «known»: notes/REVIEW-NEEDED.md or the plan already lists this very doubt for a teacher and the course does not contradict itself about it (quote the entry). «unclear»: you could not settle it; say what would. For a claim about Guarani, look the forms up in the texts at hand and give the counts; where the texts are silent, the course\'s own lessons and the plan\'s rulings decide, and a doubt neither settles is for the teacher\'s list, not for the fixer. Judge the remedy too: would it break something else (another question that uses the same sentence, a line the voice says, the plan\'s ruling)? Give your own wording of the remedy where the auditor\'s is wrong or missing. Set the severity you would give.',
    'YOUR FOLDER for scripts and notes: ' + SCR + '/verify-' + a.key + ' (make it). The auditor\'s own files are under ' + SCR + '/' + a.key + ' and the inventory under ' + INV + ': use them to find things, not as evidence.',
    'THE FINDINGS OF THE AUDITOR «' + a.key + '» (' + found.findings.length + '):\n\n' + list,
    'RETURN one verdict for every finding, by its id, none left out; and under «missed» anything of the same kind that you came across while checking and that the auditor did not report.',
  ].join('\n\n'), { label: 'verify:' + a.key, phase: 'Verify', schema: VERDICTS })
    .then((v) => ({ auditor: a.key, found, verdicts: v }), (e) => ({ auditor: a.key, found, verdicts: null, error: String(e && e.message || e) }))
}

let inventory = null
let leads = '(none)'
const solving = parallel(SOLVERS.map((s) => () => solve(s).then((r) => ({ key: s.key, solved: r }))))
const auditing = (async () => {
  phase('Inventory')
  inventory = await agent(INVENTORY, { label: 'inventory', phase: 'Inventory', schema: FINDINGS })
  log('inventory: ' + (inventory ? inventory.findings.length + ' mechanical findings' : 'nothing returned'))
  if (inventory && inventory.findings.length) leads = inventory.findings.map((f) => '- ' + f.id + ' [' + f.kind + '] ' + f.where + ': ' + String(f.seen).slice(0, 260)).join('\n')
  return pipeline(AUDITORS, (a) => audit(a), (found, a) => verify(found, a))
})()
const [solved, audited] = await Promise.all([solving, auditing])
const count = (audited || []).filter(Boolean).map((r) => r.auditor + ': ' + (r.found && r.found.findings ? r.found.findings.length : 0) + ' found, ' + (r.verdicts ? r.verdicts.verdicts.filter((v) => v.verdict === 'confirmed').length + ' confirmed' : 'not verified')).join('; ')
log(count)
return { inventory, audited, solved }
