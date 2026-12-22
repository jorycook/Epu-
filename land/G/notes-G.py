# The notes after the two examples of unit 5, day 4 were cut and their clips made (run of 13 December, 23:25 UTC).
# Every edit is anchored on text that must be there exactly once; nothing is written unless all of them apply.
import sys, io
SPR = '/tmp/claude-0/s/063964463969/scratchpad'
R = '/home/user/epu-/'
def load(p): return io.open(R + p, encoding='utf-8').read()
files = {p: load(p) for p in ('sound/VOICE.md', 'README.md', 'project/gn-course.js')}
todo = []
def rep(p, old, new):
    n = files[p].count(old)
    if n != 1: todo.append('%s: %d times: %r' % (p, n, old[:70])); return
    files[p] = files[p].replace(old, new)

V = 'sound/VOICE.md'
rep(V, "is heard wrong now; 29 of the 511 Guarani lines at the normal rate still are (27",
       "is heard wrong now; 29 of the 510 Guarani lines at the normal rate still are (27")
rep(V, "- **In all,** 119 of the manifest's 961 rows have no clip", "- **In all,** 119 of the manifest's 959 rows have no clip")
rep(V, "30 of the 31 dialogues of Teach and 201 of its 205", "29 of the 30 dialogues of Teach and 201 of its 205")
rep(V, "eight sound files, 4.97 MB as they are and 3.06 MB as a server sends them gzipped: 477 clips, 14.4",
       "eight sound files, 4.95 MB as they are and 3.05 MB as a server sends them gzipped: 477 clips, 14.4")
rep(V, "119 of 961 since the week tests' questions are rows too: «13 December»)",
       "119 of 961 since the week tests' questions are rows too: «13 December»; 119 of 959 since an example of unit 5 became one line: «13 December, late»)")
rep(V, "November, is 0.74 MB as a host sends it since 13 December (0.72 before), 14.9 s at 400 kbit/s, the slowest line\n"
       "measured (there unit 1's, 0.45 MB, was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room\n"
       "down to about 300 kbit/s (down to 290 while unit 5's file was 0.72 MB, down to 250 while unit 4's 0.61 MB was the\n"
       "largest).",
       "November, is 0.73 MB as a host sends it (0.72 before the week tests' questions; 0.74 with them, until two examples\n"
       "of its day 4 were cut to their question late on 13 December), 14.7 s at 400 kbit/s, the slowest line\n"
       "measured (there unit 1's, 0.45 MB, was in 9.5 s after it was asked for, and 2.5 s at 1.6 Mbit/s); 20 s leaves room\n"
       "down to about 290 kbit/s (down to 250 while unit 4's 0.61 MB was the\n"
       "largest).")
rep(V, "    Spanish line: the one recogniser that judges it): 60 recordings since unit 5 (45 before it), of which 34 are heard\n",
       "    Spanish line: the one recogniser that judges it): 59 recordings (60 from unit 5 until 13 December, 45 before\n"
       "    unit 5: the man's «Araka'épa reho mbo'ehaópe?» left the list when its example became one line, the woman's,\n"
       "    whose MP3 the large recogniser writes letter for letter), of which 34 are heard\n")
old_list = io.open(SPR + '/land/L/list-new.txt', encoding='utf-8').read()
new_list = io.open(SPR + '/land/G/list-now.txt', encoding='utf-8').read()
rep(V, old_list, new_list)

part = """**13 December, late: two examples of unit 5, day 4.** Day 4 of unit 5, «Preguntar dónde está y cuándo», gave its
«Decir» round one phrase to say, a statement: every question of the day stood in an example beside its answer, and an
example is said aloud only when it is one speaker's single line. Two examples were cut to their question, so the
round has three phrases and two of them are questions (the build now stops on a written study day with fewer than
three): «Moõpa oĩ che aranduka? Upépe.» is «Moõpa oĩ che aranduka?» (`a1u05d4.p1.x3`), and the exchange «Araka'épa
reho mbo'ehaópe?» / «Pyhareve, ára ha ára.» is the question alone (`a1u05d4.p2.x0`). The exchange is still heard in
the day's listening lesson, lines 4 and 5 («Aguyje. Ha nde, araka'épa reho mbo'ehaópe?» / «Pyhareve, ára ha ára.»).
The clips were made that night, from 23:25 UTC; these notes were written on 21 December.

*The list* went from 961 rows to 959. The example `a1u05d4.p2.x0` was put together from a man's line and a woman's
(`.l0`, `.l1`). It is one recording now, in the woman's voice (174 of the 175 examples of one line are hers), so the
question changes voice, and its two line rows are gone. The answer «Pyhareve, ára ha ára.» is also line 5 of the
listening lesson (`a1u05d4.r1.l4`), which had been said under the example's key: the tool passed that take on to the
lesson's own key (a take belongs to a text, not to a key), so the lesson plays the very recording it played before
(the third take, +0.69 semitones). The man's take of the question had no row left. It was deleted from the folder
with `--prune`; the repository's history has it (`sound/A1/voz/a1u05d4.p2.x0.l0.flac`, up to the commit before the
one that brought these clips).

*The run* said two clips, each kept at its first take: «Moõpa oĩ che aranduka?», 1.74 s, written letter for letter by
both recognisers; «Araka'épa reho mbo'ehaópe?», 1.73 s, letter for letter by the large recogniser and «araka'épa
reho mboeha ope» by the independent one (it leaves the puso of *mbo'ehaópe* out in other lines too). 578 takes were
kept as they were and one was passed on. As the app plays them, each MP3 heard three ways: the first is written
letter for letter by the independent recogniser and «moõpa oĩche aranduka» by the large one in all three hearings;
the second letter for letter by the large one in all three, and without its puso by the independent one. Neither is
heard wrong by the rule. The line run once more after the prune said nothing, loaded no model and left all eight
sound files byte for byte as they were.

*The figures since.* `gn-sound-a1-u05.js` is 1,169,443 bytes (733,538 gzipped), 110 clips and 18 shared keys, 204.2 s;
it was 1,185,977 (743,130) and 207.3 s. The other seven files are byte for byte what they were. All eight: 4,951,697
bytes (3,053,769 gzipped), 477 clips, 78 shared keys, 862.5 s, 14.4 minutes. Unit 5's file is 0.73 MB as a server
sends it: 14.7 s on a line of 400 kbit/s, and 20 s covers a line down to about 290 kbit/s. The list has 959 keys: 620
that a screen can ask for, 555 of them with a clip, as before, and 339 that no screen asks for (234 lines and the 105
words of sound pairs that do not play). 119 of the 959 rows have no clip, the same 119. The folder holds 581 clips
(13.7 MB) and `left-out/` 71 (1.7 MB): 481 in the woman's voice, 71 in the man's and the narrator's 29. In the table
«The whole set, heard» two rows moved: the woman's lines are 249 (8.8 %, 170 with the right letters for the
independent recogniser; 3.1 %, 218 for the large one) and the man's 49 (10.6 %, 19; 4.2 %, 37). The 298 lines
together, the words, the slow takes and the takes' count (325, 151, 76 and 2) stand as they were. As the app plays
them: 549 lines in 477 clips; none of the 251 clips of one or two words is heard wrong, and 29 of the 510 Guarani
lines are, the same 29. Of Teach, 29 of the 30 dialogues play (the example that is one line now was one of the 31)
and 201 of the 205 examples, as before. In the table for a listener (item 18) the man's row 45 is gone, and the
studio's line numbers after the change moved by one, down in the man's voice and up in the woman's. Nobody listened.

"""
rep(V, "## Each sound the course teaches\n", part + "## Each sound the course teaches\n")

rep('README.md', "come to 650 recordings for 961 keys;", "come to 650 recordings for 959 keys;")
rep('README.md', "unit 5's, 0.74 MB as sent, takes 14.9 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s\n  covers down to about 300 kbit/s)",
                 "unit 5's, 0.73 MB as sent, takes 14.7 s at 400 kbit/s, the slowest line measured, where unit 1's took 9.5 s; 20 s\n  covers down to about 290 kbit/s)")
rep('README.md', "heard wrong, and the 29 of the 511 Guarani lines that", "heard wrong, and the 29 of the 510 Guarani lines that")
rep('project/gn-course.js', "file (unit 5's) is 0.74 MB as a host sends it: 14.9 s on a line of 400 kbit/s, the slowest one measured (README,\n     «Sound»). 20 s covers a line down to about 300 kbit/s;",
                            "file (unit 5's) is 0.73 MB as a host sends it: 14.7 s on a line of 400 kbit/s, the slowest one measured (README,\n     «Sound»). 20 s covers a line down to about 290 kbit/s;")
if todo:
    print('NOT APPLIED:'); [print('  ' + t) for t in todo]; sys.exit(1)
for p, s in files.items(): io.open(R + p, 'w', encoding='utf-8', newline='\n').write(s)
print('applied to', ', '.join(files))
