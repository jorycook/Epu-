## summary
The second half of unit 7 is written, committed and backed up: day 4 «Decir con quién: ndive», day 5 «Tereré y comida paraguaya», the review day and the 20-question week test. The whole unit builds and the content check passes; the only warnings left are the two old ones of units 1 and 3.

What the lead should know first:
- Two of the plan's sets of options for the test cannot be written, because the build treats a form and its twin without the accent or without the space as one option. «ndahaséi» is asked among four different verbs (item 11), and the joined ndive is asked with the key «hendive» beside the plan's three wrong options (item 13). Details are in plan_problems.
- Every Guarani line that is said is the plan's, letter for letter (examples, pairs, the eight words and four to spell of each day, day 4's listening, the test's three heard lines; checked by script). The only new said wording is the narrator's two Spanish lines of day 4's listening.
- Missions and rounds equal the plan's section 5.4: a1u07d4.p1.x0, a1u07d5.p2.x0 and a1u07d3.p2.x0; «Jaha ja'u terere.» stays the last one-line example of day 5.
- The review day asks one question on each of the week's ten points; the test asks the eight the plan lists. A script over the unit's 92 questions found no set of options used twice and no day's sentence repeated in the review day or the test, except three sentences the plan itself fixes.
- Sizes: day 4 is 16.7 minutes (1,005 s), day 5 is 15.5 (930 s), the review day 12.8 (771 s).
- Days 1 to 3: I changed nothing and found nothing wrong; three small remarks are at the end of doubts.

Notes are in /tmp/claude-0/s/063964463969/scratchpad/unit-07/write-b.md. Nothing outside content/a1/parts and the assembled content/a1/u07.json was touched.

## files
  - /home/user/epu-u6/content/a1/parts/u07-d4.json
  - /home/user/epu-u6/content/a1/parts/u07-d5.json
  - /home/user/epu-u6/content/a1/parts/u07-d6.json
  - /home/user/epu-u6/content/a1/parts/u07-test.json
  - /home/user/epu-u6/content/a1/u07.json
  - /tmp/claude-0/s/063964463969/scratchpad/unit-07/write-b.md

## build
node tools/assemble-unit.mjs a1 7 && node tools/build-course.mjs --check (from /home/user/epu-u6, at 41aa8e7):

a1/u07.json: days 1, 2, 3, 4, 5, 6; test 20 items
extra/speaking.json: ok
extra/typing.json: ok

2 warning(s):
  ! a1/u01.json day 4.grammar.points[0]: no example of this form can be said: the day's «Decir» round never asks for "-pa" (an example that is one speaker's single line would be taken)
  ! a1/u03.json day 4.grammar.points[1]: no example of this form can be said: the day's «Decir» round never asks for "piko · Héẽ / Nahániri / na-…-i" (an example that is one speaker's single line would be taken)

Content checks passed.

## head
41aa8e7aac84aa0cb19d13a7c6c5a979dce0ac05 on branch units-6-8 (worktree /home/user/epu-u6): «Unit 7, days 5 and 6: two small repairs after the examiner's reading». My commits in order: d93a9ba (day 4), 7474b7b (day 5), b9d5828 (review day), 9af4394 (week test), 41aa8e7. The tree is clean.

## pushed
Yes. Each of the five pushes «git push -q -f origin HEAD:refs/heads/epua-wip/units» ended with exit 0, and git ls-remote reads refs/heads/epua-wip/units = 41aa8e7aac84aa0cb19d13a7c6c5a979dce0ac05. The remote prints a «This repository moved» notice each time and accepts the push all the same.

## composed
  - Day 4, compare: «Aha távape che sy ndive.» · «Che sy oho távape chendive.» · «Ahecha che sýpe távape.»
  - Day 4, c1: «Ko'ẽrõ aháta Paraguaýpe che sy ndive.»
  - Day 4, d1: «Amba'apo kokuépe che ra'y ndive.»
  - Day 4, d2: «Che memby oho távape che ru ndive.»
  - Day 4, d3: «Che aha nendive.»
  - Day 4, d4: «Genaro oĩ távape. Che ru oĩ hendive.»
  - Day 4, d5 (build): «Añembosarái korapýpe che ramói ndive.»
  - Day 4, e2: «Añemongeta Vicente ndive.»
  - Day 4, e3 (build): «Rejútapa ne angirũ ndive, Moisés?»
  - Day 4, rule row and note: «che angirũ ndive»; note of ha'eño «Che jarýi opyta ha'eño»
  - Day 5, compare: «Akaru ógape.» · «Ha'u chipa ógape.» · «Akay'u ógape.»
  - Day 5, c1: «Ha'u mandi'o.»
  - Day 5, d1: «Tomás ho'u heta kesu.»
  - Day 5, d2: «Pyhareve ha'u kamby.»
  - Day 5, d3: «Ore ro'u so'o mbichy.»
  - Day 5, d5 (build) and rule row: «Nda'úi sevói.» · «Nda'úi so'o.» (the texts have «Nda'úi mba'eveichagua so'o.»)
  - Day 5, d6 (build): «Upéi jaha ja'u terere korapýpe.»
  - Day 5, e1 and rule row: «Ja'u chipa guasu!»
  - Day 5, e2: «Ha'use sópa.»
  - Day 5, e3 (build): «Re'usépa so'o mbichy?»
  - Review day, compare: «Ko'ápe oĩ pakova.» · «Ko'ápe ndaipóri pakova.» · «Ahase ógape.» · «Tomás oho távape che sy ndive.» · «Tomás oho távape chendive.» · «Akaru che sy ndive.» · «Ha'u mbeju che sy ndive.»
  - Review day, c1: «Che kokuépe ndaipóri y.»
  - Review day, d1: «Ko árape oĩ heta pakova.»
  - Review day, d2: «Tania ndohoséi che jarýi rógape.»
  - Review day, d3: «Ko'ẽrõ amba'apóta nendive, Moisés.»
  - Review day, d4: «Peẽ pe'u heta mbeju!»
  - Review day, d5 (build): «Aipota mbohapy kílo asuka.»
  - Review day, d6 (build): «Ko domingo akarúta che ru ha che membykuéra ndive.»
  - Review day, e1: «Ko kamisa hepyeterei!»
  - Review day, e2: «Mba'épa re'u pyhareve, Moisés?» · «Ha'u mbujape ha kesu.»
  - Review day, e3 (build): «Genaro ohose távape che ru ndive.»
  - Review day, k1: «kamisa sa'yju» (the texts have «sapatu sa'yju»)
  - Test 1: «Aipota kamby ha mbujape.»
  - Test 2: «Aipota juky ha sevói.»
  - Test 3: «Aikotevẽ viru.» (the texts have «aikotevẽ pirapire»)
  - Test 6: «Che jarýi rógape oĩ heta tembi'u.»
  - Test 7: «Tomás oĩ mbo'ehaópe.»
  - Test 9: «Aipota peteĩ kílo kesu.»
  - Test 10: «Ko jueves ahase Ka'akupépe.»
  - Test 12: «Ajeroky che sy ndive.»
  - Test 13: «Genaro oñembosarái hendive.»
  - Test 14: «Pyhare ha'u so'o ha mandi'o.»
  - Test 15 to 17, the chat: «Oĩpa so'o ko árape?» · «Oĩ pira, kesu ha mbujape.» · «Aipota pira ha kesu.» · «Ko sábado ajúta Samanta ndive.» · «Tomás ndohoséi: opytáta ógape.»
  - Test 18 to 20, replies (the plan's): «Aipota chipa.» · «Oiko Ana ndive.» · «Oiko Itauguápe.» · «Ha'use mbeju.»

## by_rule
  - «Máva ndivepa reiko?»: day 4, example a1u07d4.p2.x4 (the plan's dialogue). Never a key: the build of the question (a1u07d4.d6) keeps the line the texts have, «Máva ndivepa ha'e oiko?».
  - «Aiko che año.»: day 4, note of ha'eño (the plan's).
  - «akay'u»: day 5, in the comparison («Akay'u ógape.») and as a wrong option in c1 and d2. It is unit 5's form; the texts have okay'u (4 lines) and jakay'u (2), never akay'u. Never a key.
  - «akaruse»: day 5, e2, only inside the wrong option «Akaruse sópa.» and its explanation (on the plan's by-rule list). Never a key.

## said_new
  - a1u07d4, skill.audio[0], narrator, in Spanish: «Por teléfono. Santiago prepara el almuerzo de mañana y llama a Ana, su hija. ¿Con quién va a venir Rosa?»
  - a1u07d4, skill.audio[5], narrator, in Spanish: «¿Con quién va a venir Rosa?»

## plan_problems
  - Test, day 3 point 2. The plan wants «ndahaséi» against «ndahasei» and «ndahase». The build removes accents before it compares options, so «ndahaséi» and «ndahasei» cannot stand in one question. Item 11 is «Cuál está bien escrita» among four verbs: «ndahaséi» right; «ndahase» (the plan's), «ndohosei» and «ndaikuaásei» wrong.
  - Test, day 4 point 2. The plan wants the key «chendive» with the wrong options «che ndive», «nde ndive», «ha'e ndive» and no others. The build removes spaces too, so «chendive» and «che ndive» are one option to it (error «test[12]: options repeat»). Item 13 keeps the plan's three wrong options and no others, with the key «hendive» («con ella»), whose spaced twin «ha'e ndive» is among them. The key is not the plan's.
  - Test sentences that are lesson examples, kept as the plan fixes them. The key of item 8, «Ndaipóri mbujape.», is day 1's example a1u07d1.p2.x0 and comes again inside the heard line of item 18. The right reply of item 20, «Ha'use mbeju.», is day 5's example a1u07d5.p1.x2. Unit 6's checkers asked that a test sentence not be a lesson's example.
  - Test, reading question on Rosa's company. Day 4's listening already asks «¿Con quién va a venir Rosa?» (it has to ask about Rosa, because the day's own dialogue answers for Ana). So item 17 is asked «¿Quién va a venir con Rosa el sábado?», with names as options.
  - «ndivepa» has no tilde in the plan and in the texts (6 lines; «ndivépa» none). The course's own accent rule (unit 3 day 5: Mboýpa, arýpa) would predict a tilde. No note of day 4 speaks of it.
  - «akay'u», which the plan's comparison of day 5 names, has no line in the texts; it stands as unit 5 taught it.

## doubts
My own files:
- Two sentence builds have only two tiles: a1u07d4.d6 [Máva][ndivepa] and a1u07d5.d6 [jaha][ja'u]. In both, a third tile would have been a free verb or object.
- Three `point`s a reader might place elsewhere: a1u07d5.d6 (p2; could be read as a1u06d5.p2, Jaha and a ja- verb), a1u07d5.e3 [re]['u][se][pa] (p1; -se is day 3's), a1u07d6.d1 (what «oĩ heta» says, on a1u07d1.p1).
- Keys with few lines in the texts: nda'úi 1, re'usépa 1, ohose 1, ndohoséi 1, pe'u 2, ro'u 2. «Atererese» (2 lines) is shown in a rule row of day 5.
- Wrong options that rest on having no line: akaru with a food after it, a'u, o'u, roha'u, peha'u, jaha'u, a'use.
- Test item 9: -gui can mean «de este» with a demonstrative; bare, as in «peteĩ kílo kesúgui», it is the plan's wrong form.
- a1u07d4.c1: the key «che sy ndive» is four letters longer than the other two options, which are the comparison's own forms. In test item 13 the key is the only one-word option, as it would be in the plan's own set.
- a1u07d6.d3 shares three of four options with a1u07d4.e1 (another key, another sentence); the stock of joined forms is small.
- Day 5: the plan's wrong example «Jaha'u terere.» sits one space and one letter from the good «Jaha ja'u terere.»; I added a rule row to keep them apart.
- The note of hendive names hendivekuéra (60 lines), which the plan does not list.

Days 1 to 3, read again: nothing wrong. Small remarks: the sound notes of days 1 and 2 have four sentences where the brief asks for two or three; in a1u07d1.e1 the explanation itself reads «Ndaipóri heta» and «Ndaipóri avei» as sentences, so only the scene rules them out; the clue of a1u07d3.d1 states the rule that answers it.

