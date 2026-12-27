# Group V: the builder's notes (the builder was the lead; 26 and 27 December 2026)

Worktree /home/user/epu-iV, branch imp-V, made from epua-design d135f5d. Backup branch epua-wip/imp4.
Commits: bbb2807 (the cut), 2416262 (notes, the trial's lists), and 6fe0b9b with the refactor, the check and the
README (see `git log epua-design..imp-V`). Everything said with the voice is under
/tmp/claude-0/s/063964463969/scratchpad/improve-V/port (called PORT below); nothing was written into sound/A1/voz.

## What is built (worklist V1 to V4)

V1. tools/make-tts.py:
- Tables ONSET (letter -> seconds looked before and after the model's place, fade-in), ONSET_FIRST ('vgrs'), FILLER,
  FILLER_I, PLAIN_VOWEL, ONSET_MADE (the carrier of every onset cut of a run, for the line «onset cuts made: N, M of
  them after the second carrier»).
- Module-level functions: filler_of(words, nth), shape_of(sentences, lang) -> (short, opens), ways_to_try(opens,
  short, cut), way_of(take). main() uses them (the choice of cuts was inline before).
- Voice.at_onset(words, seed, rate, noise): the reference's cut (EVIDENCE/softcut.py with SOFT_FILLER=all and no
  other SOFT_ variable), parameter for parameter. Voice.say(..., way='pause'|'closure'|'onset') replaces run_in.
- The take loop: takes are (seed, way, rate); a recorded take's way comes from its record (way_of), also for a slow
  take (its line's cut) and for --takes; `cut` of a take said = 'onset' / 'closure' / 'pause' as it was really cut
  (a cut that could not be made falls back to the pause and is recorded as 'pause').
- --cut onset (with --only): the onset cut alone for a short Guarani row that opens with a letter of ONSET; any
  other row keeps its usual ways. --cut closure on a row that opens with v, g, r, s keeps its usual ways
  (onset, pause); --cut pause gives it the pause alone.
- tools/hear-sound.py retake_of passes 'onset' as it passes 'pause' and 'closure'.
- DECIDED (the worklist left it open): after the second carrier, «upéi he'i chupe», a line whose first vowel is i
  gets the first carrier's last word, «he'i», before it (FILLER_I). The second carrier was needed in 0 of the 361
  onset cuts of proofs A and V2 and 0 of the 60 of V4, so this path was never said: it is by reasoning only.
- Proof A: PORT/A-soft and PORT/A-r against EVIDENCE/softF and EVIDENCE/rD with PORT/cmp-report.py: 36 and 15 rows
  the same (seed, take, length, every hearing, every tried take), 0 different; left out 3|3 and 2|2. (First made
  with commit bbb2807; the r rows made again after the refactor: PORT/STATUS, the line «again: done».)
- Proof B: PORT/B-before (the tool of d135f5d, a copy placed in the worktree for the run) and PORT/B-after:
  706 takes the same sample for sample, 0 different, 0 missing; B-after against sound/A1/voz: 706, 0, 0
  (PORT/B.cmp.txt, PORT/B-voz.cmp.txt, made with REF/cmpclips.py). Made again after the refactor (STATUS).

V2. PORT/after-t3, PORT/after-t2 against REF/before-t3, REF/before-t2 with PORT/v2-stats.py (also in
sound/trials/onset/). --tries 3: the 42 rows that open with v, g, r, s: left out 8 -> 2, kept with a take both hear
right 13 -> 24; the 196 others the same in every count and take; in all 24 -> 18 and 154 -> 165. --tries 2: 12 -> 3,
10 -> 19; in all 34 -> 25, 143 -> 152. Kept one-word clips of the 42 rows: 130 Hz, 0.58 s -> 101 Hz, 0.47 s.
A recogniser writes one more letter before the word in 5 -> 2 kept clips (tries 3). No row kept before is lost.
(These two runs were made with commit bbb2807, before the refactor; the refactor moves code only.)

V3. sound/VOICE.md: «How a clip is said» (the sentence on r, v, ñ; the new paragraphs «The onset cut»; the table),
the table «Each sound the course teaches» (the soft r, the v), the paragraph on the r, the options near the end;
the tool's header (three cuts) and usage line; README.md (the check listed). sound/A1/voz/README.md and the rest of
README.md do not describe the cuts. sound/trials/onset/ holds the trial's lists, respell-try.json and the two
scripts. The figures of VOICE.md come from the reports named above and from the worklist's tables.

V4. PORT/V4-LIST.txt (made from PORT/v4-default and PORT/v4-onset; the tool's own thread count). 45 of the 48 rows
of the list that are a line of their own and have no clip were said: three lines of unit 6 hold «domingo» or
«sábado», which the Guarani voice is not given (the tool refuses the run when they are named with --silent none).
Kept with the defaults 27 of 45 (most of the 45 are silent by a rule of sound/silent.json, which a kept take does
not lift); of the 9 short rows that open with ñ, m, n, h, ch and were still left out, 7 are kept with --cut onset.

## Checks

check/voice-test.py (new): part 1 without models (9 checks), part 2 with them (5). On the tool before the change
part 1 fails at its first check (the functions are not there).
`node tools/sound-list.mjs A1`: «the list is what it was on 2026-12-22: nothing in it changed».
`python3 tools/make-tts.py --dry-run`: PORT/dry-run.out.
NOT RUN in this worktree: `node check/sound-test.js` (the app's sound test; the worktree has no epua-app build
tools installed). Nothing of this group touches what it tests; it runs with the other suites before anything lands.

## What a tester may want to look at first (the builder's own doubts)

- A line that opens with g̃ is given to the voice as g and a nasal vowel, so it is tried onset first by default.
  The broad sample has such rows among its g rows (guãpa); they were not counted apart.
- The filler is chosen from the first vowel of the whole line as the voice is given it, as the reference does: for
  «gueteri» that is u («aju gueteri»), for a line whose first word had no vowel it would be the next word's.
- FILLER_I after the second carrier was never said (see above).
- A slow take of a line cut at the onset is covered by one case of check/voice-test.py only.
- The onset cut makes a one-word clip lower and shorter (figures above): whether such a word sounds like a word said
  alone is a question for a listener, as for the run-in cut.
- The printed line «onset cuts made» also appears in a --takes run once the folder has takes cut at the onset.
