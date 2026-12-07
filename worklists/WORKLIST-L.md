# Group L: the week test's «Escucha» questions are heard

Decided by the lead from a survey of the app as it is (3 December 2026). The survey's full findings, with what was
seen on the screens word for word and the line numbers of the code, are in
`/tmp/claude-0/s/063964463969/scratchpad/improve-F/survey-F.json` (read the findings whose ids are named below:
`today` is the evidence, `change` the surveyor's proposal, `risk` and `test` what to watch). The surveyor's scripts
and outputs are in `/tmp/claude-0/s/063964463969/scratchpad/explore-F/` (run1.js to run5.js; `proto/` holds a copy
of the sound list tool with the fifteen lines added, which produced the counts below). Where this worklist and the
survey differ, this worklist is the decision. Line numbers in the survey are those of 3 December: two groups have
been merged since (the plan's numbers; exams and the clock), so find the code by its words.

## What the two groups before this one built, which you stand on (as landed on 7 December)

Read their own words first: README.md (the paragraphs on tests left under way, on the clock that waits, and on the
level exam), brief/BOARDS.md (Exam, WeekTest, ExamTab) and the header of check/flows-test.js (parts K and N).

- The runner's clock (`project/Exam.dc.html`): `hold(why)` and `release(why)`; the clock stands while any reason
  holds it (`held()`), and the one reason today is `'aside'` (the page hidden, or a tick that came late). Your
  reason for «the clip is on its way» is a second one of the same kind, with its own words on the band. Part K's
  checks of the clock now also let the page's timers run while it is hidden (K1, K3): yours must hold there too.
- A test left under way (`runs`, by the test's id; the runner's `runId`, `begun`, `keep`, `drop`). The engine reads
  every run back through `gnCourse.runOk(run, id, tests)`, whose table `RUN` in `project/gn-course.js` has one
  check for each key of a run (`ids`, `a`, `i`, `left`, `at`): A KEY THE TABLE DOES NOT KNOW IS NOT KEPT. Your
  plays and read marks are new keys there, each with its check and with what the check gives for a run that has
  none (a run kept by the build before yours). `gnCourse.asked(id)` gives what the runner asks under an id
  (`{ test, ids, items, seconds }`), `gnCourse.askable(it)` says whether a question can be asked.
- Two tabs (`epua-app/src/gn-app.js`, replay()): a run this tab changed replaces that run only, and `runAhead`
  keeps the other tab's run of the same questions when it has reached a later question. Say in your report what
  becomes of plays and read marks when two tabs hold the same test (do not redesign replay(): a later repair of
  the two-tab rules is already decided and will read your report).
- The save's form number stays 1 in this group. The builds published before are read from the repository's
  history into check/out/published/<commit>/docs (part K's helper `published(commit)` in check/flows-test.js):
  use it for «an older build that reads a newer save drops it, which is harmless: prove both» (item 4), with
  the builds of f9d98cc and of bd85b6d (the build published today, which your worktree starts with in docs/; it
  is the first build that keeps `runs`: say what it makes of a run that carries your new keys, and what your
  build makes of the run it writes back).
- The rule's page and the day's minutes (group N) are not yours to touch; `gnCourse.daySeconds(id)` reckons a
  day's listening from the lines of its script, never from a clip's length, and part N makes its own days and
  levels by serving the level's file changed (`made.edit`), which may serve you for a test with questions of
  your own making.
- The flows test now takes about three quarters of an hour whole on this machine; run your own part alone while
  you build (ONLY=<your letter>), and the whole once at the end.

## What this group is for

Every week test ends with three questions called «Escucha · Respuesta rápida», and all fifteen of them (units 1 to
5) are printed: the line the learner should hear sits in the question's text, the runner has no player, and the
result can say «Escucha 1 / 3 · Punto débil» of questions nobody heard. After this group the line is heard, with
the control, the look and the words the learner already met in the placement check, and in every state of the
sound the question can still be answered.

## The order (it matters: the content change without the player leaves a question nobody can answer)

### 1. The tools, which change nothing until an item has `audio` (findings F2-1, F2-2)

- `tools/sound-list.mjs`: after the speaking game's block and before the slower takes are put last, list each unit's
  week-test items that have `audio` lines, under the item's own id, in the unit's sound file, with the label «U<n> ·
  prueba de la semana · pregunta <k>» (the block is in F2-1 and ran in the surveyor's `proto/`). The header says it.
  No narrator line. Before item 2 lands the tool's output must be byte for byte today's.
- `tools/hear-sound.py`: the pattern `ITEM` also matches a week-test key (`^[abc][12]u\d\dt\.\d+`), so that a line
  of such a question is ruled on by a person and never silenced by the tool itself; its comment names the week test.

### 2. ONE change: the content, the runner's player, the result rows, the way to read, and the clock's wait

All of this lands in one commit, or in commits that are never built apart.

**Content (F3-2).** In `content/a1/parts/u01-test.json` … `u05-test.json`, for the fifteen items of area
`listening`: `q` keeps the scene in brackets (where there is one) and the Spanish question; the line moves into
`audio` (one line: the voice, the line, the line in Spanish) and `script` (one line, «Name: line»), in the shape the
placement check's `pl.1` has. Ids, labels, replies, answers and explanations stay as they are; no Guarani is
rewritten; the names stay in the lines. The speakers and voices:

| item | who (voice) | line | Spanish (the lead's draft) |
|---|---|---|---|
| a1u01t.18 | Rosa (F) | Jajotopáta, Juan. | Nos vemos, Juan. |
| a1u01t.19 | Vendedor (M) | Mba'épa reipota? | ¿Qué querés? |
| a1u01t.20 | Mujer (F) | Oĩpa mandi'o? | ¿Hay mandioca? |
| a1u02t.18 | Ana (F) | Mba'épa rejapo, Vicente? | ¿Qué hacés, Vicente? |
| a1u02t.19 | Rosa (F) | Moõguipa reju, Juan? | ¿De dónde venís, Juan? |
| a1u02t.20 | Rosa (F) | Rejúpa ko pyhare, Ana? | ¿Venís esta noche, Ana? |
| a1u03t.18 | Rosa (F) | Ndepochýpa, Juan? | ¿Estás enojado, Juan? |
| a1u03t.19 | Vecina (F) | Ndépa chokokue, Juan? | ¿Vos sos agricultor, Juan? |
| a1u03t.20 | Moisés (M) | Ha'épa nde ru? | ¿Él es tu papá? |
| a1u04t.18 | Juan (M) | Mávapa pe kuña? | ¿Quién es esa mujer? |
| a1u04t.19 | Ana (F) | Mboýpa ovale ko kamby? | ¿Cuánto cuesta esta leche? |
| a1u04t.20 | Vicente (M) | Mba'éichapa héra ne memby? | ¿Cómo se llama tu hijo? |
| a1u05t.18 | Papá (M) | Mba'éichapa reiko, che rajy? | ¿Cómo andás, mi hija? |
| a1u05t.19 | Moisés (M) | Mba'e aravópa oho mbo'ehaópe ne membykuéra? | ¿A qué hora van a la escuela tus hijos? |
| a1u05t.20 | Mamá (F) | Mávapepa rehecha? | ¿A quién ves? |

Take the line, the speaker and the voice from the item as it is written today (the table is the surveyor's reading:
where the file differs, the file is right, and say so). For the Spanish, where the course already glosses the same
words in a lesson (its examples, its words, a listening item's lines), use the course's own Spanish; otherwise the
draft. The runner never shows that third field.

Then assemble the five units, build the course, and run `node tools/sound-list.mjs A1`. IN THIS GROUP THE LIST IS
MEANT TO GROW: by exactly thirty rows (the fifteen lines and the fifteen clips put together from them: 961 rows, 650
to record, 231 `same`), and no row that exists may change its recording or its `same` (compare the manifests; only
added rows and later order numbers). Commit the new list. You make no clip: the voice is the lead's. Until the lead
has run it, each of the fifteen says «Todavía no está grabado: tocá y leé lo que se dice.», which is true.

`tools/build-course.mjs`: a week-test item of area listening must have `audio` lines and a `script` with as many
lines, and its `q` must not hold a line of its `audio`: an error, as a day's listening without audio is.
`brief/CONTENT-BRIEF.md` describes the new form where it describes the week test, and no longer says that no clips
exist.

**The player (F3-1), in `project/Exam.dc.html` only.** For an item with `audio` lines, between the question card and
the replies, the placement check's counted player: its markup, its states, its words, and the engine's rule for the
state of a clip (`C.soundState` at every render; every word from the engine or from the placement's own, none made
up). Two plays, each started by the learner; the replies stay shut until the first play ends; a play counts as the
placement check counts it today (a play cut short because the page was hidden is not counted). While the clip is on
its way nothing stands in, the replies stay shut and nothing starts by itself when it comes. Failed, voice off, not
recorded: the round button leads to reading, as in the placement, with the full reason over the «Transcripción».
When it opens, the runner asks the state of each of its listening items once, so their sound files are in, or known
to have failed, long before question 18 (in a mini exam they are other units' files: F3-5). `finish()`, leaving, and
the leave sheet stop the sound. The designed moment of the board for the canvas shows a listening question (there
the state is always «not recorded»). Must not change: every item without `audio`; «Siguiente» still needs an
answer; the kind line «Escucha · Respuesta rápida»; the saved result's shape.

**A way to read (F3-6).** Under the player, only while the clip is in and the question has not been read: a text
button, 44 px tall, «No puedo escuchar: leer lo que se dice». It opens the «Transcripción», opens the replies, the
status says «Leé lo que se dice.», and the question counts as read. These are the group's only new words.

**The result rows (F3-3).** A row of an item with `script` shows, under the question, «Transcripción» and the
script's rows (the speaker's chip and the line, as the placement draws them). A question that was read (its stand-in
opened, or the button above) says so in its head: «18 · Escucha · sin audio». Nothing is played on the row.

**The clock (F3-4).** The runner's clock has a hold with a reason, built by the group before this one (it waits
while the app is aside). Use it: while the question on screen is a listening one whose clip is on its way, the clock
waits, shows that it waits, and its label says «Reloj en pausa: cargando el audio»; the wait ends by itself when the
engine says the clip is in, failed or late. While a clip plays the clock runs. Nothing else may hold the clock: not
a tap, not reading. At 0 the sound stops. A saved run (the same earlier group: a week test or mini exam under way
survives a reload) keeps with it each listening question's plays and its read mark, each checked when it is read
back, so a reload does not give the plays back.

**The checks that walk a week test** (`check/flows-test.js` `answerOne` and its week-test walks,
`check/platform-test.js` where it opens the runner) will stop at question 18 with the replies shut: teach the helper
to play or read first, in one place.

**The clips do not exist while you build**, and they will exist a day later (the lead's voice run), so every check
of the player must hold in both worlds. For the states in which the clip is IN (two plays, the replies shut until
the first play ends, a play cut short, the way to read under the player, the clock running while it plays), your
checks serve the unit's sound file changed, as part N serves a level's file changed: the file as built, with an
entry under the question's id made of a clip the file already has (its bytes and its `ms`). Say in the check's
name that the clip is one the check put there. For the state «not recorded», serve the file with that entry taken
out when the build has one. A check that walks a whole week test (`answerOne`) must pass with the clips there
and without them. Tell the lead which checks, if any, will read differently once the real clips are in.

### 3. The week test's first page says it before the clock starts (F3-7)

`project/WeekTest.dc.html`: one line above the button, counted from the test's items with `audio`. Voice on: «3
preguntas se escuchan. Si no podés escuchar ahora, las leés.» Voice off: «Apagaste la voz sintética: las 3 preguntas
de escucha se leen.» No line for a test without such items. It must fit beside what the page already says (also
the line of a saved run), at 390 x 844 and at 375 x 667.

### 4. The saved result remembers how many were read (F3-9)

The runner writes `areas.listening.read` (only when it is more than 0); `testOk` in `epua-app/src/gn-app.js` keeps
it (a whole number from 0 to `of`; anything else is dropped alone); the week test's bar says «sin audio» when all
were read and «N sin audio» otherwise, in its line and in its accessible name. Older results have none and read as
0; an older build that reads a newer save drops it, which is harmless: prove both.

## Not in this group

A file of their own for the tests' clips (F2-5), names dropped to reuse takes (F2-6), hearing the line again on the
result page (F3-8): not now. F1-3, F2-4, F2-7, F3-10, F3-11 and F3-12 are right as they are: the notebook's review
already hears a week-test question once the item has `script` and a clip under its id (check it once: miss question
18, open the notebook, «Repasar ahora»); the replies stay printed; the plays stay two; the mix 6, 8, 3, 3 and the
twenty minutes stay.

## For your report to the lead

The lead then runs the voice (13 new takes: 8 in the woman's voice, 5 in the man's), reads what each recogniser
wrote for each of the fifteen lines and rules on each (sound/VOICE.md rule 4(b)). Say in your report anything the
lead must know for that run: the exact rows the list gained, any line whose text differs from the table above, and
which checks will change their verdict once the clips exist.
