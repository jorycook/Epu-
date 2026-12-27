# The onset cut: the trial's lists

`sound/VOICE.md`, «How a clip is said», *the onset cut*, gives the figures. These are the lists they were measured
on, so that they can be measured again with `tools/make-tts.py` itself. Nothing here is read by the app or its build.

| File | What it is |
|---|---|
| `manifest-hard.json` | the 36 hardest words of the plan for units 6 to 8 (keys `soft*`) |
| `manifest-r.json` | 15 lines of one or two words that open with r (keys `softr*`) |
| `manifest-broad.json` | every line of one or two words, in the clip list of 13 December 2026 and in that plan, that opens with a consonant other than p, t, k, j: 238 rows (keys `b*`) |
| `manifest-long.json` | the 16 lines of three words or more that open with v, g, r or s |
| `manifest-cont.json` | 35 lines that open with v, s, ñ, h, ch, m, mb, nd, for the trial of where the cut falls |
| `manifest-held.json` | 58 rows the trial did not have: other lines of one or two words that open with r (20 rows), g (13), s (12) or v (13), written by the independent tester on 27 December 2026 from the course's words; said with `sound/respell.json` (keys `h*`) |
| `respell-try.json` | `sound/respell.json` with the plan's names and loans, as the lists need it |
| `v2-stats.py` | two reports of the broad list → rows left out, rows with a take both recognisers hear right, pitch and length, by first letter |
| `cmp-report.py` | two reports → the rows whose seed, take, length or hearings differ |
| `onset-fall.py` | reports → every take they record as cut at the onset, said again (the voice alone) and measured: how far the level falls at the cut, and how the takes are heard by that fall |

The runs (two threads, as the trial: a different thread count gives other samples):

```bash
export OMP_NUM_THREADS=2 MKL_NUM_THREADS=2
T=sound/trials/onset
# the default, before and after a change of the tool (the same seeds): compare with v2-stats.py
python3 tools/make-tts.py --manifest $T/manifest-broad.json --respell $T/respell-try.json --silent none --out /tmp/broad-t3 --verify both --tries 3 --only 'b*'
python3 $T/v2-stats.py tools/make-tts.py <report before> /tmp/broad-t3/tts-report.json
# the onset cut alone, six seeds
python3 tools/make-tts.py --manifest $T/manifest-hard.json --respell $T/respell-try.json --silent none --out /tmp/hard --verify both --tries 6 --only 'soft*' --cut onset
python3 tools/make-tts.py --manifest $T/manifest-r.json --respell $T/respell-try.json --silent none --out /tmp/r --verify both --tries 6 --only 'softr*' --cut onset
```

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
said again by the tool before and after the change, came out the same sample for sample.
