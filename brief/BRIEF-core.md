# Design brief, part 1: how every artboard is built

This part is fixed. Part 2 (BRIEF-design.md) gives the name, the look, the words and each board's spec.
The Guarani app is a sibling of the user's Yaoki suite: it copies Yaoki's structure, wiring, component recipes and
exact numbers, and changes the language, the colour accent, the mascot and the content. When in doubt, open the Yaoki
board named in your spec and do what it does.

## 1. Where things are

- Canvas root (the folder holding `project/`): `CANVAS=/tmp/claude-0/-home-user/430b6c9f-00ab-547a-bf2b-cc44a7533d75/scratchpad/canvas`.
  Write your artboards ONLY as `$CANVAS/project/<Name>.dc.html` (ASCII file names: letters, digits, `_`, `.`, `-`).
- Shared files already there (read them, never change them): `project/gn-course.js` (the engine, `window.gnCourse`),
  `project/gn-sound.js` (the player, `window.gnSound`; a board on its own loads no sound file, so there `has()` is
  always false and every sound control uses its silent stand-in; in the prototype and the app A1 units 1 to 7 have
  clips, a synthetic voice's: §6, Sound), `project/gn-course-a1.js` … `gn-course-c2.js` (the level data, built from content).
- Yaoki's boards to copy from: `/tmp/claude-0/-home-user/430b6c9f-00ab-547a-bf2b-cc44a7533d75/scratchpad/ref/Yaoki/yaoki/project/*.dc.html`
  (main app), `.../ref/Yaoki/yaoki-n1/project/*.dc.html` (N1 app), Reader canvas `.../artifact-files/7ec88b87-7732-468d-876e-3ad7ca541b29/project/`,
  Mascot canvas `.../artifact-files/25ff9d90-eba8-42aa-8494-ff9e80353214/project/`, Yaoki Typing and Speaking `.../ref/Yaoki/docs/typing/`, `.../docs/speaking/`.
- Notes about Yaoki and about Guarani: `.../scratchpad/notes/*.md` (Y1 plan & engine, Y2 lesson loop, Y3 skills/tests/review,
  Y4 reader/typing/speaking, Y5 platform & brand; G1 sounds & fonts, G2 grammar, G3 learners, G4 data & licences,
  G5 culture/naming/microcopy, G6 CEFR & level exam, G7 six-level syllabus).
- The Design canvas format: `.../artifact-files/25ff9d90-eba8-42aa-8494-ff9e80353214/artifact-type/reference/format.md` and `.../SKILL.md` beside it.

## 2. The artboard format: rules that fail silently if broken

- Skeleton: `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>…</title><script src="./support.js"></script>`
  then this board's own scripts, then `</head><body><x-dc><helmet>…</helmet> ROOT </x-dc><script type="text/x-dc" data-dc-script data-props='…'>class Component extends DCLogic { … }</script></body></html>`.
  Keep the `<script src="./support.js"></script>` line EXACTLY, first in the head.
- Scripts in the head, in this order, only those the board needs: `./gn-sound.js`, `./gn-course-a1.js`, `./gn-course-a2.js`,
  `./gn-course-b1.js`, `./gn-course-b2.js`, `./gn-course-c1.js`, `./gn-course-c2.js`, `./gn-course.js` (then `./gn-spell.js`,
  `./gn-extra.js`; the prototype board alone also `./gn-sound-index.js`, the list of the sound files that exist). A board that reads
  the course loads ALL six level files, then the engine. A board must load everything it needs to render on its own
  (an imported board too: App imports boards, and each must still open alone).
- Helmet: the font link (section 4, exactly), then `<style>` with `body{margin:0}`, `button{font:inherit;color:inherit;cursor:pointer}`,
  `a{color:#2F4FD0;text-decoration:none}a:hover{color:#1B2440}`, `rt{font-size:9px;font-weight:500;color:#5A6382}`,
  the keyframes the board uses (section 5) and the reduced-motion rule. Nothing else in the helmet; every other style is inline.
- Root: fixed `width: 390px; height: 844px; box-sizing: border-box; overflow: hidden; background: #F4F5F9; color: #1B2440;
  font-family: 'Nunito', 'Avenir Next', sans-serif`; keep the top 50 px and bottom 34 px empty
  for the phone's own bars (no fake status bar, no fake keyboard, no home indicator drawn).
- Holes `{{ a.b }}` are dotted lookups into `renderVals()` ONLY: never `{{ a + b }}`, `{{ !x }}`, `{{ f() }}`, `{{ x ? y : z }}`.
  Compute everything in `renderVals()` and return it by name. Attributes: `x="{{ v }}"` passes the raw value.
- Control flow: `<sc-if value="{{ cond }}" hint-placeholder-val="{{ false }}">…</sc-if>`, `<sc-for list="{{ items }}" as="it" hint-placeholder-count="3">…</sc-for>`;
  ALWAYS set the hint attributes. Per-item handlers and styles are precomputed on each item in `renderVals()`.
- Events: `onClick="{{ fn }}"`, `onPointerDown`, `onInput`, … (JSX camelCase, whole value). No global keydown handlers.
- All UI is `<x-dc>` markup. Never build UI in script (`innerHTML`, `appendChild`, `document.createElement` for UI).
- Close every non-void element; quote every attribute. `class`→`className` and `for`→`htmlFor` are mapped for you.
- `data-props` is single-quoted JSON: escape `&` as `&amp;`, a literal `'` as `&#39;`, `"` inside strings as `\"`.
  Declare every callback/object prop with `{"editor": null}` and always `"$preview":{"width":390,"height":844}`.
  Tweaks are levers, not copy: declare almost none.
- Child boards: `<dc-import name="Keyboard" … hint-size="358px,470px"></dc-import>` (never self-closing, never capitalised tags,
  never a prop called `name`). Props are kebab-case in markup, camelCase in `this.props`.
- Links between boards: `<a href="Today.dc.html" onClick="{{ toToday }}" style="…button look…">`; the `<a>` IS the button
  (a `<button>` inside an `<a>` swallows the click).
- No network except the Google Fonts css2 link; no `<iframe>`, `<object>`, `<embed>`; icons are inline stroke SVG
  (never emoji); decorative SVG `aria-hidden="true"`, meaningful SVG `role="img" aria-label="…"`.
- Accessibility as drawn: real `<button>`, `<a href>`, `<input>` with a `<label>`; `aria-label` on icon-only buttons;
  `aria-pressed` on toggles; `role="dialog" aria-modal="true"` on sheets; touch targets at least 44 px; text contrast 4.5:1
  (3:1 from 24 px). `lang="es"` on the root document; wrap Guarani in `<span lang="gn">` (Guarani text blocks: `lang="gn"` on the container).
- One `<h1>` in every state of a screen, before any other heading: the screen's title as it is drawn (Main's unit title,
  Drill's "PRÁCTICA", the Exam band's title) with `margin: 0` and its own size and weight, or, where the screen draws
  no title (Escribir's round), one kept for screen readers with the 1-px clip recipe of the live regions. The app gives
  it the focus when the screen opens, and names the screen in the page's title.
- The marks the app relies on for the system's back, for an open sheet and for its own notice (gn-app.js, the app's
  Shell), so keep them. They do nothing on the canvas.
  - `data-gn-back="screen"` on the screen's own way back, in every state that has one: the X or the arrow at the top
    left (the 44×44 control of §5), and the round's X of a game, however it is drawn. The system's back presses it, so
    a control that asks first (a pause, «¿Salir del examen?») makes the system's back ask first too. (A screen that
    marks none is read by the recipe's negative left margin, so nothing else on a screen may have one; a state with no
    way back of its own, a tab or a result page, leads to the screen above it.)
  - A sheet is `role="dialog" aria-modal="true"`, and its scrim a `<button>` placed just before that element, which
    closes it: the system's back presses the scrim. The app gives the sheet's heading the focus when it opens, and
    again when a tap turns the sheet to another page and takes its own button away (keep one heading element for the
    sheet, its text following the page). A sheet with no scrim asks for an answer; if one of its buttons is
    what back should mean (a pause's «Continuar»), that button carries `data-gn-back="sheet"`; if none does, back
    leaves the sheet open.
  - `data-gn-note="place"` on a box of the screen that holds no control and may be covered for a while: the app lays
    its notice (a browser that keeps nothing, a paste that can be taken back) exactly over it. The week path marks its
    week card. A screen that marks none gets the notice above its bottom buttons.
  - The goal screen's step bar is named "Paso N de 3", and its way back is a `<button>` while it steps back inside the
    screen and an `<a href>` that names the screen it leads to when it leaves (its first step; its third when it was
    opened on a plan that exists, the door back to the plan: the app then counts the screen one step under the screen
    so named, whatever the step bar says).
- Never use `{{ … }}` inside `<title>` or `<style>`.

## 3. Wiring (copy Yaoki exactly)

- ONE board holds the whole flow: `App.dc.html` keeps one state (`window.gnCourse.fresh()`), builds handlers with
  `window.gnCourse.handlers(() => this.state, (fn) => this.setState(fn))`, and shows one screen at a time:
  `<sc-if value="{{ at.Main }}" hint-placeholder-val="{{ false }}"><div style="animation: gn-in 220ms ease-out"><dc-import name="Main" go="{{ go }}" app="{{ app }}" save="{{ save }}" miss="{{ miss }}" reviewed="{{ reviewed }}" level="{{ level }}" hint-size="390px,844px"></dc-import></div></sc-if>`
  with `app: window.gnCourse.view(state)`.
- Every screen receives the same props: `go(screen)`, `app` (= `gnCourse.view(state)`), `save(patch)`, `miss({src, wrong})`,
  `reviewed(src, right)`, `level(lv)` (switch level). Guard every call: `if (this.props.save) this.props.save(…)`.
- Navigation idiom, identical in every file:
  `const nav = (to) => (e) => { const go = this.props.go; if (go) { e.preventDefault(); go(to); } };`
  On the canvas (no `go`) the link moves Play to that board; inside App, `go()` switches the shared screen.
  A control that does nothing in both worlds: `(e) => { if (this.props.go) e.preventDefault(); }`.
- Designed moment: opened alone, every board shows its most telling state:
  `const app = this.props.app || C.view(SAMPLE)` where SAMPLE is built RELATIVE TO TODAY so it never drifts:
  `const T = C.today(C.now());` and dates from `C.addDays(T, n)`. The shared sample for the plan boards is in part 2
  (with one mistake due today and three days with study, so the tab bars' count, the review row and the last seven
  days are designed).
- Moment boards: a small board that imports a screen with a `view` prop to show another state (as Yaoki's ExamResult
  imports Exam with `view="result"`). Its head loads the same scripts as the imported board.
- `save(patch)` merges; progress (`prog`) only moves forward. See the engine below.
  In the app a change may not be taken: a copy that keeps off a newer build's save, and a tab whose progress another
  tab replaced, end where they stand and open again on what is stored (the app's shell asks `gnApp.takes` before a
  change lands in its memory). So a screen says that something was kept, sealed or handed in from what `app` shows
  after the change, never from the tap alone: the state it draws from is then the saved one.

## 4. Typefaces (both on Google Fonts, both draw every Guarani letter, checked by rendering)

Copy this link EXACTLY into every helmet (it asks Google Fonts for one file per weight holding only the characters the
app uses, which keeps the combining tilde of g̃ and G̃ on its letter; the split default files draw a capital G̃ in a system
serif). It is in `/tmp/claude-0/-home-user/430b6c9f-00ab-547a-bf2b-cc44a7533d75/scratchpad/build/fontlink-html.txt`
(already escaped for an HTML attribute: `&amp;`). Read that file and paste its one line as
`<link href="<the line>" rel="stylesheet">`. Do not edit the character list; never add other font links.
- UI (Spanish and short Guarani labels): `font-family: 'Nunito', 'Avenir Next', sans-serif` with weights 500 (body), 700
  (secondary), 800 (titles, buttons). Nunito replaces Yaoki's M PLUS Rounded 1c (M PLUS misplaces the tilde of g̃).
- Guarani sentences, examples, options, tiles, passages, cells, keys (the role Klee One plays in Yaoki):
  `font-family: 'Andika', 'Nunito', sans-serif`, 400 or 700.
- Characters to expect: a e i o u y · ã ẽ ĩ õ ũ ỹ · á é í ó ú ý · ñ · g̃ (g + U+0303) · the puso ' (U+0027) · mb nd ng nt rr ch;
  Spanish ¿ ¡ ü. Text is NFC; the puso is always U+0027 in data. Never split g̃ (use `gnCourse.chars`/`cut`). Never break a
  line at the puso; long agglutinated words may need `overflow-wrap: anywhere`. Do not use U+3000 or other wide spaces
  between the two languages (Nunito lacks them): use ` · ` or a margin.

## 5. Tokens and recipes (Yaoki's exact values; accent names in part 2)

Colours (Yaoki, kept): ground `#F4F5F9` · card `#FFFFFF` · ink `#1B2440` · muted `#5A6382` · line `#DDE1EC` · dashed `#C9D0E3`
· graph grid `#E6E9F3` · chip grey `#EEF0F6` · disabled text `#9AA1B5` · primary indigo `#2F4FD0` · indigo tint `#E8ECFB`
· indigo track `#D9E0F8` · right teal `#0B7A6B` on `#E0F3EF` · wrong red `#C7361E` on `#FDEBE6` (track `#F8D6CC`) · gold `#F2B43A`
· gold tint `#FFF4D6` · highlight `#FFE9B0` · overlay `rgba(27, 36, 64, 0.5)`.
The accent that replaces Yaoki's daruma vermilion (stamps, ritual, mascot) is defined in part 2.

Type sizes: 52/800 score · 34 Teach form (Andika 700) · 26/800 h1 (lh 1.25) · 22/800 · 20/800 · 18/800 sheet h2 · 17/800 primary CTA
· 16/800 card titles · 15/800 header · 14 · 13 labels · 12 secondary · 11 kickers and tab labels · bodies 13/500 lh 1.45.

Surfaces: hero card `border: 2px solid #1B2440; box-shadow: 0 4px 0 #1B2440; border-radius: 20px; background: #FFFFFF`;
quiet card `border: 2px solid #DDE1EC` (no shadow); info box `background: #E8ECFB; border-radius: 16px; padding: 12px 14px`;
cards in lessons `border-radius: 18px; padding: 12px 14px`; bottom sheet `border-radius: 26px 26px 0 0; border-top: 2px solid #1B2440; padding: 18px 20px 34px; background: #F4F5F9`.

Buttons: primary CTA `height: 54px; border-radius: 16px; background: #2F4FD0; border: 2px solid #1B2440; box-shadow: 0 4px 0 #1B2440; color: #FFFFFF; font-size: 17px; font-weight: 800`
(ritual CTA: the same in the accent text colour; dark CTA `background: #1B2440; box-shadow: 0 3px 0 #2F4FD0`; destructive outline:
white, `2px solid #C7361E`, red text, 50 px). Card CTA 48 px, radius 14, shadow `0 3px 0 #1B2440`, 16px/800.
Options `border-radius: 14px; border: 2px solid #1B2440; box-shadow: 0 3px 0 #1B2440; background: #FFFFFF`; selected: `2.5px solid #2F4FD0`,
`background: #E8ECFB`, no shadow, `transform: translateY(3px)`. Chips `padding: 4px 10px; border-radius: 10px; font-size: 12px; font-weight: 800`.
Selectable chip on: `2px solid #1B2440`, `#2F4FD0`, shadow `0 3px 0 #1B2440`, white; off: `2px solid #DDE1EC`, white, ink; not written:
`2px dashed #DDE1EC`, `#F4F5F9`, `#9AA1B5`. Progress segments 10 px radius 5; bars 12 px radius 6. Close X: 44×44 with `margin-left: -10px` and `data-gn-back="screen"` (§2: the app's back presses it).

Keyframes (prefix gn-):
`@keyframes gn-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}` (screen change, 220ms ease-out) ·
`@keyframes gn-up{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}` (sheets, 240ms) ·
`@keyframes gn-fade{from{opacity:0}to{opacity:1}}` (overlays, 160ms) ·
`@keyframes gn-stamp{0%{opacity:0;transform:scale(1.8) rotate(-20deg)}55%{opacity:1;transform:scale(.92) rotate(-9deg)}100%{opacity:1;transform:scale(1) rotate(-9deg)}}` (500ms ease-out both) ·
`@keyframes gn-wait{0%,100%{opacity:1}50%{opacity:.3}}` (the icon of a sound control that was tapped while its clip was on its way and will play by itself, 1.4s ease-in-out infinite: §6) ·
`@keyframes gn-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-6px)}45%{transform:translateX(5px)}70%{transform:translateX(-3px)}}` (a chip tapped that was not the word asked for, once, 320ms ease-out: the words lesson's round) ·
and always `@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}`.
Copy them exactly: in the app every board's rules land in one style sheet, where a board that declares one of these
differently changes it for all (`tools/lint-board.mjs` stops such a board).

Icons (24×24 viewBox, `fill="none" stroke-linecap="round" stroke-linejoin="round"`): back `M15 5l-7 7 7 7` (2.6) · next `M9 5l7 7-7 7` ·
close `M6 6l12 12M18 6L6 18` (2.6) · calendar `<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>` ·
path tab `<circle cx="6" cy="19" r="2.5"/><path d="M8.5 19h9a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15.5"/><circle cx="18" cy="5" r="2.5"/>` ·
notebook `<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M3 7h3M3 12h3M3 17h3M10 8h5"/>` ·
exam (stopwatch) `<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>` · progress (target) `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>` ·
padlock `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>` · play `<path d="M7 4.5v15l13-7.5z"/>` (filled) ·
speaker `M4 9v6h4l5 4V5L8 9H4z` + `M16.5 9a4 4 0 0 1 0 6` · wrong × `M6 6l12 12M18 6L6 18` (red, 3.5) ·
right ✓ `M5 12.5l4.5 4.5L19 7.5` (teal, 3.2) — Guarani has no ○ mark, use the tick · star `M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z` (gold fill, ink 1.8) ·
microphone `<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>` · book (reader) `<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M19 19v2H6"/>` ·
keyboard `<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>`.

Tab bar (Main, Notebook, Exam tab, Progress): `<nav aria-label="Principal">`, `display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding: 6px 8px 30px; background: #FFFFFF; border-top: 2px solid #DDE1EC`;
each tab an `<a>` 50 px tall, column, gap 2px, 11px/700 `#5A6382`, icon 24 stroke 2.2; current tab `aria-current="page"`, `#2F4FD0`, 800, stroke 2.4.
The Cuaderno tab carries what today's review asks (`app.review.n`; "9+" above nine): a 16-px disc `#B02A63` with a white 2-px
ring and a white 10px/800 number at the icon's top right (the icon in a `position: relative` span, the disc in an `sc-if`),
and the link's `aria-label` says it ("Cuaderno, 3 para repasar hoy"; "Cuaderno" when nothing is due).

Graph paper (path regions, as in Yaoki): `background-image: linear-gradient(#E6E9F3 1px, transparent 1px), linear-gradient(90deg, #E6E9F3 1px, transparent 1px); background-size: 26px 26px`.

## 6. The engine (`window.gnCourse`, `project/gn-course.js`): what screens call

Same names and meanings as Yaoki's `ykCourse` unless noted. `const C = window.gnCourse;`
- Levels: `C.ORDER` = `['A1','A2','B1','B2','C1','C2']`; `C.level()`, `C.setLevel(lv)`, `C.withLevel(lv, fn)`, `C.meta(lv)` → `{ name, can }`
  (Spanish CEFR name and a one-line can-do), `C.levels()` → `[{ level, name, can, ready, written, days, units }]`, `C.nextLevel(lv)`, `C.levelOf(id)`.
  `C.written(lv, from?)` → `{ sessions, of, left, days, dayCount, units, unitCount, whole, none, part }` is the one
  count of what is written of a level: its sessions (a day with its lessons, a week test with its questions), its
  days, its units (a unit is written when its six days and its week test are), and whether the level is written
  whole, in part or not at all; `left` is the written sessions from the place `from` on (what a plan made again
  still lays out). `C.levels`, the plan and the screens' counts all read it.
- Ids: sessions `a1u03d4` (unit 3 day 4), `a1u03t` (week test); items `a1u01d1.p1` (point), `.c1` (compare check), `.d1…` (drill),
  `.e1…` (exam-style), `.k1` (words check), `.r1` (skill item), `a1u01t.1…` (week test). `C.sid(unit, day|'t')`, `C.parse(id)` → `{ level, unit, day }`.
- Course: `C.units()`, `C.unit(n)` → `{ n, gn, es, days[6], test[ids] }`, `C.sessions()` → `[{ id, unit, day, kind: 'study'|'review'|'test', ready, title }]`,
  `C.session(id)`, `C.day(id)`, `C.item(id)`.
- Progress: `done[sid] = { g: 0..3, ks, kw, k, r, say, kn, kb }` (`say: 1` once the «Decir» round of the day's drill was marked; a day is complete without it. `kn`: how many words the day's words lesson has written, one more with each word it finishes, never past the day's list: the sealed day's «3 escritas», and, on a review day, whose words were typed on their own days, the place its writing goes on from when the lesson is opened again. `kb: 1`: the lesson left its scene under a build that counts every word it writes; the engine's save sets it when `ks` is first saved for a day that has neither `ks`, `kw` nor `k` (`handlers.save`), and no board sends it. The day's page says a `kn` that is short of the day's list only where `kb` stands: without it one of the first two published builds, which keep no count, may have written the rest. In a save of form 1 the builds after those two kept `say` and `kn` a second time beside `done`, as `doneMore`, because those two drop what they do not know inside `done` and carry what stands beside it: gn-app.js puts them back when a save of form 1 is read, and writes no such copy, since no build of form 1 writes over a save of form 2); `C.complete(state, s)`; `C.progress(state, lv)` → `{ units: [{ n, es, gn, of, done, full }], unitsDone, stamps, exam, passed }`.
  Three more keys of a day's progress are places inside the words lesson, not steps (`C.complete` does not read them;
  like the steps they only ever grow, and the app keeps the counts up to 60: gn-app.js `PROG`): `kq` and `kc`, the
  prompts answered in the round that asks the scene's words back and how many of them right; and `km`, which of them
  were missed, a bit for each of the round's first 30 prompts in the day's order (2 to the power of the prompt's
  place; adding a mark only makes the number larger, so it merges like the rest). With `kn`, above, they say where a
  lesson left part way opens.
- The rule behind a question: `C.ruleOf(id)` → `{ sid, tp, form, more, day }` or null: the teach page (session, point)
  a question came from, its form as plain text, and whether that day has another form. The content says which page:
  a grammar question (a day's compare check, a drill item, an exam-style item; a grammar item of a week test) carries
  `point`, the id of the point it drills (`a1u02d4.p1`, or `''` when no single page answers it; in the day files it
  is written `"p1"`, a whole id or `"none"`: brief/CONTENT-BRIEF.md, and the build checks that the point exists).
  Nothing is guessed: an id says the day and the step, not which of the day's two forms a question drills, and a
  matcher that read the forms off the words of the question opened the wrong page for one question in six. A
  question that names no point (a unit written before the field) is placed as far as its id places it: one of a
  study day belongs to that day's pages, which of them is not known, so the answer is the day's first page with
  `day: true`, and a screen then says «Ver las reglas del día» and claims no form; one of a review day or of a week
  test, which have no pages of their own, gets null. Words, reading and listening items, the level exam and the
  placement check have no rule page. Notebook and Review offer «Ver la regla» where it answers.
- Plan: `plan = { start, target: 'YYYY-MM-DD' | null, pace: 'fit'|'steady', minutes: 15|30|45, from?, more? }`. No target = one session a day.
  `from` (a plan made again part way through a level: the goal screen reached from Main's date chip or from Progreso)
  is how many sessions were already behind the learner: they keep the days just before `start`, and only the rest is
  laid out from `start` (`C.reached(state, lv)` counts them; a first plan has none). `minutes` is the size of a day:
  a review sitting is a third of it (below).
  With a target, the last 7 days are kept for review and the level exam. The plan reckons with what is written: in
  a level written in part (`C.written(lv).part`) only the written sessions take room, so the room, the squeeze,
  `C.fits`, `perDay` and `behind` are reckoned over them, and the sessions still to be written stay in the list,
  one a day after the last written one (the map, «Semana 3 de 8» and the petals count them). A level written whole
  is laid out over every session, and so is one with nothing written.
  The plan stays the plan the learner made when more of the level is written afterwards. `more` is what it
  remembers of that: a list of pairs `[count, day]`, one for each time a save first met a larger course (`count`:
  how many sessions of the level were written before that arrival, so the first pair's count is what the plan was
  laid over; `day`: that day, 'YYYY-MM-DD', never before `start`). The plan's own sessions are the first `count`
  written ones of the first pair, and the room, the squeeze, `from`, `C.fits` and `perDay` are reckoned over them
  alone, exactly as for a plan with no `more`. Each later part (from one pair's count to the next pair's, or to
  everything written) is laid one session a day from the later of the day after the last day laid so far and its
  pair's `day`; the sessions still unwritten come after everything. `next` and `behind` are read from the days as
  laid, so a session that arrived later is late only when its own day has passed, and while such a session is
  next `perDay` is 1. The shell adds a pair where it reads a save whose measure of the level is smaller than its
  own (gn-app.js, "the course grew"), the goal screen makes a plan without `more` (it is laid over everything
  written that day), and nothing else removes one. `C.moreOk(more, start, written)` is the one reader of the key
  (at most 60 pairs, counts whole and rising, each smaller than `written`, each day a real date not before
  `start`; a pair that does not fit is left out alone). A board never writes `more`.
  `C.plan(settings)`, `C.status(state, now)` →
  `{ plan, next, dueToday, perDay, daysLeft (null without target), stamps, today, behind, target, grown }`
  (`grown`: null, or `{ sessions, units, whole, fits, kept }` when the plan remembers an arrival: how many written
  sessions lie outside its own, the numbers of the units they belong to, whether each of those units arrived whole,
  whether the last of them still falls before the days kept for review and the level exam (true without a target),
  and whether the plan's own last session does. Progreso offers the plan again with the reason when there is a
  target, `fits` is false and `kept` is true), `C.fits(settings)`, `C.today(now)`,
  `C.now()`, `C.addDays(iso, n)`, `C.daysBetween(a, b)`, `C.dateEs(iso, withYear)` ("domingo, 6 de diciembre de 2026"), `C.dayEs(iso, withYear)`
  ("16 de noviembre", "16 de noviembre de 2026": a day as it is said, for the accessible name of a line that prints it in figures), `C.dateGn(iso)` (Guarani, or '' until verified).
- Notebook: `C.miss(list, m, now)`, `C.due(list, now)`, `C.reviewed(list, src, right, now)`; spacing `C.STEPS` = [1, 3, 7]; three rights clear an entry.
  A day's review has a size: `C.sittingSize(plan)` = a third of `plan.minutes` at 0.6 min a question (8, 16 or 25; 16 with
  no plan). `C.sitting(list, plan, now)` → `{ due, size, done, n, items, more, minutes }`: `due` all that are due, `done`
  what was answered in a review today (an entry carries `last` and `at`), `items` the `n` that today's sitting still asks
  (the oldest due first, in the notebook's order), `more` one more sitting's entries once today's is done, `minutes` what
  the `n` take (`C.reviewMinutes(n)`). Notebook and Review read it; Main, Today and the tab bars read `app.review`.
- How long a day takes: `C.dayMinutes(id)` → about how many minutes the day's three lessons take, a multiple of 5,
  or 0 for a day that is not written and for a week test. It is reckoned from the day's own content: the words of
  the explanations, the comparison and the sound note, the examples, the questions of each kind, the phrases to say,
  the words of the scene and their round, the words to write, and the listening heard twice (2.5 s for each line of
  its script, never the length of its clip: the sound comes in after the page, and the figure must be the same
  before and after) or the reading (a careful reader takes the seconds the page suggests). The seconds for each
  kind are ONE commented table in the engine (`SECONDS`: a brisk learner and a careful one), assumed and not timed
  with learners; the estimate is the middle of the two, rounded to the nearest 5. `C.daySeconds(id)` gives the two
  figures themselves, `[brisk, careful]` (null where there is no estimate): no screen says them, and
  check/flows-test.js reckons them again from the content with its own copy of the table, so the table and the
  check are changed together. `C.levelMinutes(lv)` is the median over the level's written days (0 with none).
  Today's kicker reads `C.dayMinutes`. The goal screen's «Minutos por día · lecciones y repaso» reads
  `C.levelMinutes`: each of its three chips says the lessons of a day and the review of that size, `C.levelMinutes(lv) +
  C.reviewMinutes(C.sittingSize({ minutes }))`, while `plan.minutes` stays 15, 30 or 45, the name of the size.
- Days with study: `seen` in the state is the list of days ('YYYY-MM-DD', oldest first) on which the learner did something
  the app records, or opened Leer, Escribir or Hablar (`handlers` add today through `C.sawDay(seen, now)`; opening the app
  writes nothing). `C.days(seen, now)` → `{ week: [{ date, kind: 'study'|'back'|'missed'|'today'|'none' } ×7, today last],
  count, returns, first, last, gap, away, back, today }`: a day of return (`back`) is a day with study after one or more without;
  `away` is the days since the last day with study when that is two or more and nothing is done yet today (Main greets the
  learner back); 'none' is a day before the record began (nothing is claimed about it). A state that already holds
  things studied (`C.studied(state)`: a lesson step, a test, a part of the level exam handed in or its finished result,
  a notebook entry, a word typed; a sitting of the level exam kept with nothing handed in is a part left under way and
  not study, unless it carries the finished result of an earlier attempt, `prev`)
  and no day in `seen` was saved before the app kept the days: the app marks it `seenLate` when it reads the save, for
  good, and `C.view` gives `days.since`, the first day on record, so that the count says since when it runs (Progreso:
  «3 días con estudio desde el 16/11» for the record's first 30 days, and always in the line's accessible name, the
  month as a word). No day is made up from the moments such a save carries (a notebook entry's `at`): each proves
  one day and not the days around it. A screen that counts days over a stretch that reaches back before `first`
  (the week path's last seven days) counts only the days on record and says since when («… desde el 16 de
  noviembre; de antes no hay registro»): a day of kind 'none' is not a day without study.
- Saying it yourself: `C.sayings(sid)` → the phrases to say aloud at the end of a day's drill, up to three, `[{ key,
  gn, es }]`, taken in turn from the day's teach points: only an example that is one line in both languages, no
  line of a dialogue («Who: …») and no question with its answer after it («…? Héẽ, …»: two speakers on one line);
  `key` is the example's clip key (Teach's). A review day has no points of its own: its
  phrases are the last such example of up to three study days of its unit (the first, the middle one, the last).
  `C.mission(sid, profile)` → one of them to use outside the app that day, `{ sid, key, gn, es, w, place }`, or null:
  a single sentence that names nobody is preferred; `place` is a Spanish line for one of the places the goal screen
  asked for (`profile.where`: casa, trabajo, calle, whatsapp, campo; another one from day to day; with none of them
  «Decile algo en guaraní a alguien hoy.») and `w` the word the log files it under (familia, trabajo, calle,
  whatsapp, campo, otro). No content is written for either: both read the lessons' own examples. Where the rule's
  choice reads oddly as something to tell someone, the day's content names its own: the optional day field `mission`,
  the clip key of one example («a1u04d3.p1.x1»: a study day's own, or on the review day one of its unit's;
  CONTENT-BRIEF.md), which `C.mission` takes when that example can be said.
- «Lo usé», the log of Guarani used outside the app (self-reported, never checked): `used` in the state is `{ log:
  [{ w, d, s? }…], more }`, oldest first: where, the day, and the session whose mission it was; one entry for a day, a
  place and a mission. The log keeps its last 400 entries and `more` counts the older ones, so the total stays true.
  `save({ used: { w, s? } })` adds today's entry and `save({ used: { w, off: true } })` takes today's entries of that
  place back (`C.useAdd`): the log is never handed over whole. It does not put today in `seen` (using Guarani outside
  is not study in the app). Until the log existed the state kept the current week's chips, `exposure: { week, with }`:
  `C.usedLog(used, exposure)` reads either, and of such a week it knows the week and not the days (entries with `week`
  in place of `d`: they count in their week and in the total; no day is made up). The old field is left as it was.
  `C.usage(used, now)` → `{ week, total, today: [w…], sids: [s…] }` (the week runs Monday to Sunday,
  `C.weekStart(iso)`); screens read it as `app.used`.
- The day sealed last: `sealed: { id, on }`, written by the `prog` that completes a study or review day (its three
  lessons done now and not before) with the date, so that Today can tell a day sealed today from one opened again
  later and Main can carry that day's mission; screens read it as `app.sealed`. A week test writes none, and neither
  does a week test's waiver when it completes a day.
- «¿Algo raro? Avisar»: `C.build()` → the installed app's version line (`gnApp.version`), or "Epu'ã · lienzo de diseño"
  on the canvas; `C.reportText(id, answered, short)` → the text a learner sends about a question (the build, the
  item's id, what was answered, «Qué vi: » left open; `short`: one line, for a screen that must show it to be copied
  by hand); `C.tell(text, title)` → a promise of `'shared'` (the phone's share menu took it), `'copied'` (the
  clipboard did), `'manual'` (neither: the screen shows the text) or `'cancelled'` (the share menu was closed: there
  is nothing to say). Call it from the tap itself, which is what lets a browser open the share menu. The app has
  nowhere to send a report: the learner sends it to whoever gave them the app.
- Mini exams: `C.minis(lv)` → the level's two, `[{ n, id: 'a1m1', units, after, ready, items: [20 item ids], seconds }]`:
  20 of the week-test questions of its half of the level (6 vocab, 8 grammar, 3 reading, 3 listening, as many from each
  unit), ready once those week tests are written. `C.mini('a1m1' | 'mini1')`. Exam runs it with `set: 'mini1'` and saves
  `{ result }` under its id, with the week tests.
- Level exam: `C.PARTS` (P1 Lectura, P2 Escucha, P3 Mediación, P4 Escritura, P5 Oral, with `group` and `how`), `C.examResult(parts, mode)` →
  `{ groupC, groupP, apto, comprension, mode }` (Apto: ≥60 % in each group, no part under 40 %; group C alone → Constancia de comprensión).
- Placement: `C.placed(comp, prod)` → `{ comp, prod, start }` (the plan starts at the production level).
- Week-test waiver: `C.waives(placement, score, of)` is true when a learner placed higher in comprehension than in production scores at least `C.WAIVE` (80 %) on a week test; `C.waived(testId)` lists that unit's study days whose reading or listening lesson then counts as done. `handlers.save` applies it when a week test's result is saved, as the placement result promises.
- Text: `C.rich(src, opt)` → segments `{ t, r, ruby, plain, bg, pad, ws, line }` (markup: `{highlight}` also inside words, `[base|gloss]`,
  `_underline_`, `^clue^`; opt `ruby:false` drops glosses, `hl:false`, `clue:'line'|'mark'`); `C.plain(src)`; `C.norm(s)` (NFC, one puso);
  `C.fold(s)` (for matching); `C.chars(s)` (graphemes); `C.cut(s, n)`; `C.spell(typed, answer)` → `{ ok, near, issues: [{ k: 'puso'|'nasal'|'acento'|'letras', more }], at }`
  and `C.spellNote(issue)` → "Falta el puso (')", "Falta la tilde nasal (~)", "Falta el acento (´)", "Revisá las letras" (or the "Sobra…" forms).
  `C.ems(text, ui)` → how wide a text sets, in ems, from the faces' own advance widths (Andika 700; Nunito 800 with `ui`),
  and `C.wordEms(text, ui)` → its widest word: a screen asks before it draws whether a word fits its button, and steps the
  size down or stacks the options instead of breaking the word. `C.mixed(text)` → the pieces `{ t, gn, es }` of a Spanish
  line that quotes Guarani (a day's title, a sound focus), the words that can only be Guarani marked, for `lang="gn"`.
- **Spanish or Guarani: one rule, in the engine.** A question of the course mixes the two (a Spanish question about
  a Guarani word, a Guarani dialogue with a stage direction, four Spanish meanings as options), and the content
  format does not say which is which. Every screen that draws a question outside its lesson asks the engine, so
  that the question, each option and each result row carry their own `lang` (Review, Notebook, the exam-style
  runner; a screen reader then reads each with the right voice):
  `C.langOf(text, item)` → `'es'` or `'gn'` for one line, an option or an answer. A mediation item is Spanish. Else
  the line is read without what it quotes (« », brackets, a speaker's label before a colon): "¿" or "¡" make it
  Spanish; then its words vote, by the course's own vocabulary (every Guarani field of every loaded level against
  every Spanish one: a word that can only be Guarani, or one seen at least twice as often on one side than on the
  other; names and words too short to tell are left out; "a" before a capital is the Spanish preposition, «A
  Itauguá.»); a line that is nothing but a stage direction is Spanish; a line with no vote takes the side of the
  item's options together when they lean by two votes or more; failing that it is Spanish when the item's question
  is one plain Spanish question and nothing else (it opens with "¿" and holds no blank, no quote and no Guarani:
  «¿Adónde va la mujer?» answered with four towns, or with a name alone); and else Guarani, the language of the
  course (a Guarani word misspelt on purpose, under a question that sets its scene in Spanish, stays Guarani).
  `C.tongues(segs, item)` → the segments of `C.rich`, cut finer where the language changes, each with `lang`: the
  rule is applied line by line; inside a Spanish line what stands in « » is asked on its own and the words that can
  only be Guarani are marked (`C.mixed`); inside a Guarani line a stage direction in brackets is Spanish. A line
  break is a piece of its own (`{ t: '\n', nl: true }`), and a blank or a ruby is never cut. Draw each piece in a
  `<span lang="{{ g.lang }}">`, and give the box the language of the line as a whole.
- Areas: `C.area(key)` → `{ key, es, tagBg, tagColor }` for `vocab` Palabras, `grammar` Gramática, `reading` Lectura, `listening` Escucha,
  `mediation` Mediación, `sound` Sonido y letra. Week test results store `areas: { vocab: { right, of }, … }`. An area whose questions are heard also stores `read`, how many of them were read (the runner writes it only when it is more than none; the shell keeps a whole number from 0 to `of` and leaves anything else out alone; a result without it reads as none read).
- State: `C.fresh()` → `{ screen: 'Goal', started, level, plans, plan, cur, done, tests, exams, mistakes, tp, set, placement, typed, seen, seenLate, voice }`;
  `save` keys: plain keys are copied (`cur`, `tp`, `set` ('day', 'test', 'mini1', 'mini2'), `level`, `plan`, `placement`, `screen`, `voice`: the synthetic voice's switch, on unless it is `false`); `prog` merges into the current session
  with Math.max; `result` stores a week test (or a mini exam) at `tests[result.id]`; `exam` stores a level exam result, or a sitting put aside, at `exams[level]` (a pass is never replaced
  by a fail; `exam: { level, drop: true }` gives up a sitting that has no part handed in: the last finished result it carried in `prev` goes back, or the sitting is removed); `run` keeps a week test or a mini exam left under way at `runs[run.id]`, as it stands (`{ id, ids, a, i, left, p, r }`: the ids of its questions in order, the answers so far, the question reached, the seconds left and, for every question, the plays of its clip and whether its line was read; the engine adds `at`, the moment it was kept), `run: { id, drop: true }` removes it, and a `result` removes the run of its test in the same change; `typed` adds words spelled with the Guarani keyboard; `used` adds an entry to the «lo usé» log, and a `prog` that completes a day also writes `sealed` (both above). A `prog`, a `result`, `typed`, a part of the level exam handed in,
  `miss` and `reviewed` also put today in `seen`, and so does `go` to Leer, Escribir or Hablar. A part of the level exam kept as it stands while it is under way is no part handed in: it does not put today in `seen`, and neither does a sitting given up. A run kept does not either: its result does, when the test ends.
  `runs` is not in `C.fresh()`: a save holds it from the first time it is written by this build, empty or not, and a save from before it loads with none.
  A run is read back through `C.runOk(run, id, tests)`, by the app's shell when it loads a save and by `C.view`: it gives the run as it is kept, or null when it is to be dropped. A run is dropped when its test's questions are no longer the ones it holds (`C.asked(id)` gives `{ test, ids, items, seconds }`, what the runner asks under that id today: the questions that `C.askable` lets through, on `C.TEST_SECONDS` for a week test and on the mini exam's own seconds), when a value in it does not fit (one check for each key, in the table `RUN` beside it: a key added later gets its check there, and a key that is not in the table is not kept), or when its test has a result that is not older than the run (a week test is taken once: any result). Answers to the questions left behind must be whole, the one reached may be half given, and the ones after it are empty. `p` and `r` belong to the questions that are heard (`C.heard(it)`: a choice item with `audio` lines, in a week test and so in a mini exam). `p` holds one number of plays for every question, a whole number from 0 to `C.RUN_PLAYS` (2); `r` holds one mark for every question: `''` (not read), `'none'`, `'failed'` or `'off'` (its line was opened to read because its clip was not recorded, could not be loaded, or the voice was off) or `'read'` (it was read with its clip in: the learner chose to, or the clip would not start). A list of another length, a number that is not a count of plays or a mark that is not one of these drops the run; what stands on a question that is not heard reads as 0 and `''`. A run that has no `p` or no `r` (one kept before they existed) reads with none, and a heard question it has left behind or answered, with no play and no mark, reads as `'read'`: the build that kept it printed the line.
  `go` also remembers the screen a practice section (Leer, Escribir, Hablar) was opened from (`opener`, in the host's
  state while the app is open; it is not a saved field): the section's own ways out call `go('Progress')`, and from a
  practice section that leads to the opener (Main's closed card, a sealed Today, or Progreso itself). The notebook's
  review has three doors too (the notebook, Main's row, Today's row) and its door is kept the same way, but its two
  ways out differ, so the board asks by name: «Volver al cuaderno» calls `go('Notebook')`, and the cross
  `go(app.opener)`.
  A rule looked up is kept the same way: `save({ look: { sid, tp, from: 'Notebook' | 'Review' } })` then
  `go('Teach')` (`look` is the host's, never saved: the app's list of saved fields does not hold it, and nothing of
  the lesson in use moves: not `cur`, not `tp`, no step, no day with study). `go` to any screen but Teach drops it,
  and going back to the review from such a page leaves the review's own door as it was.
  And so is a sealed session looked at again: `save({ peek: id, set })` then `go('Today')` (or `'WeekTest'`),
  where a session to do is picked with `save({ cur: id, … })`. While the day's screens are up (its page, its
  lessons, its week test, the review and the practice sections a day leads to and comes back from) `peek` is the
  session in use (`C.current`): `app.sid`, `app.day`, `app.prog` and a `prog` saved are that day's. `go` to any
  other screen drops it, and so does `save({ cur })` or a change of level; `cur`, which is saved, never moves for a
  look back, so the learner's place survives it (the week path, «Hoy», Progreso's unit and the map go by the next
  session). On the way back to the week path `go` leaves `wk`, that day's unit, for the path to open on once as a
  week moved to with its arrows (`app.wk` on Main; any other screen forgets it). Neither is a saved field.
  The page of a rule: `tp`, which is saved, is the page of the session picked (`cur`) and of no other, and `save`
  keeps it so. `save({ cur })` for another session than before, or for none, sets `tp` to 0 unless the patch gives
  one, and for the same session keeps it (a door that picks a session sends no `tp`). During a look `save({ tp })`
  goes to `ptp`, the host's, which starts at 0 with the look and is never saved. `save({ tp })` past the first page
  while the session in use is not the session picked (the plan's next day, with `cur` null) makes it the session
  picked. A `tp` that comes with a `set` and no `cur` is no rule's page and is not saved: the Examen tab opens a
  mini exam with `save({ set, tp: 0 })`, and the rule left part way on the day picked is still there after it.
  `app.tp` is `ptp` during a look, `tp` while the session in use is the session picked, and 0 otherwise: a
  save that holds a page with no session picked, as older builds left them, offers no rule part way.
- `C.view(state)` → `{ status, plan, plans, sid, session, unit, day, prog, done, tests, runs, exams, exam, tp, set, opener, look, wk, mistakes, review, seen, days, typed, voice, placement, profile, exposure, used, sealed, level, meta, levels, progress }` (`plans`: the other levels' plans; `runs`: the week tests and mini exams left under way, by the test's id, each as `C.runOk` reads it back, so a run that does not fit is not there; `profile`: the goal's answers; `exposure`: the week's «lo usé» chips of a save from before the log, which no screen reads now; `used`: `C.usage` of the log; `sealed`: the day sealed last and its date, or null; `voice`: the synthetic voice is on;
  `review`: `{ n, due, size, done, minutes }` of today's sitting for this level; `days`: `C.days(seen)` and `since`;
  `opener`: the screen that opened the one on show, while that is a practice section or the review, else null;
  `look`: on Teach, the rule that is being looked up, `{ sid, tp, from }`, when its session exists, else null: Teach
  then shows that page and leads back to `from`).
  `sid` is the sealed session being looked at again (`peek`, while its screens are up), else the session picked on the
  week path (`cur`), else the next one due; with every written session done it is the last day written, so the path
  stays on the last week done. `status.next` is where the learner stands in the plan, whatever is on show.
- Sound: `window.gnSound` — `has(key)`, `ms(key)`, `kind(key)` ('human' | 'synthetic' | ''), `cues(key)` (where each line of a clip put
  together from lines ends, in ms; null for one recording), `any()`, `unlock()`, `play(key)`, `stop()`, `on()`, `at()`, `over()`,
  `synthetic(on)` (the learner's switch: off, a voice model's clips count as missing). A sound control
  asks the engine where its clip stands (`C.soundState(key)`, the bullet after the tag's) and, without one, lights up as "playing" for
  `600 + C.plain(text).length * 120` ms (Yaoki's silent stand-in), showing the words being said, and says why there is no sound: that
  the audio is not recorded yet (true of a board on its own, of a day without sound, and of a clip the synthetic voice must not say:
  `sound/silent.json`), that it could not be loaded, or that the learner turned the voice off. Clip keys: `<item or example id>` (e.g. `a1u01d1.p1.x0` = point 1, example 0; `a1u01d1.r1` = listening item);
  the full list is `sound/A1/manifest.json` (tools/sound-list.mjs). The clips arrive by unit (`gn-sound-a1-u01.js`, made by
  tools/make-sound.mjs; `gn-sound-index.js` names the files that exist): the engine fetches a unit's file when the unit is in use
  (`C.needSound`; none before there is a plan), and fires `gnsound` on `document` when it has loaded, when it could not
  be fetched, and when it is too long in coming, so the prototype draws the screen again (the installed app holds
  such a request back until its later screens are in or one of them is asked for, since no screen of its first file
  plays a clip: gn-app.js wraps `C.needSoundFile`). A file that could not be fetched is asked for again once from the
  next screen that wants it, whoever asks there (the engine itself for the unit in use, `C.soundState` for a file
  that only a screen's controls ask about, such as another unit's in a mini exam or in the notebook), and at once
  when the browser says the connection is back; none is fetched while the voice is off and
  no other exists (`C.soundWanted()`). `C.soundAhead(state)` names the files a learner with a plan should have on the
  phone ahead of time (the unit in use, the unit after it, the speaking game's): the app's offline worker stores
  those, never a whole level.
- **The tag «voz sintética»: one signal, every screen that offers a synthetic clip.** Until a person records the course
  its clips are a voice model's (`sound/VOICE.md`), and a screen says so next to the control, before anything is
  tapped: small, grey, never an alarm, never in a live region. A new screen that plays a clip adds two lines:
  ```js
  synth: C.synth(key),            // in renderVals, per control; C.synth([k1, k2, …]) for a card of several controls (one tag)
  ```
  ```html
  <sc-if value="{{ x.synth }}" hint-placeholder-val="{{ false }}"><span style="flex-shrink: 0; padding: 1px 8px; border-radius: 8px; background: #EEF0F6; color: #5A6382; font-size: 11px; font-weight: 800; line-height: 16px; white-space: nowrap">voz sintética</span></sc-if>
  ```
  `C.synth` is false for a person's recording, for a key without a clip, on the canvas alone and when the learner has
  turned the voice off, so the tag never stands beside a silent control and the canvas shows none. Where it goes: at
  the right end of the line that heads the control's card (Teach's «Ejemplos», a pair's «PAR 1 DE 3», the notebook's
  «Ehendu · Escuchar», the level exam's «LA PARTE QUE SIGUE», the «ASÍ SE DICE» of the drill's «Decir» round) or of the player's own status line (Listening, the
  placement check; the live text and the tag are siblings in a flex row, the tag outside the `aria-live` element),
  beside the meaning under a word's speaker (Words), under the button when the control is a labelled button in a row
  of buttons (the spelling pad's «Escuchar»), and at the end of the dock's second line in Hablar. A screen reader
  hears what it means once a visit: the first time a tag is drawn (the engine looks for `[data-gn-voice]` in the page
  a moment after `C.synth` was true, so the mark on the span matters: a board may ask about controls it is not
  showing) the document hears `gnvoice`, and the board that holds the screens (App here, the app's Shell) puts
  `C.voiceNote()` in a 1-px live region of its own (at `top: 50px`: the app leaves out the design's empty top zone on
  a short phone, and `check/platform-test.js` takes text up there for text cut off by the screen's edge); eight
  seconds later `gnvoice` fires once more and `C.voiceNote()` is empty again, so the sentence does not stay in the
  page. Never put the words in a control's live line (a tap would say them again). The one place that explains the voice is Progreso
  (BOARDS.md): `C.synthVoice()` says whether the sound index names a voice model, `app.voice` whether it is on.
  A screen that names who speaks in a dialogue keeps time by the clip, not by the lines' lengths:
  `C.cueLine(gnSound.cues(key), gnSound.at())` is the line being said.
- **A clip that is not there: five states, the same words on every screen.** A control that plays a clip asks
  `C.soundState(key)`, not `gnSound.has(key)` alone, because «no clip» has four meanings and each wants other words:
  `'in'` (it plays), `'coming'` (its sound file is asked for and not in yet), `'failed'` (the file could not be
  fetched, or is not in 20 s after a control began to wait for it, or the browser cannot play the clip), `'off'` (the
  learner turned the voice off) and `'none'` (nothing is recorded, or the voice must not say it; always so on the
  canvas alone). A new screen adds, beside the tag's two lines:
  ```js
  const now = C.soundState(key);                    // in renderVals, per control
  // coming:  loading: now === 'coming'  → the chip «cargando el audio…» in the tag's place (the tag's span, no mark),
  //          the control in C.SOUND_WAIT's look ({ border, bg, ink }); tapped, it runs NO stand-in: it says
  //          C.SOUND_COMING («Cargando el audio…») in its own live line, shows nothing the clip was to say, opens
  //          nothing, counts nothing, and no clock of the screen runs while it waits
  // else, without a clip: the stand-in, and why: C.soundNote(state, 'leé lo que se dice.') → «Este audio todavía no
  //          está grabado: …» | «No se pudo cargar el audio: …» | «Apagaste la voz sintética: … La activás de nuevo en
  //          Progreso.»; C.soundWhy(state) is the same reason as the opening of a status line the screen ends itself
  ```
  The engine fires `gnsound` when the state of a file changes (in, failed, late), and the board that holds the screens
  draws again: the control is then ready with no note left. Two things the board keeps itself. *What was tapped while
  the clip was on its way:* where a play is free and can be repeated, the clip plays by itself once it is in (the
  board listens to `gnsound` in `componentDidMount`, calls `gnSound.unlock()` inside the tap that waits so that
  sound may start later, and drops the wait at a second tap, another control or `componentWillUnmount`); where plays
  are counted or the audio sets the pace, nothing starts by itself. *A stand-in that has shown something* (a
  transcript, a word in place of its sound): it stays for that item while the screen is open, with the reason it was
  shown for, whatever arrives later; the state is asked afresh at each tap, never taken from the last drawing.

## 7. Content: the shape the screens read

`C.day(id)` returns a day:
```
{ title, grammar: { points: [Point ×2] ([] on the review day 6), compare: { intro, forms: [{ form, tag, mark: 'dot'|'down'|'up', gn, es }], check: Item },
                    drill: [Item ≥4], exam: [Item ×3] },
  words: { gn?, es, intro, sound?: { focus, letters: [..], note, pairs?: [[gnA, esA, gnB, esB]] }, words: [{ id, gn, es, parts?: [[gn, es]], note? }],
           spell?: [word ids to type in the Write step], check: Item },
  skill: reading:   { kind: 'reading', es, ask, seconds, passage (gn, markup), strategy, item: Item }
         listening: { kind: 'listening', es, situation, ask, item: Item (+ script: [[speaker, gn]]), audio: [[N|M|F, gn]] } }
Point = { id, form (gn), gloss (es), connect: [{ pos (es), rule (gn with {hl}) }], examples: [{ gn, es, parts?: [[gn, es]] }], watch: { note (es), bad (gn), good (gn) } }
Item  = choice: { id, kind: 'choice', area, label, point? (a grammar question: the id of the teach point it drills, '' for none: §6, C.ruleOf),
                  q (with "(   )" blank or _underlined_ word, ^clue^), options, answer (1-based), why[] | explain, short? }
        build:  { id, kind: 'build', area, label, join: 'word'|'sentence', before, after, tiles (right order), bank (display order), hint?, full, es, explain }
                (Yaoki's ★ "star" item becomes Guarani "build": join 'word' glues morphemes into one word — nd + a + guata + i → ndaguatái;
                 the joined spelling to show is `full`, never the raw concatenation, because accents move; join 'sentence' puts word tiles in order)
        spell:  { id, kind: 'spell', area, prompt (es), answer (gn), accept? }
```
Units: `C.unit(n)` → `{ n, gn, es, days, test }`; the syllabus of all six levels is loaded (titles for every day); a day is written when it has `grammar`
(`session.ready`). Unwritten days show "En preparación" and are locked, as Yaoki's 準備中.

## 8. Quality bar

- Copy Yaoki's exact numbers; change only what the Guarani spec says to change. Spanish copy is short and plain, like Yaoki's English.
- Every Guarani string on a board comes from the content (through the engine) or from the verified glossary in part 2. Never invent Guarani.
  If you need a Guarani word that is in neither, use Spanish and say so in your final report.
- Each board opens alone in its designed moment, AND works inside App with the shared props.
- Before you finish: re-read your file against section 2 (holes, hints, closing tags, quotes, data-props escaping, head scripts) and fix it.
  You may syntax-check the logic class by extracting it into a scratch .js file and running `node --check`; do not render or screenshot.
