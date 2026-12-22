# the notes after the week tests' clips, third part: README.md, sound/A1/voz/README.md and the time bullet of VOICE.md
import io, sys
def edit(p, R):
    s = io.open(p, encoding='utf-8').read()
    bad = [(o[:70], s.count(o)) for o, n in R if s.count(o) != 1]
    if bad:
        for b in bad: print('ANCHOR', p, b)
        return False
    for o, n in R: s = s.replace(o, n)
    io.open(p, 'w', encoding='utf-8', newline='').write(s)
    print(len(R), 'passages of', p, 'rewritten')
    return True

README = [
("""`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 5: 568 clips as FLAC,""",
 """`A1/voz/` holds the synthetic voice's takes for A1 units 1 to 5: 581 clips as FLAC,"""),
("""A1 units 1 to 5 and the extras have sound: 462 clips in eight files (`project/gn-sound-*.js`), 4.8 MB, 14.0 minutes.""",
 """A1 units 1 to 5 and the extras have sound: 477 clips in eight files (`project/gn-sound-*.js`), 5.0 MB, 14.4 minutes."""),
("""540 of the 620 keys a screen can ask for have a clip. Fifteen of the other 80 are the lines of the week tests'
«Escucha» questions: they are in the list and the voice has not said them yet, so each of those questions says
«Todavía no está grabado: tocá y leé lo que se dice.» The other 65 are silent on purpose, because the voice does not""",
 """555 of the 620 keys a screen can ask for have a clip, the fifteen «Escucha» questions of the week tests among them
since 13 December. One of their lines was written another way for the voice: in unit 5's test the father says «Che
rajy, mba'éichapa reiko?», the address first, because the voice says *rajy* at the end of a question as «raje» (a
teacher is asked whether that order is natural, `notes/REVIEW-NEEDED.md`). The other 65 are silent on purpose,
because the voice does not"""),
("""  unit 5's, 0.72 MB as sent, takes 14.4 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s
  covers down to about 290 kbit/s): the stand-in,""",
 """  unit 5's, 0.74 MB as sent, takes 14.9 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s
  covers down to about 300 kbit/s): the stand-in,"""),
("""The takes live in `sound/A1/voz` (568 clips as FLAC, 13.4 MB, with the seed of each and""",
 """The takes live in `sound/A1/voz` (581 clips as FLAC, 13.7 MB, with the seed of each and"""),
("""  twelve recordings again and silenced three examples of Teach, and unit 5's clips passed it as they were made (22
  November); none of the 251 clips of one or two words is heard wrong, and the 29 of the 496 Guarani lines that
  still are stand in""",
 """  twelve recordings again and silenced three examples of Teach, and unit 5's clips passed it as they were made (22
  November); of the week tests' fifteen lines it said one again, and two more were said again by hand, each with a
  seed chosen by what both recognisers wrote of its MP3 (13 December). None of the 251 clips of one or two words is
  heard wrong, and the 29 of the 511 Guarani lines that
  still are stand in"""),
("""22 November, with unit 5: 713 files, 5 minutes 54 seconds); with one text changed,""",
 """22 November, with unit 5: 713 files, 5 minutes 54 seconds; 13 December, with the week tests' clips: 727 files, 6 minutes 52 seconds); with one text changed,"""),
]
VOZ = [
("""| `<key>.flac` | 568 clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), 13.4 MB.""",
 """| `<key>.flac` | 581 clips, one per recorded row of `manifest.json`: 16 kHz, mono, 16 bit, FLAC (lossless), 13.7 MB."""),
("""«What must stay without audio», has the reason for each. 1.5 MB. |""",
 """«What must stay without audio», has the reason for each. 1.7 MB. |"""),
]
VOICE = [
("""clips of unit 5 on 22 November, 17 minutes 42 seconds, with two test suites running on the same machine. Without the""",
 """clips of unit 5 on 22 November, 17 minutes 42 seconds, with two test suites running on the same machine; the 13
  clips of the week tests on 13 December, a minute and a half. Without the"""),
]
ok = edit('README.md', README) & edit('sound/A1/voz/README.md', VOZ) & edit('sound/VOICE.md', VOICE)
sys.exit(0 if ok else 1)
