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
| `respell-try.json` | `sound/respell.json` with the plan's names and loans, as the lists need it |
| `v2-stats.py` | two reports of the broad list → rows left out, rows with a take both recognisers hear right, pitch and length, by first letter |
| `cmp-report.py` | two reports → the rows whose seed, take, length or hearings differ |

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

On 26 December 2026 the tool gave, with `--cut onset`, the same seed, take, length and hearings for all 36 and all 15
rows as the trial's wrapper had on 13 December; and every one of the 706 recorded takes of `sound/A1/voz/takes.json`,
said again by the tool before and after the change, came out the same sample for sample.
