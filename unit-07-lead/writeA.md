## summary
Days 1, 2 and 3 of unit 7 are written, examined, built and committed on branch units-6-8 in /home/user/epu-u6; the backup push was accepted after every commit.

- Day 1 «Hay, está y no hay: oĩ, ndaipóri» (reading): 941 s, mission a1u07d1.p1.x0.
- Day 2 «Preguntar y entender los precios» (listening): 981 s, mission a1u07d2.p1.x0.
- Day 3 «Decir qué querés hacer: ahase» (reading): 945 s, mission a1u07d3.p1.x1.

All three reckon under 1,050 s. In each day the examples, the eight words, the pairs, the focus string, the round and the listening or reading lines are the plan's, letter for letter (checked by script against the plan). «Ndaipóri mba'eve.» and «Ndahaséi amba'apo.» remain the last one-line examples of their points, for the review day's round.

For the lead's sound/silent.json: in day 2 the cards `kilo` (kílo) and `vosa` have no audio by the plan, and example a1u07d2.p1.x3 «Aipota mokõi kílo mandi'o.» is written only. None of them is spelled, paired or a heard line of its own.

One build rule got in the way of the plan: two options that differ only by an acute accent are refused. Details are in plan_problems; the week test's writer will meet it too.

Only four repository files changed: the three day files and the assembled content/a1/u07.json. Nothing in /home/user/epu-, docs/, project/ or sound/ was touched. Notes are in /tmp/claude-0/s/063964463969/scratchpad/unit-07/write-a.md.

## files
  - /home/user/epu-u6/content/a1/parts/u07-d1.json
  - /home/user/epu-u6/content/a1/parts/u07-d2.json
  - /home/user/epu-u6/content/a1/parts/u07-d3.json
  - /home/user/epu-u6/content/a1/u07.json

## build
node tools/assemble-unit.mjs a1 7 -> «a1/u07.json: days 1, 2, 3; test 0 items»
node tools/build-course.mjs --check, last lines:

3 warning(s):
  ! a1/u01.json day 4.grammar.points[0]: no example of this form can be said: the day's «Decir» round never asks for "-pa" (an example that is one speaker's single line would be taken)
  ! a1/u03.json day 4.grammar.points[1]: no example of this form can be said: the day's «Decir» round never asks for "piko · Héẽ / Nahániri / na-…-i" (an example that is one speaker's single line would be taken)
  ! a1/u07.json test: only 0 items (Yaoki's week tests have 24)

Content checks passed.

No errors. The first two warnings are old ones about units 1 and 3, not mine. The third is only about the unwritten week test of unit 7. Nothing complains about my three days.

## head
8ab22d4 «Unit 7, day 2: the why of «so'ópe» names both uses of -pe» on branch units-6-8. Before it: 0aaa399 (day 3), 2b3ddc9 (day 2), 9f4cb3d (day 1), on top of d135f5d.

## pushed
Yes, accepted after each of the four commits. `git ls-remote origin refs/heads/epua-wip/units` returns 8ab22d43ac6d991f599fd950529ab8652bf58813, equal to HEAD. The remote prints «This repository moved. Please use the new location: https://github.com/jorycook/Epu-.git» but takes the push.

## composed
  - DAY 1, the plan's own said lines, not found whole in the texts: «Oĩpa mbujape?», «Oĩ heta yva.», «Oĩ gueteri chipa.», «Ndaipóri mbujape.», «Ndaipóri juky ógape.», «Ko'ápe ndaipóri avati.», the two dialogues (Moisés and Teresa) and the five lines of the reading.
  - DAY 1, mine, written only (rows, compare, items, a card note): «Che membykuéra oĩ ógape.» · «Teresa oĩ távape.» · «Teresa ha'e che sy.» · «Che sy oĩ Paraguaýpe.» (c1) · «Oĩpa kumanda? / Oĩ. Oĩ avei avati.» (d1) · «Ko árape ndaipóri sevói.» (d2) · «Che membykuéra oĩ korapýpe.» and «Tania ha'e che memby.» (d3) · «Oĩpa yva? / Opáma. Oĩ ka'avo.» (d4) · «Che sy oĩ Itauguápe.» (d5) · «Oĩpa gueteri chipa? / Opáma.» (d6; cv has «oĩpa gueteri ka'a») · «Oĩpa avati? / Oĩ. Oĩ avei kumanda.» (e2) · «Oĩpa ka'avo ko árape?» (e3) · «Oĩ kumanda.» (card note).
  - DAY 2, the plan's own said lines, not found whole: «Mboýpa ovale pe vosa?», «Aipota mbohapy pakova.», «Aipota mokõi kílo mandi'o.», «Ko kesu hepy.», «Ndarekói viru.», the two dialogues and the four listening lines («Mboýpa ovale pe pira?», «Ko pira hepyeterei!», «Ndahepýi! Ko pira ituicha.»).
  - DAY 2, mine, written only: «Aipota peteĩ kílo so'o.» (d1) · «Pe kure hepy.» (d2) · «Mboýpa ovale pe mbujape?» (d3) · «Ko pira ndahepýi.» (d4) · «Aipota mokõi kílo kumanda.» (d5) · «Aipota mokõi kílo pira.» (e1; the newspaper has «25 kilo pira») · «Aipota mbohapy.» (e2, after the plan's «Aipota mokõi.») · «Ko yva ndahepýi.» (e3) · «Mboýpa ovale?» alone as the whole question (row 1 and c1; it is unit 1's card).
  - DAY 3, the plan's own said lines, not found whole: «Ahase távape.», «Ajoguase peteĩ kamisa.», «Ahechase pe ao po'i.», «Mba'épa rejapose ko pyhare?», «Mba'épa rejapose ko jueves?», «Ndahaséi távape.», «Tomás ndohoséi mbo'ehaópe.», «Jaha távape! / Ndahaséi. Chekane'õ.» and the reading's five lines. («Ndahaséi amba'apo.» and «Ajerokyse» are found whole.)
  - DAY 3, mine, written only: «Aipota peteĩ kamisa.» (compare, c1) · «Tomás ohose Paraguaýpe.» (d2) · «Ajoguase pe kamisa.» (d5; cv has «Ajoguase peteĩ vaka ikyráva.») · «Ajoguase ao.» with «Ajoguáta ao.» and «Ajogua ao.» as options that say something else (e1) · «Tomás ndojaposéi mba'eve.» (e2; the newspaper has «Ndojaposéi denuncia policial») · «Che ru ndohoséi távape.» (e3) · «Ao hovy» (card note).

## by_rule
  - Day 2: «Ndarekói viru.» (the plan's by-rule line: ndarekói 12 lines, none with viru). It stands as example a1u07d2.p2.x3 with its parts nd- + areko + -i, and in the note of the card viru. It is never a key.
  - Day 2: «Ndahepýi» explained as nda + hepy + i with the accent written on ý (the word has 1 line, ndahepýiva 3). It is a key in d4, e2 and e3, as the plan rules.
  - Day 2: «Hepyeterei» explained as hepy + -eterei, «de la familia del -iterei de chekane'õiterei» (the word has 4 lines whole). I state neither the vowel split nor its stress, only «se escribe sin tilde».
  - Day 1: «Opáma» built as opa + ma, with -ma not taking the stress (the plan's ruling; opáma 7 lines). The bad form «Noĩi mbujape.» is the plan's (0 lines, the learner's own build).
  - Day 3: no by-rule form is a key. Every key has lines: ahase 2, ajapose 2, ajoguase 1, ohose 1, rejapose 1, ndahaséi 1, ndohoséi 1, ndojaposéi 1. The plan's analysis nd + ahase + i is used as given.
  - Wrong forms shown on purpose, all with 0 lines. Day 1: oĩkuéra. Day 2: ihepy, ndahepy, nahepýi, so'ógui (the plan's), so'ópe, so'okuéra, pirakuéra after kílo, pacova, pakoba, pacoba. Day 3: ahasé, ajoguáse, «ajeroky se», ohase, ndahasei (the plan's), ndaikuaase, ndojapósei, «Aipota ajogua ao.» (after the plan's «Aipota aha távape.»).

## said_new
  - a1u07d2 skill.audio[0], narrator, Spanish (also item.script[0]): «En el mercado. Rosa pregunta el precio de un pescado. ¿Qué dice Rosa del pescado?»
  - a1u07d2 skill.audio[5], narrator, Spanish (also item.script[5]): «¿Qué dice Rosa del pescado?»
  - No new Guarani word or wording is in anything said. Days 1 and 3 have nothing said that the plan does not have. The four spoken lines of day 2's listening are the plan's, and the only heard price is «Diez mil.»

## plan_problems
  - The accent pair of day 3 point 2 cannot be asked as the plan words it. tools/build-course.mjs refuses a choice whose options differ only by an acute accent («options repeat (after removing marks)»: fold() strips á é í ó ú ý), so «ndahaséi» cannot stand beside «ndahasei». I kept the pair as the bad and good of the watch, and asked the accent with a «Cuál está bien escrita» item over four different verbs (a1u07d3.d3: ndahasei, ndohoséi, ndaikuaase, ndojapósei). The week test's item «ndahaséi with its accent (not ndahasei, not ndahase)» will meet the same wall.
  - The same rule hit day 2: «ndahepyi» could not be an option beside «ndahepýi» (it was my first build error). The fourth option of a1u07d2.d4 is now «nahepýi», wrong because na- goes with nasal words (unit 3 day 4).
  - Day 2: the plan says Ndahepýi «is how barato is said». The dictionary at hand also lists «hepy'íva» as «barato», so the page says «Así se dice también «barato»» and does not call it the only way. e2 still uses Ndahepýi for a price that seems cheap.
  - Day 2, rows added to the plan's one-block rules: «Si ya se sabe de qué se habla, alcanza con la pregunta sola» (for the plan's own «Aipota mokõi kesu. Mboýpa ovale?»), and that hepy takes no i- because it already opens with its h, like hasy (tepy and repy are in the texts and the dictionary; ihepy has 0 lines).
  - Day 3, rows added: the persons in point 1 (ahase · rehose · ohose, with the ha/ho change of unit 2), and in point 2 the second verb at the side («Ndahaséi amba'apo.», as in unit 6 day 5), since the plan's example needs it.
  - Sentence builds: the texts have other word orders for most sentences, so the nine builds join pieces of one word, except a1u07d2.d5, where the number is fixed and two tiles follow («Aipota mokõi» + kílo + kumanda). I did not offer «pira mokõi kílo» (the thing first) as wrong anywhere: I cannot rule it out.
  - Day 2, item a1u07d2.d3 (ko, pe, amo, umi by the scene) is tagged with the old point a1u04d3.p1, because only that page explains all four options. Day 1's d5 (Itaugua + pe) is tagged a1u03d5.p2 for the same reason.
  - Day 1: «asúka» has 2 lines in the newspaper, so it is not a wrong option of k1 and no note claims the stress of asuka. «sevo'i» is a real word (unit 1's pair), so it is not an option either.
  - Nothing else in the plan had to be left: every said line, word, pair, focus, mission and round is as the plan gives it.

## doubts
Day 1
- «Oĩ.» alone as the yes to «Oĩpa…?» is the key of e2. It is the plan's dialogue line, but no line of the texts has it alone.
- «oĩkuéra» and «ha'ekuéra» as wrong for «están» (d3): no verb takes -kuéra in the texts.
- «Ndaipóri heta» and «Ndaipóri avei» (e1) are treated as good Guarani that says something else («no hay mucho», «tampoco hay»).
- Stress notes of mbujape, avati and juky follow the spelling rule only; nothing is claimed for asuka.

Day 2
- «ihepy» and «ha'e hepy» as wrong (d2): I am sure of the h- class (tepy, repy, hepy), less sure that no speaker says «ihepy».
- «Ndaha'éi hepy» (the plan's bad form, in the watch and d4) may be heard as «no es que sea caro».
- «nahepýi» as wrong (d4) rests on na- going only with nasal words.
- «Aipota kílo mokõi pira.», «Aipota mokõi pira kílo.», «…pirakuéra» (e1) and «so'ópe», «so'okuéra» (d1): 0 lines each, wrong by the order number, kílo, thing. I have no native ear for them.
- pe for the bread in the seller's hand (d3) follows unit 4 day 3; a speaker standing close might say ko.
- kure as something Rosa buys («un chancho»): pork as meat would be kure ro'o, which I did not write.
- «-eterei es de la familia del -iterei»: the grammar note gives the split by the last vowel with middling confidence, so I did not state it.

Day 3
- «ahasé» as a wrong spelling (d1): the stress it marks is right; it is wrong only because the last vowel takes no written accent.
- «Aipota ajogua ao.» as wrong (e1): no line has aipota with a second verb, but mixed speech may.
- «ndaikuaaséi» is glossed «no quiero saber» in a why; its one line is «ndaikuaaséi mba'eve», translated «no me importa».
- «Tomás ndojaposéi mba'eve.» (e2) is composed; ndojaposéi has one line, with a noun after it.
- hovy as «azul» is the plan's gloss, on its list to confirm; many speakers use it for green too.
- ao po'i as «la camisa bordada» is the plan's; my note says the cloth and the shirt.
- Stress notes sa-pa-TU, ka-mi-SA and a-O follow the spelling rule (kamísa and sapátu have 0 lines).
- «kamisa morotĩ» and «sapatu hũ» are the plan's and have 0 lines; the colour after the thing is supported by «ao hũ» (4) and «isombrero hovy».
- Row 4 of point 2 reads «Ndahaséi amba'apo.» as two verbs side by side with the same person.

