export const meta = {
  name: 'check-second-corrections',
  description: 'Two independent checkers on commit 18ba6cd: one tries to break the board tool\'s new walk of the tags against a real browser, one recounts the thirty rewritten statements of the notes',
  phases: [{ title: 'Check', detail: 'a tool breaker and a reader of the rewritten statements, in parallel' }],
}
const A = args
const COMMON = `
You are working in a repository at ${A.repo} (branch epua-design, commit ${A.commit}): a web app that teaches Guarani to Spanish speakers, with its tools, checks and notes.
RULES
- Change NOTHING in ${A.repo}, and do not read or touch /home/user/epu-u6 and /home/user/epu-iP (other jobs work there). No commit, no push, no branch.
- Your own files (scripts, outputs) go into ${A.scratch}/unit-07/readers3/<your folder>; create it. Give complete absolute paths when you name a file.
- Other jobs run browser test suites on this machine. Run anything heavier than a small script under \`nice -n 19\`, one at a time, and keep every command's output short (pipe through head / cut -c1-300).
- Do not run the synthetic voice or the speech recognisers (no model is to be loaded; do not run tools/make-tts.py or tools/hear-sound.py except with --help), and none of the long suites under check/ (flows-test, platform-test, app-check, sound-test).
- A person of the course's lessons is never quoted by name in a test you write; read names from the data.
- Report only what you checked yourself, with the command or script that showed it. If you could not check something, say so in could_not_check instead of guessing.`

const TOOL = `${COMMON}

YOUR JOB: try to break one function of one tool.
tools/smoke-boards.mjs runs the logic of every board (project/*.dc.html: a markup block <x-dc>…</x-dc> with holes {{ name }} or {{ a.b }}, loops <sc-for … as="x">, <sc-if>, <dc-import>, inline SVG; and a logic block whose renderVals() returns the holes' values). One of its runs stands each board on a day of the syllabus that is not written yet, whose Spanish title quotes Guarani. The rule it guards: Guarani must be printed inside an element marked lang="gn" (the nearest lang attribute above the text decides, as in a browser), so a text hole whose value holds a Guarani word of that title must not be printed outside lang="gn". The tool fails with «Guarani printed as plain text, with no lang="gn"» when one is.
Until commit ${A.commit}^ the tool decided «outside» with a regular expression that removed every lang="gn" element up to the FIRST end tag of its name. Commit ${A.commit} replaced that by a walk of the tags with a stack (const VOID, const outsideGn, and their use: read the diff with \`git -C ${A.repo} show ${A.commit} -- tools/smoke-boards.mjs\`). What the commit claims:
 1. the nearest lang decides (Spanish marked inside a Guarani element is outside again; a lang that is itself a hole, lang="{{ x }}", is not "gn");
 2. an element inside an element of its own name does not end the outer one;
 3. a void element (input, br, img …) and a tag closed in itself (<path … />) hold nothing;
 4. a comment is no markup;
 5. a board whose tags do not pair up is reported («the markup's tags do not pair up») and fails;
 6. on the 43 boards of project/: 504 text holes, 435 of them stand somewhere outside Guarani (439 by the old rule); the four that changed are Exam.dc.html q.before and q.after and Review.dc.html it.before and it.after; no board is reported as not pairing up; the tool exits 0 with 188 lines «ok».
WHAT TO DO
 a. Get the truth from a real browser for ALL 43 boards. Chromium and Playwright are preinstalled (require('playwright'); chromium.launch({ args: ['--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run','--disable-default-apps'] })). For each board take the markup between <x-dc> and </x-dc>, put it in a page as the browser parses it (the app puts this markup into the document as HTML: use a <template> or innerHTML on a <div>, and say which you chose and whether the two differ for any board), find every TEXT node that holds a hole (the same holes the tool counts: see holesOf in the tool: dotted paths only, a loop's own variables and true/false/null/$index left out), and ask the browser for the nearest ancestor with a lang attribute (closest('[lang]')). A hole is «outside Guarani» when at least one of its text occurrences has no such ancestor or one whose lang is not exactly "gn". Compare, hole by hole, with the set the tool computes (call its own outsideGn: copy the function's source out of the file, as ${A.scratch}/unit-07/smoke3/sets.mjs does; you may read that script but write your own). Report every difference in both directions, and the three totals.
 b. Then attack the walk with markup the boards could plausibly come to hold, and with hostile markup: implied end tags (<p> inside <p>, <li> after <li>, <td>, <option>), end tags without a start tag, attributes whose quoted value holds ">" or "<" or the text lang="gn", upper-case tags and attributes, lang with other quoting or spacing, lang="GN", lang="gn-PY", lang="" (which in HTML means unknown language and stops inheritance), xml:lang, <svg> and <math> content with self-closed tags, a self-closed NON-void HTML tag such as <div lang="gn" /> (a browser ignores that slash: what follows is INSIDE the element), <template>, <script>/<style> text holding "<", CDATA, a comment that never ends, the custom tags <sc-for>, <sc-if>, <dc-import> closed in themselves or not, a hole split across tags. For each form say what a browser does (run it, do not reason from memory), what the walk does, and class the difference: MISS (the walk holds a hole to be inside Guarani that the browser prints outside: the dangerous direction, the check would stay silent), FALSE ALARM (the walk holds it outside, the browser inside), PAIRING (the walk reports valid markup as not pairing up, or follows markup it cannot follow without reporting it). Say for each whether any of the 43 boards has that form today (grep them) and how plausible it is that one comes to have it.
 c. Run the tool itself once on the real tree (\`cd ${A.repo} && nice -n 19 node tools/smoke-boards.mjs > <your folder>/real.log; echo $?\`) and check claim 6's last part. To run it on probe boards, copy tools/ and project/ side by side into your folder (the tool finds project/ beside its own folder) and pass the probe boards' file names as arguments; a probe board needs a logic block: see ${A.scratch}/unit-07/smoke3/tree/project/ZzNested.dc.html for the smallest one that works.
 d. Read the changed comments of the tool (its head comment and the comment above outsideGn) against what the code does.
Return your findings in the structure asked for. «problems» holds only what you reproduced; rank the dangerous ones first.`

const NOTES = `${COMMON}

YOUR JOB: recount the statements that one commit rewrote in the project's notes.
Commit ${A.commit} («Unit 7's notes read a second time») rewrote thirty passages in seven files after three readers had found statements that the data did not bear out. Read exactly what it changed:
  git -C ${A.repo} diff ${A.commit}^ ${A.commit} -- . ':!tools/smoke-boards.mjs'
For every statement that a new (+) line makes and the old (−) line did not make, find out from the data whether it is true as written: figures, dates, line numbers, what a recogniser wrote, which rows share a recording, what a tool's rule is. Do NOT recount sentences the commit did not touch, however tempting; they were read twice already.
WHERE THE DATA IS
- sound/A1/manifest.json (the list of every clip row: key, voice, text, same = shares another row's recording, parts = put together, unused, order = its place in the recording order; a voice's «line N» in the notes is the N-th of that voice's rows that have an order, by order).
- sound/A1/voz/: manifest.json (its «silent» map: every row without a clip and why), tts-report.json (every take of every recording: seed, cut, what the two recognisers wrote: heard_ivan = «the independent recogniser», heard_mms = «the large recogniser»; left_out), mp3-heard.json (three hearings of every line as the app plays it from its MP3; «heard_wrong» true = the line counts as heard wrong), takes.json, the .flac files, and left-out/.
- sound/silent.json, sound/respell.json (the rules, with their reasons), tools/make-tts.py (normal(), letters(), right_letters(), MARKS, the onset cut), tools/sound-list.mjs («unused»), tools/hear-sound.py (\`--list\` only prints: \`python3 tools/hear-sound.py sound/A1/voz --list\` is allowed, it loads no model; check with --help first that this is so).
- The onset trial's reports: ${A.scratch}/improve-V (ref/before-t3, test/out/{held,seed1,seed2,u7,noclip}/before, repair/meas3/*, port/v4-onset, port/v4-default, the scripts under test/scripts and repair/scripts), and sound/trials/onset/ in the repository (README.md, order-sim.py: you may run order-sim.py, it runs no voice).
- The eight-seed trial of 27 December: ${A.scratch}/unit-07/retake/k0 … k7 (each with its own mp3-heard.json).
- The run «with nothing changed» of 29 December: ${A.scratch}/unit-07/lead/same-result.txt and ${A.scratch}/unit-07/same-run.log; the run of 27 December is recorded only in the notes (998 files).
- The texts of the corpus: \`python3 -I ${A.scratch}/corpus/tools/lookup.py -n 5 "<words>"\`.
- git history: d4e393c and 964c4a8 (17 and 22 November), 51a9cca and c87e27d (27 December). Sizes «as gzip sends them» can be recounted from \`git show <commit>:project/<file>\`; the size the public site sends today can be measured with \`curl -s -H 'Accept-Encoding: gzip' https://jorycook.github.io/Epu-/assets/<file> | wc -c\` for gn-sound-a1-u01.js, gn-sound-a1-u02.js and gn-sound-sp.js (a plain GET of public files: send nothing else).
- The course's content: content/a1/parts/*.json; the boards: project/*.dc.html.
HOW TO REPORT
- «checked»: how many separate statements you recounted.
- «wrong»: one entry per statement that the data does not bear out as written: file, the line number at ${A.commit}, the statement in the file's words, what you found instead (with the figures), how you found it (script or command, with its absolute path), and how sure you are (certain / likely / doubt: use doubt for wording that is loose but not false).
- «could_not_check»: statements whose data you could not reach, and why.
- «notes»: anything else worth knowing in a few lines (for instance a new statement that is true but only under one reading).
Be exact and sober: a statement that is true is not a finding.`

const WRONG = { type: 'object', properties: { file: { type: 'string' }, line: { type: 'number' }, statement: { type: 'string' }, found: { type: 'string' }, how: { type: 'string' }, sure: { type: 'string', enum: ['certain', 'likely', 'doubt'] } }, required: ['file', 'statement', 'found', 'how', 'sure'] }
const NOTES_SCHEMA = { type: 'object', properties: { checked: { type: 'number' }, wrong: { type: 'array', items: WRONG }, could_not_check: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, line: { type: 'number' }, statement: { type: 'string' }, why: { type: 'string' } }, required: ['statement', 'why'] } }, notes: { type: 'string' } }, required: ['checked', 'wrong', 'could_not_check', 'notes'] }
const TOOL_SCHEMA = { type: 'object', properties: {
  verdict: { type: 'string' },
  counts: { type: 'object', properties: { boards: { type: 'number' }, text_holes: { type: 'number' }, outside_by_tool: { type: 'number' }, outside_by_browser: { type: 'number' }, differing: { type: 'array', items: { type: 'string' } } }, required: ['boards', 'text_holes', 'outside_by_tool', 'outside_by_browser', 'differing'] },
  problems: { type: 'array', items: { type: 'object', properties: { kind: { type: 'string', enum: ['miss', 'false_alarm', 'pairing', 'comment', 'other'] }, markup: { type: 'string' }, browser: { type: 'string' }, walk: { type: 'string' }, in_boards_today: { type: 'string' }, plausible: { type: 'string' }, how: { type: 'string' } }, required: ['kind', 'markup', 'browser', 'walk', 'in_boards_today', 'how'] } },
  tool_run: { type: 'string' },
  could_not_check: { type: 'array', items: { type: 'string' } },
  notes: { type: 'string' } }, required: ['verdict', 'counts', 'problems', 'tool_run', 'could_not_check', 'notes'] }

phase('Check')
const [tool, notes] = await parallel([
  () => agent(TOOL, { label: 'break the tag walk', phase: 'Check', schema: TOOL_SCHEMA }),
  () => agent(NOTES, { label: 'recount the rewritten statements', phase: 'Check', schema: NOTES_SCHEMA }),
])
return { tool, notes }
