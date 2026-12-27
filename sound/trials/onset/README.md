# The onset cut: the trial's lists

`sound/VOICE.md`, «How a clip is said», *the onset cut*, gives the figures. These are the lists they were measured
on, so that they can be measured again with `tools/make-tts.py` itself. Nothing here is read by the app or its build.

| File | What it is |
|---|---|
| `manifest-hard.json` | the 36 hardest words of the plan for units 6 to 8 (keys `soft*`) |
| `manifest-r.json` | 15 lines of one or two words that open with r (keys `softr*`) |
| `manifest-broad.json` | every line of one or two words, in the clip list of 13 December 2026 and in that plan, that opens with a consonant other than p, t, k, j: 238 rows (keys `b*`), 237 of them said by the Guarani voice (b135.f, «Siete.», goes to the Spanish one) and 41 of those opening with r (15), g (11), s (10) or v (5) |
| `manifest-long.json` | the 16 lines of three words or more that open with v, g, r or s |
| `manifest-cont.json` | 35 lines that open with v, s, ñ, h, ch, m, mb, nd, for the trial of where the cut falls |
| `manifest-held.json` | 58 rows the trial did not have: other lines of one or two words that open with r (20 rows), g (13), s (12) or v (13), written by the independent tester on 27 December 2026 from the course's words; said with `sound/respell.json` (keys `h*`) |
| `respell-try.json` | `sound/respell.json` with the plan's names and loans, as the lists need it |
| `v2-stats.py` | reads two reports of one list, before and after, and prints by first letter, for the rows the Guarani voice says: rows left out, rows with a take both recognisers hear right, pitch and length of the kept one-word clips, takes said; then the rows gained, the rows lost, and the rows that open with v, g, r, s in whose kept take more recognisers write wrong letters than before |
| `cmp-report.py` | reads two reports and prints the rows whose seed, take, length or hearings differ (it does not compare the cut: a row kept with the same seed and the same hearings at the other cut counts as the same) |
| `onset-fall.py` | reads reports, says again every take they record as cut at the onset (the voice alone) and measures it: how far the level falls at the cut, and how the takes are heard by that fall |
| `first-sound.py` | reads reports, each under a name, and prints how each recogniser writes the first sound of the short lines that open with v, g, r, s, by the cut of the take: the consonant written, or the line written without it, a vowel before the word, the filler's own vowel |
| `s-start.py` | reads reports, each under a name, and the clips beside them, and prints how long the s lasts at the start of a clip, how loud it is, and the clips that begin with a voiced piece, by the cut |
| `one-take.py` | reads reports of one take a row and prints, by first letter, the takes no recogniser writes right and the takes both write right |
| `shipped-loudness.py` | reads a report and what `tools/make-sound.mjs` printed when it levelled the run's clips into a scratch folder, and prints, by the cut, the kept clips and those that would ship more than 2 LU from the target; with the report of the same rows before, what each of those rows had then |
| `second-carrier.py` | forces the onset cut after the second carrier, which no run has needed, on 16 words, two seeds each, and prints where each cut fell and what both recognisers wrote |

The runs (two threads, as the trial: a different thread count gives other samples):

```bash
export OMP_NUM_THREADS=2 MKL_NUM_THREADS=2
T=sound/trials/onset
BROAD="--manifest $T/manifest-broad.json --respell $T/respell-try.json --silent none --verify both"
# the default, before and after a change of the tool (the same seeds): compare with v2-stats.py
python3 tools/make-tts.py $BROAD --out /tmp/broad-t3 --tries 3 --only 'b*'
python3 $T/v2-stats.py tools/make-tts.py <report before> /tmp/broad-t3/tts-report.json
# the same where the cut's stretches were not chosen: the rows that open with v, g, r, s with other seeds, and the 58 other lines
VGRS=$(python3 -c "import json; print(' '.join(r['key'] for r in json.load(open('$T/manifest-broad.json'))['clips'] if r['text'][0].lower() in 'vgrs'))")
python3 tools/make-tts.py $BROAD --out /tmp/seed1 --tries 3 --only $VGRS --seed 1000
python3 tools/make-tts.py --manifest $T/manifest-held.json --respell sound/respell.json --silent none --out /tmp/held --verify both --tries 3 --only 'h*'
# «before» for such rows, without the tool of before: the cut after a pause alone
python3 tools/make-tts.py --manifest $T/manifest-held.json --respell sound/respell.json --silent none --out /tmp/held-before --verify both --tries 3 --only 'h*' --cut pause
python3 $T/v2-stats.py tools/make-tts.py /tmp/held-before/tts-report.json /tmp/held/tts-report.json
# how the first sound is written, and the s of the clips (s-start.py reads the clips: numpy and soundfile)
python3 $T/first-sound.py tools/make-tts.py before=/tmp/held-before/tts-report.json now=/tmp/held/tts-report.json
python3 $T/s-start.py before=/tmp/held-before/tts-report.json now=/tmp/held/tts-report.json
# the onset cut alone, six seeds
python3 tools/make-tts.py --manifest $T/manifest-hard.json --respell $T/respell-try.json --silent none --out /tmp/hard --verify both --tries 6 --only 'soft*' --cut onset
python3 tools/make-tts.py --manifest $T/manifest-r.json --respell $T/respell-try.json --silent none --out /tmp/r --verify both --tries 6 --only 'softr*' --cut onset
# how loud the kept clips of a run would ship: the levelling's own account, written to a scratch folder, counted by cut
node tools/make-sound.mjs /tmp/broad-t3 --manifest /tmp/broad-t3/manifest.json --out /tmp/broad-t3-sound --kind synthetic > /tmp/broad-t3-sound.txt
python3 $T/shipped-loudness.py list=/tmp/broad-t3/tts-report.json=/tmp/broad-t3-sound.txt=<report before>
# one take a row, each cut on its own, with two seeds: count with one-take.py
python3 tools/make-tts.py $BROAD --out /tmp/one-pause --tries 1 --only 'b*' --cut pause
python3 tools/make-tts.py $BROAD --out /tmp/one-onset --tries 1 --only 'b*' --cut onset
python3 tools/make-tts.py $BROAD --out /tmp/one-pause2 --tries 1 --only 'b*' --cut pause --seed 7919
python3 tools/make-tts.py $BROAD --out /tmp/one-onset2 --tries 1 --only 'b*' --cut onset --seed 7919
python3 $T/one-take.py tools/make-tts.py pause=/tmp/one-pause/tts-report.json pause2=/tmp/one-pause2/tts-report.json onset=/tmp/one-onset/tts-report.json onset2=/tmp/one-onset2/tts-report.json
# the second carrier, forced (about two minutes)
python3 $T/second-carrier.py tools/make-tts.py
```

`$VGRS` holds 42 keys: the 41 rows and «Siete.», which the scripts leave out. `--cut pause` gives a line that opens
with v, g, r or s the takes it had before the onset cut was there: on 27 December 2026 the 58 rows of
`manifest-held.json` came out with it as the tool of before the cut had said them, the same seed, take, length and
hearings in every row and every take that was tried (`cmp-report.py`).

The table of one take a row in `sound/VOICE.md` was counted on four reports that the trial's wrapper made on 13
December. The tool makes them again with `--tries 1` and `--cut`, as above. On 27 December 2026 its two reports after a
pause had all 238 rows as the trial's, and its two reports at the onset 228 of the 238 each, the same seed, length and
hearings (`cmp-report.py`). The ten rows that differ are of the same kind with either seed. Nine are the rows of two
sentences, which the wrapper cut sentence by sentence and which the tool does not cut at the onset. The tenth is a line
that the voice says without a tap for its r, «Rejútapa chendive?» with the first seed and «Rejútapa ko'ẽrõ?» with the
second, which the tool cuts after a pause. Counted on the tool's reports the table is the same but for ch at the onset,
43 takes in place of 45: the row «Chevare'a. Akaru.», with either seed.

The test that a line with r is put to before it is cut at the onset (`ONSET_FALL`, 3 dB) was read from the table
`onset-fall.py` printed on 27 December 2026 from eleven reports of the tool as it was built on 26 December (commit
6fe0b9b, which made the cut whatever the level): 676 takes, 289 of them with r. The eleven runs, all with `--verify
both`: the broad list with `--tries 3`; its 42 rows that open with v, g, r or s (41 Guarani rows and the Spanish
«Siete.», which is never cut at the onset) once more with `--seed 1000` and once with `--seed 2000`; 58 rows of other
short lines that open with v, g, r or s, written by the tester from the course's words (`manifest-held.json`); the
eight rows of unit 7 that are tried at the onset first, and the six such rows of the clip list that have no clip,
under the course's own keys; the hard list and the r list with `--cut onset --tries 6`; 45 rows of the clip list that
have no clip, and nine of them that open with ñ, m, n, h or ch with `--cut onset`; and the 21 clips of `sound/A1/voz`
of one or two words that open with v, g, r or s, said again with `--redo`. The reports themselves were scratch files. A
report of the tool as it is now has no take with r cut at the onset under 3 dB, and the script shows that too:

```bash
python3 $T/onset-fall.py tools/make-tts.py /tmp/broad-t3/tts-report.json /tmp/hard/tts-report.json /tmp/r/tts-report.json
```

On 26 December 2026 the tool gave, with `--cut onset`, the same seed, take, length and hearings for all 36 and all 15
rows as the trial's wrapper had on 13 December; and every one of the 706 recorded takes of `sound/A1/voz/takes.json`,
said again by the tool before and after the change, came out the same sample for sample. On 27 December both were
shown again with the tool as it is since that day (commit b692838): the 36 and the 15 rows the same in every take, and
the 706 takes the same samples as the clips of `sound/A1/voz`.

The runs above were made again that day with the tool as it is, and `sound/VOICE.md` has what they gave. Against the
tool as it was built the day before, which had no test of the level and gave a line the cut after a pause with its first
seed only, the broad list with three tries has 220 rows the same take for take. Sixteen rows keep the same take and had
other takes tried beside it: more takes after a pause, and, for lines that begin with *Rejútapa*, a take cut after a
pause where the voice says no tap. Two keep another take: *roju*, which is left out either way, and «so'o mbichy», which
kept its first take, cut at the onset and written «So'ombichy.» and «sooomichy», and now keeps its second take after a
pause, which both recognisers write right. With two tries 214 rows are the same, 20 keep the same take with one more
take tried after a pause, and four keep another: «so'o mbichy» as with three tries; «Rejútapa chendive?», whose first
take had no tap and was written «Eeju tapa chendive», and which now keeps the onset take of its second seed, «reju tapa
chendive»; and *ndahepýi* and *morotĩ*, two rows that are not tried at the onset, whose two takes have the same score
and which now keep the one both recognisers write right.
