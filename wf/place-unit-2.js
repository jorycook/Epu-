export const meta = {
  name: 'place-unit-questions',
  description: 'Two independent readers place each question of a unit on the lesson page it drills; a judge settles the disputed ones',
  phases: [
    { title: 'Read', detail: 'two readers, each blind to the page the lesson names and to the other reader' },
    { title: 'Judge', detail: 'the questions on which the readers and the lesson do not all agree, sides unnamed' },
  ],
}

const DIR = args.dir
const KEY = args.key
const QUESTIONS = args.questions
const PAGES = args.pages

const PLACE_SCHEMA = {
  type: 'object',
  properties: {
    placements: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'the question id, exactly as in the file (for example a1u06d3.d4 in unit 6)' },
          page: { type: 'string', description: 'the id of the page it drills (for example a1u06d3.p2 in unit 6), or "other" if none of the pages of the unit teaches what it needs' },
          also: { type: 'string', description: 'a second page the question also draws on, or an empty string' },
          sure: { type: 'string', enum: ['yes', 'no'], description: 'yes if a second careful reader would certainly choose the same page; no if two pages fit about equally' },
          why: { type: 'string', description: 'one sentence: the feature of the question that decides the page' },
        },
        required: ['id', 'page', 'also', 'sure', 'why'],
      },
    },
    notes: { type: 'string', description: 'anything about the material that a person preparing this check should know (a question that cannot be read, a page missing): empty if nothing' },
  },
  required: ['placements', 'notes'],
}

const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    verdicts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          page: { type: 'string', description: 'the page the question drills: one of the candidates given, or another page id if neither is right' },
          fits: { type: 'string', enum: ['one', 'both'], description: 'one: this page clearly, the other candidates do not fit as well; both: two candidates fit about equally and a careful reader could file it under either' },
          against: { type: 'string', description: 'the strongest reason for the candidate you did not choose, in one sentence' },
          why: { type: 'string', description: 'why your page wins all the same, in one or two sentences that quote the question' },
        },
        required: ['id', 'page', 'fits', 'against', 'why'],
      },
    },
  },
  required: ['verdicts'],
}

const COMMON = `This is one step of a check on a Guarani course for Spanish speakers (the app Epu'ã). Unit ${args.unit} of level A1 has ${PAGES.length} lesson pages (each teaches one form) and ${QUESTIONS.length} questions. When a learner gets a question wrong, the app offers «Ver la regla» and opens ONE page: the page that question drills. The lesson's own data names that page for each question; nobody has yet checked those names by reading. You are not shown them.

THE DEFINITION. The page a question drills is the one whose rule a learner has to know to tell the right answer from the wrong ones: the page that should open under «Ver la regla» after a mistake at that question. Read what the question asks, what separates the right option from each wrong one, and what the lesson says when it corrects; then find the page that teaches exactly that. Do not try to guess what the lesson's author filed it under: your reading is compared with the author's to find questions filed under the wrong page, so only an independent reading is of any use.

- A question of days 1 to 5 usually drills one of its own day's two pages, but it need not. A question of the review day (day 6) or of the week test («prueba de la semana») can drill any of the ${PAGES.length} pages.
- If a question draws on two pages, the page is the one that decides between the right answer and its most tempting wrong option; name the other under "also".
- If none of the ${PAGES.length} pages teaches what the question needs, answer "other" and say in "why" what it needs.

THE MATERIAL (Spanish and Guarani; marks in the text: ^so^ and _so_ highlight, (   ) is the gap, {so} marks the part being talked about):
- ${DIR}/pages.md: the ${PAGES.length} pages, each with its id, the form it teaches, what the page says, its examples and its warning.
- QUESTIONS_FILE: the ${QUESTIONS.length} questions, each with its id, where it stands, the question, the options with the right one marked, and what the lesson says of each option. It is long (some twenty lines a question): read it in parts, to its last line.

Open NO other file. In particular do not open the course's repository or anything else in this scratch folder: the lesson's own answers are there, and one look would make your reading worthless for the comparison. You need no tool but the file reader.`

const readerPrompt = (file, how) => `${COMMON.replace('QUESTIONS_FILE', DIR + '/' + file)}

HOW TO WORK. ${how}

Return one placement for every one of the ${QUESTIONS.length} questions (ids from ${QUESTIONS[0]} to ${QUESTIONS[QUESTIONS.length - 1]}; the full list of ids is in ${DIR}/ids.json, which you may open to count). "sure" is "no" only when two pages really fit about equally: say so honestly, those are the questions a person will look at.`

phase('Read')
const readers = await parallel([
  () => agent(readerPrompt('questions.md', 'Read pages.md first, whole, and note for each page in a line what it teaches that no other page does (two pages of a day can stand close: find what tells them apart). Then take the questions in the order of the file. For each: say to yourself what a learner must know to choose the right option, then name the page.'), { label: 'reader A (in order)', phase: 'Read', schema: PLACE_SCHEMA }),
  () => agent(readerPrompt('questions-rev.md', 'This file holds the questions last first (the week test, then day 6, then days 5 to 1): take them in that order. Read pages.md first, whole. Then, for each question, start from its WRONG options: for each one, name the mistake it is, and the page whose rule or warning corrects that mistake; the page the question drills is the one that corrects the mistakes that matter most for telling the right answer apart. Only then check your choice against the right answer.'), { label: 'reader B (last first, from the wrong options)', phase: 'Read', schema: PLACE_SCHEMA }),
])
const [A, B] = readers
const byId = (r) => { const m = {}; ((r && r.placements) || []).forEach((p) => { m[String(p.id).trim()] = p }); return m }
const a = byId(A), b = byId(B)
const rows = QUESTIONS.map((id) => ({ id, lesson: KEY[id], A: a[id] ? a[id].page : null, B: b[id] ? b[id].page : null, alsoA: a[id] ? a[id].also : '', alsoB: b[id] ? b[id].also : '', sureA: a[id] ? a[id].sure : null, sureB: b[id] ? b[id].sure : null, whyA: a[id] ? a[id].why : '', whyB: b[id] ? b[id].why : '' }))
const missing = rows.filter((r) => !r.A || !r.B).map((r) => r.id + (r.A ? '' : ' (A)') + (r.B ? '' : ' (B)'))
if (missing.length) log(`not placed by a reader: ${missing.join(', ')}`)
const disputed = rows.filter((r) => !(r.A && r.B && r.A === r.B && r.A === r.lesson) || r.sureA === 'no' || r.sureB === 'no')
log(`${rows.length} questions; all three agree and both readers are sure: ${rows.length - disputed.length}; to the judge: ${disputed.length}`)

let verdicts = []
if (disputed.length) {
  phase('Judge')
  const list = disputed.map((r) => {
    const c = [...new Set([r.lesson, r.A, r.B].filter(Boolean))].sort()
    return `- ${r.id}: candidates ${c.join(' | ')}`
  }).join('\n')
  const J = await agent(`${COMMON.replace('QUESTIONS_FILE', DIR + '/questions.md')}

YOUR PART. Three readings exist of each question (the lesson's own and two independent readers'). For the ${disputed.length} questions below they did not all agree, or a reader was unsure. For each you are given the candidate pages, in alphabetical order and without saying who chose which: do not try to work that out, and do not lean towards the page of the question's own day because it is its day. Read pages.md whole, then each of these questions in full. For each: first make the best case for every candidate from the words of the question and of the pages; then decide. If one page clearly wins, say "one". If two candidates fit about equally (a learner sent to either would find the rule they missed), say "both" and still name the better of the two. If no candidate is right, name the right page.

${list}

Return a verdict for each of these ${disputed.length} questions.`, { label: `judge (${disputed.length} questions)`, phase: 'Judge', schema: VERDICT_SCHEMA })
  verdicts = (J && J.verdicts) || []
  if (!J) log('the judge returned nothing: the disputed questions stay unjudged')
}
const v = {}
verdicts.forEach((x) => { v[String(x.id).trim()] = x })
const table = rows.map((r) => ({ ...r, judge: v[r.id] ? v[r.id].page : null, fits: v[r.id] ? v[r.id].fits : null, against: v[r.id] ? v[r.id].against : '', whyJudge: v[r.id] ? v[r.id].why : '' }))
return {
  table,
  agreed: table.filter((r) => r.A === r.B && r.A === r.lesson && r.sureA === 'yes' && r.sureB === 'yes').map((r) => r.id),
  judged: table.filter((r) => r.judge).map((r) => ({ id: r.id, lesson: r.lesson, A: r.A, B: r.B, judge: r.judge, fits: r.fits })),
  unjudged: disputed.filter((r) => !v[r.id]).map((r) => r.id),
  notes: { A: A ? A.notes : 'reader A returned nothing', B: B ? B.notes : 'reader B returned nothing' },
}
