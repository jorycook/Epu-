# Epu'ã: a Guarani course for Spanish speakers, built on Yaoki

Epu'ã ("¡Levantate!") is a phone app that teaches Paraguayan Guarani (avañe'ẽ) to Spanish speakers. It is modelled on
the Yaoki suite: the course of Yaoki's main app, the plan of days of its N1 app, Yaoki Reader, Yaoki Typing and Yaoki
Speaking. The material is divided among the six levels of the Common European Framework (A1, A2, B1, B2, C1 and C2), all
in one app: one level menu, one plan, one mistake notebook, and an exam at the end of each level. The design lives on the
design canvas "Epu'ã Guaraní App" (https://claude.ai/artifact/TysCAZdWadFE5kHVbAhYnY); the files in `project/` are copies of
the canvas's files, as `yaoki/project/` is for Yaoki.

The name answers 七転び八起き. Its tagline, "Epu'ã ha eñepyrũjey" ("Levantate y empezá de nuevo"), is attested word for word
in real Guarani text. The mascot is Kaguare, a southern tamandua (in Spanish, el oso melero), the anteater found all over
Paraguay. When a tamandua is threatened it stands up on its hind legs, leaning on its tail: knocked over in the games,
Kaguare gets back up that way ("Opu'ã", se levantó). The first mascot, an armadillo named Tatu'i, was dropped because
*tatu* is Paraguayan vulgar slang for "vagina"; notes G8 hold the research behind the new one, whose name still needs a
native speaker's check.

## What is where

| Folder | What it holds |
|---|---|
| `project/` | The canvas's files: 43 boards (`*.dc.html`), the index (`canvas.json`) and the shared scripts. `gn-course.js` is the course engine (the counterpart of Yaoki's `course.js`, as `window.gnCourse`); `gn-course-a1.js` … `gn-course-c2.js` are the six levels' data, made from `content/`; `gn-extra.js` holds the placement check, the A1 level exam, the reader's text and the typing and speaking lists; `gn-spell.js` is the spelling helper (the letters of the alphabet, the keys a word needs, why a typed letter is off); `gn-sound.js` is Yaoki's sound player under new names. |
| `content/` | The course as data. `levels.json` is the syllabus of all six levels (52 units, the title of every study day and, for the units written, each day's sound focus). `a1/parts/` holds A1 units 1 to 7 day by day, each with its week test (`u01-d1.json` … `u07-test.json`); `a1/u01.json` … `a1/u07.json` are the units assembled from them; `extra/` holds the extras. |
| `tools/` | `build-course.mjs` checks the content and writes the level files; `assemble-unit.mjs` merges a unit's day files; `lint-board.mjs` checks a board for the format rules that fail silently (and that it declares the brief's keyframes as the brief gives them: in the app one style sheet holds every board's); `smoke-boards.mjs` runs each board's logic against the engine and the data, the way the canvas and the prototype call it, without rendering, and once more on a day that is not written yet (a state no flow of the app reaches), where a line that names the day must not print its Guarani as plain text; `blind-export.mjs` exports every question without its answer for a blind solver; `sound-list.mjs`, `make-sound.mjs` and `make-tts.py` are the sound path (see Sound). |
| `sound/` | The clip lists: `A1/manifest.json` (every clip the course needs, by key, with its text, voice, place and recording order; read by the tools and the studio) and `A1/lista.csv` (the same, for a spreadsheet). `A1/voz/` holds the synthetic voice's takes for A1 units 1 to 7: 823 clips as FLAC, the seed of each and what two speech recognisers heard of it, and in `left-out/` 82 clips kept for a native listener, every recording that stays silent (CC BY-NC 4.0, non-commercial; see Sound). `VOICE.md` is the record of that voice, `respell.json` how it is given Spanish names and numbers, `silent.json` what it must not say. A person's recordings will not live in the repository: `make-sound.mjs` turns either kind into `project/gn-sound-*.js`. |
| `brief/` | The design brief the boards were built from: `BRIEF-core.md` (format, wiring, typefaces, tokens, engine, content shape), `BRIEF-design.md` (language, look, mascot, the verified Guarani glossary), `BOARDS.md` (every board's spec), `CONTENT-BRIEF.md` (how the lessons are written), the font link, and `mascot/` (Kaguare's final art: `SPEC.md`, `spec.json` with every SVG, and `sheet.png`). |
| `notes/` | The research the design rests on. Y1 to Y5 map the Yaoki suite (plan and engine, the lesson loop, skills and tests, the satellites, platform and brand). G1 to G8 are the Guarani research, with a source and a confidence mark on every claim: sounds, spelling, fonts and keyboards; a verified grammar reference; learners and prior art; data, audio and licences; culture, naming and UI words; the CEFR and the level exam; the six-level syllabus; and G8, the second mascot (Kaguare: which anteater, its names, three slang screens). |
| `epua-app/` | The installable app around the screens: `src/` (Yaoki's runtime, the shell, the first-visit page, the offline worker, the page and the manifest), `studio/` (the recording studio page), `build.mjs`, `fonts.py`, `fetch-fonts.sh` and `check/app-check.js`. |
| `docs/` | The built app, for GitHub Pages. This is all a phone needs. `docs/estudio/` is the recording studio, next to the app and not part of it. |
| `check/` | Two checks of the built app in Chromium, as GitHub Pages serves it: `flows-test.js` (a learner's flows by taps, saved progress, two tabs, saved data that does not fit, the last written week to its end, the review put in front of the day and its size, the plan made again, the days with study and the return after days away, the end of the written path with the first mini exam, an exam closed on its result page, saying it yourself and the good moments (the drill's «Decir» round by taps and its speaker in each state of its clip, a right answer's sheet with its button in view on every drill item of every written day, «¿Algo raro? Avisar» with a share menu, a clipboard and neither, a day sealed by taps with what it came to and its mission, the week path a day later with the mission still open, the «lo usé» log and a save from before it, «Acerca de» and the progress erased and taken back, the code offered before the erase compared field by field with the save it was made from, the unit complete, the first thread on its sheet), what an independent test of those found (part R, each check failing on the build it was found on: the day's page with the round left for later measured on every written day, the words written counted by their lesson, a paste taken back while Safari's notice is due, the erasing still taken back after the app is opened again, a second tab, a save that an older build wrote last and the save's form across builds (every build published in form 1 is run from the repository's history, `git archive <commit> docs`: the save and the progress code that each wrote are read whole, none of them writes over a save of form 2 or takes its code, the written words are said only where the save proves them, the page of a rule is read as 0; and two builds made in the test, with one unit fewer and one unit more, show a copy with less course kept off a save with more), two tabs where one does not take what the other saved (a mark of «lo usé» taken back, a progress replaced whole, the page of a rule), what counts as a progress worth a code, a «Lo usé» taken back on the day's page, Progreso's step for a weak area when a week test is next, an earlier unit's own petal, a week test that went badly, and smaller things), the voice of the clips (the tag «voz sintética» wherever a synthetic clip is offered, a clip really playing, the speaker named by the clip's cues, the clips the voice must not say and a build without sound, Progreso's page on the voice and its switch; the words lesson's note per word; a sound file held back or refused by the test's own server on each of the eight screens that play clips: waiting, arrived, failed, too long in coming; what the worker has stored once there is a plan and when the learner moves on to the next unit; what each screen says with the voice off; the model's strip of the speaking game's comparison really playing its clip; the placement check's line when a clip that is there will not start, played with an audio output that never runs), the app around the screens: an Android phone's way in, the system's back, focus and zoom, a paste taken back, the screens that load later; and finding one's way and the words: the week arrows, a sealed day looked at again that moves nothing, and a lesson of it done again that seals nothing a second time (what is saved, and the path, «Hoy», Progreso and the map after the app is closed and opened again), every day of the week named in every state of every whole week and with a week of long titles served in the course's place, the card where the written path ends measured in each written week served as if written to each of its days (every day named, its four doors, the mission's row, a mini exam open, the greeting), the level's map, the notebook's «Mis palabras» (its speakers by the one pattern of the clips) and «Reglas», a rule looked up from the notebook and from the review, the page behind a question against a list of questions placed by hand, the words asked back, a lesson left in that round and the words missed before it was left, a review day left part way, the language each piece of an exam question is marked with, against answers named by hand, and exams and the clock (part K: a week test, a mini exam and a day's step put aside for 25 minutes and brought back with the clock where it was, the two orders in which a phone tells a page that it is back, a page frozen without a word, a page hidden while its timers go on running as a tab in the background does, the phone's clock moved; the level exam's parts on a clock of their own behind the pause sheet, whose heading takes the focus, never over a sheet that asks, and the listening part heard and read; a reading's stopwatch; the placement check's two plays when the page being hidden cuts a clip; what the level exam takes, on the exam tab and in the briefing, against the exam file and the clips' lengths; a part of the level exam left under way and opened again with what was picked or written and the time that was left, the quit sheet's «Salir» leaving nothing of it and the pause sheet's «Salir del examen» keeping it, a sitting saved by the build published before, which the test reads from the repository's history, a learner with no day with study yet who leaves part 1 under way and is not taken for one whose days were lost, the first part of an exam begun again counting as a day, a sitting given up in one of two tabs, what one tab hands in staying when the other tab, left inside that part, is put aside again, a second attempt given up in one tab and going on in the other, and a sitting out of its days that does not come back over a new one; a week test and a mini exam left under way and opened again on the question reached, with the answers and the seconds that were left, the run taken away by the result and by «Salir sin guardar», a day's three questions never kept, what does not fit among the saved runs dropped alone, two tabs each with a test under way, two tabs with the same test (the one that is behind takes no answers back), and a save that went through each of the two builds published before), and the week test's «Escucha» questions heard (part L: the player in every state of its sound, with no clip recorded and with a clip that the test puts under the question's id, the two plays, a play that the page being hidden cut short, the way to read, the clock that waits while the clip is on its way, the sound that stops with the run, the files a mini exam asks for when it opens and asks for again after one could not be fetched, the leave sheet's sentence while the clock waits, a question heard twice that can still be read, what the notebook's review says once a clip has played, a long question's replies brought into view, a run's plays and read marks read back and taken through two builds published before, the test's first page saying what is heard by where each clip stands, and the number of questions read, kept in the result, said in the week test's bar and taken through those builds)) and `platform-test.js` (phone sizes, iPhone and Android, the install page in each browser, the Home Screen, the page's first paint, offline (with the sound that is stored ahead: the unit in use, the next one and the speaking game's, each downloaded once and no other file of the level; the two screens whose sound comes only when they open going without it), updates, the manifest and icons, the typefaces, every screen's frame, tap targets, headings, languages; the screens with a learner in unit 1, with one in the last written week, with one back after days and behind the plan (Progreso's list measured against its fold), with one at the end of the written path and with one two days into the second week (the week path by its arrows, the callout's names, the level's map, the notebook's segments, a rule looked up, the words asked back: those also on the smallest iPhone), the shell's own notices, and the states of «saying it yourself, and the good moments» (the round, the answer sheets, every written day sealed with its mission, the week path with the mission's row, Progreso's «Acerca de» and its pages, the first thread's sheet, every written unit whole) and of «exams and the clock» (the runner's band when the learner is back, the level exam's briefing and its pause sheet over a part, the exam tab with what each part takes and with a sitting under way, a part opened again (a running part has no heading of its own, so in those two states a heading that is not an `<h1>` first, or a sheet without a heading of its own, is an error), and a week test and a mini exam left under way: the week test's first page, the tab's card and the runner opened again) and of the week test's questions that are heard (the question as it opens and with its line opened to read, each with no clip recorded and with a clip that the check puts under the question's id, the question heard twice and met again with the voice turned off, its clip on its way with the clock waiting and the leave sheet over it, the result's rows with what was said, the first page's line about what is heard, alone, over the line of a test left under way and with the voice turned off, and the bar of the week test's result that says «sin audio»), each looked at on the 390x844 phone and measured for cut-offs at 375x667). Their screenshots go to `check/out/`, which is not kept. A third, `live-test.js`, looks at the public site itself (see "The public site"). A fourth, `voice-test.py`, checks the tool that makes the voice (`tools/make-tts.py`), not the app. Without the voice's models, in a second: which cuts a line is tried with, what the voice is given before a line that is cut at its onset, where that cut falls on a made-up wave and where it is not made, which takes of a row are said under `--verify`, in which order, and which one is kept, a take's record there and back, and what `tools/hear-sound.py` asks of the tool when a take is said again. Where the voice's models are, in under a minute more: that kept takes are said again sample for sample, and that the onset cut of real words is at the quietest place of the stretch the voice notes describe. |

## Build and check

Needs Node 22.

```
node tools/assemble-unit.mjs a1 2      # merge one unit's day files into its unit file (here A1 unit 2, into content/a1/u02.json)
node tools/build-course.mjs            # check every content file and write project/gn-course-*.js and gn-extra.js
node tools/build-course.mjs --check    # check only
node tools/lint-board.mjs project/*.dc.html
node tools/smoke-boards.mjs            # every board, alone, inside the prototype with a fresh state, with the sample state, on a day that is not written yet, and in each moment another board imports it with
```

The build stops a file that is not in Unicode NFC, writes the puso as anything but the apostrophe U+0027, carries a
combining tilde outside g̃, has unbalanced markup, an answer out of range, options that repeat once their marks are
removed, a build item whose `full` does not match its tiles, a day without its parts, a title that differs from the
syllabus, an arrow outside a «Cómo se forma» rule (the interface typeface has none), or a grammar question whose
`point` (the teach page it drills, which «Ver la regla» opens) names a point that is not written; it warns, unit by
unit, of grammar questions that name no page at all. It cannot tell whether a `point` names the right page of a
day's two: the points were read, question by question, and are not proven. Ids carry the level
(`a1u01d4.d5`, `a1u01t.12`), so items never clash across levels.

`smoke-boards.mjs` also reckons the week path for every week of the six levels as if all were written (each session
next in turn, with and without a review waiting, on one session a day and on two, without a mission and with the
mission's row of a day sealed today, of the week on show and of the week before), and fails when a day's title
would leave a day of the week without its name: a title written later cannot cost a day its name unseen. It
reckons the card where the written path ends in the same way, with each unit served as if written to each of its
days and whole (at rest, with a review waiting, with the mission of a day sealed today, with a mini exam open, on
a day of return), prints what that card gives up for a name in how many of those ends and how many names the
greeting has no room for, and fails when a day is left unnamed at rest, when the mission's row costs a name, or
when a level that has lessons leaves a day unnamed with a mini exam open.

## The app

`epua-app/` makes the installable web app (an iPhone's Home Screen app, an Android phone's installed app) from the
canvas's screens, the way Yaoki's `yaoki-app/` does. It plays
the 21 screens of the prototype board (`App.dc.html`) and the spelling pad inside Words, as they are in `project/`, on
Yaoki's screen runtime (Preact). Around them it has its own shell (the prototype board's routing, with the progress kept
on the phone and checked against the course each time the app opens), a first-visit page that explains how to put it on
the Home Screen, and an offline copy of every file. The build copies the screens as they are and changes nothing in
`project/`; it stops when a screen the shell routes has no way in from another screen.

Needs Node 22 and Python 3 with `fonttools` and `brotli`.

```
cd epua-app
npm install                # preact and sharp
bash fetch-fonts.sh        # Nunito and Andika, into ../fonts-src (once)
node build.mjs             # checks the content, writes dist/ and replaces ../docs with it
node check/app-check.js    # the app in Chromium: the first-visit page, every screen, a first day, saved progress, phone sizes, offline, updates
cd ..
node check/flows-test.js   # a learner's flows, by taps, against docs/ (about 75 minutes; ONLY=I, or any of its part letters, runs some parts; its end says the minutes each part took)
node check/platform-test.js   # phones, offline, updates, fonts, frames, tap targets and languages, against docs/ (about 15 minutes)
for d in 1 3 4 5 6; do ONLY=screens FAR_DAY=$d node check/platform-test.js; done   # after a new unit: its screens with each of its days open (the line above looks at day 2)
python3 check/voice-test.py   # the voice tool: the cuts a line is tried with, where the onset cut falls and where it is not made, the takes of a row under --verify and which is kept, a take's record there and back (a second); where the voice's models are, also kept takes said again sample for sample and the onset cut on real words (under a minute)
```

`platform-test.js` looks at every screen three ways: fresh, with a learner in unit 1, and with a second learner in the
last written week, so that a new unit's longer words, titles and passages are in front of the same inspection (nothing
out of the frame or cut, no line broken at a puso, no stop or comma starting a line without its word, taps of 44 px).
`FAR_DAY` says which day of that week the second learner has open: unit 5 was landed with all six.

`flows-test.js` runs the builds published before this one for its checks about older copies of the app: the built
site of each is read from the repository's history (`git archive <commit> docs`, written out under
`check/out/published/`) and served at this build's address, so both read and write one save. Where that history is
not there (a shallow clone, no git), those checks are not run and do not count as passed: the run says «SKIPPED»
where it leaves them out and again at its end, where its last line then reads «FLOWS TEST INCOMPLETE: every check
that ran passed, but N GROUP(S) OF CHECKS WERE NOT RUN», and it ends with exit code 3, so a script that waits for
the suite does not take such a run for a pass either (1 is a failing check, 2 a run that broke). Two lists name
those builds: `FORM1`, six builds of form 1 that were committed after the site stopped being deployed (none was
served to a phone; they stand for what a build of form 1 may write), and `SERVED`, the seven that were served
(step R27 runs the first and the last of the five that write over a newer save, step R28 the first one's page).

Two things about the machine that runs the checks are kept out of their verdict. `flows-test.js` counts days (a mistake
is due tomorrow, the day after a sealed day is the next one's), so a run that midnight would fall into waits for the
date to change before its first tap (`FLOWS_NOWAIT=1` starts at once, and the run then says at its end that the date
changed): a run begun at 23:58 once failed three checks for that alone. And Chromium warns when a preloaded typeface
is not used within a few seconds of a page's load, which is what a page looks like on a machine busy with something
else: the three checks count those lines apart from a page's console problems and say them once, with the pages they
came from. That each preloaded face is asked for at the address the style sheet uses and draws the first paint is
checked on its own, and `platform-test.js` still fails when a face that was late on one of the screens drew no glyph
on any of them. Every console problem of `platform-test.js` now says which page it came from.

The build makes Nunito's 500, 700 and 800 from its variable font, cuts both typefaces down to the characters the app
shows, and stops if either lacks a Guarani letter. Andika's Reserved Font Names may not be used for a modified copy, so
its subsets are named EpuaText, and the app's copies of the screens say `'EpuaText'` where the canvas says `'Andika'`.
The licences are in `docs/licenses.txt`.

`docs/` is the built site. Every address in it is relative, so any https folder works. To put it on the web: Settings →
Pages → Deploy from a branch, the branch that holds `docs/`, folder `/docs`; the app is then at
https://jorycook.github.io/Epu-/ (the folder is the repository's name as GitHub spells it, and its capital letter is
part of the address: the same address in small letters is not found). `platform-test.js` serves the build under that
same folder name, so the key of the saved progress and the name of the cache it checks are the ones a phone has on the
public site. The empty `.nojekyll` file tells GitHub to serve the files as they are. A new build has
a new version; a phone that has the app fetches it by itself and switches to it on the week path or the goal screen,
never in a lesson. The page and the app's script carry one mark, a hash of the page as built (`data-gn-doc` on
`<html>`, `DOC` in `gn-app.js`): a page loaded again at the instant the newer service worker takes charge is the
page of the build before with the scripts of the new one, and may lack a script the new build asks for (the page of
the first build served loads no sound index). The script has a page that is not its build's loaded once more, before
anything is read or drawn, and once only for a mark (kept for the tab under the save's key with `.doc`), so a server
that mixes two builds for longer does not have the page loaded for ever.

**The public site.** GitHub Pages served this branch's `docs/` from 4 to 17 November 2026, seven builds in all
(`f8b610e`, `322ec06`, `a55427c`, `b15a8cb`, `d0aaaa3`, `2d31297`, `4f8da7e`; the fifth was live for a week, from
10 to 17 November). On 18 November the Pages setting was pointed at `main`, which holds no site, and nothing was
deployed until 22 December 2026, when the setting above was made again: the site has served the build of `f5affd5`
(version `a8478825b9`) since. The builds committed between `4f8da7e` and that one reached no phone, and no check
said that the site was off. `node check/live-test.js` now looks at the site itself: every file it serves is compared
byte for byte with `docs/`, and a first visit goes by taps on an iPhone's screen from the install page to the first
lesson, hears a clip, and does the same again with the network cut. It needs the site's host and is run after a
push, once Pages has deployed; it is not one of the suites that run on a build before it is committed. A phone that
still holds one of the seven builds takes the newest one in one opening and loses nothing by it; what a page of one of them that was left open can do to a newer build's save is
under "Saved progress across builds" below.

On the iPhone: open the address in Safari, tap Share (Compartir), then Add to Home Screen (Agregar a pantalla de
inicio), then open Epu'ã from its icon once while online. After that it works offline. In Safari the app first shows a
page that says the same, with a button to go on in the browser; that choice is remembered for a week, and then the
page is offered once more (a browser may empty what it keeps for a site left alone for a week, so the icon is the
safer home). Progress is kept on the phone only, by each copy of
the app (the folder's address is part of its name). Two tabs of the app share it: what one tab saves is added to what
the other saved, never written over it, and each tab takes the other's changes at its next quiet moment (the week path,
the goal, a tab). A tab writes when something that is saved changed, never because it was opened or looked at: the
app opened in a second tab, its tabs and a day's page looked at, leaves the save to the letter as it was. What a tab adds is what the learner did in it since it last read or wrote the save, never what it
merely still held: a «lo usé» mark taken back in one tab stays taken back when the other tab saves, and a sealed
day's page counts «esta semana N, en total N» from what is saved. The page of a rule is saved together with the day
it belongs to, so a page turned in one tab is never taken for the page of the day the other tab picked. A tab that is
behind in an exam or a test takes nothing back from the one that is further on. And when one tab puts another
progress in the place of the one both held (everything erased, a new start after that, a progress code pasted, or
one of these taken back with «Deshacer»), the other tab's progress ends at once, on whatever screen it stands, in a
lesson, a test or a part of the level exam too: it saves nothing of what it held and opens again on what is stored,
the goal screen at its first question after an erase. A
browser that keeps nothing gets a notice on the goal screen and the week path.

On an Android phone: open the address in Chrome. The install page is shown there too, with Android's own steps (the
browser's menu, «Instalar app»); as soon as Chrome offers to install the app, the page shows one button, «Instalar
Epu'ã», which puts Chrome's own question. On Android the installed app and the browser share what is saved, so the
page says so and offers no code to copy. A browser other than Chrome (Samsung Internet, Firefox) is sent to Chrome
when its menu has no «Instalar app»; Chrome keeps its own storage, so the app installed from there starts empty: when
that browser already holds progress, the page promises the same progress only for an install made from it («Instalada
desde Samsung Internet, tu progreso es el mismo…»), and a row offers the code for the other way («Desde Chrome la app
empieza vacía: llevá tu progreso con este código»). A page opened inside another app (a link tapped in Instagram,
Facebook or TikTok opens in that app's own browser) cannot be installed from there, and what it saves stays inside
that app: the steps then start with the way out of it («Abrí esta página en Chrome» on Android; on an iPhone, where
such a page has no Share menu of Safari's, «Abrí esta página en Safari», then «En Safari, tocá Compartir»), and on
both systems the page says where the progress stays and offers its code when there is some to take along. Where a
browser's bars leave the screens under 0.85 of
the design's size (a Galaxy A15 in Chrome draws them at 0.81, against 0.92 from its icon; an iPhone 14 in Safari at
0.83, an iPhone SE at 0.69), the page says the app looks smaller there and larger from the Home Screen. The manifest
carries a second pair of icons for Android's launchers (`"purpose": "maskable"`): the same art at 80 %, standing on
the tile's bottom edge, so the whole face lies inside the circle every launcher keeps (at full size a launcher's mask
cut the ear and the tip of the snout).

The system's back (Android's gesture or key, a browser's back button) does what the screen's own X or back arrow
does: it closes an open sheet, steps back in the goal screen, leaves a lesson for the day and the day for the week
path, and from the week path it leaves the app. Each screen marks its own way back for the app (`data-gn-back`, on
the X or the arrow of its header and on the round's X of the two games; BRIEF-core §2), and the system's back
presses it: where that control asks first (the pause of Escribir and Hablar, «¿Salir del examen?», «¿Salir de la
prueba?» in a week test or a mini exam part way), the system's back asks first too. A sheet closes by its scrim; a
sheet with no scrim stays open, unless it marks the button back should mean (the pause's «Continuar»). For all that
the tab's history holds one entry for each step the app is away from the screen it opens on: added when a tap leads
deeper, taken off, one at a time, when a tap leads back up. When a back is answered without a step up (a sheet that
opens, or stays), the app steps forward again onto the entry the back has just left, so back pressed again and again
with no touch in between never falls out of the app from inside a screen. The address never changes.
`check/flows-test.js` compares the system's back with a tap on the screen's own control on every routed screen and
in a round or an exam under way. (It is checked through Chromium's history; a phone's own gesture is still to be
tried on a phone.)

A first visit shows something at once and downloads the app once. The page carries its own first paint (the icon, the
name, «Cargando…») and asks for the four faces of the first screen straight away. Only the screens a visit starts on
are loaded with the page (`assets/screens.js`: the shell, the install page, the goal screen, the week path and the
day, about 77 kB as the web host sends them); the other eighteen and the spelling pad (`assets/screens-more.js`, about
371 kB) come in once the page is up, and a screen asked for sooner gets a waiting note (with the way back, «Tapykue ·
Volver», after five seconds: on a connection that stalls an app from the Home Screen has no back of its own), or, if
the file cannot be fetched, a note that says so with a way to try again. A first paint that never ends says so too:
when one of the page's own scripts cannot be fetched, «Cargando…» gives way to «No se pudo cargar. Revisá tu conexión
y abrí la página de nuevo.»; when the app is still not up after 20 seconds, to «Está tardando…». A unit's
sound comes after the screens, and none before there is a plan: a first visit, still on the goal screen, fetches no
sound at all. With a plan the engine asks for the unit's file with the first screen, but no screen of the first file
plays a clip and one unit's sound (about 450 kB as sent) is larger than all the later screens together, so the app
holds that request back until the screens are in, and a control that is asked for a clip meanwhile says «Cargando el
audio…» (see «Sound»). Letting the sound go as soon as the learner asks for a screen of the later file was tried and
taken out again. It only matters where the later screens are not stored yet and there is a plan already (a new phone
after a paste), and there it traded a longer wait for a shorter one. Measured on 17 November (Chromium, a cold cache,
the learner tapping straight through to the first lesson, CPU slowed four times): with the request held, at 1.6 Mbit/s
the lesson is up at 4.5 s and its clip is in at 6.8 s; at 400 kbit/s the lesson is up at 15.1 s and the clip at 24.4 s.
With the sound let go early the lesson was up at 5.6 s and 21.3 s and the clip in at 6.6 s and 24.3 s: the sound
shares the line with the screens, so it was in no sooner and the lesson was up later.
The offline worker stores every file under a hash of its content: on a first visit it takes what the browser has just
downloaded for the page instead of downloading it again, a new build downloads only the files that changed, and a file
that is not this build's is never stored (it is asked for again, past every copy; if that fails the install waits).
A sound file is stored the same way, the first time it is used or when the app names it to the worker: once, however
many ask for it at the same moment, and from the browser's own copy when the page fetched it before the worker was in
charge. The level's sound is megabytes (ten files, 7.3 MB as they are and 4.5 MB as a host sends them, for A1 today),
so the whole of it is never fetched behind the learner's back. Once there is a plan the app names three files to have
ahead of time, for use without a connection (`gnCourse.soundAhead`): the unit in use, the unit after it, and the
speaking game's (47 kB as sent), the practice that should work anywhere; when the learner moves on to a unit, the one
after it follows. The level exam's and the placement check's files are fetched the first time their screen opens, and
stored then. Measured on 17 November as a host sends the files: a first session fetches 39 files and 1.79 MB, 1.03 MB
of it sound (units 1 and 2 and Hablar), and none of the sound before the plan is made; until then it fetched 43 files
and 3.00 MB, 2.26 MB of it sound, all seven files, the first of them on the goal screen. When the browser says the
learner saves data (`navigator.connection.saveData`) nothing is named ahead: only the file of the unit that is opened
is fetched and stored, and Progreso's «Voz sintética» says so; it says what the phone stores in the other case too, and
what a unit weighs. A sound file that could not be fetched is asked for again once from the next screen that wants
it, also when only that screen's controls ask for it (another unit's file, for a mini exam's questions or a word of
the notebook), and at once when the browser says the connection is back; none is fetched while the learner has the
synthetic voice turned off.

Saved progress is looked after. Once there is a plan the app asks the browser to keep what is saved
(`navigator.storage.persist`). In Safari on an iPhone the install page, and once a week the week path of a tab kept
open, say that Safari deletes what a page saved when the page is not opened for a week; the week path's notice has a
button, «Qué hacer», that opens the install page again (the steps to the Home Screen, and the code that takes the
progress there; that page is one step from the week path, and the system's back leads back with nothing chosen). A
pasted progress code can be taken back («Deshacer», on the week path and the goal screen) until something is studied
on the pasted progress or the app is opened again: the first thing done withdraws the offer, so taking a paste back
never throws study away. The progress can also be erased, from Progreso's «Acerca de»: the page asks first and
offers the progress code before anything else; the app then starts again on the goal screen as on a first visit, and
the same notice offers to take the erasing back («Progreso borrado», «Deshacer»); the switch of
the synthetic voice, a setting, is kept. Unlike a paste's, that offer is still there when the app is opened again:
an erase would leave nothing behind, so what was erased is kept beside the save (under the save's key with
`.erased`) until the erasing is taken back, the notice is closed, or something is saved on the new start, and it is
cleared then, also when it is another tab of the app that saves on the new start: «Deshacer» would throw away what
was done there. An empty save is
written, the key is not removed, and it carries a new mark (`born`, beside `v` and `course`: a number that is new
each time the whole progress of a copy is replaced, by an erase or by a pasted code, and that comes back with the old
save when the replacing is taken back; a save that was never replaced has none, and a progress code carries none).
Another tab of the app knows by that mark that the progress it holds is gone: it takes the fresh start at once, on
the goal screen, and writes nothing of what it holds over it. What counts as a progress, for a code to be taken, for
the install page to offer to take it along and for an erase to keep a way back, is anything a learner did: an answer
of the goal screen, a plan, a day's steps, a result, a mistake, a word typed, a «lo usé» mark, and a week test, a
mini exam or a sitting of the level exam left under way.

**Saved progress across builds.** The save says which form it is in (`v`) and how much course the build that wrote
it had (`course`: for each level
with something written, the number of its written sessions). This build writes form 2. A copy of the app keeps off
every save that it could damage: a save with a higher form number, and a save of its own form whose course is
larger at any level (a level the copy has no written session of counts as none), are read as far as that copy
understands them and never written over. Its week path then says «Hay una versión más nueva de la app» and asks to
open the app again. A tab that was open when the other build saved ends where it stands, in a lesson or a test as
well, and opens again on the week path under that notice: at once when the browser tells it, and at its next
change, or when it is shown again, when the browser did not. A copy that keeps off the save lets its learner look
around (the tabs, a day's page, the pages of a rule); the first thing that would have to be saved (an answer that
counts, a word written, a place marked) puts it back on the week path under the notice, and that change is not
taken into the app's memory at all, so no screen of such a copy ever says that a day is sealed or a result kept.
«Copiar mi progreso» in such a copy gives the save whole, as it is stored, under the form and the measure it names:
the later build takes that code whole, and a copy like this one refuses it as it refuses any later build's code. A
progress code from a later build is refused, and the sheet says why («Ese código es de una versión más nueva de la
app. Cerrá la app, abrila de nuevo y pegalo otra vez.»); a code that cannot be read at all keeps its own words
(«Ese código no sirve…»).

Opening the app again brings the newer build, which is all the notice needs to say as long as a newer build exists.
Two things see to that. First, the build refuses to make a site whose saves the site published before it would
make it keep off: `build.mjs` reads the form number and the measure of the site in `docs/` of the last commit (or of
the folder that `EPUA_PUBLISHED` names) and stops when this build's form number is lower, or when the form number is
the same and some level has fewer written sessions. Content that is withdrawn needs the form number raised (`SAVE_V`
in `src/gn-app.js`, `FORM` in the checks), and `flows-test.js` checks the same of the built site (step R22). Second,
a copy that finds itself opened again, as the same build, on a save of its own form that says more course than it
has, no longer asks for what did not help. (The first time a copy keeps off a save it leaves a note beside it,
under the save's key with `.fenced`: this build's name, form and measure; the note goes when the copy opens on a
save it can write.) Its notice then says «Esta versión no guarda tu progreso» and offers «Seguir acá», which stores
the save as this build reads it in the later one's place, under a new mark: what this build does not know of it is
left out (the notebook entries of questions it does not have, the count of the words written in a day whose words
it does not have). The notice then offers «Deshacer», which stores the later save again to the letter, until
something is studied or the app is closed. Erasing and pasting a code work in such a copy as everywhere, each with
its own way back to the save as it was. A save with a higher form number stays kept off at every opening: what it
holds could be read wrongly here.

The builds of form 1 are of two kinds. The later ones (the two that were served on 17 November 2026 and those
committed after them) keep off a save of a higher form when they study: each looks at the save before it writes a
change, in a tab that was open all along too. Their erasing and their pasting do not look (they ask what the tab
remembers of the save), so a tab of such a build that the browser did not tell can still erase everything, or paste
a code, over a save of form 2: it writes form 1, with no mark. To this build a save of form 1 found where its tab
last read or wrote form 2 is another progress, like a save with another mark: the tab ends at once and writes
nothing on it, and what that build erased is still offered back when the app is opened again («Progreso borrado»,
«Deshacer»). A tab of such a build that is in a lesson when this build saves goes on to the end of its day and says
that the day is sealed, although it saves nothing more: this build cannot change what that tab says. What it can do
is write nothing while it is only looked at (above), so a newer build opened beside a lesson under way does not by
itself take that lesson out of the save.

The five builds that were served from 4 to 17 November 2026 know of no form but their own. A page of one of them
that is still open when this build saves (a tab left in a lesson or on one of the tabs' screens; on the week path
such a page becomes the new build) writes the save again in form 1, with the fields it knows and nothing else: once
by itself, when it first hears of a save, and again at every change of its own. Form 1 as those builds write it
cannot hold the voice's switch, the days with study, the «lo usé» log, a test left under way, the later steps of a
day, a mini exam's result, or a notebook entry on a question their course does not have; all of that used to be
lost without a word, and the tab of this build was put back on the week path. So this build stores its save twice:
under the save's key and, to the letter, under that key with `.copy`, a name those builds do not know. The copy is
written with every save of this form and goes when the save does. A save of a lower form that goes on from the copy
is read made whole from the copy wherever this build reads a save: the app opened, another tab's save heard, a
change added to what is stored, a progress code made. What the older page did is kept (a step, a result, a mistake,
a word, a place marked, another level chosen), what it could not hold is put back, and the tab of this build goes
on where it stands, in a lesson or a test as well. Nothing is written for that: the next change this build saves
stores the whole again in form 2. The week path says «Una versión vieja guardó tu progreso. Acá no se perdió nada.
Si la tenés abierta en otra pestaña, cerrala.»

What goes on from the copy. Such a page adds its change to what is stored at that moment, takes no step of a day
and no week test back, and begins no plan again (but on its goal screen, in the one visit in which the plan was
made). So its save has, for every level the copy has a plan for, a plan begun the same day, and every step of a
day and every week test the copy has; and over a progress not begun yet (a fresh start, after «Borrar mi progreso»
too) it writes that same fresh start, so the offer «Progreso borrado · Deshacer» stays on the screen. A save of a
lower form that is not so is another progress, as above: a code pasted in such a page, the one way those builds
have of putting another progress there. The copy is then a copy of nothing that is stored, and this build takes it
away where it finds that out (the one thing it writes for what it reads), so that the pasted progress is never made
whole from the one it replaced, however far it is studied on in that page. A save of a lower form with a later
build's copy beside it (such a page wrote over a later build's save) is that build's to make whole: a tab of this
build keeps off it as it keeps off a later build's own save, and leaves the copy alone. The notice of an old
version goes with the progress it was about: an erase or a pasted code in this build ends it, «Deshacer» brings it
back, and a fresh start is never told it. Step R27 of `flows-test.js` runs all of this with the first and the last
of the five builds, and shows with the last build that was served (one of the two that keep off) that a place marked
in its page is not saved and that this build's save and its copy stay as they are, to the letter.

Left as it is. A code pasted in such a page that was begun the same day as the progress it replaces and has every
step and week test of it (the learner's other copy of the app, further on) passes for the same progress: the
voice's switch, the days with study, the places marked and the later steps stay, and the two notebooks and lists of
words are joined. A place marked in such a page and again in this build the same day is counted twice (the older
page says which week, not which day). A save of such a page that crosses one of this build's within a millisecond
or two (two tabs tapped at once) lacks what that save added; when that was a first step of a day or a week test's
result, it is taken for another progress, as it was before. With no copy (the browser had no room for it)
everything is as it was before. A step taken in such a page on a progress that was just erased here closes the way
back to the erased one, as any study on a fresh start does. What the older page itself shows cannot be changed: it
goes on with its own course's days and its own count of what is due. And every build of form 1 answers a progress
code of this build with «Ese código no sirve…», which is not true of the code: it is a newer build's, and the app
opened once while online takes it.

The rule for the builds to come: a build that starts to save something which an older build of the same form would
lose or misread raises the form number; a build that only has more course does nothing, because its larger measure
already keeps the smaller copies off; and a build never has less course than the one published before it under the
same form number. Fields at the top of a save that this build does not know are carried as they are. Notebook
entries, results and steps of a day that it does not know are not carried: the form number and the measure see to
it that no copy meets them, unless its learner chooses to go on with it («Seguir acá»).

A new key inside the plan is such a thing, and has a rule of its own. The plan's `more` (what a plan remembers of
the course written after it was made: see «The plan stays the plan the learner made» below) is dropped by every
build that does not know it: such a build lays the plan out over everything written, as all builds did before, and
saves the plan without the key at its next change, so the arrival is forgotten for good. No learner meets that,
because the first build that knows `more` is published together with a new unit: its saves say more course than
any build before it had, and every one of those keeps off them. So the rule is this: the first build that knows a
new key of the plan is also the first with more course, or the form number is raised. The flows test shows both
halves with the builds as they were published (part P, step P7): the site of 27 December and the one before it keep
off a save with `more` that says one unit more than they have, and the site of 27 December, given such a save that
says the course it has itself, reads it, calls the learner late as it always did, and writes the plan back without
`more`.

A save of form 1 and a progress code of form 1 are read whole, and will be for good (a learner may update months
from now). Three things in them are read in their own way. First, `doneMore`: the builds of form 1 after the first
two kept the «Decir» round said and the count of written words a second time beside `done`, because the first two
builds drop what they do not know inside `done` and carry what stands beside it. What a save of form 1 holds there
is put back into `done`; a save of form 2 has no such copy and none is read from it. Second, the week's «lo usé»
chips: the first two builds went on writing them into `exposure` after the log existed, so each place of that
week which the log does not hold for that week is counted once, as that week's entry (a chip taken back in such a
copy cannot be known, and stays counted). Third, the page of a rule that was left part way (`tp`) is read as 0:
the builds before the page belonged to the day picked could leave the page of another day's rule there, and
nothing in the save says which kind it is, so one rule opens at its first form once, at the update. The tests left
under way (`runs`) came with a later build of form 1; the builds before it carry the field as it is, and a run
that comes home in a save of form 1 after one of them finished its test is dropped when it is read.

These notices cover no control: on the week path
the notice is laid exactly over the week's card (the box the screen marks `data-gn-note`), on the goal screen it
sits above the bottom buttons, and it is not drawn while a sheet is open.

For a screen reader and a keyboard: the page's title names the screen («Epu'ã · Camino de la semana»), a new screen's
heading takes the focus (every screen opens on an `<h1>`, and the stage is the page's `<main>`), an open sheet takes
the focus and puts what is behind it out of reach until it closes, and the focus then returns to the control that
opened it: the control tapped, also where a tapped button gets no focus of its own, as on an iPhone (played in
Chromium by a tap that moves no focus; VoiceOver itself is still to be tried on a phone). A tap that takes its own
control away and leads to another page of the same screen (a lesson's next step) puts the focus on that page's
heading instead of nowhere, unless the screen says itself what the tap did, in a live region (an answer checked, an
exam ended). The app's notice comes before the screen in the reading order, and the week test's result names
itself in its heading («Prueba de la semana: 17 de 20»). (Three states inside a screen still start without an
`<h1>`: the questions of the placement check and of the level exam, and Hablar's round; `platform-test.js` lists
them, and there a tap inside the screen leaves the focus where the browser puts it.) The page can be pinched larger; only the two games played with both thumbs (Escribir, Hablar) keep two fingers
from zooming.

## How the app works

- **Who it is for first:** urban, Spanish-dominant Paraguayans of about 18 to 35 who understand some Guarani but do not
  speak it ("entiendo pero no hablo"); then professionals who must serve Guarani speakers (health, justice, public
  counters), the diaspora and the Argentines of the Litoral, and foreigners living in Paraguay (notes G3).
- **The goal screen has three real steps:** why and where (up to two reasons and the places); where you start (two
  separate scales, understanding and speaking; a gap of two steps or more offers the placement check); your plan (level,
  minutes a day, an optional target date, the ritual). The placement check (12 to 15 minutes) gives a two-part profile,
  such as Comprensión B1 · Producción A2, and the plan starts at the production level. Each of its audios can be
  heard twice; a play that a call or the lock screen cut before its end is not one of the two.
- **The week and the day are Yaoki's:** five study days, a review day and a week test. A study day is three lessons:
  grammar (teach, compare, drill, exam-style), words (at A1 and A2 a short "Sonido y letra" step, then the scene,
  then a round that asks the scene's words back, «¿Te acordás?»: a meaning is shown and the learner taps the word on
  the board, where another word of the scene that means it too is right as well, and the words missed stay marked;
  then spelling with the Guarani keyboard, then one exam-format question) and a reading or listening item (the
  reading's stopwatch is advisory and counts only the time at the screen).
  A word typed once is not asked again, except on the review day, which asks for the week's hard words once more. A
  lesson left part way opens where it was left: in that round at its prompt, and on a review day at the word it had
  reached. The writing step's counter counts the words written before as well, so a lesson left on its second word of
  four opens again at «2 / 4». The grammar lesson's practice questions keep their place while the app stays open:
  after the cross or the system's back, «Seguir con la práctica» opens the question that was in front, with what was
  answered on it, for as long as the learner stays with that day. That place is kept in the page's memory and is not
  saved, so after a reload the questions start at the first again. A rule left on its second page is offered from
  there too: while the rule is not finished, the day's button reads «Seguir con la regla» and opens the page that
  was left, and the card's head still opens the rule from its first form. The page of the rule is saved with the day
  that was picked and belongs to that day alone: it holds through the week path, Progreso, a mini exam and a return to
  the app for as long as the same day is picked, and goes back to the first form when another day is picked or the plan
  is saved again. A sealed day read again starts its rule at the first form and saves no page, and a day that is next
  by the plan without having been picked starts at the first form too, so the page of one rule is never offered for
  another. The day's page says about how long its three lessons take while the day is still to do or under way («HOY ·
  TRES LECCIONES · UNOS 15 MIN»): the estimate is reckoned from the day's own content (the words of its explanations,
  its questions of each kind, the lines of its dialogue or its text) with assumed seconds for each kind of step, the
  middle of a brisk learner and a careful one rounded to five minutes, and it has not been timed with learners
  (`gnCourse.dayMinutes`; the one table of seconds is in `project/gn-course.js`). A mistake comes back
  after 1, 3 and 7 days; three right answers in a row clear it. The week path shows one week: the week of the session in
  use, else of the next one due, and once every written week is whole, the last of them; two arrows at its top show
  the weeks before and after (a week ahead locked, its days named; a week behind with its stamps, each a way back
  into its day; «Hoy» leads to the week of the day that is next). A sealed day opened again, from a stamp or from
  the level's map, is looked at and not picked: nothing saved moves, and the app closed and opened again shows the
  learner's own week. Every day of the week shows its name beside the callout that opens a day or a test: on the
  path, or, where the callout covers a label, in a row at the callout's foot; when the rows do not fit, the callout
  makes itself shorter (a line of small print gives way, then the review's row and the button stand side by side),
  and a check reckons every week of the six levels so that no title can cost a day its name. Two taller cards cannot
  hold every row and name the days they have room for: the greeting after days away, with its buttons, and the card
  where the written path ends. An exam-style run (a day's
  step, a week test, a mini exam) is saved when it ends, its errors and its result in the same moment: however its
  result page is left, or the app closed on it, the exam stays taken. Left part way, a week test or a mini exam with
  something answered asks first («¿Salir de la prueba? Si salís ahora se pierden tus respuestas…»), by its cross and
  by the system's back alike; a day's three questions are left at once. The run's clock counts only the time at the
  screen: while the page is hidden (a call, the lock screen, another app) the seconds left stand still, a tick that
  comes more than three seconds late gives the gap back, and on the return the band says once, in its note's place,
  «El reloj esperó mientras no estabas.» The time a result keeps is the time at the screen. With the page in front
  the clock runs out as it always did, and that ends the run. A week test or a mini exam left under way is kept as
  it stands, in the saved field `runs` under the test's id: the ids of its questions in order, the answers so far,
  the question reached, the seconds left and when it was last kept. It is written at each «Siguiente» and when the
  page is hidden; the result takes it away in the same change that saves it, and so does «Salir sin guardar». A
  page the phone dropped therefore does not end the test: its first page offers «Seguir con la prueba» in the
  place of «Empezar la prueba», with one line reckoned from the run («Vas por la pregunta 6 de 20 y te quedan
  14:26.»), the Examen tab's card of a mini exam says the same line beside «Seguir», and the runner opens on the
  question reached with the answers and the seconds that were left, its band saying once «Seguís donde estabas.»
  A day's three questions are never kept, and a test with nothing answered keeps nothing. A run is dropped when it
  is read back if its test no longer asks the questions it holds, if anything in it does not fit, or if its test
  has a result that is not older than the run (a week test is taken once: any result); it is dropped alone, and the
  rest of the save is kept. With two tabs open, a tab's change to a run replaces that run only, and a run that a
  tab took away stays away. A tab that is behind takes nothing back: a run of the other tab that has reached a
  later question stays in the save, whether the tab behind saves its own run (it was left in the runner and is
  hidden again, or it rested on the test's first page and began anew) or gives it up.
  A week test's three «Escucha» questions are heard. The question prints its scene and what it asks, never the
  line, and between it and the replies stands the placement check's counted player. There are two plays, each
  started by the learner; the replies stay shut until the first play has ended, and a play that the page being
  hidden cut short is not counted. With no clip to play (not recorded yet, the sound file not loaded, the voice
  turned off) the player says which, and one tap opens the line under «Transcripción», with who says it, and the
  replies with it. That holds whatever the plays so far: a question heard twice, and met again without its clip
  when the test is opened again, can still be read. With the clip in, «No puedo escuchar: leer lo que se dice»
  does the same for a learner who cannot listen now, and a clip that will not start says «No se pudo reproducir
  el audio: así se dice.» and opens
  the line too. While the clip of the question on screen is on its way the clock waits for a second reason: the
  band and the timer say «Reloj en pausa: cargando el audio», the replies stay shut, and nothing starts by itself
  when the file comes. That wait ends when the engine says that the clip is in, failed or late. The leave sheet
  says what the clock does: «El reloj sigue mientras decidís.», and «El reloj espera mientras se carga el audio.»
  for as long as the clock waits behind it. Nothing else holds the clock, neither a tap nor reading, and it runs
  while a clip plays. The sound stops when the clock runs
  out, on the leave sheet, and when the question or the run is left. When it opens, the runner asks for the sound
  of every question it will play, so a mini exam, whose heard questions are other units', has their files long
  before it reaches them; a file that could not be fetched then is asked for again the next time the mini exam is
  opened. A run keeps each question's plays and whether it was read (`p` and `r`, beside the
  answers), each checked when the run is read back, so a page dropped and opened again gives no play back. A run
  kept before the player existed has neither: a heard question it had answered is taken as read, because that
  build printed the line. On the result page the row of a heard question prints what was said under
  «Transcripción» and plays nothing, and its head says «sin audio» when the question was read («18 · Escucha · sin
  audio»). The test's first page says it before the clock starts, in one line over the button (over the line about
  a test left under way, where there is one). The line counts the test's questions that are heard and asks the
  engine where the clip of each stands: «3 preguntas se escuchan. Si no podés escuchar ahora, las leés.» counts
  those whose clip is in or on its way. When none of them has a clip to play the line gives the reason in the
  engine's opening words and says that they are read: «Apagaste la voz sintética: las 3 preguntas de escucha se
  leen.», and in the same way «No se pudo cargar el audio: …» and «Todavía no está grabado: …». The shell draws the
  page again when a sound file comes in, fails or is late, so the line follows the sound. A test with no question
  that is heard has no such line. The saved result remembers how many questions of an area were read: the runner
  writes `read` beside the area's `right` and `of` (`areas.listening.read`), only when it is more than none, and
  the app keeps it when it reads the save back if it is a whole number from 0 to the area's `of` (anything else
  is left out alone). The week test's page then says it in that area's bar, after the score, and in the bar's name
  for a screen reader: «sin audio» when every question of the area was read, «2 sin audio» otherwise. A result
  saved before this has no such number and reads as none read. A build from before it leaves the number out when
  it writes the save again, and loses nothing else: the bar then says the score alone.
- **Saying it yourself.** A day's drill ends with a short round, «Decir»: up to three of the day's own example
  sentences, one at a time, in Spanish; the learner says it aloud in Guarani, taps «Ver cómo se dice» to see it (and
  to hear it, where it has a clip), and marks how it went: «Me salió», «Casi», «No me salió» (that one comes back once).
  Nothing is typed and nothing is listened to: no phone recognises spoken Guarani, and the screen says so («Nadie te
  escucha: la app no reconoce la voz.»). The round can be left for later («Ahora no puedo hablar · Saltar»): the day
  goes on without it and its page offers it once more, beside «Al examen». No content was written for it: the
  phrases are the lessons' own examples, those that are one speaker's single line (a dialogue, or a question with its
  answer after it, is read on the teach page, not said); the review day's round is made of the week's. The course's
  build (`tools/build-course.mjs`) stops on a written study day whose round has fewer than three phrases, and lists
  each form that has no phrase to say (two have none today, the first of unit 1 day 4 and the second of unit 3 day 4:
  their rounds are filled by the day's other form).
- **The good moments say what was done.** A right answer in the drill is met by Kaguare and by the reason of the
  right option alone; why the others are wrong is one tap away («Ver por qué las otras no»). A sealed day shows
  Kaguare cheering, the week's stamp card with the new stamp, what the day came to («Hoy: 2 formas, 7 palabras, 3
  escritas y 3 frases dichas.»: the words written are the ones its lesson had written, not the day's list, of which
  a word typed before is not asked again; the number is said only where the save proves it, which is when it is the
  day's whole list or when the day carries the mark that its writing began under the count, `kb`, set as the lesson
  leaves its scene. A lesson in which one of the first two builds wrote words without counting them has a count
  that is too small, and such a day leaves the written words out, as a day from before the count does), what waits
  in the notebook and what follows, and gives one thing to do
  outside the app: the mission, one phrase of the day for a place the goal screen was given («Mandá algo en guaraní
  por WhatsApp. Por ejemplo: …»), with «Copiar» and «Lo usé». The phrase is picked by rule from the day's examples,
  or named by the day's content where the rule's choice reads oddly (the optional `mission` of a day file,
  `brief/CONTENT-BRIEF.md`). The week path carries the mission of a day sealed today. «Lo usé» and
  Progreso's chips («Hoy usé el guaraní») write a dated log that nobody checks; Progreso counts it («esta semana 2 ·
  en total 5»), and what a learner marked in the week before the log existed is counted in. A «Lo usé» tapped by
  mistake is taken back on the day's page, the day of the tap («Deshacer», beside «Lo usaste»), as a chip is by a
  second tap; a mission with no place named has no chip, so its page is the only way back. The week test that makes
  a unit whole shows the level's ñandutí with the unit's petal («¡Tejiste el pétalo 1 de 8!») and, one tap away, the
  ñandutí large with the unit's days as what the learner now knows (under the 60 % line, as what the unit held:
  «En esta unidad viste»; with two weak areas or more the unit is told in one line, so that the result still shows
  where the mistakes went); the goal's first thread is woven on a sheet that shows the ñandutí large.
- **About the app, and something odd.** Progreso's «Acerca de» says which build this is, what is written of each
  level (counted from the course), that the lessons still wait for a native teacher's review, whose voice the audio
  is (one sentence, with the way to the page that explains it) and the licences, and it is where the progress can be
  erased (above). Every explanation of an answer (the drill, the review, an exam's result) ends with «¿Algo raro?
  Avisar»: the app has nowhere to send a report, so it hands the phone a short text (the build, the question's id,
  what was answered) for the learner to send to whoever gave them the app, through the share menu, else the
  clipboard, else shown to copy.
- **The review that waits is put in front of the day.** The Cuaderno tab carries the number due today on the four tab
  bars, and the week path's callout and the day's page a row, «Antes de empezar: 3 para repasar · unos 2 min», that
  opens the review; the review ends with «Seguir con el día 4». A day's review has a size, set by the size of a day
  chosen with the goal («Suave», «Normal» or «Intenso», saved as 15, 30 or 45): a third of that number at 0.6 minutes a
  question (8, 16 or 25 questions), the oldest first. The lessons are the same for the three sizes, so the goal screen's
  chips say what a day asks with each, reckoned: the lessons of a day of that level (the median of its written days'
  estimates) and that review, «20 min», «25 min» and «30 min» today, under «Minutos por día · lecciones y repaso»;
  what is left waits for the next days, and the notebook says so («Hay 45 esperando. Hoy van las 16 más viejas…»). In
  the notebook an entry that is due keeps what was answered and holds its right answer back until it is reviewed, and
  the review shows a choice's options in another order than the lesson's, the right answer where neither the lesson
  had it nor the question's last review on time, one, three or seven days before (it takes two of the other places
  in turn, by the day's parity; a review made a day late finds it where it was). The review's cross closes it to the
  screen it was opened from (the week path's row, the day's row or the notebook).
- **A place to look things up.** The ñandutí on Progreso opens the level's map: every unit with its title, how many
  of its days are sealed and its week test's score, and its seven sessions as marks; a sealed day opens again from
  there («DÍA SELLADO»). The notebook has three segments: «Errores» (the mistakes and their review), «Mis palabras»
  (the words of the sealed days, a week at a time, each with its meaning and its speaker) and «Reglas» (the forms of
  those days, each a way to its page). Under a mistake, in the notebook and in the review's verdict, «Ver la regla»
  opens the page the question drills. The lessons say which page that is: each grammar question of a day, of a
  review day and of a week test names its page (`point`, in the day files), read question by question against the
  pages, and nothing is guessed from a question's words. That reading is all that stands behind a `point`: the
  course's build checks that the page named exists, not that it is the right one, and the flows test compares the
  built course with a list of questions placed by hand, three at least of every written unit (177 today: 20 of
  unit 5, two of whose points a second reading moved to the day's other page, «Ikatúpa aike?» and the answer to
  «Mávapepa…?»; and all 68 of unit 6, placed by two readers who saw the ten pages and the questions and not the
  page the lesson named, nor each other's reading. They agreed with the lesson on 65 and moved three: a question
  whose four options differ in the person only went from the page of «aháta» to the page of the persons, and two
  build questions of day 3, in which only the order of the pieces of a verb with -ta can go wrong, went to the pages
  of day 1 that say how such a verb is put together; and all 68 of unit 7, placed the same way on 27 December:
  readers and lesson agreed on 66, a question on ko, pe, amo and umi that had named unit 4's page went to its day's
  own page, which says ko and pe in that very question, and a build question that joins a place and -pe keeps the
  page of unit 3 that teaches it, which the readers did not have). A question of a unit that does not name its pages yet is
  offered «Ver las reglas del día», the day's first page with no form claimed, and one of a review day or a week
  test, nothing. The page leads back to where the learner was, and looking a rule up studies nothing and moves
  nothing. The rest of it is read from the lessons that are already on the phone.
- **Each language is marked as what it is.** A question mixes Spanish and Guarani (a Spanish question about a
  Guarani word, a dialogue with a stage direction, Spanish meanings as options). One rule in the engine
  (`gnCourse.langOf`, `gnCourse.tongues`) says which is which, by the course's own vocabulary, and the notebook, its
  review and the exam-style runner mark the question, each option and each result row with it, so that a screen
  reader reads each with the right voice.
- **The plan can be made again.** The date chip on the week path («faltan 40 días», or «a tu ritmo») opens the goal
  screen at its third step, with «Guardar el plan» and «Cancelar»; behind the plan or past its date, Progreso offers
  the same door («Epu'ã ha eñepyrũjey», «Rearmar mi plan»). A plan made again starts today at the session the learner
  had reached, and lays out only what is left (`plan.from`, the sessions behind the learner; read from a save, it is
never more than the sessions done in a row from the level's first, so a plan cannot date sessions nobody did before
its start and count them as days behind). The door is one step from the screen that opened it: its
  arrow, «Cancelar» and the system's back lead back there in one press, with nothing saved (the first-run questions
  are not walked through again).
- **The plan reckons with what is written.** While a level is written in part, the plan is laid out over its
  written sessions only: the goal screen says so («7 de 8 unidades escritas · 49 sesiones», «Entra lo escrito, una
  sesión por día. La otra unidad se abre cuando esté escrita.»), the week path asks for as many sessions a
  day as those need, and a learner who has done everything written reads «Al día con lo escrito» on Progreso,
  whatever the date, with no offer to make the plan again (the week path's chip then says «al día» where it would
  say «fecha pasada»). The numbers are counted from the course (`gnCourse.written`), so a level written whole says
  what it always said. A level with nothing written says «En preparación» in the pace chip's place on Progreso
  and draws no date chip on the week path: there is no plan to be on time with.
- **The plan stays the plan the learner made.** When a build with more of the level opens a save, nothing about the
  learner's standing changes: the sessions the plan was laid over keep their days, the pace and the count of days
  behind stay what they were (none, if there were none), and the new sessions come after them, one a day, the
  first of them on the day the phone first met the larger course at the earliest. Nobody is late for a session
  that did not exist. Before, the plan was laid out again over everything written: a learner who had finished and
  waited read «19 días atrás», and a plan with a date grew tighter overnight. For this the plan remembers each
  arrival (`plan.more`, pairs of how many sessions of the level were written before it and the day; the engine's
  `laid` and `gnCourse.moreOk`). The shell notes an arrival where it reads a save whose measure of the level is
  smaller than its own (`checked`, `arrive` in `gn-app.js`), and writes it with the next thing the app saves:
  opening the app still writes nothing. A save of form 1 names no measure, so it is taken from what the save shows:
  the builds of form 1 had 7, 28 or 35 sessions of A1, and a save that names a field only the last ones wrote, or
  holds a session past the 28th, was laid over 35; one that names a field no build with 7 wrote, or holds a session
  past the 7th, over 28; any other over 7. That is never more than the phone had. With no date, or a date the new
  sessions still end before, nothing new is said. Where they end past the days kept for review and the level exam,
  Progreso keeps the learner's own standing («Vas al día») and offers «Rearmar mi plan» in a quiet row that says
  why: «Se abrió la unidad 8. Tu plan todavía no la cuenta.» (two units: «Se abrieron las unidades 7 y 8.»; a unit
  that is not complete: «Hay sesiones nuevas en la unidad 8.»). A plan made again is laid over everything written
  that day and remembers no arrival. A learner who was behind stays behind by the same days and keeps the row they
  had («Epu'ã ha eñepyrũjey»). The plans that the builds of 22 and 27 December 2026 laid out again are not mended:
  their saves do not say when the phone met units 6 and 7.
- **Days with study, and the return.** The app keeps the days on which something was done (a lesson step, a test, a
  review answer, a practice section opened); opening the app is not study. The week path shows the last seven days,
  Progreso counts them («12 días con estudio · volviste 2 veces»), and after two days or more away the week path
  greets the learner back: Kaguare up on his hind legs, «Opu'ã · Se levantó», and where to start (the review that
  waits, called «algo corto» only while it takes five minutes or less; or, after a week or more, the last review day
  sealed, named as what it is: «Empezá por el repaso de la semana 2, que ya sellaste.») before the next new day. A
  save from before the app kept the days, which already holds things studied, is marked (`seenLate`): its count
  begins on the day of the update, and Progreso says so («3 días con estudio desde el 16/11») for the record's first
  30 days, while the count is far under what the learner did. A part of the level exam left under way with nothing
  handed in is not something studied: a learner whose first act is to begin the exam is not marked for it, and the
  first part handed in is the first day. The note and the returns do not fit the line together,
  so after those days the line reads as everyone's, with the returns («34 días con estudio · volviste 2 veces»). No
  earlier day is made up from the moments the save does carry. For a screen reader nothing is left out for want of
  room and no date is said in figures: the line is named «3 días con estudio desde el 16 de noviembre. Volviste una
  vez.», and the week path's seven days count only the days on record («Tus últimos 7 días: 1 día con estudio desde
  el 16 de noviembre; de antes no hay registro. Hoy ya estudiaste.»), since a day before the record began is drawn
  as a faint dot, not as a day without study.
- **Six levels:** A1 Acceso 8 units, A2 Plataforma 10, B1 Umbral 10, B2 Avanzado 10, C1 Dominio operativo eficaz 8,
  C2 Maestría 6: 52 units, 260 study days. A1 and A2 hold the core morphology; B1 and B2 clauses, word formation,
  evidentials and Jopara as grammar; C1 register and the State's Guarani (the Constitution, Ley 4251, legal and
  administrative Guarani, the media, the Academy's new words); C2 literature, oral tradition, the other Guarani
  varieties (to know, not to master), proverbs and humour, and translation (notes G7).
- **The level exam** follows the DELE: five parts (reading, listening, mediation, writing, speaking) in two groups;
  Apto needs 60 % in each group and no part under 40 %. Reading, listening and Guarani-to-Spanish mediation are scored by
  the app; writing, speaking and Spanish-to-Guarani mediation are rated against a rubric and sample answers, by the learner
  (rated again after 48 hours, the lower score kept) or by a teacher. No CEFR framework or certificate exists for Guarani
  anywhere (notes G6), so the app calls its result a constancia, never a certificate. A part on a clock of its own
  (reading, mediation, writing, and listening when it is read from its transcript) counts only the time at the
  screen: when the app is put aside (a call, the lock screen, another app) the part waits behind the pause sheet
  the listening part always had («En pausa»), which here covers the paper, and its clock goes on at «Seguir»; a
  tick that comes more than three seconds late does the same. The pause sheet never opens over a sheet that asks
  something (the answer sheet, a hand-in, the quit sheet): there the clock waits while the page is hidden and goes
  on by itself when it is back. With the page in front a part's time still runs out, and the part is handed in as
  it was. A part under way is kept as it stands in the sitting's own record (`exams[level]`, with the fields it
  already had): on each answer or datum picked, when the writing box loses the focus, when the page is hidden and
  when the message is handed in, with the seconds its clock has used so far (`used.Pn`). A page the phone dropped
  therefore opens the part again with what was picked or written, and its clock goes on from what was left; the screen
  says «Seguís con el tiempo que te quedaba.» A part still counts as handed in only at its hand-in. The message of
  part 4 is handed in before its rating, and its sheet says that the text cannot be changed after that: the sitting
  carries a mark from «Entregar» until the part is handed in (`p4In`, a checked key of the sitting), and while it is
  set part 4 opens at its rating, with no box to write in. «Salir» from the quit sheet gives the part up, as that
  sheet says: what was kept of it goes, and with nothing handed in nothing of the sitting is left. «Salir del examen»
  on the pause sheet takes nothing back: that sheet says that the part goes on from where it was, so the part is left
  as it stands, as when the app is closed there, and the tab offers it again. With two tabs open, what one tab hands
  in stays when the other, left inside that part, is hidden again or gives its part up: what a tab saves of an exam
  never replaces what the other tab saved further on (more parts handed in, the message of part 4 handed in, a
  finished result, an exam passed). A second attempt that one tab gives up, which puts the last result back, goes on
  in the other tab if that tab is still inside it.
  The exam tab and the exam's briefing say what each part takes, reckoned by one function of the engine
  (`gnCourse.examTimes`) from the exam file and the clips: a part on a clock says its limit («hasta 25 min»), the
  listening part the time its audios take (for each one the time to read, the clip twice and the time to answer,
  rounded up to a minute: «2 audios · cerca de 1 min» with the recorded clips), or its clock when it will be read
  from its transcript («hasta 20 min»), and the oral part what its task allows («hasta 1 min»); the card and the
  briefing give the sum rounded up to 5 minutes («hasta 55 min»). While the level's last unit is not written, the
  tab says how many are («Lo ideal: después de la unidad 8. Hoy hay 7 escritas.»). Before it, each half of a level
  has a mini exam: 20 of that half's week-test questions (6 words, 8 grammar, 3 reading, 3 listening, as many from each
  unit) on a 20-minute clock, open once the last of those week tests is done. A1's first one exists (units 1 to 4);
  where the written path ends, the week path's card and Progreso's next step name it while it is open and not taken.
- **Read, type, speak** are sections of the same app, not separate installs, reached from Progreso ("Más práctica":
  Emoñe'ẽ · Leer, Ehai · Escribir, Eñe'ẽ · Hablá), from a sealed day («¿Un rato más?») and, where the written path
  ends, from the week path's card («Mientras tanto», with the notebook); each closes to the screen it was opened
  from. Leer shows a text and, while a phrase is held, its parts (prefix, root, suffix) with Spanish glosses, the
  word's meaning and the grammar pattern; never the
  translation of the whole sentence. Escribir is the typing game, on the phone, with the app's own keyboard (the Guarani
  row ã ẽ ĩ õ ũ ỹ g̃ ' first). Hablar has no speech recognition, because no phone or browser recognises Guarani: the learner
  hears a word and picks it from its minimal pair, or says a phrase aloud, compares it with the model and rates the take
  (recording the learner's voice is still to come: today the app says so, and on the canvas a button stands in for it).
- **The voice is a program's for now, and the app says so.** Until a person records the course, its audio is a
  synthetic voice: every control that plays one carries the small tag «voz sintética», Progreso explains what it is,
  what it does badly and that recordings by native speakers will replace it, and a switch there turns it off. What
  the voice says badly is not said at all: those words and phrases show written, with «todavía no está grabado». A
  clip that is still on its way says «Cargando el audio…» and waits, one that could not be loaded says so, and with
  the voice off the screens say that the learner turned it off, and where it is turned on again.
- **It rewards accuracy, getting up again and showing up, never speed:** no leaderboards, no lives, no timers in practice.

## The look

Yaoki's system is kept exactly: the ground, the ink, the indigo, the teal for right and red for wrong, gold for tests,
2 px ink outlines with hard offset shadows, the radii, the type scale, the graph paper, the tab bar, the 50 px and 34 px
left for the phone's bars. The accent that Yaoki gives to the daruma's vermilion becomes tajy (lapacho) pink: `#C2336F`
for rings and marks, `#B02A63` for text and the ritual button, `#FCE4EE` for tints. Kaguare's fur is `#EDC27C` and his
vest a warm near-black, `#2A2120`.

Each level is a ñandutí, the lace rosette of Itauguá, that Kaguare wears pinned to his black vest. Before the goal it is
only its frame, the radial threads with nothing woven; setting the goal weaves the hub and the first ring round it
("Tejé el primer hilo"); each unit finished fills a petal; passing the
level exam weaves the rim. `gnCourse.rosette()` draws it the same way on every screen. The done stamp is a pink ring with a tick, the
comeback stamp says Opu'ã ("se levantó"), and a clean answer earns ¡Iporãiterei!.

The interface is set in Nunito and Guarani text in Andika (SIL's literacy face). Yaoki's own faces do not work here:
M PLUS Rounded 1c puts the tilde of g̃ over the next letter, and Klee One lacks ỹ. The canvas loads both through one Google
Fonts link that asks for only the characters the app uses, which keeps g and its combining tilde in the same file: with
Google's default split files, Chrome draws g̃ (and a capital G̃) in a fallback font.

## The words

The interface is Spanish, in the voseo of Paraguay and the River Plate ("Elegí", "Escuchá", "Tocá"). Guarani appears
first where Yaoki puts Japanese first, but only words taken from real localisations (Firefox, MediaWiki, LibreOffice,
Common Voice): Ñepyrũ · Empezar, Upeigua · Siguiente, Tapykue · Volver, Ehendu · Escuchar, Jehechajey · Repaso, Oĩma ·
Listo, Opu'ã · Se levantó. Where no attested Guarani exists (racha, sello, cuaderno, gramática, nivel, constancia), the word
stays Spanish. The glossary, with its sources and confidence, is in `brief/BRIEF-design.md`.

The app names its variety, guaraní paraguayo, teaches standard spelling (the Academy's alphabet of 2015) and the Guarani
people speak today, Spanish loans included.

## What is written

- **The syllabus of all six levels:** every unit and the title of every study day, so each level's week path exists;
  days not written (A1 unit 8 and the five other levels) show "En preparación", as Yaoki's 準備中.
- **A1 units 1 to 7, in full:** seven of the level's eight units. Each unit is five study days, the review day and a
  20-question week test, 92 items; `node tools/build-course.mjs --check` counts 42 days written (the seven review days
  among them) and 644 items.
  - Unit 1, "Mba'éichapa · Saludos y sonidos": greetings and farewells; saying who (che, nde, and the two "nosotros",
    ñande and ore); che réra; questions with -pa; Aguyje and courtesy.
  - Unit 2, "¿Quién hace qué?": the person prefixes a-, re-, o-; ja-/ña-, ro- and pe- for the plural; -pe/-me, "en, a";
    -gui, "de, desde"; the negation nd-…-i.
  - Unit 3, "¿Cómo estás?": che-/nde- for states and qualities, with no "estar"; areal "yo hago" against chendal "a mí
    me pasa"; the nominal sentence, with no "ser"; yes-or-no questions with -pa and piko, and their answers; stress and
    the accent mark.
  - Unit 4, "Mi familia": possession with che and nde; the plural -kuéra, -nguéra after a nasal; the demonstratives ko,
    pe, amo; máva, "quién", and mba'e, "qué"; the numbers 1 to 5, and Spanish numbers in speech.
  - Unit 5, "Mi día": the verbs in ai-, rei-, oi- (to know, to want, to live); the day's routine and the parts of the
    day; the hour and the days of the week, which talk says in Spanish; Moõpa and Araka'épa, "dónde" and "cuándo";
    -pe and -me on a person, with chéve, ndéve and ichupe. Written on 22 November from the shared plan of units 5 to
    8, after the four before it.
  - Unit 6, "Ayer y mañana": -ta for what one is going to do (aháta, akarúta; Mba'épa rejapóta?, Rehótapa?); kuri
    for what one did (ahákuri, oúkuri), and the bare verb beside a word that says when; kuehe, ko árape and ko'ẽrõ,
    "ayer, hoy, mañana", with the part of the day (kuehe ka'aru, ko'ẽrõ pyhareve); nd-…-mo'ãi for what one is not
    going to do (ndahamo'ãi, ndoumo'ãi); and a message about the weekend, with one verb after another (aháta ajogua)
    and the invitation Rejútapa? Written on 21 December from the plan of units 6 to 8
    (`notes/PLAN-a1-u06-u08.md`).
  - Unit 7, "En el mercado y en la mesa": oĩ and ndaipóri for what there is and what there is not (Oĩpa chipa?,
    Ndaipóri, Opáma); the price, Mboýpa ovale ko kesu?, with the number in Spanish, as talk says it (Diez mil.), and
    hepy and ndahepýi, "caro" and "no es caro"; -se for what one wants to do (ahase, ajapose, ajoguase; Mba'épa
    rejapose?; ndahaséi); ndive, "con", a word of its own after a name (che sy ndive) and joined to che, nde and
    ha'e (chendive, nendive, hendive); and the verb of eating and drinking, ha'u, re'u, ho'u, ja'u, ro'u, pe'u,
    with tereré and the food of a Paraguayan table (Jaterere!). Written on 27 December from the same plan.

  The titles a learner reads (the week path, the day's heading, Progreso) say what the day lets you do or say, with the
  form after a colon where it helps to find the day again: "Decir quién hace qué: a-, re-, o-", "Decir que no: nd-…-i",
  "Mi mamá, tu papá: che sy, nde ru". The grammar's own names for the points (prefijos areales, predicados chendales,
  oración nominal) stand beside each title in `notes/G7-six-level-syllabus.md`, for editors; a lesson uses one only
  where it explains it. A day's file carries the title of `content/levels.json` word for word: the build stops when
  they differ.

  Every study day's sound step has a focus of its own, 35 in all: unit 1 covers the oral vowels, the nasal vowels, the
  y, the puso and typing the Guarani letters; units 2 to 4 cover j and h, the soft r, ch, ñ, g̃, v, k, the letters mb,
  nd, ng, nt, the u that always sounds, nasal harmony, the nasal tilde, and stress and the accent mark (where stress
  falls without a mark, with a suffix, on two vowels together, and when -kuéra takes it); unit 5 covers two vowels in
  one syllable (aiko) and in two (moõ, oĩ), syllables that end in a vowel, the stress of aravo and arete, which no
  mark shows, and goes back to nasal harmony under its own name, «Repaso»; unit 6 covers the stress that stays
  where it was when -ta or kuri is added (oúta, oúkuri), two nasal tildes in one word (ko'ẽrõ), the puso before a
  nasal vowel (ndahamo'ãi) and the g that is soft at the start of a word too, and opens with the accent mark before
  a suffix, again as a «Repaso»; unit 7 covers the s that writes what Spanish writes with z and soft c (asuka,
  sevói), the stress that -se takes (ahase, ndahaséi) and ndive loose and joined (che sy ndive, chendive), and goes
  back twice, each time as a «Repaso»: to the v, which writes Spanish b and v (sevói, ovale), and to the y that is
  a word of its own (y, ka'ay). Those four are the only foci that return to an earlier one.
- **The extras:** a placement check (8 can-do statements and 6 questions), a reduced A1 level exam (all five parts, with
  sample answers and the rubric), an original reading text for the reader, 8 minimal pairs for the speaking game and a
  word list for the typing game.

Every Guarani string was checked by two independent reviewers (spelling and morphology; meaning, Spanish and the answer
keys), with corpus counts where the notes had no answer, and the questions were answered by a blind solver who never saw
the keys. Units 2 to 4 went through this file by file: each of a unit's seven files (its six days and the week test)
had the two reviewers and then a fixer, and once the unit was whole a blind solver answered its 92 questions; in each of
the three units all 92 answers matched the keys. After that the sound steps of units 2 to 4 were reworked so that no
focus repeats, in a round with one checker and a fixer. The fixer also rewrote four questions (`a1u03d1.k1`,
`a1u03d2.k1`, `a1u04d1.k1`, `a1u04d4.k1`): they were written after the checker's reading and have not been put to a
blind solver. Unit 5 was written another way, from one plan for units 5 to 8 that had the first four units and their
inventory in front of it and was read twice by an independent checker: a planner laid out the unit, and its days
went in three groups and then the review day with the week test, each from a writer to one checker who read for
form and for meaning and on to a fixer; a blind solver then answered its 92 questions, and all 92 answers matched the
keys. Unit 6 was written on 21 December from a plan of its own for units 6 to 8, which a critic and a second
checker had read on 7 and 13 December and a trial of the voice had gone through: two writers (days 1 to 3; days 4
and 5, the review day and the week test), two independent checkers who each read all seven files, a fixer who
decided their 22 issues, a blind solver whose 92 answers all matched the keys, and a resolver, who then changed one
question (`a1u06d3.e3`: its three tiles also spelt a second real word; no blind solver has seen it as it is now).
On 22 December two more readers, each alone, placed its 68 grammar questions on its ten pages without seeing the
page each lesson named; a third judged the three on which they and the lessons differed, and those three now name
the readers' page (see «A place to look things up»). Unit 7 was written on 27 December from the same plan and the
same way: two writers (days 1 to 3; days 4 and 5, the review day and the week test), two independent checkers, a
fixer who took 16 of their 17 issues (the one left would ask for «che ndive» against «chendive», which the build
cannot offer as two options: it compares options without their accents and spaces), a blind solver whose 92
answers all matched the keys, and a resolver, who then changed eight questions: six so that none offers karu with
a food after it as the wrong answer, since the unit's own texts say it so (`a1u07d5.c1`, `.d1`, `.d2`, `.e1`,
`.e2` and `a1u07t.14`; `a1u07d5.d2` is a new question), one whose clue the solver had read as pointing at a wrong
spelling (`a1u07d3.d1`) and one whose options opened with a capital inside a sentence (`a1u07d1.d2`). No blind
solver has seen those eight as they are now. The same day two more readers, each alone, placed its 68 grammar
questions on its ten pages; they and the lessons agreed on 66, and the two left are the two that named a page of
an earlier unit, which the readers did not have (see «A place to look things up»). Last, the lead corrected one
spelling by the course's own accent rule: «Máva ndivépa?», which the unit had written without its accent, as the
texts at hand do; a teacher is asked which is right.
No second reviewer and no cross-unit audit has read units 5 to 7 yet. The lessons are original. They still need a native teacher's review before they ship: the doubts the
reviewers could not settle are listed in `notes/REVIEW-NEEDED.md`, unit by unit.

## Sound

A1 units 1 to 7 and the extras have sound: 682 clips in ten files (`project/gn-sound-*.js`), 7.3 MB, 21.2 minutes.
**The voice is synthetic**, a stand-in until a person records the course: Meta's MMS-TTS models for Guarani and for
Spanish, one man's voice for every speaker (the man's lines are the same voice lower), under **CC BY-NC 4.0,
non-commercial use only**. These clips may not ship in an app that is sold or carries advertising. Nobody has listened
to them: two speech recognisers heard every take back, and every clip again as the app plays it, decoded from its MP3;
`sound/VOICE.md` is the record of what the voice renders, what it does not, and what a native speaker should hear
first.

793 of the 868 keys a screen can ask for have a clip, the twenty-one «Escucha» questions of the week tests among them
(fifteen since 13 December, unit 6's three since 22 December, unit 7's since 27 December). One of their lines was written another way for the voice: in unit 5's test the father says «Che
rajy, mba'éichapa reiko?», the address first, because the voice says *rajy* at the end of a question as «raje» (a
teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 75 are silent on purpose,
because the voice does not
render what they teach or because a question would be unfair with it: the sound pairs that differ only by a nasal
vowel, mbo'y / mboy, the pairs of «La r, siempre suave», tetã / tetãme, óga / ogakuéra, seventeen words and short
clips that both recognisers hear wrong (unit 7 adds *vosa*, *hũ*, *ha'eño* and, as the words that play of three
sound pairs, *kurusu*, «Tania ndive» and *aháta*; four that were among them until 27 December have a clip since,
cut another way: *ñemuhára*, *ndaipotái*, *hi'ag̃ui* and *vy'a guasu*), two examples of Teach in which both mishear
a word that is silent on its own (one of them a dialogue), a third in which both still write «ñemohára» for
*ñemuhára*, which only its own clip, cut at the onset, says right, two examples of unit 6 that are written only, because
their «sábado» and «domingo» have a d the voice cannot say (one of them a dialogue), an example of unit 7 that is
written only, with the card of its word, because *kílo* has an l the voice cannot say dependably, two of the
eighteen listening lessons (unit 1 day 3, unit 2 day 5), one of the placement's three listening items, and the
slower version of every listening lesson but two. There, as on the canvas's
other boards and in the levels that are not written, a sound control uses Yaoki's silent stand-in (it lights up for as
long as the text would take to say) and says that the audio is not recorded yet. The path, for this voice and for a
person's recordings:

```
node tools/sound-list.mjs A1                       # every clip A1 needs → sound/A1/manifest.json and lista.csv, with the count
python3 tools/make-tts.py --dry-run                # the whole list as the synthetic voice would say it; stops on anything it cannot say
# after any change in content/, sound/respell.json or sound/silent.json: say only the clips whose text, voice or respelling changed, keep every other take, make the files again, and hear them as the app plays them
node tools/build-course.mjs && node tools/sound-list.mjs A1 && python3 tools/make-tts.py --out sound/A1/voz --verify --changed && node tools/make-sound.mjs sound/A1/voz --manifest sound/A1/voz/manifest.json --kind synthetic && python3 tools/hear-sound.py sound/A1/voz
node tools/make-sound.mjs <folder of recordings>   # a person's recordings → project/gn-sound-a1-u01.js … and gn-sound-index.js; reports what is still missing
node tools/make-sound.mjs check/fixtures/sound --out /tmp/x --dry-run   # a trial with the test fixtures (short tones)
node check/sound-test.js                           # the whole path in Chromium, with the fixtures, in epua-app/dist-sound
```

- **The list.** `tools/sound-list.mjs` walks the built course (`project/gn-course-a1.js`, `gn-extra.js`) and writes one
  row per clip with the key the screens ask `window.gnSound` for (`a1u01d1.p1.x0` an example, `a1u01d1.w.maitei` a word,
  `a1u01d1.s0a` a word of a sound pair, `a1u01d1.r1` a listening item and `a1u01d1.r1.slow` its slower take, `a1u01t.18` a
  week test's question that is heard, `pl.3` and
  `a1x.4` the placement's and the exam's listening items, `p2.1` and `s0` the speaking game's, `c.check` the exam's test
  tone), the text, its Spanish, the voice (F the woman, the main voice; M the man; N the narrator, in Spanish), where it is
  used and the recording order. A text said already by the same voice is listed with `same` and not recorded again; a
  dialogue is recorded one line at a time (`<key>.l0`, `.l1` …, each line its own voice) and put together by the tool
  (a line is «Who: text» only when Who is a name or a role of one word, or two with a title, in letters of any
  alphabet, so «Moisés:» is a speaker too: an example that merely has a colon in it, «Vicente ndoúi ko ka'aru: oky.»,
  is one sentence).
  Both words of every «Sonido y letra» pair are listed, though the Words step plays only one of the two (its target, the
  same every time): the other word's row carries `"unused": true`. It stays in the list, and is recorded, because a pair
  needs both voices if its words, and with them the word that plays, ever change; the recordings no screen plays today
  come last in the recording order, after the slower takes, and say so in their place of use («hoy no suena»).
  A1 units 1 to 7 and the extras come to 905 recordings for 1331 keys; 143 of the keys are unused, and 37 of the
  recordings serve only those. The list keeps the day it was made while nothing in it changes, so making it again
  from the same course gives the same file.
- **The studio.** `docs/estudio/` (source `epua-app/studio/index.html`) is a page in Spanish for a native speaker: it loads
  the list, shows one line at a time (the Guarani big, in the Guarani face; the Spanish small; the voice and the key),
  records it with the browser's recorder (Safari on the iPhone gives `audio/mp4`, Chrome `audio/webm`), plays it back,
  keeps every take in the browser (IndexedDB, so a session goes on another day) and exports them all as one zip named by
  key, with `voices.json` (name, CC BY 4.0, as notes G4 §6 plans) and `tomas.csv`. It is served next to the app and is not
  part of the install nor of the offline copy. It loads nothing from another site.
- **The files.** `tools/make-sound.mjs <folder>` takes the unpacked zip (or any folder of
  `<key>.wav|flac|mp3|m4a|webm|ogg` with an optional `voices.json`), mixes each take down to mono, trims silence and
  levels it: −16 LUFS as the clip ships, by the measure of BS.1770 taken on the sounding part of the mono mix as if it
  played in a loop, so a word of 300 ms is levelled like a sentence and a stereo take comes out as loud as a mono one;
  and no clip over −1.5 dBTP, the peak being taken on the clip's MP3 decoded again. One gain does the levelling, with
  what the MP3 encoder takes off again allowed for (LAME turns everything down by 0.45 dB at this bit rate; the tool
  measures it). Where that gain would carry a take's highest peaks over the ceiling, those peaks alone are turned
  down for a moment, by 3 dB at the most; a take that would need more stays quieter, and the run ends with the
  loudness of every clip as decoded from its MP3 and names what lands more than 2 LU from the target (one of the
  synthetic voice's clips does since 27 December, *sapatu*, a word of unit 7, at 2.9 LU under it: `sound/VOICE.md`,
  «The sound files» and «27 December: unit 7»). It pads 80 ms before and 150 ms
  after, encodes mono MP3 at 32 kb/s and 24 kHz (what Safari on iOS decodes for Web Audio; Opus it does not) and writes
  `project/gn-sound-a1-u01.js` (one file per unit), `gn-sound-pl.js`, `gn-sound-a1-x.js` and `gn-sound-sp.js`, each
  registering `window.__gnClips[key] = { ms, kind: 'human' | 'synthetic', voice, b }` (`ms` the length of the decoded
  clip; `b` the MP3 as base64, the field Yaoki's player reads; `cues` on a dialogue, where each line ends), and the
  index `project/gn-sound-index.js` (`window.__gnSoundFiles`, `window.__gnSoundVoices`). Only a key a screen can ask
  for gets a clip: a line of a dialogue is heard inside the clip put together from it, and of the two words of a sound
  pair one plays. A file whose clips did not change is left as it is, the day in its first line too, so the hash under
  which a phone stores it stays the same. It reports the keys still
  missing; a take that is silence all along (under 100 ms left after the trim) makes no clip and is listed with them. The
  exam's test tone (`c.check`) is made by the tool, at −20 LUFS, about the level of the voices, so the volume set on it
  suits the listening part. `App.dc.html` loads the index with the course; the engine (`gnCourse.needSound`) fetches a
  unit's file next to `gn-course.js` when the unit is first in use, and the placement's, the exam's or the speaking game's
  file when that screen opens (the first two also when the notebook holds a mistake made there, for Review to play), so
  the phone never holds every unit's sound at once. The app build ships the files but does not install
  them: `sw.js` stores each the first time it is fetched and, once there is a plan, the three the app names ahead of
  time (the unit in use, the unit after it, the speaking game's: «The app», above), under a hash of its content, so a
  new build keeps the unchanged ones. The canvas's other boards keep their stand-ins.
- **The screens** follow the state of a clip, which the engine says in one word (`gnCourse.soundState(key)`), on all
  ten boards that play clips (Teach, Drill, Words, Spell, Listening, Review, Placement, Exam, LevelExam, Hablar). *in*: they play
  it and keep time with it. *none* (nothing is recorded, or the voice must not say it): the stand-in, with «todavía no
  está grabado». *coming* (its sound file is asked for and not in yet: a slow line, the first lesson of a unit): the
  control waits, with a dashed grey look of its own and «cargando el audio…» where the tag goes; tapped, it says
  «Cargando el audio…» in its own line, politely, and gives nothing away: no stand-in runs, no transcript and no word
  shows, no answer opens, and no clock runs (the placement check counts no play, the level exam's pause holds its
  sound check and its start button, «Escuchá y elegí» lets nothing fall, the exam-style runner's clock waits on a
  question that is heard). When the file arrives the control is ready
  with no note left; where a play is free and can be repeated (an example, a phrase of the drill's «Decir» round, a word, a pair, «Escuchar» in the spelling
  pad, the listening lesson, the notebook's play card) the clip that was tapped then plays by itself, as a player
  does after loading, and a second tap or anything else calls that off; where plays are counted or the audio sets the
  pace (the placement check, a week test's question that is heard, the level exam, the model in Hablar, which counts
  as help) the learner starts it.
  *failed* (the file could not be fetched, or is not in 20 s after a control began to wait: the largest unit's file,
  unit 6's, 0.77 MB as sent, is 15.5 s of sending at 400 kbit/s, the slowest line measured, where unit 1's 0.45 MB
  took 9.5 s on 17 November, 9.1 s of them the sending; 20 s
  covers down to about 310 kbit/s): the stand-in, with «No se pudo cargar el audio». A stand-in that has shown something (a transcript, a
  pair's word, a card of Hablar) stays for that item while the screen is open: nothing flips back under the learner
  when the file arrives late. *off* (the learner turned the voice off): the stand-in, with «Apagaste la voz sintética:
  … La activás de nuevo en Progreso.», in Hablar's menu too. The words are the engine's (`gnCourse.soundNote`,
  `soundWhy`), the same on every screen. The words lesson's note belongs to the word it is true of: every silent word
  says it on its own card, and it goes when another word is picked. Listening's «Más despacio 0.8×», shut for a
  lesson whose clip has no slower take, says «Todavía no hay versión lenta», not that something is not recorded.
  **Every screen that offers a synthetic clip says so**, with one small grey tag, «voz
  sintética», next to the control and there before anything is tapped (`gnCourse.synth(key)`, true when
  `gnSound.kind(key)` is `synthetic`): in the head of Teach's examples, of each sound pair, of the notebook's play
  card and of the phrase of the drill's «Decir» round, beside a scene word's meaning, under «Escuchar» in the spelling pad, at the end of the status line in
  Listening, the placement check and the exam-style runner's player, in the level exam's pause and listening part, and in Hablar's dock and
  comparison. It is never in a live region: a screen reader hears what it means once a visit, from the shell, when a
  tag is really drawn (not when a screen merely asks about a clip), and the shell's region is emptied again eight
  seconds later. The pattern for a new screen, the tag and the states, is a few lines (`brief/BRIEF-core.md` §6). Listening's status line and the notebook's play
  card name who is speaking by the clip's own cues, since the two voices of a dialogue are one voice a little apart.
  **Progreso explains the voice** («Voz sintética», in its header): a program's, not a person's, not yet checked by a
  native speaker; what it does badly (the nasal vowels, whose pairs stay silent; one voice for both speakers of a
  dialogue; Spanish names and numbers; and, at times, the stressed syllable, the puso after o, u and y, and the r
  that opens a word); that some words wait in silence for a person's recording; that recordings will replace it; what
  this phone stores of the sound; the credit, with «Licencias», a second page of the sheet that shows the whole of
  `licenses.txt` (one step back from it, by «Volver», a tap outside or the system's back, is the sheet); and a switch, «Usar la voz sintética», saved with the progress (`voice`): off, the player has no
  synthetic clip (`gnSound.synthetic(false)`) and every screen shows its written stand-in.
- **The synthetic voice.** `tools/make-tts.py` says every recorded row of the list with Meta's MMS-TTS
  (`facebook/mms-tts-grn` for Guarani, `facebook/mms-tts-spa` for the narrator; a CPU is enough): each line after a
  carrier phrase that is cut off, every take heard back by two speech recognisers, the best of three kept (of up to
  five for a line of one or two words that opens with r, v, g or s, which is tried with a cut of its own first), and
  what both hear wrong left out. The takes live in `sound/A1/voz` (823 clips as FLAC, 19.9 MB, with the seed of each and
  what was heard; 82 more in `left-out/`, every recording that stays silent, kept for a native listener (two of them, unit 7's
  *sapatu* and *ahase*, are takes that also play under another key: there they are silent as words of a sound pair
  whose other word is); the three
  lines of unit 6's two written-only examples, and unit 7's written-only example and its word, were never said and
  have no clip). They cannot
  be made again sample for sample on another machine, so that folder is kept and added to: `--verify --changed` says
  only what a change of the content touches.
  `tools/hear-sound.py` then applies the same ear to what ships: it decodes every clip of the sound files, cuts the
  dialogues at their cues and has both recognisers hear each line three ways (with silence round it, without its air,
  and bare, as the phone plays it). A clip of one or two words that both hear with wrong letters in two hearings of
  three, an example heard as the form its own lesson calls wrong, and a line in which both mishear a word the voice
  is not allowed to say alone are said again with up to twelve seeds; a take passes when it fails none of this and
  its line is not heard worse as a whole than before, the take that passes replaces the old one, and a clip that
  never passes is silenced by key in `sound/silent.json`, with what was heard (a line of a listening item never by
  the tool: that takes the item's audio, and is a person's decision). What it heard of every line is kept in
  `sound/A1/voz/mp3-heard.json`, so a run on unchanged files hears nothing again. Its first run, on 17 November, said
  twelve recordings again and silenced three examples of Teach, and unit 5's clips passed it as they were made (22
  November); of the week tests' fifteen lines it said one again, and two more were said again by hand, each with a
  seed chosen by what both recognisers wrote of its MP3 (13 December); unit 6's clips passed it as they were made,
  and three lines of its second listening lesson were then said again by hand, the same way, because both
  recognisers wrote «che raháta» for the «che aháta» its answer turns on (22 December); of unit 7's clips it
  silenced one word, *vosa*, after twelve seeds, and said one example again, and three lines were then said again
  by hand: the test's «Máva ndivépa oiko Tania?», the question of one listening lesson and the narrator's opening
  of the other (27 December). None of the 361 clips of one
  or two words is heard wrong, and the 50 of the 736 Guarani lines that
  still are stand in `sound/VOICE.md`: 49 laid out for a native listener to go through with the studio page (`python3 tools/hear-sound.py sound/A1/voz --list` prints them), and one, a line of a slower version, named in the day's part and in the listener's item 23.
  Run with nothing changed, the whole line says nothing, hears nothing, loads no model and leaves every file of
  `sound/` and `project/` byte for byte as it was (17 November: 576 files, 6 minutes 10 seconds, all but two seconds
  of it `make-sound.mjs` encoding every clip again; 22 November, with unit 5: 713 files, 5 minutes 54 seconds; 13 December, with the week tests' clips: 727 files, 6 minutes 52 seconds; 22 December, with unit 6: 858 files, 10 minutes 33 seconds; 27 December, with unit 7: 998 files, 8 minutes 2 seconds); with one text changed, one clip is said and one of the seven
  sound files is written anew (16 November).
  `sound/respell.json` is how the voice is given Spanish names and numbers, `sound/silent.json` what it must not say
  and why. A listener's verdict goes into `silent.json`, and the same line applies it: a clip that is freed there comes
  back from `left-out/` as it is, the very file that was heard, without the voice being run.
  The voice has no f, no dependable l and no bare d, which is why the people of the course have the names
  they have. A synthetic voice teaches the very sounds the course corrects, so the app marks it, a native speaker's
  list of what to hear first is in `sound/VOICE.md`, and the studio's recordings replace it. The licence's notice is
  in `sound/A1/voz/README.md`, in that folder's own clip list (the list of `sound/A1/` states the licence of the
  studio's recordings, CC BY 4.0, which is not these clips'), in every sound file's header and in the app's
  `licenses.txt`.
- **The plan.** Notes G4 §6 estimate 3,850 to 6,200 clips for the six levels, about 11 hours of finished audio, two main
  voices plus guest voices, contracts that cover performer rights, and release under CC BY 4.0. Record A1 first.

## Licences

The typefaces are Nunito (SIL Open Font License 1.1) and Andika (SIL Open Font License 1.1, with the Reserved Font Names
"Andika" and "SIL": a subset that is not SIL's own file must be renamed). The sound player is Yaoki's. The lessons, the
reading text and the sample answers were written for the app.

The clips of the synthetic voice (`sound/A1/voz`, `project/gn-sound-*.js`) were made with Meta AI's MMS-TTS models and
are under **CC BY-NC 4.0**, not CC BY 4.0 like the recordings by a person that are to replace them. The credit the
licence asks for, which the app build writes into `licenses.txt` (it stops on a voice model it has no credit for) and
Progreso's «Voz sintética» gives in short:

> Voz sintética: MMS-TTS guaraní y castellano, de Meta AI (https://huggingface.co/facebook/mms-tts-grn y
> https://huggingface.co/facebook/mms-tts-spa): Pratap et al., «Scaling Speech Technology to 1,000+ Languages», 2023.
> Licencia CC BY-NC 4.0, solo para uso no comercial: https://creativecommons.org/licenses/by-nc/4.0/. Audio generado
> con esos modelos y modificado (recortes, tono) por `tools/make-tts.py`. Sin garantías.

What non-commercial means here: in a free app without advertising, as Epu'ã is today, the clips may be used and
passed on, with that credit and under the same terms; in an app that is sold, sits behind a subscription or carries
advertising they may not, and a person's recordings must replace them first (`sound/VOICE.md`, «The models and the
licence»; a reading of the licence, not legal advice). Notes G4 cover the open data that could feed later work
(Apertium's Guarani–Spanish dictionary under GPL-3.0, Wiktionary, Common Voice Guarani under CC0, Vikipetã under CC BY-SA)
and the copyright terms that apply to Guarani literature (life plus 70 years in Paraguay; US terms differ for works first
published from 1931).
