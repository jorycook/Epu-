## summary
Unit 7 is fixed, built, committed and backed up. Of the two checkers' 17 issues, 16 were taken and one (b-B3) was not. Each was decided on a lookup of my own in the texts.

What changed, by file (all in /home/user/epu-u6):
- content/a1/parts/u07-d1.json: a1u07d1.d4's scene now says Teresa offers greens (a-D).
- content/a1/parts/u07-d3.json: a1u07d3.d1 no longer offers one newspaper's spelling «ajoguáse» as wrong; «ajogua-se» stands there with a new reason (a-A).
- content/a1/parts/u07-d4.json: «después de una sílaba nasal» in row 2 of point 1 (b-B5); the mistake note of point 2 names chendive and nendive before hendive (b-B10); a1u07d4.c1 key moved to place 1 (b-B12); a1u07d4.d2 options without «» (b-B11); a1u07d4.d6 tile «máva» in lower case (b-B6); the hendive card's note shows the wrong form inside «» (b-B4).
- content/a1/parts/u07-d5.json: the reading's answer is no longer given in Spanish before the passage: the words intro drops «en el patio», the build a1u07d5.d6 has another scene and ending («Upéi jaha ja'u terere che rógape.») and a hint that no longer gives the order, and a1u07d5.r1 has four options of a drink and a place each, key 1 (b-B7, b-B9); a1u07d5.c1 key moved to place 2 (b-B12); a1u07d5.e2's explanation refuses «Akaruse sópa» without giving it a meaning (b-B13).
- content/a1/parts/u07-d6.json: te-mbi-'U (b-B1).
- content/a1/parts/u07-test.json: item 8 asks «Ndaipóri ka'avo.» instead of the lesson's own sentence (b-B8); item 13's explanation loses the false rule (b-B2).
- content/a1/u07.json: assembled again.
- notes/PLAN-a1-u06-u08.md: the root's accent before -se joins ruling 1.13, and section 6 item 8 asks the teacher which spelling to write (a-A).
- notes/REVIEW-NEEDED.md: the section «## A1 unit 7, «En el mercado y en la mesa»» appended (305 lines, 15 things to settle first). a-B, a-C and the two-tile part of b-B9 changed no item and are recorded there.

No example was changed or moved, so the rounds and missions still equal the plan's section 5.4. After the fixes my read-only script found no option fault, all 18 builds matching, and nothing said beyond the plan's lines except the four narrator lines. The blind-solve files are written: 92 questions (74 to choose, 18 to build) and their keys, in two folders.

## accepted
  - a-A
  - a-B
  - a-C
  - a-D
  - b-B1
  - b-B2
  - b-B4
  - b-B5
  - b-B6
  - b-B7
  - b-B8
  - b-B9
  - b-B10
  - b-B11
  - b-B12
  - b-B13

## rejected
  - [0]
    ## id
    b-B3

    ## why
    As proposed it cannot be built: the build compares options without spaces and accents, so «che ndive» and «chendive» are one option («options repeat»); without «che ndive» a chendive item is answered by the person alone, weaker than the item that stands, so a1u07t.13 keeps hendive with the plan's three wrong options and b-B2's mended explanation, and the departure from the plan is in REVIEW-NEEDED.


## build
node tools/assemble-unit.mjs a1 7
a1/u07.json: days 1, 2, 3, 4, 5, 6; test 20 items

node tools/build-course.mjs --check (last lines)
extra/speaking.json: ok
extra/typing.json: ok

2 warning(s):
  ! a1/u01.json day 4.grammar.points[0]: no example of this form can be said: the day's «Decir» round never asks for "-pa" (an example that is one speaker's single line would be taken)
  ! a1/u03.json day 4.grammar.points[1]: no example of this form can be said: the day's «Decir» round never asks for "piko · Héẽ / Nahániri / na-…-i" (an example that is one speaker's single line would be taken)

Content checks passed.

Both warnings are on units 1 and 3 and were there before this work; none is on unit 7. The full build (node tools/build-course.mjs) ended «Content checks passed; level files written to /home/user/epu-u6/project», and node tools/blind-export.mjs printed «655 questions exported (521 choice, 134 build, 0 spell)».

## blind_questions
/tmp/claude-0/s/063964463969/scratchpad/unit-07/blind/questions.json

## blind_keys
/tmp/claude-0/s/063964463969/scratchpad/unit-07/keys/keys.json

## head
a3bf93ae44f13bd236f3c073692749f6dfce4b4e on branch units-6-8 in /home/user/epu-u6: «Unit 7 after the two checkers: sixteen of their seventeen issues taken» (27 Dec 2026, 06:03 UTC; nine files, nothing under docs/, project/ or sound/; working tree clean after «git checkout -- project»)

## pushed
Accepted. «git push -q -f origin HEAD:refs/heads/epua-wip/units» exited 0, and «git ls-remote origin refs/heads/epua-wip/units» reads a3bf93ae44f13bd236f3c073692749f6dfce4b4e, the same as HEAD. The remote also printed a notice that the repository has moved to a new location; the push went through all the same.

## said_new
  - a1u07d2.r1, skill.audio[0] (narrator, Spanish voice; also item.script[0]): «En el mercado. Rosa pregunta el precio de un pescado. ¿Qué dice Rosa del pescado?»
  - a1u07d2.r1, skill.audio[5] (narrator, Spanish voice; also item.script[5]): «¿Qué dice Rosa del pescado?»
  - a1u07d4.r1, skill.audio[0] (narrator, Spanish voice; also item.script[0]): «Por teléfono. Santiago prepara el almuerzo de mañana y llama a Ana, su hija. ¿Con quién va a venir Rosa?»
  - a1u07d4.r1, skill.audio[5] (narrator, Spanish voice; also item.script[5]): «¿Con quién va a venir Rosa?»

## for_the_lead
1. SAID LINES. The four narrator lines in said_new are the only things said that the plan does not have, and they are needed: the plan gives no narrator wording for the two listenings. No new Guarani word or wording is said. None of my fixes touched an example, a card's word, a pair or a heard line, so no clip changes because of them.

2. THE PLAN WAS EDITED (notes/PLAN-a1-u06-u08.md), for a-A. Ruling 1.13 has a new bullet: the root's accent kept before -se (oikése, oúse, omba'apóse) is one newspaper's spelling (36 forms written 41 times, 40 of them in abc) and is never offered or refused; section 6 item 8 asks the teacher which to write. Unit 8's writers should read it.

3. b-B3 NOT TAKEN: chendive is the right answer of no item. The plan's test item for day 4 point 2 (chendive against «che ndive», «nde ndive», «ha'e ndive») cannot be written as a choice, because the build folds «che ndive» and chendive into one option. Asking it needs either the build to keep the space for such a pair (your tool) or another kind of item. chendive is still said in the round, a card, a pair, a word to spell, and a wrong option three times.

4. WHERE I LEFT THE CHECKERS' OR THE PLAN'S WORDING.
- b-B7: the new scene of the build a1u07d5.d6 is «En el mercado», not the school the checker proposed: Moisés is the doctor and is never at the school.
- b-B4: the note of the hendive card is my wording.
- b-B8: a1u07t.8 now asks «Ndaipóri ka'avo.», where the plan's test line has mbujape. The heard line of a1u07t.18 is the plan's and still says «Ndaipóri mbujape.»; I did not touch it.
- a-C: nothing said was changed. If a teacher says a buyer uses pe for what the seller holds, Rosa's second line in day 2's listening would become «Pe pira hepyeterei!», a new said wording the voice must try first.

5. FOUND BEYOND THE 17 ISSUES AND NOT CHANGED (nobody objected; each is in REVIEW-NEEDED).
- The plan's ruling 1.12 says akaru never takes a food. That holds for akaru (7 lines), but okaru has a thing right after it in three lines (one newspaper, two of Common Voice) and Apertium's dictionary has karu as a verb that takes an object. Five items refuse karu with a food: a1u07d5.c1, a1u07d5.d1, a1u07d5.e1, a1u07d5.e2, a1u07t.14. If a teacher says «Akaru chipa» is only less usual, those five refuse a good answer.
- ka'avo, the day 1 card glossed «verdura» and now the noun of a1u07t.8, is mostly «planta» in the texts: of 24 lines with a Spanish side, 17 say planta or flora, 3 verdura or hortalizas, 3 ensalada (ka'avo jehe'a).
- The review day's build a1u07d6.d5 (tiles mbohapy, kílo, asuka) lets a learner build «Aipota asuka mbohapy kílo.» and be told it is wrong, though the unit never offers the thing-first order as wrong because nothing rules it out. Putting asuka in the fixed text would close it, at the cost of one more two-tile build.
- Seven of the 18 builds have two tiles (a1u07d1.d5, a1u07d1.d6, a1u07d1.e3, a1u07d2.d5, a1u07d2.d6, a1u07d4.d6, a1u07d5.d6), and in five the drill's hint names the order. The writers and both checkers found no longer build they could stand behind.
- «ndivepa» is written without an accent throughout, as the texts have it (6 lines, ndivépa none), against the course's own rule in a1u03d5.p2 (ikatúpa). No note of day 4 speaks of it.
- a1u07d5.r1's key shares a half with each of two wrong options (the checker's own four options).

6. REVIEW-NEEDED. The unit 7 section is appended at the end of notes/REVIEW-NEEDED.md. Its header says that no solver and no auditor had read the unit when it was written: update it after the blind solve and the audit. I did not touch the file's opening paragraph, which sums up the units.

7. KEYS. Three keys moved: a1u07d4.c1 (3 to 1), a1u07d5.c1 (3 to 2), a1u07d5.r1 (3 to 1). The comparison check is now keyed 3, 3, 2, 1, 2, 3 over the six days and the skill question 2, 2, 2, 3, 1, 3. The week test is unchanged, five keys in each place.

8. BLIND SOLVE. Give the solver only /tmp/claude-0/s/063964463969/scratchpad/unit-07/blind/questions.json. Its fields are id, kind, context, q, options, passage, script, join, es, before, after and tiles_shuffled: no answer, reason, hint or key, and no build's tiles stand in the answer's order. The solver must not see:
- /tmp/claude-0/s/063964463969/scratchpad/unit-07/keys/
- /tmp/claude-0/s/063964463969/scratchpad/unit-07/fix/ (my notes hold the decisions and the keys)
- the folders check-a, check-b, wa, wb and the files write-a.md, write-b.md beside them
- /home/user/epu-u6/blind/, where the export wrote the whole course's questions and keys side by side
- the repository's content/ folder.

