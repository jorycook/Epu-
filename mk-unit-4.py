import io
p = 'write-unit-4.js'
s = io.open(p, encoding='utf-8').read()
def rep(old, new, count=1):
    global s
    assert s.count(old) == count, (s.count(old), old[:80])
    s = s.replace(old, new)

# 1. the plan, as it now is
rep("""  '2. The plan ' + PLAN + ': its rulings, this unit\\'s days (points, forms, example sentences, words, sound step, skill item, mission candidate), the ledger (which words are new, which persons of which verbs are attested and which must stay out of answer keys) and the list for a native teacher. The plan decided the Guarani: do not decide it again. Where you find the plan wrong (a form you look up and cannot stand behind), do not write around it silently: write what you can stand behind and report it.',""",
"""  '2. The plan ' + PLAN + '. Read «How to read this plan», the rulings 1.1 to 1.13 and this unit\\'s section whole, then section 5. It gives: the rulings, with what is never a wrong option (1.13); this unit\\'s days (the two points with their rule rows and five examples each, the mistake with its one bad and one good form, the comparison, the eight words and the four to spell, the sound step with its focus, note and pairs, the skill item, what the day leans on, the Mission and the Round); the review day and the week test; the ledger (5.1 the words, 5.2 the cast, 5.3 which forms the texts have and which are by rule and never a key, 5.4 the missions and the rounds as ids); the list for a native teacher. The plan decided the Guarani; it was checked twice, and every line of it that is said was tried in the voice: do not decide it again. Where you find the plan wrong (a form you look up and cannot stand behind), do not write around it silently: write what you can stand behind and report it.',""")

# 2. what is said, and what the app takes by its place
rep("""const WROTE = {""",
"""const SAID = [
  'WHAT IS SAID ALOUD, AND WHAT THE APP TAKES BY ITS PLACE. A synthetic voice says the word cards, the sound pairs, the examples, the lines of the dialogues and listenings and the heard lines of the week test. The lead had every such line of the plan tried in that voice; «How to read this plan» gives the voice\\'s limits and what follows from them. So:',
  '- The examples of each point stand in the plan\\'s order and in the plan\\'s wording. The round «Decir» takes the first one-line example of point 1, the first of point 2 and the second of point 1; the review day\\'s round takes the last one-line example of days 1, 3 and 5; a day\\'s `mission` names an example by its id. Section 5.4 of the plan gives all of them as ids: after writing a day, read 5.4 against the file.',
  '- `words.sound.focus` is the plan\\'s string for the day, letter for letter (it is the syllabus\\'s, content/levels.json; the build compares the title with the syllabus, not the focus). The note says what the plan\\'s note says, and the pairs are the plan\\'s.',
  '- The lines of a dialogue, of a listening and of a heard test line, the pairs, the eight words and the four to spell are the plan\\'s. Where the plan leaves the wording to the writer (a reading, a drill or exam item, an option, an explanation), the text is read and not heard.',
  '- A word whose card has no audio (the plan says which) is never a word to spell, never a pair word and never a line of its own in anything that is heard.',
  '- Whoever puts a new word or a new wording into something that is said (an example, a line of a dialogue or of a listening, a pair, a heard test line, a word card) names each one, with its place, in the report: the lead tries it in the voice before it is recorded. The plan\\'s own said lines can be listed with ' + A.scratch + '/plan-units/rev/plan_said.py (a small library: read it, import it from a script of your own; it runs no voice and writes nothing).',
].join('\\n')

const WROTE = {""")

# 3. the writers
rep("""  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'Write one day, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-a.md (create the folder).',
  'RETURN the files written, the last lines of the build check, your branch\\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, anything in the plan you could not follow and what you did instead, and your doubts (every Guarani form you are less than sure of, with why).',""",
"""  PROJECT, WORKTREE, BRIEFS, SAID, TEXTS, BUILD, GOOD,
  'Write one day, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-a.md (create the folder).',
  'RETURN the files written, the last lines of the build check, your branch\\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, every new word or wording you put into something that is said (said_new: the place and the text; an empty list if none), anything in the plan you could not follow and what you did instead, and your doubts (every Guarani form you are less than sure of, with why).',""")
rep("""  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE REVIEW DAY AND THE TEST draw on all five days: every point of the week is asked at least once between them, no question repeats a sentence or a set of options that a day already used (unit 5 was found with one such pair), and the week test\\'s three «respuesta rápida» questions are written so that they can be SAID: each is one named speaker\\'s short Guarani line (or a short exchange of two named speakers) and then the Spanish question, as units 1 to 5 write them.',
  'Write one file, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-b.md.',
  'RETURN the files written, the last lines of the build check (now of the whole unit: it must pass), your branch\\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, anything in the plan you could not follow, anything in days 1 to 3 that you think is wrong (you do not change them), and your doubts.',""",
"""  PROJECT, WORKTREE, BRIEFS, SAID, TEXTS, BUILD, GOOD,
  'THE REVIEW DAY AND THE TEST draw on all five days: every point of the week is asked at least once between them, and no question repeats a sentence or a set of options that a day already used (unit 5 was found with one such pair). The review day\\'s four words to spell are four of its eight words, as the plan names them. The week test\\'s three «respuesta rápida» questions are HEARD and never printed: write them in the form brief/CONTENT-BRIEF.md gives for a listening item of a week test (`q` holds the scene in brackets, where there is one, and the Spanish question; `audio` holds one line: the speaker F or M, the Guarani line, its Spanish; `script` holds one string, «<who speaks>: <the line>»; the replies stay printed), as the tests of units 1 to 5 have them (content/a1/parts/u05-test.json, items 18 to 20). The plan gives each of the three: who says it, the scene, the line, its Spanish and the right answer. Use the plan\\'s lines as they are; the wrong replies are yours, each wrong for a reason the week gave.',
  'Write one file, re-read it as the examiner would, build, commit, then the next. Notes as you go in ' + SCRATCH + '/write-b.md.',
  'RETURN the files written, the last lines of the build check (now of the whole unit: it must pass), your branch\\'s last commit, whether the backup push was accepted, the sentences you composed that are not found whole, the forms by rule, every new word or wording you put into something that is said (said_new: the place and the text; an empty list if none), anything in the plan you could not follow, anything in days 1 to 3 that you think is wrong (you do not change them), and your doubts.',""")

# 4. schemas
rep("""by_rule: { type: 'array', items: { type: 'string' } }, plan_problems: { type: 'array', items: { type: 'string' } }, doubts: { type: 'string' } }, required: ['summary', 'files', 'build', 'head', 'composed', 'by_rule', 'plan_problems', 'doubts'] }""",
"""by_rule: { type: 'array', items: { type: 'string' } }, said_new: { type: 'array', items: { type: 'string' }, description: 'each new word or wording in something that is said and that the plan does not have: its place and its text' }, plan_problems: { type: 'array', items: { type: 'string' } }, doubts: { type: 'string' } }, required: ['summary', 'files', 'build', 'head', 'composed', 'by_rule', 'said_new', 'plan_problems', 'doubts'] }""")
rep("""found_right: { type: 'string' }, not_checked: { type: 'string' } }, required: ['summary', 'issues', 'found_right', 'not_checked'] }""",
"""said_new: { type: 'array', items: { type: 'string' }, description: 'every word or wording that is said in these files and is not among the plan\\'s said lines: its place and its text (found with a script, not by eye)' }, found_right: { type: 'string' }, not_checked: { type: 'string' } }, required: ['summary', 'issues', 'said_new', 'found_right', 'not_checked'] }""")
rep("""head: { type: 'string' }, pushed: { type: 'string' }, for_the_lead: { type: 'string' } }, required: ['summary', 'accepted', 'rejected', 'build', 'blind_questions', 'blind_keys', 'head', 'for_the_lead'] }""",
"""head: { type: 'string' }, pushed: { type: 'string' }, said_new: { type: 'array', items: { type: 'string' }, description: 'after your fixes: every word or wording that is said in the unit and is not among the plan\\'s said lines, with its place' }, for_the_lead: { type: 'string' } }, required: ['summary', 'accepted', 'rejected', 'build', 'blind_questions', 'blind_keys', 'head', 'said_new', 'for_the_lead'] }""")
rep("""head: { type: 'string' }, pushed: { type: 'string' }, for_the_lead: { type: 'string' } }, required: ['summary', 'agreed', 'changed', 'kept', 'build', 'review_section', 'forms_file', 'items', 'head', 'for_the_lead'] }""",
"""head: { type: 'string' }, pushed: { type: 'string' }, said_new: { type: 'array', items: { type: 'string' }, description: 'as the unit now stands: every word or wording that is said and is not among the plan\\'s said lines, with its place (found with a script)' }, rounds: { type: 'string', description: 'for each day: the three phrases the round takes and the mission, as the files now give them, and whether each is the one of the plan\\'s section 5.4' }, for_the_lead: { type: 'string' } }, required: ['summary', 'agreed', 'changed', 'kept', 'build', 'review_section', 'forms_file', 'items', 'head', 'said_new', 'rounds', 'for_the_lead'] }""")

# 5. the checkers
rep("""  BRIEFS, TEXTS, GOOD,
  'HOW TO CHECK. (1)""", """  BRIEFS, SAID, TEXTS, GOOD,
  'HOW TO CHECK. (1)""")
rep("""(5) What the voice will say: speakers named with the cast\\'s names, lines short, Spanish inside Guarani only where the rulings allow.',
  'RETURN your issues""",
"""(5) What the voice will say: speakers named with the cast\\'s names, lines short, Spanish inside Guarani only where the rulings allow, and every voice rule of the plan\\'s «How to read this plan» on every line that is said. (6) What the app takes by its place: with a script over the day files, work out the three phrases the round «Decir» takes on each day, the review day\\'s three, and the example each `mission` names (the app\\'s rule is sayable() in project/gn-course.js: read it), and compare them with the plan\\'s section 5.4; compare each `words.sound.focus` with content/levels.json letter for letter; compare the week test\\'s three heard items with the form the content brief gives and with the plan\\'s lines. (7) With a script, list everything that is said in these files (word cards, pairs, examples, lines of dialogues and listenings, heard test lines) and is not among the plan\\'s said lines: that list is your said_new, whether or not it is a fault. (8) Ruling 1.13 of the plan, item by item: is anything it names offered as a wrong option, a bad form or a refused spelling?',
  'RETURN your issues""")
rep("""and the fix you propose, written out), what you found right in a sentence or two, and what you did not check.',""",
"""and the fix you propose, written out), your said_new list, what you found right in a sentence or two, and what you did not check.',""")

# 6. the fixer and the resolver
rep("""  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE CHECKERS\\' ISSUES (' + issues.length + '):\\n\\n' + (issueList || '(none)'),""",
"""  PROJECT, WORKTREE, BRIEFS, SAID, TEXTS, BUILD, GOOD,
  'THE CHECKERS\\' ISSUES (' + issues.length + '):\\n\\n' + (issueList || '(none)'),
  'WHAT IS SAID AND IS NOT THE PLAN\\'S, as the writers and the checkers listed it:\\n  ' + ([].concat(writeA.said_new || [], writeB.said_new || [], checks.flatMap((c) => c.report.said_new || [])).join('\\n  ') || '(nothing)') + '\\nWhere the plan\\'s own wording serves, put it back; where the new wording is needed, keep it and name it in your said_new.',""")
rep("""A fix must not make a new fault: after changing a question, answer it again from nothing and try every wrong option.""",
"""A fix must not make a new fault: after changing a question, answer it again from nothing and try every wrong option; after changing or moving an example, work out again what the round and the mission take (the plan\\'s section 5.4).""")
rep("""  'RETURN what you accepted (ids), what you rejected and why, the last lines of the build, the two paths, your branch\\'s last commit, whether the backup push was accepted, and what the lead must know.',""",
"""  'RETURN what you accepted (ids), what you rejected and why, the last lines of the build, the two paths, your branch\\'s last commit, whether the backup push was accepted, your said_new list as the unit stands after your fixes, and what the lead must know.',""")
rep("""  PROJECT, WORKTREE, BRIEFS, TEXTS, BUILD, GOOD,
  'THE SOLVER\\'S ANSWERS:""", """  PROJECT, WORKTREE, BRIEFS, SAID, TEXTS, BUILD, GOOD,
  'THE SOLVER\\'S ANSWERS:""")
rep("""  '4. COUNT the unit\\'s items by kind and say the numbers.',
  'RETURN on how many items the solver and the key agreed, before and after; what you changed; what you kept and why; the last lines of the build; where the two notes are; the counts; your branch\\'s last commit; whether the backup push was accepted; and what the lead must know or decide.',""",
"""  '4. COUNT the unit\\'s items by kind and say the numbers.',
  '5. THE LAST LOOK AT WHAT IS SAID, with scripts over the files as they now stand: for each day the three phrases the round takes and the example the mission names, against the plan\\'s section 5.4 (rounds); each `words.sound.focus` against content/levels.json; and everything that is said and is not among the plan\\'s said lines (said_new). Mend what you can mend without a new wording (an example moved back to its place, a focus copied again); report the rest.',
  'RETURN on how many items the solver and the key agreed, before and after; what you changed; what you kept and why; the last lines of the build; where the two notes are; the counts; the rounds and your said_new list; your branch\\'s last commit; whether the backup push was accepted; and what the lead must know or decide.',""")
rep("""  '- What the voice will say: a listening line is one speaker\\'s short line; a speaker is named «Name: …» with a name of the course\\'s cast; no Spanish inside a Guarani line except what the plan\\'s rulings put there (numbers, hours, days of the week).',""",
"""  '- What the voice will say: a listening line is one speaker\\'s short line; a speaker is named «Name: …» with a name of the course\\'s cast (the plan\\'s section 5.2); no Spanish inside a Guarani line except what the plan\\'s rulings put there (numbers, hours, days of the week); and the voice rules of the plan\\'s «How to read this plan» hold for every line that is said.',""")
io.open(p, 'w', encoding='utf-8').write(s)
print('written', len(s))
