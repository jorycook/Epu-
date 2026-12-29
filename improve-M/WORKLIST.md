# Group M: Guarani is marked as Guarani on a day in preparation — a static check that says what it cannot follow, and a check of the real pages

Decided by the lead on 29 December 2026, after an independent checker took the board tool's lang check apart
(his report: `/tmp/claude-0/s/063964463969/scratchpad/unit-07/readers3/reports.json`, key `tool`: 18 problems, each
with markup, what Chromium does, what the tool does; his bench of 150 forms and its scripts:
`/tmp/claude-0/s/063964463969/scratchpad/unit-07/readers3/breaker/` — `probes.mjs` the forms, `attack.mjs` runs them
through the tool, Chromium and the app's runtime, `attack.txt` one line per form, `attack.json` the browser's tree
for each, `truth.mjs` the comparison on the 43 real boards, `silent.mjs` the boards that pass in silence,
`planted/` copies of real boards with one form planted. READ THE REPORT WHOLE BEFORE YOU START, and run his bench
first, so that you see the problems yourself.)

This group changes two tools, one suite and the notes. It changes no screen and no code of the app, unless item M2
finds a page that really prints Guarani without its mark (then the board is repaired, and you say so first in your
report: the lead lands it with the next build).

## The rule that is guarded

Every piece of Guarani on a screen stands inside an element marked `lang="gn"` (brief/BRIEF-core.md), so that a
screen reader does not say it as Spanish. A day that is not written yet has a state of its own on four lesson boards
(Teach, Compare, Build, Words: brief/BOARDS.md, «A day that is not written»): «En preparación» and a line that names
the day by its title. The title is Spanish that may quote Guarani («Hay, está y no hay: oĩ, ndaipóri»), so the line
is drawn in the pieces of `C.mixed`, its Guarani in `<span lang="gn">`:

    <sc-for list="{{ noneSegs }}" as="tx" …><sc-if value="{{ tx.gn }}" …><span lang="gn">{{ tx.t }}</span></sc-if><sc-if value="{{ tx.es }}" …>{{ tx.t }}</sc-if></sc-for>

No flow of the app reaches that state while another day is written (the engine never hands a screen a day that is not
written); check/flows-test.js reaches «a day in preparation» in a level served as if nothing were written (look for
`serveAs(NONE)` and the `gntest` hook).

## What is so today (commit 2bd2133 on epua-design)

`tools/smoke-boards.mjs` runs every board's logic without drawing it. One of its runs stands each board on the first
unwritten study day in whose title the engine marks a piece as Guarani (today a2u02d1, piece «peteĩ»), and fails when a
TOP-LEVEL text hole whose string holds that piece is printed outside every `lang="gn"` element. A loop's own holes
(`{{ tx.t }}` above) are left out by design.

1. On that day no top-level text hole of any board holds the title's Guarani: the four boards draw the title through
   the loop above. So the verdict of the run on the 43 real boards never depends on the lang check at all (the checker
   replaced the walk by «every hole is outside» and by «no hole is outside»: the same output, byte for byte). What the
   run really guards is a board that would print the title through a plain top-level hole. NOTHING checks today that
   the pages mark the Guarani of that line: not this tool (loops left out), and no browser suite.
2. The lang check itself follows the tags with a hand-written walk (`outsideGn`, `VOID`, `holesOf`). On the 43 boards
   it holds, hole by hole, what Chromium holds (504 text holes; 435 outside Guarani; 550 occurrences, 476 outside).
   Off today's markup it can be kept silent. Of the checker's 150 forms: 49 the same as the browser; 53 silent misses
   (48 where the app really draws the value outside Guarani); 7 misses that are at least reported as not pairing; 3
   silent only as the app draws it; 17 false alarms and 5 more only as the app draws it; 10 valid forms reported as
   not pairing; 12 real slips reported rightly. The kinds (his numbering in the report, T1 to T18):
   - T8 (and T1, closed for the walk's text in 2bd2133 but still true of the list of text holes): tags are taken out
     with `/<[^>]*>/`, so a `<` that starts no tag (text «2 < 3», a CSS range query in the helmet's style) swallows
     everything up to the next `>`, holes included; and only dotted paths count as holes.
   - T5, T6, T14: a tag is ended at the first `>` even inside a quoted attribute value; `lang` is read only in lower
     case, after white space, with `=`, and also inside another attribute's value; its value is trimmed and
     lower-cased («gn » counts, «gn-PY» does not, a bare `lang` or `lang=""` is not seen as the nearest lang).
   - T4, T11: `/>` is taken to close any tag; a browser ignores the slash on an HTML element that is not void (outside
     svg and math), so the element stays open and takes in what follows. tools/lint-board.mjs takes `/>` on any tag
     as closed too (it refuses only `<dc-import/>`).
   - T2, T7: start tags that make a browser end an open element or move content are not known: a block inside `<p>`,
     a heading in a heading, `a` in `a`, `button` in `button`, content directly in a table, an HTML tag inside `<svg>`.
   - T3: `lang` on `<sc-if>` or `<sc-for>` is taken as a mark; the app's runtime draws no element for them
     (epua-app/src/yk-runtime.js: compileIf, compileFor return a Fragment), so the mark is lost on the page.
   - T9, T13, T16: comments that end `--!>` or are `<!-->`; the text of `<style>` and `<script>` read as tags; things
     that are never printed counted as text holes (an attribute's value after a `>`, the children of `<dc-import>`,
     style text).
   - T12: valid HTML with an end tag left out (`<li>`, `<p>`, `<td>`, `<rt>` …) is reported as not pairing. That is
     loud and the brief asks for every element to be closed: it may stay, said plainly.
   - T15: a `lang` that is a hole (`lang="{{ x }}"`, on 54 tags today, the nearest lang of 10 hole occurrences) is
     never Guarani for the tool, whatever its value in the run.
   - T17, T18: the tool's comments say more than the code does («(default: every board in canvas/project)»: the code
     reads project/; «the first such day»: the first unwritten study day in whose title `C.mixed` marks a piece).
   None of these forms stands in a board today (his greps are in the report).

## Items, in this order

### M1 · The real pages: a browser check that the line of a day in preparation marks its Guarani

What must become true. A part of its own in check/flows-test.js, «M» (listed in the file's header like the others,
run alone with `ONLY=M`), on the built app:
- It reaches each board that draws the state (find them from brief/BOARDS.md and the boards themselves: Teach,
  Compare, Build and Words are the four the brief names; if another board draws a day in preparation with the day's
  title, it is in too, and you say which) on a day that is not written and whose title quotes Guarani. The day and
  its pieces are read from the course (`gnCourse.mixed` of the title), never typed; if the level served holds no such
  day the part says so and FAILS (it must not pass by finding nothing).
- On each page, in the DOM: every text node that holds a Guarani piece of the title has a nearest `[lang]` ancestor
  whose language is Guarani (`gn`, or a tag that begins `gn-`); every Spanish piece of that line has none that is
  Guarani; the whole line reads as the board's sentence with the title in it (so the check is looking at the right
  line); and no `aria-label` on the page holds the title's Guarani (an aria-label cannot say its language: the map's
  check in the same file, near «no name in the map holds Guarani inside an aria-label», is the model).
- It must fail when the mark is lost. Prove it: in a scratch copy of the build take `lang="gn"` off that span (and,
  separately, move it onto the `<sc-if>` round it, which draws no element) and see the part fail with a message that
  names the board and the piece.
- If a page fails on the real build: that is a real fault of a board. Repair the board, say so first in your report.

What must not change: no other part of the suite (group P, in /home/user/epu-iP, is changing check/flows-test.js,
check/platform-test.js, README.md, brief/*.md, project/Progress.dc.html, project/gn-course.js and
epua-app/src/gn-app.js right now: keep your changes to flows-test.js inside your own part and the header's list of
parts, so that the two merge; do not reformat or move anything else).

### M2 · The static check says what it cannot follow, and is never silent where the app prints Guarani unmarked

What must become true, in tools/smoke-boards.mjs (and tools/lint-board.mjs where said):
a. ONE reading of a board's markup, written to HTML's rules for what a board may hold: text; start tags with their
   attributes (names without regard to case; values double-quoted, single-quoted or bare; a `>` inside a quoted value
   is part of the value); end tags; comments, ended as HTML ends them; the text of `<style>` and `<script>`, which is
   no markup and prints nothing; a `<` that starts no tag is text. The list of text holes and the list of holes
   outside Guarani both come from this one reading, text node by text node (a hole cut in two by a tag or a comment
   is no hole).
b. The nearest `lang` decides, by the browser's notion: Guarani is a value that, in lower case, is `gn` or begins with
   `gn-` (not trimmed: «gn » is not Guarani); a bare `lang` or `lang=""` is «no language» and is still the nearest; a
   `lang` that is a hole takes the value the run gives it when the hole is a top-level path the run returns, and is
   not Guarani where the run cannot say (a loop's own item).
c. A tag for which the app's runtime draws no element (read epua-app/src/yk-runtime.js for the list: `sc-if`,
   `sc-for`, and what else it compiles to a Fragment or to nothing) carries no language: the walk does not take its
   `lang` as a mark, and tools/lint-board.mjs refuses a `lang` on such a tag («the mark is lost on the page»).
d. What the walk cannot follow as a browser would is REPORTED, never guessed, and fails the board, with a message
   that names the tag and says why in a sentence someone who did not write the tool understands:
   - tags that do not pair, an end tag left out included (as today; say that HTML allows it and the brief does not);
   - a slash that closes nothing: `<div … />` on an HTML element that is not void, outside `<svg>` and `<math>`
     (inside them a tag closed in itself holds nothing, as today). tools/lint-board.mjs refuses it too;
   - a start tag at which a browser ends an open element or moves content somewhere else (the kinds of T2 and T7, and
     the others the HTML standard's tree construction has: you decide between knowing HTML's rules for them and
     knowing a closed list of the element names a board may use, each with its rule, and reporting any other name as
     not known to the check; say which you chose and why. The 43 boards must pass without a report, and the next tag
     a board comes to use must cost one line in the tool, not a silent miss).
e. Things that are never printed are no text holes: an attribute's value, a comment, style and script text. (The
   children of `<dc-import>`, which the runtime does not draw: your call; a false alarm there is loud, not dangerous.)
f. The verdicts are fixed in the repository as a bench: the forms (the checker's 150 and the ones you add: at least
   every kind of T1 to T16, and a valid twin for each fault, so that the check is seen to tell them apart), each with
   what Chromium holds and what the app's runtime draws, and the tool's expected answer: «inside», «outside», or the
   report. The expectations are not typed by hand: a script (it may need Playwright, like the suites; keep it under
   check/) draws each form in Chromium, through `innerHTML` of a `<template>` as the runtime does and through
   epua-app/src/yk-runtime.js with Preact, and writes or compares them. The plain run of `node tools/smoke-boards.mjs`
   reads the stored bench (no browser) and FAILS when the walk answers a form otherwise; prove that it is not
   vacuous by breaking the walk in a scratch copy.
g. The comments of the tool say what the code does (T17, T18), and what the static run does not cover: the pages' own
   check is part M of check/flows-test.js.

Acceptance, to be shown in your report as counts:
- the 43 boards: the tool's holes outside Guarani are Chromium's, hole by hole (504 / 435; 550 occurrences / 476),
  no report, exit 0, 188 lines «ok» plus whatever lines the bench adds;
- the bench: NO form on which the app draws a hole's value outside Guarani and the tool neither fails the board with
  «Guarani printed as plain text» nor reports it as markup it cannot follow (silent misses: 0, of 48 + 3 today); a
  false alarm only on a form that the tool or lint reports as a fault anyway; every valid form of the kind the boards
  use answered as the browser answers it;
- tools/lint-board.mjs passes the 43 boards with its two new rules, and fails a probe for each.

What must not change: what the tool reports today for exceptions and for holes that renderVals does not return; the
other runs (alone, fresh, sample, the moments); `tools/deep-holes.mjs` (426 unresolved holes).

### M3 · The notes

README.md (the table of tools and the commands under «Build and check»), brief/BOARDS.md («A day that is not
written»: which check guards what), brief/BRIEF-core.md §2 if the two lint rules belong among «what fails silently»:
keep them true, in their plain style. One sentence each is enough.

## Not yours

content/, sound/, docs/, epua-app/src (read only), the screens (unless M1 finds a real fault), the engine. Unit 8 is
being written in /home/user/epu-u6 and group P is being built in /home/user/epu-iP: do not read or touch them.

## Suites for this group (instead of the whole list)

This group changes no code of the app, so the long suites are the lead's at the landing. Run, on your last commit:
`node tools/build-course.mjs --check`, `node tools/lint-board.mjs project/*.dc.html`, `node tools/smoke-boards.mjs`,
`node tools/deep-holes.mjs <scratch>/holes.json` (426), the bench's own script against Chromium, and, on a build of
your worktree (`cd epua-app && EPUA_OUT=dist-m EPUA_DOCS= node build.mjs`), `ONLY=M node ../check/flows-test.js dist-m`.
Do NOT run flows-test whole, nor platform-test, app-check or sound-test.
