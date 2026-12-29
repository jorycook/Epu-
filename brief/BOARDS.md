# The boards (canvas layout and specs)

Paths: `$Y` = `.../scratchpad/ref/Yaoki/yaoki/project` (Yaoki main app boards), `$N` = `.../scratchpad/notes`.
Every phone board is 390×844, radius 44, `is_interactive: true`. Row titles are canvas notes (written by the lead).
The sample state for plan boards (designed moment, relative to today, never drifting):
```js
const C = window.gnCourse; const T = C.today(C.now());
const full = { g: 3, k: 1, r: 1 };
const SAMPLE = { level: 'A1', started: true, plan: { start: C.addDays(T, -3), target: C.addDays(T, 60), pace: 'fit', minutes: 30 },
  done: { a1u01d1: full, a1u01d2: full, a1u01d3: full, a1u01d4: { g: 1 } }, tests: {}, exams: {},
  mistakes: [{ src: 'a1u01d3.d1', wrong: '', at: C.now() - 86400000, step: 0, due: T } /* one due today; Notebook and Review read theirs from the lessons */],
  cur: 'a1u01d4', placement: { comp: 'A2', prod: 'A1', start: 'A1' }, typed: [], seen: [C.addDays(T, -3), C.addDays(T, -2), C.addDays(T, -1)] };
// unit 1 ("Mba'éichapa · Saludos y sonidos"), days 1-3 stamped (three days with study), day 4 ("Preguntar con -pa") is today, its
// grammar teach page read, and one mistake of day 3 is due for review: the Cuaderno tab says 1 on the four tab bars.
```

**The voice's tag, on every board that plays a clip.** The clips of A1 units 1 to 7 are a synthetic voice's
(`sound/VOICE.md`). A board on its own loads no sound file and shows its silent stand-ins; in the prototype and the app,
wherever a control's clip is a voice model's, the tag «voz sintética» stands next to it from the start: a grey chip
(`#5A6382` on `#EEF0F6`, 11 px/800, radius 8), never in a live region, hidden by its `sc-if` on the canvas. The
recipe and the two lines a new board needs are in BRIEF-core.md §6 (`gnCourse.synth`); where the tag goes is said
with each board below. A control without a clip keeps its stand-in and its «todavía no está grabado», which is also
true of a clip the voice must not say (`sound/silent.json`). The prototype board says what the tag means once, for a
screen reader, in a 1-px live region of its own (`gnCourse.voiceNote()`, on the document's `gnvoice`), as the app's
shell does: when a tag is really drawn (it carries `data-gn-voice="tag"`), not when a board only asks about a clip,
and the region is emptied again eight seconds later.

**A clip that is not there, on every board that plays one.** «No clip» is not one thing, and each board asks the
engine which (`gnCourse.soundState(key)`, BRIEF-core.md §6) instead of `gnSound.has()` alone:
- *coming*, its sound file is asked for and not in yet. The control waits, with a look of its own
  (`gnCourse.SOUND_WAIT`: a dashed `#9AA1B5` edge on the ground `#F4F5F9`, its icon and label in `#5A6382`, no hard
  shadow) and a chip «cargando el audio…» (the tag's recipe) where the tag goes, or «Cargando el audio…» in the
  line a player has for its status. Tapped, it lights nothing, runs no stand-in, shows no word and no transcript,
  opens no answer and counts nothing, and says «Cargando el audio…» in its own live line (so that a screen reader
  hears it once, at the tap); where a play starts by itself later its icon beats slowly (`gn-wait`, 1.4 s). No clock
  runs meanwhile. When the file arrives (`gnsound`) the control is ready, the tag in the chip's place, no note left.
- *failed*, the file could not be fetched, or is not in 20 s after a control began to wait. The board's written
  stand-in, with «No se pudo cargar el audio» where «todavía no está grabado» would stand.
- *off*, the learner turned the voice off. The stand-in, with «Apagaste la voz sintética: … La activás de nuevo en
  Progreso.»
- *none*, as before: «todavía no está grabado».
A stand-in that has shown something stays for that item while the board is open, whatever arrives later. Whether a
tapped clip plays by itself when its file arrives is said with each board: it does where a play is free and can be
repeated, and a second tap, another control or leaving calls it off; it does not where plays are counted or the audio
sets the pace. The words are the engine's (`gnCourse.soundNote(state, then)`, `gnCourse.soundWhy(state)`). The canvas
alone has no sound index: every key is *none* there, and the designed wording stays.

## Row 1 · y 0 · "Start: why you learn, where you start, your plan"

| x | File | Canvas title | Model |
|---|---|---|---|
| −470 | `App.dc.html` | Prototype · play the whole flow | `$Y/App.dc.html` |
| 0 | `Goal.dc.html` | 1 · Why and where | `$Y/Goal.dc.html` (+ G3 §Recommendations 3) |
| 470 | `GoalStart.dc.html` | 2 · Where you start | moment board: `<dc-import name="Goal" view="start">` |
| 940 | `Placement.dc.html` | 3 · Placement check | new (G6 §5); look of `$Y/Exam.dc.html` |
| 1410 | `PlacementResult.dc.html` | 4 · Placement result | moment board: Placement `view="result"` |
| 1880 | `GoalPlan.dc.html` | 5 · Level, goal and ritual | moment board: Goal `view="plan"` |

**Goal** (one component, three real steps; Yaoki's step bar becomes real: three 8-px pills, the current indigo):
- Step 1 "¿Para qué querés aprender guaraní?": up to two reasons (chips, `aria-pressed`): hablar con mi familia · mi trabajo
  (salud, justicia, atención al público, docencia, campo) · vivo en Paraguay · mis raíces · música y cultura · viajar · un
  requisito; then "¿Dónde lo vas a usar?": casa · trabajo · calle y mercado · WhatsApp · música · campo. One line in a muted info
  box: "Te enseñamos el guaraní paraguayo que se habla hoy, con las palabras del castellano que todos usan, y te mostramos
  la forma académica al lado." Next → step 2. Answers never lock content. The line under the heading says what they
  do: on the canvas the designed wording, "Elegí hasta dos. Con esto elegimos tus ejemplos; ninguna lección queda
  cerrada."; in the app, where no example is chosen by them yet, "Elegí hasta dos. Con el «dónde» de abajo armamos tu
  misión de cada día; ninguna lección queda cerrada." (the places are where the day's mission sends the learner,
  `gnCourse.mission`; the reasons are kept with the progress and nothing reads them yet).
- Step 2 "¿Desde dónde empezás?": two separate 5-step scales with can-do wording (G3 §Recommendations 3):
  Entender: nada · saludos y palabras sueltas · sé de qué se habla en casa · casi todo, pero me cuesta hablar · todo;
  Hablar: nada · frases hechas · me defiendo · converso · con fluidez. Each step a 44-px row button. A gap of two steps or
  more shows a card "Entendés más de lo que hablás. La prueba de ubicación (12-15 min) te dice desde dónde empezar." with
  "Hacer la prueba" → Placement, and always "Empezar en A1" / "Elegir mi nivel" → step 3.
- Step 3 (Yaoki's Goal): level grid of the six levels (3 columns × 2 rows, 56-px buttons: "A1" 18/800 over its Spanish
  name 10/700; selected indigo look; a level whose days are not written yet: dashed + "En preparación", still selectable
  for browsing the syllabus? NO: disabled as Yaoki does; A1 is written in the prototype). Under the grid, the level's
  one-line can-do (`C.meta(lv).can`). "Fecha meta" field (68 px, calendar icon) opening a sheet: "A mi ritmo, sin fecha"
  (default), "En 3 meses", "En 6 meses", "Elegir una fecha" (a real `<input type="date">` with a `<label>`); with a date, the
  faltan-N-días chip. "Minutos por día · lecciones y repaso": three chips, "Suave" / "Normal" / "Intenso" (saved as 15 / 30 / 45,
  the names of the three sizes of a day, which set the review's sitting), each saying what a day asks with it, reckoned
  and never written by hand: the lessons of a day of the level picked (`gnCourse.levelMinutes`) and the review of that size
  (`C.reviewMinutes(C.sittingSize({ minutes }))`), today "20 min" / "25 min" / "30 min"; a level with nothing written has no
  lessons to reckon and its chips say the review alone. Plan box (`#E8ECFB`): "8 unidades · 56 sesiones"
  and the plan sentence (no date: "Una sesión por día, a tu ritmo: unas 8 semanas."; with a date that fits: "Entra todo,
  una sesión por día, y queda la última semana para repasar y rendir el examen de nivel."; when it does not fit, Yaoki's
  pair "Meter todo" / "Una por día" with the note). While the level is written in part the box counts what is
  written (`gnCourse.written`: the plan is laid out over the written sessions) and says how much of the level that
  is (the examples are of the day five units were written): "5 de 8 unidades escritas · 35 sesiones"; "Una sesión por día, a tu ritmo: unas 5 semanas para las 5 unidades
  escritas."; with a date that holds them one a day, "Entra lo escrito, una sesión por día. Las otras 3 unidades se
  abren cuando estén escritas." ("La otra unidad se abre cuando esté escrita." when one is left); when it does not,
  the same pair with its notes on the written count ("35 sesiones en 13 días: hasta 3 por día. Es mucho: probá una
  fecha más lejana.", "Una sesión por día: para la fecha terminás 1 de las 5 unidades escritas, y lo demás sigue
  después."); with everything written done, "Ya hiciste todo lo escrito de A1. Las otras 3 unidades se abren cuando
  estén escritas." Every number is the course's, so a level written whole reads as above. The ritual: Kaguare 104 px with the level's rosette as a frame only;
  CTA (accent text colour) "Tejé el primer hilo" → the first ring appears (300 ms) and the line "Primer hilo tejido.
  Cada unidad suma uno; el examen de nivel lo completa."; then "Empezar" (indigo) → `save({ level, plan: { start: T, target, pace, minutes }, cur: null })` + `go('Main')`.
  On the brooch the first thread is a change of a few pixels, so the weave also opens a sheet (a dialog) that shows it
  large: the level's ñandutí at 128 px, its warp as it was and the hub with its ring coming in over it, the heading
  "Primer hilo tejido", "Es el ñandutí de tu nivel A1. Cada unidad que termines le suma un pétalo, 8 en total, y el
  examen de nivel lo completa." (the level and the count are the course's), "Ñepyrũ · Empezar" (the screen's own
  button: the one on step 3 is not drawn while the sheet is open) and the quiet "Ajustar el plan", which like the
  scrim closes the sheet onto step 3 as the weave left it.
  Opened again on a plan that exists (Main's date chip, Progreso's «Rearmar mi plan»: the app only), step 3 is the way
  to change the plan: the line under the heading reads "El plan se arma de nuevo desde hoy. Lo que ya hiciste queda
  hecho." (its second sentence only once a session is done), the plan box counts what is left ("Te quedan 48 de 56 sesiones", its note worked out on those), and the
  buttons are "Heja · Cancelar" (white, back to the screen that opened it, nothing saved) and "Ñongatu · Guardar el
  plan" (indigo, then the week path): the plan saved starts today at the session the learner had reached (`plan.from`,
  the engine's `C.reached`). This state is a door, not the last of three steps: the header's arrow is then a link that
  does what "Cancelar" does ("Volver al camino sin cambiar el plan", or "Volver a Progreso…": the screen that opened
  the door writes its name in the draft, `from`), where steps 2 and 3 of a first run have the button that steps
  back; so nobody who came to change a date is walked back through "¿Desde dónde empezás?", and the app counts the
  door one step under the screen it leads back to (gn-app.js reads the link's `href`).
- Moment boards: `GoalStart` = step 2 with Entender "sé de qué se habla en casa" and Hablar "frases hechas" picked, the
  placement card showing; `GoalPlan` = step 3, A1 selected, "A mi ritmo", 30 min, rosette frame, ritual CTA not yet tapped.
- Standalone `Goal` shows step 1 with "hablar con mi familia" and "casa" picked.

**Placement** (G6 §5; 12-15 min; Exam's look): header "Prueba de ubicación" + "Parte 2 de 3 · Comprensión" + progress
segments; one question at a time (choice items, 3 options at A1-A2, 4 from B1, with a listening item's play button using the
stand-in); no clock (it is not an exam); "Saltear esta parte" link; "Siguiente". Result view: two big level cards side by
side "Comprensión B1" / "Producción A2" (Andika for the level code? no: M PLUS 800), the sentence "Empezás en A2: tu plan
sigue tu nivel de producción. En cada unidad podés rendir primero la prueba de la semana: con 80 % o más, sus ejercicios
de comprensión cuentan como hechos." and "Empezar en A2" (→ Goal step 3 with A2 chosen) + "Elegir otro nivel". Content:
`window.__gnExtra.placement` (from `gn-extra.js`): `{ self: [...], items: [...] }`; designed moment: the first
listening item from the second block on (with the 6 items of `placement.json`: pl.1, "Pregunta 5 de 6"), an option picked.
While a listening question's clip is on its way the player waits («Cargando el audio…», the options shut, the
exchange not shown, no play counted), and nothing starts by itself when it arrives, because the two plays are counted:
the line then says «Podés escucharlo dos veces.». A clip that could not be loaded, or a voice turned off, is read from
the exchange like a clip that is not recorded, and the line says which («No se pudo cargar el audio: leé lo que se
dice.»); a question that has been read stays read. A clip that will not start (the phone's audio held elsewhere) says
«No se pudo reproducir el audio: así se dice.» A clip that the page being hidden stopped before its end (a call, the
lock screen) is not one of the two plays: the player goes back to how it stood, the line says what it said before,
and the options stay shut if nothing had been heard out yet. Only that case is left uncounted: a clip stopped in any
other way counts as it did, and so does the silent stand-in.
A listening question whose clip is a voice model's carries the tag at the end of the player's line («Podés escucharlo
dos veces.»), outside that line's live region.

## Row 2 · y 1284 · "Every day: a week, a day, six levels, how you are doing"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `Main.dc.html` | 6 · Week path | `$Y/Main.dc.html` ($N/Y1 §5.3) |
| 470 | `Today.dc.html` | 7 · Today's spread | `$Y/Today.dc.html` ($N/Y1 §5.4) |
| 940 | `Levels.dc.html` | 8 · Six levels in one app | the Shell menu's level box ($N/Y1 §5.6) grown into a full screen |
| 1410 | `Progress.dc.html` | 9 · How am I doing | `$Y/Readiness.dc.html` ($N/Y1 §5.5, §6.4) |
| 1880 | `TodaySealed.dc.html` | 7b · The day sealed, and its mission | moment board: Today `view="sealed"` |

**Main**: Yaoki's layout and SPOTS exactly. The unit's title on the card is the screen's `<h1>`. Level chip "A1" (→ `go('Levels')`); stamps chip with the mini ✓ stamp; the
date chip, an ink-bordered link like the level chip, is the door back to the plan ("faltan 60 días", or "a tu ritmo"
with no date; "al día", named "Estás al día con lo escrito. Cambiar el plan", where it would say "fecha pasada" to a
learner who has done everything written of a level written in part; not drawn at all in a level with nothing
written, where there is no plan to count days for and the card below says "En preparación"; on the canvas it shows
GoalPlan, in the app the goal screen at step 3). Unit card: kicker "Semana 1 de 8", the unit's Guarani title big (`unit.gn`,
Andika 700 26px, `lang="gn"`; 22 px from 14 letters on and 18 px from 18, two lines at most) when it has one, else the
Spanish; the Spanish under it 13/500 muted; Kaguare 60 px with the level rosette (rings = units done). Stamp card of 7 slots (✓ stamps; test slot with the stopwatch). The card carries
`data-gn-note="place"`: it holds no control, so the app lays its notice exactly over it (BRIEF-core §2; the path below
is full to its last node). Path nodes: done ✓
stamp (accent ring, 52 px), today (indigo 68 px, day number), locked (padlock, 52 px), test (stopwatch, 60 px, gold
when ready). Labels: "Día 4" + the day title (14px; two lines at most, one for day 6, which has the test node right
below; `overflow-wrap: anywhere`); test "Prueba de la semana" + "formato de examen".
Callout kicker "HOY · 3 LECCIONES" (or "SIGUIENTE"), title, "Empezar". A day's title is Spanish that may quote Guarani
("Más de uno: ogakuéra, mitãnguéra"): in the labels and in the callout it is drawn in the pieces of `C.mixed(title)`, the
words that can only be Guarani in `<span lang="gn">`, and all the pieces inside one `<span>`, so the clamped box
(`display: -webkit-box`) keeps a single child; the label's line count and the callout's height are still reckoned from the
whole title (`C.ems`), which the pieces spell letter for letter. Tabs: Camino (Main) · Cuaderno (Notebook) · Examen
(ExamTab) · Progreso (Progress). Designed moment: SAMPLE.
What the callout adds (the nodes sit on top of it where they meet; where it stands, and what becomes of the labels
it covers, is said under "Every day keeps its name" below). Its height is reckoned from its lines before it is drawn
(20 px a line of title, 17.4 px a line of small print: 12 px at 1.45; the sum rounded up to a whole pixel), and it
never ends below y 404 of the path, 4 px above the week-test node:
- The review that waits (`app.review.n` > 0): a row above the button, accent tint, 44 px, "Antes de empezar · 2 min" over
  "3 para repasar", → Review.
- The mission of a day sealed today (`app.sealed`, of this level and dated today; `gnCourse.mission` has a phrase
  for that day; its «Lo usé» is not marked): one more row above the button, indigo tint (`#E8ECFB`), 44 px, "Misión de
  hoy" over "Una frase del día 3", → that day's page, where the phrase, «Copiar» and «Lo usé» are. The card with no
  button carries the row too, under its line, where the row costs no day its name (below, "Where the written path
  ends"). Once «Lo usé» is marked the row is gone, and the next day too (the day's
  own page keeps its mission). On the path of another week than that day's (the week's test taken the same day and
  the path gone on to the next week) the row says which week's day it means, as its accessible name does: "Una frase
  del día 6" over "de la semana 1", a line of its own because the whole phrase is wider than the row, and the row is
  58 px. The callout's height counts the row (54 px, 68 with that line) and its floor holds; where the row would cost
  a day its name, its door goes beside the button (what gives way, below).
- A day of return (`app.days.away` ≥ 2: two days or more without study and nothing done yet today): the kicker gives way
  to the comeback mark (the up arrow in a teal ring) and "Opu'ã · Se levantó", the title is "¡Volviste!", the line
  offers something short ("Empezá con algo corto: 4 para repasar, 2 minutos."; a sitting of more than five minutes is
  not called short: "Empezá por el repaso: 25 para repasar, 15 minutos."), the button is "Jehechajey · Repasar",
  and quiet buttons follow: "Repasar la semana 1" (after seven days or more: the last review day sealed) and "Seguir
  con el día 5" ("Seguir: semana 2, día 1" when the week on show is whole and the day is in the next one). With nothing
  due the button is the review day ("Repasar la semana 1", under the line "Empezá por el repaso de la semana 1, que
  ya sellaste.": a review day is three lessons, so it is named and not called short), or the day itself ("Lo que
  hiciste sigue acá. Sigue el día 5."). In the
  unit card Kaguare takes the rising pose that day, before and after the first thing done (`app.days.back`).
- Where the written path ends (the card with no button: the week whole, the next day or week not written). A
  learner who has finished everything looks at this card for weeks, so it is as short as its doors allow. From the
  top: the kicker ("DÍA 5 · LISTO", "SEMANA 7 · COMPLETA"), the title (the day's, or the week's name), and one line
  that says what opens next, short enough for one line of the card: "El día 6 se está escribiendo.", "La prueba se
  está escribiendo.", "La semana 8 se está escribiendo."; at the level's end, "Terminaste las 8 semanas. Sigue el
  examen de nivel, en la pestaña Examen.". Then the mission's row of a day sealed today, where it costs no day its
  name. Then a mini exam that is open and not taken yet (`gnCourse.minis`: the week test it waits for is done, no
  result at its id): a gold tile, 44 px, the stopwatch, "Mini examen 1" over "20 preguntas · 20 min", which leads
  to the Examen tab. Then "MIENTRAS TANTO" (11 px, a line of 13) over four doors in one row (`role="group"`,
  named "Mientras tanto" whether the words over it are drawn or not): Cuaderno, with "repaso", "3 para hoy" or,
  from ten on, "16 hoy" under it, and Emoñe'ẽ over Leer, Ehai over Escribir, Eñe'ẽ over Hablar. Each door is 44 px
  high and 44 px or more wide (63, 53, 46 and 44 px, 2 px apart: the row is 212 px, 10 px wider than the card's
  lines on each side), its two words on a line each, no word under 11 px, none nearer than 2 px to the door's
  border; the doors carry no icon, because the two names of each leave no room for one. What this card gives up
  for a day's name, and when the mission's row is not drawn, is said under "Every day keeps its name" below. On a
  day of return this card too opens with the comeback mark and "¡Volviste!", and keeps everything it shows. A
  practice section opened here, or from a sealed day's "¿Un rato más?", closes to the screen that opened it (the
  engine's `go` keeps the door; the three boards still ask for Progreso, which is where the canvas alone takes
  them). A level with nothing written has another card with no button ("EN PREPARACIÓN", with "Empezar en A1"),
  which is as it was.
"Últimos 7 días", bottom left of the path beside the test node: seven 14-px marks, today last (`app.days.week`): a day
with study (accent disc), a day of return (teal ring, up arrow), a day missed (grey ring), today still to come (dashed
indigo), a day before the record began (a faint dot: nothing is claimed). Its accessible name says what is drawn
("Tus últimos 7 días: 2 días con estudio. Hoy todavía no."; "Hoy ya estudiaste.", "Hoy volviste."). A faint dot is
not a day without study: when any of the seven days is before the record began (a new learner's first week, a save
from before the app kept the days) the name counts only the days on record and says since when, the month as a word
("…: 1 día con estudio desde el 16 de noviembre; de antes no hay registro. Hoy ya estudiaste.", `gnCourse.dayEs`),
and with no day on record yet it counts none ("…: todavía no hay ningún día registrado. Hoy todavía no.").

The week arrows (Main). At the top right of the path, a white pill (`2px solid #DDE1EC`, radius 14) of two 44-px
buttons, the chevrons left and right (`role="group"`, "Semanas del nivel"; each button's name says where it leads,
"Semana anterior: semana 1", or that there is none, "No hay semana siguiente", and such a button is `disabled`).
They are not in the unit card: the app lays its notice over that card, and a notice covers no control. They move the
week on show (`state.wk`, the board's own: nothing is saved, and the path opens on the week of the session in use
every time), and the card's kicker (`aria-live="polite"`) says where that week stands for the learner: "Semana 3 de
8 · más adelante", "Semana 1 de 8 · completa" ("· anterior" for a week behind that is not whole: its test not
written); the week that holds the day that is next says its number and no more. A week ahead shows its days locked,
each with its name ("Día 2 · En preparación" where it is not written), and its week test locked too (grey,
`aria-disabled`: in the learner's own week the test is open from the first day); a week behind shows its stamps,
each a way back into its day. While the week on show is not the one that holds the day that is next, a third button
stands between the arrows, "Hoy" (indigo tint, "Volver a tu semana: semana 2"), which leads to that week, and there
is no callout unless the week on show is the one of the session in use (a week just finished, whose callout leads
on to the next) or holds the day that is next, so every label is in view. The Camino tab, tapped on the path, leads
where "Hoy" leads. The first day's label ends 8 px before the pill: narrower there, its title is counted word by
word (on the safe side) and may have a third line; such a label is held by its foot, where a title of two lines
ends, and grows upward by the line it needs. The callout starts under the pill (y 52).

A sealed day opened again is looked at, not picked (Main, Progress). A stamp of the path, a mark of the level's map
and a week test taken open their session with `save({ peek: id })` where a session to do is picked with `save({ cur:
id })`. `peek` is the host's (the engine's `go` keeps it while the day's screens are up and drops it on any other
screen; it is not a saved field): the day's page and its lessons show that day, and the session picked, which is
saved, stays where the learner stands. So nothing moves behind a look back: closed and opened again, the app shows
the learner's own week on the path, "Hoy" leads to the week of the day that is next, and Progreso and the map give
that unit as the learner's (they take it from the next session, never from the session opened last). On the way back
from such a day (its arrow, the system's back) the path opens once on that day's week, as a week moved to with the
arrows, with "Hoy" in the pill (`app.wk`, the host's too).

Every day keeps its name (Main). The callout lies over the labels' column, so a label it covers is not drawn, and
its day is named inside the callout instead: under a hairline at its foot (`role="list"`, "También en esta
semana"), a row for each, the day's number in a 15-px disc (accent ring when sealed, grey when locked, dashed when
not written; `role="img"`, "Día 3, sellado") and its title at 12 px, 15 px a line, in the label's own ink, in the
pieces of `C.mixed`, on as many lines as it needs: none is cut. A row makes the callout taller, which may cover one
more label, so its place is looked for: every top from y 52 to the floor, each with the rows it would need there.
The place that costs the fewest names wins (a name that cannot be kept costs more the sooner its day comes: today's,
then the days to come, then the days done, a study day's before the review day's), then the one with the fewest
rows, then the one nearest to where the callout sat before (beside its node: the node's middle stays within it, and
the week test's callout ends on the floor). A label counts as covered from 2 px away. The callout's own day (its
title is the callout's) needs no row; a callout that speaks for no day (the greeting, a week that is whole, the one
that leads on to the next week) names today's first. The callout's height is reckoned line by line (its title and
its small print counted word by word, as the labels are), since every line it is thought to have and has not costs
a day its name.
When the rows still do not fit, the callout that opens a day or a test makes itself shorter, a step at a time, and
takes a step only if it leaves fewer days unnamed:
1. its line of small print, where another line says the same again: the week test's size ("20 preguntas · 20
   minutos", which the test's own page gives) and the name of the unit an onward callout leads to (the kicker has
   its number);
2. with a review waiting, the review's row and the button stand side by side, one row of two 44-px controls: the
   review's door on the accent tint, "Antes" over "Repasar 3" (its name is the row's: "Antes de empezar: 3 para
   repasar, unos 2 minutos. Abrir el repaso"), and the button, "Empezar". The callout is 54 px shorter and both
   doors stay;
3. the plan's line ("Tu plan pide 2 sesiones por día."), which nothing else says;
4. with the mission of a day sealed today, the mission's row, last: its door stands beside the button, one row of
   two 44-px controls, on the row's indigo tint, "Misión de hoy" over "Día 6" (its name stays the row's: "Misión de
   hoy: usar con alguien una frase del día 6. Abrir ese día"), and the button, "Empezar". With the review's door
   beside the button already, the three stand in one row: "Antes" over "Repasar 3", "Misión" over "Día 6", and
   "Empezar" at 13 px. The callout is then as tall as without a mission. On the path of another week than the
   mission's day's, a day's number alone would be taken for that week's: the door beside the button says the week
   in the day's place ("Misión de hoy" over "Semana 1"), and among three doors, where the week has no room, it
   names no day ("Misión" over "de hoy"); its accessible name says both.
After a step that was taken the steps not taken are tried again in this order, and where none uncovers a name
alone, together (the two doors at once, then all that is left).
With these no state leaves a day unnamed: each session of a week next in turn, and the week whole with its callout
leading on, with and without a review waiting, on a plan of one session a day and of two, without a mission, with
the mission of the day done last in the week on show and with the mission of the last day of the week before. That
is a property of the layout and of the titles together, so it is checked wherever a title can change it:
`tools/smoke-boards.mjs` reckons every unit of the six levels as if all were written and every day had a mission
(it prints how many states that is, in how many of them step 2 is taken, and in how many the mission's door stands
beside the button, alone or with the review's) and fails when a title would cost a day its name;
`check/flows-test.js` measures the same in the browser on every whole week, with and without the mission's row,
and once more with a week of long titles served in the level data's place, where the review's door, the mission's
door and the three together stand beside the button. In the course as it is written today the mission's row keeps
its full width in every state of its own week (the steps before it are enough), and its door goes beside the
button only on the path of the week after, in a state or two.

The card where the written path ends keeps every name in its own manner, since it has no button to stand a door
beside. What it gives up for a day's name are its words, the cheapest first: "MIENTRAS TANTO" over the four doors
(the doors say it themselves, and the group keeps the name); then the name of a week that is whole (the kicker
"SEMANA 7 · COMPLETA" stays, and the week's card at the top of the screen has the name; a day's title never gives
way, because the card speaks for that day's node); then both; then, at the level's end, the last words of its line,
which becomes "Terminaste las 8 semanas. Sigue el examen de nivel." (the Examen tab says the rest by standing
there); and only where none of those is enough, the line that says what opens next, which Progreso says too. It
gives up as little as names every day, and where no choice names every day, the first of these that leaves the
fewest unnamed. Its doors never give way: the four doors and the gold tile of a mini exam that is open. The
mission's row of a day sealed today is drawn where every name the card keeps
without it is kept with it ("MIENTRAS TANTO", the week's name and the last words of the level's end line may give
way to it; a line whole never does). No door of 44 px fits beside the four doors, so where the row would still
cover a name it is not drawn on this card, and the mission stays where it always is: on the page of the day that
was sealed, which its stamp on the path opens, with «Copiar» and «Lo usé».
`tools/smoke-boards.mjs` reckons this card as it reckons the callout: every unit of the six levels served as if
written to each of its days and whole (364 ends of the written path), at rest, with a review waiting, with the
mission of the day sealed today, with a mini exam open, with both, and on a day of return with and without a mini
exam; it prints what gives way in how many, and fails when a day is left unnamed at rest, when the mission's row
costs a name, or when a level that has lessons leaves a day unnamed with a mini exam open. As the titles stand
today: at rest every day is named in all 364 ("MIENTRAS TANTO" gives way in 8, the week's name in 2, the line in
1); the mission's row is drawn in 317 and kept by the day's page in 47; with a mini exam open (188 ends) every day
is named in A1, A2, B1 and B2, and 8 names stay out in 7 ends of three weeks whose long titles nothing shorter
holds (C1 week 5, C2 weeks 4 and 6: levels with nothing written yet, whose titles are the syllabus's). In A1 as
it is written the browser finds the same (`check/flows-test.js`, step W2e, measures each written week served as
if written to each of its days): at rest nothing gives way; the mission's row is drawn in all but one end (week 5
written to its first day); with a mini exam open every day is named, and the mission's row is then left to the
day's page.
What this does not reach: the two tall callouts with the greeting's buttons ("¡Volviste!" over a day or a test:
after a week or more away with a review waiting, three or four of the six days stay unnamed in A1's first four
weeks; after fewer days, one or two), which are as they were; and the greeting on the card where the written path
ends, which keeps all it shows: without a mini exam it names every day in A1 as it is written (in the six levels,
14 of the 364 ends leave one name out), and with a mini exam open it leaves 28 names out in A1's 22 such ends
today (179 in 142 of the 188 in the six levels). The smoke tool prints these counts and the weeks they fall in.

**Today**: Yaoki's layout. Header "Semana 1 · Día 4" (derive from `app.session`, not the id). Kicker "HOY · TRES LECCIONES"
("SIGUIENTE · TRES LECCIONES" for a day opened ahead of its date) and, while the day is still to do or under way, about how
long its three lessons take, on the same line: "HOY · TRES LECCIONES · UNOS 15 MIN" (`gnCourse.dayMinutes`, reckoned from the
day's content: BRIEF-core §6; no row is added, and a sealed day, the test day and a day in preparation say no minutes),
h1 the day title (in the pieces of `C.mixed`, its Guarani words in `<span lang="gn">`, as on the week path), sub: a line that follows the day (below). Cards:
1 Gramática (tile 46×46 indigo tint with "-pa" in Andika 700? no: a short glyph-free icon is clearer: the grammar tile shows
the day's first form, e.g. "-pa", in Andika 700 18px; 15 px for four or five letters, 13 px when five letters hold a
wide one, an M or a w, so that «Moõpa» is not cut by the tile's edges, 12 px beyond), "Gramática · 2 formas", the points' forms as title; pills Aprender ·
Practicar · Decir · Examen (done ✓ teal / now indigo / todo; «Decir» when the day has phrases to say, below); CTAs "Empezar con la regla" / "Seguir con la práctica" / "Al examen".
A rule left part way is offered from the page it was left on: Teach saves its page (`tp`) on each «Siguiente», and
while the rule is not counted yet (g = 0) and `tp` is past the first page the first CTA reads "Eku'ejey · Seguir con la
regla" and opens that page (it saves nothing; left on the comparison, that is the rule's last page). The card's head,
"Abrir la regla", saves `tp: 0` and opens the first form in every state, as the CTA "Empezar con la regla" does: the
rule's pages only turn forward, so the head is the way back to the first page. The page saved (`tp`) is the page of
the session picked (`cur`) and of no other, and the engine keeps it so (`handlers.save`, `C.view`): it goes back to
0 when another session is picked or none (the goal screen's «Guardar el plan», the week test's way back), it stays as it
is through a mini exam (the Examen tab picks no session), `app.tp` is 0 for a day that is in use without having been
picked (Progreso's «Practicar» and a lesson's cross lead to such a day), and a page turned on such a day picks it. So
the day's page may trust `app.tp`, and a day picked again through the week path, Progreso or the review's way on, also
after a reload, goes on from the page that was left. A sealed day's "Abrir de nuevo" opens at the first form as before:
a look pages in the host's state (`ptp`) and saves no page, so the page of the day picked is still its own after a look.
2 Palabras (accent tint tile showing the day's hard letter, e.g. "'" or "ẽ"): "Palabras · 7 · Sonido y letra: el puso";
title the scene; pills Sonido · Aprender · Escribir · Examen at A1-A2 (Sonido only when `words.sound`).
3 Lectura or Escucha (gold tint tile with the book or speaker icon). The gaps above the three cards (16, 14 and 12 px)
and the space above the foot give way, down to 8 px and 6 px, when a day's title, its forms and its words card's head
take more lines than usual: the page never scrolls by a few pixels and its foot is never cut (unit 5's days 2 and 3 with
a review waiting ran 15 px past the floor; flows-test measures every written day). Footer: dashed stamp + "Terminá las tres lecciones para
sellar el día 4." / done: the sealed day's foot (below), which ends with "¿Un rato más?" and three tiles
(Emoñe'ẽ Leer · Ehai Escribir · Eñe'ẽ Hablar). With a review waiting, the line under the title gives way to the same
row as Main's, 48 px with the notebook icon: "Antes de empezar" (nothing of the day done yet) or "También hoy", over
"3 para repasar · unos 2 min", → Review. Designed moment: SAMPLE (grammar at g=1: Practicar now; one to review).

**Today: the line under the title, the round to say, the sealed day and its mission.** The line under the title
follows the day: a study day says what it holds, counted from the day ("Dos formas nuevas, 8 palabras y una escucha.
Aprendé, practicá y respondé como en el examen."), the review day what it goes over ("Repasá la semana: las formas
lado a lado, las palabras difíciles otra vez y una lectura."); a sealed day has none, and a review that waits takes the
line's place as before. The grammar card's fourth pill, «Decir», stands between Practicar and Examen when the day has
phrases to say (`gnCourse.sayings`): done once the drill's round is marked (`done[sid].say`), else still to do, and
never the step in turn, because the day goes on without it. With the drill's questions done and the round not (g = 2)
the card's button row holds two: at the left a white button (the card CTA's size, ink edge and shadow), "Antes, decilo
vos" over "3 frases en voz alta" (named whole for a screen reader: "Antes, decilo vos: 3 frases en voz alta"), and
beside it "Al examen". The offer takes no row of its own: under the button it did, and the day's page then ran past
the screen's edge on most days; in the row the page is as tall as with the round said. It opens the drill at the
round (a note in memory that the drill reads once, `window.__gnDrillAt`, which names its day: only that day's drill
takes it, and a day's page that opens clears a note that never reached its drill). The page ends as well the place
the drill keeps of its questions when that place is another day's (see Drill).
A sealed day is drawn round what the day came to. The kicker reads "HOY · DÍA COMPLETO" on the date the day was
sealed (`app.sealed`) and "DÍA SELLADO" later. The three cards give way to one row, "TUS TRES LECCIONES · HECHAS"
over three 48-px tiles (Gramática · Palabras · Escucha or Lectura, each with a small stamp and each a way back into
its lesson), so that the foot fits whatever the title and a review row take. The foot card: Kaguare cheering, 72 px
(the pose of `brief/mascot/spec.json`, named for a screen reader: "Kaguare festeja: día 4 sellado"), "¡Día 4
completo!" over "Quedó sellado en tu tarjeta." ("Está sellado en tu tarjeta." on a later day) and "Volver"; the
week's stamp card as the week path draws it, the day's stamp landing on it (`gn-stamp`) on the date it was sealed;
what the day came to ("Hoy: 2 formas, 7 palabras, 3 escritas y 3 frases dichas.", "En este día: …" later): the
forms and the words are the day's own; the words written are the ones its words lesson had written, as that lesson
counted them (`done[sid].kn`: a word typed before, on an earlier day or in Escribir, is not asked again, so the count
can be under the day's list; a day done before the count was kept has none, and the sentence leaves the written words
out; it leaves them out too when the count is short of the day's list and the day lacks the mark `done[sid].kb`,
which the engine sets when the lesson leaves its scene: a build of the app that keeps no count may then have written
the rest, and the number would be too small); the phrases only when the round was done. Then what waits ("1 error vuelve mañana al cuaderno.", "2 errores de
este día siguen en tu cuaderno.", or "Ningún error fue al cuaderno." when none of the day's ever went there: a
mistake learnt since did go) and what follows ("Sigue el día 5.", "Sigue la prueba de la semana."); on the date a day
closes its unit (the week test taken before it) a first line in bold, "¡Unidad 1 completa! Tejiste el pétalo 1 de
8." (the unit's own petal: its place among the units that are whole); then the mission; then "¿Un rato más?".
The mission (`gnCourse.mission`): a tinted box (`#E8ECFB`), "MISIÓN DE HOY" ("MISIÓN DEL DÍA 4" when the day is
opened again on a later date), a line for one of the places the goal
screen was given ("Mandá algo en guaraní por WhatsApp. Por ejemplo:"; with no place, "Decile algo en guaraní a
alguien hoy. Por ejemplo:"), one phrase of the day in Andika with its Spanish under it (the one the day's content
names, `mission`, else the engine's choice among the round's phrases; the review day's is one of its week's), and two
buttons: "Copiar" (the phrase alone, to the clipboard; its label reads "Copiada" for a moment while a status line of
its own says "Frase copiada." once, and its name stays "Copiar la frase": a live label was said twice; when the phone
refuses, "No se pudo copiar sola: mantené apretada la frase y copiala.") and "Lo usé" (`save({ used: { w, s } })`: an
entry in the log Progreso counts). Marked, the box gives way to a teal line, "¡Iporã! Lo usaste: …" over "Quedó
anotado: esta semana 2, en total 5." Nobody checks it; a day's mission stays open on its page until it is marked.
On the day of the tap the teal line carries a white button at its right, "Deshacer" (44 px, named "Deshacer: todavía
no la usé" for a screen reader, and outside the line that is told as a status): a tap by mistake is taken back there
(`save({ used: { s, off: true } })`: that mission's entry of today goes from the log, under whatever place it was
logged, and nothing else), the box comes back with "Lo usé", and a status line says "Deshecho: la misión sigue
abierta." once. Progreso's chips take a place back, but a mission whose learner named no place is logged under
«otro», which has no chip. On a later day what was marked stays marked and the button is not drawn
(`app.used.sidsToday`).
On the canvas the sealed day is a moment board of its own, `TodaySealed` (Today with `view="sealed"`): the sample
learner an hour later, day 4 sealed today, its round said and its words written, one mistake of the day coming back
tomorrow, and WhatsApp among the places, so the mission names one; there «Lo usé» is kept by the board only. Today
alone keeps its designed moment, the day part way.

**Levels** (the one-app level menu, from the level chip; also reachable from the menu): title "Seis niveles, una app"
(+ "Niveles de referencia para el guaraní" 12/500 muted), a vertical list of six level cards A1…C2, each: code 22/800,
Spanish name 15/800, the can-do line (12/500), units 8/10/10/10/8/6 and days written, the level's rosette (40 px; rings =
units done; full + teal ✓ ring when Apto), a progress line "3 de 56 sesiones · Semana 1" for the current level, "Examen de
nivel: Apto · autoevaluado" when passed, "En preparación" (dashed card, muted) for unwritten levels; the current level has the
hero look. Tapping a level → `this.props.level(lv)` (keeps each level's plan; Goal the first time). A footnote: "Cada nivel
termina con un examen de cinco partes. El resultado es una constancia de la app, no un certificado oficial." Designed moment:
A1 current (3 days stamped), A2 to C2 en preparación except the syllabus counts.

**Progress** ("¿Cómo voy?", replaces Readiness, computed, never hard-coded): header "¿Cómo voy?" with "Progreso · A1"
beside it. The page's cards stand 6 px apart (8 px over the row "Acerca de"), and those gaps give way where the page is
full, down to 3 px (4 under the hero card, whose shadow is 4 px): behind the plan with a weak area whose step takes four
lines, the page still ends on its floor. Hero card: the level's rosette 96 px with its rings (88 px while the row "Rearmar mi plan" shows, below),
the kicker "Ñandutí del nivel A1", "Unidad 1 de 8" (the unit that holds the session that is next: where the learner
stands in the plan, not the unit of the session opened last) over "3 de 56 sesiones", a pace line (with a target: "Vas al día" /
"2 días atrás"; without: "A tu ritmo"; beside it "faltan 40 días", "falta 1 día", "hoy es la fecha" or "fecha
pasada", as the week path's chip says it), the days with study on one line ("12 días con estudio · volviste 2
veces", from `app.days`; the returns only while they fit beside the count: the line has 216 px, 224 with the row)
and, behind the plan or past its date, an accent-tint row: "Epu'ã ha
eñepyrũjey" over "Levantate y empezá de nuevo." with the button "Rearmar mi plan" (→ the goal screen at step 3, which
closes back to Progreso; GoalPlan on the canvas). The same row in the plan tint (`#E8ECFB`), with the same button,
shows where the learner is on time and the level grew after the plan was made (`app.status.grown`): there is a
date, the new sessions end past the days kept for the level exam, and the plan's own sessions do not. It says
which units arrived, "Se abrió la unidad 8." over "Tu plan todavía no la cuenta." ("Se abrieron las unidades 7 y 8."
and "Se abrieron las unidades 5 a 7." over "Tu plan todavía no las cuenta."; a unit that is not complete: "Hay
sesiones nuevas en la unidad 8."); the numbers stay together where the title takes two of its 168 px wide lines,
and the row is then set tighter so that it is no taller. It is never drawn with the accent-tint row: a learner who
is behind keeps that one. The canvas has no such plan, so the row shows in the app only. Where the written path ends in a level written in part (no
written session is left to do, and others are still to be written) the pace chip reads "Al día con lo escrito" and
stands alone: no "Vas al día" against a plan with nothing to ask, no date beside it (it would not fit the line, and a
date gone by is not the learner's lateness), and no "Rearmar mi plan" whatever the date. In a level with nothing
written the chip reads "En preparación" (grey, `#5A6382` on `#EEF0F6`) and stands alone in the same way: no pace,
no date, no plan to make again. On time the five cards fill the screen to the pixel, so while that
row shows the screen makes room for it and nothing is cut at the fold: the hero card draws in (no kicker, the
rosette 88 px, padding 8 px) and the two lines of small print ("Es una guía…" under the bars, "Lo marcás vos…" over
the chips) are left out; every control and number stays. A save from before the app kept the days (`app.days.since`,
the first day on record of a learner the app marked `seenLate`) says since when its count runs, "3 días con estudio
desde el 16/11", while the record is young: for its first 30 days, when the count is far under what the learner did.
That note and the returns never fit the line together, so after those days the line reads as everyone's, returns
and all. The line's accessible name (`role="img"`, as the area rows) leaves nothing out for want of room: it always
says since when such a count runs, the month as a word and the year once it has turned ("3 días con estudio desde el
16 de noviembre. Volviste una vez.", `gnCourse.dayEs`), and carries the returns whenever there are any. "Por área" card: bars for Palabras, Gramática, Lectura, Escucha (right/of summed from
the week tests' `tests[*].areas`; a mini exam asks their questions again and is left out), a 60 % target tick on each, an area under the line in red with a chip
(a bar's accessible name says the count and the side of the line the area stands on, and ends there: "Escucha: 1 de 3, por debajo
de la línea de 60 %", "Lectura: 3 de 3, sobre la línea de 60 %"; like the step under the bars, it promises no count of answers); empty state
before the first week test ("Después de tu primera prueba de la semana vas a ver acá cómo te va en cada área."); "Próximo
paso" card linking to the weakest area (red CTA "Practicar"; its title says where the area stands, "Escucha: 1 de 3, bajo la
línea", and the line under it what will move it: "La próxima prueba de la semana la vuelve a medir. Mientras, practicá." while
a week test is still ahead in what is written, "Practicá con las lecciones de esta área." when none is. It promises no count
of answers: the bars come from the week tests, and a week test is not taken again. A title that does not fit on one line
breaks after its comma, "Gramática: 12 de 24," and "bajo la línea", and never inside the count. "Practicar" opens the lesson
of the session in use, and a week test has none: when the session in use is a week test still to take, the line reads
"Sigue la prueba de la semana: la vuelve a medir." and the button, "A la prueba", leads to that test's own page; a pick left
on a test that has its result leads to the practice of the next day, which it picks), else to the next session, else, with no day left to do,
to a mini exam that is open and not taken yet ("Sigue: Mini examen 1 · 20 preguntas, 20 min", "Abrir" → the Examen
tab); the «lo usé» log (G6 §6, G3 "Lo usé"): "Hoy usé el guaraní", toggle chips for today (familia · trabajo ·
calle · WhatsApp), self-reported, never checked, with the count at the right of the heading (below); footnote "Es una
guía, calculada con tus pruebas de la semana." Designed moment: show the empty state? No: show a sample with week-test
areas from a1u01t (vocab 5/6, grammar 6/8, reading 3/3, listening 1/3 under the line) so the bars and the red chip are designed.
**The level's map** (Progress). The hero card's ñandutí is a button (`aria-haspopup="dialog"`; its name is the
rosette's and ends ". Abrir el mapa del nivel") with a small white tag at its foot, "Mapa" and a chevron. It opens a
sheet, "El mapa del nivel A1" over "8 unidades, una por semana · 56 sesiones" (both counted from the course): the
level's units in a list that scrolls inside the sheet and opens with the learner's unit in view (its card has the
ink edge: the unit of the session that is next). A unit is a card of 96 px: "SEMANA 2" and the unit's title (the
Guarani one when it has one, `lang="gn"`; on one line, set smaller when it is long: 14 px down to 11), a line that
says where it stands ("1 de 6 días sellado · Prueba sin hacer", "2 de 6 días sellados · Prueba sin hacer", "6 de 6
días sellados · Prueba: 15 de 20", "… · Prueba en preparación", or "En preparación" for a unit with nothing
written), and its seven sessions as marks, each 44 px tall: a sealed day (accent ring on the tint: a link, "Semana
1, día 3: <its title>, sellado. Abrilo de nuevo", to that day's Today, whose kicker then reads "DÍA SELLADO"), a
week test taken (the tick: a link to its result), the session that is next (dashed indigo: a link to it), and the
rest, locked (grey) or not written (dashed), which open nothing (`role="img"`, "…, bloqueado", "…, en
preparación"). A sealed day and a test taken are looked at, not picked (`save({ peek })`: see Main), so the map
moves nothing. A mark and a unit take their names from a part of themselves that is not drawn (`aria-labelledby`, a
`<span style="display: none">`): a day's title is Spanish that may quote Guarani, a unit may have a Guarani name,
and an `aria-label` could not say so; there the title stands in the pieces of `C.mixed`, its Guarani in
`<span lang="gn">`. Under the list, "Tocá un día sellado para abrirlo de nuevo." and "Oĩma · Listo"; the scrim and
the system's back close the sheet too. Everything in it is counted from the plan and the course, whatever number of
weeks is written.

**Voz sintética, the one place that explains the voice.** While the sound index names a voice model
(`gnCourse.synthVoice()`: the prototype and the app; a board on its own loads no index and draws none of this), the
header carries a quiet button at its right end, the speaker and «Voz sintética» (44 px, `2px solid #DDE1EC`; the
speaker's wave becomes a cross when the voice is off; its accessible name says which). It opens a sheet: «Voz
sintética»; what it is («Los audios de la app los dice un programa (los modelos MMS, de Meta), no una persona. Todavía
no los revisó ningún hablante nativo.»); a white card «Qué hace mal» with four lines (the nasal vowels: the pairs that
differ only by one stay without audio; the dialogues: one voice, a man's, for both speakers, his a little lower; the
names and numbers in Spanish; and «A veces falla en la sílaba fuerte, en el puso (') después de o, u, y, y en la r al
empezar una palabra.», what `sound/VOICE.md` marks as rendered in part or not); that some words and phrases stay silent
on purpose and wait for a person, where the screens say «todavía no está grabado», and that recordings by native
speakers will replace the voice; in the app, what this phone does with the sound (`gnApp.sound`: «Este iPhone guarda
el sonido de a poco, para usarlo sin conexión: tu unidad, la siguiente y Hablar (cerca de 0,9 MB por unidad). Lo
demás se baja cuando lo abrís.», or, when the browser says the learner saves data, that it comes one unit at a
time, or, with the voice off, that none is fetched); the switch «Usar la voz sintética» (Leer's switch recipe,
`role="switch"`; `save({ voice })`, saved with the progress, on by default: off, the player has no synthetic clip and
every screen shows its written stand-in and says that the voice is off); the credit (MMS-TTS, Meta AI, CC BY-NC 4.0)
with, in the app, a quiet button «Licencias» beside it (44 px); «Oĩma · Listo». The sheet fits both phone sizes
without scrolling (773 px of the 784 it may take): a line added there must make room for itself. «Licencias» turns
the sheet to its second page: the heading «Licencias», the whole of the app's `licenses.txt` in a white box that
scrolls (11 px, `lang="en"`, its paragraphs joined again so that the box wraps them; `gnApp.licences()` reads the
file, which the offline copy holds), and «Tapykue · Volver». One step back from it is the sheet's first page: by
«Volver», by a tap on the scrim, and by the system's back, which presses the scrim (so the scrim's handler steps
back a page before it closes the sheet).
**The «lo usé» log, «Acerca de», and the progress erased.** A chip marks today's entry for its place (`save({ used:
{ w } })`) and a second tap takes it back (`{ w, off: true }`); the day's mission marked on Today is an entry too,
and is taken back on its day's page, the day it was marked (Today's "Deshacer").
`app.used` counts them (`gnCourse.usage`): "esta semana 2 · en total 5" stands at the right of the heading once there
is an entry (the week runs Monday to Sunday). The chips are free again each day and the counts stay, which is what
the week's chips could not do. A save from before the log kept only the week's chips (`exposure`): they are read as
entries of that week, with no day made up for them, so they count in the week and in the total and no chip shows as
today's. On the canvas alone the board keeps a sample log of its own.
Above the tab bar, one row: "Acerca de" at the left (always) and, in the app, the group «Tu progreso» at the right
(named for a screen reader) with "Copiar mi progreso" and "Pegar un progreso". «Acerca de» opens a sheet: "Acerca de
Epu'ã" and under it the build (`gnCourse.build()`: the app's own version line; on the canvas "Epu'ã · lienzo de
diseño"); a white card "Qué hay escrito", counted from the course ("A1 · Acceso: 4 de 8 unidades", a unit being
written when its six days and its week test are, then "En preparación: A2, B1, B2, C1, C2."); "Las lecciones pasaron
dos revisiones y todavía esperan la de un docente nativo. Si ves algo raro, tocá «¿Algo raro? Avisar» en la
explicación de la pregunta."; one sentence on the voice, "Los audios los dice un programa, no una persona.", with the
button "Voz sintética" that opens the sheet above, so nothing is explained twice (where the sound index names no
voice model, as on the canvas alone: "Los audios todavía no están grabados." and no button); the typefaces by the
names they have where the board is drawn, "Tipografías: Nunito y Andika, con licencia SIL Open Font License 1.1." on
the canvas and, in the app, "Tipografías: Nunito y EpuaText (hecha a partir de Andika, de SIL), con licencia SIL Open
Font License 1.1." (the app ships a cut-down Andika under another name, because «Andika» is reserved for SIL's own
files: its licences say so) with, in the app, "Licencias" (a second page like the voice sheet's: the whole
`licenses.txt`, "Tapykue · Volver"); in the app, "Mboguete · Borrar mi progreso" (white, red edge); "Oĩma · Listo".
In the app a sheet that turns to another page (the licences, the question below, and back) gives that page's heading
the focus, as when it opened (gn-app.js: the tapped button is gone, and the focus would lie behind the sheet).
«Borrar mi progreso» erases nothing by itself. It turns the sheet to a page that asks, "¿Borrar tu progreso?", says
what goes ("Se borra todo lo que hiciste en este iPhone: tu plan, los días sellados, las pruebas, el cuaderno de
errores y las palabras que escribiste. La app empieza de nuevo, desde la primera pantalla."; the device's word is the
app's) and offers the progress code first, in a tinted box: "Antes, guardá tu progreso. Es un código de texto: con
él lo recuperás después, acá o en otro teléfono, con «Pegar un progreso»." and "Copiar mi progreso" ("Listo, ya está
copiado. Pegalo en una nota o en un mensaje para vos, así no se pierde."; when the phone will not copy, "No se pudo
copiar solo. Mantené apretado el código, elegí «Seleccionar todo» y después «Copiar»." over the code in a box). Then
"Sí, borrar todo" (white, red) and "Heja · Cancelar" (indigo). Erased (`gnApp.erase()`), the app opens again on the
goal screen's first step as on a first visit, under the shell's notice "Progreso borrado · Si fue sin querer,
todavía podés recuperarlo." with "Deshacer", which stores the progress again to the letter. The voice's switch is a
setting and not progress: turned off, it stays off on the fresh start. The notice comes up where "Sí, borrar todo"
was a moment before, so for 700 ms after the erase it hears no tap: the second tap of a double tap neither closes
the offer nor takes the erasing back. The offer lasts until it is taken, the notice is closed, or something is saved
on the new start, and, unlike a paste's, it is still there when the app is opened again: an erase would leave
nothing behind, and the fresh goal screen is one step from leaving the app, so what was erased is kept in the
phone's storage beside the save (`<key>.erased`) for as long as the offer stands, and cleared with it. Another tab
of the app takes the fresh start at once, on the goal screen's first step, whatever screen it was on (a day's page,
a lesson, a test or a part of the level exam as well): the progress it held is gone, so it saves nothing of it, and
it shows no notice of its own. Something saved on the new start in that tab ends the offer in the tab that erased,
as it would there. A
build that reads a newer build's save erases nothing and says so ("Ahora no se puede borrar: hay una versión más
nueva de la app. Cerrala y abrila de nuevo."), and its "Copiar mi progreso" gives that save whole, as it is stored,
under the form and the measure it names. Where the app was opened again and is still the same build, on a save of
its own form that says more course than it has, the shell's notice offers "Seguir acá" instead, and erasing and
pasting work there with their usual way back (README, "The save says which form it is in"). One step back from the licences and from the
question is the sheet's first page (its button, the scrim, the system's back).

## Row 3 · y 2568 · "Learn, drill, then exam-style"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `Teach.dc.html` | 10 · Teach page | `$Y/Teach.dc.html` ($N/Y2 §5.1) |
| 470 | `Compare.dc.html` | 11 · Compare: ñande and ore | `$Y/Compare.dc.html` ($N/Y2 §5.2) |
| 940 | `Drill.dc.html` | 12 · Drill with explanation | `$Y/Drill.dc.html` ($N/Y2 §5.3) |
| 1410 | `Build.dc.html` | 13 · Build the word | `$Y/Star.dc.html` ($N/Y2 §5.4), data-driven |
| 1880 | `Exam.dc.html` | 14 · Exam-style step | `$Y/Exam.dc.html` ($N/Y2 §5.5) |
| 2350 | `ExamResult.dc.html` | 15 · Exam-style result | moment board: Exam `view="result"` |

Loop rules: $N/Y2 §1.2 transition table, §2 shared look, §3 item mechanics, §9.3 (all of it, incl. the fix list l).
- A day that is not written: Teach, Compare, Build and Words (its scene) draw "En preparación" and a line that names
  the day by its title ("«Hay, está y no hay: oĩ, ndaipóri»: todavía estamos escribiendo esta lección.", "Las palabras
  de «…» todavía se están escribiendo. Volvé pronto."). The title is Spanish that may quote Guarani, so the line is
  drawn in the pieces of `C.mixed`, its Guarani in `<span lang="gn">`, as on the week path. No flow of the prototype
  or the app leads to that state (the engine hands a screen written days only: `C.current`), so
  `tools/smoke-boards.mjs` stands each board once on such a day and stops a line that prints its Guarani as plain text.
- Teach: opened for a review day, which has no points (the day page leads to Compare there, so only a kept link gets
  here): a card with the day's kicker, «Hoy no hay reglas nuevas» as the screen's `<h1>`, a line and "Comparar".
  Otherwise: form h1 in Andika 700 34px with `lang="gn"`; "Cómo se forma" rows (pos stacked above the rule when longer than ~12
  characters); "Ejemplos" with play buttons (the stand-in, or the clip: the card's head then carries the tag «voz sintética»
  at its right end, one tag for the card, while any of its examples has a synthetic clip; an example without one says
  why under itself once tapped: «Este audio todavía no está grabado.», «No se pudo cargar el audio.» or «Apagaste la
  voz sintética: la activás de nuevo en Progreso.», the note of that tap, which stays until another example is
  played. While the unit's sound is on its way the head says «cargando el audio…», the buttons wait, a tapped one
  says «Cargando el audio…» under its example and plays by itself when the file is in) and, per example, an optional "Partes" line: the morphemes as small
  columns (Andika 15/700 over the Spanish gloss 11/700 muted) when the example has `parts`; "¡Atención!" box (gold tint) with
  the watch note and bad ✗ / good ✓ lines. Progress segments sized from the data (2 points + compare = 3). Designed moment:
  a1u01d4 point 1. Next "Siguiente: <next form>" / "Comparar"; the next form is named only when it fits the button
  whole (at 17 px, or 15 for a longer one: `gnCourse.ems`), else the button says "Siguiente" alone.
  A rule looked up (`app.look`, in the prototype and the app: «Ver la regla» under a mistake in the notebook or
  in its review, or a form of the notebook's «Reglas»): the same page, of the day and the form the pointer names,
  outside any lesson. Which page a question leads to is the content's word, not a guess (`gnCourse.ruleOf` reads
  the question's `point`: BRIEF-core §6); a question of a study day that names none opens the day's first page
  under a link that claims no form, «Ver las reglas del día», and the page's own button offers the other one. The header reads "LA REGLA" where it reads "APRENDER", the chip names the week and the day
  ("Semana 1 · Día 5"), and nothing is saved: no step, not the session in use nor its page, not the day as a day
  with study. Its ways on are a text button to the day's other form where the day has two ("La otra forma del día:
  <form>") and "Tapykue · Volver al repaso" or "Tapykue · Volver al cuaderno"; the cross says and does the same, and
  so does the system's back. There is no "Siguiente" and no "Comparar".
- Compare: canvas title says "ñande and ore": its designed moment is a1u01d2 (pronouns: ñande includes the listener, ore
  excludes them) with the check unanswered. Kicker "COMPARAR" (red as in Yaoki); forms with dot/down/up tags; "Pregunta
  rápida" check (re-pickable, records nothing); "A la práctica" → Drill, `save({ prog: { g: 1 } })`. No word is broken
  in two: the check's options share a row only while each fits its button whole (`gnCourse.ems`), else each gets a row,
  and the tick or cross sits on the button's corner (as in Words) and takes no room; a form stays whole beside its tag
  (one line up to 190 px, the tag wrapping in what is left).
- Drill: the header's "PRÁCTICA" is the screen's `<h1>` (a build item's title is a second one, under it). Choice and build items; build items render as morpheme or word tiles (bank 2 columns; slots; for `join: 'word'` the
  slots sit tight with a hairline between, the joined spelling `full` shown in the answer sheet); verdicts "¡Correcto!" /
  "Casi" (+ Guarani from the glossary if verified); sheet head "Por qué cada opción" ("Por qué es esta" on a right choice, below) / "La palabra" / "La oración"; wrong →
  `miss({ src, wrong })` and "Guardado en tu cuaderno de errores. Vuelve mañana."; last → `save({ prog: { g: 2 } })` and
  "Upeigua · Siguiente: decilo vos" into the «Decir» round (below), or "Terminar la práctica" on a day with nothing
  to say. Designed moment: a1u01d4 item 1 answered wrong and explained. The sheet is at most 522 px
  tall: longer reasons scroll inside their white box and the button to go on stays in view under them. Options sit two
  by two only while every option's longest word fits its half-width button with the mark in (`gnCourse.wordEms`).
  A right answer is met by Kaguare, glad (the standing pose with its happy eye and mouth and the sparks, 72 px, a
  result's size; decoration: the verdict is the text), and its sheet shows the reason of the right option alone,
  under "Por qué es esta". A text button in the same box, "Ver por qué las otras no" (44 px), opens the others where
  they were ("Por qué cada opción"): a success is not followed by three crosses, and every reason stays one tap away.
  A wrong answer shows them all, as before. Every sheet ends, in that box, with a quiet "¿Algo raro? Avisar": the
  lessons still wait for a native teacher and the app has nowhere to send a report, so the tap hands the phone a
  short text (`gnCourse.reportText`: the build, the question's id, what was answered, a line left open) through the
  share menu, else the clipboard, else on the screen (`gnCourse.tell`), and says under the button what it did,
  scrolled into view: "Aguyje · Gracias por avisar.", "Copiado. Pegalo en un mensaje para quien te pasó la app y
  contale qué viste.", or "No se pudo copiar. Mandale esto a quien te pasó la app:" over the line to copy. The same
  button stands under the explanation of Review's answer and on each row of Exam's result.
  The «Decir» round follows the last question when the day has phrases to say (`gnCourse.sayings`: up to three of
  the day's own teach examples, each a speaker's own line: no dialogue, no line with its speaker's name in front,
  and no question with its answer after it on the same line; on the review day, one from each of up to three days of
  the week). One phrase at a time: the kicker "Decir · Frase 1 de 3", the heading "Decilo en guaraní, en voz alta",
  the Spanish on a card ("EN CASTELLANO") and "Nadie te escucha: la app no reconoce la voz. Decilo, mirá cómo se dice
  y marcá vos cómo te salió."; "Ver cómo se dice" shows the Guarani on a second card ("ASÍ SE DICE", Andika 22) with
  a speaker ("Escuchar la frase") and asks "¿Cómo te salió?": "Me salió" · "Casi" · "No me salió". Nothing is typed
  and nothing is listened to. A phrase marked "No me salió" comes back once, at the end ("Decir · Una vez más"). The
  last mark saves `{ prog: { g: 2, say: 1 } }` and shows the round's last page: Kaguare glad (72 px), "¡Lo dijiste
  vos!", the count ("3 frases en voz alta: 2 te salieron y una casi."), the phrases with their marks, "Lo marcás vos
  y nadie lo revisa. Si una no te salió, mañana decila de nuevo." and "Terminar la práctica". "Ahora no puedo hablar
  · Saltar" (under "Ver cómo se dice") and the header's cross leave the round undone and the drill done: the day's
  page offers it once more, until the exam-style step is taken (after that the pill stays «por hacer», and the round is
  reached by opening the lesson again). The bar on top counts the questions and the phrases together.
  The questions keep their place while the visit lasts. As it changes, the board writes where it stands in the page's
  memory (`window.__gnDrillPlace`: `{ owner, sid, ids, st }`, which are the Shell's `go` that drew the screen, the
  day, the ids of the day's questions, and the question in front with the option picked or the tiles placed, whether
  it was answered, and the hint and the reasons opened). A drill that opens takes it when the owner, the day and the
  ids are its own and the day's questions are not done (g below 2): after the cross or the system's back, «Seguir
  con la práctica» opens the question that was in front as it was left, so a question answered wrong shows its
  verdict and is not asked, nor its mistake sent, a second time. Nothing of it is saved: after a reload the practice
  starts at its first question. The place ends with the last question, where another day's page opens (Today) or
  another day's drill, and when the ids are not the day's. A day whose questions were done before keeps none, so a
  sealed day opened again starts at question 1 however it was left, and the «Decir» round keeps none either.
  The phrase's speaker follows the one pattern of every clip control (BRIEF-core §6). The card's head carries the tag
  «voz sintética» when the clip is a voice model's, or «cargando el audio…» while its file is on its way: the button
  then waits in `SOUND_WAIT`'s look, says «Cargando el audio…» under the phrase when tapped and plays by itself when
  the file is in (a second tap, a mark or leaving calls that off). A phrase with no clip to play lights up in silence
  for a moment and says why under itself (`gnCourse.soundNote`). The play is free and can be repeated, and nothing
  plays before the learner asks. The board loads `gn-sound.js`; on the canvas alone every phrase is silent.
- Build: the build item showcase, data-driven (first build item of a1u01d4's drill), two tiles placed and the hint open.
- Exam: day set 150 s "EXAMEN · SIN AYUDAS" (the ink band's title, the screen's `<h1>`; the result's score is a second heading under it), "Sin pistas ni glosas. Las respuestas, al final."; week test set 1200 s; clock pill
  `role="timer"`; build items asked as tiles in order (the whole order counts here, not a single starred tile: Guarani words
  are short in tiles); result view: score, "1:48 de 2:30", rows with ✓/✗, the full sentence, explain, and under each row's
  explanation Drill's "¿Algo raro? Avisar" (named for a screen reader by its row, "¿Algo raro en la pregunta 2?
  Avisar", with its own line for what the tap did, brought into view inside the list as Drill and Review bring
  theirs: the last row's lay under the list's fold); "Siguiente"
  leads on. Everything is saved when the exam ends ("Terminar", or the clock at 0), in one moment: the misses to the
  notebook and `save({ prog: { g: 3 } })` (day) or `save({ result })` (test, mini exam). The result page only shows
  it, and goes on showing the exam that was taken while the app's memory moves on: left by its button, by its cross,
  by the system's back, or with the app closed on it, the exam stays taken. Leaving part way is another matter: a
  day's three questions are left at once, but a week test or a mini exam with something answered is twenty questions
  on one clock, and its cross asks first, as the level exam's does: a sheet, "¿Salir de la prueba?" ("¿Salir del
  mini examen?"), "Si salís ahora se pierden tus respuestas: la prueba empieza de nuevo, desde la primera pregunta.
  El reloj sigue mientras decidís.", "Eku'ejey · Seguir con la prueba" and "Salir sin guardar"; its scrim goes on
  with the test. The sheet's last sentence is true at every moment: while the clock waits for the clip of the
  question behind the sheet (below) it is "El reloj espera mientras se carga el audio." instead, and it turns back
  by itself when the wait is over, the sheet no taller or shorter. The system's back presses the cross, so it asks
  too. (On the canvas alone the cross is a link, and the sheet shows in the prototype.) Designed moment: question 2
  of 3 with an option pressed, 1:42.
  The clock counts only the time at the screen, for all three sets. While the page is hidden the seconds left stand
  still and the deadline is set again from them when the page is back; a tick that comes more than 3 seconds late (a
  page frozen with no word of it) gives the gap back, and the clock set back takes the deadline back with it, as
  before. The hold is one mechanism with a reason (`hold(why)`, `release(why)`; the reasons are `'aside'`, here, and
  `'audio'`, for a question whose clip is on its way, below): the clock stands while any reason holds it. On the return the band's note gives its place, until the next
  question, to a polite status line said once, "El reloj esperó mientras no estabas."; the note keeps its room, so
  nothing on the page moves. `used` in a saved result is the time at the screen. With the page in front the clock
  at 0 still ends the run.
  A week test or a mini exam left under way is kept as it stands (`save({ run: { id, ids, a, i, left, p, r } })`, the
  engine's `runs`, under the test's id): at each "Siguiente", with the question the learner goes on to, when the
  page is hidden, with the answer under way, and when a play of a heard question is counted or its line is opened to
  read (`p` and `r`, below). Nothing is kept with nothing answered, for a day's three questions, or
  once the run has ended. Opened again from the test's first page or from the Examen tab, the runner starts on the
  question reached with the answers and the seconds that were left (`app.runs[id]`, which the engine hands over
  only while the run's questions are the ones the test asks), and the band's note gives its place, until the next
  question, to "Seguís donde estabas." The result takes the run away in the same save, so `finish()` does nothing
  for it; "Salir sin guardar" drops it (`save({ run: { id, drop: true } })`), and the cross of a run opened again
  asks first, as it does for any test with something answered. The week test's clock is the engine's
  (`gnCourse.TEST_SECONDS`), the one its first page tells.
  A question that is heard (an item with `audio` lines, `gnCourse.heard`: the week tests' three "Escucha" questions,
  which a mini exam asks again) prints its scene and what it asks, never the line, and has the placement check's
  counted player between the question's card and the replies: the round button "Escuchar el audio", the 22 bars,
  and its line, with the tag "voz sintética" at its end for a voice model's clip. The state of the clip is the
  engine's (`gnCourse.soundState`), asked at every drawing and at every tap, and every word is the engine's or the
  placement check's. With the clip in: "Podés escucharlo dos veces.", "Escuchando…", "Podés escucharlo una vez
  más." with "Ehendujey · Escuchar otra vez" (44 px), "Ya lo escuchaste dos veces." and the round button shut. Each
  play is started by the learner. The replies are shut until the first play has ended, and under them stands
  "Ehendu · Escuchá primero; después elegí."; "Siguiente" still needs an answer. A play is counted as the placement
  counts it: one that the page being hidden cut short is not, one heard out or stopped any other way is. With no
  clip to play (not recorded, the file not loaded, the voice turned off) the line gives the reason and "tocá y leé
  lo que se dice." ("Todavía no está grabado: tocá y leé lo que se dice."), the note under the replies is "Emoñe'ẽ
  · Tocá reproducir y leé lo que se dice; después elegí.", and one tap opens "Transcripción" under the whole reason
  (`gnCourse.soundNote`: "Este audio todavía no está grabado: leé lo que se dice."), each line with its speaker's
  chip and the line `lang="gn"`, and opens the replies with it, brought into view; the silent stand-in then has its
  turn, which counts as a play. That tap opens the line whatever the plays so far: a question heard twice and met
  again without its clip (the test left and opened again with the voice turned off, or with its sound not loaded)
  keeps its round button until the line is open, and the plays stay at two. What was opened stays for that question
  even if the clip arrives later. With the
  clip in and the question not read, a text button under the player, "No puedo escuchar: leer lo que se dice" (44
  px), opens the same without a play and leaves the plays that are left; the line then says "Leé lo que se dice."
  whenever nothing plays. Those two sentences are the only words this player adds to the placement's. A clip that
  is in and will not start (the phone's audio is held elsewhere) says "No se pudo reproducir el audio: así se dice."
  while its silent turn runs, and opens the line, which stays; the clip stays for the plays that are left. While
  the clip of the question on screen is on its way (`'coming'`) the player waits ("Cargando el audio…" beside its
  live line until it is tapped, inside it from then on; the dashed look), the replies stay shut, nothing stands in,
  and nothing starts by itself when the file comes. The clock is then held for its second reason, `'audio'`: the
  timer takes the waiting look and the label "Reloj en pausa: cargando el audio", and the band's status line says
  the same, until the engine says that the clip is in, failed or late (20 s). The leave sheet opened meanwhile does
  not let go of that hold (the replies are shut: the seconds could not be used), and its last sentence says so.
  Nothing else holds the clock: not a tap, not reading, and it runs while a clip plays. `finish()`, the leave
  sheet, "Siguiente" and leaving stop the sound. When the runner opens it asks the state of every heard question
  once, which fetches their sound files: a mini exam's are other units'. A file that could not be fetched then is
  asked for again the next time the runner opens (the engine's rule for every sound file: once more from the next
  screen that wants it). The run keeps the plays and the read marks, one of each for every question: `p`,
  the plays (0 to `gnCourse.RUN_PLAYS`, which is 2), and `r`, a mark ('' not read; 'none', 'failed' or 'off' when
  the line was opened for want of a clip, by the clip's state at that tap; 'read' when the learner chose to read or
  the clip would not start). A page dropped and opened again therefore gives no play back. On the result page the
  row of a heard question shows "Transcripción" and its lines under the question and plays nothing, and its head
  says so when the question was read: "18 · Escucha · sin audio". The saved result keeps the count of those rows:
  the area of the heard questions carries `read`, how many of them have a read mark, beside its `right` and `of`
  (`areas.listening.read`), and only when it is more than none. Third designed moment (the view lever's
  "listening"; no moment board shows it on the canvas): the sample learner's week test on its first heard question,
  4:22 on the clock, the stand-in's turn over, the line open under "Este audio todavía no está grabado: leé lo que
  se dice." and a reply picked. Alone on the canvas no clip is ever in.
  A third set, the mini exams (`set: 'mini1'` or `'mini2'`, from the Examen tab): the band reads "MINI EXAMEN 1", the
  questions are `gnCourse.mini`'s 20 on a 20-minute clock, the result is saved under its own id (`a1m1`) when the
  exam ends, and both ways out of the result page (the cross and "Siguiente") lead back to the Examen tab.
  A question that comes with a text to read (the week test's reading items) is set tighter (text 14 px, question 17 px,
  answers 48 px), so the text, the question and its four answers open in view together.
  Spanish and Guarani are each marked as what they are, by the engine's one rule (`gnCourse.langOf`,
  `gnCourse.tongues`: BRIEF-core §6): the question's box carries the question's language and each of its pieces its
  own (a Guarani word quoted in a Spanish question is `lang="gn"` inside it), each option's label its own (the four
  Spanish meanings of "¿Qué significa…?" are `lang="es"`), a build item's lines before and after the slots theirs,
  and on the result page each row's "Tu respuesta", its sentence piece by piece and "La correcta".

## Row 4 · y 3852 · "Words: sound and letter, the scene, spelling with the Guarani keyboard"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `Sound.dc.html` | 16 · Sound and letter (A1-A2) | moment board: Words `view="sound"` |
| 470 | `Words.dc.html` | 17 · Words in a scene | `$Y/Scene.dc.html` ($N/Y3 §6.1, §8.4) |
| 940 | `WordsSpell.dc.html` | 18 · Words lesson: spelling | moment board: Words `view="spell"` (as `$Y/SceneWrite.dc.html`) |
| 1410 | `Spell.dc.html` | 19 · Spelling pad (part of 18) | `$Y/Write.dc.html` ($N/Y3 §8.3), frame 358×470, radius 24 |

- Words steps: Sonido (A1-A2 days with `words.sound`) → Aprender → Escribir → Examen; step chips at the top right
  ("SONIDO", "APRENDER", …); progress `ks` (learnt), `kw` (written), `k` (done), and four places kept inside a
  step: `kq`, `kc` and `km` (the round that asks the words back: prompts answered, how many of them right, and
  which were missed) and `kn` (the review day's writing: words written again). `save({ prog: { ks: 1 } })`, as the
  scene is left, is also where the engine marks the day `kb` (BRIEF-core §6, Progress): the board sends no `kb`.
- Sonido: the focus title (e.g. "El puso (')"), the letters big (Andika 700 40px tiles), the note, and the pairs as
  listen-and-choose cards: two words side by side with their Spanish, a big play button that plays one of them (stand-in), the
  learner taps which one they heard (✓/✗, no notebook); "Seguir" → Aprender. The two words of a pair are set at one
  size, 22 px or as much less as the longer one needs to stay whole in its tile (never under 15). A pair whose clip is
  a voice model's carries the tag «voz sintética» at the right end of its head («PAR 2 DE 3»). In the prototype and the
  app a pair without a clip shows the word its speaker stands for («Tocá el parlante: te mostramos la palabra.»); with
  every pair so, the step is read («MIRÁ Y ELEGÍ», «…estos pares todavía no tienen audio.», or «…no se pudo cargar
  el audio de estos pares.», or «…apagaste la voz sintética. La activás de nuevo en Progreso.»); with some, it is heard
  and its first line counts them («Un par todavía no tiene audio: ahí te mostramos la palabra.»). While the unit's
  sound is on its way a pair waits: «cargando el audio…» in its head, its speaker in the waiting look; tapped, its
  line says «Cargando el audio…», its word is not shown and its two options stay shut, and its clip plays by itself
  when the file is in. A pair whose word has been shown stays read while the lesson is open. In the scene, a word's
  note («Este audio todavía no está grabado.», or the other two reasons) belongs to that word: it shows on its card
  for every word without a clip once its speaker is tapped, and goes when another word is picked or a clip plays; a
  word tapped while its clip is on its way says «Cargando el audio…» and plays when it is in.
- Aprender: Yaoki's navy sign board (`#1B2440`, 2 columns of chips, M PLUS 17/800, `lang="gn"`, min-height 46 so two-word
  phrases fit); tap a chip → the word card: the word (Andika 700, 40/34/28 px by length), syllables with the stressed one in
  `#C7361E` (from `gnSpell` helpers if present, else omit), the Spanish 13/500, play button, "Partes" tiles (2 columns: piece
  in Andika 22/700, meaning 12/500). The Spanish has a line of its own under the word and the speaker; the tag «voz
  sintética» stands at that line's right end, under the speaker, when the word's clip is a voice model's. Found badge ✓. "Después vas a escribir 3 palabras con letras nuevas: ', ẽ."
  The line under the title is the scene's intro (one line of the content: where we are, then "Tocá cada palabra":
  it promises no picture, the board is words) and a count that is true, "Viste 3 de 7."
- ¿Te acordás? (the round that asks the words back, between the scene and the writing; the scene's button reads
  "Upeigua · Siguiente: ¿te acordás?"). The board stays; the word card gives way to
  a prompt card: the kicker "¿CÓMO SE DICE?", a chip "3 / 7" (`role="img"`, "Palabra 3 de 7"), and a meaning in « »,
  the scene's words one by one in an order dealt by the day (`gnSpell.shuffle`). The learner taps the word on the
  board. Right: its chip turns teal with a tick, the live line says "¡Iporã! ¡Correcto! · <word>", and the next prompt
  comes by itself after 0.9 s. Wrong: the chip tapped shakes once (`gn-shake`) and takes a cross ("No era esta"), the
  right one takes the gold edge, the line says "Casi. Se dice <word>.", and the round waits for "Upeigua · Siguiente"
  (the button reads "Tocá una palabra del tablero", shut, while a prompt waits). Nothing goes to the notebook: it is
  practice, not an exam. A chip is right when it is the word asked for, or another word of the scene that means it
  too: one with the very same meaning, or with the meaning asked among its own (che memby, "mi hijo, mi hija", for
  "mi hijo"; a meaning that is a sentence, "Bien, ¿y vos?", is one meaning); the line then names the word tapped.
  The line under the title counts as it goes ("¿Te acordás? Ahora al revés: leé el significado y tocá la palabra en
  guaraní. Vas 2 de 3.") and at the end says "Recordaste 6 de 7. La que faltó tiene el borde punteado: mirala de
  nuevo." ("Recordaste 5 de 7. Las que faltaron tienen el borde punteado: miralas de nuevo."; "¡Recordaste las 7!"),
  over the scene again, where the words missed keep a dashed gold edge and the button reads "Upeigua · Siguiente:
  escribir". The round's place is saved at every answer (`save({ prog: { kq, kc, km } })`: the prompts answered, how
  many right, and which were missed, a bit for each prompt in the day's order): a lesson left in it opens on the
  prompt it was left at, and one whose round is over opens on its scene with the count, the words missed before the
  lesson was left still marked (a save from before the marks were kept gives the count and speaks of no mark).
  For a screen reader the prompt card comes before the board in the markup (it is drawn under it: `order`), so
  the question is met before the words to choose from, and a line of its own (`role="status"`, the 1-px recipe)
  says each new prompt as it comes, "Palabra 3 de 7: «mi hija»" (a right answer goes on by itself after 0.9 s, and
  nothing else would say it), and the count when the round is over. A day whose scene was done before the round existed (`ks`, `kw` or `k` in its
  progress) is never asked it, and a scene of fewer than two words has none. The moment boards (`view`) show none;
  the Words board on the canvas alone still opens on its designed moment, the scene, and its button leads into the
  round as in the app.
- Escribir: imports `Spell` with a task per `words.spell` word; Next stays shut until written ("Escribí la palabra primero").
  A word typed before is not asked again, except on the review day (día 6): its list is the week's hard words, and it
  asks for them once more ("Después vas a escribir de nuevo 4 palabras de la semana."); once its writing step is done
  it asks for none. The review day keeps its own place, since `typed` cannot (its words are in it already): how many
  it has written again (`save({ prog: { kn } })` with each word), so a review left part way goes on with the words
  that are left. The step's counter ("2 / 4", named "Palabra 2 de 4") counts the words this lesson wrote before the
  visit as well: the saved `kn`, and never more than the words of the list that are no longer asked for. A lesson
  left on its second word of four opens again at "2 / 4" on a study day and on the review day alike (it read
  "1 / 3"). A word typed somewhere else before, in Escribir, is not asked for and not counted: the lesson then counts
  the words it asks for ("1 / 3" from the start).
- Examen: the words check (`words.check`), one exam-format question; then `save({ prog: { k: 1 } })` → Today. Its options
  take as many columns (all in a row, two, or one) as let every label, number and word, stay on one line.
- Spell (the pad; $N/Y3 §8.3 for every detail): props `task` (`{ kind: 'word', w, es }`), `tkey`, `finished({ misses, helped })`,
  `size`. Cells from `gnSpell.cells(w)` (Andika 700); only the hard letters are typed (`gnSpell.hard`), plain letters given;
  passes Copiar / Con pistas / De memoria; keyboard of real buttons from `gnSpell.keys(w, tkey)` (46×44, radius 12, Andika 22/700,
  `aria-label` = `gnSpell.name(k)`); the line under the cells (`aria-live="polite"`) with `gnSpell.note(why, want)`; help after
  2 misses (yellow) and 4 (filled in); buttons Escuchar · Pista · Otra vez (the tag «voz sintética» centred under
  «Escuchar» when the word's clip is a voice model's; «cargando el audio…» in its place, and «Escuchar» in the waiting
  look, while the clip is on its way: tapped, the line says «Cargando el audio…» and the word plays when it is in;
  the dictation that opens the third time, which no tap asked for, simply goes without); the syllable strip if syllables are available.
  Load `./gn-spell.js` in its head. Designed moment: "ñe'ẽ" pass 2, the puso cell typed, ẽ current.

## Row 5 · y 5136 · "Reading, listening, week test, notebook"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `Reading.dc.html` | 20 · Reading | `$Y/Reading.dc.html` ($N/Y3 §6.4, §8.5) |
| 470 | `Listening.dc.html` | 21 · Listening | `$Y/Listening.dc.html` ($N/Y3 §6.5, §8.5) |
| 940 | `WeekTest.dc.html` | 22 · Week test | `$Y/WeekTest.dc.html` ($N/Y3 §6.6, §8.6) |
| 1410 | `Notebook.dc.html` | 23 · Mistake notebook | `$Y/Notebook.dc.html` ($N/Y3 §6.7, §8.6) |
| 1880 | `Review.dc.html` | 24 · Notebook review | `$Y/Review.dc.html` ($N/Y3 §6.8, §8.6) |

- Reading: passage Andika 16, lh 1.7, `lang="gn"`; tap a word for its Spanish (practice only); advisory stopwatch; strategy
  box "Pista · solo en la práctica"; clue marked after answering; verdict sheet with reasons. Designed moment: a1u01d6's
  reading (the review day), unanswered, clock running. The stopwatch counts the time at the screen: it stands still
  while the page is hidden and when a tick comes more than three seconds late (the guard the exam-style runner
  has), and goes on from what it shows. Nothing depends on it and nothing of it is saved. A word that can be tapped is a box of its own in its line, and
  a line may break at a box's edge, so the signs that touch it go with it in a group that does not break: the stop,
  comma or colon after it and an opening ¿ or « before it (only where a space or the passage's end is on their other
  side; a hyphen or a colon between two words stays put). Without that the timetable of unit 5 day 3 showed
  «mbo'ehao» and, a line below, its stop alone; `check/platform-test.js` now fails on a closing sign that starts a
  line without its word, on any screen.
- Listening: play → answers unlock; "Repetir"; "Más despacio" (a recorded slow take; disabled when missing, with what
  is true under it: "Todavía no hay versión lenta" where the lesson's clip plays and has no slower take, "Todavía no
  está grabado" where the lesson has no clip, "Cargando…", "No se pudo cargar", "La voz está apagada"). The player
  follows the clip's state: on its way, the play button waits and the status line says «Cargando el audio…», no
  transcript opens and the answers stay shut («Escuchá primero…»), and a tap is kept: the clip plays by itself when
  the file is in; not loaded, or the voice off, the status line says so («No se pudo cargar el audio: se reproduce en
  silencio.») and the first tap opens the transcript under «No se pudo cargar el audio: leé lo que se dice.»; once the
  transcript has opened the lesson stays read; nothing printed until answered ("No hay nada escrito hasta que respondas, como en el examen."); after: the
  script with speaker tags (Narrador / Mujer / Hombre) and "Ver traducción"; stand-in highlights each line as it "plays".
  Designed moment: a1u01d1's listening, played once, an answer picked. The status line under the waveform names the line
  and its speaker while it plays («Línea 2 de 5 · Mujer», «Respuesta 1 de 3 · Hombre»): with a clip it keeps time by
  the clip's own cues (`gnSound.cues`, `gnCourse.cueLine`), with the stand-in by the lines' lengths. The tag «voz
  sintética» stands at that line's right end when the clip is a voice model's.
- WeekTest: intro ("Prueba de la semana", 20 preguntas, one 20-minute clock, "Por área" counts, "Empezar la prueba" → Exam set
  'test'; with the test left under way, `app.runs[sid]`, the button reads "Eku'ejey · Seguir con la prueba" and one
  line over it says where the test stands, reckoned from the run: "Vas por la pregunta 6 de 20 y te quedan 14:26.";
  over that line, or over the button alone, one muted line of 13 px, centred and balanced on two rows, says what is
  heard before the clock starts. It counts the test's questions that are heard (`gnCourse.heard`) and asks
  `gnCourse.soundState` where the clip of each stands, at every drawing of the intro and never on the result: "3
  preguntas se escuchan. Si no podés escuchar ahora, las leés." counts those whose clip is in or on its way ("1
  pregunta se escucha. Si no podés escuchar ahora, la leés." for one); when none has a clip to play, the reason in
  the engine's opening words (`gnCourse.soundWhy`: the voice turned off first, then a file that could not be
  loaded, then nothing recorded) and that they are read: "Apagaste la voz sintética: las 3 preguntas de escucha se
  leen.", "No se pudo cargar el audio: las 3 preguntas de escucha se leen.", "Todavía no está grabado: las 3
  preguntas de escucha se leen." ("la pregunta de escucha se lee." for one). A test with no such question has no
  line. On the canvas nothing is recorded, so the intro's designed moment shows the last of these.)
  and result (score 56px, the result's `<h1>`: for a screen reader it says what it is, "Prueba de la semana: 16 de 20",
  the words clipped to 1 px and the drawn "/ 20" hidden from it; the praise stamp by share ≥ 0.8 / ≥ 0.6 / else with Spanish "¡Excelente!" / "¡Muy bien!" /
  "Seguí practicando" and the Guarani accent from the glossary, bars per area with "Punto débil", "6 errores fueron a tu
  cuaderno", "Ver errores", "A la semana 2"). Designed moment: the result of a1u01t, 16/20 with Escucha weak. A bar
  whose area carries `read` in the result says so after its score, in muted 12 px on the bar's own line: "Escucha
  3 / 3 · sin audio" when every question of the area was read, "Escucha 1 / 3 · 2 sin audio" otherwise, and the
  bar's name for a screen reader says the same ("Escucha: 1 de 3, 2 sin audio, punto débil"). A result with no such
  number, as every result saved before it, shows the score alone; the designed moment has none. The
  onward button names the next week only when this week is whole and the next session due is in another week; a test
  taken early, or the test of the last written week, reads "Tapykue · Volver" and leads back to its own week.
  When the result leaves the unit whole (`progress.units[n].full`: its six days sealed and this test taken), the pink
  strip that says how far the week is ("Semana 1: 2 de 7 sellos.") gives way to a white card in its place: the
  level's ñandutí at 72 px, the unit's petal coming in over the others (`gn-fade`; named "Ñandutí del nivel A1:
  1 de 8 unidades"), the kicker "UNIDAD 1 DE 8 · COMPLETA", "¡Tejiste el pétalo 1 de 8!" ("¡Tejiste el último
  pétalo!" when it is the level's last), "¡Semana 1 completa! 7 de 7 sellos." and a text button, "Ver lo que ya
  sabés" (44 px). The petal is the unit's own: its place among the units that are whole, so an earlier unit's result
  opened again later still weaves its own petal, the ñandutí showing them all. The card is 98 px, no taller than the
  room the strip left: with a weak area's chip and the line about the notebook the result still fits, 15 px to
  spare, and nothing lies under a fold. The button opens a sheet: the ñandutí at 128 px, the kicker and the heading
  again, a white card "YA SABÉS" with the titles of the unit's five study days (in the pieces of `C.mixed`), each
  with a teal tick, "Cada unidad que terminás le suma un pétalo al ñandutí de tu nivel A1." and "Oĩma · Listo". Every
  number is the course's and the progress's. A test taken early keeps the strip. Two things follow the result
  itself. Under the 60 % line (the stamp "Seguí practicando") nothing says «ya sabés»: the button reads "Ver lo que
  viste" and the sheet's card is headed "EN ESTA UNIDAD VISTE". And with two weak areas or more their chips leave the
  card no room (the line about the notebook went wholly under the list's fold): the unit is then told in the
  strip's own size, a pink strip with the ñandutí at 34 px and one line, "¡Unidad 1 completa! Tejiste el pétalo 1 de
  8.", and there is no sheet; the result is then exactly as tall as with the plain strip of a week still open. (The
  canvas's designed moment has its unit whole and one weak area, so the board alone shows the card.)
- Notebook: "Cuaderno de errores": "Para repasar hoy" count + "Repasar ahora"; the track (mañana · en 3 días · en 1 semana ·
  ¡aprendido!); rows with the quote (grapheme-safe `C.cut`, ~32 characters), "Elegiste: …" → ✓ "…", the due label; caught-up
  state. Designed moment: 3 mistakes from a1u01d2-d3 (one due today). The count is today's sitting (`gnCourse.sitting`:
  a third of the plan's minutes a day, the oldest due first); with more waiting it says so ("Hay 45 esperando. Hoy van
  las 16 más viejas; las otras 29 quedan para los próximos días."; with one left of the sitting, "Hoy va la más
  vieja"), those rows read "en espera", and once the day's
  sitting is done the card says "listo por hoy · Quedan 29 para los próximos días." with a quiet "Repasar 16 más". A row
  that is due keeps "Elegiste: …" and holds the right answer back ("→ la respuesta, al repasar") until it is reviewed.
  Each piece of a row's quote carries its own `lang`, worked out on the whole question before it is cut: a line's own
  language, Guarani inside « » on a Spanish line, and the words that can only be Guarani (`gnCourse.mixed`). The
  rule is the engine's (`gnCourse.langOf`, `gnCourse.tongues`: BRIEF-core §6), the same in the review and in the
  exam-style runner.
  Three segments under the title (`role="group"`, "Qué ver en el cuaderno"; three buttons of 44 px with
  `aria-pressed`): **Errores** (all of the above; the notebook opens on it), **Mis palabras** and **Reglas**. The
  screen's `<h1>` follows the segment ("Cuaderno de errores", "Mis palabras", "Reglas"). The two new ones are a
  place to look things up: they show what the learner's sealed days taught, a week at a time, read from the course
  data that is loaded already and nothing else. A bar under the segments names the week ("SEMANA 2" over the unit's
  title, `aria-live="polite"`; the title on one line, set smaller when long) between two 44-px arrows that step
  through the weeks that have a sealed day ("Semana anterior: semana 1", or "No hay semana anterior con días
  sellados", `disabled`); it opens on the last such week. Under it, a card for each sealed day:
  in Mis palabras, "DÍA 1 · <the scene's title>" and the scene's words (each word once in the week: the review day
  repeats none): a 44-px speaker, the word (Andika 700 17 px, `lang="gn"`), its meaning, and its note where the
  course has one (in the pieces of `C.mixed`). The speaker is named by what stands on the screen, "Escuchar" and
  the word beside it (`aria-labelledby`: a part kept out of the drawing that says "Escuchar", and the word's own
  element, which carries `lang="gn"`; an `aria-label` would hold the Guarani word inside a Spanish attribute). The
  list of a week is read from its top: another week, or the other segment, does not open where the list before it
  was left. The speaker follows the one pattern of the clips
  (BRIEF-core §6): the day's head carries the tag «voz sintética» while any of its words has a synthetic clip, or
  «cargando el audio…» while the week's sound file is on its way (the speakers then wear the waiting look; a tapped
  one says «Cargando el audio…» under its word and plays by itself when the file is in); a word without a clip
  lights up for the time its reading takes and says why under itself («Este audio todavía no está grabado.», «No se
  pudo cargar el audio.», «Apagaste la voz sintética: la activás de nuevo en Progreso.»), the note of that tap, which
  goes with the next one. In Reglas, "DÍA 3 · <the day's title>" and a link for each form of the day (the form in
  Andika 700 16 px, `lang="gn"`, over its gloss): it opens the teach screen on that page as a rule looked up
  (`save({ look: { sid, tp, from: 'Notebook' } })`: see Teach), which leads back to this segment and this week. With
  no sealed day yet the segment says what will be there ("Cuando selles un día, sus palabras aparecen acá: cada una
  con su significado y su audio."). In Errores, a row whose question came from a rule page (`gnCourse.ruleOf`: the
  page the content names for the question) ends with a link, "Ver la regla" (44 px tall; for a screen reader its
  text goes on, kept in a 1-px box, with ": " and the form in `lang="gn"`), to that page; a question of a study day
  that names no page gets "Ver las reglas del día", the day's first page, with no form claimed.
- Review: the header's "REPASO" is the screen's `<h1>`. One due item at a time (choice / build asked in order / spell typed with a small pad), verdict, the track note
  ("Ahora en 3 días. Si acertás: en 1 semana."), summary; under an answer's explanation, Drill's "¿Algo raro?
  Avisar" (its text names the question by its id in the lesson and the option by the number the lesson gives it,
  whatever place it had here). Designed moment: item 1 of 2 answered right. It asks today's
  sitting (or one more, when today's is done). Inside the prototype and the app a choice's options come in another
  order than the lesson's, and the right answer's place is set by rule: never the place the lesson gave it and, with
  three options or more, never the place it had at the question's last turn on the track. The track's steps (1, 3
  and 7 days) are all odd, so the answer takes two of the other places in turn, one on even days and one on odd days
  (which two, by the item): one, three or seven days later it stands elsewhere. A review made late by an odd number
  of days finds it where it was (nothing is kept of where an answer stood). The rest are dealt by `gnSpell.shuffle`,
  seeded by the item and the day, and the buttons are numbered as shown. An item whose audio numbers its replies
  keeps its order, and so does the canvas board. The header's cross leaves for the
  screen the review was opened from (`app.opener`: the notebook, the week path's row or the day's row; the notebook
  on the canvas). The
  summary's button is "Eku'ejey · Seguir con el día 4" (the next session of the plan; "Seguir con la prueba" for a week
  test), with "Tapykue · Volver al cuaderno" as a text link under it, and it says what still waits ("Quedan 12 para los
  próximos días."). A listening item's play card («Ehendu · Escuchar») follows the clip's state as Listening's
  player does (waiting with «Cargando el audio…» and the options shut, the clip playing by itself when the file is in;
  «No se pudo cargar el audio: tocá y leé lo que se dice.»; an item read stays read) and carries the tag «voz sintética» at the right
  end of its title when the clip is a voice model's, and while the clip plays its note names who is speaking, by the
  clip's cues («Sonando… Línea 2 de 5 · Hombre»: two items can only be answered by knowing it): the name stands beside
  the note, outside its live region.
  The verdict of a question that came from a rule page ends with a link, "Ver la regla: <form>" (44 px tall, the
  form `lang="gn"`; "Ver las reglas del día" where the content does not say which of its day's forms the question
  drills): the teach screen on that page (`save({ look: { sid, tp, from: 'Review' } })`), from which
  "Volver al repaso", the cross and the system's back lead to the review as it was left: the same question,
  answered, its verdict on show, and the review's own door (`app.opener`) still the one it was opened by. A words
  question has no such page and offers none. The question, each option and the verdict's lines carry their own
  `lang` by the engine's rule (`gnCourse.langOf`, `gnCourse.tongues`).

## Row 6 · y 6420 · "Level exam: five parts, from the briefing to the constancia"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `ExamTab.dc.html` | 25 · Level exam tab | `$Y/Mock.dc.html` ($N/Y3 §6.9, §8.7) |
| 470 | `LevelExam.dc.html` | 26 · Briefing | `$Y/MockRun.dc.html` ($N/Y3 §6.10) + G6 §4 |
| 940 | `ExamReading.dc.html` | 27 · Part 1: reading | moment board: LevelExam `view="reading"` |
| 1410 | `ExamListening.dc.html` | 28 · Part 2: listening, after the sound check | moment board: `view="listening"` |
| 1880 | `ExamMediation.dc.html` | 29 · Part 3: mediation | moment board: `view="mediation"` |
| 2350 | `ExamSpeaking.dc.html` | 30 · Part 5: speak, then rate yourself | moment board: `view="speaking"` |
| 2820 | `ExamFull.dc.html` | 31 · Result: Apto and the constancia | moment board: `view="result"` |

- ExamTab: under the title, "Cada nivel termina con un examen de cinco partes. Antes, dos mini exámenes repasan con
  reloj lo que ya hiciste." (a mini exam is week-test questions on a clock: it does not show the level exam's format,
  and the line does not say so); "Examen de nivel · A1" card: "5 partes · hasta 55 min · podés hacerlo en varios días"; the five parts listed with
  what each takes and how they are scored ("la app corrige" / "te evaluás con una guía" / "o tu docente"). The times
  are the engine's reckoning from the exam file and the clips (`gnCourse.examTimes`, the same one the exam's briefing
  shows): a part on a clock says its limit ("hasta 25 min", "hasta 10 min", "hasta 15 min"); the listening part, with
  its clips in, the time its audios take ("2 audios · cerca de 1 min" in the app with the recorded clips, "2 audios ·
  unos 2 min" alone on the canvas, where the stand-in's pace is reckoned), with its clips on their way "2 audios ·
  cargando el audio…" and no sum on the card, and with no clips its own clock ("hasta 20 min", the sum then "hasta
  75 min"); the oral part what its task allows ("hasta 1 min"); the card's line is their sum rounded up to 5 minutes.
  In each row the number is drawn large between its words. Under the rows, while the level's last unit is not
  written: "Lo ideal: después de la unidad 8." in bold, then "Hoy hay 5 escritas. Lo entregado queda guardado." (with five written)
  (units counted as Progreso counts them); with the level written to its end: "Lo ideal: en la última semana,
  después de la unidad 8. Lo entregado queda guardado." A sitting put aside shows "EN CURSO", five segments, "3 de
  5 partes entregadas. Seguí hasta el domingo 13 de diciembre." and "Seguir con la parte 4"; with a first part left
  under way and nothing handed in yet the line is "Todavía no entregaste ninguna parte. Seguí hasta el …" and the
  button "Seguir con la parte 1". Two mini-exams, each
  made of the week tests of its half of the level (`gnCourse.minis`): not written yet, "20 min · mejor después de la
  unidad 8" and the chip "En preparación"; written but behind a week test still to take, "20 preguntas · 20 min" and the
  chip "Después de la semana 4"; open, "20 preguntas de las semanas 1 a 4 · 20 min" and the button "Empezar" (→ Exam,
  `save({ set: 'mini1' })`); taken, "Último resultado: 18 de 20 · martes 10 de noviembre" and "Otra vez"; left under
  way (`app.runs[id]`), "Vas por la pregunta 6 de 20 y te quedan 14:26." and the button "Seguir", blue as "Empezar"
  is, whether or not the mini exam was taken before; last result if any; a line: "Es una constancia de la app, no un certificado oficial.
  En Paraguay no hay hoy un examen oficial de guaraní por niveles." Taken state shows "Apto · autoevaluado".
- LevelExam (one component, every view): briefing (under the title "Hasta 55 minutos, en una sesión o en varias.", the sum of
  what the parts take; the five pruebas, each with what it takes as the exam tab says it, "hasta 25 min", "cerca de 1 min" over
  "2 audios, dos veces", "hasta 1 min" over "1 tarea"; two groups C and P, the rule: "Apto con 60 % en cada grupo y
  ninguna parte por debajo de 40 %", sittings over up to 7 days, "Empezar la parte 1"); reading paper (one clock for the part,
  "Pregunta 3 de 3", answer sheet with ovals, "Marcar para revisar", "Entregar"); break and sound check ("Pausa", "Prueba de
  sonido" with the stand-in); listening (paced by the audio, played twice at A1, "Tiempo para responder"); mediation (a Guarani
  notice → "¿Qué 3 datos le pasarías a tu vecina, en castellano?" key-point picking, auto-scored); writing (a form + a 20-30 word
  message, then self-rating against three sample answers below / at / above the level, rubric 0-3 per criterion: cumplimiento,
  coherencia, alcance, corrección); speaking (record yourself: the mic button with simulated states on the canvas, "Escuchate",
  then rate with the same rubric + fluidez and inteligibilidad; "Volvés a evaluarte en 48 horas y queda la nota más baja.");
  result (two group bars C and P with the 60 % line, each part's percentage, "Apto · autoevaluado" in the accent rosette stamp,
  or "Constancia de comprensión" when only group C passes; "Pedir corrección a un docente" (export) and "Ver respuestas").
  Content: `window.__gnExtra['exam-a1']` from `gn-extra.js`. Save the result with `save({ exam: { level, parts, apto, mode, at } })`
  computed by `C.examResult`. Where the listening part's clips are a voice model's, the tag «voz sintética» stands in
  the pause before it, at the right end of «LA PARTE QUE SIGUE», and in the part itself in the audio's card, between
  the waveform and the speaker mark. The part's audio is asked of the engine over all its clips (`p2State`): while
  their sound file is on its way the pause waits: «cargando el audio…» in that head, the sound check and «Empezar la
  parte 2» in the waiting look (the button `aria-disabled`), «Cargando el audio…» in the line of each, and a tap on
  either starts nothing, then or later (an exam's part begins at the learner's tap; the pause's own clock is a rest,
  not a deadline); the part's clock does not run before the part begins. With a clip missing, not loaded, or the
  voice off, the whole part is read from its transcript (as when nothing is recorded), and the pause, the band and
  the transcript's note say which («No se pudo cargar el audio», «Apagaste la voz sintética»); the result and the
  teacher's text say that the recordings are being made only where the sound index has no file for the exam.
  A part on a clock of its own (reading, mediation, writing in its `write` stage, and listening read from its
  transcript) counts only the time at the screen. When the page is hidden, or a tick comes more than 3 seconds late,
  the milliseconds left are kept (`holdPart`) and the pause sheet the listening part already had comes up with that
  pause's own words: "En pausa", "La parte se detuvo porque la app se interrumpió. Cuando sigas, continúa desde donde
  estaba.", "Seguir" and "Salir del examen". For these parts it stands on an ink ground that covers the paper (a
  pause gives no reading time) and is named "Parte N en pausa"; over the listening part with audio the ground stays
  translucent and the name "Escucha en pausa". "Seguir" sets the deadline again from what was left (`releasePart`).
  The sheet has no scrim and the system's back leaves it up: it asks for an answer. It never opens over a sheet that
  is asking something (the reading's answer sheet, the hand-in sheet, the quit sheet): there the clock waits while
  the page is hidden and goes on when it is back, so "El reloj sigue mientras decidís." stays true at the screen.
  With the page in front a part's time runs out as before and the part is handed in as it was. The briefing's line on
  time reads "Cada parte tiene su reloj; si la app se interrumpe, espera. En la escucha manda el audio." (the last
  sentence only where the listening part will be heard).
  The part under way is kept as it stands (`saveDraft`, which saves the sitting as a hand-in does, with nothing
  added to `done` or `parts`): on each answer, datum or criterion picked, when the writing box loses the focus,
  when the page is hidden, and when the message is handed in. A part on its own clock keeps the seconds used so far
  in `used.Pn`; the listening part heard keeps its answers and is heard again from its first audio. Opened again
  (the tab's "Seguir con la parte N", then the briefing's, which says "Lo que hiciste quedó guardado." while nothing
  is handed in), the part shows what was picked or written, its clock starts from what was left, and a line between
  the band and the paper says "Seguís con el tiempo que te quedaba." (a `role="status"` element that is always
  there) until the learner moves on to another question or writes. Part 4 whose message is handed in opens on its
  rating, never on the box again (the hand-in sheet says "Después de entregar, no podés cambiar el texto.", and
  the rating shows the model answers): `handInWriting` writes `p4In: true` into the sitting, a key the shell checks
  (`EXAM_FIELDS`), which the sitting carries until part 4 is in `done`, and `startPart` goes to the rating whenever
  it is set; a sitting kept before that mark existed says the same by a criterion already rated or by its time
  used up. "Salir" from the quit sheet gives the part up (`dropDraft`), as that sheet
  says: with parts handed in the sitting is saved without what the part under way held, and with none the sitting
  is dropped through the engine's save (`save({ exam: { level, drop: true } })`), which puts the last finished
  result back on the card when the sitting carried one. "Salir del examen" on the pause sheet is another thing
  (`pausedOut`): that sheet's one sentence says that the part goes on from where it was, so this way out keeps the
  part as it stands (`saveDraft`), as closing the app there does, and the tab offers "Seguir con la parte N". A
  practice attempt after an Apto keeps nothing, as before: there, and only there, this way out takes the mark
  `again` off the last result, as the quit sheet's does (after a part was kept that save would put the result
  back over the sitting).

## Row 7 · y 7704 · "Read, type, speak: the suite inside the app"

| x | File | Canvas title | Model |
|---|---|---|---|
| 0 | `Leer.dc.html` | 32 · Read: hold a word (play this one) | Reader canvas `Main.dc.html` ($N/Y4 §2.2, §6.3) |
| 470 | `LeerHeld.dc.html` | 33 · Read: while holding a word | moment board: Leer `demo="<phrase index>"` |
| 940 | `LeerSettings.dc.html` | 34 · Read: what a hold shows | moment board: Leer `view="settings"` |
| 1410 | `Escribir.dc.html` | 35 · Type: catch the words before they reach Kaguare (Ehai · Escribir) | Yaoki Typing ($N/Y4 §3, §6.4) |
| 1880 | `EscribirFall.dc.html` | 36 · Type: Kaguare falls and gets up | moment board: Escribir `demo="fall"` |
| 2350 | `Hablar.dc.html` | 37 · Speak: hear and pick (Eñe'ẽ · Hablá) | Yaoki Speaking Falling ($N/Y4 §4, §6.5, judge 1) |
| 2820 | `HablarCompare.dc.html` | 38 · Speak: repeat and compare | moment board: Hablar `demo="compare"` (judge 3) |

- Leer: brand `<span lang="gn">Emoñe'ẽ</span> · Leer` (glossary). Hold-to-reveal exactly as the Reader canvas
  (pointer down/move/up, the lens above the finger, the dotted trail, looked-up chips by root, the finger disc in the demo);
  the lens rows: the phrase (Andika 700 26px), "Partes" (morphemes over Spanish glosses; roots ink, affixes muted), "Significado",
  "Gramática" pattern row (`#E8ECFB`, tag "Gramática"), "Nota". Settings sheet with the four switches (Partes de la palabra,
  Significado, Gramática, Pronunciación) and the promise box "No se muestra la traducción de la oración entera. Ves las piezas
  y armás la oración vos." Text from `window.__gnExtra.reader` (`gn-extra.js`).
- Escribir: the phone typing game ($N/Y4 §6.4 for every detail): an `<h1>` for screen readers only ("Ehai · Escribir", not drawn: the round has no title), HUD, the route stage with Kaguare at the left and word cards
  coming from the right, the info line (Guarani + Spanish), the in-app keyboard ("Teclado común" with the Guarani row
  ã ẽ ĩ õ ũ ỹ g̃ '), named near misses via `gnSpell`, the fall (Kaguare is knocked over, the stars, "Vuelve después de 2
  tarjetas") and the rise (he gets up on his hind legs: "¡Opu'ã! · ¡Se levantó!"), the clean-run chip with the rosette. Words: the A1 unit 1 words.
  The round's X opens the pause ("Pausa": "Eku'ejey · Continuar", "Salir de la ronda"), a sheet with no scrim; its
  "Continuar" carries `data-gn-back="sheet"`, so in the app the system's back pauses the round and, pressed again,
  goes on with it (BRIEF-core §2). Hablar's pause is the same.
- Hablar: no speech recognition (phones do not recognise Guarani): judge 1 "Escuchá y elegí" (a clip plays, two or three
  falling things carry the word and its minimal-pair partners, tap the right one) and judge 3 "Repetí y compará" (record, then
  Modelo / Vos strips and "¿Sonó igual?" Igual · Casi · Otra vez). The canvas grants no microphone: a "Simular toma" button
  cycles the states. Pairs: only verified ones (`window.__gnExtra.speaking.pairs`). The round's X is a round floating
  button over the game (no header recipe, no negative margin): it carries `data-gn-back="screen"`, which is how the
  app's back finds it and opens the pause, as a tap does. The status line is drawn in pieces
  (`C.mixed`): a hint that names a Guarani letter («la tilde nasal (ã)») carries it in `lang="gn"`. While the card in
  play has a synthetic clip, the tag «voz sintética» stands at the right end of the dock's second line (the line that
  says what is sounding), and under «Modelo» in the comparison; a card without a clip shows its word («La palabra ·»)
  and no tag. In the prototype and the app the menu's note says what is true of the audio: none at all («…cada botón
  de sonido se ilumina sin sonar.»), or «Los audios los dice una voz sintética. Todavía no tienen audio 4 de los 8
  pares: ahí se muestra la palabra.» (a pair with one silent word is counted apart: «…ni una de las dos palabras de
  otro par…»; that word's card shows the word, the other one sounds), or «Cargando el audio…», or «No se pudo cargar
  el audio: cada botón de sonido se ilumina sin sonar y se muestra la palabra.», or «Apagaste la voz sintética: … La
  activás de nuevo en Progreso.» While the game's sound file is on its way «Escuchá y elegí» holds: the first pair
  stays at the top, nothing falls, no hint is raised, a tap on a card counts for nothing, the dock says «Cargando el
  audio…» and «La ronda espera: nada cae mientras tanto», its big button in the waiting look; the round goes on by
  itself when the file is in, since it plays each word itself. In «Repetí y compará» the round goes on (the sign is
  read) and «Escuchar» waits: tapped, the dock says «Cargando el audio…», nothing stands in and nothing is counted as
  help, and the model does not play by itself later. A card shown written stays so for the round. The comparison's
  «Modelo» strip plays the model's clip; where there is none its row says why («Todavía no está grabado», «Cargando
  el audio…», «No se pudo cargar el audio», «Apagaste la voz sintética»).

## Row 8 · y 8988 · "Kaguare: mascot, icon and the ñandutí rule"

| x | File | Frame | Canvas title | Model |
|---|---|---|---|---|
| 0 | `Mascot.dc.html` | 1440×480 | 39 · Kaguare's moments | Mascot canvas `Mascot.dc.html` |
| 1520 | `Icon.dc.html` | 1120×640 | 40 · App icon on a Home Screen | Mascot canvas `Icon.dc.html` + `HomeScreen.dc.html` |
| 2720 | `Rules.dc.html` | 720×560 | 41 · Colours and the ñandutí rule | Mascot canvas `Rules.dc.html` |

(Not phone boards: no radius 44; `is_interactive` only if something works.)
