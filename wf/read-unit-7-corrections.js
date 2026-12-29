export const meta = {
  name: 'read-unit-7-corrections',
  description: 'Three independent readers check the corrections of commit c87e27d against the data and sweep for leftovers',
  phases: [{ title: 'Read', detail: 'three readers: the voice notes, the other files and the tools, and a sweep for leftovers' }],
}

const SCHEMA = {
  type: 'object',
  properties: {
    checked: { type: 'integer', description: 'how many distinct statements you checked against the data' },
    wrong: {
      type: 'array',
      description: 'statements the data does not bear out, or that contradict another place',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          line: { type: 'integer', description: 'line number in the file at HEAD 5f1b4e1' },
          statement: { type: 'string', description: 'the words of the notes, quoted, enough to find them' },
          found: { type: 'string', description: 'what the data says instead, exactly' },
          how: { type: 'string', description: 'which file and which count or lookup gave it, so that it can be repeated' },
          sure: { type: 'string', enum: ['certain', 'likely', 'doubt'] },
        },
        required: ['file', 'line', 'statement', 'found', 'how', 'sure'],
      },
    },
    could_not_check: {
      type: 'array',
      items: {
        type: 'object',
        properties: { file: { type: 'string' }, line: { type: 'integer' }, statement: { type: 'string' }, why: { type: 'string' } },
        required: ['file', 'statement', 'why'],
      },
    },
    notes: { type: 'string', description: 'anything else the lead should know: a rule that is ambiguous, a method that reproduced a figure, a finding of the first round that was itself wrong' },
  },
  required: ['checked', 'wrong', 'could_not_check'],
}

const S = '/tmp/claude-0/s/063964463969/scratchpad'

const COMMON = `You are one of three independent readers. On 27 December 2026 the notes of a project got the figures of a voice run (commit 51a9cca). Three readers recounted them and found 39 statements wrong or loose, and the lead of the project corrected them in commit c87e27d. A correction is a new statement, and a new statement can be wrong too. Your job is to find every statement in YOUR part of what c87e27d wrote that the project's own data does not bear out. You change nothing in the repository and commit nothing: you only read, count and report.

THE PROJECT. Epu'ã is a mobile web app that teaches Guarani to Spanish speakers (levels A1 to C2; A1 units 1 to 7 are written). The clips of A1 are a synthetic voice's: speech models say every line (voices F, a woman; M, a man, the same model lowered in pitch; N, a Spanish narrator), two speech recognisers («independent» = ivan in the data, «large» = mms) hear every take back, and a clip that both write with wrong letters stays silent. No person has listened. On 27 December unit 7 got its clips, with a voice tool that for the first time cuts some clips «at the onset» (at the first sound of the word) where it used to cut every clip «after a pause».

WHERE. Read the repository in /home/user/epu- (branch epua-design, HEAD 5f1b4e1, which is c87e27d plus one commit that only rebuilt docs/). «git show c87e27d -- <path>» shows what the correction changed in a file; «git show c87e27d^:<path>» prints a file as it was before it (c87e27d^ is 51a9cca); «git show 51a9cca^:<path>» is the state before unit 7 had clips. Do NOT read or touch /home/user/epu-u6: another job writes there.

THE DATA, in the repository:
- sound/A1/manifest.json: the list of every clip the course needs (rows under «clips»: key, voice, text, where, file; «order» marks a row that owns a recording, and the row's line number in the studio's list of its voice is its rank by «order» among the rows of that voice that have one; «same» = the row plays another row's recording; «parts» = put together from lines; «unused» = a word of a sound pair that no screen plays; «slow» = a slower take).
- sound/silent.json (what stays silent by rule, with reasons) and sound/respell.json (words the voice is given in another spelling, with reasons).
- sound/A1/voz/: the takes. <key>.flac, left-out/<key>.flac (kept for a listener), manifest.json (the folder's list: «clips» without the silent rows, and «silent»: key -> why), takes.json (seed, take number, cut «onset» or «pause» of every recording; «left_out»: key -> why), tts-report.json and .csv (what each recogniser heard of every take: heard_ivan, heard_mms, cer_ivan, cer_mms, the «tried» takes, «left_out»), mp3-heard.json (what each recogniser hears in the app's MP3 of every line, three ways, in the order padded, trimmed, bare: the record of «the ear's test on what ships»).
- project/gn-sound-a1-u01.js … u07.js, gn-sound-a1-x.js, -pl.js, -sp.js, gn-sound-index.js: the app's ten sound files and their index. content/a1/: the units as data. project/gn-course-a1.js: the course as the app loads it.
- tools/sound-list.mjs, tools/make-tts.py, tools/make-sound.mjs, tools/hear-sound.py: the tools. Their opening comments and their code say what each rule is (what «left out» means, what «heard wrong by the rule» means, which letters count as wrong, how a take is chosen, what --takes, --redo, --only, --cut and --changed do). Read the code when a statement depends on a rule: do not guess a rule.
THE DATA, outside the repository:
- The texts the course was built from are searched with «python3 -I ${S}/corpus/tools/lookup.py -n 0 <form> [<form> …]» (read its opening comment for what it prints and its options).
- The day's run logs, in ${S}/unit-07/ in time order: voice-run.log (the first run), clips2.sh and clips2.log (words of earlier units said again), clips3.log, voice-run3.log, voice-run4.log, retake/ (a trial of eight seeds for three lines: folders k0 to k7 with their own reports and mp3-heard.json), clips4-a.log, clips4-b.log, voice-run5.log (the last run), same-run.log.
- The voice tool's trials of 27 December, under ${S}/improve-V/: each run is a folder with a tts-report.json (rows by key; for each the takes tried, with seed, cut, what each recogniser heard and the verdict). ref/before-t3 and test/out/<list>/before are runs of the tool as it was (every take after a pause); repair/meas2/<list> and repair/meas3/<list> are runs of the tool with the onset cut (meas3 with its last code); the lists are broad-t3 (with ref/before-t3), seed1, seed2, held, u7 and noclip. Other folders there are earlier steps. sound/trials/onset/README.md in the repository tells what the lists are.

INDEPENDENCE. The lead computed the figures with scripts of their own. Do NOT read or run anything under ${S}/unit-07/lead, ${S}/unit-07/notes, ${S}/unit-06/lead, ${S}/land, ${S}/kit, ${S}/improve-V/lead, nor ${S}/LEAD-NOTES.md: a count that repeats the lead's script proves nothing. Write your own small scripts, in your scratch folder SCRATCH (given below; create it), and count from the data.

THE MACHINE IS SHARED: only light commands; start every script with «nice -n 19»; one process at a time; never start a browser, a build (node build.mjs), a test suite (anything under check/) or the voice tools (tools/make-tts.py, tools/hear-sound.py, tools/make-sound.mjs): reading their code is fine, running them is not. python3 and node are there for your own scripts (python3 -I for anything that reads data). Keep command output short (pipe through cut -c1-300 and head): the files are big, never print one whole. Do not edit, stage or commit anything in /home/user/epu- (git status must be clean when you end).

HOW TO WORK. For every statement of fact that the data can settle (a count, a size, a list of words, a quoted hearing, a line number, a key, what a tool does, a claim that something is «the only», «every», «none», «in N of M») find the data, count it yourself and compare. A figure that is rounded right is right. Check quoted Guarani and Spanish letter for letter, accents, tildes and the puso (') included; take care that your own code does not fold ñ to n or drop marks when it compares. Be exact and be sceptical: assume a statement is wrong until your own count agrees; and when your count differs, look once more for a rule you may have misread before you report it, then report it with what you counted and how. Do not report style or opinions and do not propose rewrites: only facts that are wrong, unsupported or contradicted, and statements you could not check (say why). Your final answer is the structured report; the lead will repeat each count before changing a word.
`

const PARTS = [
  {
    key: 'voice',
    prompt: `YOUR PART: sound/VOICE.md, every passage that c87e27d added or changed (git show c87e27d -- sound/VOICE.md; about 35 passages from the head of the file to its last part). For each, read the whole sentence or paragraph around it at HEAD and check every statement of fact in the changed or added words. Among them, and none to be skipped: how many lines were said again by hand and why; the names of people in units 6 and 7 (how many times each unit says a name, in how many both recognisers write it, and the quoted mishearings: find the names in the course's data, not from a list of your own); how many of the lines heard wrong are laid out in the listener's table and where the other one is named; the 82 files of left-out/ and the two that also play under another key; why «aháta» waits; which clips were said again and how (clips2.sh, the logs, takes.json); «ndaipotái» and «hi'ag̃ui» (the take's hearings and the MP3's; which marks the tool counts); the seven words that stay on the list of texts, each with the takes the sentence gives (find every trial report that holds the word and say whether the sentence's count of takes and its quoted hearings are borne out, and by which reports); the counts in the texts for «ndivepa», «ndivépa», «pevépa», «pevepa»; what each recogniser wrote of the test's line and of the lessons' lines, in the run's take, in the trial's seeds and in the folder now; the paragraph on which cut is tried first (its figures against the block in sound/trials/onset/README.md; another reader runs the simulation); take numbers by the report and by takes.json; the recordings with «ovale»; the part «*Unit 7 (27 December).*» under «What must stay without audio»; the wait for a file (sizes gzipped with python's gzip at level 9, the seconds by the arithmetic); item 16 on the levels (the quietest clip; how many takes had their peaks turned down and by how much, in voice-run5.log); item 18's paragraph on how the studio's line numbers moved (compare the lists of each voice at 51a9cca^ and now, row by row: which rows kept their number, which moved and by how much, which rows are no longer the owner of a recording); item 23; and the sentence added to «Tried on 27 December». SCRATCH = ${S}/unit-07/readers2/voice`,
  },
  {
    key: 'rest',
    prompt: `YOUR PART: everything c87e27d changed outside sound/VOICE.md. (a) README.md, every passage changed (git show c87e27d -- README.md): the folder table's words on left-out/, the goal screen's examples (find the strings in project/Goal.dc.html and project/ExamTab.dc.html and work out what they print with seven units written and 42 days of 49 sessions... count from the course what the screen would say today), the examples of Teach in which both recognisers mishear a word (which, how many, and what «ñemuhára» is heard as alone and in its example), the clip that lands more than 2 LU from the target, the wait for unit 6's and unit 1's file, the 82 files, the 49 and the one line. (b) sound/A1/voz/README.md: the two takes that also play under another key (compare the files byte for byte). (c) sound/trials/onset/README.md from «Which cut first» to its end, and sound/trials/onset/order-sim.py. Read the script and read the take loop of tools/make-tts.py (ONSET, ONSET_FIRST, ways_to_try, way_of, takes_to_try, pause_too, judge, how the best take is chosen): does the script play the tool's loop as the code has it, and is what its header and the README say of it true (what «pause first» is, that no run asks for a take the reports do not hold, that the rule of a pair's other word is not applied and that four rows have a pair key and none of their takes was heard as the other word, 195 runs of 113 rows, that «guampa» is not among them, which of the twelve reports is of 13 December, «eight of unit 7's nine short lines that open with one of those letters»)? Run it yourself (it is light and runs no voice): from /home/user/epu-, «nice -n 19 python3 -I sound/trials/onset/order-sim.py tools/make-tts.py» followed by six arguments «group=report before=report now»; with I=${S}/improve-V the pairs are: group «tuned (41 rows x 3 seeds)» three times, for I/ref/before-t3 and I/repair/meas3/broad-t3, for I/test/out/seed1/before and I/repair/meas3/seed1, for I/test/out/seed2/before and I/repair/meas3/seed2; group «held-out (58 rows)» for I/test/out/held/before and I/repair/meas3/held; group «unit 7 + no clip (14 rows)» twice, for I/test/out/u7/before and I/repair/meas3/u7, and for I/test/out/noclip/before and I/repair/meas3/noclip; each report is the file tts-report.json in the folder. Compare its output with the README's block character for character, run it with repair/meas2 in place of meas3 too, and then check the block's figures independently for at least two letters of two groups with a script of your own that reads the reports' «tried» takes directly. (d) notes/PLAN-a1-u06-u08.md: the two passages changed (what the texts have, by lookup.py; what the unit writes, in content/a1/parts/u07-*.json). (e) The reasons reworded in sound/silent.json and sound/respell.json: is every sentence true of the tools' code and of the data (which commands keep a recorded onset cut and which do not; which clips say «Tania», in which the name stands at the head of a line, and what each recogniser writes of it in mp3-heard.json)? (f) brief/BOARDS.md and the comment in check/flows-test.js. (g) tools/smoke-boards.mjs: read the whole tool and the change. The check of an unwritten day used to flag any text hole of a board whose value held a Guarani word of that day's title; it now flags only holes that stand somewhere outside an element marked lang="gn". Is the new rule right and is its regular expression sound on the boards as they are (project/*.dc.html): can a hole that IS printed outside every lang="gn" element escape it (nested elements of the same tag name, lang on an ancestor further up, a hole in an attribute, sc-for and sc-if blocks), and does it flag anything it should not? You may run «nice -n 19 node tools/smoke-boards.mjs» (about a minute, light) and write probe boards in a COPY of tools/ and project/ in your scratch folder, never in the repository. Report what you find as facts with a way to repeat them. SCRATCH = ${S}/unit-07/readers2/rest`,
  },
  {
    key: 'closure',
    prompt: `YOUR PART: the sweep for what the corrections left behind. The first round's three reports are in ${S}/unit-07/readers/reports.json (a JSON object with keys '0', '1', '2'; each report has «wrong»: a list of findings with file, line [the line at 51a9cca], statement, found, how, sure). There are 39 findings. For each one: (1) read the place at HEAD: does it now say what the data says? Repeat the count where the correction gives a new figure. (2) Search the whole repository's prose for the same wrong fact in another place or another wording, which the correction may have missed: README.md, sound/VOICE.md (all of it, 2,900 lines: the same figure often stands in the head, in «In one screen», in a day's part and in the listener's items), sound/A1/voz/README.md, sound/trials/onset/README.md, notes/PLAN-a1-u06-u08.md, notes/REVIEW-NEEDED.md, brief/*.md, the reasons in sound/silent.json and sound/respell.json, and the comments of tools/, check/ and project/gn-course.js. (3) Did the correction make two places disagree that agreed before? Report every place that is still wrong or now contradicts another, every finding that was not acted on (with whether the data bears the finding out: do not trust the first readers either, and say so in «notes» where a finding itself was wrong), and anything new you come across on the way. The lead left the files under project/ untouched on purpose (a change there changes a build that had been tested): report leftovers there too, and say in «found» that they are in project/. SCRATCH = ${S}/unit-07/readers2/closure`,
  },
]

phase('Read')
const out = await parallel(PARTS.map(p => () =>
  agent(COMMON + '\n' + p.prompt, { label: 'reader:' + p.key, phase: 'Read', schema: SCHEMA })
    .then(r => ({ key: p.key, report: r }), e => ({ key: p.key, error: String(e && e.message || e) }))))
const res = {}
for (const o of out.filter(Boolean)) res[o.key] = o.report || { error: o.error }
log(PARTS.map(p => p.key + ': ' + (res[p.key] && res[p.key].wrong ? res[p.key].wrong.length + ' wrong of ' + res[p.key].checked : 'no report')).join('; '))
return res
