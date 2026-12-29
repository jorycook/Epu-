# Group P: a plan that takes in a new unit, and the card where the written path ends

Decided by the lead on 21 December 2026, from the code as it stands after the repair of the saved progress (form 2
of the save), and brought up to date on 29 December (what changed since is said where it matters and in the last
section). Find the code by its words: line numbers are not given. Where this worklist and a comment in the code
differ, this worklist is the decision and the comment is to be made true.

## Why now

A1 has seven written units (49 sessions of 56). Unit 6 was published on 22 December and unit 7 on 27 December,
both WITHOUT this group, which had to wait: whoever held a plan then had it laid out again over the larger course,
and that is what this group mends from now on. Unit 8 is being written now, in another worktree, and other levels
follow. Every one of those publications makes the course a learner's phone holds larger than the course their plan
was laid over. Today the plan is simply laid out again over what is written, and that is wrong for the learner in
three ways. THIS GROUP IS PUBLISHED IN THE SAME BUILD AS UNIT 8: the lead merges both and builds the site once, so
the first build that knows what you add is also the first with 56 sessions of A1. Point 6 of the design leans on
that.

## What you stand on (read these first)

- `project/gn-course.js`, the part headed «the plan»: `laid(settings)`, `C.plan`, `C.status`, `C.fits`,
  `C.reached`, `C.written`. Since the group that made the plan reckon with what is written, only written sessions
  take room; the unwritten ones come one a day after the last written one, «and when they are written the same plan
  is laid out again with them» (that last clause is what this group changes).
- `epua-app/src/gn-app.js`: `planOk(p)` (what a saved plan may hold: `start`, `target`, `pace`, `minutes`, `from`),
  `checked(from)` (every save, code and other tab's text is read through it), and the save's measure of the course:
  `COURSE` (for each level, its written sessions), written into every save as `course`, and `fromLater(s)`, which
  keeps a copy with less course off a save with more. A save of form 1 carries no measure (`formOne(s)`).
- The same file since the second repair of the save rules (commits 9bfa748, 88c1a9f and 8fd4a7b, merged before you
  start; README, «The save says which form it is in», has the rules):
  - a tab writes only when a saved field changed: opening the app and looking around writes nothing. Your pair of
    `more` is therefore written with the next thing saved (design, point 2), never by a look;
  - `gnApp.takes(st, add)`: the shell asks before a change lands in the app's memory. A copy that keeps off a later
    build's save, and a tab whose progress another tab replaced, end where they stand (`replaced()`) and open again
    on what is stored. So a screen says that something was kept from what `app` shows after the change
    (brief/BRIEF-core.md says so now), and your new line in Progreso reads the stored plan, not a tap;
  - `gone(theirs)` and `formAt`: to a tab, a save with another mark, a later build's save, or a save of a lower form
    than it last read is another progress;
  - a copy opened again on a later save of its own form: the marker `KEY + '.fenced'`, `stuck()`, `takeOver()`
    («Seguir acá»: the save as this build reads it is stored in the later one's place) and `took()`. A plan that
    carries `more` must come through `takeOver()` and through `exportProgress()` of a copy kept off (which now gives
    the stored save whole): your strict reading of `more` applies there, and both are cases for your checks.
- `epua-app/build.mjs`, `saveOf()`: a build stops when the site published before it (docs/ of the last commit, or the
  folder named by EPUA_PUBLISHED) has a higher form number or, under the same form, more sessions at a level. Copies
  with one unit fewer are built as flows part R builds them (`withCourse`, `fewer`, `more`, `measureOf`, hoisted to
  the head of part R).
- `check/flows-test.js` since that repair: steps R22 to R26 (R22 the site under test against docs/ of the last
  commit; R23 a tab that stops saving; R24 the copy opened again; R25 its code; R26 an older tab's erase), deaf tabs
  in R14 to R16, and the suite ends with exit code 3 and «FLOWS TEST INCOMPLETE…» when a group of checks was skipped
  (a tree without git history). `check/platform-test.js` has two more shell states (the two new notices).
- `project/Goal.dc.html` makes a plan (a first one, and one made again from the week path's date chip or from
  Progreso's «Rearmar mi plan»: `from` is then the sessions already behind the learner, `C.reached`).
- `project/Progress.dc.html`: the pace chip («Vas al día», «3 días atrás», «A tu ritmo», «Al día con lo escrito»)
  and when «Rearmar mi plan» is offered (`offer`). `project/Main.dc.html`: the week path's chip says the same.
- `check/flows-test.js`: part N (the plan's numbers; it makes its own days and levels by serving the level's file
  changed) and part R, step R14, which already runs a copy of the app with one unit fewer and one with one unit
  more at the same address. That is how you make «the course grew» with real saves: study with the smaller copy,
  then open the larger one. Do not fake the state through the test hook alone where a real save can be made.
- README.md and brief/BRIEF-core.md say what the plan promises; brief/BOARDS.md what each board shows.

## Item 1. The plan when the course grows

### What happens today (each to be shown by a failing check before you change anything)

The plan was laid over W0 written sessions; the copy of the app now has W1 > W0 (a new unit).

a. A learner who finished everything written and waited. The new unit's sessions get the days right after the last
   written one, which are long past: the first screen says «N días atrás» to someone who missed nothing, and with a
   target date Progreso offers «Rearmar mi plan» as if they had fallen behind.
b. A learner with a target date whose plan was squeezed (more sessions than days). Every date of the plan moves
   earlier, because the same days now hold more sessions: on schedule yesterday, «2 días atrás» today, and «two a
   day» may appear where it was one.
c. A learner with a target date whose plan fitted one a day and no longer does: the squeeze begins, with the same
   effect as b.

### What is wanted

Nothing about a learner's standing changes because the course grew. The plan a learner made stays the plan they
made: the same days, the same pace, the same count of days behind (none, if there were none). The new sessions
come AFTER it. Where the learner set a date and the new sessions no longer fit before it, the app says so in plain
words, says why («Se abrió la unidad 6»), and offers to make the plan again; making it again takes the new sessions
in. Nobody is ever called late for a session that did not exist.

### The design (decided; say so in your report if the code forces a different one, and why)

1. A plan remembers each time more of its level was written after it was made: a new key of the plan,
   `more`, a short list of pairs `[count, day]`: `count` is how many sessions of the level were written BEFORE that
   arrival (so the first pair's count is what the plan was laid over), `day` is the day this save first met the
   larger course ('YYYY-MM-DD'). A plan with no `more` was laid over the course as it is now.
2. The arrival is noticed where a save is read (`checked(from)`): the save's own measure of the course for a
   level is smaller than this copy's (`from.course[lv] < COURSE[lv]`). For the plan of that level (the one in use
   and the ones kept in `plans`) a pair `[from.course[lv], today]` is added, unless its last pair already has that
   count or a larger one. A save of form 1 has no measure: take 35 for A1 (the largest course a build of form 1
   knew), bounded by this copy's own count, and no arrival for other levels unless the copy has written sessions
   there (then the count is 0). The pair is written with the next thing the app saves; until then it is reckoned
   again at each opening, which can only make its day later. Opening the app and looking must still write nothing
   (several checks of part R hold that).
3. The layout (`laid`): the plan's OWN sessions are the first `count0` written sessions of the level in list
   order (`count0` = the first pair's count; with no `more`, all the written ones). They are laid exactly as today,
   with the room, the squeeze and `from` reckoned over them alone. Each later segment (the written sessions from
   one pair's count up to the next pair's count, or up to all that is written) is laid one a day, starting on the
   later of: the day after the last day laid so far, and that pair's `day`. The sessions still unwritten come one a
   day after everything, as today.
4. `C.status`: `perDay` and the plan's promise are reckoned over the own sessions (so they do not change when the
   course grows); `next`, `dueToday` and `behind` come from the dates as laid, so a new session is late only if the
   learner lets its own day pass. Give the screens what they need to speak about the new part, for instance
   `grown: { sessions, units: [6], fits }` (how many written sessions lie outside the plan's own, which units they
   belong to, and whether the last of them still falls before the days kept for review and the level exam).
5. A plan made again (Goal) carries no `more`: it is laid over everything written now. Nothing else clears it.
6. `planOk` and `checked()` read `more` strictly: a list of at most 60 pairs, counts whole numbers that rise from
   pair to pair, each smaller than the level's written sessions in this copy, each day a real date not before the
   plan's start; a pair that does not fit is dropped alone, and a `more` left empty is not kept. A save that carries
   `more` and is read by a build published before yours: prove what happens with the real builds (part R's helper
   `published(commit)`; the builds of form 1 are kept off a save of form 2 already, so name the case that is left
   and show it is harmless or cannot occur). The save's form number stays 2. The lead's reasoning, for you to
   refute if you can: `more` is only ever written by a copy whose course is larger than that of the copy that last
   wrote the save, and a save of a larger course is already kept from every copy with less (`fromLater`). A copy
   with the SAME course that does not know `more` exists today: docs/ of 5f1b4e1, with the 49 sessions your
   worktree has. It never reads a save that carries `more` only because this group is published together with
   unit 8: the first copy that writes `more` has 56 sessions, and its saves are kept from the copies with 49 and
   with 42. Your worktree has no unit 8, so in your own builds that fence is not there. Prove both cases with the
   real builds: (i) a save with `more` written by a copy with one unit more than your worktree's (part R's larger
   copy), opened by docs/ of 5f1b4e1 and by docs/ of 7852e24: kept off; (ii) a save with `more` written by a build
   of your worktree as it is (49 sessions, after it read a save of 42), opened by docs/ of 5f1b4e1: say exactly
   what that older copy does with the plan (keeps it whole, drops `more`, drops the plan), so that the lead knows
   what would happen if this group were ever published without a new unit. Say the rule in README where the
   form's rule is written: the first build that knows a new key of the plan is also the first with more course,
   or the form number is raised.
   Plans that the builds of 22 and 27 December already laid again are not mended: a save written by docs/ of
   5f1b4e1 says 49 sessions and nothing of the day it first met unit 7. Do not guess a day; such a plan is the
   learner's plan as it stands (its own part is the 49), and the first arrival it records is unit 8's.
   Guard the arithmetic: a plan whose own part holds no session from its start on (a count below `from`, made by
   hand) must not divide by nothing.
7. Two tabs and codes. A tab of this build beside another tab of this build: `more` travels with the plan as one
   thing (replay must not join two plans' lists). A progress code made by a copy with less course and pasted into
   this copy is an arrival like any other; a code of this copy carries `more` as saved.

### What the learner reads (Spanish as the app speaks it: voseo, short, no jargon; fit at 375 px)

- With no target date, or with one that the new sessions still fit before: nothing new is said. The path goes on,
  the first new day is today's or the day after the plan's last, and the pace chips read as they did.
- With a target date that the new sessions do not fit before: the plan's own standing stays as it was («Vas al
  día»), and Progreso offers «Rearmar mi plan» with a line that says why, for instance «Se abrió la unidad 6. Tu
  plan todavía no la cuenta.» (two units: «Se abrieron las unidades 6 y 7.»; a unit not complete yet: say what is
  true; the examples name units 6 and 7, the code names whichever units arrived: the first after this group is
  unit 8). The goal screen, opened on such a plan, shows the arithmetic of the plan made again as it does today.
  The offer must not shout: it is not the learner's fault, so it does not use the «late» colours or words.
- Where the learner WAS behind before the arrival, they still are, by the same number of days. Where the date
  had already passed, the words for a date that has passed stay as they are.
- The week path's date chip and Progreso's pace chip must agree, as they do today.

### Cases your checks must hold (each on a real save where one can be made)

The three cases above (a, b, c) with a first plan and with a plan made again part way (`from`); no target; pace
«steady»; a learner mid-course who is behind already; a second arrival (one more unit) after the first new unit was done,
after it was half done, and before it was begun; the plan made again after an arrival; a save of form 1 written by
the newest form-1 build (git commit 17cee10, 35 sessions) opened by the larger copy; a save of form 2 written by
docs/ of 7852e24 (42 sessions) and one written by docs/ of 5f1b4e1 (49 sessions), each opened by a copy with one
unit more; a level with nothing written
that gains its first unit; `more` that does not fit (made by hand); two tabs; a code. The numbers screens show
(«Semana 6 de 8», «faltan N días», «N min», the petals) must not disagree with one another in any of them. Part N
of the flows test and its neighbours must pass unchanged where they speak of a course that did not grow.

## Item 2. The card where the written path ends

brief/BOARDS.md says it honestly: the card with no button («MIENTRAS TANTO» and four tiles; a gold tile above them
while a mini exam is open) has no room for every row, so in A1's last written week two of the six days stay
unnamed; with a mini exam open, four; and since the mission's row was added, on the day the last day is sealed and
its test taken, four of six, and all six with a mini exam open. Every other state of the week path names every
day (`tools/smoke-boards.mjs`, 4508 states; flows part W). This is the screen a learner who has finished everything
looks at for weeks, until the next unit is published.

Wanted, in this order of worth:
1. In its resting state (no mission of today, no mini exam open) the card names every day of the week on show, in
   every week of every level as if written to there (the same reckoning smoke-boards uses for the open callout).
   The card is made shorter: its own design is yours to change (smaller tiles, one row, a tighter kicker), as long
   as each door stays 44 px, its words stay whole at 375 px, and «3 para hoy» / «16 hoy» still show on Cuaderno.
2. With a mini exam open and not taken, every day is still named if the card can be made to hold it; if it cannot,
   say exactly how many days stay unnamed and in which weeks, and make smoke-boards print it.
3. The mission of a day sealed today costs no name on this card: its row gives way to a door, as on the open
   callout (the repair's rule: «where the callout would cover a name, the row gives way to a door beside the
   button»), or, if no door fits, it is not drawn here and the day's own page keeps it (say which, and why).
4. The comeback greeting on this card («¡Volviste!») keeps what it shows today.
`tools/smoke-boards.mjs` reckons the new card as it reckons the callout, `check/flows-test.js` part W measures it
in the browser, `check/platform-test.js` looks at its states, and brief/BOARDS.md says what is true afterwards.

## Not yours

docs/ (the lead builds the site), the lessons (content/), the sound, the save's rules beyond what item 1 needs,
the two tall callouts with the greeting's buttons (they stay as BOARDS.md describes them), and anything of unit 8
(it is being written in another worktree, /home/user/epu-u6, which you never read or touch; it is published in the
same build as this group).

## Report

For each item: what a learner now sees, the checks that failed before and pass now (by their names), what you
left and why, and every new Spanish string, for the lead's eye. Say what the tester should try hardest to break.


## Added 22 Dec (from the check of the builds that were really served, finding F3)

- A learner who had done every day the OLD course had reads «Vas al día» in the old build and «N días atrás» in
  the new one right after the update, with no word of why: 40 days behind coming from f8b610e, 36 from 322ec06,
  14 from a55427c and b15a8cb, 12 from d0aaaa3, 7 from 2d31297, 6 from 4f8da7e (a put-on learner; not tried on a
  tapped one). This is this group's subject: a plan that takes in course written after the plan was made. The
  script that shows it: `node /tmp/claude-0/s/063964463969/scratchpad/live/scripts/rich.js <commit> pace`
  (needs the builds in /tmp/claude-0/s/063964463969/scratchpad/live/builds and the new build in EPUA_NEW).
  On 29 December that folder is empty: make each build again from the repository's history, as part R of the
  flows test does (`builtBefore(commit)`; the list SERVED there names the seven November builds).
- The builds a phone can really hold are the seven served from 4 to 17 November 2026 (SERVED in
  check/flows-test.js) and whatever is in docs/ when the site is deployed again; FORM1's six were never served.


## Added 29 Dec (what changed since this worklist was drawn up)

- Units 6 and 7 are published (docs/ of 7852e24 and f5affd5: 42 sessions of A1; docs/ of 5f1b4e1: 49). They save
  in form 2 and do not know `more`. The seven builds served in November save in form 1.
- This group goes out with unit 8, in one build. Until then nothing of it is published, so there is time to be
  exact: a check that the plan's days, pace and count of days behind are the same before and after the arrival,
  number for number, is worth more here than a new screen.
- `check/flows-test.js` has grown since 21 December (1492 checks, about 78 minutes on this machine, parts up to
  W and the steps of part R up to the older tabs' repair). `tools/smoke-boards.mjs` was made exact on 27 December:
  its check of an unwritten day flags only Guarani printed outside an element marked lang="gn".
- Where a sentence of this worklist still speaks of «unit 6» as the unit that arrives, read «the unit that
  arrives»: your checks make their own smaller and larger copies of the course and never depend on which unit it is.

