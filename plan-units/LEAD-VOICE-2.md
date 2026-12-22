# The lead's decisions after the voice trial of 13 December

## What was done

Every line of the revised plan that the voice would say, and that the course has not already recorded, was said and
heard: 497 rows (examples, list words and sound pairs in the woman's voice; lines of dialogues, listenings, heard test
lines and the rounds in both voices), three seeds each, each take written down by two recognisers. 469 rows were heard
right at once. All 40 listening rows, all 14 heard test rows and 47 of the 48 round rows were kept. The 28 rows left
out were then tried with twelve seeds each, and some replacement words with six.

Files, if you want to look (you do not need to): `/tmp/claude-0/s/063964463969/scratchpad/voice/try-plan/left-out.json`
(the 28), and `node /tmp/claude-0/s/063964463969/scratchpad/voice/try-plan/rep.js deep <folder>` over the folders
`/tmp/claude-0/s/063964463969/scratchpad/voice/try-plan/deep` and `.../try-plan/mini` prints what each search found.
Never print a `run.log` there: it is progress bars.

DO NOT RUN THE VOICE YOURSELF. If a decision below forces a NEW word or line into something that is said (a pair word,
a phrase of a round, a mission), choose among words and lines that this file or the plan says were heard right, and
name every new one under «for_the_lead», so that the lead can try it.

A word card, a sound pair card and the dictation of «Deletrear» play the word ALONE; that is where the voice fails
most: a v, a g or an r at the head of a word said alone can come out as a hum («miru», «mosa», «yguampa»). Inside a
sentence the same words are said right.

## Decisions (apply each one everywhere it reaches)

1. **Unit 7 day 2, the sound focus.** The syllabus now reads **«Repaso: la v escribe la b y la v: sevói, ovale»**
   (`content/levels.json`, committed on your branch). NOT «vosa, ovale» as the plan proposed: «vosa» said alone is heard
   «mosa» in twelve takes of twelve. The pairs of the day's sound step are **sevói / ovale · vaka / kavaju · viru /
   pakova**: all six are heard right alone (vaka and kavaju are recorded since unit 4; viru has a chosen take). The note
   of the step may keep «bolsa, vosa» as a written example beside «cebolla, sevói» and «vale, ovale». The plan's header
   of the day, its section «For the lead», the list for a native teacher (the question about the v of borrowed words)
   and the review day's focus must say the same.

2. **vosa stays a list word of unit 7 day 2, without audio on its card**, as kílo. It is not a pair word and not one of
   the four to spell, and nothing is heard through the word alone. Its sentences stay as planned: «Mboýpa ovale pe
   vosa?» (a phrase of the round) and «Eguerumína chéve che vosa.» were heard right. Say in the day's table that the
   card has no audio and why, as the plan does for kílo.

3. **Unit 6 day 5, the sound focus.** The syllabus now reads **«La g, suave también al empezar: guasu, gueteri»**
   (committed). «guata» said alone is heard «guasa» in twelve takes of twelve; aguata, jaguata and jeguata are said
   right. The pairs of the day's sound step are **gueteri / aguata · guasu / jagua · guarani / Paraguái**: all heard
   right alone (gueteri, the day's own new word, has a chosen take). The step's note must not give guata as a word to
   listen to. The review day of unit 6 keeps guasu / jagua.

4. **achegety (unit 8 day 5).** Said alone it is heard «achehety» in twelve takes of twelve; given to the voice as two
   words it is heard right by one recogniser of the two. Its card may or may not get audio. So: it stays a list word;
   it is NOT one of the four to spell (choose another of the day's eight that has a letter the pad asks for, and keep
   the letters of the four at the size the plan budgets); and it stands in no phrase of a round, no mission, no pair,
   no listening line and no heard test line. Written examples and the note may have it.

5. **guampa (unit 7 day 5) stays.** In a sentence both recognisers hear it right in both voices («Aipota peteĩ
   guampa.»); alone, a chosen take is heard right by one recogniser. The lead lists it in `sound/respell.json` when the
   unit is written. tatakua is not needed. Take the sentences about a fallback out of the plan.

6. **arro is out for good** (heard «aro» alone and in a sentence, both voices): kumanda stays in its place, as the
   reviser put it.

7. **Lines that both recognisers write with a puso before a word that opens with a vowel, and nothing else wrong, are
   kept by the lead's ruling** (as «Nahániri, aha.» in unit 2): «Eguerúna y.», the mission of unit 8 day 4, is heard
   «egueru na'y», and «Jahápy, Ana!» is heard «jahapy 'ána». Both stay as planned. Name a fallback for the mission of
   unit 8 day 4 in section 5.4 all the same (another phrase of that day's round), as the plan does for unit 8 day 1.

8. **Settled as the plan has them** (the plan's «For the lead», items 4 to 7): the three lines of the woman's voice that
   open with a re- form were heard right by at least one recogniser and stay («Rejútapa ko'ẽrõ?», «Rejútapa
   chendive?», «Rehótapa távape ko jueves?»); «Eike, eguapy.» was heard right in both voices and stays the mission of
   unit 8 day 1, with its fallback named; the short phrases of the rounds («Jaterere!», «Eñangarekóke!», «Eguapýna.»,
   «Eremi chéve.») were heard right; «Mba'éichapa oje'e "mamá" guaraníme?» was heard right in both voices. kílo,
   «ko sábado» and «ko domingo» stay written only, and the lead names their keys in `sound/silent.json` when the units
   are written. Only «Diez mil.» is a heard price; no new take of the Spanish voice is ordered.

9. **Needed a chosen take, and have one** (nothing to change in the plan; they are here so that nobody moves them for
   the voice's sake): the examples «Ag̃aite ajúta.», «Ha'use mbeju.», «Epu'ãke!», the man's «Aguyje.»; the pair words
   aháta, kurusu, «Tania ndive», «Nde reju.», eguerúna, g̃uarã; the list words viru, vy'a guasu, ha'eño, gueteri,
   guampa.

## Not the plan's business

How a chosen take is kept for a production key, the entries of `sound/respell.json` and `sound/silent.json`, and the
rulings of `sound/VOICE.md` are the lead's work when each unit's clips are made. Under «For the lead» the plan needs
one line for each voice matter that says how it was settled here, and no more.
