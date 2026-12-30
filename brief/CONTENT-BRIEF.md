# Content brief: writing the Guarani lessons (A1, any unit, and the prototype's other content)

You write lessons for a phone app that teaches Paraguayan Guarani (avañe'ẽ) to Spanish speakers. It is modeled on the
Yaoki suite (a JLPT app): a unit is a week of 5 study days, a review day (día 6, "Repaso de la semana") and a week test
(día 7). Each study day has three lessons: grammar (teach → compare → drill → exam-style), words (a scene of words,
then spelling them with the Guarani keyboard, then one exam-format question) and a skill item (reading or listening).
At A1–A2 the words lesson starts with a short "Sonido y letra" step (one sound or spelling feature, with minimal pairs).
The course covers the six CEFR levels A1–C2 in one app; you are writing level A1, one unit at a time.

The unit is your parameter: the task that sends you here names it (1 to 8) and says what you write of it. Below, `<n>` is
the unit's number, `<NN>` the same number in two digits (`03` for unit 3) and `<N>` a day (1 to 6). Every rule holds for
every unit; a line that names unit 1 gives an example.

## Files and the build

- Folder: `/home/user/epu-` (`$B`).
- Syllabus (titles you must use exactly): `$B/content/levels.json` → `A1.units[<n> - 1]`, the unit whose `n` is `<n>`
  (unit 1 is `A1.units[0]`, "Mba'éichapa · Saludos y sonidos"): days 1–5 `days[]` and their sound focus `sound[]`;
  day 6 title "Repaso de la semana". Where a unit has no `sound[]` yet, its five foci come with the task, or are set
  before any day is written and added to the syllabus; a focus never repeats one an earlier unit has taken (their
  `sound[]` lists them).
- The units before yours: `$B/content/a1/u01.json` and on, up to the unit before `<n>`. Read them before you write: your
  unit leans on what they taught (rule 4 below).
- Your output: the unit file `$B/content/a1/u<NN>.json` is assembled from per-day files you write as
  `$B/content/a1/parts/u<NN>-d<N>.json` (one JSON object: the day), and `u<NN>-test.json` (the week test array).
  The assembler (`node $B/tools/assemble-unit.mjs a1 <n>`) merges them into `u<NN>.json`; then `node $B/tools/build-course.mjs --check`
  validates everything. Run both and fix every error before you finish. Warnings deserve a look.
- The JSON shape is below and in `$B/brief/BRIEF-core.md` §7. Yaoki's real examples: `$B/notes/Y2-lesson-loop.md` §6.2–6.4.

## The Guarani: accuracy first

- Read before writing: `$B/notes/G1-sounds-writing.md` (alphabet, nasal harmony, stress and accent rules, puso, minimal pairs),
  `$B/notes/G2-grammar-reference.md` (verified forms, examples, the SPELLING OF SUFFIXED FORMS section),
  `$B/notes/G5-culture-naming-microcopy.md` (greetings and formulas, verified with confidence marks), `$B/notes/G7-six-level-syllabus.md` (A1 plan).
  If a notes file does not exist yet, rely on the others and on what you can confirm with WebSearch (load it with ToolSearch "select:WebSearch").
- Standard Paraguayan Guarani in the Academia de la Lengua Guaraní's spelling (alphabet 2015): a e i o u y; ã ẽ ĩ õ ũ ỹ; á é í ó ú ý
  only where the rules put a written accent; ñ; g̃ (g + U+0303); the puso as the apostrophe ' (U+0027) only; digraphs ch mb nd ng nt rr.
  Text in Unicode NFC (precomposed ã ẽ ĩ õ ũ ỹ). Never ’ or ´ for the puso.
- Use only forms you can stand behind: well-attested greetings, pronouns, common verbs and nouns. Prefer short, common, natural
  sentences a Paraguayan teacher would write on the board. If you are not sure a form exists or is spelled so, do not use it:
  pick a form you are sure of. Mark nothing as fact that you have not checked.
- Jopara (mixing with Spanish) is how many people speak; at A1 teach standard forms, and where everyday speech differs, say so
  in a Spanish note (e.g. people say "Mba'éichapa" and also "¿Qué tal?"). Spanish loanwords that are established Guarani
  (spelled the Guarani way) are fine.
- Respect: Paraguayan Guarani is a national language spoken by most Paraguayans; never exoticise it, never mock Jopara.

## The Spanish

- The learner reads Spanish. Write it plain, warm and short, the way Yaoki writes English: short sentences, no jargon
  beyond what a learner needs (prefijo, sufijo, nasal, acento, puso are fine), no em dashes, no exclamation marks except
  in praise (the Spanish of a line that someone says in a scene is that line, and keeps its marks: «¡Siéntense!»). Use
  the voseo of Paraguay and the River Plate (vos sabés, elegí, escuchá, tocá) for instructions to the learner.
- Explanations work with the sentence in front of the learner ("Acá habla de dos personas y el que escucha está incluido: ñande").
- A name the grammar gives a point (areal, chendal, aireal, demostrativo, oración nominal) or a term of phonetics (par
  mínimo, tónica, diptongo) goes in a lesson only where that lesson, or an earlier one, explains it; a day's title never
  carries one (it says what the day lets you do or say). Otherwise say the thing itself, as the lessons do: «los prefijos
  de la unidad 2», «acción · yo hago», «la vocal del acento», «dos vocales juntas», «ko, pe y amo», «Los pares de hoy son
  palabras para contrastar».
- Translations: natural Spanish, faithful to the Guarani (not word for word, but never adding meaning).
- No arrows in Spanish text. The arrow → belongs to the rules of «Cómo se forma» alone (`connect[].rule`), which the
  screens set in the Guarani typeface; titles, labels, notes and reasons are set in the interface typeface, which has
  none. Say it in words: «koty pasa a kotýpe», «para el cambio de nde a ne». The build stops on an arrow anywhere else.

## The rules of a good item (from Yaoki, keep them all)

1. Exactly one right answer; every wrong option clearly wrong to a native speaker; every build item fits only one order.
2. No false rules: a reason never teaches something that is not true in general.
3. Original sentences (no copies from textbooks or past exams).
4. Level: only A1 grammar and words, leaning on the day's points and the days before (from unit 2 on, the earlier units
   are days before too); most sentences short.
5. Support (glosses `[base|gloss]`, highlights `{…}`) in teach, compare and drill text; none in exam-style items, the words
   check, reading passages and questions.
6. Drill choice items have `why` (one line per option, the right one included); exam-style items one `explain`.
7. Drill: 6 items = 4 choice (4 options) + 2 build, at least two on each point; `^…^` marks the clue in every choice sentence;
   build items need `hint`, `full`, `es`, `explain`, and `bank` not in the right order.
8. Compare: one-sentence `intro`; three forms (the day's two points and one earlier point or a common confusion; for
   unit 1's day 2, ñande / ore and the Spanish "nosotros"); `mark` dot (neutral) / down (negative) / up (more); `tag` = a short Spanish label;
   a 3-option `check`.
9. Before finishing: re-read as a strict examiner; try every wrong option and every other tile order; list your doubts.

## Items for Guarani (what changes from Yaoki)

- The blank is written `(   )` (parenthesis, three spaces, parenthesis) in Guarani sentences; `_x_` underlines a word asked about.
- `build` replaces Yaoki's ★ star item:
  - `join: "word"`: tiles are the morphemes of ONE word in order, glued without spaces; `full` is the correctly spelled word
    (accents move when suffixes join, so `full` is the spelling to show), e.g. tiles `["nd", "a", "guata", "i"]`, full `"{nd}aguatá{i}"`
    — only if you have verified that spelling. This is the Guarani-specific skill: agglutination and nasal harmony.
  - `join: "sentence"`: word tiles in order with spaces; `before` and `after` around them.
  - The build check compares `full` with before + tiles + after ignoring accents, spaces and punctuation, so `full` must
    contain exactly those letters.
- `area` on every item: `vocab`, `grammar`, `reading`, `listening`, `mediation` or `sound`.
- `label` on every item: a short Spanish label of the item type, e.g. "Elegí la forma", "Armá la palabra", "Armá la oración",
  "Qué significa", "Cómo se escribe", "Qué escuchaste", "Respuesta rápida", "Buscar el dato".
- `point` on every grammar question (a day's compare check, its drill and exam-style items, the grammar items of a
  week test): the teach page the question drills, so that «Ver la regla», under a mistake in the notebook and in its
  review, opens that page and no other. On a study day it is `"p1"` or `"p2"`, the day's own point: the form the
  right answer shows, or, where a question needs both, the one its explanation spends most words on. On the review
  day and in a week test, which have no points of their own, it is the whole id of a point of the unit's study days
  (`"a1u02d4.p1"`); a question of a study day may also name, by its whole id, a point of an earlier day or unit when
  that page is the one that answers it (a build item that only joins a place and -pe names the page on -pe and the
  accent; one that only joins a-, a root and -ta, on a day about «ko'ẽrõ», names the page that says how a verb with
  -ta is put together). `"none"` says that no single page answers the question. Read the two pages before you
  choose, question by question, and never by a question's place in the drill: the form is not always in the words
  of the question (a question answered «Mbo'ehaópe» drills the page on Moõpa, not the one on -pa), and where the
  options differ in one thing only, the page is the one that teaches that thing (four forms with -ta that differ in
  the person drill the page on the persons, whatever form the right answer shows). Before a unit is published two
  readers place every one of its questions without seeing the `point` written here, and what they agree on goes
  into the list of check/flows-test.js (part W4), which fails for a written unit that has no question in it: in
  unit 6 they moved three of 68, in unit 7 one (their folder held the unit's own ten pages, so a question that
  names a page of an earlier unit comes back to the lead, who reads both pages). The build checks that
  the point exists and warns, unit by unit, of grammar questions that name none: for those the screens open the
  day's pages without claiming a form, or, on a review day and in a week test, offer nothing. Words questions,
  readings and listenings take no `point`.
- Listening: `audio` is a list of lines `[speaker, text, the text in Spanish]` with speaker `N` (narrador, in Spanish at A1), `F` (mujer) or `M` (hombre);
  the item's `script` repeats the lines as `["Narrador: …", "Mujer: …"]`. You write no clip: the lead's voice run makes
  the clips from the list that `tools/sound-list.mjs` writes (`sound/`). Until a line has its clip, the screen says
  that the audio is not recorded yet and gives the line to read. Keep each line short.
- Mediation at A1: relay one concrete fact in Spanish from a Guarani sign or message (G6 notes), as a choice item, `area: "mediation"`.

## Day shape (one file per day: `$B/content/a1/parts/u<NN>-d<N>.json`)

```json
{
  "title": "<exactly the syllabus title>",
  "grammar": {
    "points": [
      { "id": "a1u<NN>d<N>.p1", "form": "<the Guarani form, short>", "gloss": "<Spanish, short>",
        "connect": [ { "pos": "<Spanish: what it attaches to / when>", "rule": "<Guarani pattern with {highlight}>" } ],
        "examples": [ { "gn": "<Guarani sentence with {highlight}>", "es": "<Spanish>", "parts": [["<morpheme>", "<Spanish gloss>"]] } ],
        "watch": { "note": "<Spanish: the mistake a Spanish speaker makes>", "bad": "<wrong Guarani>", "good": "<right Guarani>" } },
      { "id": "a1u<NN>d<N>.p2", … }
    ],
    "compare": { "intro": "…", "forms": [ { "form": "…", "tag": "…", "mark": "dot", "gn": "…", "es": "…" } ×3 ],
                 "check": { "id": "a1u<NN>d<N>.c1", "kind": "choice", "area": "grammar", "label": "…", "point": "p1", "q": "…", "options": [3], "answer": 1, "why": [3] } },
    "drill": [ 4 choice + 2 build, ids a1u<NN>d<N>.d1 … d6, each with its "point" ],
    "exam": [ 2 choice with explain + 1 build without hint, ids a1u<NN>d<N>.e1 … e3, each with its "point" ]
  },
  "words": {
    "gn": "<optional Guarani scene title>", "es": "<Spanish scene title>", "intro": "<one line: where we are, then what the screen is: «Tocá cada palabra»>",
    "sound": { "focus": "<the day's sound focus from the syllabus>", "letters": ["ẽ", "…"], "note": "<Spanish, 2-3 short sentences>",
               "pairs": [ ["<gn A>", "<es A>", "<gn B>", "<es B>"] ] },
    "words": [ { "id": "<ascii id>", "gn": "<word or short phrase>", "es": "<Spanish>", "parts": [["<piece>", "<meaning>"]], "note": "<optional>" } ×6-8 ],
    "spell": ["<ids of 3-4 words to type in the spelling step: those with the day's hard letters>"],
    "check": { "id": "a1u<NN>d<N>.k1", "kind": "choice", "area": "vocab", "label": "Cómo se escribe", "q": "…_x_…", "options": [4], "answer": 1, "explain": "…" }
  },
  "skill": { "kind": "listening", "es": "<title>", "situation": "<Spanish>", "ask": "<Spanish question>",
             "item": { "id": "a1u<NN>d<N>.r1", "kind": "choice", "area": "listening", "label": "…", "q": "…", "options": [3], "answer": 1, "why": [3], "script": ["…"] },
             "audio": [ ["F", "…"], ["M", "…"] ] }
}
```
(a reading skill instead: `{ "kind": "reading", "es", "ask", "seconds": 60-90, "passage": "<Guarani, short, with ^clue^>", "strategy": "<Spanish tip>", "item": {…} }`)

The day's mission (optional: `"mission": "a1u<NN>d<N>.p<P>.x<X>"`, on a line of its own after `"title"`). A sealed
day gives the learner one phrase to use with someone that day («Mandá algo en guaraní por WhatsApp. Por ejemplo: …»).
The app picks it by rule from the day's teach examples (the first that is one sentence and names nobody), and the
rule is blind to sense: «Esta vaca tiene hambre» is nothing to send a friend. Where the day has an example a learner
could really say to someone as it stands (a greeting, a question, a plan: «¿Venís esta noche?», «¿Qué hacemos esta
tarde?») and the rule would not pick it, name it: the key is the point's id, `.x`, and the example's place in the
point, counted from 0. The field writes no Guarani: it points at an example the unit already holds. A study day
names one of its own examples; the review day (day 6), which has none, one of its unit's. The example must be one
speaker's single line: no dialogue, no name in front, no answer after a question (the round «Decir» takes only such
examples too). `build-course.mjs` checks all of it. When no example of the day fits better than the rule's, leave
the field out.

The phrases to say. A day's drill ends with the round «Decir»: three of the day's teach examples, taken in turn from
its two points, said aloud by the learner. Only an example that is one speaker's single line is said (the same rule
as the mission's). So a study day needs three such examples, and at least one under each point: a day that teaches a
question must hold that question alone in some example, not only beside its answer («Araka'épa reho mbo'ehaópe?»
on one line, the exchange in the day's dialogue or its listening). `build-course.mjs` stops on a study day whose
round has fewer than three phrases, and lists as a warning each point that has none.

Sound pairs: only REAL minimal pairs you have verified (G1 lists them with sources). If a focus has no safe pair, give contrasting
words instead and say so in the note, in plain words («Los pares de hoy son palabras para contrastar», not «pares
mínimos»); never invent a word to make a pair. Where a day's focus is typing (unit 1, day 5), its
`letters` are the keys ã ẽ ĩ õ ũ ỹ g̃ and ', and its words are chosen to need them.

## The review day and the week test (`u<NN>-d6.json`, `u<NN>-test.json`)

- Day 6 "Repaso de la semana": `points: []`; `compare.forms` holds the week's look-alikes (3-4 forms); drill 6 items mixing the
  week; exam 3 (each of these ten with a `point` that is a whole id: `"a1u<NN>d3.p2"`); words and skill as on any day (a reading: a short chat or sign using the week's forms; in unit 1, its
  greetings). The syllabus gives day 6 no sound focus: its sound step looks back, with a `focus` that begins "Repaso:"
  and names the week's foci. Its `spell` names the week's hard words again (up to 4): the writing step asks for them
  once more, though they were typed on their own days, because writing them again is the review. On days 1 to 5 the
  screen leaves out a word typed on an earlier day, so list there words that are new to the learner's keyboard.
- Week test: 20 items, ids `a1u<NN>t.1` … `a1u<NN>t.20`, each with `explain` (no `why`): 6 vocab, 8 grammar (each with a `point`, a whole id), 3 reading (with `passage`
  repeated on each item that reads it, and `short` labels), 3 listening (a "respuesta rápida": one line is heard, and the
  learner chooses the reply that fits), build items allowed. Answers spread over positions 1-4.
- A listening item of the week test is a choice whose line is heard, never printed: `q` holds the scene in brackets,
  where there is one, and the Spanish question (`"(En el mercado.)\n¿Qué le responde el vendedor?"`); the line is in
  `audio`, one line `[speaker, text, the text in Spanish]` with speaker `F` or `M`, and in `script` as
  `["<who speaks>: <text>"]`, with the name or the role the learner reads beside the line when it is shown (`"Mujer: Oĩpa mandi'o?"`).
  The replies stay printed. The build refuses a listening item of a week test without `audio` lines, with a `script`
  of another length, or with a line of its `audio` in `q`.

## Report

When you finish, return: the files written, the build result (paste the last lines), and DOUBTS: every Guarani form you are less
than sure of, with why (under 150 words). Reviewers will check those first.

## Extras (one author): `$B/content/extra/*.json` → `gn-extra.js` (`window.__gnExtra.<file name>`)

These five files are not part of a unit. They are written, with unit 1's words; this section is for whoever is asked to
revise them.

Every item inside is checked like a lesson item (ids must start with the prefix given). Keep it small: these files feed
designed moments on the canvas, not a full course. Same accuracy rules.

- `placement.json` (prefix `pl.`): `{ "self": [8 × { "id": "pl.s1", "level": "A1"|"A2"|"B1"|"B2", "skill": "comp"|"prod", "es": "<can-do in voseo: Entiendo saludos y preguntas simples si me hablan despacio.>" }],
  "items": [6 × choice items with an extra "level" field, ids pl.1 … pl.6: two A1, two A2, two B1; at least two are listening
  items with "audio": [["F", "<Guarani>"]] and "script"; options 3 at A1-A2, 4 at B1] , "production": { "es": "<prompt: Presentate en 30 segundos: tu nombre, de dónde sos y qué hacés.>", "seconds": 45 } }`
- `exam-a1.json` (prefix `a1x.`): the A1 level exam, reduced for the prototype:
  `{ "level": "A1", "minutes": 81, "parts": {
     "P1": { "minutes": 25, "tasks": [ { "es": "<instructions>", "passage": "<a short Guarani sign or message>", "items": [3 choice items] } ] },
     "P2": { "minutes": 20, "tasks": [ { "es": "<instructions>", "items": [2 listening choice items with audio + script] } ] },
     "P3": { "minutes": 10, "tasks": [ { "es": "Tu vecina no habla guaraní. ¿Qué 3 datos le pasarías?", "passage": "<a Guarani notice>", "points": [ { "es": "<a fact in Spanish>", "key": true|false } ×6 ] } ] },
     "P4": { "minutes": 15, "tasks": [ { "es": "<prompt: Escribí un mensaje de 20 a 30 palabras…>", "samples": [ { "level": "below"|"at"|"above", "gn": "<sample answer>", "es": "<what it shows>" } ×3 ] } ] },
     "P5": { "minutes": 11, "tasks": [ { "es": "<prompt: Presentate…>", "seconds": 60, "samples": [3 as P4] } ] } },
   "rubric": [ { "key": "cumplimiento", "es": "Cumplimiento de la tarea" }, { "key": "coherencia", "es": "Coherencia" }, { "key": "alcance", "es": "Alcance" }, { "key": "correccion", "es": "Corrección" }, { "key": "fluidez", "es": "Fluidez (oral)" }, { "key": "inteligibilidad", "es": "Se entiende (oral)" } ] }`
- `reader.json` (prefix `rd.`): one original short text for the reader's designed moment, A1-A2 level, 4-6 sentences, built from
  unit 1's greetings and words: `{ "works": [ { "id": "rd.ana", "title": "<Guarani title>", "es": "<Spanish title>", "level": "A1",
  "about": "<one Spanish sentence>", "phrases": [ { "t": "<the phrase as written, one word with its suffixes, or a short noun phrase>",
  "tail": "<punctuation or space after it>", "words": [ { "t": "<word>", "m": [["<morpheme>", "<Spanish gloss>", "p|r|s|c|x"]], "e": "<Spanish meaning of the word>" } ],
  "g": ["<pattern>", "<Spanish>"] | null, "n": "<optional Spanish note>" } ] } ] }` (kinds: p prefix, r root, s suffix, c postposition, x particle).
  A phrase's words joined with spaces must equal `t`. Only morpheme splits you are sure of; when unsure, give the whole word as one root.
- `speaking.json` (prefix `sp.`): `{ "pairs": [ [ "<gn A>", "<es A>", "<gn B>", "<es B>", "<contrast: nasal|puso|acento|y>" ] ], "phrases": [ { "gn": "…", "es": "…" } ] }`
  — pairs ONLY if verified as real minimal pairs (G1); 4-8 pairs; phrases 6 from unit 1.
- `typing.json` (prefix `ty.`): `{ "letters": ["ã","ẽ","ĩ","õ","ũ","ỹ","g̃","'"], "words": [ { "gn": "…", "es": "…" } ×12 from unit 1 ] }`.
