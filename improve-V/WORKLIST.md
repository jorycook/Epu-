# Group V: the voice says short lines that open with v, g, r and s

Drawn up by the lead on 13 December from trials of the course's own voice tool. Everything the trials measured is
in `/tmp/claude-0/s/063964463969/scratchpad/improve-V/evidence` (called EVIDENCE below). Build what this file says,
no more.

## What is so today

`tools/make-tts.py` says every sentence after a carrier phrase and cuts the carrier off (its header, «How a clip is
said», and `sound/VOICE.md`, «How a clip is said»). There are two cuts: after a pause (the model is given a dash,
and the cut is in the pause it makes), and run in (no dash; the cut is in the closure of the first consonant), the
second only for a line of one or two words that opens with p, t, k or j.

After a pause the model hums before the first sound. For p, t, k and j the run-in cut repairs that. For the other
consonants `sound/VOICE.md` says: «Words that open with r, v, ñ, a nasal or a vowel have no closure to cut in: they
keep the pause, and their flaws». The flaws, as both recognisers write them (EVIDENCE/ROWS-vgrs.txt, columns P1 and
P2): vosa «mosa», viru «miru», gueteri «mueteri», guasu «gguasu», guata «guasa» and «yguasa», guampa «yguampa»,
ryguasu «ndayguasu», ro'y «loy», roho «yoho» and «loho», sa'i «ssa'i», so'o «sso'o». In the plan for units 6 to 8
this cost two cards their sound (vosa, and guata as a word to listen to), and in units 1 to 5 several cards and
pairs are silent for it.

## What the trials found

A third way to cut was tried with a wrapper around the tool, `EVIDENCE/softcut.py` (it changes nothing in the
repository; run as in `EVIDENCE/run3.sh`, with `SOFT_FILLER=all` and no other `SOFT_` variable: that configuration
is THE REFERENCE for this group). Call it the onset cut:

- The line is said right after the carrier, with no dash, and between the carrier and the line stands a filler word
  that ends in the line's own first vowel: a «upéva», e «pe», o «ko», u «aju», y «oguapy»; for i there is no
  filler, because the carrier «ha upéi he'i» ends in i itself. Nasal and accented vowels count as their plain
  vowel. So «roho» is said as «ha upéi he'i ko roho», «reju» as «ha upéi he'i pe reju».
- The cut is at the quietest 5 ms near the place where the model's own alignment puts the line's first letter:
  searched from 30 ms before that place (40 for g; 20 for ñ, m, n, h, s, ch), but not earlier than the middle of
  the vowel before it, to 20 ms after it (30 for r, 40 for g, 15 for ñ, m, n, h, s, ch). From the cut the sound
  fades in over 15 ms (v, ñ, m, n), 10 ms (h, s, ch) or 5 ms (g, r). The clip ends where `trim_ends` says.
- Without the filler the cut is worse than the usual one (EVIDENCE/bNEW against bOLD: 69 rows with no recogniser
  right against 54). With the filler a word that opens with r keeps its tap: 13 of 15 r lines kept in six seeds,
  against 8 with the usual cut (EVIDENCE/KEPT.txt, rD against rOLD). Keeping some of the vowel before the tap makes
  both recognisers write it («iroho», «oroho»: rB, rC, rG).

The broad sample (EVIDENCE/manifest-broad.json: every Guarani row of one or two words, in the course's clip list
and in the plan for units 6 to 8, that opens with a consonant other than p, t, k, j; 237 rows; one take per row
and seed; two seeds; judged with the tool's own `right_letters`). Takes in which no recogniser, or both, wrote the
line's letters:

| Opens with | Takes | Usual cut: none right | both right | Onset cut: none right | both right |
|---|---|---|---|---|---|
| r | 30 | 18 | 0 | 6 | 5 |
| g | 22 | 11 | 4 | 1 | 13 |
| s | 20 | 3 | 5 | 1 | 13 |
| v | 10 | 6 | 1 | 4 | 1 |
| n | 30 | 7 | 15 | 3 | 14 |
| ñ | 26 | 7 | 15 | 6 | 10 |
| nd | 58 | 9 | 27 | 11 | 25 |
| h | 72 | 21 | 35 | 22 | 34 |
| m | 62 | 6 | 43 | 7 | 33 |
| mb | 62 | 11 | 40 | 15 | 21 |
| ch | 82 | 12 | 55 | 16 | 45 |

Two takes per row (EVIDENCE/TABLE-broad.txt): two seeds of the usual cut leave 37 rows with no recogniser right and
give 145 a take both hear right; the usual cut and the onset cut on ONE seed leave 24 and give 159. The gain is in
r, g, s, v (and a little in ñ); for ch, h, m, mb, nd, n it is within the noise.

The 36 hard words (EVIDENCE/manifest.json, six seeds; EVIDENCE/KEPT.txt): the usual cut keeps 21, the onset cut
with the filler 33 (left out: achegety, which opens with a vowel and fails inside the word; chemandu'a; ha'eño).
vosa is kept at the fifth take, the one take of six in which a recogniser writes its letters («vosa» / «bosa»; in
the others «yosa» or «yvosa» against «obosa», «osa», «goza», «cuosa»). The usual cut gives it an m in every one of 18
takes: «mosa», «mosaa», «mosava» in the six of EVIDENCE/pause and the six of EVIDENCE/cP, and in the six of the man's
voice in EVIDENCE/cP, once «musa» and once «mbosava» among them. guata is kept at the first take («guata» / «uata»);
the usual cut says «guasa» in five takes of six. The v is the weakest of the four letters under either cut: the
onset cut is the better of two poor ways to say it (EVIDENCE/TAKES-hard.txt and TAKES-cont.txt print every take).

Where the cut falls was tried once more for the consonants that have no closure (EVIDENCE/manifest-cont.json: 35 rows
that open with v, s, ñ, h, ch, m, mb, nd, two of them in the man's voice; six seeds; `python EVIDENCE/takes.py
tools/make-tts.py EVIDENCE/manifest-cont.json all P=EVIDENCE/cP MIN=EVIDENCE/cMin A0=EVIDENCE/cA0 A10=EVIDENCE/cA10
A20=EVIDENCE/cA20` prints every take). cMin is the reference (the quietest 5 ms); cA0 cuts at the place the model's
alignment gives the first letter, cA10 and cA20 10 and 20 ms before it (`SOFT_AT=align SOFT_SHIFT=…`). Rows kept of
35: usual cut 28, reference 28, at the model's place 29, 10 ms before it 19, 20 ms before it 13; rows that open
with v (9): kept 5, 6, 6, 1, 0, with a take both recognisers hear right in 1, 4, 0, 0, 0 of them; rows that open with
s (6): takes with no recogniser right 5 of 34, 0 of 28, 6 of 26, 11 of 31, 25 of 36. Anything kept of the vowel
before the line is heard as a vowel, and the model's own place is no better than the quietest point. The reference
stands as it is. The same sample shows why the onset cut is no default for the other letters: of the rows that open
with ch it keeps 1 of 3 (chipa and chemandu'a, which the usual cut says well, are lost; chero'y is gained), of those
with ñ 4 of 5 against 3 (ñemuhára and ñúme gained, ñu lost), of those with h 5 of 6 against 6.

Longer lines (EVIDENCE/manifest-long.json: the 16 lines of three words or more that open with v, g, r or s; three
seeds; EVIDENCE/ROWS-long.txt): no gain. So the onset cut is for lines of one or two words only.

What it costs, as the run-in cut does: the word is the end of the carrier's phrase. On the one-word rows of the
broad sample the median pitch is 110 Hz against 142 Hz and the median length 0.56 s against 0.64 s (the woman's
voice; EVIDENCE/KEPT.txt, last lines).

## What must become true

V1. **The onset cut is a cut of the tool.** `tools/make-tts.py` gets it as a third way beside «pause» and
«closure», named `onset` wherever a cut is named (the takes, the report, the printed line, `--cut`):

- For a row that the tool calls short (one Guarani sentence of one or two words) and that opens, as the voice is
  given it, with v, g, r or s, each seed is tried with the onset cut first and the usual cut second, as a short line
  that opens with p, t, k or j is tried run in first. Nothing else changes by default: other first letters, longer
  lines, rows of several sentences, Spanish rows, slow takes of existing clips.
- `--cut onset` (with `--only`, as the other two) asks for the onset cut alone for the named rows, and is honoured
  for a short Guarani row whose first letter, as the voice is given it, is any of v, g, r, s, ñ, m, n, h or the c of
  ch (the letters of the trial; so a line that opens with mb, nd, ng or nt too, and one that opens with g̃). On a row it
  cannot serve (a longer line, a line that opens with a vowel or with p, t, k, j, a Spanish row) it does what
  `--cut closure` does today on a line without a closure: the row keeps its usual ways. This is how the lead will
  say again a particular card that fails with the usual cut (ñemuhára, chero'y) without making the onset cut a
  default for letters where it was not shown to be better.
- The cut itself is the reference's, parameter for parameter (the filler table, the search window and the fade for
  each letter, the two carriers tried). One thing the reference leaves open: when the second carrier, «upéi he'i
  chupe», is used for a line whose first vowel is i, no filler stands before the line and the vowel before it is e.
  Decide it so that the vowel before the line is always the line's own first vowel, and say how often the second
  carrier was needed in the trials' rows.
- A take made with the onset cut is said again exactly from its record (`--takes`, a slow take of a line whose
  normal take has the onset cut, `tools/hear-sound.py`'s retake, which passes the cut of the take it replaces).
- PROOF A, that the tool now does what the trial did: with the same environment as `EVIDENCE/run3.sh`
  (`OMP_NUM_THREADS=2 MKL_NUM_THREADS=2`), the tool itself, run on EVIDENCE/manifest.json with
  `--respell EVIDENCE/respell-try.json --silent none --verify both --tries 6 --only 'soft*' --cut onset`, gives for
  every row the seed, the take and both hearings of EVIDENCE/softF/tts-report.json; and on EVIDENCE/manifest-r.json
  (`--only 'softr*'`) those of EVIDENCE/rD/tts-report.json. Where a row differs, find out why before going on.
- PROOF B, that no clip that exists changes: the tool before your change and the tool after it, each run with
  `--takes sound/A1/voz/takes.json` over the whole list into a scratch folder of its own, with the thread count the
  takes were made with (the file's `with`; do not set OMP_NUM_THREADS lower), give the same 568 takes sample for
  sample. Say also how many of them are the same, sample for sample, as the clips in `sound/A1/voz`.

V2. **What the tool does by default is measured with the tool itself.** With the finished tool, and no `--cut`:
EVIDENCE/manifest-broad.json with `--tries 2` and with `--tries 3`, against the tool before your change with the
same tries (the same seeds). Report, per first letter and in all: rows left out, rows kept with a take both hear
right, the median pitch and length of the kept one-word clips, and how often a recogniser writes a vowel or another
letter before the word (the trace of the filler's vowel: `sound/VOICE.md` gives this figure for the run-in cut).
If the default is not at least as good as before for v, g, r and s taken together, stop and tell the lead.

V3. **The notes tell the truth.** `sound/VOICE.md` («How a clip is said», the table of what the voice renders and
does not, and every sentence that says words opening with r or v «keep the pause, and their flaws»), the header of
`tools/make-tts.py`, `sound/A1/voz/README.md` and `README.md` where they describe the cuts: the onset cut, what was
measured (the tables above, the figures of V2, where the files are: copy the evidence the notes cite into a place
the repository keeps, as `sound/VOICE.md` does for its other measurements, or cite figures only), what it costs
(pitch and length), and what it does not repair (a fault inside the word: achegety «achehety», ha'eño; rr; l;
a line of three words or more; the vowel-initial words). No figure that describes the clips that ship changes,
because no clip changes in this group.

V4. **A list for the lead** (in your report and as a file under your notes; nothing in `sound/`): with the finished
tool, say into a scratch folder the rows of `sound/A1/manifest.json` that have no clip in `sound/A1/voz` today
(`--silent none`, `--verify both`, `--tries 6`), once with the tool's defaults and once more, for the short rows
that open with ñ, m, n, h or ch and were still left out, with `--cut onset`. For each row: its key, voice and text,
whether it is now kept, with which cut and take, and what each recogniser wrote. The lead decides, by the rules of
`sound/VOICE.md` and `sound/silent.json`, which of them become clips.

## The lead's references (the tool before any change)

Made on 13 Dec with the tool of commit 2800bed, under `REF` = `/tmp/claude-0/s/063964463969/scratchpad/improve-V/ref`
(`run-ref.sh` is the script that made them, `STATUS` its three exit codes, all 0):

- `REF/tree-before/`: `tools/` and `sound/` of 2800bed, the tree the three runs were made in.
- `REF/before-takes/`: `--takes sound/A1/voz/takes.json` over the whole list at the takes' own thread count (3).
  `REF/before-takes.cmp.txt` compares it with `sound/A1/voz` (`REF/cmpclips.py <A> <B> [out.txt]`): «clips of A: 568
  the same sample for sample in B, 0 different, 0 missing in B». So the takes are said again exactly today, and
  proof B is one run of the changed tool compared with this folder. If the list has grown since (the week tests'
  thirteen new takes land before this group), make the folder again from the tree you start from: it takes seven
  minutes.
- `REF/before-t3/` and `REF/before-t2/`: EVIDENCE/manifest-broad.json with `--respell EVIDENCE/respell-try.json
  --silent none --verify both --only 'b*'`, `OMP_NUM_THREADS=2 MKL_NUM_THREADS=2`, `--tries 3` and `--tries 2`: the
  «before» of V2. Of 238 rows the tool leaves out 24 with three tries (573 takes said) and 34 with two (413 takes).
  Run the changed tool the same way (same threads, same seeds) and compare with `EVIDENCE/takes.py` and the stats
  scripts beside it.

## What must not change

- No clip, no row of `sound/A1/voz`, `sound/silent.json`, `sound/respell.json`, `sound/A1/manifest.json`, no file
  under `project/`, `content/`, `docs/` or `epua-app/`. The lead owns the voice's clips and makes them after the
  merge. `node tools/sound-list.mjs A1` must say that nothing in the list changed.
- The run-in cut for p, t, k and j, the cut after a pause, the carriers, the noise scale, the judging, the
  seeds: untouched. A take recorded with «pause» or «closure» is said exactly as before.
- The Spanish voice.

## Order

V1 (with proofs A and B), V2, V3, V4. A check for each: see «Checks» in your instructions.
