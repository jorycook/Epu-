# What still needs a native speaker

Every Guarani string in this design was checked by two independent reviewers (spelling and morphology; meaning, Spanish
and answer keys), against the research notes and real Guarani text (Common Voice sentences, the AmericasNLP and
Jojajovai corpora, Firefox, MediaWiki and LibreOffice localisations, Apertium's dictionary), and a blind solver answered
every question without the keys: for unit 1 and the extras 101 of 103 agreed (the two others had no passage in the
export and were confirmed right); for units 2, 3 and 4 all 92 of each unit agreed, and four questions were rewritten
after that (they are named below); for unit 5 all 92 agreed; for unit 6 all 92 agreed, and one question was rewritten
after that (a1u06d3.e3, named in its section); for unit 7 all 92 agreed, and eight questions were changed after that
(named in its section); for unit 8 all 92 agreed, and seven questions were changed after that (two builds, and five
questions over three readings; named in its section). What follows could not be settled that way. A native teacher,
ideally with the Academia de la Lengua Guaraní's 2016 spelling rules and its dictionary at hand, should rule on it
before the lessons ship.

The sections from «Settle first» to «Everything the reviewers listed» are about A1 unit 1 and the extras. Units 2, 3 and
4 come after them: first what touches more than one of the three, then a section for each unit. The section after those,
«Entre unidades (1 a 4)», is what the cross-unit reading of the four units left open; where it says that a line above is
out of date, it is the one to follow. Units 5, 6, 7 and 8, each written later from a plan that had the earlier units in
front of it, have the last sections; between units 5 and 6 stands what was asked about units 6 to 8 before they were
written.
## The mascot's name (before anything ships)

The first mascot, the armadillo Tatu'i, was dropped because *tatu* is Paraguayan vulgar slang for "vagina". Its
replacement is **Kaguare**, the southern tamandua, "el oso melero" (notes G8). Three independent screens found no vulgar
or sexual sense of *kaguare*, but spoken slang does not always show up in writing, and that is how *tatu* got through.
Before the name ships, put the ten questions of G8 §5 to several urban Paraguayans aged 18 to 35 and to a Guarani
teacher. They cover: the first thing the name brings to mind; the joke friends would make with it; any sexual,
body-part or insulting sense; *tĩkaguare* ("kaguare-nose"); the "perezoso" gloss; the sound-alike *cagaré*; songs, memes
and nicknames; *oso melero*; the spelling and stress ka-gua-RE; and a control question on *tatu*.

## The minutes a day is said to take (for a teacher to correct)

The day's page says about how long its three lessons take («HOY · TRES LECCIONES · UNOS 15 MIN»), and the goal screen's
«Minutos por día» is built on the same figure. The estimate is reckoned from the day's own content with assumed seconds
for each kind of step, and it has not been timed with learners. The table of seconds is in `project/gn-course.js`
(`SECONDS`, with a figure for a brisk learner and one for a careful one: words read in a second, an example, a
question with options, a question built from tiles, a phrase said aloud, an exam-style question, a pair of sounds, a
word of the scene, a word written, the reading's and the listening's question). A teacher who has watched learners do a
day should correct that table; every screen then follows by itself. Part N of `check/flows-test.js` holds the same
figures a second time on purpose, for a day it makes itself, so a figure changed in the table is changed there too.

## Settle first (they touch several files)

1. **Héẽ** ('sí'): the course writes Héẽ everywhere (Firefox, Common Voice); the corpora also have heẽ. If the norm is heẽ,
   change it in days 4, 6 and the week test together.
2. **-gua is tonic** (Paraguaigua, as SPL and Apertium write it; ABC Color writes Paraguáigua). The unit follows SPL.
3. **Argentina-gua** with a hyphen after an unadapted Spanish name is usage, not a confirmed Academy rule.
4. **Aireal verbs**: day 4 splits reikuaápa as rei- + kuaa + -pa (the school analysis); day 1 leaves reiko unsplit.
   Choose one analysis before A1 unit 5 teaches ai-/rei-/oi-. *Since 22 November unit 5 teaches them, with the school
   analysis (rei- + kuaa; aike as ai- + ke): see «A1 unit 5», «Settle first», item 1. Unit 1 day 1 still shows reiko
   whole. A ruling for re- + ikuaa would change the rule rows and the parts of unit 5 day 1 together.*
5. **g̃ and spacing in Tereg̃uahẽ porãite** (newspapers write Tereguahẽ; Common Voice joins the two words).
6. **The puso pairs** for listening: confirm and record ka'i/kái (also a stress difference), po'i/poi, mbo'y/mboy,
   sevo'i/sevói; and pyta 'talón' (only Apertium gives the noun sense).
7. **Weekday names**: sources disagree on Sunday-first and Monday-first; the app shows Spanish day names until the
   Academia's list is confirmed. *Unit 5 day 3 teaches the days in Spanish inside the Guarani sentence (ko jueves) and
   shows the Guarani names once, to read, Sunday first, in the note of arapokõindy: the dictionary's order and that of
   most of the texts (in Jojajovai arateĩ stands for «domingo» in 37 to 39 of 45 rows; six rows of the press and the
   SPL have it for «lunes»). A ruling changes that one note.*

## Composed lines to confirm

Built from attested parts but not found as such: Jajotopáta ko ka'aru; Iporã, ha peẽ?; Ha mbo'ehára?; Ha'ekuéra
Paraguaigua; Aguyje ndéve (attested only inside longer lines); peñe'ẽ / peñe'ẽpa / oñe'ẽpa; Ko'ẽrõ ka'aru oĩta y;
Ag̃uahẽma che rógape; Ko árape ndahái amba'apo, che sy hasýgui; Peñongatu y ko árape; Rehosépa chendive?; the reader's
amomaitei che sy ha che rúpe (-pe on the last person only); Mbo'ehára héra Rosa (noun + héra + name).

## Interface words

The interface Guarani comes only from real localisations, each with a confidence mark (brief/BRIEF-design.md §6). Medium:
Jepo (saltar), Aranduchauka (examen), Jeku'e (progreso), ¡Eku'e péicha!, ¡Vy'apavẽ! (Firefox for Android writes
¡Vy'apavẽmante!). No attested word exists for racha, sello, pista, cuaderno, gramática, vocabulario, pronunciación,
mediación, unidad, nivel or constancia: they stay Spanish until a native speaker coins or confirms them. The name Epu'ã
and the mascot's name Kaguare need a native and a trademark check (for Kaguare, the questions in G8 §5). The proverb "Ho'a pokõi jey, opu'ã poapy jey" is composed
and is on no screen.

## Everything the reviewers listed


- [a1u01-d1] Jajohecha / Jajoecha / Jajuecha peve: I removed it from day 1 without settling the spelling. Unit-test item a1u01t.2's explain (u01-test.json l.14, not my file) still says 'hasta la vista es Jajohecha peve'; that file's fixer should drop the clause or change the spelling once a native speaker or the Academy dictionary confirms it.
- [a1u01-d1] reiko: day 1 now glosses it unsplit, but u01-d4.json still splits re- + iko (lines 51/61) and builds re + ikuaa + pa. One analysis (re-+iko or rei-+ko) has to be chosen before A1 U5.
- [a1u01-d1] Same false syllable rule elsewhere: u01-d5.json l.36 ('Sin tilde, una palabra guaraní lleva el acento al final...') should say 'última vocal'. u01-d2.json calls ~ just 'tilde' and should say 'tilde nasal (~)'.
- [a1u01-d1] Composed Guarani a native should confirm: 'Jajotopáta ko ka'aru' (parts attested: ko ka'aru in AN and CV); replying to 'Jajotopáta' with 'Jajotopáta' (new p2 connect row, also used by test item a1u01t.13); and that the distractors 'Iporã, ha che?', 'Iporã, ha maitei?' and 'Mba'éichapa, ha nde?' are clearly wrong.
- [a1u01-d1] Analyses at confidence M: -icha atonic (mba'e + -icha + -pa), and topa as an established loan meaning 'encontrar' (Apertium).
- [a1u01-d1] The sound pairs ka'a/ka'i, pira/pire, pire/piru and po/py are checked in the dictionary but not in G1 §10. Record them with a native speaker; the y in py especially.
- [a1u01-d1] Drill d6 and exam e3 now build the same word (ja + jo + topáta) in different sentences. Day 1 has no third safe build: a 4-tile split allows taja-jo-topa, and the obvious sentence builds allow two orders.
- [a1u01-d2] peñe'ẽ (new p2 example «Peẽ peñe'ẽ guaraníme.» and d4 option «Peẽ peñe'ẽ»): 0 tokens in ANLP, CV and Jojajovai. It rests on Wiktionary's conjugation table and on pe- keeping its shape before nasal roots.
- [a1u01-d2] d6 «Iporã, ha peẽ?»: «ha nde» swapped for «ha peẽ»; no hit in the corpora or on the web. Also «Vicente ha Teresa:» as one speaker label, with two people asking «Mba'éichapa reiko?» together.
- [a1u01-d2] Reading «Ore roñe'ẽ guaraníme: che, che sy ha che ru.»: a list after a colon following the verb has no parallel in the corpora.
- [a1u01-d2] pyta «talón; quedarse» (4th sound pair): only Apertium gives the noun sense; the corpora have the verb. A native should confirm «talón», or drop the pair.
- [a1u01-d2] New ja-/ña- connect row: «verbo nasal» is not defined on day 2 (nasal harmony is A2). Please check that it reads clearly.
- [a1u01-d3] -gua stress: Paraguaigua follows SPL and Apertium, but ABC writes paraguáigua, távagua and tendágua. A native speaker or the Academy text should confirm that -gua is tonic.
- [a1u01-d3] Mbo'ehára héra Rosa / Temimbo'e pyahu héra Karina: the noun + héra + name pattern is attested in usage, but teachers may prefer the textbook noun-possessor form (mbo'ehára réra Rosa).
- [a1u01-d3] 'Ha mbo'ehára?' (c1) is a composed follow-up and is not attested as such.
- [a1u01-d3] Argentina-gua with a hyphen is usage, not a confirmed Academy rule. Argentina-ygua is also attested; accept both if an item is ever typed.
- [a1u01-d3] d5 and e3 accept only 'Mba'éichapa nde réra?'. Would a native speaker also accept 'Nde réra mba'éichapa?'
- [a1u01-d3] u01-d4.json skill.es should become 'Comprensión de puntos clave' to match d3.
- [a1u01-d4] Héẽ vs heẽ/hẽe: the Academy spelling is still unconfirmed (WebSearch found nothing). Héẽ implies stress on the first e. If the norm is heẽ, every Héẽ changes in d4, d6 and the week test.
- [a1u01-d4] d3: «Mba'éichapa» is the new wrong option. A native should confirm that «Mba'éichapa ovale ko kesu?» cannot pass as «¿a cómo está este queso?». It has 0 corpus hits.
- [a1u01-d4] sevo'i «lombriz» / sevói «cebolla» needs a native recording. The meaning of sevo'i rests on Apertium and corpus context only, with no aligned gloss. Its stress (sevo'i on the i, sevói on the o) is inferred from rules R1/R2.
- [a1u01-d4] ka'i / kái: confirm that kái means «quemar(se)» and that its stress is on the a, then record the pair.
- [a1u01-d4] Aireal verbs: d4 now uses the school analysis (rei- + kuaa). The U5 author must present ai-/rei-/oi- the same way, or the d5 tiles must change. Confirm that «Con verbos como kuaa, «vos» es rei- y no re-» is acceptable at U1.
- [a1u01-d4] Prices: «se suelen decir en castellano» has support in G5 §3.6, but G2 §4 found no source on spoken usage. Is «Diez mil» natural in a Guarani conversation at a market stall?
- [a1u01-d4] Confirm that the Academy teaches the split ma-ndi-'o, with nd as one letter.
- [a1u01-d4] Not in my file: extra/speaking.json still has [po'i, poi] marked «puso» (same opói/opoi doubt) and [ka'i, kái]. The u01-d6 sound pairs have ka'i/kái without a note that the stress changes.
- [a1u01-d4] The new d6 is a 2-tile word build (mboy + pa). The order is forced but easy: the item mainly teaches the accent that appears in full (mboýpa).
- [a1u01-d5] 'Aguyje ndéve' on its own (p1 example, the d5 and e1 answers) is attested only inside longer lines (Common Voice 'Aguyje ndéve katu.', 'Aguyjémante ndéve.'). Please confirm it sounds natural without katu or mante.
- [a1u01-d5] 'Ikatúpa aporandumi ndéve peteĩ mba'e?' is word for word from Common Voice, but has no Spanish gloss there. The gloss «¿Te puedo preguntar una cosa?» and '-mi = más suave' are mine (and G5's).
- [a1u01-d5] -ve in ndéve and -pa in Ikatúpa are taught as atonic, so the stem keeps the stress and takes the accent mark. For -ve this rests on G2 at confidence M (Apertium plus corpus).
- [a1u01-d5] Cheñyrõmi is split as che- 'me' + ñyrõ 'perdonar' + -mi, glossed «perdoname» (unchanged from before).
- [a1u01-d5] Spacing: Common Voice writes 'Tereg̃uahẽporãite' joined; the app teaches it as two words, as Jojajovai libro_gn does. Please confirm the norm.
- [a1u01-d5] Tereré custom: the sources say «gracias». Do people speaking Guarani in a ronda use aguyje the same way?
- [a1u01-d5] ka'ay 'se toma caliente': one web page says ka'ay can also be cold. Please confirm.
- [a1u01-d5] Outside my file: day 6 r1's passage still has the unconfirmed 'Iporã, aguyje.'
- [a1u01-d5] Outside my file: day 6 e3 is the same ikatu+pa build as the new day 5 e3, only in a different frame.
- [a1u01-d5] Outside my file: extra/exam-a1.json writes «chipas» and «una chipa», while days 4 and 5 write «chipá».
- [a1u01-d6-test] Héẽ: the spelling of 'sí' has no settled norm (G2 says «por normar»). Corpus: héẽ 89 tokens, heẽ 8, hẽẽ 3, hẽe 1. Kept Héẽ in all days. If the Academia's dictionary gives heẽ, change every day together.
- [a1u01-d6-test] Paraguaigua: SPL, the seminars and Apertium treat -gua as stressed; ABC Color and the hackathon subset do not (Paraguáigua). The unit writes Paraguaigua. G2 §2.3 still lists -gua as unstressed with paraguáigua and needs a fix. Later lessons should write Paraguaipegua and upepegua.
- [a1u01-d6-test] Ha'ekuéra Paraguaigua (d6.d1) is composed. The pattern pronoun + place-gua is attested (Che Paraguaigua, Ore Alemaniagua), but not with ha'ekuéra. Also confirm that bare ha'e is safely wrong for a plural.
- [a1u01-d6-test] peñe'ẽpa (t.13) and oñe'ẽpa (d6.d5, t.11) are regular but not in the corpora. pe- does stay pe- before nasal stems (peñeha'ã, pemoñe'ẽ are attested).
- [a1u01-d6-test] «Che sy.» as Ana's bare answer when showing a photo (t.5, replacing Ha'e che sy): is it natural?
- [a1u01-d6-test] «Héẽ, che Vicente» for 'Sí, soy Vicente' (compare form): confirm it sounds natural.
- [a1u01-d6-test] karai Juan rendered as «don Juan» (t.2).
- [extras-exam-placement] pl.5 'Ko árape ndahái amba'apo, che sy hasýgui.' is composed. Causal -gui after a clause with its subject first follows 'ára ivaígui' (ABC), and hasýgui is attested only in ABC. Is it natural, or would a speaker say 'che sy hasy rupi'? ndahái itself has only 2 hits (jj:anlp).
- [extras-exam-placement] P3 'Ko'ẽrõ ka'aru oĩta y.' is composed: 'ko'ẽrõ ka'aru' has no hits, though its twin 'ko'ẽrõ pyhareve' is in SPL.
- [extras-exam-placement] pl.3 'Ag̃uahẽma che rógape.': ag̃uahẽma has no hits (og̃uahẽma 5, ag̃uahẽ 8), and the g̃u/gu spelling is still open (G1 §5).
- [extras-exam-placement] Unchanged forms that are regular but have no hits: 'Peñongatu y ko árape' (pe- imperative, compare peju, peñeha'ã) and 'Rehosépa chendive?' (formed like rehoséramo).
- [extras-exam-placement] Level, not Guarani: in pl.3, pl.4 and pl.5 a learner can still rule out the wrong options with A1 knowledge (-ta, che sy), so the A2/B1 form is in the text but does not alone decide the answer. A reviewer may want distractors that turn on -ma or -gui.
- [extras-reader-speaking-typing] pyta 'talón' comes only from Apertium line 1264 and an unsigned Scribd list. Jojajovai has no aligned line, and two WebSearches found nothing for 'talón'. They confirmed only pytã 'rojo' (for example the [Wiktionary Swadesh list](https://en.wiktionary.com/wiki/Appendix:Guaran%C3%AD_Swadesh_list); also [Wiktionary pytũ](https://www.wiktionary.com/wiki/pyt%C5%A9)). The verb sense 'quedarse' is safe. Days 2 and 6 (not my files) gloss it "talón" only, and day 2's note says «pyta es «talón»». Their owners should change these to match.
- [extras-reader-speaking-typing] tapỹi 'choza' is M: there are dictionary entries and Common Voice uses, but no aligned gloss. Is 'choza' the best Spanish here, or would Paraguayan 'rancho' be better? Day 2's note uses «choza» too.
- [extras-reader-speaking-typing] ka'i/kái also differ in stress and in number of syllables. A native speaker should confirm a cleaner third puso pair (he'ẽ/heẽ and sevo'i/sevói are only M–H).
- [extras-reader-speaking-typing] tereg̃uahẽ porãite: the Academy's norm for g̃ (g̃uahẽ or guahẽ) and for the spacing (Common Voice joins the two words) is still open. The typing board does not read the accept list yet.
- [extras-reader-speaking-typing] kái: day 6 glosses it 'quemar', while day 4 and speaking.json say 'quemarse'. It is intransitive (J:abc 'Okái ñu' = 'El incendio…'), so day 6 should probably be aligned to 'quemarse'.
- [extras-reader-speaking-typing] Reader: would a Paraguayan answer just «Iporã.»? And in 'amomaitei che sy ha che rúpe', -pe appears only on the last of the two persons: a native speaker should confirm this. The text now has 5 sentences plus a 3-turn greeting. If each quoted turn counts as a sentence it is 7, over the brief's 4–6.
- [crosscheck] Héẽ: the course writes Héẽ everywhere, and G5 rates that high (Firefox, Common Voice). The G1/G2 corpora have heẽ (and once hẽe) and say the spelling is not settled. I kept Héẽ because the course has no second spelling to unify, but it needs a native or Academia ruling.
- [crosscheck] Argentina-gua (day 3) has a hyphen, but the G2 example Ore Alemaniagua is written joined. Which form does SPL use for Spanish place names?
- [crosscheck] The Spanish now says 'chipá' everywhere, masculine as in day 5's 'un chipá'. Paraguayan Spanish often says 'la chipa'. Please confirm the app's Spanish choice.
- [crosscheck] I rendered 'Mba'éichapa. Mba'épa reipota?' as 'Hola, ¿qué tal? ¿Qué querés?' because the woman answers Iporã. Day 3's 'Mba'éichapa.' stays 'Hola.'.
- [crosscheck] In t.2, 'karai Juan' = 'don Juan', but day 1 teaches karai only as 'señor'. Is karai the natural title before a first name?
- [crosscheck] Placement pl.5 has 'Ko árape ndahái amba'apo': ko árape vs ko'árape is still an open question in G5, and I read 'ndahái amba'apo' as 'no voy a trabajar'.
- [crosscheck] Some sound pairs are not in G1's verified list: oke/okẽ (days 2 and 5), and day 1's ka'a/ka'i, pira/pire, pire/piru and po/py.
- [crosscheck] Most of the solver's flags come from /tmp/claude-0/-home-user/430b6c9f-00ab-547a-bf2b-cc44a7533d75/scratchpad/build/tools/blind-export.mjs, not from the items. It leaves out `full` (all the build spelling and capitalization reports), its plain() strips the `_…_` underline (e1, k1), and the extras visitor drops task-level passages (a1x.1-3 cannot be answered). I left the tool alone because it is outside this step. A repeat blind check needs the export to keep the underscores, attach t.passage and show `full`, or the same false flags will come back.
- [crosscheck] --check writes nothing, so /tmp/claude-0/-home-user/430b6c9f-00ab-547a-bf2b-cc44a7533d75/scratchpad/canvas/project/gn-course-a1.js still has the old d1.e1 explain and the unsigned d2 passage. They reach the screens after a full `node tools/build-course.mjs`.
- [crosscheck] In the d2 reading, the new last line 'Ana' sits right after 'Ha nde?'. A reader could take it as a vocative ('¿y vos, Ana?'), though a message start addressed to Teresa and a name alone on the last line read as a signature, as in the exam's 'Jajotopáta.\nRosa'. If a reviewer prefers, add the taught farewell first: 'Ha nde? Jajotopáta.\nAna'.
- [crosscheck] Two doubts stay open in doubts.json: Argentina-gua with a hyphen rests on usage, not a confirmed Academy rule, and the d4.d5 split rei- + kuaa follows the school analysis of aireal verbs.

## Units 2 to 4: settle first (they touch more than one unit)

The sections above are about A1 unit 1 and the extras. From here on the file is about units 2, 3 and 4: first the
rulings that touch more than one of them, then a section for each unit in three groups (spelling and forms; composed
sentences; pedagogy and keys). An id such as a1u03d4.e2 is one item: unit 3, day 4, the second exam-style question (p a
grammar point, c the compare check, d a drill item, k the question that closes the words lesson, r the reading or
listening item; a1u03t.5 is question 5 of the week test). u03-d4 is the day's file, content/a1/parts/u03-d4.json. The
counts are the reviewers' own, in the corpora named at the top of this file, quoted as they reported them.

1. **Héẽ** (item 1 of «Settle first», above). The new units write it the same way: a1u02d1.d3, a1u02d5.r1 and
   a1u02t.20; in unit 3, a1u03d1.p1, day 4 throughout (a1u03d4.p1, .p2, .c1, .d3, .e2 and .r1, the passage and the
   note of upéicha), the passage of u03-d6 with a1u03d6.r1, and a1u03t.10, t.18, t.19 and t.20; in unit 4, a1u04d3.r1,
   a1u04d5.d3, a1u04d5.r1, a1u04t.19 and the compare of u04-d4. If the norm is heẽ, they change with unit 1.
2. **-gua takes the stress** (item 2 above). The new units say it as a rule, «-gua sí se lleva el acento»
   (the compare of u02-d3; in other words in a1u03d5.p2 and a1u03d5.d4), and build on it: Paraguaigua (a1u03d3.p1, the
   note of Paraguái in u03-d5, the compare of u04-d1, a1u04d2.p2), Itauguagua (the compare of u02-d4, a1u02d4.c1,
   a1u02d4.e1) and the wrong options ñugua (a1u02d3.c1) and tetãgua (a1u02d6.d3). The reviewers found the Itauguá
   word only as ABC Color's «artesana Itauguágua».
3. **A word stressed on its last vowel takes no mark, also in place names.** Unit 3 day 5 teaches the Academy's rule
   (Itaugua, Ka'akupe, Ypakarai, ñanduti, terere, guarani) and units 2 to 4 write by it, but Guarani texts often keep
   the Spanish accent; the day's fixer counted Itaugua 8 against Itauguá 45, ñanduti 42 against ñandutí 28, Ypakarai
   41 against Ypakaraí 18, terere 68 against tereré 14, guarani 1799 against guaraní 373. The word notes of u03-d5
   admit it, the watch of a1u03d5.p1 still says «El guaraní no la marca», and two keys count as wrong a spelling that
   Guarani texts print: a1u03d6.e2 (Ka'akupé) and a1u03t.13 (Ypakaraí and ñandutí; its stem says «Según la regla del
   acento del guaraní»). The Academia's list of place names should also confirm Itakuruvi (a1u02d4.p1 and the word
   Itakuruvígui, typed in the spelling step of u02-d4; one Common Voice token and one textbook example) and Tovatĩ (a
   scene word, typed, and a sound pair of u03-d5; Tovatĩme 19 tokens, but G2 cites Tobatĩme, with b, from school
   material).
4. **ñanduti or ñandutĩ.** The course writes an oral i, as the corpora do (they have no ñandutĩ at all): the scene
   word of u02-d4 (kept out of its typed step), an option of a1u02t.5, the scene word of u03-d5, whose note says
   «Quiere decir «telaraña»», the watch of a1u03d5.p1 and a1u03t.13. Against it: the RAE's etymology, ñandutĩ, «araña
   blanca», and a lexicographer's newspaper column that says the Guarani word is nasal. If the Academia writes
   ñandutĩ, all of them change.
5. **g̃** (item 5 above). Unit 3 writes og̃uahẽ, ko'ág̃a and ag̃aite (days 2, 4, 5 and 6, a1u03t.4 and the note
   of a1u03t.15 to t.17; the sound step of day 4 is «La g̃»), and the notice of u04-d2 ends «Tapeg̃uahẽ porãite».
   Newspapers write oguahẽ and ko'ágã; in the session's corpus the grader counted ko'ágã 1591, ko'ág̃a 193 and
   ko'ãga 2. The notes say so, and the keys a1u03d4.k1 (ko'ág̃a) and a1u03d6.k1 (og̃uahẽ) offer neither newspaper
   spelling as a wrong option; but the typed steps take only the course's spelling. ag̃aite, «enseguida, ahora mismo»,
   rests on two Common Voice lines and Apertium, and ag̃a is glossed «luego, pronto».
6. **piko: joined or apart, and what it adds.** Unit 3 writes it apart (a1u03d4.p2, a1u03d4.d3, the compare of u03-d4
   and of u03-d6, a1u03t.10) and adds that it is also seen joined (Ndépiko). Unit 4 writes Mávapiko joined and says
   «con nde va suelto» (a1u04d4.p1 and the note of Mávapa in u04-d4). That is corpus usage (mávapiko 5 against máva
   piko 0, mba'épiko 12 against 1, nde piko 5 against ndepiko 0, yet ndépiko 4), not a rule read in the Academy's
   text. The nuance unit 3 gives it, «suele sumar sorpresa o duda», is hedged because the SPL also uses piko in neutral
   questions; the same point says that the Spanish of Paraguay says «pio».
7. **ha'e as «es», and the sentence without it.** Unit 3 day 3 teaches both: the bare sentence (Che mbo'ehára, Ana
   pohanohára, Che ru chokokue ha che sy ñemuhára) and ha'e between two nouns (Ana ha'e che sy, Che ru ha'e
   chokokue). G2 rates the second M, and which one the Academia teaches for a noun subject is open. The watch of
   a1u03d3.p1 puts a cross on «Che ha'e mbo'ehára» (a Guarani textbook lists «Che ha'e Ignacio» as Spanish syntax,
   yet ABC Color writes «che ha'e jey senador»): a teacher should confirm the cross. Keys that depend on it:
   a1u03d3.c1 and a1u03t.9 (ha'e between two nouns), and a1u03t.19, where «Héẽ, ha'e chokokue» is wrong as «él es
   agricultor»: a speaker who says «Che ha'e…» should confirm it cannot be heard as «soy agricultor». Unit 4 uses both
   shapes: «Pe karai ha'e che ru» (a1u04d3.p1), and without ha'e «Pe karai che ramói», «Ko'ã mitã che membykuéra» and
   «Umi mokõi mitãkuña che angirũ memby» (the passages of u04-d6 and of a1u04t.15 to t.17).
8. **mitãkuña and mitãrusu.** Unit 3 glosses them «chica, muchacha joven» and «muchacho, joven» (the scene of
   u03-d3); unit 4 says «niña» (the scenes of u04-d2 and u04-d4, a1u04d2.e2; «las dos nenas» in a1u04d6.r1) and
   «joven, adolescente» (u04-d2). The sources differ too (AmericasNLP «un o una joven», «la chica»; Apertium
   «adolescente», «niño»). One gloss for both units; and -rusu, «grande», as a part of mitãrusu rests only on Apertium
   compounds.
9. **«el chipá» in the Spanish** (in unit 1's list too). The new units keep it masculine with the stress at the
   end (a1u02d4.p1, a1u02d4.p2, a1u02d6.e2, the note of Ndaipóri in u02-d6, a1u03d4.d4, a1u03t.17, a1u04d5.d3,
   a1u04d6.e2), while Paraguayan Spanish usually says «la chipa». The Spanish also writes plain «chipa» (a1u03d1.d3,
   the scene intros of u03-d3 and u04-d4), and the plural is «dos chipás» in a1u04d5.d3 and a1u04d5.k1 but «dos
   chipá» in a1u04d6.e2. One choice for the course.
10. **Pairs for the sound steps and the speaking list.** Only two pairs of units 2 to 4 are minimal pairs from G1 §10,
    tupa / Tupã and pytu / pytũ in u02-d4, and both are unit 1's (u01-d2); every other pair contrasts words, and its
    note says so.
    - po'i / poi: the stress of poi is not settled, so the pair may differ in stress as well as in the puso, like
      ka'i / kái. ABC Color writes opói (AmericasNLP: opói 19, opóiva 17, opóivo 8, ojepói 7, against opoíha 2,
      opoíma 1, ndopoíri 1); Common Voice has only apoíta, apoíma and opoírõguare; Apertium's spelling (poi; jopoi
      «separación» beside jopói «regalo») points to po-í. The pair left the sound steps of unit 3 (it was in days 1
      and 6); content/extra/speaking.json still lists it as a «puso» pair. A native speaker should rule before it is
      recorded or called a minimal pair.
    - Candidates, none recorded and none in G1's list: kambu / kamby and ku'a / ky'a (y against u; on corpus evidence
      both are minimal: omokambúva and kambýre, ku'ápe and ky'águi, with the last vowel of the root stressed on both
      sides; ku'a «cintura» has aligned glosses); jasy «luna, mes» / hasy «duele, está enfermo» (j against h); rajy /
      ra'y (j against the puso). jasy / hasy stood in u03-d2 and che rajy / che ra'y in u04-d1 before the sound
      round, and kambu / kamby and ku'a / ky'a were tried in u03-d2 during it; all came out when those days got other
      foci.
    - Words that stand alone in the pairs and deserve a native ear when they are recorded: ramói without che (u04-d1,
      u04-d6; glossed «abuelo (con che)»), pochy, ro'y and y'uhéi without che- (u03-d1, u03-d6), ógagui (u04-d4,
      u04-d6; 2 hits in AmericasNLP), ndahái (u02-d5; 2 hits in Jojajovai) and Tovatĩme (u03-d5).
11. **«Mba'éichapa?» with a question mark** as the greeting (the message of u02-d2, a1u04d5.r1, the note of a1u03t.15
    to t.17): the course's convention since unit 1; Common Voice writes «Mba'éichapa.» with a full stop.

Four questions were rewritten by the fixer of the sound round after its checker had read the days, so no reviewer and
no blind solver has seen them: a1u03d1.k1, a1u03d2.k1, a1u04d1.k1 and a1u04d4.k1. They need a first reading.

## A1 unit 2, «¿Quién hace qué?»

### Spelling and forms

- **Paraguay for Asunción.** The unit tells the learner that Paraguay, with the stress on the y, is Asunción
  (Paraguaýpe, Paraguaýgui) and that Paraguái is the country: a1u02d4.p1, .d1, .d3, .k1 and .r1, the scene word and
  the passage of u02-d4, a1u02d6.d1, the passage of u02-d6 with a1u02d6.r1, and a1u02t.19. The corpora agree
  (Paraguaýpe 570, Paraguaýgui 28). Confirm that an A1 learner can be told so, and that the Academia does not prefer
  another form for «de Asunción».
- **Forms that are regular but thin in the corpora.** Shown in the rule rows only: ndaguatái and ndereguatái
  (a1u02d5.p1; 0 hits each, ndoguatái 21), nasẽi (a1u02d5.p2; only as ABC Color's nasêi) and pehendu (a1u02d2.p2; one
  hit, a poem title), with hendu taken as a nasal root on ñahendu 5 against jahendu 0 (a1u02d2.p1). In items: rejúpa
  (1 hit; a1u02d1.p2, .d5, .e3, a1u02t.20), rehópa (1 hit; a1u02d1.d3, a1u02d5.d1, .r1, a1u02t.12), ohópa
  (a1u02d1.d6), reñe'ẽpa (0 hits; a1u02d5.c1, the question unit 1 teaches), ajeroky 2 and apurahéi 3 (a1u02d1.e1 is
  an exam item), ñasẽ (the key of a1u02t.4, not printed in the days), peñe'ẽ (an option of a1u02t.8, open since
  unit 1), kokuégui (1 hit; a scene word of u02-d4, a1u02d6.c1) and Itauguágui (3 tokens, one ABC sentence;
  a1u02d4.c1, .d5, .e1, the chat of a1u02d4.r1, the scene word typed in u02-d4 and u02-d6, a1u02t.15 to t.17, and
  a1u03d5.r1).
- **ñúme** as a common noun (a1u02d3.p2, .c1, .e1, the scene word and a sound pair of u02-d3, the key of a1u02t.10):
  22 tokens, 20 of them in place names. The form follows the rule (G1 §6.3, G2 §2.5); a native should confirm it for
  «en el campo».
- **The loans of the day 2 sound step**, vúrro, karréta and arro (the pairs of u02-d2; vúrro again in u02-d6), are
  attested only in Apertium and Common Voice; the Academy's rule for spelling Spanish loans was not read.
- **How the j is described**: «la y de «yo» en boca de un paraguayo, o la j inglesa de «John»» (the sound note and
  the note of ajapo in u02-d1, a1u02d1.k1; unit 3 repeats the first half). It follows G1 §1; a Paraguayan teacher
  should confirm that this is the sound the recordings will model.
- **ko'ápe** (a scene word of u02-d3) carries no analysis: the corpus has ko'a as a free word (ko'a rupi, ko'águi)
  but no dictionary glosses it. A native speaker could give the make-up.
- **«Peẽ pepurahéi» read as present**, «Ustedes cantan» (a1u02d2.p2): its one attestation is glossed in the past.

### Composed sentences

Every sentence of the unit is original, as the brief asks: the word forms are attested, the combinations are the
authors'. A native reader should go through them once. First those where the pattern itself is the doubt:

- **A verb-first answer with the subject after it**: «Ou che sy.» in answer to «Mávapa ou?» (a1u02d1.p2), and «Ou
  che ru», the key of a1u02d1.c1. Neither has a corpus hit; the attested order has the subject first («che túva ou
  cherógape»), though news text has the verb first. If it is not a natural answer, the fixer's fallback for the item
  is «Che ru (   ) ko pyhare.». The same order is in «Moõguipa ou nde sy?» (a1u02d4.e3).
- **No -ta in plans for later today.** With ko ka'aru, ko pyhare and ko pyhareve the verbs of the whole unit go
  without the future mark, which is unit 6: «Rejúpa ko pyhare?» (a1u02d1.p2), Roju before «ko ka'aru, ña Ramona» (the
  key of a1u02d2.e2), «Rehópa Ka'akupépe ko ka'aru?» (a1u02t.12). Do they read as natural?
- **«Ñañe'ẽ guaraníme!»** as an invitation to change language (a1u02d2.d6): the bare ña- form is attested as
  «hablemos» (SPL «Ñañe'ẽ Tekombo'ére»), this use is not.
- **«omba'apo ógape»** for «trabaja en casa», of a third person (the chat of a1u02t.15 to t.17; «oĩ ógape» in
  a1u02d3.p1 and the compare of u02-d3): the bare form is attested for one's own home; hógape is A2.
- **«Che aju Itakuruvígui»** (a1u02d4.p1): «che aju» has no corpus line; the frame is ABC's «Che aju ko'ápe».
- **«Aguyje mante»**, «gracias nomás» (a scene word of u02-d5): is it natural at the end of a rainy-day visit?
- **A cat that comes out of the tatakua** (a1u02t.5: «Mbarakaja osẽ» and the key tatakuágui): does it read naturally?

The others the reviewers named, day by day:

- Day 1: Nde remba'apo heta; Mávapa okaru? Che akaru (a1u02d1.p1); Rosa ou ko pyhareve; Vicente oho ko ka'aru, ha che
  aha ko pyhare (a1u02d1.p2); Ana, rehópa ko ka'aru? Héẽ, aha ko ka'aru (.d3); Che ru oho ko ka'aru, ha che sy ou ko
  pyhare (.d4); Vicente, rejúpa ko pyhare? (.d5); Nde sy ohópa ko ka'aru? (.d6); Rejúpa ko ka'aru, Vicente? (.e3); Mba'épa
  rejapo, Vicente? (.r1, a1u02t.18).
- Day 2: Ñande jakaru ko ka'aru; Ore romba'apo ko pyhareve; Ore roju ko ka'aru ha roho ko pyhare (a1u02d2.p1); Peẽ
  pejeroky ko pyhare; Ha'ekuéra omba'apo heta (a1u02d2.p2); Peẽ pekaru ko ka'aru (.d5); and the message, «Ko ka'aru
  jakaru ha jajeroky. Oĩ chipa ha so'o. Peju!» (a1u02d2.r1).
- Day 3: Che ru oĩ kotýpe (a1u02d3.p1); Ha'ekuéra omba'apo ñúme; Vicente oho Ñembýpe, ha Rosa oho ñúme; Che sy omba'apo
  ko tetãme, Paraguáipe (a1u02d3.p2); Che ru omba'apo ñúme (.e1).
- Day 4: Chipa osẽ tatakuágui; Rosa ou Paraguaýgui; Vicente osẽ mbo'ehaógui ko ka'aru (a1u02d4.p1); Moõguipa osẽ ko
  chipa? Tatakuágui (a1u02d4.p2, .d4); Moõguipa peju? Roju mbo'ehaógui (a1u02d4.p2); Moõguipa reju, Vicente? (.d6,
  a1u02t.11); and the chat of the reading (a1u02d4.r1).
- Day 5: Ko pyhareve ndahái; Che sy ndohói mbo'ehaópe; Ndajapói mba'eve; Vicente ndoúi ko ka'aru: oky (a1u02d5.p1);
  Namba'apói ko pyhare; Che ru nosẽi ógagui: oky (a1u02d5.p2); Rehópa kokuépe ko pyhareve, Juan? (.d1); Juan
  nomba'apói kokuépe ko pyhareve (.e3); Rehópa mbo'ehaópe ko ka'aru, Vicente? Nahániri, ndahái. Oky. (.r1).
- Day 6: in exam-style items, Che sy ndohói Itauguápe ko ka'aru (a1u02d6.e1), Ñande jajapo chipa ko ka'aru (.e2) and
  Che ru nomba'apói kokuépe ko pyhareve (.e3); also Aju kokuégui (.c1); Ha'ekuéra oho Paraguaýpe ko pyhareve (.d1);
  Ñande ñañe'ẽ guaraníme, Vicente (.d2); Che ru oĩ tetãme (.d3); Moõpa reho, Vicente? (.d4); Che sy ndoúi ko pyhare (.d5);
  Che sy oĩ kotýpe (.d6); Ndaipóri chipa (the note of Ndaipóri); and in the chat of a1u02d6.r1, Moõpa reho, Ana?,
  Akaru ha añe'ẽ guaraníme and Ha'e ndohói: omba'apo Paraguaýpe.
- Week test: Moõpa peho ko pyhareve? (a1u02t.9); Che ru oĩ ñúme (t.10); Vicente ndohói mbo'ehaópe ko ka'aru (t.14); and
  the chat of t.15 to t.17 (Aha mbo'ehaópe; Aju Itauguágui, che jarýi rógagui; Ha'e ndoúi ko pyhareve).

### Pedagogy and keys

- **ro- is also «yo a vos»** before a transitive root (rohayhu). The unit keeps it on roju, roho, rokaru, romba'apo
  and roñe'ẽ (a1u02d2.p1, .d1, .d2, .e1, .e2, the scene of u02-d2, a1u02t.8): confirm that they read only as
  «nosotros, sin vos».
- **a1u02d2.e2** (key Roju): Ana calls her grandmother about herself and Vicente. A strict reader could have her announce
  only Vicente, which would make Ou right.
- **«Moõpagui no existe»** (a1u02d4.p2, .d3, .d6, .e2) rests on 0 corpus hits against moõguipa 16.
- **Wrong options that do turn up in the corpora**: ndomba'apói (a1u02d5.d2; 1 hit against nomba'apói 11), Naikuaái (a1u02d5.k1;
  1 against ndaikuaái 63) and ndoú (a1u02d5.d4; 4 loose hits, probably «ndou mo'ãi» written apart). Tatakuáme
  (a1u02d4.d4) has no hit: confirm that it reads as wrong and not as a slip.
- **a1u02d6.c1**: with the wrong option Aha the answer reads «Aha kokuégui», a sentence on its own («voy de la
  chacra»), wrong only as the answer to «Moõguipa reju?». Is that clear enough?
- **ou as a single tile** (a1u02d6.d5, tiles nd, ou, i; day 1 says that «viene» is ou, «sin j»): a teacher may prefer
  to show it as the third person of ju.
- **Day 2 builds only two-tile words** (a1u02d2.d5, .d6, .e3). No verb with a plural prefix and the question -pa is
  attested (pehópa, pejúpa, jahápa and others: 0), so pejerokýpa and ñañe'ẽpa were taken out. A teacher who confirms
  one such form gives the day its accent practice back.
- **guata, «caminar», as the model root** (a1u02d1.p1): its first dictionary senses are nouns (viaje, paseo, paso).
- **The chunk «che jarýi rógape»** (a1u02d3.p1, the chats of u02-d4 and u02-d6; rógagui in a1u02t.15 to t.17) comes
  two units before unit 4 teaches the owner-first order, and before A2 teaches t-, r-, h-.
- **Ndaikuaái and Ndaipóri as whole words** (the scenes of u02-d5 and u02-d6): ndaikuaái is split nd- + ai- + kuaa +
  -i before unit 5 teaches ai- (item 4 of «Settle first»), and Ndaipóri is said to end «en -ri», with no analysis.
- **Repeats**: a1u02d6.e3 is a1u02d5.e3 with another subject; a1u02t.14 asks for the form and the place of
  a1u02d5.e2; a1u02t.9 is a1u02d2.c1 with a time added; a1u02t.19 mirrors a1u02d6.c1.
- **Said from general knowledge**: that Ñemby is «una ciudad cerca de Asunción» (a1u02d3.p2), and in the sound note
  of u02-d5 that ng and nt go «casi siempre» inside the word (a corpus finding). And two choices in the Spanish:
  «pieza» first for koty and «monte» first for ka'aguy (the scene of u02-d3).

## A1 unit 3, «¿Cómo estás?»

### Spelling and forms

- **che-, nde-, ne- joined to a state.** The unit writes the person mark joined to a state (chekane'õ, ndepochy,
  nekane'õ, cheakãrasy, nachemandu'ái) and apart for possession (che sy), and tells the learner «En otros textos lo
  vas a ver separado, che kane'õ: se dice igual» (a1u03d1.p1). Common Voice, Firefox, the SPL seminars and textbook
  lines join them (chemandu'a 17 joined against 2 apart, chepochy 2 against 0, chekane'õ 2 against 0, chevare'a 2
  against 1); ABC Color and the Jesuit course «Hablemos el guaraní» (CEPAG) write them apart. The Academia's 2016
  rule 4 was never read. If the norm separates them, days 1, 2, 4 and 6 and the week test change together. The fixers
  put this first.
- **nekane'õ** has no hit as a plain positive (a1u03d1.p1, a1u03d1.d6, a1u03d4.p2, the chat of a1u03d4.r1, the note
  of the word in u03-d1 and u03-d6). It rests on nde becoming ne before a nasal word (CEPAG's set che, ne, ñane, ore,
  pene; «Nanekane'õi araka'eve»). nderasy (a1u03d6.d1, a1u03t.7) and ndevare'a (a1u03d1.d3), wrong options that the
  text glosses as real forms, are by rule too. chekane'õiterei, «muy cansado» (the note of chekane'õ in u03-d1, the
  message of a1u03d2.r1), has two Common Voice hits.
- **The «no» around che-.** nachemandu'ái is attested (and ndachemandu'ái twice), ndachevare'ái only inside
  «Ndachevare'áietevoi», nachekane'õi not at all (it is in an example and in the watch of a1u03d4.p2). The rule
  taught, na- before a nasal word and nda- before an oral one, decides a1u03d4.d4, where nachevare'ái is a wrong
  option; it is also in a1u03d4.d6, a1u03d4.e3, a1u03d6.e1 and a1u03t.14.
- **Questions with -pa that are regular but have no hit as whole words**: Ikane'õpa (a1u03d4.p1, a1u03d4.e2,
  a1u03t.12), Nekane'õpa (a1u03d4.p2, the chat of a1u03d4.r1), Og̃uahẽpa (a1u03d4.p1, a1u03d4.d5, a1u03d6.d6 and both
  chats), Nemandu'ápa (a1u03d4.d6, a1u03d6.e1), Ndepochýpa and Ipochýpa (a1u03d6.d3, a1u03t.18). Their models are
  attested: hasýpa, oĩpa, reikuaápa, revy'ápa, nderesaráipa.
- **y'uhéi** (the scene word, the sound pairs and a1u03d1.k1 in u03-d1; u03-d6): the puso spelling is the corpora's
  (yuhéi only in one Apertium entry) and chey'uhéi has one hit. CEPAG gives the pronunciation «che i'uhei», so the
  wrong option chei'uhéi of a1u03d1.k1 is how the word sounds: it is wrong as spelling only.
- **ijy'uhéi** (a1u03d1.p2), the one glimpse of i- before a vowel, is attested only in CEPAG; ij- before y is regular
  in the corpora.
- **tasy, cherasy, hasy** (a1u03d1.p2, a1u03d1.d4, a1u03d6.d1, a1u03t.7): tasy is in the dictionary only, and «Irasy
  no existe» rests on 0 hits and the CEPAG paradigm. hasy is also «es difícil», which the unit does not say.
- **pohanohára** against pohãnohára (u03-d3, where it is typed, u03-d4, u03-d6, a1u03t.3): 149 tokens (AmericasNLP,
  ABC, SPL) against 63 (Common Voice, blogs). The Academia's dictionary form is unknown; the word's note names the
  other spelling.
- **kaigue**, «desgano», chekaigue «estoy desganado» (a scene word of u03-d1, a1u03t.1): from Common Voice
  («Chekaigue.», twice) and web glosses; Apertium has «quemadura, quemazón».
- **«Tengo calor».** The note of haku gives chembyry'ái (u03-d1): the joined word has no corpus hit (CEPAG writes che
  mbyry'ái); «Haku chéve», which it replaced, had one. «Ajépa ro'y», «qué frío» (the note of chero'y), has one too.
- **vare'a or ñembyahýi** for hunger (the scene word of u03-d1 and its note; chevare'a is used in days 2, 4 and 6 and
  the test): CEPAG teaches only ñembyahýi, and a newspaper column calls vare'a «angurria». Which word leads?
- **ajahu**, «me baño» (u03-d2 throughout: the sound focus names it and it is the key of a1u03d2.k1): the first
  person has one hit (Common Voice «Aháta ajahu.»); the verb itself is solid (ojahu, rejahu).
- **chekaru and chevy'a.** The watches say «chekaru no es «como»» and «Chevy'a no es «estoy contento»» (a1u03d2.p1,
  a1u03d2.p2); a1u03t.8 says chekaru is «soy comilón» (CEPAG, Apertium karu «comilón, glotón»), and the note of akaru
  in u02-d1 says «karu también es «almuerzo»». chekaru has no corpus hit; what a speaker hears in it is not settled.
- **aime with a state or a role.** The note of aime (u03-d2) says «Aime porãiterei», «estoy muy bien», is said and
  «aime kane'õ» is not; «aime chokokue» is a wrong option of a1u03d3.d1. Both rest on 0 tokens.
- **upéicha**, «así», and «Héẽ, upéicha», «sí, así es» (a1u03d4.p2, a1u03d4.d3, the scene word, a1u03t.10): one
  aligned line; «Upéicha.» alone as a reply has no hit.
- **«Añetépa?»** as a one-word «¿de verdad?» (a1u03d4.p2, the key of a1u03d4.e1, the chats of u03-d4 and u03-d6): the
  form is attested, its use as a reply is not confirmed.
- **jaguarete** split as jagua «perro» + -ete «verdadero» (the scene of u03-d5): the traditional etymology, not in
  the notes.
- **The stressed syllable in capitals** (a1u03d5.c1, .d1, .d2 and the word notes of u03-d5: na-HÁ-ni-ri,
  mbo-'e-HÁ-ra, pu-ra-HÉI, To-va-TĨ, i-ka-TÚ-pa) follows the written accent, not a recording. jarýi was left unsplit
  (ja-RÝ-i or ja-RÝI).
- **ch** (the sound step of u03-d1): the note says «más bien como «sh», aunque también vas a oír la ch castellana»
  (G1 §1; PHOIBLE has both [ʃ] and [tʃ]). Which of the two the recorded voice should model is still G1's open
  question 3.
- **«Mamá»** signs the Guarani note of a1u03t.15 to t.17 and names the speaker in the chat of u03-d4; Common Voice
  writes «Mama».

### Composed sentences

As in unit 2, every sentence is original. The nominal sentences are item 7 of the list above. Then those where the
pattern is the doubt:

- **Ndépa + noun**: «Ndépa pohanohára?» (a1u03d4.p1, a1u03d4.c1), «Ndépa mbo'ehára?» (the compare of u03-d4 and of
  u03-d6), «Ndépa chokokue, Juan?» (a1u03t.19), after «¿Ndépa jagua térã ava?» (a blog story) and «Ndépa moõgua»
  (Common Voice).
- **Nde piko + noun**: «Nde piko mbo'ehára?» (a1u03d4.p2), «Nde piko pohanohára?» (a1u03d4.d3), «Nde piko chokokue,
  Teresa?» (a1u03t.10). It is attested only with ha'e («nde piko ha'e che sy?»).
- **«Ha'épa nde ru?»** (a1u03t.20): ha'épa is attested only in indirect questions. A teacher may prefer «Nde rúpa
  ha'e?».
- **«Revy'ápa, Ana?»** (a1u03d6.d5): Revy'ápa is attested only with an object after it.
- **ndaha'éi after a subject**: «Che ndaha'éi mbo'ehára» (a1u03d3.p2), «Vicente ndaha'éi mbo'ehára, ha'e pohanohára»
  (a1u03d3.p2, a1u03d3.d5), «Rosa ndaha'éi che sy» (the compare of u03-d6), after ABC's «che ndaha'éi abogado». A
  proper name before ndaha'éi has no hit.
- **«Mba'éichapa, kuñakarai.»** (a1u03d3.r1): kuñakarai used to address someone.
- **«Che jarýi ovy'a»** (a1u03t.11) is composed, and that ivy'a and chevy'a are not said rests on 0 hits (the corpus
  has ivy'apavẽ and chevy'apavẽ, from the noun).
- **«karai Juan»** for «don Juan» (a1u03d5.p1), as in unit 1.

The others the reviewers named, day by day:

- Day 1: Chevare'a ha chey'uhéi; Nekane'õ, Vicente. Héẽ, chekane'õ ha chero'y (a1u03d1.p1); Che sy ikane'õ; Ana ipochy;
  Ha'e ivare'a; Mitã ivare'a; Che ru hasy (a1u03d1.p2); Chero'y ha chevare'a (.e1); Chekane'õ ha chey'uhéi; Jaha, oĩ
  terere (.r1).
- Day 2: Apu'ã ha ajahu; Akaru ha ake; Che sy opurahéi ha che ru ojeroky; Ko'ág̃a amba'apo (a1u03d2.p1); Chevare'a ha
  akaru (.d5); Chepochy ha aha (.e2); Apu'ã ha amba'apo (.e3); and the message, «Ko'ág̃a ajahu ha akaru.
  Chekane'õiterei.» (a1u03d2.r1).
- Day 3: Ndaha'éi che sy, ha'e che jarýi (a1u03d3.p2); Ndaha'éi che irũ (.e1); Ndaha'éi che ru, ha'e che angirũ
  (.e3); and the listening: Ha'e che sy, Vicente. Ha'e mbo'ehára. Ha Moisés ha'e che irũ. Ha'e pohanohára (.r1).
- Day 4: Rejúpa ko pyhare? (a1u03d4.p1); Og̃uahẽ pohanohára; Og̃uahẽ piko Ana?; Ndépiko mbo'ehára? (a1u03d4.p2);
  Hasýpa nde ru? (.d1); Reipotápa chipa? (.d4); Che ndaha'éi pohanohára (the note of ndaha'éi); and the chat: Nde
  jarýi hasy. Ha nde? Nekane'õpa? Nahániri. Chevare'a (.r1).
- Day 5: Jagua okaru; Che róga ituicha; Purahéi iporã (a1u03d5.p1); Aha Itauguápe; Aju Paraguáigui; Reikuaápa
  Ypakarai?; Aike mbo'ehaópe (a1u03d5.p2); Aha Ypakaraípe (.d5); Reikuaápa Ka'akupe? (.d6); Vicente oho Ka'akupépe
  (.e3); Aju Itauguágui. Ko'ág̃a aha Ka'akupépe. Ha che aha Ypakaraípe (.r1).
- Day 6: Ndaha'éi che jarýi, ha'e che sy (a1u03d6.e3); Ko'ág̃a akaru (the compare); and the chat: Che sy ikane'õ ha
  che jarýi hasy. Chey'uhéi. Oĩpa terere? (a1u03d6.r1).
- Week test: Che sy pohanohára (a1u03t.3); Teresa ha'e che sy (t.9); che ñemuhára (t.10); che chokokue (t.19); and the
  note of t.15 to t.17: Aha mbo'ehaópe. Nde ru og̃uahẽ ko'ág̃a: ikane'õ ha ivare'a. Oĩ chipa ha terere.

### Pedagogy and keys

- **Wrong options that rest on absence** (0 tokens in the three corpora): chepu'ã and ipu'ã (a1u03d2.d1), chevy'a and
  ivy'a (a1u03d2.d2, a1u03t.11), chemba'apo (a1u03d2.d3, a1u03d6.d2), amandu'a (a1u03d2.d4), apochy (a1u03d2.e2) and
  repochy, as Repochýpa (a1u03d6.d3). «Ani ndepochy» and «Ani rekyhyje» support pochy as a state and kyhyje as an
  action. A native should confirm that none of them is in use.
- **Wrong options with stray corpus hits**: karái 3 (a1u03d5.d1), nahaniri 3 (a1u03d5.d2), mbo'ehaope 2 (a1u03d5.d3),
  mba'eichapa 15 (a1u03d5.e1) and tetáme 1 (a1u03d5.e2), each against 54 to 968 tokens of the form with its mark.
- **a1u03d3.d1**: no native has heard the wrong option «aime chokokue». The fixer's safe swap is «ochokokue».
- **a1u03d1.d5 and a1u03d1.e3 build the same word** (che + akã + rasy) in two frames, and a1u03t.6 asks its meaning.
- **Day 1 practises only states.** Its syllabus title names «cualidades»; the first quality, ikatupyry, comes on
  day 3.
- **The week test no longer keys nde- / ne-**, which stays in days 1, 4 and 6. Its items share options with the
  days: t.10 has the four words of a1u03d4.d3, t.7 three options of a1u03d1.d4 and a1u03d6.d1, t.11 three of
  a1u03d2.d2, and t.12 is the model sentence of day 4.
- **The two rewritten questions**, a1u03d1.k1 and a1u03d2.k1 (see the end of the list above), have had no reader.
- **Said from sources outside the notes**: that Tovatĩ is «un pueblo de oleros y ceramistas, cerca de Caacupé» and
  that Caacupé is where people go on pilgrimage in December (the word notes of u03-d5 and u03-d6; the fixer found the
  date, 8 December, in ABC Color and ACI Prensa).

## A1 unit 4, «Mi familia»

### Spelling and forms

- **ramói, tamói: ói or õi.** The word runs through the unit: a1u04d1.p2, .d6 and .r1, the scene word, which is
  typed, a1u04d4.d5 and .r1, a1u04d5.p2, the message of u04-d6, a1u04t.7. The corpora and Apertium write ói (ramói 18,
  tamói 6, ramõi and tamõi 0); a kinship article of the UnB writes tamõi and ramõi, and Apertium glosses tamói
  «chamán». The Academia's dictionary was not reached. Since the sound round the word carries more: the focus of
  u04-d1 is «La tilde en dos vocales juntas: jarýi, ramói», and ramói is the key of the rewritten a1u04d1.k1.
- **memby, ra'y, rajy by who speaks.** The unit says the mother says memby and the father ra'y and rajy (the intro and
  the scene of u04-d1, a1u04d5.e1, a1u04t.1), and the cast follows it (Rosa says che memby, Vicente and Juan che rajy:
  a1u04d4.p1, a1u04d4.r1, a1u04d3.r1). The forms are attested; the rule comes from Wiktionary, a kinship article and
  question-and-answer pages, later backed by corpus lines (ABC: «…Raúl Cubas Grau rajy ha senadora Mirtha Gusinky
  membykuña»), not by a school grammar. Can a mother say «che rajy» today? If she can, rajy leaves the options of
  a1u04t.4, and ra'y those of a1u04d5.d4.
- **tembireko and ména** (the note of che rembireko in u04-d1 and u04-d6): tembireko as the bare word has one Common
  Voice hit, and Apertium glosses it «esposo», a likely slip. «che ména» is attested; ne ména and nde ména are not, so
  ména stays in the note.
- **ne before a nasal word** (a1u04d1.p2, .d2, .d6, .e2, a1u04d6.d1, a1u04t.7, t.20): ne memby, ne ramói, ne angirũ,
  ne rembireko. ne angirũ is attested and nde angirũ has no hit; ne rembireko has few. The watch says «Nde memby se
  entiende, pero no se escribe así». ñane before memby, which the explanation of a1u04d2.e1 calls for («ñande se
  vuelve ñane»), has 0 tokens.
- **Which syllables count as nasal for -nguéra** (a1u04d2.p2 and the note of mymbakuéra): «mb, nd y ng son otras
  letras, y no cuentan», so memby and mymba take -kuéra. It rests on the phonology (G1 §6.1) and on counts (75 tokens
  of mb, nd or ng + vowel + kuéra, none with -nguéra); the Academia's wording was not read. Loans keep -kuéra after a
  nasal (guaranikuéra 18 against guaraninguéra 1): the rule is stated for Guarani nouns, and the day pluralises no loan.
  Regular plurals with few tokens: ryguasukuéra (the key of a1u04d6.d2), mitãkuñanguéra (the key of a1u04d2.e2),
  mbarakajakuéra (a note in u04-d3).
- **Final stress in vaka, kavaju and kesu** (the sound note and the word notes of u04-d3: «va-ká», «ka-va-jú»): the
  suffixed forms in the corpora (kavajúre, vakáre, kesúre) say so, and G1's open question 5 can close once a native
  speaker confirms. The clips must model it.
- **yvyramáta**, the tree as a plant (the note of yvyra in u04-d3): 48 aligned lines, not in Apertium, not checked
  against a norm text.
- **areko, rereko, oguereko** are taught whole on day 5, before unit 5 teaches the verbs of this kind (a1u04d5.p1,
  .p2, .d5, .e3, a1u04d6.e3, a1u04t.12, t.14). ABC Color writes oreko. Confirm that it does not clash with how unit 5
  will analyse them.
- **Spanish numbers with Guarani nouns** (a1u04d5.p2): «Che ramói oguereko ochenta ary», «doce mitã», «mil tapicha»,
  and «Veinte.» as the answer to an age. In writing the corpora use digits («oreko 80 ary») or mil, seis, siete («mil
  tapicha», «siete yryvu»); spelled-out «ochenta ary» has no hit, and whether speech says «ochenta ary» or «ochenta
  años» needs a native. The passages of u04-d6 and a1u04t.15 to t.17 now write «80 ary» and «60 ary»; day 5 still
  spells it out. «De seis en adelante» is the course's convention (G5 §3.6 has Spanish numbers from 4 up).
- **Prices** (a1u04d5.p2, .d3, .e2, a1u04t.19): «en la charla el precio se dice entero en castellano» is the
  syllabus's claim (G5 §3.6; G2 §4 has no source on spoken usage, as unit 1's list says). «Pa mil» and «Po mil» as
  wrong mixes rest on 0 hits.

### Composed sentences

As in unit 2, every sentence is original. Those where the pattern is the doubt:

- **Mávapa + ko, pe, amo + noun**: «Mávapa pe karai?», «Mávapa ko mitã?», «Mávapa amo kuñataĩ?» (a1u04d4.p1),
  «Mávapa pe kuña?» (a1u04d4.c1, a1u04t.18), «Mávapa amo karia'y?» (a1u04d4.d4, a1u04d6.c1), «Mávapa amo kuña?»
  (a1u04d4.e2), «Mávapa pe kuñataĩ?» (the chat of a1u04d4.r1), «Mávapa pe karia'y?» (a1u04t.11). Common Voice has
  these questions with -piko. «Mávapa pe» + noun is attested (22 tokens); «Mávapa ko» and «Mávapa amo» + noun are
  not.
- **«Mba'épa he'ise «ramói»?»**, with the word after the verb (a1u04d4.p2, .d3, .d5, .e1, the chat of a1u04d4.r1,
  a1u04t.5): the frame is attested (SPL, Common Voice «Mba'épa he'ise.»), the quoted word is added.
- **«Mboýpa ne memby?»** (a1u04d5.p1, a1u04d5.d1, the chat of a1u04t.15 to t.17) has one attested model («Mboýpa
  ndera'y?», «¿Cuántos hijos tienes?»).
- **«Mboy arýpa oguereko ne memby?»** and «…nde ru?» (a1u04d5.e3, a1u04t.14) are made on Common Voice's «Mboy arýpa
  rereko.».
- **«Maitei, sy ha tuvakuéra.»** (the notice of a1u04d2.r1): «sy ha tuvakuéra» for «padres» is attested; Maitei
  before a common noun has no parallel. Is a notice to parents headed this way, and is one -kuéra at the end of «sy
  ha túva» clear to an A1 reader?
- **A name after héra**: «Ha'e che ru, héra Santiago.», «Che ramói, héra Casimiro.», «Héra Genaro.» (a1u04d1.r1), «Che
  memby, héra Samanta.» (a1u04d4.r1), «Pe karai che ramói, héra José.» (a1u04d6.r1), «Che ru, héra Santiago.»
  (a1u04t.15 to t.17): the lines as they stand since the people were renamed.
- **Owner chains**: «che angirũ memby» (a1u04d6.r1; no hit), «Che rajy mbarakaja» (a1u04d3.r1), «Moõpa ne ramói
  róga?» (a1u04d1.d6), «Moõpa nde ru róga?» (a1u04d1.e3), «Aha che ru rógape» (a1u04d1.d5).
- **-pe for the person spoken to**: «Mbo'ehára oñe'ẽ mitãnguérape» (a1u04d2.d5), «Che sy oñe'ẽ kuñanguérape»
  (a1u04d2.e3), «Che sy oñe'ẽ mitãnguérape» (a1u04d6.d5). It is attested once, in a headline («Cartes oñe'ẽ
  kuñanguérape»); with a noun the corpora mostly use ndive. And «Aguyje mbo'eharakuérape» (a1u04t.13), after Common
  Voice's «Aguyje maymávape.».
- **In the shop** (a1u04d5.r1): «Mokõi kesu, aguyje» as an order and «Héẽ, oĩ.» as an answer.
- **Two examples come from the hackathon part of Jojajovai**, its weakest: «Mokõi kuña opurahéi» (the compare of
  u04-d5) and «Jareko peteĩ jagua» (a1u04d5.p1).

The others the reviewers named, day by day:

- Day 1: Che róga iporã; Ha'e che ra'y; Aha che jarýi rógape; Che sy ha che ru oñe'ẽ guaraníme (a1u04d1.p1, .e1).
- Day 2: Mbo'eharakuéra oñe'ẽ guaraníme (a1u04d2.p1, .d6); Kuñanguéra opurahéi; Che angirũnguéra Paraguaigua;
  Mitãnguéra okaru korapýpe (a1u04d2.p2); Che angirũnguéra oĩ ko'ápe (.d3); Ogakuéra iporã (.d4).
- Day 3: Pe karai ha'e che ru (a1u04d3.p1); Umi kavaju oĩ korapýpe; Umi jagua oyta; Ko'ã óga ituicha; Umi mitã oho
  mbo'ehaópe (a1u04d3.p2); Ko'ã ryguasu ituicha (.e2); Umi kavaju ha ko'ã vaka oĩ korapýpe (.e3; «ko'ã vaka» has no
  hit); and the talk in the yard (.r1). «Umi jagua oyta» is given as «Esos perros nadan»; its source glosses «pueden
  nadar».
- Day 4: Mba'épa oĩ korapýpe? (a1u04d4.p2, a1u04d6.d6); Ha pe karai? (a1u04d4.r1, a1u04t.15 to t.17); Ha'e che rajy
  (a1u04d4.p1).
- Day 5: Oĩ mbohapy apyka; Areko mbohapy memby (a1u04d5.p1, .e1); and the talk in the shop (.r1). «Mboýpa ovale ko
  kesu» and «Mboy arýpa rereko» are Common Voice's own.
- Day 6: Mba'éichapa héra ne rembireko, Juan? (a1u04d6.d1); Ryguasukuéra oĩ korapýpe (.d2); Amo kavaju ituicha (.d3);
  Oĩ irundy mitã (.d4); Ko'ã chipa iporã (.e2); and the message with the photo (.r1).
- Week test: Oĩ irundy apyka (a1u04t.6); Amo yvyra ituicha (t.9); Ko'ã apyka iporã (t.10); Che memby oguereko po ary
  (t.12); Mboýpa ovale ko kamby? (t.19); and the chat of t.15 to t.17.

### Pedagogy and keys

- **A plural after a number is counted as wrong**: the watch of a1u04d5.p1 (mokõi mitãnguéra), a1u04d5.c1, a1u04d5.d4,
  a1u04d6.d4 (irundy mitãnguéra) and a1u04t.12 (arykuéra). G2 gives it as a rule, and the reviewers counted some
  1,450 to 1,600 lines of number + bare noun against a handful with -kuéra. Confirm that it is rejected and not only
  redundant, and that the number goes first («kuña mokõi» appears once, in ABC Color). If the plural is accepted,
  the fixer's way out is the spelling slip «mitãnguera» as the wrong option of a1u04d6.d4, and day 5 follows.
- **umi for what the speaker is touching** (a1u04t.10, a1u04d3.d3, a1u04d3.e2, a1u04d6.e2): umi also serves as a plain
  plural article (ABC «umi mitã», «los jóvenes»). Confirm that «Umi apyka iporã» is wrong for chairs the speaker
  touches; if it is not, the four items change together. In a1u04d3.d4, the blind solver's one unsure answer, the stem
  says the children are with Rosa but not where Juan stands.
- **pe or amo for someone in a photo.** a1u04d6.c1 asks «(   ) amo karia'y?» about «el muchacho de la foto»; day 4 and
  the test use pe for a photo (a1u04d4.c1, the chat of a1u04d4.r1, a1u04t.11, a1u04t.18).
- **Mitãkuñakuéra as a wrong option** (a1u04d2.e2): wrong by the norm and by the counts (mitãkuñanguéra 12,
  kuñanguéra 269, kuñakuéra 0), but ABC Color printed it once. If it passes as usage, the fixer's swap is
  «Mitakuñakuéra».
- **a1u04t.7** has no line of context: «che» is wrong only because Juan would be asking Rosa his own grandfather's
  name. A line such as «(Juan le pregunta a Rosa por el abuelo de ella.)», as in the drills of day 1, would close it.
- **a1u04t.4** stands on the memby rule above.
- **Two-tile builds** (mba'e + pa, máva + pa, ary + pa: a1u04d4.d5, .d6, .e3, a1u04d5.d5, .e3, a1u04d6.d6, .e3): word
  order is free in short sentences, so few longer builds were safe. They teach mostly the spelling.
- **Point 1 of day 3** (ko, pe, amo) has the least drill the brief allows, two items (a1u04d3.d1, .d2), beside .c1
  and .e1.
- **pe, umi and ko'ã where Spanish says «el, los, las»** (a1u04d3.p2) is given as a warning from aligned corpus lines,
  not as a rule. The same point takes umi with or without the plural on the noun (umi kavaju, umi mitãnguéra).
- **The two rewritten questions**, a1u04d1.k1 and a1u04d4.k1 (see the end of the list above), have had no reader.

## Entre unidades (1 a 4)

Units 2, 3 and 4 were written side by side by teams that knew only unit 1. An inventory and two auditors then read
the four units against one another (98 findings), and a fixer made 327 changes, 322 in content/a1/parts and five in
the extras: one cast with one set of facts, one gloss for a word, one way of writing a cross-reference, a greeting, a
plural and a stressed syllable, and other frames where one item printed what the next one asked. 73 items changed;
none of them has been before a reviewer or a blind solver since (the list is at the end). What follows is what those
changes leave for a native teacher. The words in which the learner is told a rule are the fixer's, not a grammar's.

### Rulings

1. **mitãkuña, mitãrusu, karia'y, kuñataĩ** (item 8 of «Units 2 to 4: settle first»). The four now have one gloss each
   in every list: mitãkuña «niña, chica» (u03-d3, u04-d2, u04-d4), mitãrusu «joven, adolescente» (u03-d3, u04-d2),
   karia'y «muchacho, hombre joven» (u04-d4; «mozo» was avoided, it is also a waiter), kuñataĩ «chica, muchacha»
   (u01-d2, a1u04d4.p1). The cast follows them: Rosa's daughter of five is a mitãkuña (a1u04d4.r1, a1u04t.12), Juan's
   daughter a kuñataĩ (a1u04d4.p1), his son a karia'y (a1u04d6.c1), the friend of Ana in a1u04t.11 a karia'y. Which
   ages does each word cover, and is «niña, chica» right for mitãkuña (the SPL uses it for «niña», the news for
   «joven»)?
2. **piko** (item 6). Unit 4 now says what unit 3 says: «Con nde lo viste suelto, Nde piko, y también se escribe
   pegado: Ndépiko», and after máva joined, Mávapiko (a1u04d4.p1, the note of Mávapa in u04-d4). Still usage (mávapiko
   5 against máva piko 0; nde piko 5, ndépiko 4), not the Academy's rule 4.
3. **The first part of the «no» before ha'e, ikatu and che-.** The learner is now told that it is nda- (na- before a
   nasal word) and that «esa a no es la a- de «yo»» (a1u03d3.p2, a1u03d4.p2, the hint of a1u03d3.d5, a1u03d6.c1). G2
   reads ndaikatúi as nd-a-ikatu-i, «no puedo». Is the sentence true as it stands for ndaha'éi, for ndaikatúi and for
   ndachevare'ái, or should a learner be told something else?
4. **ñane.** «Ñande hace lo mismo: ñane» is now in the rule row of a1u04d1.p2, because three explanations lean on it
   (a1u04d1.d2, a1u04d2.e1, a1u04d6.d1). ñane retã and ñane ñe'ẽ are attested; ñane memby has no token.
5. **Where the person goes in a question.** a1u03d4.p1 now says that with a state the person may come after it
   («Ikane'õpa nde ru?») or before it («Nde sy oñe'ẽpa guaraníme?»). Both orders are in the corpora (Common Voice «ha
   ne membykuéra moõpa oĩ», «Moõpa nde róga.»). Is either one marked?
6. **«Moõpa nde róga?» without a verb.** The row of a1u04d1.p2 now says that the house goes without a verb and a
   person with oĩ («Moõpa oĩ nde sy?»). Corpus: Moõpa oĩ 14 lines, Moõpa opyta nde róga 8, Moõpa nde róga 2. Is
   «Moõpa oĩ nde róga?» also said, and should the lesson prefer opyta?
7. **A bare verb read as past.** The note of og̃uahẽ (u03-d4) now says «El verbo no cambia para el pasado: og̃uahẽ es
   «llega» y también «llegó». El pasado se estudia en la unidad 6». And the note of aime (u03-d2) links it to unit 2:
   «Con él o ella ya lo conocés: oĩ». Confirm both wordings (oime is not shown).
8. **ru and pyta in the sound pairs.** ru is now glossed «padre (con che, nde)» (u02-d2, u02-d6), as unit 4 says that
   it does not stand alone (túva does); pyta is «talón; quedarse» in u01-d6 as in u01-d2. «Talón» still rests on one
   dictionary.
9. **«chipá», «chipás»** (item 9) and **the greeting with its question mark** (item 11). The Spanish now writes «el
   chipá», plural «chipás», in every place, and «Mba'éichapa?» takes the question mark also before another sentence
   («Mba'éichapa? Che réra Ana.», a1u01d3; «Mba'éichapa, kuñakarai?», a1u03d3.r1; the two spoken samples of
   content/extra/exam-a1.json). Paraguayan Spanish also says «la chipa», and Common Voice writes «Mba'éichapa.».
10. **po'i / poi** stays in content/extra/speaking.json as a «puso» pair. An auditor asked to take the row out until
    the stress of poi is settled (item 10 above); it was kept because G1 §10 rates the pair H, and the brief asks
    only for pairs G1 has verified. A native speaker should hear it before it is recorded.
11. **«Mbo'ehaópe.» as an answer** to «Moõpa reñe'ẽ guaraníme?» (a1u01d4.c1, in place of «Che rógape.», which the
    learner could not read yet), and **«Mokõi.»** alone as the answer to «Mboýpa ne memby, Rosa?» (a1u04d5.d1, as in
    the chat of a1u04t.15 to t.17): are both natural one-word answers?
12. **Stress shown in capitals** for the loans: va-KA, ka-va-JU (the sound note and two word notes of u04-d3; they
    were «va-ká», «ka-va-jú»). The doubt about where the stress of vaka and kavaju falls is the one of unit 4's list.

### Composed sentences that are new

As everywhere in the course, the word forms are attested and the sentences are the authors'. A native reader should
go through these once:

- Unit 1: Héra Moisés. Ha'e Argentina-gua (a1u01d3.d4); Mboýpa ovale ko mandi'o? (a1u01d4.d6; «Ko mandi'o» is Common
  Voice's).
- Unit 2: Rehópa ko pyhare, Rosa? (a1u02d1.e3); Roju ko ka'aru, che jarýi (a1u02d2.e2: «che jarýi» said to the
  grandmother, where it was «ña Ramona»); Ore romba'apo ko ka'aru (a1u02d2.e3); Moõpa remba'apo? with no name
  (a1u02d3.r1); Aju Itakuruvígui (a1u02d4.d5; a textbook line); Moõguipa peju? (a1u02d4.d6); Moõpa reho, Juan?
  (a1u02d4.e2); Aju kokuégui (a1u02d4.e3, as in a1u02d6.c1); Ko ka'aru ndahái távape (a1u02d6.e3; ndahái has two
  corpus lines).
- Unit 3: Vicente pohanohára (a1u03d3.p1); Ndaha'éi che angirũ (a1u03d3.e1); Ha'e mbo'ehára (a1u03d3.e3, a build of
  mbo'e + hára); Mba'éichapa, kuñakarai? (a1u03d3.r1); Ndépa ñemuhára? Nahániri, che chokokue (a1u03d4.c1); Nahániri,
  ndahái (a1u03d4.p2); Che ru hasy (a1u03d6.d1); Ikane'õpa nde sy, Juan? (a1u03d6.d6; Ikane'õpa has no token as a
  whole word); Ikatúpa aike? Nahániri, ndaikatúi (a1u03t.14: ndaikatúi has 96 corpus lines and «Ndaikatúi.» alone
  three, the pair of lines none); and «Ndépa chokokue, Juan?» said by «Vecina» (a1u03t.19).
- Unit 4: Ha'e che sy. Ha'e che ru, héra Santiago. Héra Genaro (a1u04d1.r1); Peju! Tapeg̃uahẽ porãite (the notice of
  a1u04d2.r1; Peju! alone has no corpus line); Ko vaka ivare'a (a1u04d3.p1, the compare and the note of vaka);
  Umi ryguasu ituicha (the key of a1u04d3.e2, hens far from both); Mávapa ha'e? Ha'e che rembireko; Mávapa amo
  kuñataĩ? Ha'e che rajy, now asked by Rosa and answered by Juan (a1u04d4.p1); Mba'épa jajapo ko ka'aru?; Mba'épa
  rejapo ko pyhare? Aha che jarýi rógape (a1u04d4.p2); Mávapa pe mitãkuña? Che memby, héra Samanta. Ha pe karai?
  Ndaha'éi che ru, ha'e che ramói (the chat of a1u04d4.r1); Mboy arýpa rereko? Treinta (a1u04d5.p2); Areko mbohapy
  memby, now said by Ramona (a1u04d5.p1, a1u04d5.e1); Itauguápe ogakuéra iporã (a1u04d6.d5); Pe chipa iporã (the key
  of a1u04d6.e2); Pe karai che ramói, héra José (a1u04d6.r1); Mávapa pe karia'y? Che angirũ (a1u04t.11); Tania ha
  Genaro (a1u04t.15 to t.17).

### Pedagogy and keys

- **Keys that changed.** a1u01d2.e2 now keys Ñande ñañe'ẽ (two pupils, one speaks to the other of both), with the
  wrong option «Peẽ peñe'ẽ», a form with no corpus token. a1u02d4.e2 keys Moõpa («Moõpa reho, Juan?»); a1u02d4.r1
  asks where Rosa goes (Ñembýpe). a1u04d3.e2 keys Umi for two hens far from both speakers, and a1u04d6.e2 keys Pe
  for one chipá in the listener's hand; so the doubt of unit 4's list, umi as wrong for what the speaker touches,
  now touches only a1u04d3.d3 and a1u04t.10. a1u04d5.e2 has «Ndaipóri.» as a wrong reply to «Mboýpa ovale ko so'o?».
- **Left as they are.** A day's exam-style build still has the tiles of its drill build in a1u01d1 (ja + jo +
  topáta), a1u01d3 (the sentence Mba'éichapa nde réra?), a1u03d1 (che + akã + rasy) and a1u04d5 (ary + pa, built
  four times with a1u04d6.e3 and a1u04t.14): those days have no other build that is safe. A teacher who confirms one
  longer build for any of them gives the day a second one.
- **The cast**, for whoever reads the lines for sense: Ana is a teacher in Itauguá with two small children, Tania and
  Genaro; her father is Santiago, her grandfather Casimiro, her grandmother doña Ramona, her mother has no name.
  Vicente is her friend, a doctor of thirty, the son of Teresa. Rosa is a teacher with two children, Samanta and
  Tomás, and a grandfather José. Juan is a farmer with a wife, a daughter and a son. Moisés is a young doctor from
  Argentina who is learning Guarani. Vicente still goes to «la escuela» and has a teacher in six places of units 2 and
  3 (a1u02d4.p1, a1u02d4.d2, a1u02d5.r1, a1u02t.11, a1u02t.14, a1u03d6.c1).
- **Names changed on 10 November, for the synthetic voice**: Luis → Vicente, Lucas → Moisés, Carlos → Santiago (the
  exam's sample speaker → Jacinto), Pedro → Casimiro, Mateo → Genaro, Diego → Tito, Lucía → Sara, Nilda → Susana, Sofía
  → Karina, Elena → Samanta, Clara → Tania, Mirta → María, Marta → Teresa. The voice has no l, f or d and no rt, rl,
  ld or dr, and neither recogniser heard the old names right in most takes (`sound/VOICE.md`, «The names of the
  people»); the lines above quote the new names. Only names changed, in 157 items and in 21 examples, 4 compare forms,
  a rule row and the exam's sample answers: no key, no order of options and no other word moved, and no reviewer or
  blind solver has read the items since. For a native reader: are Casimiro for a grandfather, Genaro for a small boy and Tito for a young man names you
  would expect, and does a visitor called Sara or a pupil called Karina sound right in Caacupé and in a Guarani class?

### Lines above that are out of date

- «Units 2 to 4: settle first»: item 6 (unit 4 no longer says «con nde va suelto»); item 8 (one gloss each, see 1);
  item 9 (no «dos chipá» and no plain «chipa» in the Spanish); item 11 (the question mark also in unit 1, days 3 and
  4).
- Unit 2: «Moõguipa ou nde sy?» is gone (a1u02d4.e3 builds kokuégui); Roju now stands before «ko ka'aru, che jarýi»;
  a1u02d1.e3 is «Rehópa ko pyhare, Rosa?»; a1u02d4.d5 builds Itakuruvígui and a1u02d4.d6 stands in «Moõguipa peju?»;
  a1u02d6.e3 is «Ko ka'aru ndahái távape» and no longer repeats a1u02d5.e3.
- Unit 3: jaguarete has no parts; a1u03d4.c1 asks «Ndépa ñemuhára?»; a1u03d3.e1 is «Ndaha'éi che angirũ» and
  a1u03d3.e3 builds mbo'ehára; a1u03d6.d6 builds Ikane'õpa, not Og̃uahẽpa; a1u03t.14 builds ndaikatúi, not
  nachemandu'ái; in a1u03t.19 a new neighbour asks, not Rosa.
- Unit 4: only Juan says che rajy (a1u04d4.p1); «Mávapa pe mitãkuña?», not «pe kuñataĩ», in the chat of a1u04d4.r1;
  the names after héra are Santiago, Casimiro, Genaro, Samanta and José, and Ana's mother has none; «Treinta.», not
  «Veinte.», as Vicente's age; tapicha is glossed; «Ko vaka iky'a» is «Ko vaka ivare'a»; a1u04d4.e3 builds mba'e + icha
  + pa and a1u04d6.d5 builds ogakuéra («Che sy oñe'ẽ mitãnguérape» is gone; a1u04d2.d5 keeps «Mbo'ehára oñe'ẽ
  mitãnguérape»);
  a1u04d6.e2 is «Pe chipa iporã».

### Items changed since the last blind solve

Question, options, tiles, key or explanation (60): a1u01d1.d1, a1u01d2.e2, a1u01d3.d1, .d3, .d4, .d6, .e2, .r1,
a1u01d4.c1, .d6, .e2, .r1, a1u01d5.e2, a1u02d1.e3, a1u02d2.e2, .e3, a1u02d3.c1, .r1, a1u02d4.d5, .d6, .e2, .e3, .r1,
a1u02d5.d3, a1u02d6.e3, a1u03d1.d2, .d3, a1u03d3.d3, .d4, .d5, .e1, .e3, .r1, a1u03d4.c1, .d4, .e3, a1u03d6.c1, .d1,
.d3, .d6, a1u03t.14, t.19, a1u04d1.c1, .d4, .r1, a1u04d2.r1, a1u04d3.e2, a1u04d4.e3, .r1, a1u04d5.d1, .d6, .e1, .e2,
a1u04d6.d5, .e2, .r1, a1u04t.11, t.15, t.16, t.17. Only the highlight taken out of the solution shown after the
answer (13): a1u01d2.e3, a1u01d4.e3, a1u01d5.e3, a1u01d6.e3, a1u01t.13, t.14, a1u02d3.e3, a1u02d5.e3, a1u02t.14,
a1u03d2.e3, a1u03d5.e3, a1u03d6.e3, a1u04d2.e3.

## A1 unit 5, «Mi día»

Written on 22 November 2026 from the shared plan of units 5 to 8: five days, a review day and a week test (92 items).
Each group of days went from a writer to a checker (form and meaning) to a fixer, and a solver who never saw the
answers then agreed with the key on all 92 items. That checks the items against the lessons, not the lessons against
speech. Every form was looked up in the texts at hand (the press, Common Voice, Jojajovai, the SPL corpus and
Apertium's dictionary); what follows was built by rule or composed, and waits for a native teacher. Unit 5 has not
been read against units 1 to 4 by an auditor, the way those four were read against one another.

### Settle first

1. **ai-, rei-, oi-** («Settle first», item 4). Day 1 teaches these verbs as the prefixes of unit 2 with an i after
   them (a- to ai-, re- to rei-, o- to oi-; jai- or ñai-, roi-, pei-) on the roots ko, kuaa, pota, poru, pytyvõ,
   kotevẽ and ke. So reikuaa is rei- + kuaa, and aike is ai- + ke, «entro», beside ake, «duermo» (the dictionary has
   both roots ke). Is that how you would teach it, or re- + ikuaa?
2. **The hour.** No spoken Guarani form is taught. What is read has figures, «7:00 aravo jave» (the press also has
   «aravo 06:15 jave»; no item marks that order wrong). What is said is the Spanish number alone: «Mba'e aravópa reho
   mbo'ehaópe?» «Siete.» The direct question with -pa and a verb is by rule: the texts have it with piko, without -pa,
   and with -pa only inside an indirect question. A number before aravo is a length of time (mokõi aravo, «dos
   horas»); no option, right or wrong, reads it as «a las dos», though three corpus lines use a Guarani number and
   aravo for the clock.
3. **The days** («Settle first», item 7). Said in Spanish inside the Guarani sentence, bare and in lower case, with ko
   before them («ko jueves», «ko jueves ka'aru»). The bare day is «el jueves» («Jueves pyhareve amba'apo
   mbo'ehaópe.»), which rests on two press lines. The Guarani names stand once, to read, in the note of arapokõindy.
4. **oĩ or opyta for where a place is** («Entre unidades», ruling 6). The lessons use opyta for a place («Moõpa opyta
   tupão?», «Che róga opyta Itauguápe.», the build «Tupão opyta távape.», whose «opyta távape» has no line in the
   texts) and oĩ for a person or a thing. The note of opyta says oĩ is also heard, and no item sets one against the
   other. The gloss «¿dónde queda…?» is the plan's.
5. **Araka'épa with the bare verb.** Day 4 asks about the routine («Araka'épa reho mbo'ehaópe?» «Pyhareve, ára ha
   ára.») and day 6 about what already happened («Araka'épa rehenói nde jarýipe?» «Ko ka'aru.», read at night as
   past), never about a plan: the unit has no -ta, and in the texts a question about the future always has it.
6. **-pe and -me on a person; chéve, ndéve, ichupe.** Day 5 says that the person seen, called, helped, greeted, asked
   or given to takes the -pe of ógape (-me after a nasal last syllable; mb does not count: membýpe), and that che and
   nde take -ve in its place (chéve, ndéve) while ha'e has a form of its own, ichupe, with peẽme of unit 1 beside
   them. Is it right to teach it so? chupe is treated as a second spelling of ichupe and is never a wrong option. A
   Spanish name takes a hyphen and -pe «también si termina en na o nia» (Ramona-pe, Tania-pe: in the texts -pe after a
   hyphenated name in -na has 118 lines against 1 with -me); that stands in one rule row, which is read.
7. **Mávapepa…?** («¿a quién?»: a listed word, the example «Mávapepa rehenói?», a1u05d5.d4 and a1u05t.20). By rule,
   máva + -pe + -pa: mávape and Mávapepiko are attested, Mávapepa itself is not. Or is it Mávapepiko, Mávape piko?
8. **naikotevẽi, and ndaikotevẽi as a wrong answer** (a1u05d1.d4). By the rule of unit 2, n- before a nasal root. In
   the texts n- before kotevẽ has 62 lines and nd- has 3, all three from one set of translated dialogues. Is «Aguyje,
   ndaikotevẽi mba'eve.» wrong to the ear?
9. **hi'ag̃ui or hi'aguĩ** for «está cerca». Both are written in the texts (13 distinct lines against 26, with their
   suffixed forms). The course writes hi'ag̃ui and names the other in the word's note; the word is in no spelling
   step.

### Forms made by rule

- **arambosa and akay'u** (listed words of day 2; in examples, rule rows, one listening line and the pairs of the
  sound steps; a1u05t.3 asks what arambosa means). orambosa, ñarambosa, rorambosa and okay'u, jakay'u, rokay'u are in
  the texts; the «yo» form of neither was found. The dictionary also gives rambosa as «almorzar»: is «Che arambosa»
  ever said for lunch? And is «Ára ha ára che sy okay'u.» natural (a1u05t.2), or would oka'ay'u be as good?
- Persons not found, kept out of keys and builds: peipota, ndereipotái, ndereikói, reipytyvõ (alone), naipytyvõi,
  repu'ã, ropu'ã, rerambosa, rekay'u, jajevy, japytu'u, ñañeno; peiko has one line. rejevy and reñeno have one line
  each and stand in items («Mba'e aravópa rejevy ógape?», «Araka'épa rejevy ógape?», «Mba'e aravópa reñeno?»), never
  as a key. «Saber guaraní» with kuaa was not found and is avoided.
- che membýpe (a rule row of day 5 and the key of a1u05d5.d2): the phrase has no line; membýpe has 17 with other
  owners, membýme none.
- Wrong options that are forms by rule or made up, and must be wrong to the ear: akuaa, opota (the i lost); ñaipota
  (ñai- before an oral root); jarambosa, japu'ã (ja- before a nasal root); Jaikuaápa, Oikuaápa, ropu'ã (the wrong
  person for the scene); che irume; mbo'eharapekuéra; chépe, chébe, chéme; okai'u, okayu, oka'yu. And «Tania oporandu
  mbo'eháragui» for «le pregunta a la profesora» (a1u05d6.d4): does anybody say porandu with -gui for the person
  asked? In day 5 -gui is never a wrong option with aporandu, because speech may say «aporandu ichugui».
- Words nobody could split with a source, so never split in parts or builds: aravo, arete, aravo'i, asajepyte,
  pyharepyte, hi'ag̃ui, upépe. tupãópe stays in the note of tupão; ñemuhápe or ñemuháme is unsettled and not used.

### Composed sentences

Made from attested pieces and not found whole. Do they sound right?

- Day 1: «Che sy oipota ka'ay.», «Aguyje, naikotevẽi mba'eve.», «Che ndaipotái terere.», «Ñande ñaikotevẽ ka'a.»,
  «Ñande jaipota ka'ay.», «Che jarýi oiko Ka'akupépe.», «Che membykuéra oiporu ko aranduka.» And kuaa as «conocer»
  with a place, the frame of unit 3's «Reikuaápa Ypakarai?»: «Reikuaápa Ka'akupe?» «Héẽ, aikuaa.», «Peikuaápa
  Itaugua?», «Ñande jaikuaa Ka'akupe.», and in the reading «Reikuaápa Itaugua?» «Héẽ, aikuaa porã: aiko ko'ápe.»
- Day 2: «Ajevy ógape ha akaru.», «Che membykuéra opytu'u asaje.», «Apu'ã, upéi ajahu.», «Pyhare rokaru ógape.»,
  «Ára ha ára ñapu'ã ha ñamba'apo.», «Ore rorambosa ógape.», «Ñande ñarambosa ha jaha mbo'ehaópe.», «Asaje che sy
  opytu'u.», and the listening line «Pyhare chekane'õ ha añeno.»
- Day 3: a length of time straight after the verb, with nothing added: «Aguata mokõi aravo.», «Asaje apytu'u peteĩ
  aravo.», «Ajahu po aravo'i.», and in day 6 and the test «ko ka'aru aguata távape mokõi aravo», «Genaro ojahu po
  aravo'i», «opytu'u peteĩ aravo» (most corpus lines add aja or rupi). The timetable of the reading: the heading «Ore
  arapokõindy», «Asajepyte: rokaru ógape», «Sábado ha domingo: ndaipóri mbo'epy» for «no hay clases» (the frame is
  «ndaipóri clase»), «Lunes a viernes» as Spanish inside the Guarani, «mitãnguéra opu'ã». And «Arete jave ndahái
  mbo'ehaópe.» as the general «en feriado no voy a la escuela».
- Day 4: «Araka'épa reho mbo'ehaópe? Pyhareve, ára ha ára.», «Araka'épa ojevy nde ru? Pyhare.»; in day 6 and the test
  «Araka'épa remba'apo?» and «Araka'épa rejevy mbo'ehaógui?» «Asajepyte.»; and «Mombyry ko'águi» for Caacupé seen from
  Itauguá by someone who wants to go on foot (a1u05t.5).
- Day 5: «Ame'ẽ aranduka temimbo'ekuérape.» («Les doy libros a los alumnos.»: temimbo'ekuérape has 23 lines, «ame'ẽ
  aranduka» none), «Ahecha che irũme távape.», «Amomaitei peteĩ kuñáme.», «Amomaitei mbo'eharakuérape.», «Tania
  ivare'a. Ame'ẽ ichupe chipa.»; and in the test «Mba'e aravópa oho mbo'ehaópe ne membykuéra?» «Siete.» and
  «Mávapepa rehecha?» «Mitãnguérape.»
- The week test's question 18 (a1u05t.18), which is heard: «Che rajy, mba'éichapa reiko?» («Mi hija, ¿cómo andás?»),
  a father to his daughter when he comes home at night. It was written «Mba'éichapa reiko, che rajy?»; the address
  was put first on 13 December because the synthetic voice says *rajy* at the end of a question as «raje»
  (`sound/VOICE.md`, «13 December: the week tests' heard questions»). The corpus has neither order whole (one line
  closes on such an address, «…, che ra'y.»). Is the address before the greeting natural? With a person's recording
  the line can go back to the order it had.

### Notes that rest on inference

- The note of akay'u: «De la familia de ka'ay, «mate» (unidad 1): lleva la misma y, «agua».» No source gives the
  parts of kay'u (the dictionary lists it whole). If they are wrong, that sentence must go.
- Syllables written by the course's rules, not from a source: u-PÉI (two syllables, the é and the i said together),
  a-ra-mbo-sa, a-he-ndu, a-ñe-no, a-py-tu-'u, mo-Õ, o-Ĩ, pe-te-Ĩ, ku-ña-ta-Ĩ, mo-KÕI, oi-KO, a-ra-vo-'I, mo-mby-RY,
  u-PÉ-pe, a-ra-ka-'É-pa, a-sa-je-py-TE, py-ha-re-py-TE. None is printed for akay'u.
- The note of amomaitei puts the stress on the last i (from spellings like omomaiteívo, 46 lines against 1). The note
  of ahecha describes ch as «más bien sh» and says that speech has «Ahecha che sy» without -pe (no item tests it).

### Pedagogy and keys

- The bare verb read as past. The compare of day 2 glosses «Ko pyhareve arambosa ógape.» as «Esta mañana desayuné en
  casa.», and the reading of day 5 («Ko ka'aru aipytyvõ che membykuérape. Upéi ahenói che jarýipe, Ka'akupépe.») could
  be read as a plan; its reasons retell it in the present. Is that natural without kuri?
- The part of the day with -pe (pyharevépe, pyharépe, ka'arúpe: well attested) is never a wrong option; the lessons
  teach the bare word.
- Day 5's second point promises, with no unit named, that «me» and «te» with ver, llamar, ayudar and saludar «se
  dicen de otra manera: eso queda para más adelante» (rohecha and chepytyvõ are not shown).
- The reading of day 3 («¿A qué hora es la escuela?») can be answered from memory: an example, a compare row and a
  build of the same day say that Ana goes to school at 7:00.
- a1u05d6.e2 and a1u05t.14 offer the same four options (chéve, ndéve, ichupe, chépe).
- In day 6's sound step the pair oiko · oĩ stands where the plan had mokõi · moõ, so oiko is in two pairs of that
  step.

## A1 units 6 to 8, before they were written

Two sound foci of the syllabus (`content/levels.json`) were changed on 13 December 2026, before any lesson of these
units was written, because the course's synthetic voice cannot say the words they named. A native teacher may prefer
the first wording; the lessons can go back to it when a person records the course.

- Unit 7 day 2 was «La l: kílo, ovale». The voice has no l but the one of *ovale*: *kílo* is heard «kino» or «kiro» in
  every take, *limõ* «nimo». It is now «Repaso: la v escribe la b y la v: sevói, ovale»: the day's words carry it, and
  it is the twin of day 1 («La s escribe la z y la c: asuka, sevói»). *kílo* stays a word of the day, without audio.
  So the l is taught nowhere in A1 as a sound of its own: is that a loss a teacher would mend, and on which day?
- Unit 6 day 5 was «La g, suave también al empezar: guasu, guata». Said alone, *guata* is heard «guasa» in twelve takes
  of twelve, while *aguata* and *jaguata* are said right. It is now «La g, suave también al empezar: guasu, gueteri»,
  with the day's own new word.

## A1 unit 6, «Ayer y mañana»

Written on 21 December 2026 from the plan of units 6 to 8 (`notes/PLAN-a1-u06-u08.md`): five days, a review day and a
week test (92 items: 73 to choose and 19 to build). Two writers wrote it (days 1 to 3; days 4 and 5, the review day
and the test), two checkers read it, and a fixer decided their 22 issues. A solver who never saw the answers then
agreed with the key on all 92 items: sure of 91, «fairly» sure of one (a1u06d6.e2), with a note on 15. One item was
changed after that, on the last reading (a1u06d3.e3), and has not been solved blind since; both are under «Forms made
by rule». That checks the items against the lessons, not the lessons against speech. The plan counted every form of
its own in the texts at hand (the press, Common Voice, Jojajovai, the SPL corpus and Apertium's dictionary) and had
each of its lines that is said tried in the synthetic voice. What it left for a native teacher (its section 6) is here
with the place where each thing now stands, beside what the writing added: forms by rule, composed sentences, and
choices a teacher should see. Unit 6 has not been read against units 1 to 5 by an auditor.

### Settle first

1. **-ta beside a moment that is still to come.** The unit tells a plan with -ta («Ko'ẽrõ aháta Paraguaýpe.»,
   a1u06d3.p1.x1) and says that the bare verb is right too («Ko jueves aha távape.», unit 5's sentence, in a row of
   a1u06d1.p1): the rows say «suele llevar -ta», the explanations say what -ta does and not that it is needed, and no
   item offers the bare verb as a wrong answer beside the -ta form. The plain «no» is a wrong answer once, where no
   moment is named and the Spanish says «no voy a ir» (a1u06d4.c1: Ndahái against Ndahamo'ãi). By the plan's count 74
   of 120 short lines with ko'ẽrõ have a verb in -ta. Is that how a teacher would tell it?
2. **-pa after -ta.** Day 1 says «Con -ta el orden es uno solo: primero -ta, pegada al verbo, y -pa al final» (the
   mistake of a1u06d1.p2, «Rehópata távape?»). a1u06d1.d3 offers Rehópata as wrong, and two builds of four pieces ask
   the order: a1u06d5.d6 (re, ju, ta, pa) and a1u06t.14 (re, ho, ta, pa), whose explanation says that Rehópata «no se
   dice». The texts have a verb with -ta and then -pa in some ten lines (rehótapa 1, rejútapa 1, ohótapa 1) and no
   Rehópata. But Guarani has another -pa, «todo, del todo» (ohopa, 9 lines), and that one goes before -ta
   (amboja'opáta, 1 line; Jajotopáta, in day 1's comparison, has the pa of its root). With re- the texts have no word
   in -páta. Is «Rehópata» simply wrong to the ear, or would it be heard as something else?
3. **Two right ways for what is over, and the hour of the scene.** The bare verb with a moment that has passed («Ko
   pyhareve amba'apo ógape.», «Kuehe aha távape.») and the verb with kuri («Ahákuri távape.») are both taught as
   right, and no item sets one against the other. What is asked is kuri, or the bare verb, against -ta, about a
   morning or an afternoon of the same day, and what makes that moment past is a stage direction that says it is night
   («Es de noche», «Lunes a la noche», «Son las diez de la noche»): it opens nine items of day 2 (a1u06d2.c1, .d1, .d3
   to .d6, .e1 to .e3), a1u06t.8, a1u06t.9 and the heard a1u06t.19. The solver noted that the answer hangs on it. Does
   a speaker say ko pyhareve at night for the morning that is over, and read «Ko pyhareve amba'apo kokuépe.»
   (a1u06d2.e2) as «trabajé» with no more help than the hour?
4. **kuri with «yo» and with «vos», and asking about what is over.** ahákuri, the form of the day's title, has four
   lines (a1u06d2.p1.x0; the key of a1u06d2.d1, a1u06d2.e3 and a1u06t.19); ajapókuri and akarúkuri have none and are
   not used. With «vos» the texts have five lines with kuri by the plan's count and none of rejapókuri, rehókuri or
   rejúkuri, so the unit asks with the bare verb alone («Mba'épa rejapo ko pyhareve?», a1u06d2.p2.x0 and the listening
   of day 2; «Moõpa reho ko pyhareve?», a1u06t.19), and a row of a1u06d2.p2 says so: «Para preguntarle a alguien qué
   hizo, usá el verbo solo y decí el momento». Is «Mba'épa rejapókuri?» said as readily? And is «Og̃uahẽpa nde ru?»
   the way to ask whether someone has arrived (a1u06d2.p1.x4, a1u06d2.e1, and «Og̃uahẽpa Santiago?» in the chat of
   a1u06t.15 to 17)? og̃uahẽpa has no line.
5. **kuri joined or apart.** The unit joins it (ahákuri) and tells the learner once, in the note of the mistake of
   a1u06d2.p1: «También vas a ver kuri escrito aparte, aha kuri: las dos formas se usan.» No item refuses the spelling
   apart. In the texts kuri is joined to the word before it in 1,155 lines and stands apart in 197, most of them from
   the press and the SPL; «aha kuri» itself has no line. Is that a fair thing to tell, and which would a teacher
   write?
6. **Araka'épa with -ta.** Day 3 says «podés usar Araka'épa y el verbo con -ta» for asking when something will happen
   (a row of a1u06d3.p2, its examples x0 and x4, a1u06d3.d4 and the build a1u06d3.e3). The plan's row gave it as the
   way to ask; unit 5 day 4 asked «Araka'épa og̃uahẽ nde ru?» with the bare verb, and both stand. In the texts 7 of
   the 12 lines with Araka'épa have -ta. Is the bare verb as good for a plan?
7. **távape in Spanish.** Unit 6 says «al pueblo» throughout; unit 5 said «al centro» for the same sentences, and the
   list of unit 2 has «en el pueblo, en la ciudad». The parts of the unit's first example (a1u06d1.p1.x0) now give «al
   pueblo, al centro», as unit 5's parts do. One word for all units is still to choose.
8. **ko'ẽrõ and pyhareve.** The mistake of a1u06d3.p1 is «Pyhareve aháta Paraguaýpe.» for «mañana voy a ir a
   Asunción», and the lesson says that it is good Guarani for «a la mañana voy a ir a Asunción». Pyhareve is a wrong
   answer for «mañana» in a1u06d3.c1 and a1u06t.10, and the review day's comparison sets the two side by side. Said in
   the afternoon, would a speaker hear in «Pyhareve aháta» the morning that comes, that is, tomorrow? Then it is less
   wrong than the items make it.
9. **«Hoy» and «ahora».** The card of ko árape says «No es ko'ág̃a, que es «ahora» (unidad 3).» (the plan's ruling
   1.4). Of the 161 lines with ko'ág̃a that have a Spanish side, 22 have «hoy» and 34 «ahora». Ko'ág̃a was a wrong
   option for «hoy» in a1u06d6.d2 and is none now: «Ko'ág̃a che ru oĩ Paraguaýpe» holds whenever «hoy mi papá está en
   Asunción» does. Is the card's «No es ko'ág̃a» too strong?
10. **ange, and the night that is over.** ange is taught only inside ange pyhare, «anoche», as one piece (the card of
    day 3, a1u06d3.p2.x1, a1u06d3.d3, a1u06d3.e2, a1u06d6.c1, a1u06d6.e1, a1u06t.11). The dictionary gives ange alone
    as «hoy, ahora, recién, hace poco»; «ange pyhareve» and «ange ka'aru» have no line and are never shown, right or
    wrong. ange pyhare has 35 lines and kuehe pyhare 4: is the second the same thing? No item or note has it.
11. **A day and a moment.** The rows of a1u06d3.p2 give «Primero el día y después el momento» with ko'ẽrõ pyhareve (9
    lines), kuehe ka'aru (12) and kuehe pyhareve (3). A learner will go on to «ko'ẽrõ ka'aru» (no line) and «ko'ẽrõ
    pyhare» (1 line), which the unit does not show. Are they said?
12. **The «no» of what will not happen** (day 4). The unit says «Para decir que NO vas a hacer algo no se usa -ta» and
    that ndahatái «no se dice» (the plan's ruling 1.3), and offers ndahatái, ndohotái and ndojapotái as wrong
    (a1u06d4.d1, a1u06d4.d2, a1u06d4.e1, a1u06d6.d3, a1u06t.12). The texts have mo'ã inside the «no» in 144 lines and
    -ta inside it in none; 49 lines, all from one newspaper, write mo'ãi apart, which no item refuses. Is ndahatái
    wrong to the ear? No «vos» form is shown, because nderehomo'ãi has no line: is that the form? And a row of
    a1u06d4.p2, in the writer's wording, says «Ndaikatumo'ãi no cambia con la persona: también es «no se va a poder»».
13. **araka'eve, mba'eve and avei with a negated verb** (day 4). The row says that araka'eve and mba'eve go with the
    negated verb («Araka'eve ndahamo'ãi upépe.», a1u06d4.p1.x2 and a1u06d4.k1; cv has «araka'eve ndahamo'ãi nendive»),
    and the note of avei that with a negated verb it is «tampoco» («Ndaikatúi avei», 1 line; the listening of day 4
    says «Ko jueves ndaikatumo'ãi avei.»). Is that how it is said?
14. **Two verbs side by side** (day 5). «Aháta ajogua so'o.»: each verb with its person, nothing between them, -ta on
    the first only. The texts have some twenty lines with -ta on a verb of going and a second verb of the same person
    («Aháta ajahu.», «Ohóta opirakutu.», «Ag̃ave rohóta ropurahéi chupe.»), and none with -ta on both. Where the thing
    bought may go is not taught: the two builds (a1u06d5.d5, a1u06d5.e3) keep it in the fixed text, because the texts
    also put an object before its verb. The invitation «Jaha jaguata!» has no line (a1u06d5.p2.x1, the day's
    comparison, a1u06d5.c1 and the reading of day 5): the texts have jaha with a second verb in ja- in 5 lines («jaha
    jahecha nde jarýipe») and in ña- in 4 («jaha ñasena»). Does it sound right for a walk?
15. **«Rejútapa?» and its answers** (day 5). To «Rejútapa ko'ẽrõ?» the unit answers «Ajúta.», «Jaha!» or
    «Ndaikatumo'ãi.» (a row of a1u06d5.p2, a1u06d5.d3, a1u06t.20 and the chat of a1u06t.15 to 17). Is «Aháta.» right
    too when the one who answers will go to the other's house? No item offers it. And in the review day's chat
    (a1u06d6.r1) Ana says «Ko'ẽrõ aháta ajogua távape. Rejútapa?» for «¿venís conmigo?»: is it said so, without
    chendive? rejútapa has one line («Rejútapa orendive.») and ajúta three.
16. **aha'arõ or aha'ãrõ.** The course writes aha'arõ: the card of days 1 and 6, a word to spell on both, a1u06d1.k1,
    which asks its spelling, and the build a1u06d6.e3 (aha'arõta). The texts write the root ha'ãrõ in 242 lines, 206
    of them from one newspaper, and ha'arõ in 63; aha'ãrõ has 7 lines and aha'arõ 3; Apertium's dictionary has ha'arõ
    alone. No item offers aha'ãrõ as wrong. Which does a teacher write, and should the card name the other?

### Forms made by rule

- **amopotĩta** («Upéi amopotĩta che róga», the reading of day 1, a1u06d1.r1: the plan's line, and no question asks
  it) and **Og̃uahẽpa** («Settle first», 4): no line. Is either odd to the ear?
- Regular forms with no line that stand only as wrong answers, wrong by the scene or by the person, with their meaning
  told: Ahátapa («¿voy a ir?»: a1u06d1.d3, a1u06d6.d1), Rehóta (a1u06d6.d1), Rejúta (a1u06d5.d3), ag̃uahẽkuri
  (a1u06d2.e1), jajahu (a1u06d6.d4), arambosa (a1u06d6.e2). Wrong by the person and in the texts: ajúkuri 1
  (a1u06d2.c1), ohótapa 1 (a1u06d1.d3), jajogua 1 (a1u06t.13).
- **Wrong answers that the texts have once or thrice.** The slips the plan teaches as mistakes are in a few lines:
  ajapota 1 (cv) and ahata 1 (hackaton), both wrong options of a1u06d1.e1; ko'ẽro 3 (spl, blogs, cv) and koẽrõ 1
  (abc), wrong options of a1u06d3.k1. ko'erõ (5 lines, one newspaper) is not offered. añepyru, wrong in a1u06d2.k1 for
  want of its ~, has no line, but its stem is written without the ~ in 5 lines of other words (oñepyru, ñepyrurã)
  against 1,169 with it. Are they slips to a teacher's eye too?
- Misspellings made up as wrong options, 0 lines each: ahatá, akaruta, ajutá, akarutá, Rehópata, ahaarõ, aha'aro,
  aja'arõ (day 1); ahakuri, ohokúri, rohokurí, añepirũ, anepyrũ, añepyru (day 2); ko'ero (day 3); ndahatái, ndohotái,
  ndahamo'ã, ndohomo'ã, ndoumo'ã, Ndaikatumo'ã, ndahámo'ãi (day 4); «Jaha akaru…», «Aha jakaru…», «Jaha karu…» and the
  bare roots mba'apo and karu (day 5); jarambosa, jahu, ndojapotái, kaarupytũ, ka'arupytu, ka'arupitũ (review day);
  apytata, ajoguatá, amba'apota, añemongueta, anemongeta, añemonjeta and the bare root jogua (week test).
- **rejapóta where jajapóta stood** (a1u06d3.e3). The build asked jajapóta with the pieces ja, japo and ta, and with
  ta put first those also spell tajajapo, a wish form. The texts have a wish form in taja- in 12 lines (seven of them
  after tove), none after a question word, and it does not say «vamos a hacer»; still a second order could be argued,
  so the item was changed after the blind solve. It now asks rejapóta (9 lines) with re, japo and ta, in «Araka'épa
  rejapóta chipa, Ana?» (cv has «Araka'épa rejevýta.»): the wish form of «vos» begins tere- (tereho, 15 lines), and
  tare- opens no Guarani word of the texts. Would a speaker ever ask «Araka'épa tajajapo chipa?», and is there a word
  in tare- that the texts miss?
- Thin keys, all regular: akarúta, ajevýta, apytu'úta, amba'apóta, aha'arõta, Rehótapa, Rejútapa and ndajapomo'ãi have
  one line each, rohókuri two, ahákuri four. ñarambosa (1 line) is the key of a1u06d6.e2 («Jaha ñarambosa távape!»),
  the one item the solver was only «fairly» sure of: day 5's row says «Jaha y el verbo con ja- o ña-», and its
  examples all have ja-. The reason is in earlier lessons: unit 2 day 2 says that ja- becomes ña- before a nasal root,
  with mb among its signs, and unit 5 day 2 teaches ñarambosa by name and asks it with jarambosa as a wrong answer
  (a1u05d2.e1). jarambosa has no line. Is «Jaha jarambosa» ever heard?

### Composed sentences

Made from attested pieces and not found whole. Do they sound right?

- The plan's own lines, which are what the learner repeats aloud. Of the fifty examples only «Aháta ajahu.»
  (a1u06d5.p1.x0) stands whole in the texts, beside «Jajotopáta ko pyhare.» of day 1's comparison and short turns
  («Ko'ẽrõ pyhareve.», «Ndaikatumo'ãi.», «Rejútapa?», «Ajúta.»). Every other example (a1u06d1.p1.x0 to a1u06d5.p2.x4),
  the lines of the two listenings (a1u06d2.r1, a1u06d4.r1), the four readings and the three heard questions of the
  week test (a1u06t.18 to 20) were composed by the plan from forms it counted. A teacher's ear on these comes first.
  The plan itself doubts «Oĩpa ógape?» asked of a person (the listening of day 2: «Ha Vicente? Oĩpa ógape?»; no line
  has oĩpa with ógape).
- Day 1: «Ko jueves aháta távape.», «Che aháta távape.», «Ko pyhare che sy ojapóta chipa.», «Ko pyhare akarúta nde
  rógape.», «Ko jueves Juan omba'apóta kokuépe.», «Mba'épa jajapóta ko jueves, Ana?», «Upéi ajevýta ógape.»; in the
  notes of the words «Amopotĩ che róga», «Mitãnguéra oñembosarái korapýpe», «Añemoarandu ógape», «Aha'arõ che sýpe»
  and «Ajogua kesu ha kamby» (cv has «ajogua kamby ha mbujape»).
- Day 2: «Og̃uahẽ che ru.», «Ko ka'aru che ahákuri Paraguaýpe.», «Ko pyhareve che sy ojapókuri chipa.», «Mávapa ou ko
  pyhareve, Rosa?» «Che sy oúkuri.» (no line has «mávapa ou»), «Moõpa reho ko ka'aru, Moisés?» «Aha Paraguaýpe.»,
  «Héẽ, og̃uahẽkuri ko pyhareve.», «Ko pyhareve amba'apo kokuépe.», «Ko ka'aru ahákuri che angirũ rógape.» (cv has
  «Aha peteĩ che angirũ rógape.»); in the notes «Mitã ho'a» and «Ajuhu che angirũme».
- Day 3: «Ko'ẽrõ aháta Ka'akupépe.», «Ko'ẽrõ che ru ohóta Paraguaýpe.», «Kuehe che ajapo chipa.», «Ange pyhare aha
  Paraguaýpe.», «Araka'épa oúta nde ru?», «Ko'ẽrõ apytu'úta ógape.», «Kuehe ka'aru aha távape.», «Che ru oúta
  ko'ẽrõ.», «Ange pyhare che sy oúkuri.», «Araka'épa rejapóta chipa, Ana?»; in the notes «Pyharevete apu'ã» and
  «Akóinte apu'ã pyharevete». Two mixes are offered as wrong in a1u06d3.e1, as the plan names them: «Che ru oúta
  kuehe.» and «Che ru oúkuri ko'ẽrõ.» Would a speaker take the first as «iba a venir ayer»?
- Day 4: «Ko'ẽrõ che ndahamo'ãi távape. Amba'apóta.», «Ko jueves che ru ndohomo'ãi Paraguaýpe.», «Rehótapa Ka'akupépe
  ko jueves, Ana?» «Ndaikatumo'ãi. Amba'apóta.», «Ko pyhare ndajapomo'ãi chipa.», «Che jarýi ndoumo'ãi ko jueves.»,
  «Rehótapa Ypakaraípe ko'ẽrõ, Ana?» «Nahániri, ndahamo'ãi. Apytáta ógape.», «Ko jueves che sy ndoumo'ãi.», «Ko'ẽrõ
  okýta. Juan ndohomo'ãi kokuépe.» (okýta has one line), «Ndajapomo'ãi mba'eve.»; in the notes «Oky: upévare apyta
  ógape», «Ndaipóri arai» and «Ára vai: ama ha yvytu», which stays close to a newspaper's «Ara vai, ama ha yvytu hatã
  rire».
- Day 5: «Ko jueves aháta amba'apo Paraguaýpe.», «Ko pyhare jaháta jakaru távape.», «Jaha jajapo chipa!», «Ko ka'aru
  aháta ajogua kesu.», «Ko jueves ajapóta chipa. Rejútapa, Rosa?», «Ko jueves che sy oúta okaru che rógape.», «Jaha
  jakaru che rógape!», «Ko'ẽrõ jaháta jajapo chipa.»; in the notes «Aike ha aguapy» and «Che sy omba'apo gueteri».
  Three keys pair verbs that the plan does not list for day 5's points: «jaháta jajapo» (a1u06d5.e3), «ohóta ojahu»
  (a1u06d6.d4) and «Jaha ñarambosa» (a1u06d6.e2). None has a line; neither have the plan's own «jaháta jaguata»,
  «jaháta jakaru» and «oúta okaru».
- Review day: «Ko pyhare apytu'úta ógape.», «Rehótapa mbo'ehaópe ko'ẽrõ, Rosa?» «Aháta.», «Ko árape che ru oĩ
  Paraguaýpe.» (and, told in a reason as «anoche mi papá estuvo en Asunción», «Ange pyhare che ru oĩ Paraguaýpe»),
  «Ko'ẽrõ che sy ndojapomo'ãi chipa.», «Ko ka'aru mitãnguéra ohóta ojahu ysyrýpe.», «Kuehe ore rohókuri Ypakaraípe.»,
  «Ko pyhare ndahamo'ãi nde rógape, Rosa.», «Ange pyhare aha távape, akaru ha ajevy ógape.», «Jaha ñarambosa távape!»,
  «Ko ka'aru aha'arõta che sýpe távape.»; the comparison's «Ko jueves aháta Paraguaýpe.» and «Ko jueves ndahamo'ãi
  Paraguaýpe.», «Ko'ẽrõ amba'apóta ógape.» and «Pyhareve amba'apóta ógape.», «Ange pyhare akaru távape.» and «Ko
  pyhare akarúta távape.»; the reading's «Ko'ẽrõ aháta ajogua távape.»
- Week test: «Che ajogua távape.» (1), «Kuehe aha Ka'akupépe.» (3), «Che ru oúkuri ko ka'aru.» (8), «Ko pyhareve
  amba'apo mbo'ehaópe.» (9; cv has «che amba'apo mbo'ehaópe»), «Ko'ẽrõ aháta Ypakaraípe.» (10), «Ange pyhare aha che
  jarýi rógape.» (11; cv has «Aha che jarýi rógape.»), «Ko'ẽrõ ndahamo'ãi mbo'ehaópe.» (12), «Ko ka'aru aháta ajogua
  peteĩ aranduka.» (13), «Rehótapa kokuépe ko'ẽrõ, Juan?» (14), and the chat of 15 to 17: «Og̃uahẽpa Santiago?», «Héẽ,
  che ru og̃uahẽkuri kuehe.», «Ko sábado aháta ajogua mandi'o ha kesu.», «Ha ko domingo?», «Jakarúta che rógape.»,
  «Che ramói ndoumo'ãi: hasy.»

### Notes that rest on inference

- Glosses of parts, in the cards: mo- as «hacer» (amopotĩ, «hago limpio»); -rõ as «cuando» (ko'ẽrõ, «cuando
  amanezca»); -ete as «bien, muy», with the sentence «Las dos e se juntan en una.» (pyharevete); -ve as «el de
  mba'eve» (araka'eve); je- as «la acción de» (jeguata); mo'ã as «futuro del no». The note of añemoarandu says
  «Adentro está arandu, «saber»: el mismo de aranduka». The parts of ndaikatumo'ãi are nda- + ikatu + mo'ã + -i, as
  unit 3 gave ndaikatúi (the plan's table says nd-).
- Glosses that the plan asks a teacher to confirm, and where they stand: pyharevete, «bien temprano, de madrugada»
  (the card of day 3; 11 lines); ka'arupytũ, «a la tardecita, al anochecer» (the card of days 3 and 6, a1u06d6.k1; 12
  lines); so'o mbichy, «asado» (the card of day 5, a1u06d5.p1.x4, a1u06d5.p2.x4 and the readings of days 5 and 6; 5
  lines, all from one newspaper); vy'a guasu, «fiesta» (the card of day 5, in no sentence; 34 lines, 29 from one
  newspaper); opa, «se termina, se acaba», with Opáma, «ya se acabó» (the card of day 2; opáma has 7 lines).
- «Ko'ẽrõ peve: hasta mañana, para despedirte.» (the note of peve, day 5). The texts have ko'ẽrõ peve in 5 lines, each
  for something that lasts until tomorrow. Is it said as a farewell?
- The note of amaña sets it against ahecha: «Es mirar con atención.» The dictionary gives maña as «mirar, vigilar».
- Stress and syllables written by the course's rules, not from a source: a-jo-HÉI, a-ñe-mbo-sa-RÁI, a-mo-mbe-'u,
  a-ha-SA, a-ñe-mo-nge-TA, a-ñe-py-RŨ, a-KÓI-nte, kua-ra-HY, y-vy-TU, gua-SU, a-gua-PY; kuehe strong on its last e
  (its card); ko'ẽrõ with the stress on ẽ (the sound step of day 3: «-rõ no se lleva el acento: el golpe sigue en ẽ,
  como en ko'ẽ»; the plan's claim, from spelling and not from a speaker heard; no item asks it). And «güeteri»,
  «güive» for the u that sounds after g.
- A reason of a1u06d2.d2 says «En guaraní la tilde nunca se escribe en la última vocal».
- The row on ko árape (day 3) says «El verbo va solo, con -ta o con kuri, según lo que cuentes»: the plan's fence
  turned into a statement. No example shows ko árape with -ta or with kuri, and no item asks the verb after it.
- ho'a is given whole: «Empieza con ho-, no con o-: aprendela así, entera.»
- Two notes of mistakes, both from the plan. a1u06d2.p2 says «cuando contás varias cosas, kuri en cada verbo pesa:
  dicho el momento, los verbos van solos», and its last example answers «Ahákuri távape. Ajogua chipa.» a1u06d5.p1
  says «aháta ajogua es ir de verdad a algún lado, a comprar. Si no vas a ningún lado, «voy a comprar» es ajoguáta».
  Does a speaker hear both so?

### Pedagogy and keys

- Word builds. The pieces carry no accent (a, karu, ta); after the answer the screen shows the whole word with its
  accent (akarúta) and says why. The solver noted it on each of the ten builds whose word takes an accent (a1u06d1.d5,
  .d6, .e3, a1u06d2.d5, .e3, a1u06d3.d5, .e3, a1u06d5.d6, a1u06d6.d5, a1u06t.14). It has been the course's way since
  unit 1. So in no build does the learner place the accent, which is the week's first sound point; what asks for it is
  the items that show four words and ask which one is well written (a1u06d1.d2, a1u06d1.e1, a1u06d2.d2, a1u06d4.d2,
  a1u06t.7).
- The listening of day 2 asked where Moisés went, as the plan advised; its first exchange is the day's own dialogue
  and the answer was the day's mission. It now asks where Vicente went, which only the fourth line tells («Nahániri.
  Ohókuri Paraguaýpe.»), so the narrator's two lines are new.
- The reading of day 3: the line that answers, «Ko'ẽrõ pyhareve aháta távape.», is the day's example a1u06d3.p2.x3
  word for word (the plan's passage), and the words check of the same day says in Spanish that Juan goes to the pueblo
  «mañana». The four options now hold a day and a moment each, so the passage is needed to tell «mañana a la mañana»
  from «mañana a la noche».
- The week test. Items 4, 5 and 6 use the example of the word's own card. Items 9, 10 and 11 were the lessons' own
  sentences, as the plan words them; each now has another place (mbo'ehaópe, Ypakaraípe, che jarýi rógape, said by
  Ana, whose grandmother it is), with the plan's key and wrong options. Item 8 asks another sentence than the plan's,
  which is a1u06d2.c1; item 12 shares three of its four options with a1u06d4.d1 and with a1u06d4.e1; the heard line of
  item 20 is day 5's mission, and its right answer is the longest of the three (the plan's). The eight grammar
  questions leave out day 4 point 2 and day 5 point 2, which the review day asks.
- Builds of two tiles, which are a coin toss: a1u06d2.d6 (mávapa, ou), a1u06d3.d6 (kuehe, ka'aru), a1u06d5.d5 (aháta,
  ajogua), a1u06d5.e3 (jaháta, jajapo). In the two of day 5 the time word and the thing bought or made stay in the
  fixed text.
- a1u06d6.d2 and a1u06t.10 share three options (Ko'ẽrõ, Kuehe, Ange pyhare), with another key and another sentence.
- Day 5's message was written «al grupo de la familia» (the plan's scene), but it asks «Rejútapa?», of one person, and
  invites with «jaha jaguata». It is now a message to Moisés, whom a1u06d5.d3 has Ana invite to her house; in the week
  test she invites Vicente for the same Sunday. Rosa is in that asado in two examples of day 5 and out of it in the
  review day's chat («rojapo»): each text is read alone.

## A1 unit 7, «En el mercado y en la mesa»

Written on 27 December 2026 from the plan of units 6 to 8 (`notes/PLAN-a1-u06-u08.md`): five days, a review day and a
week test (92 items: 74 to choose and 18 to build). Two writers wrote it (days 1 to 3; days 4 and 5, the review day
and the test), two checkers read it, and a fixer decided their 17 issues: sixteen were taken and one was not (the week
test's question on day 4 point 2, under «Pedagogy and keys»). A solver who never saw the answers then agreed with the
key on all 92 items and was sure of each, with a note on eleven. Eight items were changed after that and have not been
solved blind since: the one who changed them answered them again from the questions alone. Six of them are under
«Settle first», 12, and the other two under «Pedagogy and keys». That checks the items against the lessons, not the
lessons against speech. The plan counted every form of its own in the texts at hand (the press, Common Voice,
Jojajovai, the SPL corpus and Apertium's dictionary) and had each of its lines that is said tried in the synthetic
voice. What it left for a native teacher (its section 6) is here with the place where each thing now stands, beside
what the writing, the checking and the blind solve added: forms by rule, composed sentences, and choices a teacher
should see. The figures are lines of those texts. Unit 7 has not been read against units 1 to 6 by an auditor.

### Settle first

1. **How a price is asked and said** (day 2). The seller says the Spanish number alone, and «Diez mil.» is the only
   price of the unit: a row of a1u07d2.p2, its example a1u07d2.p2.x4, a1u07d2.e2 and the listening of day 2. The note
   of that point's mistake says «el número en castellano del vendedor no es pasarse al castellano. La charla sigue en
   guaraní». No everyday line of the texts says a price. The question is «Mboýpa ovale ko kesu?» (cv has it with the
   thing and without, one line each; «Mboýpiko…» has one), and a1u07d2.c1 asks it alone. Is this how it goes at a
   stall, and does anything follow the number?
2. **«Barato» and «no tengo plata»** (day 2). Ndahepýi has one line, a newspaper's, and ndahepýiva three; the
   dictionary gives ndahepýi and hepy'íva for «barato». The unit says «Así se dice también «barato»» (a row of
   a1u07d2.p2 and the explanation of a1u07d2.e3), and a1u07d2.e2 asks Ndahepýi by the scene «El precio le parece
   barato». It is also the key of a1u07d2.d4 and the word of the build a1u07d2.e3. Is it the everyday word? «Ndarekói
   viru.» (a1u07d2.p2.x3 and the note of the card viru) is made by rule: ndarekói has 12 lines, none with viru, and
   the texts have nda'orevirúi once («nunca tuvimos fondos»). No item asks it. Which does one say? The same card says
   «En la calle también se dice pláta» (6 lines).
3. **hepy and its «no»** (day 2). A row of a1u07d2.p2 says «hepy, «caro» y también «es caro», sin ha'e. No lleva i-
   delante: ya empieza con su h, como hasy (unidad 3)», and the note of the mistake, whose bad form is «Ndaha'éi
   hepy.», says «Una cualidad se niega ella misma». Offered as wrong, with no line each: ihepy and «ha'e hepy»
   (a1u07d2.d2); «ndaha'éi hepy», ndahepy and nahepýi (a1u07d2.d4). hepy has 6 lines. Does no speaker say «ihepy»? Is
   «Ndaha'éi hepy» heard as «no es que sea caro»? Row 3 says that -eterei «es de la familia del -iterei de
   chekane'õiterei» and does not say when each is used (hepyeterei has 4 lines, hepyete 1); the build a1u07d2.d6 gives
   the pieces hepy and eterei.
4. **A number, kílo and the thing** (day 2). «Con una medida como kílo no hay «de»: el número, kílo y la cosa, uno
   detrás del otro» (a row of a1u07d2.p1, whose bad form is «peteĩ kílo so'ógui»). The texts write kilo without its
   accent in 27 lines, all of one newspaper, and kílo in one («mbohapy kílo chipa»); wherever they tell how much of a
   thing, the number stands first and the thing last. Offered as wrong, with no line each: so'ógui, so'ópe and
   so'okuéra after «peteĩ kílo» (a1u07d2.d1); «Aipota kílo mokõi pira.», «Aipota mokõi pira kílo.» and «Aipota mokõi
   kílo pirakuéra.» (a1u07d2.e1); «peteĩ kílo kesúgui», «peteĩ kesu kílo» and «peteĩ kílo kesúpe» (a1u07t.9). The
   order with the thing first («pira mokõi kílo») has no line either, and it was not offered as wrong because nothing
   rules it out. But the review day's build a1u07d6.d5 has the thing as a loose piece (mbohapy, kílo, asuka), so a
   learner can build «Aipota asuka mbohapy kílo.» and is told it is wrong. Is that order said? If it is, asuka belongs
   in the fixed text of that build. And in a1u07d2.d2 Rosa asks the price of «un chancho» («Pe kure hepy.»): pork as
   meat would be kure ro'o, which the unit does not write.
5. **«Oĩ.» as a yes, and what stands around «no hay»** (day 1). To «Oĩpa…?» the unit answers with the bare «Oĩ.»: the
   plan's dialogue (a1u07d1.p1.x4), a row of a1u07d1.p1 («Para decir que sí alcanza el mismo oĩ, sin -pa»), the key of
   a1u07d1.e2 and a line of the reading of day 1. Oĩpa has 16 lines and no line has Oĩ alone as a sentence. Does one
   answer so? «Noĩi» has no line: it is the bad form of a1u07d1.p2 and a wrong option of a1u07d1.d2 and a1u07t.8. The
   note says «Para una persona que no está, en el habla también se oye ndaipóri, y escrito vas a ver noĩri: acá no te
   pedimos ninguna de las dos» (noĩri has 2 lines and noĩrĩ 20, the twenty in one newspaper), and no item offers or
   refuses either. The solver took «Noĩi» for noĩri misspelt and holds that noĩri is said for «no hay» as well as for
   «no está». In the lines of noĩri and noĩrĩ (36 with the longer forms noĩriva, noĩriha and noĩrĩgui) somebody is
   absent («estuvieron ausentes», «no participó») or something named is not in a state («no está disponible», «no
   estaba autorizado», «no estaba previsto», «no está de acuerdo»). None says that there is none of a thing: the
   nearest is «200.000 mitã noîrî gueteri pe vaso de leche», «200.000 niños no tendrían su vaso de leche», and one
   line has the two words, each in its place: «Ndaipóri temimbo'e iguýpe ha ndaipóri ñembyasy temimbo'ére, noîrîgui
   iguýpe hikuái.» Is noĩri heard at a stall for what there is none of? If it is, «Noĩi» stands too near a good form
   to be offered as wrong. Opáma (7 lines, none of them an answer to «Oĩpa…?») is the key of a1u07d1.d4 and the word
   of the build a1u07d1.d6, each with «se acabó» in its scene, and Teresa's answer in the chat of a1u07t.15 to 17;
   Opáma is never a wrong option where Ndaipóri is the key, nor Ndaipóri where Opáma is. a1u07d1.d3 offers oĩkuéra (no
   line) and ha'ekuéra as wrong for «están». In a1u07d1.e1 the wrong options heta and avei are told as good Guarani
   that says something else («Con heta diría «no hay mucho», y con avei, «tampoco hay»»; «ndaipóri avei» has one line
   and «ndaipóri heta» none). Are they heard so?
6. **ko and pe at the stall** (day 2). A row of a1u07d2.p1 says «ko, lo que tenés cerca; pe, lo que está cerca de
   quien te escucha», and a1u07d2.d3 asks pe for the bread that the seller has in his hand and refuses ko («El pan lo
   tiene el vendedor, el que escucha»). In the listening of the same day Rosa calls one fish «pe pira» in her first
   line and «ko pira» in her second («Mboýpa ovale pe pira?», then «Ko pira hepyeterei!»), and the seller says «Ko
   pira ituicha.» They are the plan's lines, as the voice tried them, and the question does not turn on them. Would a
   buyer at the stall say ko for what the seller holds? If she would, a1u07d2.d3 refuses a good answer; if she would
   not, Rosa's second line should be «Pe pira hepyeterei!», which the voice has not tried. The solver marked the same
   change from pe to ko.
7. **-se and the written accent** (day 3). The day teaches «-se sí se lleva el acento: ahaSE. Como la sílaba fuerte es
   la última, no se escribe tilde» and, with the «no», «ndahaSÉi». One newspaper keeps the root's accent before -se
   (oikése, oúse, he'íse, omba'apóse: 36 forms written 41 times, 40 of them in that newspaper), where the other
   sources write the word without it. a1u07d3.d1 offered that spelling as wrong («ajoguáse»); it now offers a hyphen
   («ajogua-se», which no line has), and the plan's ruling 1.13 fences the newspaper's spelling. Which does a teacher
   write, and is the root's stress still heard before -se? Offered as wrong, with no line each: ahasé, «ajogua-se» and
   «ajeroky se» (a1u07d3.d1); ohase (a1u07d3.d2); ndahasei, ndaikuaase and ndojapósei (a1u07d3.d3); ndahase, ndohosei
   and ndaikuaásei (a1u07t.11); and the bad form «Ndahasei távape.» of a1u07d3.p2. «ahasé» marks the stress the day
   teaches and is wrong only by the rule that a last vowel takes no written accent. With the «no» the texts write -séi
   60 times (46 forms); that newspaper writes both accents twice (ndoikuaáséi, nde'íséi) and one line of another
   source has none (nde'isei).
8. **aipota with a verb, and the thin forms of -se** (day 3). The mistake of a1u07d3.p1 is «Aipota aha távape.», and
   «Aipota ajogua ao.» (a1u07d3.e1) and «aipota aha» (a1u07t.10) are wrong options; the explanations say «Aipota va
   con una cosa, no con otro verbo» and ««aipota aha» no se dice». No line has aipota with a second verb of the same
   person (a few have it with a verb of another person, «quiero que…»), but mixed speech may. Would a teacher call it
   wrong? The forms asked have few lines: ahase 2, ajapose 2, ajoguase 1, rejapose 1 («Añetehápepa rejapose ko
   mba'e?»), ohose 1, ndahaséi 1, ndohoséi 1, ndojaposéi 1. «Mba'épa rejapose?» has none; it is in three of the plan's
   lines (a1u07d3.p1.x4, a1u07d3.p2.x0, the reading of day 3), in a1u07d3.d4 and in the review day's mission. Row 4 of
   a1u07d3.p2 reads «Ndahaséi amba'apo.», a line of cv, as two verbs side by side: «Si no querés ir a hacer algo, el
   segundo verbo va al lado, con su misma persona, como en aháta ajogua (unidad 6)».
9. **ndive apart and joined** (day 4). The unit writes ndive apart after a noun, a name or máva, and joined with che,
   nde, ha'e and ore (chendive 14 lines, nendive 19, hendive 126, orendive 13). The only spellings it offers as wrong
   are «che ndive» (the bad form of a1u07d4.p2, «Rejútapa che ndive?», and a1u07t.13), «nde ndive» (a1u07d4.d3,
   a1u07d6.d3, a1u07t.13) and «ha'e ndive» (a1u07d4.d4, a1u07t.13): no line has any of them. «ore ndive» (2 lines),
   «ne ndive» (1) and «ñande ndive» (1) are in the texts and are neither offered nor refused. Would a teacher mark
   «che ndive» wrong in a pupil's writing? Three rows are the writer's own: «Con un nombre va igual, y sin guion:
   ndive es una palabra, no un final como -pe» (a1u07d4.e2 has «Añemongeta Vicente-pe.» as a wrong option, told as «a
   Vicente»); «Con dos personas alcanza un solo ndive, al final del grupo» («che ru ha che sy ndive» has one line; the
   build a1u07d6.d6 asks for it); and, for nendive, «delante de una palabra nasal nde pierde la d, como en ne memby
   (unidad 4)». The card of hendive says «Con varios: hendivekuéra, «con ellos»» (60 lines).
10. **«Máva ndivépa?»** (day 4). The texts write ndivepa without an accent (6 lines; ndivépa none), and so did the
    unit until 27 December 2026. It writes «ndivépa» now, by the course's own rule: the mistake of a1u01d5.p2
    («Ikatupa aike?») and a row of a1u03d5.p2 say that -pa does not take the stress, which stays in the root, «y
    como esa vocal ya no es la última de la palabra, se escribe la tilde» (ikatúpa). The solver expected a learner
    fresh from re'usépa and Itauguápe to ask, and one who followed the rule wrote a word the unit did not have. The
    texts have pevépa with the accent (7 lines) and rehepa without (12). A row of a1u07d4.p2, the card and the build
    a1u07d4.d6 now say why the tilde is written; the phrase is also in two examples of that point, in the listening
    of day 4 and in the heard line of a1u07t.19. Which does a teacher write? If it is «ndivepa», the accent comes
    out of those places and the three notes with it. «Máva ndivépa ha'e oiko?» is a line of cv but for that accent
    (a1u07d4.p2.x3 and the build a1u07d4.d6). «Máva ndivépa reiko?» (a1u07d4.p2.x4) and «Máva ndivépa oiko Tania?»
    (the heard line of a1u07t.19) are made on it by rule, and neither is the answer of an item.
11. **«Solo, sola»** (day 4). ha'eño is glossed «solo, sola (él, ella)» (31 lines), and its note says «Para «yo» se
    dice che año: Aiko che año, «vivo solo» o «vivo sola»». che año has 3 lines («aime che año», «aiko porãiterei niko
    che año»), none of them «Aiko che año»; the note's other sentence is «Che jarýi opyta ha'eño» (opyta ha'eño has 8
    lines). No question asks either, and ha'eño is a word to spell. Is «Aiko che año» what one says?
12. **karu with a food** (day 5). A row of a1u07d5.p1 says «Akaru (unidad 2) es comer sin decir qué. Ha'u pide la
    cosa», and the comparisons of the day and of the review day set «Akaru ógape.» beside «Ha'u chipa ógape.», and
    «Akaru che sy ndive.» beside «Ha'u mbeju che sy ndive.». The plan found no line with akaru and a food after it,
    and that holds for akaru (7 lines; one has «akaru yvy rehe», «estoy comiendo arena»). But okaru takes a thing,
    with nothing between, in four lines («okaru jopara ha matambre rykue» in one newspaper; «Okaru ka'a.», «Okaru
    vícho ha yso.» and, where the thing is asked, «Oporandu mitã'ikúerape mba'épa okaru hikuái.» in cv), six more
    lines of the verb have the thing with rehe or -re («okaru yva rehe»), and Apertium's dictionary marks karu,
    «comer», as a verb that takes an object. Until the blind solve the note of the mistake of a1u07d5.p1 said «akaru
    no lleva la cosa detrás», and five items refused the verb with a food after it: Akaru (a1u07d5.c1, a1u07t.14),
    okaru (a1u07d5.d1), «Jakaru chipa guasu!» (a1u07d5.e1) and «Akaruse sópa.» (a1u07d5.e2). The solver chose the key
    in all five and wrote that the refused answer is unusual, not impossible. Now no item offers karu with a food. The
    note says «cuando decís qué comés o qué tomás, el verbo es ha'u: akaru queda para comer sin decir qué». a1u07d5.c1
    sets the three verbs apart by what they mean: for «Tomo leche» the key is Ha'u, Akaru is refused as «comer, no
    tomar» and Akay'u as the verb that has the mate inside. Another person of 'u stands where the karu form stood:
    re'u in a1u07d5.d1 and a1u07t.14, «Re'use sópa.» in a1u07d5.e2, and in a1u07d5.e1 «Ro'u chipa guasu!», the form of
    ore, which leaves the guests out. a1u07d5.d2, whose milk a1u07d5.c1 took, is a new question on the person of
    «Mba'épa re'u?». The plan says the same since that day (its rulings 1.12 and 1.13, and item 22 of its section 6).
    Is «Akaru chipa» wrong to a teacher's ear, only less usual than «Ha'u chipa», or as good? If it is plainly wrong,
    the lessons may say so again and ask it. And is «Akaru kamby» as odd for «tomo leche» as a1u07d5.c1 takes it to
    be?
13. **The odd forms of 'u** (day 5). ha'u has 8 lines, ho'u 27, re'u 2, ja'u 7 (two of them a place name), pe'u 2,
    ro'u one as this verb, ha'use 8, re'usépa 1, nda'úi 1. Made regular and offered as wrong, with no line each: a'u
    (the bad form «A'u chipa.» of a1u07d5.p1, and a1u07t.14), o'u (a1u07d5.d1), roha'u (a1u07d5.d3), peha'u
    (a1u07d6.d4), «Jaha'u…» (the bad form of a1u07d5.p2, a1u07d5.d4, a1u07d5.e1) and «A'use sópa.» (a1u07d5.e2). Row 4
    of a1u07d5.p1 says of the «no» «ahí la h no está» (nda'úi; the texts have ndo'úi once too), and the build
    a1u07d5.d5 asks it with the pieces nd, a, 'u and i. «He'u!» is named once, in the note of the mistake of
    a1u07d5.p1 («En la mesa vas a oír He'u!: «comé», «tomá»»); he'u has one line and no item asks it. «Mba'épa re'u?»
    (a1u07d5.p1.x1, and the sentence of a1u07d5.d2) and «Mba'épa re'use?» (the heard line of a1u07t.20) have no line
    as they stand.
14. **The tereré and the mate** (day 5). «El tereré tiene su propio verbo. Con ja- invita; con -se dice las ganas» (a
    row of a1u07d5.p2: jaterere has 4 lines and atererese 2; the plain «aterere» has none and is not shown), and
    «También se dice con 'u» («Ja'u terere.», 2 lines; «Jaha ja'u terere.», the plan's, has the two verbs together in
    one line of the texts). «Ha'u terere» has no line and is a wrong option of a1u07d5.d4, told as «tomo tereré», yo.
    akay'u, «tomo mate», the form of unit 5, has no line (jakay'u 2, okay'u 4): it stands in the day's comparison and
    is a wrong option of a1u07d5.c1, and Jakay'u is one of a1u07d5.d4, where the reason is «el mate va caliente, y Ana
    ofrece tereré».
15. **Colours after the thing** (day 3). The intro of the words says «En guaraní el color va después de la cosa:
    kamisa morotĩ», the card of morotĩ says it again, the review day's card of sa'yju says «Va después de la cosa,
    como todos los colores», and a1u07d6.k1 refuses «sa'yju kamisa». The texts have «ao hũ» (4 lines) and «sapatu
    sa'yju» (1); «kamisa morotĩ», «sapatu hũ», «ao hovy» and «kamisa sa'yju», which the unit writes, have none. Is the
    colour ever put first?
16. **Coming and going in one chat** (the week test). In the chat of a1u07t.15 to 17 Rosa writes to Teresa, whose
    stall it is, «Ko sábado ajúta Samanta ndive.», and then, of her son, «Tomás ndohoséi: opytáta ógape.»: she will
    come, and he does not want to go. The solver would write «ndouséi» there, to match. ndohoséi has one line and is a
    key of day 3; «ndouséi» has none, and neither ouse nor ajuse has one. Does a speaker keep ju for both, or is the
    change natural for the one who stays at home? The plan asks the same of an answer (item 6 of its section 6:
    «Ajúta» or «Aháta» to «Rejútapa ko'ẽrõ?», the question of the dialogue a1u07d4.p1.x4 and of day 4's listening).
17. **«Ja'u…» and then «orendive»** (day 5 and the review day). In the message of day 5 and in the review day's chat
    Ana invites with ja'u, which takes the listener in («Ko domingo ja'u chipa guasu ha sópa che jarýi rógape.», «Ko
    domingo ja'u chipa guasu che jarýi rógape.»), and then asks «Rejútapa orendive?», with the ore that leaves him
    out. Both are the plan's lines and each follows a lesson: a row of a1u07d5.p2 says «Para invitar a comer o a tomar
    algo: Ja'u y la cosa», and a1u07d4.e1 explains orendive by «Moisés todavía no es del grupo» («Rejútapa orendive.»
    is a line of cv). The solver, who saw a1u07d5.d3 set ore against ñande, would write «ro'úta» and then «Rejútapa
    orendive?» (ro'úta has no line, nor has ja'úta). Do the two stand well together in one invitation?

### Forms made by rule

- **«Ndarekói viru.»**, **«Máva ndivépa reiko?»**, **«Máva ndivépa oiko Tania?»** and **«Aiko che año»** («Settle
  first», 2, 10 and 11): no line. The first three are the plan's and the fourth is in a note; none is the answer of an
  item.
- **ndivépa**, with its accent, wherever the unit has it («Settle first», 10): the texts write ndivepa (6 lines), and
  the accent is the lead's, by the rule the course teaches for -pa.
- Regular forms with no line that stand only as wrong answers, with their meaning told: «Ha'u terere» (a1u07d5.d4),
  «Ha'u chipa guasu!» (a1u07d5.e1), «Ajoguáta ao.» and «Ajogua ao.» (a1u07d3.e1; ajoguáta has 1 line), che ra'ýpe
  (a1u07d4.d1), «Añemongeta Vicente-pe.» and «Añemongeta Vicente rógape.» (a1u07d4.e2), che sýgui (a1u07t.12),
  «Ndaha'éi ka'avo.» (a1u07t.8), «kamisa hovy» (a1u07d6.k1), «Ho'use sópa.» and «Re'use sópa.» (a1u07d5.e2), «Ro'u
  chipa guasu!» (a1u07d5.e1), Akaru and Akay'u before kamby (a1u07d5.c1) and «Ho'use mbeju.» (a1u07t.20; ho'use has
  one line, «Yvypóra ho'use ho'okue.», and re'use two). akaruse, which the plan lists among the forms made by rule, is
  no longer in the unit.
- Wrong by the person or by the sense, and in the texts: rehose 1 (a1u07d3.d2, a1u07t.10), ajapose 2 and ojapose 2
  (a1u07d3.d4), ahákuri 4 (a1u07t.10), ndohói 14 (a1u07d6.d2), re'u 2 (a1u07d5.d1, a1u07d6.e2, a1u07t.14), Jakay'u 2
  (a1u07d5.d4), pe'u 2 (a1u07d5.d2, a1u07d5.d3), heterei 6 (a1u07d6.e1).
- Made up as wrong options, no line each. Day 1: Noĩi, oĩkuéra, azuka, asuca, azuca. Day 2: so'ógui, so'ópe,
  so'okuéra, ihepy, «ha'e hepy», «ndaha'éi hepy», ndahepy, nahepýi, the three orders of a1u07d2.e1, pacova, pakoba,
  pacoba. Day 3: ahasé, «ajogua-se», «ajeroky se», ohase, ndahasei, ndaikuaase, ndojapósei, «Aipota ajogua ao.». Day
  4: «ndive che ra'y», «chendive ra'y», «nde ndive», «ha'e ndive», «Añemongeta ndive Vicente.». Day 5: o'u, roha'u,
  «Jaha'u terere», «Jaha'u chipa guasu!», «A'use sópa.». Review day: «nde ndive», peha'u, «sa'yju kamisa». Week test:
  zapatu, sapato, zapato, onondive, oñondibe, oñodive, «Noĩi ka'avo.», «peteĩ kílo kesúgui», «peteĩ kesu kílo», «peteĩ
  kílo kesúpe», «aipota aha», ndahase, ndohosei, ndaikuaásei, «ndive che sy», «che ndive», «nde ndive», «ha'e ndive»,
  a'u.
- Thin keys, all regular: Mboýpa ovale 2 lines (a1u07d2.c1); Ndahepýi 1 (a1u07d2.d4, a1u07d2.e2, the build
  a1u07d2.e3); hepyeterei 4 (the build a1u07d2.d6, a1u07d6.e1); Ahase 2 (a1u07d3.c1, a1u07t.10); ajapose 2
  (a1u07d3.d1); ohose 1 (a1u07d3.d2, the build a1u07d6.e3); rejapose 1 (a1u07d3.d4); ndohoséi 1 (a1u07d3.d3,
  a1u07d6.d2, the build a1u07d3.e3); ndahaséi 1 (a1u07t.11, the build a1u07d3.d6); che sy ndive 2 (a1u07d4.c1,
  a1u07t.12); che ra'y ndive 1 (a1u07d4.d1); che rogaygua 2 (a1u07d4.k1); ro'u 1 as this verb (a1u07d5.d3); re'u 2
  (a1u07d5.d2); pe'u 2 (a1u07d6.d4); nda'úi 1 (the build a1u07d5.d5); re'usépa 1 (the build a1u07d5.e3); Heterei 6
  (a1u07d5.k1); Opáma 7 (a1u07d1.d4, the build a1u07d1.d6); asuka 4, all of one newspaper, which also writes asúka
  twice (a1u07d1.k1 asks its spelling and does not offer asúka).

### Composed sentences

Made from attested pieces and not found whole. Do they sound right?

- The plan's own lines, which are what the learner repeats aloud. Of the fifty examples six stand whole in the texts:
  «Ndaipóri mba'eve.» (a1u07d1.p2.x3), «Mboýpa ovale ko kesu?» (a1u07d2.p1.x0), «Ajerokyse!» (a1u07d3.p1.x2),
  «Ndahaséi amba'apo.» (a1u07d3.p2.x3), «Aháta nendive.» (a1u07d4.p2.x1) and «Máva ndivépa ha'e oiko?»
  (a1u07d4.p2.x3; the texts' line has ndivepa), beside short turns («Mboýpa ovale?», «Mba'épa reipota?», «Rejútapa orendive?», «Ja'u terere.»).
  Every other example (a1u07d1.p1.x0 to a1u07d5.p2.x4), the lines of the two listenings (a1u07d2.r1, a1u07d4.r1), the
  four readings, the chat of the week test and its three heard questions with their replies (a1u07t.18 to 20) were
  composed by the plan from forms it counted. A teacher's ear on these comes first. The plan itself doubts «peteĩ kílo
  so'o» and «Ore ro'u chipa guasu.» (a1u07d5.p2.x2).
- Day 1: «Oĩ mbohapy apyka.», «Che membykuéra oĩ ógape.», «Ndaipóri chipa.» and «Ndaipóri juky.» in the rows; «Teresa
  oĩ távape.» and «Teresa ha'e che sy.» in the comparison; «Che sy oĩ Paraguaýpe.», «Oĩpa kumanda?» «Oĩ. Oĩ avei
  avati.», «Ko árape ndaipóri sevói.», «Che membykuéra oĩ korapýpe.», «Oĩpa yva?» «Opáma. Oĩ ka'avo.», «Che sy oĩ
  Itauguápe.», «Oĩpa gueteri chipa?» «Opáma.» (cv has «Oporandu oĩpa gueteri ka'a.»), «Oĩpa avati?» «Oĩ. Oĩ avei
  kumanda.», «Oĩpa ka'avo ko árape?»; in a note «Oĩ kumanda».
- Day 2: «Aipota peteĩ kílo so'o.», «Pe kure hepy.», «Mboýpa ovale pe mbujape?», «Ko pira ndahepýi.», «Aipota mokõi
  kílo kumanda.», «Aipota mokõi kílo pira.» (one newspaper has «25 kilo pira»), «Aipota mbohapy.», «Ko yva ndahepýi.».
- Day 3: «Aipota peteĩ kamisa.» and «Aháta távape.» in the comparison; «Tomás ohose Paraguaýpe.», «Ajoguase pe
  kamisa.» (cv has «Ajoguase peteĩ vaka ikyráva.»), «Ajoguase ao.», «Tomás ndojaposéi mba'eve.», «Che ru ndohoséi
  távape.»; in the notes «Sapatu hũ» and «Ao hovy».
- Day 4: «Aha távape che sy ndive.», «Che sy oho távape chendive.» and «Ahecha che sýpe távape.» in the comparison;
  «Ko'ẽrõ aháta Paraguaýpe che sy ndive.», «Amba'apo kokuépe che ra'y ndive.», «Che memby oho távape che ru ndive.»,
  «Che aha nendive.», «Genaro oĩ távape. Che ru oĩ hendive.» (cv has «oĩ hendive» once), «Añembosarái korapýpe che
  ramói ndive.», «Añemongeta Vicente ndive.», «Rejútapa ne angirũ ndive, Moisés?»; in a note «Che jarýi opyta ha'eño».
- Day 5: «Nda'úi so'o.» in a row (the texts have «Nda'úi mba'eveichagua so'o.»); «Akaru ógape.», «Ha'u chipa ógape.»
  and «Akay'u ógape.» in the comparison; «Ha'u kamby.» (the texts have «Ndaikatúi ha'u kamby.»), «Tomás ho'u heta
  kesu.», «Ore ro'u so'o mbichy.», «Nda'úi sevói.», «Upéi jaha ja'u terere che rógape.» (the texts have «jaha che
  rógape» once), «Ja'u chipa guasu!», «Ha'use sópa.», «Re'usépa so'o mbichy?». The note of tembi'u has «Ndaipóri
  tembi'u», which is a line of the texts.
- Review day: the eight sentences of the comparison («Ko'ápe oĩ pakova.», «Ko'ápe ndaipóri pakova.», «Aipota ka'ay.»,
  «Ahase ógape.», «Tomás oho távape che sy ndive.», «Tomás oho távape chendive.», «Akaru che sy ndive.», «Ha'u mbeju
  che sy ndive.»); «Che kokuépe ndaipóri y.» («ndaipóri y» has 3 lines), «Ko árape oĩ heta pakova.», «Tania ndohoséi
  che jarýi rógape.», «Ko'ẽrõ amba'apóta nendive, Moisés.», «Peẽ pe'u heta mbeju!», «Aipota mbohapy kílo asuka.», «Ko
  domingo akarúta che ru ha che membykuéra ndive.», «Ko kamisa hepyeterei!», «Mba'épa re'u pyhareve, Moisés?» «Ha'u
  mbujape ha kesu.» (cv has «Ha'u mbujape mba'ehe'ẽre.»), «Genaro ohose távape che ru ndive.», «kamisa sa'yju».
- Week test: «Aipota kamby ha mbujape.» (1; cv has «ajogua kamby ha mbujape»), «Aipota juky ha sevói.» (2), «Aikotevẽ
  viru.» (3), «Che jarýi rógape oĩ heta tembi'u.» (6), «Tomás oĩ mbo'ehaópe.» (7), «Ndaipóri ka'avo.» (8: the words
  stand together in one sentence of the texts, twice, where ka'avo is «planta»), «Aipota peteĩ kílo kesu.» (9), «Ko
  jueves ahase Ka'akupépe.» (10), «Ajeroky che sy ndive.» (12), «Genaro oñembosarái hendive.» (13), «Pyhare ha'u so'o
  ha mandi'o.» (14), and the chat of 15 to 17: «Oĩpa so'o ko árape?», «Opáma. Oĩ pira, kesu ha mbujape.», «Aipota pira
  ha kesu. Ko sábado ajúta Samanta ndive.», «Ha Tomás?», «Tomás ndohoséi: opytáta ógape.»

### Notes that rest on inference

- Glosses that a teacher should confirm, and where they stand. ka'avo, «verdura» (the card of day 1, a word to spell,
  the scene of a1u07d1.d4, the build a1u07d1.e3, a1u07t.6 and now a1u07t.8): of its 37 lines 24 have a Spanish side,
  and most of those say «planta», «plantas» or «flora»; three say «verdura» or «hortalizas» («mba'ére ndere'úi
  ka'avo?», «por qué no comes verdura») and three have «ka'avo jehe'a» for «ensalada»; Apertium's dictionary gives
  «vegetal» and «lechuga». Is it the word for what a stall sells? The plan's own list: hovy, «azul» (the card of day
  3, a1u07d3.k1, a1u07d6.k1; 24 lines, and «azul» wherever the Spanish side names the colour; the dictionary has hovyũ
  for «verde»); he and heterei, «rico, riquísimo» (the card of day 5, a1u07d5.p1.x4, a1u07d5.k1, a1u07d6.e1); che
  rogaygua, «mi familia, los de mi casa» (the card of day 4, a1u07d4.p1.x2, a1u07d4.k1; 2 lines); kumanda, «poroto» (6
  lines); pakova, «banana» (14); hepy, «caro» (6); opa and Opáma, «se acaba, se acabó». And in the writers' notes: ao
  as «La ropa en general, y también la tela»; ao po'i as «la tela bordada a mano y la camisa que se hace con ella»;
  pohã ñana as «Los yuyos frescos que se machacan y van al agua del tereré»; guampa as «El vaso del tereré y del mate,
  de cuerno o de madera»; and the three dishes (mbeju, chipa guasu, sópa), told in one line each.
- Glosses of parts, in the cards and the examples: -eterei as «muy» (hepyeterei); -ma as «ya» (Opáma); tembi- as «lo
  que se» (tembi'u); -ygua as «los de» (che rogaygua); -ño as «solo» (ha'eño); sa'y as «color» and ju as «amarillo»
  (sa'yju); po'i as «fino»; rupi'a as «huevo» («el huevo de la gallina»); ne as «vos: nde delante de nasal» (nendive).
  The note of oñondive says «Adentro se ve ndive», and the note of ka'avo «Empieza como ka'a, «yerba mate»».
- A reason of a1u07d3.d3 and the explanation of a1u07t.11 gloss ndaikuaaséi as «no quiero saber»; its one line is
  «ndaikuaaséi mba'eve», «no me importa».
- Stress and syllables written by the course's rules, not from a source: se-VÓI, ju-KY, mbu-ja-PE, a-va-TI, KÍ-lo,
  he-PY, ku-RE, a-O, sa-pa-TU, ka-mi-SA, mo-ro-TĨ, ho-VY, che-ndi-VE, mbe-JU, SÓ-pa, te-mbi-'U; «el golpe va siempre
  en VE» for ndive, apart or joined (the sound step of day 4); ahaSE and ndahaSÉi (day 3). Nothing is said of the
  stress of asuka. The builds tell where the accent stays when an ending is added: «-pe no se lleva el acento»
  (a1u07d1.d5), «-ma no se lleva el acento» (a1u07d1.d6), «La -i no se lleva el acento» (a1u07d2.e3), and, for se,
  that it stays strong before -i and -pa (a1u07d3.d6, a1u07d5.e3).
- Spellings the plan asks about: kílo with its accent (the card says «Lleva tilde porque el acento no va al final»;
  one line against 27 of kilo, and no item refuses kilo) and sópa (4 lines; sopa has 4 too; the card says «Lleva
  tilde: SÓ-pa», and no item asks its spelling).
- The sound steps of days 1 and 2 tell two first rules for borrowed words, both the plan's: «Lo que el castellano
  escribe con z o con c suave, acá va con s», and «En guaraní no hay b sola: la b va siempre dentro de mb. Lo que el
  castellano escribe con b o con v, acá va con v». The cards add how each word came over: asuka («la z pasa a s, y la
  c, a k»), sevói («s por la c y v por la b»), vosa («v por la b, y sin la l»).
- Two notes of day 1, both the plan's: «Para decir dónde queda un lugar ya tenés opyta (unidad 5); ahí también se oye
  oĩ» (no item sets oĩ against opyta), and the one on ndaipóri and noĩri for a person who is not there («Settle
  first», 5).
- The note of ho'ysã says «También vas a oír hoy'u, «toma agua»: adentro está la y» (hoy'u has 11 lines), and the
  sound step of day 5 that ka'ay is «ka'a más y, «agua de yerba»» and that the same y is inside akay'u.
- The reading of day 5 and the review day's chat say «Ko domingo ja'u chipa guasu…» for what will be eaten on Sunday,
  with the bare verb: the plan keeps -ta off this verb because ja'úta has no line.

### Pedagogy and keys

- **The week test's question on day 4 point 2** (a1u07t.13). The plan asks chendive there, with «che ndive», «nde
  ndive» and «ha'e ndive» as the only wrong options. The build compares options without their spaces and accents, so
  «che ndive» and chendive are one option to it and the item cannot be written. The test asks hendive instead, with
  the plan's three wrong options. A checker proposed chendive again with the same four options; that cannot be built
  either, and without «che ndive» the question is answered by the person alone, so the item stayed and its explanation
  was mended. So chendive, the word of the day's sound focus, is the right answer of no item: it is said in the round
  («Rejútapa chendive?»), is a card, a pair and a word to spell, and a wrong option of a1u07d4.c1, a1u07d4.d3 and
  a1u07d4.e1. The other forms are asked: nendive (a1u07d4.d3, a1u07d6.d3), hendive (a1u07d4.d4, a1u07t.13), orendive
  (a1u07d4.e1).
- The same rule of the build shaped three more items. a1u07d3.d3 and a1u07t.11 could not set ndahaséi beside
  «ndahasei», so each shows four different verbs and asks which one is well written; in a1u07d2.d4 nahepýi stands
  where «ndahepyi» was meant. The pair «Ndahasei távape.» and «Ndahaséi távape.» is in the mistake of a1u07d3.p2.
- Builds of two tiles, which are a coin toss: a1u07d1.d5 (Itaugua, pe), a1u07d1.d6 (opa, ma), a1u07d1.e3 (oĩ, pa),
  a1u07d2.d5 (kílo, kumanda), a1u07d2.d6 (hepy, eterei), a1u07d4.d6 (máva, ndivépa) and a1u07d5.d6 (jaha, ja'u): seven
  of the unit's eighteen, with unit 6's four. All three builds of day 1 are of two tiles, and the capital of Itaugua
  shows which goes first. The writers and the checkers looked for longer builds and found none they could stand
  behind: day 1's forms are whole words and every other order of its sentences is in the texts; the place of a time
  word is never asked (the plan's ruling 1.13); «terere» before its verb and «oiko ha'e» for «ha'e oiko» could not be
  called wrong. In five of the seven the hint of the drill names the order. A teacher who confirms a longer form can
  give these days a real build. The solver called them a coin toss as well. Such builds are in every unit since the
  first (four to sixteen a unit), a place name with its capital among them (a1u03d5.d5, Ypakarai and pe).
- Word builds. The pieces carry no accent (opa, ma; nda, hepy, i; nd, aha, se, i; re, 'u, se, pa; nd, a, 'u, i); after
  the answer the screen shows the whole word with its accent (Opáma, ndahepýi, ndahaséi, re'usépa, nda'úi) and says
  why, as in unit 6. The solver noted it on seven builds (Itauguápe, Opáma, ndahepýi, ndahaséi, ndohoséi, nda'úi,
  re'usépa). So in no build does the learner place the accent, which is the unit's spelling point; what asks for it is
  the items that show four words and ask which one is well written (a1u07d3.d1, a1u07d3.d3, a1u07t.11).
- The week test. Item 8 asked day 1's own sentence, «Ndaipóri mbujape.», as the plan words it; it now asks «Ndaipóri
  ka'avo.», with the plan's key form and wrong forms. The heard line of item 18 is the plan's and keeps that sentence
  («Ndaipóri mbujape. Mba'épa reipota?»), while in the test's own chat (items 15 to 17) Teresa has bread: each text is
  read alone. The right reply of item 20, «Ha'use mbeju.», is the example a1u07d5.p1.x2 (the plan's). Item 17 asks
  «¿Quién va a venir con Rosa el sábado?», with names for options, so as not to repeat the question of day 4's
  listening. The eight grammar questions leave out day 2 point 2 and day 5 point 2, which the review day asks
  (a1u07d6.e1, a1u07d6.d4).
- The reading of day 5 asked what they will do after the meal, and the day had answered it twice in Spanish before the
  passage: in the intro of the words and in the build a1u07d5.d6, which had the same people on the same Sunday. The
  intro no longer names the patio, the build has another scene («Upéi jaha ja'u terere che rógape.»), and the four
  options now hold a drink and a place each, so the passage is needed to tell them apart. The key shares a half with
  each of two wrong options.
- The two listenings. Day 2's asks what Rosa says of the fish; day 4's asks about Rosa and not about Ana, because its
  first two lines are the day's own dialogue (a1u07d4.p1.x4). The narrator's four lines are the only things said in
  the unit that the plan does not have: «En el mercado. Rosa pregunta el precio de un pescado. ¿Qué dice Rosa del
  pescado?» and «¿Qué dice Rosa del pescado?» (a1u07d2.r1); «Por teléfono. Santiago prepara el almuerzo de mañana y
  llama a Ana, su hija. ¿Con quién va a venir Rosa?» and «¿Con quién va a venir Rosa?» (a1u07d4.r1).
- Two cards of day 2 have no audio, by the plan: kílo and vosa. The example a1u07d2.p1.x3, «Aipota mokõi kílo
  mandi'o.», is written only, and kílo stands in nothing that is said or heard.
- Where the keys stand. The screens do not shuffle options. After the fix the check of the comparison is keyed 3, 3,
  2, 1, 2, 3 over the six days and the skill question 2, 2, 2, 3, 1, 3; the week test has five keys in each place. The
  blind solve moved none. Of the 63 questions with four options the key is in the first place in 17, the second in 18,
  the third in 12 and the fourth in 16; of the eleven with three, in 2, 4 and 5. The key is alone the longest option
  in 5 of the 74.
- `point`s a reader might place elsewhere: a1u07d1.d5 names a1u03d5.p2 (the accent of Itauguápe); a1u07d2.d3 names
  a1u04d3.p1 (ko, pe, amo and umi by the scene); a1u07d5.d6 names the day's point 2, though «Jaha» with a second verb
  is unit 6 day 5's; a1u07d5.e3 (re'usépa) and a1u07d5.e2 («Ha'use sópa.») name the day's point 1, though -se is day
  3's.
- a1u07d6.d3 and a1u07d4.e1 share three options (nendive, hendive, orendive), with another key and another sentence.
- After the blind solve, beside the items on karu («Settle first», 12). The clue of a1u07d3.d1 said «-se va pegado y
  sí se lleva el acento», the day's own words for the stress; the solver, who had not read the day, took them for
  «lleva tilde», which points to the wrong «ahasé». It now says «-se va pegado, y la sílaba fuerte es la última». The
  options of a1u07d1.d2 opened with a capital though the gap is inside the sentence; they open in lower case now. Kept
  as they were: a1u07t.2 and a1u07t.3, which show a sentence and four Spanish words and no question (the screen prints
  the label «Qué significa» above them and underlines the word asked, as in a1u05t.1 and a1u06t.1; the solver's copy
  had neither); «Noĩi» («Settle first», 5); and the capital on the piece Itaugua of a1u07d1.d5.
- The Spanish says «el chipá» (a1u07d1.d6, the reading of day 1, a1u07t.18), as «Entre unidades» settled for the
  course, and «chipa guasú» for the dish of day 5, which is its own name. The solver knows «la chipa» as what Paraguay
  says: the question stands in «Entre unidades» (item 9 of its rulings).

## A1 unit 8, «Pedir, mandar, prohibir»

Written on 29 December 2026 from the plan of units 6 to 8 (`notes/PLAN-a1-u06-u08.md`): five days, a review day and a
week test (92 items: 74 to choose and 18 to build). Two writers wrote it (days 1 to 3; days 4 and 5, the review day
and the test), two checkers read it, and a fixer decided their 23 issues: seventeen changed the unit, one changed the
plan (how an accent is asked, under «Pedagogy and keys») and five are entries of this list. A solver who never saw the
answers then agreed with the key on all 92 items and was sure of each, with a note on seventeen. Seven items were
changed after that, on 30 December, and have not been solved blind since: the one who changed them answered them again
from the questions alone. Two are the builds of day 1 that had two orders (under «Pedagogy and keys»), and five are
the questions of three readings in which nde stood before a nasal noun («Settle first», 17). All of that checks the
items against the lessons, not the lessons against speech. The plan counted every form of its own in the texts at hand
(the press, Common Voice, Jojajovai, the SPL corpus and Apertium's dictionary) and had each of its lines that is said
tried in the synthetic voice. What it left for a native teacher (its section 6: items 9 to 12, 14, 15, 17, 18 and 21
touch this unit) is here with the place where each thing now stands, beside what the writing, the checking and the
blind solve added: forms by rule, composed sentences, and choices a teacher should see. The figures are lines of those
texts. Unit 8 has not been read against units 1 to 7 by an auditor.

### Settle first

1. **The four endings, told apart by the Spanish alone** (days 2 and 4, the review day; the plan's item 11). The unit
   tells -ke as «mandar en serio, como «te digo» o «…, eh»» and as «encargar algo con cariño» (rows of a1u08d2.p1),
   -py as «apura o anima: es «dale», «pues»» (a1u08d2.p2), -na as «el «por favor» de todos los días» (a1u08d4.p1), -mi
   as what «achica el pedido, como «un poquito» o «nomás»», and the two together, -mína, as «el pedido más cortés»
   (a1u08d4.p2). No line of the texts sets two of them against each other, so every item that asks for one rests on
   the Spanish of its stem, as the plan rules (1.9). The plain command is refused in five items, each time as good
   Guarani that lacks the «dale» or the «por favor»: Eju (a1u08d2.c1), egueru (a1u08d4.c1), Jaha (a1u08d4.e1), Ehai
   (a1u08d5.d2), Eñemboja (a1u08d6.d2). One ending is refused for another in three: Ejúke for «¡Vení, dale!»
   (a1u08d2.c1), ejúpy for «Vení acá, te digo» (a1u08d2.d1), ejúke and ejúpy for «Vení un poquito acá» (a1u08d4.e2);
   and two items that ask the meaning refuse «…, te digo» for -na and for -mi (a1u08d4.d1, a1u08d4.d3). The solver,
   who had the questions alone, found one Spanish cue for each of four endings and always there («dale» for -py, «por
   favor» for -na, «un poquito» for -mi, «el pedido más cortés» for -mína), and none for -ke: the unit puts it into
   Spanish as «…, te digo», «…, eh», «ya» and «Ojo, …», and as nothing at all in «¡Cuidate!» and «¡Que la pases
   bien!», and where an item asks for it the scene says that the speaker means it («se pone seria», «en serio»). Is
   that how a teacher would tell the four apart, and would a speaker call any of those refused answers wrong in its
   scene? Would «Jaháta, Rosa!», refused as a plan («vamos a ir») in a1u08d2.e2, be said on the way out? Jaháta is
   refused the same way in a1u08d4.e1 and a1u08t.10. Row 4 of a1u08d1.p1 says of the plain command «No es descortés:
   así se habla en casa y entre amigos», and the comparison of day 4 calls its three sentences «cada vez más amable»
   (egueru, eguerúna, eguerumína): is -mína a step above -na, or another way to say the same? The title forms are thin
   (the plan's item 9): ejúke has 1 line, eguerúna 1, ejapomína 2.
2. **-py and -na with «vamos»** (days 2 and 4). The texts say Jahápy and Jahána for the same invitations: «Jahápy
   ñaha'ã partido» beside «Jahána ag̃ave ñaha'ã vólei mba'e.», and «Jahápy ja'u terere» beside «Jahána. Atererese.»
   (jahápy 6 lines, jahána 4, all but one in cv). Until the check a1u08d4.e1 offered Jahápy as wrong for «¡Vamos al
   pueblo, por favor!»; Eho stands there now, wrong by the person. The week test's item 10, which had Jahána as a
   wrong option beside the key Jahápy, lost it before the checkers read it. So no item sets -py against -na, and since
   29 December the plan's line for that item says that Jahána is not among its options. Row 5 of a1u08d4.p1 gives
   Jahána as «vamos, por favor», and row 2 of a1u08d2.p2 says of -py «Se oye sobre todo con venir y con vamos»; ehópy
   has no line and is nowhere in the unit (the plan's item 11 asks whether it is said). Does a speaker hear a
   difference between «Jahápy!» and «Jahána!»?
3. **An ending put before the verb** (days 2, 4 and 5, the week test). The mistake of a1u08d2.p1 is «Ke eju ko'ápe.»,
   the plan's: «-ke suena como el «que» de «¡que vengas!», y uno la pone adelante». «ke eju» is a wrong option of
   a1u08d2.d1 and a1u08t.9, «Na ehai» of a1u08d5.d2 and «Na egueru» of a1u08t.13, where it took the place of Regueru
   at the check. No line has a loose ke or na before a command. But the ending is not always on the verb. The unit's
   own Aníke has -ke on Ani; cv has it on upéi («Ha upéike epytu'u») and a blog on akóinte («Akóinteke emboty porâ…»);
   and three lines have -na on the word before the command («…rupivéna eguerukami oréve peteĩ video…» in the SPL's
   texts, «ñepyrũ guivéna eike ehecha hağua…» and «…guarani reheguána eñemboheraguapy…» in software strings). The
   lessons say «Va pegada al final» (rows of a1u08d2.p1, a1u08d2.p2 and a1u08d4.p1) and that it does not go in front
   (a1u08d2.d1, a1u08d5.d2, a1u08t.13, the hint of a1u08d6.d5), and a1u08t.9 says «-ke va pegada al final de la
   palabra, nunca suelta adelante» (the lead's wording of 30 December: until then it said «al final del verbo, nunca
   adelante», and in the unit's own «Aníke repyta okápe.» the ending stands before the verb, on Ani). The note of the
   mistake of a1u08d2.p1 still says «va pegada al final del verbo»: is that a fair first rule for day 2, a day before
   Ani? One line of cv opens with a loose Na («Na che karai, ani rejepy'apy.»): what is that Na, and could «Na egueru
   kamby» (a1u08t.13) or «Na ehai ko ñe'ẽ» (a1u08d5.d2) be heard as Guarani that says something else?
4. **«Eñangarekóke!» alone, as a farewell** (day 2). It is the day's mission and first example («¡Cuidate!»,
   a1u08d2.p1.x0), the build a1u08d2.d5 («Eñangarekóke, Rosa!»), a pair word, and the close of two notes (the reading
   of day 3 and the week test's); row 2 of a1u08d2.p1 says «También es encargar algo con cariño, como «mirá que…»: así
   se despide uno», and the card of eñangareko «Con -ke es la despedida de todos los días». eñangarekóke has 5 lines,
   and each names what is cared for, with rehe or -re: «Eñangarekóke cherehe ha chepytyvô» («Protégeme y ayúdame»),
   «…eñangarekóke hese» («cuídala»), «Eñangarekóke hi'upyrãre.». The bare command is «cuidate» in one line, a health
   campaign's («Eñangareko, oiméma nde pópe», «Cuídate, está en tus manos»), and «si te cuidas» is «Reñeñangarekórô»,
   with ñe-, in one line of a blog. Is the bare «Eñangarekóke!» what one says on parting, or does one name who or what
   is to be cared for, as the five lines do? The same row shows «Evy'áke!», which is «¡Que la pases bien!»
   (a1u08d2.p1.x3; the key of a1u08d2.d2 and a1u08d2.e1; the close of the reading of day 3): its two lines are
   «evy'áke ha eporahayhu», «¡se feliz y ama!», and «Evy'áke ha eikovéke.». Is it a wish for an outing?
5. **«Pasá»: eike and ehasa** (days 1 and 4). On day 1 Eike is «pasá» at Ana's door («Eike, eguapy.», «Pasá,
   sentate.», the day's mission; a1u08d1.d2; Peike, «¡Pasen!», in a1u08d1.e2), as unit 1 taught it («Eike, Sara.
   Tereg̃uahẽ porãite.»). Day 4 brings ehasa with the same Spanish in the same scene («Ehasána, eguapy.», «Pasá, por
   favor, sentate.», a1u08d4.p1.x3; the build a1u08d4.d5), and hasa has no card here: ahasa, «paso», is a word of unit
   6 day 2 («Pasar por un lugar»). Since the check the explanation of a1u08d4.d5 says «Ehasa no es el mismo verbo que
   eike, «entrá» (día 1): para recibir a alguien en casa se oyen los dos», a1u08d4.d1 reads Eikéna as «Entrá, por
   favor», and the review day's reading gives «Eikéna, eguapy.» as «Entrá, por favor, sentate». In the texts a host
   says hasa: «Ehasána nde Juan, eguapy, jakaru che memby.», «Nei. Ehasána kotýpe upéicharõ», «Pehasána peguapy…» and
   «Ehasa jakay'u.», all in cv. eike has 24 lines: 16 are strings of one piece of software («ingresar», «acceder»),
   and the one that is said at a door is a newspaper's, at an office («…he'i chéve eike ha eporandu», «me dice entrá y
   preguntá»); eikéna has one («Eikéna nde bibliotecape ha eheka upépe.»). The solver saw «pasá» stand for both verbs
   and found them in no item together. Is «se oyen los dos» true at the door of a house, and which is the common one?
6. **he'u, and ere as an order** (day 1; the plan's item 10). The note of the mistake of a1u08d1.p1 ends «Ere es
   «decís» y también «decí»: no cambia. Con 'u la orden es He'u!: «comé», «tomá»». he'u has one line («Kóina ápe he'u
   kóva.», «Aquí tienes esto.»); no item asks it or offers it, and unit 7 day 5 names it too. The plan's questions
   stand: is it what one says at the table, is it pe'u to several people, and what does one say for «dame, por favor»?
   eme'ẽna has no line, and a1u08d1.e1 asks the plain «Eme'ẽ chéve y.». The card of ere says «Ere chéve: decime»: the
   two lines of «ere chéve» both tell («…péicha ere chéve»). As an order ere is asked only with an ending, eremi and
   eremína (4 lines each): the example «Eremi chéve.», a line of day 4's listening and the build a1u08d4.e3. The bare
   form is an order once, in the reading of day 1, the plan's («Eheka peteĩ ñe'ẽ ha ere chéve.»). Is «Ere chéve» said
   as a plain order?
7. **Ani: what the unit never shows, and the «no» that tells** (day 3; the plan's item 12). The unit has Ani with re-,
   with pe- and with the nde- of the states, and never with the e- form, neither as right nor as wrong: the plan
   counts 12 lines of that pattern against 83 with re-. For the same reason no build has an Ani piece beside an e-
   piece, which a learner could join and be told wrong. What is refused where the Spanish forbids is the «no» that
   tells, Nderejúi (the mistake of a1u08d3.p1; a1u08d3.c1, a1u08t.11), Ndere'úi (a1u08d3.d1) and Nderejapói
   (a1u08d6.c1), beside Ani put after the verb and Ani with the -i of that «no» («Reju ani», «Ani rejúi»). The three
   are good Guarani («no venís»); the learner had met the second person of that «no» only in two rule rows of unit 2
   day 5 (ndereguatái, neresẽi), so the note of the mistake and the reasons carry it. nderejúi has 1 line, ndere'úi 2,
   nderejapói none. Row 3 of a1u08d3.p1, the writer's, says «Aunque sea para mañana, acá el verbo va sin -ta» and
   shows «Rejúta ko'ẽrõ.» becoming «Ani reju ko'ẽrõ.»: no line has Ani with a verb in -ta, a negative finding in few
   texts, and rejúta has no line without -pa (rejútapa has one). No item asks it. The plan's own questions stand. «Ani
   reho» has no line: is anything wrong with it? Does a learner need -tei? The unit names neither -tei nor anína.
   Speech also puts -ti on the verb after Ani, as the solver found: «Ani re'úti che terere.», «Ani recambiáti.», «Ani
   reka'úti.» and «Ani rekyhyjéti, che roipytyvõta.» (4 lines, all cv). The lessons do not say that nothing may follow
   the verb. They say that the -i of the «no» that tells is not added («sin nd- y sin -i», the note of the mistake of
   a1u08d3.p1; «Sobra la -i», a1u08d3.d1 and a1u08d3.d4), and no line has that -i after Ani: the eleven lines of Ani
   with a verb in -ái, -éi or -ói are all of verbs that end so (rejahéi, rembohovái, nderesarái). But the wrong option
   «Ani re'úi» of a1u08d3.d1 is one letter from «Ani re'úti». What is that -ti, could «Ani re'úi» be heard as it, and
   should a note name it? Is «Ani» alone a full «¡No!»? Two lines of blogs have it so («ANI», «NO»; «Upépengo ha'e
   chupe “Ani.», «Allí le dije “No.»), and the unit does not show it. And how does a teacher judge «Ani eju», Ani with
   the command form?
8. **Ani with a state, and Aníke** (day 3). Row 2 of a1u08d3.p2 says «Con los estados de la unidad 3, los de che-, Ani
   y nde- o ne-: Ani ndepochy» and shows no ne- form: the one line of Ani with a ne- state is «ani neñaña», a word the
   learner does not have. Row 3, the writer's, says «Resarái, «olvidarse», es uno de esos estados: cheresarái,
   nderesarái. La i del final es suya: ahí no hay ningún «no»» (cheresarái 2 lines, nderesarái 4; the texts also have
   hesarái, 6). Wrong options with no line: «Ani repochy» (the mistake of the point; a1u08d3.d3, a1u08t.12), «Ndepochy
   ani» and «Ani chepochy» (a1u08d3.d3), «Ani nderepochy» (a1u08t.12), «Ani reresarái» and «Ani cheresarái»
   (a1u08d3.e2). pochy has no line with a-, re- or o- (ipochy 14, ndepochy 4, chepochy 2), as the note of the mistake
   has it («no lleva a- ni re-»). «Ani chepochy» and «Ani cheresarái» are refused as the form of «yo»; the writer
   notes that Ani before a che- form might be said with another meaning («que yo no…»), and that the two are wrong for
   the Spanish asked either way. a1u08d3.e2 tells «Nderesarái.» alone as «te olvidás», a1u08d3.e1 «Rekyhyje.» as
   «tenés miedo» and a1u08t.12 «Ndepochy» as «estás enojada»; whether a state said alone can also be an order the unit
   does not say. a1u08d3.e1 refuses «Ani rejepy'apy.» for «No tengas miedo» as «otra cosa: «no te preocupes»», though
   it would calm the boy too: row 4 of a1u08d3.p1 says that Ani «Sirve para frenar a alguien y también para calmarlo»
   and shows that very sentence. «Aníke repyta okápe.» is «Ojo, no te quedes afuera.» (a1u08d3.p2.x3, the plan's; the
   build a1u08d3.d6; a phrase of the review day's round): both lines of «aníke repyta» are in blogs and say «no te
   detengas», «ani repyta» has none, and «quedarse afuera» is in the texts as «Che apyta okápe ha Crispín oike.».
   Elsewhere the unit gives Aníke as «no…, eh» («No mientas, eh.» for «Aníke ndejapu!» in a1u08d6.e1; «aníke ndejapu»
   has 2 lines of cv): is «Ojo, …» the same force? The card of japu, «mentira», says «Va como los estados: con nde-,
   no con re-» (ndejapu 3 lines).
9. **The stress of mesa** (day 4). The card says «Viene del castellano y se escribe igual, pero suena a la guaraní,
   fuerte al final: me-SA. Por eso con -pe lleva tilde: mesápe, «en la mesa»». What it says of the sound is new since
   the check: until then the card said that the word is written as in Spanish and that the accent appears with -pe,
   and a checker saw that «se escribe igual» reads as «suena igual», on a day about where the stress falls. It rests
   on spelling alone: mesápe has 11 lines, «mésa» none and mesa 114, and by the course's rule a word with no written
   accent is strong at the end. No speaker was heard, and the card is said by the voice, which reads by the same rule.
   Is it meSA in speech, or the Spanish MEsa? mesápe is in the reading of day 5 and in a1u08t.8 («Samanta, Tomás, peju
   mesápe!»).
10. **Asking for a word** (day 5; the plan's item 14). «Mba'éichapa oje'e «mamá» guaraníme?» is the day's mission;
    «mba'éichapa oje'e» has 2 lines («Mba'éichapa oje'e kesu Alemanpe», «cómo se dice queso en alemán») and «upéicha
    oje'e» 2. The answers with Oje'e and the word are composed (oje'e has 134 lines): «Oje'e sy.», «Oje'e manduvi.»,
    «Oje'e kamby.», «Oje'e ka'a.» and «Oje'e kuatiañe'ẽ.», the key of a1u08d6.e2. Day 5 itself keeps its keys to the
    question and the forms of hai. Made by rule and in no line: «Mba'éichapa ojehai?» (a1u08d5.p1.x3) and «Upéicha
    ojehai.» (in the dialogue a1u08d5.p1.x4), under a row that says «Oje'e es «se dice» y ojehai es «se escribe»:
    aprendelas enteras» (ojehai has 51 lines); no item asks either. The mistake of the point sets «Mba'épa he'ise
    «mamá»?» against the day's question, as good Guarani that asks something else, and a he'ise question is a wrong
    option by the scene in a1u08d5.c1 and a1u08d5.d1. None of them names the language, because the texts use he'ise
    for looking a word up either way (the plan's ruling 1.13); and guaraníme is never a loose piece, because the texts
    have it on either side of the word (the build a1u08d5.d6 has only mba'éichapa and oje'e). Would a speaker ask
    «Mba'épa he'ise «mamá» guaraníme?» to get the Guarani word, and where does guaraníme go?
11. **The letters and their order** (days 3 and 5; the plan's item 15). The sound step of day 5 gives the 33 letters
    in the Academy's order, which the texts have («33 tai»), and a1u08d5.k1 asks which of mitã, néi, mba'e and nde
    comes first in a ñe'ẽryru, «que sigue el orden del achegety»: mitã before mba'e and néi before nde, because mb and
    nd are letters of their own. The solver, who had the question without the lesson, noted that by the Spanish order
    the answer would be mba'e, and that the question can be answered only if the lesson says that mb and nd are
    letters: the note of the day's sound step does («Ch, mb, nd, ng, nt y rr son una letra cada una, con su propio
    lugar»), and its pairs are mitã and mba'e, néi and nde. Does a Guarani dictionary order its words so? The note of
    the sound step says «El puso va último»: where does a dictionary put a word with a puso (the plan's question)? The
    card of achegety says «Para palabras tomadas de otras lenguas se admiten además d, f y ll, que no cuentan entre
    las 33», and no item asks the name of a letter. Day 3 teaches the capitals («En las letras de dos signos solo se
    agranda el primero: Che, Mba'e, Nde. La ~ y la tilde no se pierden: Ñande, Óga»), and the card of ajepy'apy says
    «El puso nunca abre una palabra: por eso no tiene mayúscula».
12. **The orders of a class** (day 1). In the reading, the plan's, Susana writes «Eipe'a pe aranduka.» and «Upéi
    emboty pe aranduka.»; eipe'a, «abrí (vos)», and emboty, «cerrá», are cards («Lo contrario de eipe'a»), and
    a1u08d1.k1 asks eipe'a for a book. No line has pe'a or mboty beside aranduka or kuatia. emboty closes a door in
    two lines of cv («Emboty la puerta.»), a window or a panel in software strings and a «círculo» in three lines of
    blogs; the five lines of eipe'a are software strings, one «Abrir para todos» and four «Desactivar» or «Eliminar»;
    the dictionary gives pe'a «abrir», «destapar» and «sacar» among others, and mboty «cerrar» and «tapar». Is a book
    opened and closed with these two? Four of the day's eight words have lines in the two software sources only, where
    they stand for a button or an instruction: ehai (17 lines, «Escribir mensaje»), eiporavo (19), eipe'a (5) and
    emoñe'ẽ (3). Are they what a teacher says to a pupil?
13. **The review day's reading** (the plan's text, kept word for word). Ana calls Moisés in to a tereré and, at the
    end, asks «Eguerúna ne guampa. Ani nderesarái!»; the question is what Moisés has to bring. The plan wrote «nde
    guampa», and it is ne since the blind solve («Settle first», 17); neither has a line. Moisés is already at her
    door, and a tereré round is usually served from one guampa, the host's: would Ana ask a guest to bring his own,
    and does «¡No te olvides!» follow it? A newspaper has a man who carries his («Agueraha che termo ha che guampa»,
    «Llevé mi termo y mi guampa»). This doubt is the fixer's; neither the writers nor the checkers raised it.
14. **Three notes from a mother** (days 3 and 5, the week test; the plan's item 18). Ana writes to Tania before the
    outing, Rosa leaves a note for Tomás on the fridge, and the test's note is Ana's to Genaro. All three are signed
    «Nde sy» (3 lines of cv), and two close with «Eñangarekóke» before it («Settle first», 4). «Che rohayhu» closes
    Rosa's and is a card («Para cerrar una nota o un mensaje a alguien querido»): its 3 lines are one source's («che
    rohayhu avei», «también te amo»). Is it what a mother writes to a child? In the same note «ne rembiapo» is «tu
    tarea», and the reading's help gives it («Tembiapo (unidad 6) cambia la t por r, como téra en nde réra, y delante
    de una palabra nasal nde pierde la d: ne (unidad 4)»). The plan wrote «nde rembiapo» («Settle first», 17). ne
    rembiapo has 6 lines and che rembiapo 8, and where their Spanish is given it is a grown person's work, task or
    project («mi trabajo», «mi proyecto», «mi labor»), not a school task; cv has «Hetaiterei che rembiapo.». Is a
    child's homework tembiapo? And «Ajúta asajepyte.» is «voy a venir al mediodía» (asajepyte has 2 lines, neither
    with a verb in -ta).
15. **The frames of day 1's pairs, and «Peju, jakaru!»** (the plan's item 18). The pairs of day 1 are heard in short
    frames, so that the r is heard: «Nde reju.» and «Eju ko'ápe.», «Nde reho.» and «Eho ógape.», «Nde rejapo.» and
    «Ejapo chipa.». Five of the six have no line («nde reju», «nde reho», «nde rejapo», «eho ógape», «ejapo chipa»);
    cv has «eju ko'ápe ha eitykua chéve terere». «Eho ógape.» is an example too (a1u08d1.p1.x3), and the review day
    builds «Ehóke ógape, Tomás!» (a1u08d6.d5). «Peju, jakaru!» (a1u08d1.p2.x4 and a row) has no line; cv has «Eju
    jakaru.» twice. Does one say «Nde reju.» as a sentence?
16. **The answer to an invitation** (day 2, the week test). «Néi, jaha.» answers «Jahápy, Ana!» (a1u08d2.p2.x4) and
    «Upéi jahápy!» (the listening of day 2). In a1u08t.19 it is also the right reply to Rosa, who pours tereré in her
    patio and calls «Ejúpy jaterere.»: «A una invitación se le dice que sí con Néi, jaha». There the one who answers
    is called to come, not to go with her. Is «Néi, jaha.» said then, or does one answer with ju? The plan asks the
    same of «Ajúta» and «Aháta» (its item 6). néi, «bueno, dale» (the plan's item 17), has 36 lines, 28 of them in one
    source, where it opens a sentence as «bueno…»; «néi, jaha» has none.
17. **nde or ne before a nasal noun** (day 5, the review day, the week test; unit 4 day 1). Unit 4 teaches that nde
    loses its d before a nasal word («con ~, o con m, n, ñ, mb, nd, ng, nt»): the rule row of a1u04d1.p2 shows «ne
    memby», «ne ramói» and «ne angirũ», and its mistake is «nde memby» («se entiende, pero no se escribe así»). Units
    4 to 7 write it so (ne memby, ne angirũ, ne rembireko). Unit 8 had nde before four nasal nouns, all four in
    readings: «nde rembiapo» (day 5) and «nde guampa» (the review day), which were the plan's, and «nde ramói rógape»
    and «nde aranduka» (the note of the week test), the writer's. No answer hung on it; the solver saw it. The texts
    side with unit 4: ne rembiapo has 6 lines and «nde rembiapo» none, ne ramói 2 and none, ne aranduka 1 and none, ne
    marandu 4 and none, and it is the same with memby, angirũ, akã, ñe'ẽ, korasõ and mitã; before an oral noun they
    have nde and never ne (nde réra 11 lines, nde ru 8, nde róga 7, nde sy 3, nde kuatia 2). The one exception met is
    «nde rendápe», 1 line beside 2 of ne rendápe. So since 30 December 2026 the four read «ne rembiapo», «ne guampa»,
    «ne ramói rógape» and «ne aranduka», the help of day 5's reading names the rule («Settle first», 14), and the
    plan's two are changed in the plan as well. The unit's other nde stand before oral words (nde koty, nde réra, nde
    jarýi, nde sy) or are the «vos» before a verb («Nde reju.»). «ne guampa» rests on the rule alone: the texts have
    «che guampa» once and neither ne nor nde before the word. Is it «ne guampa»? And does a word that came from
    Spanish with m, n or ñ in it (guampa, mesa, kamisa) take ne as a Guarani word does? «ne familia» has one line
    («eñangareko ne familia rehe») and «nde familia» none.

### Forms made by rule

- **«Mba'éichapa ojehai?»** (a1u08d5.p1.x3), **«Upéicha ojehai.»** (in a1u08d5.p1.x4), **«Ehaimína chéve.»**
  (a1u08d5.p2.x2) and **«Ahaíta ndéve ko'ẽrõ.»** (a1u08d5.p2.x3): none has a line, and neither has ahaíta alone, which
  is also in rows 2 and 3 of a1u08d5.p2 («Settle first», 10; the plan's items 14 and 21). All four are the plan's, and
  none is the answer of an item: the third is also a line of day 5's reading, which asks something else. ehaimína
  itself has 2 lines, both software strings, and is a key (a1u08d5.d3, the build a1u08d5.e3).
- **rejúta**, in a rule row («Settle first», 7): no line without -pa. **he'u**, in a note («Settle first», 6): one
  line. **eru**, in the card of egueru («También vas a oír una forma corta: eru»): 4 lines.
- **«ne guampa»** («Settle first», 13 and 17), **«Peju, jakaru!»** and five of the frames of day 1 («Settle first»,
  15): no line each. All are the plan's; the first has ne by the rule of unit 4 day 1 since the blind solve.
- Regular forms with no line that stand only as wrong answers, with their meaning told: Pehai, «escriban»
  (a1u08d5.e2), Nderejapói, «no hacés» (a1u08d6.c1), peheka, «busquen» (a1u08d6.d3), and «Reme'ẽ chéve y.» and «Peme'ẽ
  chéve y.» (a1u08d1.e1; reme'ẽ has 12 lines and peme'ẽ 1, neither with chéve).
- Among the options that are wrong by the person or by the sense and are in the texts: reho 9 and peho 3 (a1u08d1.d1);
  Reike 11, Aike 12 and Eke 2 (a1u08d1.d2: «Eke existe, pero es otra cosa: «dormí»»); oguapy 36 (a1u08d1.d3); «Ame'ẽ
  ndéve» 1 (a1u08d1.e1); Oike 457 and Peju 2 (a1u08d1.e2); ehóke 1 (a1u08d2.d1, where the frame makes it «andá acá»,
  which the writer calls artificial; a1u08d2.e1, a1u08t.10); Jaháta 5 (a1u08d2.e2, a1u08d4.e1, a1u08t.10); Rekyhyje 4
  and Akyhyje 2 (a1u08d3.e1); nderesarái 4 (a1u08d3.e2, a1u08d6.k1); regueru 1 (a1u08d4.c1); eremi 4 (a1u08d4.e2);
  Rehai 2 and Ohai 91 (a1u08d5.d2, a1u08d5.e2, a1u08d6.d4); Eguata 4 and Oguata 112 (a1u08d6.d1); Eñemboja 1,
  Peñembojápy 2 and Añemboja 3 (a1u08d6.d2); reheka 2 and eheja 12 (a1u08d6.d3); chemandu'a 13 (a1u08d6.k1); Ndepochy
  4 (a1u08t.12); Agueru 1 and Eguapýna 1 (a1u08t.13).
- Made up as wrong options, no line each. Day 1: eha (two broken strings of a newspaper have those letters),
  eguapykuéra, and the bad form «Ejukuéra ko'ápe!». Day 2: «ke eju», ehoké, ejapoke, epu'ãké, ejupý, peñembojapy,
  eñembojapý, pia'e, pyae, pya'ẽ, and the bad form «Jahapy!». Day 3: «Re'u ani», «Ani re'úi», «Ani repochy», «Ndepochy
  ani», «Ani chepochy», «Ani repokokuéra», «Ani pepokói», «Ani reresarái», «Ani cheresarái», and the capitals of
  «MBa'épa re'u?», «mba'épa reipota?» and «CHe ajepy'apy.». Day 4: eguapyna, ehasaná, eikena, ehendumí, eremina,
  eha'arõmina, and the bad form «ejapomina». Day 5: «Na ehai», ehaí, ehaina, ahái, and the bad form «Eremi che.».
  Review day: Eguatakuéra. Week test: ity, yti, iti, Oju, ejukuéra, «ke eju», eñangarekoke, evy'aké, «Reju ani», «Ani
  rejúi», «Ani repochy», «Ani nderepochy», «Na egueru», eremí, eguerumina, ehechaminá.
- Thin keys, all regular. Day 1: peguapy 1 line (a1u08d1.d3); emopotĩ 2, which is not in the plan's list of commands
  («Emopotĩ nde rekoha», cv, and a software string; the build a1u08d1.d5); pemopotĩ 1 (the build a1u08d1.d6; the line
  is of cv and tells, «Nde ha ne irũnguéra heta ary pukukue pemopotĩ ore rape…», as row 2 of a1u08d1.p2 says a form in
  pe- may: «lo dice la situación»); «eme'ẽ chéve» 2 (a1u08d1.e1); Peike 1 (a1u08d1.e2); epytu'u 2 (the build
  a1u08d1.e3); eipe'a 5 (a1u08d1.k1). Day 2: ejúke 1 (a1u08d2.d1, a1u08t.9); evy'áke 2 (a1u08d2.d2, a1u08d2.e1); ejúpy
  3 (a1u08d2.c1, the build a1u08d2.d6); peguapýke 1 (the build a1u08d2.e3; cv has «Peguapýke.»). Day 3: «ani reju» 2
  (a1u08d3.c1, a1u08t.11); «ani re'u» 1 (a1u08d3.d1); «ani ndepochy» 2 (a1u08d3.d3, a1u08t.12); «ani pepoko» 1
  (a1u08d3.d4); «ani reñe'ẽ» 2 (the build a1u08d3.d5); «ani rekyhyje» 3 (a1u08d3.e1); «ani nderesarái» 2 (a1u08d3.e2);
  «ani pejepy'apy» 2 (the build a1u08d3.e3). Day 4: eguerúna 1 (a1u08d4.c1, a1u08t.13); eha'arõna 1 (a1u08d4.d2);
  ehasána 2 (the build a1u08d4.d5); ejapomína 2 (the build a1u08d4.d6, a1u08t.14); jahána 4 (a1u08d4.e1); ejumi 1
  (a1u08d4.e2); egueraha 1 (a1u08d4.k1). Day 5: ehaína 2 (a1u08d5.d2, the build a1u08d5.d5) and ehaimína 2
  (a1u08d5.d3, the build a1u08d5.e3), all four lines software strings. Review day: «ani rejapo» 1 (a1u08d6.c1);
  peguata 2 (a1u08d6.d1); eñembojápy 2 (a1u08d6.d2); ehóke 1 (the build a1u08d6.d5); eguapýna 1 (the build
  a1u08d6.d6); eguerumína 1 (the build a1u08d6.e3); cheresarái 2 (a1u08d6.k1). And in the notes of the cards: asapukái
  2, «ani reheja» 2, ekirirĩke 1, eñeha'ãke 2, agueru 1.

### Composed sentences

Made from attested pieces and not found whole. Do they sound right?

- The plan's own lines, which are what the learner repeats aloud. Of the fifty examples six stand whole in the texts:
  «Ejúpy jaterere.» (a1u08d2.p2.x0), «Jahápy ja'u terere.» (a1u08d2.p2.x2), «Peñembojápy jakaru.» (a1u08d2.p2.x3),
  «Ani reju ko'ẽrõ.» (a1u08d3.p1.x1), «Ani re'u ko kesu.» (a1u08d3.p1.x3) and «Ani ndepochy.» (a1u08d3.p2.x2). Three
  more are lines of cv but for a word: «Ejapomína terere.» (a1u08d4.p2.x1; cv has «Ejapomína la terere.»), «Eguerumína
  chéve che vosa.» (a1u08d4.p2.x2; cv goes on «rejukuévo») and «Ikatúpa chepytyvõmi?» (a1u08d4.p2.x4; cv goes on with
  what the help is for). The examples of one word are in the texts inside longer lines (Eñangarekóke, Epu'ãke,
  Evy'áke, Jahápy, Eguapýna, Eha'arõna), and «Ani rejepy'apy.» closes one line of cv. Every other example
  (a1u08d1.p1.x0 to a1u08d5.p2.x4), the lines of the two listenings (a1u08d2.r1, a1u08d4.r1), the four readings and
  the three heard lines of the week test (a1u08t.18 to 20, of which the second is the line of cv) were composed by the
  plan from forms it counted. A teacher's ear on these comes first. The plan itself doubts «Peju, jakaru!», «ne
  guampa», «Che rohayhu» and the frames of day 1.
- Day 1: «Moõpa peho?» and «Peho korapýpe.» in a row; «Nde reju che rógape.» and «Peju che rógape.» in the comparison,
  beside «Eju che rógape.», which is a line of the texts; «Eju che rógape ko pyhare.», «Genaro, eho mbo'ehaópe.»,
  «Ikatúpa aike?» «Eike, Rosa.» (cv has «Ikatúpa aike»), «Mitãnguéra, peguapy!», «Tania, Genaro, peju!», «Tania,
  emopotĩ nde koty.», «Tania, Genaro, pemopotĩ korapy.» (no line has mopotĩ with korapy; the sentence was written
  after the blind solve), «Eme'ẽ chéve y.» (the texts have «Eme'ẽ chéve peteĩ guavirana'ã»), «Epyta ha epytu'u.»; in
  the notes of the cards «Ere chéve» and «Eiporavo peteĩ aranduka» («eiporavo peteĩ» has 11 lines, all software
  strings).
- Day 2: «Tania, ejúke ko'ápe.», «Ejúpy che rógape!» (the texts have «Jahápy che rógape»), «Eñangarekóke, Rosa!»,
  «Ejúpy, Moisés!» in its new scene (cv has «Kola ejúpy, ápe nde rekéta»), «Jahápy, Rosa!», «Mitãnguéra, peguapýke!»;
  in the note of néi «Néi, jaha.» («Settle first», 16).
- Day 3: «Nderejúi che rógape.» and «Ani reju che rógape.» in the comparison; «Ani re'u pe chipa!», «Ani reju ko
  ka'aru.», «Ani ndepochy, Ana.», «Genaro, ani reñe'ẽ Tomás ndive.» (cv has «Ani reñe'ẽ Carlos ndive.»), «Aníke repyta
  okápe, Tomás!», «Mitãnguéra, ani pejepy'apy.»; «Che ajepy'apy.» among the four sentences of a1u08d3.k1. «Ani
  rekyhyje.», the key of a1u08d3.e1, is a line of a blog, and «Omombo yty», in the note of omombo, is in one long line
  of a newspaper.
- Day 4: «Egueru y.» and «Eguerumína y.» in the comparison; «Tania, eguerúna mbujape.», «Eikéna ha eguapy.»,
  «Emañami.» (cv has the word alone), «Ehasána, Rosa.», «Ana, ejapomína chipa.», «Jahána távape, che sy!» as the check
  left it, «Samanta, ejumi ko'ápe.» (cv has «Ejumi ko'ápe sapy'aite.»), «Eremína chéve: moõpa oiko Teresa?»; in the
  notes «Emoĩ mesápe», «Ehechauka chéve», «Ejerure y» (no line each) and «Ejapo jey» (one).
- Day 5: the question with other words («sal», «leche», «perro», «queso») and its answers «Oje'e kamby.», «Oje'e
  juky», «Oje'e jagua», «Oje'e kesu»; «Mba'épa he'ise «sy»?» in the comparison; «Ehaína ko ñe'ẽ, Ana.», «Ahai peteĩ
  kuatiañe'ẽ che angirũme.», «Ehaína ko'ápe, Rosa.», «Ehai jey, Karina.» (a software string has «ehai jey nde
  ñe'ẽveve»), «Ehaimína nde réra ko'ápe.» (a software string has «ehai nde réra»); and, as wrong questions, «Mboýpa
  ovale kamby?» and «Oĩpa kamby?».
- Review day: «Nde reju ko'ápe.» and «Eju ko'ẽrõ.» in the comparison, whose other six sentences are examples of the
  days; «Ani rejapo chipa ko árape, Samanta.», «Peguata mbeguekatu!», «Eñembojápy, Moisés!» (cv has «Ramíro
  eñembojápy»), «Genaro, eheka kotýpe.», «Mba'épa rejapo, Karina?» «Ahai che réra.», «Ehóke ógape, Tomás!», «Eguapýna,
  che sy.», «Aníke ndejapu!» (cv has «Ha aníke ndejapu.»), «Oje'e kuatiañe'ẽ.» and «Ndaipóri kuatiañe'ẽ.», «Karina,
  eguerumína chéve che haiha.» («che haiha» has no line).
- Week test: «Eju pya'e, Tania!» (2), «Eñe'ẽ mbeguekatu, Teresa.» (3), «Epyta sapy'ami, Ana.» (5; a blog has «epyta
  sapy'ami»), «Tomás omoñe'ẽ peteĩ marandu.» (6), «Eju chendive, Tania.» (7), «Samanta, Tomás, peju mesápe!» (8),
  «Jahápy, Juan!» (10), «Ani reju ko pyhare.» (11), «Ani ndepochy, che sy!» (12), «Eguerúna kamby, Vicente.» (13), and
  the note of 15 to 17, the writer's: «Aha Ka'akupépe. Ajúta ko pyhare.», «Ejogua mbujape ha upéi eho ne ramói
  rógape.» (ejogua has 1 line, «ne ramói» 2 and «che ramói» 7), «Ani reheja ne aranduka ógape.» («ne aranduka» has 1
  line), «Eñangarekóke! Nde sy». Its two ne were nde until the blind solve («Settle first», 17).
- mbeguekatu with walking and with speaking, which the writer was least sure of («Peguata mbeguekatu!», a1u08d6.d1;
  «Eñe'ẽ mbeguekatu», a1u08t.3). The texts have «oguata mbeguekatu» twice in one academic source, of things that go
  slowly, «Opu'ã rire oguata mbeguekatúpe.» and «…oguata mbegue.» in cv, and «Oñe'ê mbeguekatu asy ikatu haguéicha.»,
  «Está hablando tan despacio como puede».

### Notes that rest on inference

- Glosses that a teacher should confirm, and where they stand. The plan's own list: néi, «bueno, dale» (the card of
  day 2; «Settle first», 16), and manduvi, «maní» (the dialogue a1u08d5.p1.x4 and a row; 4 lines). In the cards:
  mbeguekatu, «despacio» (19 lines), with katu glossed «bien» in its parts (the dictionary has «bien», «muy» and
  «pero»); eñangareko, «cuidá, cuidate» («Settle first», 4); ekirirĩ, «callate, hacé silencio» (1 line); eñemboja,
  «acercate» (1 line; the dictionary has «arrimarse»); eñeha'ã, «esforzate, hacé el intento» (3 lines); japu,
  «mentira», which the dictionary also has as a verb, «mentir»; kuatiañe'ẽ, «carta» (13 lines: «carta» in three, and
  mostly «documento» in the others; the dictionary has «libro, carta»), which a1u08d5.d4 and a1u08d6.e2 use; haiha,
  «lápiz, lapicera» (3 lines, «lápices»); marandu, «mensaje, aviso» (524 lines, whose Spanish says «información» or
  «informe» most often and «mensaje» in 57; the card says «También es «noticia»», and a1u08t.6 asks «un mensaje»
  against «una carta»); tai, «letra» (8 lines); kuatia, «papel» («También es «documento»»); «Che rohayhu», «te
  quiero». In the pairs of day 4: ehechami, «fijate un poquito», ehechamína, «fijate, por favor», eremi, «decí nomás»;
  and Emañami as «Mirá un poquito.», the key of a1u08d4.d3 (its two lines are the word alone and «ha'e he'i emañami»,
  «ella dijo mira»). The pair gloss of eñangarekóke is «cuidate mucho» since the check (it was «cuidate, eh», which
  the day keeps for the serious -ke); a gloss is shown beside the pair and not said.
- Glosses of parts, in the cards and the examples: e- as «vos: orden»; mo- as «hacer» (emoñe'ẽ, «hacer hablar» what is
  written; emoĩ, «hacer estar»); -uka as «hacer que otro lo haga» (ehechauka); -ke as «en serio» or «con cariño»; -py
  as «dale»; -na and -mína as «por favor»; -mi as «más suave» (eremi) and as «chiquito» (sapy'ami); ani as «no
  (prohíbe)»; nde- as «vos: estado»; pochy as «enojo»; evy'a as «alegrate»; je- as «se» (ojehai); -ha as «lo que sirve
  para eso» (haiha); oka as «afuera, lo de afuera» (okápe). chepytyvõmi is «ayudame» whole (row 4 of a1u08d4.p2: «así
  se pide ayuda: aprendela entera»): the che- that means «a mí» on a verb is not explained.
- Stress and syllables written by the course's rules, not from a source: e-he-KA, e-mbo-TY (day 1); e-JÚ-py, ja-HÁ-py,
  and ja-ha-PY for what is not said (day 2); o-sa-pu-KÁI, o-mo-MBO, y-TY (day 3); e-gue-RÚ-na, e-ha-SÁ-na, e-re-MI,
  e-he-cha-MI, e-gue-ra-HA, e-je-ru-RE, sa-py-'a-MI, me-SA, ereMI, ejapoMÍna (day 4); kua-ti-A, ha-i-HA, ma-ra-NDU
  (day 5); e-mbo-ho-VÁI (the review day). What the unit says of the four endings rests on how the texts write them,
  and no speaker was heard: «-ke no se lleva el acento», -py «tampoco», «-na no se lleva el acento», and «-mi sí se
  lleva el acento: suena fuerte, y al final de la palabra va sin tilde». The sound step of day 2 adds that the ending
  «suena bajito». The reasons of the spelling items say where each word is strong («Eho suena fuerte en la o», «Eike
  suena fuerte en su última e», «la fuerte de hai es la i»).
- Rows the writers added to the plan's: «Con varias personas, pe- y la misma -ke» (peguapýke; row 5 of a1u08d2.p1),
  and the two of day 3 that «Settle first», 7 and 8, quote (no -ta after Ani; the i of nderesarái).
- Notes, with what they rest on. The two that the plan asked for: «Si decís de qué te olvidás, esa palabra lleva -gui,
  «de»» (the card of cheresarái; the plan counts four lines of resarái with -gui and none with a bare thing: «ani
  nderesarái upévagui», «nderesarái orehegui»); «Si nombrás lo que se toca, lleva rehe detrás: eso queda para más
  adelante» (the card of opoko; «Ani repoko che pizza rehe.»). And «Reju ko'ápe también es guaraní, pero cuenta:
  «venís acá»» (the mistake of a1u08d1.p1); «Peju es «ustedes vienen» y también «¡vengan!»: lo dice la situación» (a
  row of a1u08d1.p2; a1u08d1.d4 asks it). The mistake of a1u08d5.p2, «Eremi che.» against «Eremi chéve.», is told in
  its note and asked by no item.
- The helps of the readings: ñe'ẽ as «hablar» and «palabra» (day 1), ehenói as «la orden de ahenói, «llamo» (unidad
  5)» (day 3; ehenói has 6 lines), and «ne rembiapo», with the two changes it shows, t to r and nde to ne (day 5;
  «Settle first», 14 and 17).

### Pedagogy and keys

- **How an accent is asked.** The build compares the options of an item, and the pieces of a build, without their
  acute accents, capitals, spaces, hyphens and punctuation, and refuses two that are then the same; a nasal tilde and
  a puso are kept. So a slip cannot stand beside its right form (ejúke and «ejuke», Jahápy and «Jahapy», Mba'e and
  «MBa'e»), which is how the plan first designed four items of the week test and the words check of day 3. The unit
  asks the accent over four different words, one of them written right, under «Cuál está bien escrita»: a1u08d2.d2
  (-ke), a1u08d2.d4 (-py), a1u08d4.d2 (-na), a1u08d4.d4 (-mi and -mína), a1u08d5.d3 (the forms of hai), a1u08t.9 (-ke)
  and a1u08t.14 (-mi); and the capital over four sentences (a1u08d3.k1). The pairs themselves stay in the mistakes,
  which the build does not compare: «Jahapy!» and «Jahápy!» (a1u08d2.p2), «ejapomina» and «ejapomína» (a1u08d4.p2).
  Since 29 December 2026 the plan says so, in its «Items» and in the four lines of its week test. The five items of
  the days tell their rule in the stem («-ke no se lleva el acento», «-mi sí se lleva el acento»); the two of the test
  do not. «ehaimina» is not a wrong option of a1u08d5.d3, because one software string writes it so. The solver, who
  had the questions without the lessons, noted that the key of a1u08d4.d2 is right by a rule its stem does not give:
  eha'arõna has no acute at all, the stem says only «-na no se lleva el acento», and a learner who looks for the acute
  finds no option with one in its place and is left to rule out the other three. The day's page has the rule (row 3 of
  a1u08d4.p1, «Si la vocal fuerte ya lleva ~, no se agrega nada», and the example «Eha'arõna.»), and the reason of the
  key says it again, so the item stands. Should its stem say it too? The label «Cuál está bien escrita» stands over
  three stems that say «Solo uno está bien escrito» (a1u08d4.d2, a1u08d4.d4, a1u08t.14), as it does in units 3, 6 and
  7: it names the kind of question.
- **The week test against the plan.** Items 10 and 13 are not what the plan first asked: its wrong options there were
  accent slips («Jahapy» and «Jahapý»; «Egueruna y»). Item 10 has another person and the verb with -ta beside its key
  (Eñembojápy, Jaháta, Ehóke, Jahápy), and so asks again what a1u08d2.e2 asked: the same Spanish («¡Vamos, dale!»),
  the same key, and Jaháta in both. Item 13 has «Na egueru» where the slip was meant; Regueru stood there until the
  check, and the item was then answered by the person alone. Item 12 shares its key and «Ani repochy» with a1u08d3.d3.
  The test asks the accent of -ke and of -mi (items 9 and 14) and nowhere that of -py or of -na. Three items do not
  ask the days' own sentences, as unit 7 learnt: 7 has «Eju chendive» (the plan: «Eju ko'ápe», the example
  a1u08d1.p1.x0), 11 «Ani reju ko pyhare.» (the days have ko'ẽrõ and ko ka'aru) and 13 «Eguerúna kamby» (the plan:
  «Eguerúna y», the example a1u08d4.p1.x1); the plan keeps its own sentences. The three heard lines are the plan's and
  stand as the voice tried them, though all three are made of sentences of the days: «Eju ko'ápe. Eguapýna.» (two
  examples), «Ejúpy jaterere.» (a1u08d2.p2.x0, the review day's mission) and «Eguerumína chéve juky.» (which closes
  day 4's listening); what is asked is the reply. The note of items 15 to 17 is signed «Nde sy» and names no Ana, so
  the third question is «¿Cuándo vuelve la mamá de Genaro?», and the explanation says who she is. The eight grammar
  questions take the eight points of days 1 to 4; day 5's two are asked by the review day, whose ten grammar questions
  take the ten points of the week. The solver noted that yty (item 4) is in no other question of the unit, and
  egueraha (a1u08d4.k1) in none either: each is a card of its day, yty one of day 3's four words to write, and «ity»,
  «yti» and «iti» have no line.
- **Builds of two tiles**, which are a coin toss: a1u08d3.d5 (ani, reñe'ẽ), a1u08d3.d6 (ani, ke), a1u08d3.e3 (ani,
  pejepy'apy) and a1u08d5.d6 (mba'éichapa, oje'e), and since the blind solve a1u08d1.e3 (e, pytu'u): five of the
  unit's eighteen, after unit 6's four and unit 7's seven. The solver called the first four a coin toss as well. All
  three builds of day 3 are of two, and the exam's asks what the drill's asked: Ani before the verb. The writers and a
  checker looked for longer ones and found none they could stand behind: after Ani and its verb the other words can go
  in more than one order (okápe and pyhare in «Ani resẽ okápe pyhare.»), no Ani piece may stand beside an e- piece
  («Settle first», 7), and in the question of day 5 guaraníme and the quoted word stay in the fixed text («Settle
  first», 10). The hints of a1u08d3.d5 and a1u08d3.d6 name the order; the hint of a1u08d5.d6 named it until the check
  and now says «Son las dos palabras que abren la pregunta de hoy».
- **The two builds of day 1 that had two orders**, a1u08d1.d6 and a1u08d1.e3. Until the blind solve each was a
  sentence of two commands joined by ha, with the two verbs and ha as its three pieces: «Pehendu ha pemaña.» and
  «Epyta ha epytu'u.». At the check the capital of the first piece went, because it placed the piece (the pieces are
  in lower case in every build of units 6 to 8 but the place name of a1u07d1.d5). After that only the Spanish of the
  scene («Escuchen y miren», «Quedate y descansá») decided between two orders that are both good Guarani («Pemaña ha
  pehendu.»), and the solver wrote so of both. The content brief asks that a build fit one order, so neither is a
  sentence build now. a1u08d1.d6 builds one word of pe, mo and potĩ in «Tania, Genaro, pemopotĩ korapy.», right after
  a1u08d1.d5, which builds emopotĩ for one child: the same verb with the beginning for several. a1u08d1.e3 keeps its
  sentence, with «Epyta ha» in the fixed text and epytu'u built of e and pytu'u, as a1u03d2.e3 does («Apu'ã ha», then
  a and mba'apo). No sentence of three pieces was found of which one could say that it fits one order only: two
  commands change places around ha, and the texts also chain a command of going with a second command and no ha («Eho
  ejoguave kesu.», cv; five lines of the kind), so a sentence that opens with Ha could not be ruled out either. Since
  30 December 2026 the plan's «Items» says that two commands and ha are not the pieces of a build. The unit now has
  fifteen word builds and three sentence builds, each of those three of two pieces. Can a teacher give a short
  sentence of three or four words, with a command in it, that can be said in one order only?
- **Word builds.** Fifteen of the eighteen builds make one word of its pieces (e, ju, py; e, hasa, na; e, japo, mi,
  na), and the pieces carry no accent; after the answer the screen shows the whole word with its accent and says why,
  as in units 6 and 7. Twelve of the fifteen words have one (all but emopotĩ, pemopotĩ and epytu'u). So in no build
  does the learner place the accent, which is the unit's spelling point: the seven items above ask it. The solver
  noted it on all twelve, and that the pieces of five of them, read as they lie, give a spelling that another item of
  the unit shows as wrong: «eñangarekoke» (a1u08d2.d5, and a1u08t.9), «eguapyna» (a1u08d6.d6, and a1u08d4.d2),
  «eremina» (a1u08d4.e3, and a1u08d4.d4), «ehaina» (a1u08d5.d5, and a1u08d5.d3) and «eguerumina» (a1u08d6.e3, and
  a1u08t.14). Nor can the accent ride on a piece: it is on hai in ehaína and on mi in ehaimína. While the pieces are
  placed the frame shows them side by side as they are; once answered, the drill, the exam and the notebook show the
  item's own whole word (Eñangarekóke), never the pieces run together. It is the same with the capital: ten builds
  open their sentence with a piece in lower case (a1u08d2.d5, a1u08d2.d6, a1u08d3.d6, a1u08d4.d5, a1u08d4.e3,
  a1u08d5.d5, a1u08d5.d6, a1u08d5.e3, a1u08d6.d5, a1u08d6.d6), in a unit whose day 3 teaches that a sentence opens
  with a capital (a1u08d3.k1), and the sentence shown after the answer has it. A capital on a piece would say which
  piece goes first.
- **A reading or a listening told beforehand.** Four places gave in Spanish what a reading, a listening or a heard
  item of the test then asked, and were mended at the check, as unit 7 day 5 had been. The stem of a1u08d1.d3 had
  Susana ask all the children to sit, which is the question of the day's reading; it is Rosa's class now. The intro of
  day 2's words gave the order of the morning, which the listening asks; it no longer does. The stem of a1u08d3.e2 had
  Tania and the call to her grandmother, which is the answer of the day's reading; it has Samanta and her plants now.
  And the build a1u08d2.d6 had the scene of a1u08t.19 (Rosa pours tereré and sees Moisés go by); it is an asado at
  Ana's now. What still helps a little: the intro of day 1's words and a1u08d1.k1 say that the orders about the book
  are for Karina, which rules out one option of a1u08d1.r1 («Que abran el libro.»), and the first line of the passage
  is the example a1u08d1.p2.x1 with its Spanish, the plan's. The question still needs the passage to tell which line
  is for everyone.
- **The two listenings.** Day 2's asks what Ana and Genaro will do first; day 4's asks what Casimiro asks for last.
  The narrator's four lines are the only things said in the unit that the plan does not have: «Es temprano en la casa
  de Ana. Ana despierta a su hijo Genaro. ¿Qué van a hacer primero?» and «¿Qué van a hacer primero Ana y Genaro?»
  (a1u08d2.r1); «Almuerzo en la casa de doña Ramona. Ana atiende a su abuelo Casimiro. ¿Qué le pide Casimiro al
  final?» and «¿Qué le pide Casimiro a Ana al final?» (a1u08d4.r1). Every example, pair, card and heard line is the
  plan's, letter for letter. The Spanish under the plan's dialogues and listening lines is the writers'; it is shown
  and not said.
- **The card of achegety** may have no audio: the plan settles it when the audio is made. The word is not one to spell
  and stands in no pair, round, mission, listening or heard line; it is written in the sound notes of day 5 and of the
  review day, in a1u08d5.k1 and in the notes of the cards tai and marandu.
- **Where the keys stand.** The screens do not shuffle options. The words checks of days 1 to 3 were all keyed in the
  fourth place; two moved at the check, and the six now stand 3, 4, 1, 2, 1, 1 (the checker put a1u08d1.k1 in the
  second place; it is in the third, because day 1 would have had four keys in the second). The check of the comparison
  is keyed 2, 3, 1, 1, 3, 2 over the six days and the skill question 2, 2, 3, 3, 3, 4; the week test has five keys in
  each place. Of the 63 questions with four options the key is in the first place in 17, the second in 15, the third
  in 17 and the fourth in 14; of the eleven with three, in 3, 4 and 4. The solver counted the same over the 74: 20,
  19, 21 and 14. The key is alone the longest option in 8 of the 74 by a count of characters (in 7 by a count of
  letters), and twice by far, on one page: a1u08d5.c1 (34 letters against 21 and 14) and a1u08d5.d1 (36 against 23, 19
  and 11). There the key is the day's whole question with guaraníme, and a wrong question cannot be lengthened with
  that word («Settle first», 10). A learner who picks the long one gets both.
- **Two budget lines of the plan are passed by the plan's own content.** The sound note of day 5 has five sentences
  (the plan's four and the one the brief asks for words to contrast) and the review day's has four, where the plan
  says two or three short ones; the review day's four words to write again are the plan's and have 37 letters between
  them, where the plan says about 30. Neither costs a minute: by the page's own table the six days come to 931, 938,
  938, 955, 955 and 804 seconds, and each says 15 minutes.
- **`point`s a reader might place elsewhere.** a1u08d5.e2 (Ehai, Rehai, Ohai, Pehai) names a1u08d1.p1 since the check:
  its options are one verb in four persons, and day 5's page says only «ehai manda». a1u08d6.d4 has three persons of
  hai and ehaimína and names day 5's point 2, whose row says «Con a-, de «yo», contás». a1u08d4.e1 (Jahána) names day
  4's point 1, where Jahána is the last row.
- **The Spanish of a scene.** Ten stems gave the Spanish of an order plainly while the Guarani line under them ends in
  «!»; they carry «¡…!» now, as the examples and the test's stems do (a1u08d1.d3, a1u08d1.e2, a1u08d2.c1, a1u08d2.e3,
  a1u08d3.c1, a1u08d3.d1, a1u08d3.d4, a1u08d4.e1, a1u08d6.d1, a1u08d6.d2). The lead kept them on 30 December: the
  content brief keeps exclamation marks out of what the course itself says to the learner, and the Spanish of a line
  that someone says in a scene is that line, with its marks (the brief says so now, and units 6 and 7 write it the
  same way). Twelve scenes of the days close «…!») and one «…?»), with no full stop of the scene's own; a1u08d6.d5,
  which alone had one, has lost it.
- **What else the check changed.** The reading's help of day 1 opens «Una ayuda:» as days 3 and 5 do (it said «Una
  palabra nueva:» of ñe'ẽ, which is not new). Two reasons of day 4 say which e of eike is strong (a1u08d4.d1,
  a1u08d4.d2). The hint of a1u08d6.d6 said «El «por favor» no es una palabra aparte», more than the course may say,
  since speakers also put «por favor» into a Guarani sentence (the plan's ruling 1.13); it says «no hace falta una
  palabra aparte» now, as day 4 does. The explanation of a1u08d6.e2 lost a quotation inside a quotation.
- **What the blind solve added.** The solver had the 92 questions and the texts, nothing else, and looked up the forms
  of the keys: each one looked up has lines. The notes are in their places above: the cue of -ke («Settle first», 1),
  «pasá» for two verbs (5), -ti after Ani (7), the order of the letters (11), nde before a nasal noun (17); and, in
  this part, the accent and the capital that no piece of a build carries, the two builds of day 1, the rule behind
  a1u08d4.d2, the label over three stems, the place of yty and the count of the keys. Two more things the solver saw
  need no change: the forms in -py are almost only in Common Voice, as one expects of speech, and a few short examples
  are lines of the texts as they stand («Ejúpy jaterere», «Ani ndepochy», «Peguapýke»), which no writer could avoid.
  After the solve the two builds of day 1 and the four nde were changed, and with them the plan: its two readings, its
  list for a native teacher and its «Items».
