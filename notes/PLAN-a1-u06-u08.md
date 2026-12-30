# Plan for A1 units 6, 7 and 8

Written on 7 December for the three people who will write unit 6 «Ayer y mañana», unit 7 «En el mercado y en la mesa» and unit 8 «Pedir, mandar, prohibir». It was revised on 13 December after an independent critic went through it (27 objections, each decided on its evidence) and after the lead's notes on the voice, and corrected once more on the same day, after a second, independent check (six objections) and after the lead had every line that is said run through the course's voice. It decides the language so that a writer does not have to. The titles and the sound focus of every day come from `content/levels.json` and are fixed. The lead changed two of the foci on 13 December, because the voice cannot say the words they named (unit 6 day 5 and unit 7 day 2): this plan gives every focus as the syllabus now has it, and a writer copies the string into the day's `words.sound.focus` exactly. Everything else here was checked against the texts at hand (36,424 lines of Guarani from newspapers, blogs, everyday recorded sentences, school and Academy material, software strings) and against units 1 to 5 as they stand.

## How to read this plan

- A number in brackets after a Guarani form is the number of lines of the texts that hold that form: «aháta (22)». Many lines in several sources means the form is safe. One or two lines means it exists and may be rare. «(0, by rule)» means no text has it and the plan makes it by a solid rule: such a form may stand in an example or in a reading, it is never the only right answer of a question, and it is on the list for a native teacher at the end.
- «cv» is the collection of everyday recorded sentences; it is the closest thing in the texts to how people speak. «abc» is one newspaper, and it often spells its own way.
- Guarani is written here exactly as it must be typed: the puso is the straight apostrophe, g̃ is g followed by the combining tilde, and no acute accent ever sits on a vowel that carries the nasal tilde.
- **The round «Decir» and the mission.** **(say)** marks an example that a learner can say aloud as his or her own: one speaker, one line, no name in front, nothing after a question mark. The app takes such examples by their place and not by this mark. The round of a study day is the first one-line example of point 1, the first one-line example of point 2 and the second one-line example of point 1. The round of the review day is the last one-line example of days 1, 3 and 5 of the unit. So keep the examples in the order given here. Each study day ends with a line «Round» that names its three phrases, and each review day names its three. None of these phrases has a cast name, «sábado» or «domingo», a Spanish number or the words kílo and achegety in it, and on a day that teaches asking one of the three is a question. **(say; mission)** marks the example that makes the day's mission. Set `mission` in the day's JSON by hand to the id given in 5.4; do not leave it to the rule.
- **Size of a day: a typical day of unit 5, so that the page says «unos 15 min».** By the app's own reckoning the days of unit 5 come to 16.0 to 17.4 minutes, and the page says 15 below 17.5 and 20 from there. A day built to unit 5's largest size on every axis at once would say 20. No day of units 6 to 8 may say more than 20, and most must say 15. The budget for a day:
  - each point has four rule rows (five in one of the two at most), five examples, the last of them usually a short dialogue of two lines, and one mistake;
  - the two points together hold at most about 520 words on the page, counting everything a learner reads in them: the rule rows, the examples with their Spanish and their parts, the note of the mistake;
  - the comparison has three forms and one check; the drill has six items and the exam three;
  - the words lesson has eight words, four of them to spell with at most about 30 letters between them, and three pairs in the sound step under a note of two or three short sentences. A word to spell must have a letter the pad asks for (a nasal vowel or g̃, a vowel with its accent, the puso, ch, mb, nd, ng, nt, rr, or y, k, h, j): a word with none, like guasu, gives the pad nothing to ask. The step dictates the word with the clip of its card, so a word the voice cannot say alone is not a word to spell either (kílo, achegety). On a review day the words to spell must be among its eight words, or the build refuses the day;
  - a listening has a narrator line, four spoken lines and a narrator line; a reading has 22 to 28 Guarani words in five or six lines and `seconds` 60 or 75.
- **How the page reckons the minutes** (`daySeconds` in `project/gn-course.js`): it takes the middle of a brisk and a careful learner. In seconds that is about 466 for what every day has (the round, the drill, the exam, the eight words, the checks), about 60 for the skill item, 0.42 for each word read in the two points, the comparison and the note of the sound step, 6 for each example, 7.5 for each pair and 2.8 for each letter of a word to spell. The page says 15 while the sum stays under 1,050. The budget above comes to about 1,000. The build does not check this: reckon the day before handing it in.
- Skill items alternate as in unit 5: reading, listening, reading, listening, reading, and the review day is a reading.
- **The voice.** Every example of a point, every word of a words list, every pair of a sound step, every line of a listening, every heard line of a week test and every phrase of the round is said by the course's synthetic voice (`sound/VOICE.md`). The woman's voice says the words, the pairs and every one-line example; a line of a dialogue or of a listening is said in the voice of the person who says it; a Spanish number alone is said by the Spanish voice. A line the voice says wrong is left without audio. That is acceptable for a word the market needs and for one or two examples of a day, which this plan marks «written only» (the key of such a line is named in `sound/silent.json`, so that the voice tool neither says it nor stops on it), and for nothing that a question is heard through. What the voice cannot say, and what follows from it:
  - the l, except in «ovale» said by the woman's voice. «kílo» is a word of unit 7 day 2 without audio and stands in one example, which is written only. No other word with l is used, and no Spanish word with l stands inside a line that is said («sal», «leche»).
  - «mil», and so every price. The Spanish voice has one recorded price, «Diez mil.», and that is the only price in a line that is heard.
  - «sábado» and «domingo» (a bare d): only in readings and in examples marked «written only».
  - a word that opens with r and is said alone (a hum instead of the tap: «Reju.» alone was heard wrong), a bare «Eju.», and «y» alone. In a sound step such a word goes in a short frame («Nde reju.», «Eju ko'ápe.», «Aipota y.»), and the day says that the pair is made of frames. In a listening or a heard test line a sentence that opens with a re- form is given to a man: the man's voice was heard right there and the woman's was doubtful. The three one-line examples that open with a re- form, which the woman's voice says («Rejútapa ko'ẽrõ?», «Rejútapa chendive?», «Rehótapa távape ko jueves?»), were heard right in the trial of 13 December and stay. In unit 8, where a lost r turns reju into eju, no heard line opens with one.
  - a v or a g at the head of some words, when the word is said alone. A word card, a pair card and the dictation of the spelling step play the word alone, and there «vosa» is heard «mosa» and «guata» is heard «guasa», each in twelve takes of twelve. Inside a sentence the same words are said right. So vosa is a list word of unit 7 day 2 without audio on its card, as kílo, and is not a pair word; guata is not a pair word, and no sound note gives it as a word to listen to (aguata, jaguata and jeguata are said right).
  - «achegety» said alone (heard «achehety» in twelve takes of twelve). It stays a list word of unit 8 day 5, and its card may or may not get audio. It is not a word to spell, and it stands in no phrase of a round, no mission, no pair, no listening line and no heard test line. Written examples and notes may have it.
  - rr (one tap: «arro» comes out «aro», alone and in a sentence, in both voices; the word is out of the course for good) and f.
  - a pair of words that differ only by a nasal vowel, only by the stress or only by a capital letter. Such a pair has nothing to hear and is replaced by words to contrast. Of the two words of a pair the app plays one, fixed by the two words as they are typed, so both must be words the voice can say.
  - «Héẽ»: alone it is silent, and inside a line it is unsteady (one short vowel in 9 of the 14 clips of units 1 to 5 that hold it). No line of this plan that is said has it: the yes is the verb again («Rehótapa? Aháta.»). Readings and written options use it freely.
  - a name with a hyphen and an ending («Ramona-pe», «Tania-pe», as the rule row of unit 5 day 5 writes them). The voice tool stops on a hyphenated word until `sound/respell.json` lists it, and the one such word that units 1 to 5 gave the voice, Argentina-gua, is in clips that stay silent. No line of this plan that is said has one: the person who is met, called or written to is a common noun with -pe or -me (che sýpe, che angirũme). Readings and written items may use the hyphen.
  - a line that opens with Vicente or Juan. «mbo'ehaópe» plays inside the sentences of units 1 to 5 and failed in a clip of two words («Aike mbo'ehaópe.»): it stays in examples of three words or more and out of the phrases of the rounds.
  - Heard right in the trial of 7 December, in both voices unless said: «Ejúke!», «Ejúpy!», «Ejumi.», «Eguerumi chéve y.», «Ahákuri távape.», «Aháta távape.», «Ndahamo'ãi.», «Ndaikatumo'ãi.», «Eju ko'ápe.», and in the woman's voice «Nde reju.», «Ovale.» and the «ovale» of «Mboýpa ovale ko …?».
  - **The trial of 13 December.** The lead had every line of this plan that the voice says, and that the course has not already recorded, said and heard: 497 rows (the examples, the list words and the pairs in the woman's voice; the lines of the dialogues, the listenings, the heard test lines and the rounds in both voices). 469 were heard right at once; every line of a listening and every heard test line was kept. What the trial settled is said where it belongs in this plan, and three things follow for a writer:
    - Some lines needed a chosen take and have one. A writer does not move or reword them for the voice's sake: the examples «Ag̃aite ajúta.», «Ha'use mbeju.» and «Epu'ãke!», the man's «Aguyje.»; the pair words aháta, kurusu, «Tania ndive», «Nde reju.», eguerúna and g̃uarã; the list words viru, vy'a guasu, ha'eño, gueteri and guampa.
    - A line that both recognisers write with a puso before a word that opens with a vowel, and with nothing else wrong, is kept by the lead's ruling, as «Nahániri, aha.» was in unit 2: «Eguerúna y.» (heard «egueru na'y») and «Jahápy, Ana!» (heard «jahapy 'ána») stay as planned.
    - The lines were tried as this plan words them. A writer who puts a new word or a new wording into something that is said (an example, a line of a dialogue or of a listening, a pair, a heard test line) says so in the report, so that the lead can try it.
- **Items.**
  - When a wrong option, or the bad form of a mistake, is a good Guarani sentence that says something else («Reju ko'ápe.», «Nderejúi.», «Pyhareve aháta Paraguaýpe.», «Ko pyhare aha távape.», «Mba'épa rejapóta ko pyhareve?», «Egueru y.», «Mba'épa he'ise "mamá"?»), the item gives the Spanish sentence or the scene that decides, and the why says what the wrong option does mean.
  - The mistake of a point has one bad form and one good form: `watch.bad` and `watch.good` are one string each, as in all fifty points of units 1 to 5. Where this plan names a second slip beside the first, the day says which pair goes into `bad` and `good`; the other slip is told in the note or asked in a drill item.
  - A time word is asked for only as the translation of a Spanish sentence that the item gives (for «mañana a la mañana»: «(   ) pyhareve aháta távape»), never as a free blank. No item asks for the verb form after ko árape, where aha, aháta and ahákuri all fit. In a build item the time word is in the fixed text (`before` or `after`) and is never a tile, because it may open or close the sentence. The two halves of a time phrase are another matter: the day goes before the part of the day in every line of the texts, so «ko'ẽrõ» and «pyhareve» may be the tiles of a build item when the verb is in the fixed text.
  - A contrast of tone (Ndaipóri beside Opáma; the plain command beside -ke, -py, -na, -mi and -mína) is asked by the Spanish in the stem («vení, dale», «traé agua, por favor», «se acabó») or by form and accent (ejúke, not «ejuke»), never by a situation alone.
  - Asking by form and accent does not put a slip beside its right form. Two options that differ only by an acute accent, a capital, a space, a hyphen or a punctuation mark (ejúke and «ejuke»; Jahápy, «Jahapy» and «Jahapý»; Mba'e, «MBa'e» and «mba'e»; chendive and «che ndive») are one option to the build: it compares the options without those and refuses the item. The accent or the capital is asked over four different words or sentences, of which one is written right («¿Cuál está bien escrita?»: «ke eju», «eñangarekoke», ejúke, «evy'aké»), and the pair itself stays in the mistake of its point, which the build does not compare. A nasal tilde and a puso are kept in the comparison (added on 29 December 2026, after the check of unit 8).
  - A build item fits one order of its pieces. Two commands joined by ha can change places and still be good Guarani («Pehendu ha pemaña.», «Pemaña ha pehendu.»), so the two verbs and ha are never the pieces of a sentence build: only the Spanish of the scene would decide. One of the two verbs stands in the fixed text and the other is built as a word (e and pytu'u after «Epyta ha»), as unit 3 day 2 does («Apu'ã ha», then a and mba'apo) (added on 30 December 2026, after the blind solve of unit 8).
  - Ruling 1.13 lists what is never a wrong option, a bad form or a refused spelling.

## 1. Rulings for units 6 to 8

### 1.1 The future: -ta

- **Ruling.** The future is the verb plus -ta, written as one word. -ta never takes the stress, so the written accent appears on the vowel before it: aha, aháta (22); ajapo, ajapóta (15); aju, ajúta (3); akaru, akarúta (1). If the stressed vowel already has the nasal tilde nothing is added: og̃uahẽta (7), aha'arõta (1). If the verb already has an accent it stays where it is: apurahéita (1). -ta goes with every person, and the question ending -pa comes after it: Rehótapa (1), Rejútapa (1); no text has the other order.
- **Evidence.** First person: aháta 22, ajapóta 15, añe'ẽta 4, ajúta 3, aiméta 3, asẽta 3, aikuaáta 3, apytáta 2, ag̃uahẽta 2, aikóta 2, akarúta 1, amba'apóta 1, ajoguáta 1, ajevýta 1, apytu'úta 1, apurahéita 1, ame'ẽta 1, aipytyvõta 1, aha'arõta 1. Second person: rejapóta 9, rehecháta 4, repytáta 2, rekarúta 1, remba'apóta 1, rekéta 1, rejevýta 1. Third person: ohóta 42, oĩta 42, ohecháta 33, omba'apóta 25, oúta 23, osẽta 19, ojapóta 16, ome'ẽta 14, opytáta 13, oguatáta 10, og̃uahẽta 7, oguerúta 5, opurahéita 3, ojoguáta 2, okýta 1. We and you: jajapóta 7, jaháta 5, jakéta 3, jakarúta 1, japytáta 1, ñamba'apóta 1, romba'apóta 10, rojapóta 4, rohóta 3, pejapóta 1.
- **Not in the texts (by rule, never a key):** rehóta and rejúta without -pa, pehóta, okarúta, rokarúta, akéta, apu'ãta, ajahúta, arambosáta, akay'úta, ajerokýta, ahendúta, ahecháta, aguatáta, ja'úta, ro'úta, ahaíta, and the -ta form of the new verbs of unit 6 (amopotĩta, amañáta, ajohéita, añembosaráita, añemoarandúta, ahasáta, aguapýta).
- **With «mañana».** Of 120 short lines with ko'ẽrõ, 74 have a verb in -ta. The bare verb after ko'ẽrõ also exists («Ko'ẽrõ areko peteĩ aranduchauka.», cv). So two things hold. In the course's own lines a verb that tells what will happen has -ta beside ko'ẽrõ (and nd-…-mo'ãi when it will not happen), in examples, dialogues, readings and heard lines alike, in units 7 and 8 as well as in unit 6. A command or a prohibition beside ko'ẽrõ takes no -ta: «Ani reju ko'ẽrõ.» (cv). And no item offers the bare verb after ko'ẽrõ as a wrong answer, positive or negative: «Ko'ẽrõ ndahái» is as safe from being marked wrong as «Ko'ẽrõ aha».
- **With any other moment that is still to come** (ko pyhare, ko ka'aru, ko jueves, upéi) the same holds. Unit 5 taught «Ko jueves aha távape.» as «este jueves voy al centro», and that stays right. So where a sentence names a moment that is still to come, the bare verb is never a wrong option beside the -ta form, nor the plain «no» beside nd-…-mo'ãi. With such a moment an item on -ta asks for the accent («akaruta»), for the place of -pa («Rehópata»), for the person, or for -ta against kuri; the bare form against the -ta form («voy», «voy a ir») is asked only without a moment, as the comparison of unit 6 day 1 does. The course's own lines of units 6 to 8 tell a plan with -ta there as well («Upéi ajapóta chipa.»); an invitation with ja- or ña- takes none («Ko domingo ja'u chipa guasu.»).
- **Taught:** -ta on action verbs, all persons, with -pa after it. **Note only:** unit 1's Jajotopáta and unit 3's «Ag̃aite ag̃uahẽta» already had it. **Kept out:** -ta on the che- states, -ne (probable), va'erã (must), hag̃ua (in order to).

### 1.2 The past: kuri, and the bare verb

- **Ruling on spelling.** The course writes kuri joined to the verb, and the verb takes the written accent exactly as with -ta: ahákuri, ohókuri, oúkuri. This is what the fixed title of unit 6 day 2 does, and what most of the texts do: kuri is joined in 1,157 lines and apart in 197 (abc 73, the language office 72, seminario 32, hackaton 10, cv 7, three others 1 each), so 145 of the 197 come from two sources with a house style. For single forms: ohókuri 31 against «oho kuri» 0, oúkuri 12 against 0, ojapókuri 19 against 0, ahákuri 4 against 0; but «oiko kuri» has 19 lines.
- **Written apart is a living spelling, and the course never treats it as a mistake.** No item, bad form, wrong option or refused spelling shows kuri written apart, and the note of unit 6 day 2 says in one plain sentence that both are seen. The mistake the course does teach is the missing accent of the joined form («oukuri» for oúkuri): it is the slip of day 1 («akaruta») over again. Joined without the accent has 78 lines, 54 of them from the one newspaper, against 709 joined with it.
- **Ruling on use.** kuri says that the thing is over and done, today or lately. It is not obligatory. A bare verb with a moment that is already past is also past: of 94 short lines with kuehe, only 11 carry kuri or another past ending; the rest have the bare verb («Kuehe apurahéi hetaiterei che rogaygua ndive.», «Moõpiko peho kuehe.», both cv). The Academy-style guide in the texts says as much: to express the tenses, and above all the past, Guarani generally has no need to put a time particle after the verb.
- **What happens to «bare verb read as past».** It stays right. Units 3 and 5 already told the learner that og̃uahẽ is «llega, llegó» and that «Ko pyhareve arambosa ógape» is «esta mañana desayuné en casa». After unit 6 the learner has two right ways, and no item, drill, exam or test may make the learner choose between the bare verb and kuri for a past event, or offer one of them as the wrong option beside the other. The contrast that is tested is kuri against -ta.
- **Evidence by person.** Third person is safe: oikókuri 50, oĩkuri 35, ohókuri 31, he'íkuri 27, ojapókuri 19, og̃uahẽkuri 16, oúkuri 12, opytákuri 9, oñe'ẽkuri 9, okýkuri 1. First person is thin: ahákuri 4, and one line each for ajúkuri, aikókuri, aimékuri, amombe'úkuri, añe'ẽkuri. «We without you»: rohókuri 2, rog̃uahẽkuri 1. Second person: the three forms a writer would reach for have no line (rejapókuri 0, rehókuri 0, rejúkuri 0), but other second persons have five (rehasa'asýkuri 2, reipe'ákuri 1, remanókuri 1, reñangarekókuri 1), one of them a question: «Mba'épa reipe'ákuri.» (cv).
- **Consequence.** Answer keys with kuri use only: ahákuri, ohókuri, oúkuri, ojapókuri, og̃uahẽkuri, oĩkuri, opytákuri, okýkuri, rohókuri. A question to «vos» about the past is asked in this course with the bare verb and the moment: «Mba'épa rejapo ko pyhareve?», «Moõpa reho kuehe?». That is a choice of the course and not a law of the language: no rule row, why or explain may say that kuri does not go with «vos». A yes-or-no question about the past puts -pa on the bare verb («Og̃uahẽpa nde ru?», the question of unit 3 day 4): no line of the texts has -pa on or after a kuri verb, so the course never writes «Oúkuri?» or «Oúkuripa?». A question word with a kuri verb is in the texts (13 lines, 7 of them everyday: «Moõpa ojuhúkuri peteĩ mitã'i…», «Mba'érepa ore sy he'íkuri…», both cv), so in the third person a writer may ask «Moõpa ohókuri Tania?» with the forms listed here. By rule and only in examples: ajapókuri, akarúkuri, amba'apókuri.
- **The «no» of something that is over.** The plain «no» of unit 2 with the moment is enough: «Che jarýi ndoúi kuehe.» The «no» with kuri exists and is written the same way (45 lines joined, 20 of them everyday: ndaikuaáikuri 5, ndaikatúikuri 4, ndoúikuri 1; 7 lines apart), but the first persons a writer would reach for have no line (ndaháikuri, ndajapóikuri). Unit 6 keeps it out: it is in no example and no key, and it is never a wrong option.
- **Taught:** kuri joined; the bare verb as past. **Note only:** that kuri is also seen written apart. **Kept out:** va'ekue and -akue (far past), ra'e, -ma («ya»), kuri after -se.

### 1.3 The negative future: nd-…-mo'ãi

- **Ruling.** «I will not» is not made with -ta. It is the «no» of unit 2 with mo'ã inside it, after the verb: nd + aha + mo'ã + i, ndahamo'ãi (3). It is one word (144 lines joined; the 49 lines that write «mo'ãi» apart are all from one newspaper). No acute accent is written: the strong syllable is the ã. A nasal verb opens with n-: nomba'apomo'ãi (1).
- **Evidence.** I: ndaikatumo'ãi 6, ndahamo'ãi 3, ndajapomo'ãi 1, ndaikomo'ãi 1. He, she: ndohomo'ãi 4, ndoumo'ãi 3, ndojapomo'ãi 3, ndoikemo'ãi 1, nomba'apomo'ãi 1, nome'ẽmo'ãi 1. We: ndorohomo'ãi 1. You: only three odd verbs, one line each; nderehomo'ãi 0. Not found: ndajumo'ãi, ndakarumo'ãi, ndapytamo'ãi, namba'apomo'ãi.
- **What else people say.** The ready excuse is one word, Ndaikatumo'ãi, «no voy a poder» (cv: «Ko árape ndaikatumo'ãijey.»). A plain «no» with ko'ẽrõ is rare (5 of 120 lines) and real. The form a Spanish speaker would build, the «no» around the -ta form («ndahatái»), is in no line.
- **Consequence.** Keys use only ndahamo'ãi, ndajapomo'ãi, ndaikatumo'ãi, ndohomo'ãi, ndoumo'ãi, ndojapomo'ãi. No second person appears in an item; ndajumo'ãi may stand in a dialogue by rule. The wrong options for the negative future are «ndahatái», the form without its last -i («ndahamo'ã»), the positive (aháta) and another person; never the plain «ndahái» after ko'ẽrõ (ruling 1.1), and never mo'ãi written apart («ndaha mo'ãi»): that is one newspaper's spelling, and the grammar note G2 has the checker accept it.
- **Taught:** nd-…-mo'ãi for I and for he or she; Ndaikatumo'ãi as a word. **Note only:** the n- of nasal verbs (one rule row, one example). **Kept out:** mo'ãi written apart, -mo'ãvéima, -ichéne, «ndaipóri mo'ãi».

### 1.4 Yesterday, today, tomorrow and the parts of the day

- **Ruling.** kuehe (189) is «ayer», ko árape (181, two words; «ko'árape» 0) is «hoy», ko'ẽrõ (190) is «mañana», the day after today. ko'ág̃a stays «ahora» (unit 3) and is never used for «hoy».
- **Where the time word goes.** It usually opens the sentence, and it can also close it: «Laura og̃uahẽta ko'ẽrõ.», «Moõpiko peho kuehe.», «Rehótapa ko'ẽrõ.» (all cv). The rule row says so, no item marks either order wrong, and in a build item the time word is in the fixed text and is never a tile.
- **Two words together.** The day goes first and the part of the day second, with nothing between: kuehe ka'aru (12), kuehe pyhareve (3), ko'ẽrõ pyhareve (9). The other order is in no line (0 for each of the three, and 0 for «pyhare ange» and «pyhare kuehe»), so the two halves of such a phrase may be the tiles of a build item when the verb is in the fixed text. «Anoche» has its own word, ange pyhare (35); «kuehe pyhare» exists (4) and is neither taught nor ever marked wrong. «ko'ẽrõ pyhare» has one line. «ko'ẽrõ ka'aru» has none: by rule, examples only.
- **The Spanish trap.** Spanish «mañana» is two Guarani words: ko'ẽrõ (the day) and pyhareve (the part of the day, unit 1). «Mañana a la mañana» is ko'ẽrõ pyhareve. In the same way «anoche» is ange pyhare and «esta noche» is ko pyhare. «Pyhareve aháta» and «Ko pyhare aha» are good Guarani that says something else, so every item built on this trap gives the Spanish sentence.
- **The stress of ko'ẽrõ.** -rõ is an ending that does not take the stress (the grammar note G2 lists -ramo and -rõ among the «sufijos átonos»; the texts write the accent before it: upérõ 95, ikatúrõ 16 against ikaturõ 2, oimérõ 10, orekórõ 8). So the stress of ko'ẽrõ stays on ẽ, as in ko'ẽ, and the plan says so in the sound note of unit 6 day 3. No speaker has been heard saying the word for this plan: it is on the native teacher's list, and no item asks where the stress of ko'ẽrõ falls.
- **Asking when.** Araka'épa with a verb in -ta asks about the future (8 of the 12 lines with Araka'épa; «araka'épa oúta», 1). Unit 5 used Araka'épa only with the bare verb; both stay.
- **«Hasta mañana».** peve (603) is «hasta» and guive (1,590) is «desde»; together they frame a stretch of time or of road in 74 lines («pyhareve guive ka'aru peve», 1). «ko'ẽrõ peve» has 5 lines, all of something that lasts until tomorrow. As a farewell, «Ko'ẽrõ peve!», it is what a learner hears and it is not in the texts: it goes in the note of the word peve (unit 6 day 5) and on the native teacher's list, and it is never a key.
- **New parts of the day, as words:** ko'ẽ (63, «amanecer»), pyharevete (11, «bien temprano»), ka'arupytũ (12, «a la tardecita»).
- **Days of the week** stay in Spanish and lower case, as unit 5 ruled: ko sábado (43), ko domingo (12). The voice cannot say these two: they are written only. «arapokõindy paha» for «fin de semana» has one line and is kept out.
- **Kept out:** kueheambue (3) and ko'ẽambuérõ (2) may be named in a note; the spelling «ko'ẽro» with one tilde (3 lines) is an error. «La semana que viene», «la semana pasada» and every moment with «mes» or «año» are kept out: they need words the learner does not have. The unit works with the moments of this ruling and with the ones unit 5 day 3 gave: ko jueves, ko arapokõindy («esta semana»), asajepyte, pyharepyte.

### 1.5 «Hay», «está», «no hay»

- **Ruling.** oĩ (854) is both «hay» and «está», for one thing or many. «¿Hay…?» is Oĩpa…? (16). «Hay mucho» is «Oĩ heta…» (23; the other order 11). «Todavía hay» is «Oĩ gueteri…» (9). «No hay» is the single word Ndaipóri (225) before the thing: «ndaipóri tembi'u», «ndaipóri y», «ndaipóri pira» are all in the texts. When something has run out people say Opáma (7).
- **Ndaipóri and Opáma are both true answers to «Oĩpa mbujape?».** Neither is ever the wrong option of the other; an item that wants one of them gives the Spanish («no hay» or «se acabó»).
- **«No está», of a person.** Everyday speech uses ndaipóri here too («…ndaiporiha hógape», cv), and writing has noĩri (2, «no está disponible») and the newspaper spelling noĩrĩ (20). The course does not teach a form for it: it is named once in a note, and it is never an answer, a bad form or a wrong option. The bad form for «no hay» is the learner's own build with the «no» of unit 2, «Noĩi mbujape.» (noĩi and ndoĩi are in no line).
- **Unchanged from before:** aime for «estoy» (unit 3; reime is in no string of units 1 to 5, so a writer who needs it gives its parts); opyta for where a place is (unit 5 day 4, which told the learner that oĩ is heard there too: no item sets one against the other, so opyta is never an option where oĩ is the key, nor oĩ where opyta is); «Oĩpa chipa?» (unit 1); Ndaipóri was already a word in unit 2, which said that it «no se arma con oĩ» and promised unit 7 for more.
- **Taught:** Oĩ…, Oĩpa…?, Oĩ heta…, Ndaipóri…, Opáma. **Note only:** ndaiporivéima (3), noĩri. **Kept out:** a «no» built on oĩ as «no hay».

### 1.6 Prices and money

- **How a price is asked.** «Mboýpa ovale + the thing?»: «Mboýpa ovale ko kesu.» and «Mboýpa ovale.» are both in cv. So ovale stands: it is the only way of asking a price that everyday speech in the texts shows twice, and unit 1 already taught it. The one other line is «Mboýpiko osẽ ko sushi.» (cv): osẽ, «sale», is named in a note and not taught. «Mboýpa hepy?» is in no line and is kept out.
- **How a price is said.** With the Spanish number alone, on the seller's own line: «Diez mil.» Units 1 and 4 did this, and the plan keeps it. The texts neither support nor contradict it: no everyday line in them says any price at all. It is the first question for a native teacher. No price is written in figures, none carries «guaraníes», and none stands inside a Guarani sentence.
- **Which prices are heard.** Only «Diez mil.»: it is the one price the Spanish voice has recorded (unit 1 day 4, used again in unit 4 day 5). «Dos mil.», «Cinco mil.» and «Veinte mil.» have only ever been written options, and here too they are written options and nothing more. A second price in a heard line would need a new take by the Spanish voice, and the lead has ordered none (13 December).
- **Quantities.** The Guarani numbers one to five go before the thing, with no «de»: mokõi kesu, mbohapy pakova, peteĩ kílo so'o («mbohapy kílo chipa» is in the texts). kílo is written with its accent (kílo 1; the newspaper writes kilo, 27, which is never a wrong option). The voice cannot say kílo: it stays a list word of unit 7 day 2 without audio, it is not one of the words to spell, and it stands in the rule row, in one example marked «written only» and in the mistake of point 1, and in no phrase of the round, no mission, no listening line, no heard test line and no sound pair. The written items of the drill, the exam, the review day and the week test may show it: no voice says them. Quantities above five are kept out.
- **Money and opinion.** viru (216) is the word for money; pláta (6) is what one hears in the street and goes in a note. hepy (6) is «caro», hepyeterei (4) «carísimo», ndahepýi (1) «no es caro». The same word with -va, ndahepýiva, is translated «baratos», «más baratas» and «más económico» in 3 lines, which supports Ndahepýi better than its single line does: it is how «barato» is said, and no other word for it is taught. «No tengo plata» is written «Ndarekói viru.» by rule: ndarekói has 12 lines, none of them with viru, and the texts have «nda'orevirúi» once, for «no tenemos plata». It is one example of unit 7 day 2, never a key, and it is on the native teacher's list.
- **Voice.** A line that is only a Spanish number is said by the man's Spanish voice. In every heard item the seller is therefore the unnamed man «Vendedor» of units 1 and 4. Teresa sells only in readings and in heard lines without a price.

### 1.7 Wanting to do something: -se

- **Ruling.** -se is joined to the verb and takes the stress: ahase (2), with no written accent because the strong syllable is the last. The «no» wraps the whole word and the accent is then written on se: ndahaséi (1). aipota stays for wanting a thing (unit 5): «Aipota chipa», but «Ajoguase chipa». «aipota aha» is in no line.
- **Evidence.** I: ha'use 8, amombe'use 3, ahase 2 (and five more words built on it), ajapose 2, aguatase 2, aikuaase 2, ajerurese 2, ame'ẽse 2, atererese 2, ajoguase 1, ahechase 1, ajerokyse 1, amba'apose 1, añe'ẽse 1. You: re'use 2, rehose 1, rejapose 1, and with -pa rejaposépa 1, re'usépa 1. He, she: ohose 1, ojapose 2, okese 1. Negative: ndahaséi 1 («Ndahaséi amba'apo.», cv), ndaikeséi 2, nañe'ẽséi 2, ndaikuaaséi 1, nda'uséi 1, ndohoséi 1, ndojaposéi 1, noñe'ẽséi 3.
- **Not found (by rule, never a key):** akese, akaruse, ajuse, apytu'use, rehosépa, ndajaposéi, ndajoguaséi.
- **Taught:** -se for I, you, he or she; nd-…-séi; «Mba'épa rejapose?». **Kept out:** -se with -ta or kuri, «aipota» with a second verb.

### 1.8 With whom: ndive

- **Ruling.** After a noun or a name ndive is a word of its own (1,339 lines): che sy ndive (2), che memby ndive, Rosa ndive. A name takes no hyphen before it, because ndive is a word and not an ending. It never changes for nasal words. With che, nde and ha'e it is joined and the form changes: chendive (14), nendive (19, with ne-), hendive (126). «che ndive», «nde ndive» and «ha'e ndive» are in no line. The others exist and go in one rule row: orendive (13), ñanendive (3), penendive (3).
- **What may be a wrong option.** Only «che ndive», «nde ndive» and «ha'e ndive». «ore ndive» (2), «ne ndive» (1) and «ñande ndive» (1) are in the texts and are never offered as wrong.
- **Asking.** «Máva ndivepa…?» (3 lines), with -pa on ndive: «Máva ndivepa ha'e oiko.» (cv), «…máva ndivepa oĩ» (2). With a verb in the second person («Máva ndivepa reiko?») the phrase is by rule: the frame is attested and the person is changed. It stands in one dialogue of unit 7 day 4 and in no line that an item is heard through; the heard lines keep the frame as the texts have it («Máva ndivepa?» alone, «Máva ndivepa oiko Tania?»). **Ruling of 27 December 2026, made after the unit was written:** the unit writes «ndivépa». The texts' lines have no accent, but the course teaches in units 1 and 3 that -pa leaves the stress on the root and that the tilde is then written (Ikatúpa; «Ikatupa aike?» is the mistake of a1u01d5.p2), and a learner who follows that rule writes «ndivépa». Every line below that writes the phrase for a unit has the accent now. This paragraph was written before the ruling and keeps the spelling of the texts, in what it quotes from them and in the three lines it names for the unit, which the unit writes «Máva ndivépa reiko?», «Máva ndivépa?» and «Máva ndivépa oiko Tania?». A native teacher settles it (`notes/REVIEW-NEEDED.md`, unit 7, «Settle first», 10).
- **Taught:** noun + ndive; chendive, nendive, hendive; Máva ndivépa…?. **Note only:** the short -ndi that newspapers join to the noun (143 lines) and the spoken «ndie»; hendivekuéra. **Kept out:** rehe and -gui of company.

### 1.9 Telling someone to do something: e-, pe-, and the four endings

- **The plain command.** For one person the command has e- where the form that tells has re-: reju, eju (11); reho, eho (7); rejapo, ejapo (9). Verbs in rei- keep ei-: eike (24), eipytyvõ (6), eiporavo (19), eipe'a (5). For several people there is no new form: pe- as always, so peju is «ustedes vienen» and «¡vengan!» (peju 2, peho 3, pehecha 3, peguata 2, and one line each for peike, peguapy, pekaru, pehendu, pemaña, pehasa). «Let us» is ja- or ña-: Jaha (31). Only action verbs take e-; the che- states do not.
- **Two verbs stand outside the rule.** ere (37) is «decís» and «decí» alike: the form that tells and the command are one word, and its 37 lines mix the two, so nobody may work the rule backwards into «rere». The command of 'u is he'u, not «e'u»: «Kóina ápe he'u kóva.» (blogs, 1 line), and reference tables of the verb give he'u for one person and pe'u for several; «e'u» is in no line. he'u is the first command a guest hears at a Paraguayan table, so the course names it in a note (unit 7 day 5 and unit 8 day 1) and gives it to the native teacher. Until a teacher confirms it, it is never a key; «e'u» is never shown, right or wrong; and he'u is never a wrong option.
- **Attested commands:** ehecha 43, ere 37, eike 24, eiporavo 19, ehai 17, eheka 13, eheja 12, eju 11, emoĩ 10, ejapo 9, emboty 9, ehechauka 9, eme'ẽ 8, eñangareko 8, eho 7, emaña 7, epyta 7, eipytyvõ 6, ehenói 6, eiko 6, emba'apo 5, eporandu 5, eipe'a 5, eguata 4, epu'ã 4, ejevy 4, ehasa 4, eru 4, ejerure 4, emoñe'ẽ 3, eñeha'ã 3, eke 2, eñe'ẽ 2, epytu'u 2, eha'arõ 2, embohovái 2, and one line each for eguapy, ehendu, ejogua, egueru, egueraha, ekirirĩ, eñemboja. **Not found (by rule, never a key):** ekaru, ejahu, eraha.
- **What is polite.** The plain e- is the normal way inside the family and among friends; it is not rude. To a stranger, an older person or a guest one adds -na or -mi. -ke is firm or caring, not polite. These are differences of tone and not of right and wrong: «Eju!», «Ejúke!», «Ejúpy!» and «Ejumi» can all be said in one scene, and no line of the texts sets two of them against each other. So an item asks for one of them by the Spanish in its stem or by form and accent, never by a situation alone; a softened or a loaded command is never a wrong option where the plain one is the key; and the plain command is a wrong option only where the Spanish in the stem has «por favor» or «dale», with a why that says it is good Guarani without that. «por favor» inside a Guarani sentence is something speakers do say (2 lines of the newspaper quote it): it is never a wrong option.
- **-ke** loads the command: a serious order or a warm charge, like «mirá que…» or «…, eh». It never takes the stress, so the accent is written before it: ejúke (1), ehóke (1), ejapóke (1), eñangarekóke (5, «cuidate»), evy'áke (2), and with a nasal vowel no accent: epu'ãke (1), ekirirĩke (1), eñeha'ãke (2). Plural: peguapýke (1), peikéke (1). Not found: eguapýke, eikéke, pejúke, jaháke.
- **-py** hurries or cheers on: «dale», «pues». The texts have it with coming, drawing near and «let us»: jahápy (6), ejúpy (3), eñembojápy (2), peñembojápy (2), jatererépy (1). It never takes the stress. ehópy is in no line and is kept out, also from wrong options.
- **-na** turns the command into a request; it is the everyday «por favor», and the software strings in the texts translate it exactly so («Eiporavóna ambue téra», «Por favor elija otro nombre»). It never takes the stress: eiporavóna (3), ehasána (2), ehaína (2), eguerúna (1), eguapýna (1), eikéna (1), eha'arõna (1), ehejána (1), jahána (4). Not found: eme'ẽna, ejúna, ehóna, erúna.
- **-mi** makes the request small and kind, «un poquito», «nomás». Unlike the other three it takes the stress, so no accent is written when it is last: ehechami (5), eremi (4), ehendumi (3), emañami (2), eipytyvõmi (2), ejumi (1), erumi (1). The learner already has this -mi in Cheñyrõmi (unit 1). -mi and -na together, always in that order, make the most courteous request, and the accent is written on mí: eremína (4), ehaimína (2), ehechamína (2), ejapomína (2), eguerumína (1), eha'arõmína (1), ehomína (1). Not found: ejumína, eme'ẽmi, eguerumi, eguapymi.
- **One fixed phrase.** Chepytyvõmi, «ayudame» (2; «Ikatúpa chepytyvõmi…», cv). The che- that means «a mí» on a verb is not explained yet.
- **Taught:** e-, ei-, pe-; -ke; -py with eju and Jaha; -na; -mi; -mína. **Note only:** he'u; tereho («que te vaya», 15 lines); the one-line command eru beside egueru. **Kept out:** te- forms as a system, -kena, ja- commands other than Jaha, Jahápy, Jahána and those with 'u and terere.

### 1.10 Forbidding: Ani

- **Ruling.** Ani goes first, and the verb keeps re- for one person and pe- for several, the forms that tell: «Ani reju ko'ẽrõ.» (cv). With the che- states of unit 3 the verb takes nde- or ne-: Ani ndepochy (2), Ani nderesarái (2). -tei is not taught.
- **Evidence.** Plain Ani with re-: 63 lines and 44 different verbs (blogs 28, cv 26, anlp 5, the Academy-style guide 4), and 83 lines when Aníke, Anína and Anive are counted: rejepy'apy 4, rekaguai 4, rejahéi 4, rekyhyje 3, reju 2, reñe'ẽ 2, reheja 2, and one line each for rejapo, repoko, resẽ, re'u, regueraha. Ani with pe-: 6 lines (pejepy'apy 2, and one each for pejerure, pepoko, pe'u, peñeha'ã). Ani with a state in nde- or ne-: 10 lines. Aníke, the same with more force: 21 lines. Two verbs of the plan are found only with it, «aníke repyta» (2) and «aníke ndejapu» (2); «aníke nderesarái» has 1 line beside the 2 of «ani nderesarái».
- **With -tei or without.** Without. «anitei» has 103 lines, but 101 are from one newspaper, with third persons, meaning «que no…». On the verb, -tei has one line (rekyhyjétei). It is named once in a note.
- **Ani with the e- form** («Ani ejepy'apy», «Anive ehuga neaño.», «Anivéna ere upéicha…») has 12 lines, in cv, blogs, the newspaper and software alike. It is a minority pattern of real speech, against 83 lines with re-. The course never shows it, neither as right nor as wrong: no rule row, option or why names «Ani» with e-. The safe wrong options for «Ani reju» are «Nderejúi!» (which tells: «no venís»), «Reju ani!», «Ani rejúi!» and the wrong person («Ani peju» said to one person).
- **The thing after two of these verbs.** The texts show it: poko takes rehe («Ani repoko che pizza rehe.», cv; «ANI PEPOKO CERRO LEÕRE», blogs), and resarái takes -gui («ani nderesarái upévagui», cv; «nderesarái orehegui», cv; four lines in all, and none with a bare thing). The items keep both verbs without a thing, which is simpler; where a sentence needs the thing, it is joined so, and the note says it.
- **Not found (by rule, never a key):** «Ani reho», «Ani reike», «Ani remombo», «Ani resapukái», «Ani pesẽ», and «Ani repyta» and «Ani ndejapu» without -ke.
- **Taught:** Ani re-, Ani pe-, Ani nde- or ne- with states, Aníke. **Note only:** anitei, anína (7). **Kept out:** anive, -ti, Ani with e-, Ani with ja-.

### 1.11 The achegety: the 33 letters in order

- **Ruling.** The order is: a, ã, ch, e, ẽ, g, g̃, h, i, ĩ, j, k, l, m, mb, n, nd, ng, nt, ñ, o, õ, p, r, rr, s, t, u, ũ, v, y, ỹ, and the puso (') last. There are 12 vowels and 21 consonants. Each nasal vowel follows its oral one; ch, mb, nd, ng, nt and rr are one letter each; nd, ng and nt come after n and before ñ.
- **Evidence.** The Academy's own list is in the texts, in this order, with the words «33 taipu» and «33 tai». This settles the doubt that the sounds note G1 left open about where nd, ng and nt sit. achegety has 17 lines.
- **Capitals.** In the two-letter letters only the first grows: Ch, Mb, Nd, Ng, Nt, Rr (so written in the Academy's list); the tilde and the accent stay on capitals (Ñ, Ã, G̃, Ó). No word begins with the puso.
- **Kept out.** The names of the letters are in no text, so no item asks for a letter's name and no recording spells a word letter by letter; only «puso» is named. d, f and ll, which the Academy admits for borrowed words, are named once in a note and are not among the 33. The lead accepted this arrangement on 13 December.

### 1.12 The verb 'u, two verbs side by side, and spellings fixed for the writers

- **'u, to eat or drink something** (unit 7 day 5). ha'u (8), re'u (2), ho'u (27), ja'u (7, two of them the place name Yvy Ja'u), ro'u (1 as this verb; a second line is another word), pe'u (2); nda'úi (1); ha'use (8). Its command is he'u (ruling 1.9). akaru stays «como» with no object: no line has akaru with a food after it. (The third person has the thing after it in four lines: «Okaru ka'a.», «Okaru vícho ha yso.» and «…mba'épa okaru hikuái», cv; «okaru jopara ha matambre rykue», abc. So the course teaches 'u for eating or drinking something and never offers karu with a food as wrong: see 1.13. Added on 27 December 2026, after the blind solve of unit 7.) With tereré there is a verb of its own, jaterere (4), atererese (2); the plain «aterere» is in no line and is kept out. hoy'u (11), «toma agua», goes in a note.
- **Two verbs side by side** (unit 6 day 5). «I am going to buy» is aháta ajogua: both verbs carry the person and nothing stands between them. 16 lines have aha or aháta with a second a- verb («Aháta ajahu.», cv), 16 have jaha with a ja- or ña- verb («jaha ja'u tembi'u…»), 61 have oho with an o- verb.
- **«Solo».** ha'eño (31) is «él solo, ella sola». For «yo» the word is che año: «aime che año», «estoy solo» (hackaton), «aiko porãiterei niko che año» (blogs), «Cheaño che rógape.» (cv); «aiko ha'eño» is in no line. So ha'eño is glossed with «(él, ella)», its note gives «Aiko che año: vivo solo, sola», and ha'eño is never the answer for «yo».
- **«Así».** The learner has upéicha (unit 3 day 4), so the plan writes upéicha and not péicha (1,165 lines, in no string of units 1 to 5): «upéicha oje'e» (2), «así se dice».
- **Verbs the learner does not have.** apyta, «me quedo», is in no string of units 1 to 5 (the learner has opyta, unit 5 day 4) and is not a list word: at its first use, in the reading of unit 6 day 3, it gets its parts («a- + pyta: me quedo»). The same holds for «Ndarekói viru.» in unit 7 day 2 (nd- + areko + -i; areko stood only in the text of unit 4 day 5).
- **Spellings.** aha'arõ, as the dictionary has it (3 lines); the other spelling, aha'ãrõ, has 7 lines, and in the third person 62 against 6, so it is on the native teacher's list and is never a wrong option. ñemuha is used without an ending: «en el negocio» is spelled three ways in the texts (ñemuhápe 3, ñemuháme 5, ñemuhãme 1), so no sentence needs it. sópa with its accent; mbeju; chipa guasu, ao po'i, so'o mbichy, vy'a guasu, pohã ñana, ryguasu rupi'a in two words. A colour goes after its noun: ao hũ (4; 12 lines in that order against 1).
- **Voice.** See «The voice» in «How to read this plan».

### 1.13 Never a wrong option, a bad form or a refused spelling

The earlier units ruled that an unsettled variant or a newspaper spelling is never offered as wrong. For units 6 to 8 that covers:

- kuri written apart («aha kuri», «ou kuri»); the bare verb beside kuri, or kuri beside the bare verb, for something that is over; and the «no» with kuri (ndoúikuri) (1.2);
- the bare verb after ko'ẽrõ, or with any other moment that is still to come, positive or negative («Ko'ẽrõ aha», «Ko'ẽrõ ndahái», «Ko pyhare akaru ógape») (1.1, 1.3);
- mo'ãi written apart («ndaha mo'ãi»), one newspaper's spelling, which the grammar note G2 has the checker accept (1.3);
- the time word at the head or at the end of its sentence; «kuehe pyhare» (1.4);
- noĩri and noĩrĩ; Opáma where Ndaipóri is the key, and Ndaipóri where Opáma is; opyta where oĩ is the key, and oĩ where opyta is: both say where a place is, as unit 5 day 4 told the learner (1.5);
- «kilo» without its accent (1.6); aha'ãrõ (1.12);
- the root's accent kept before -se (oikése, oúse, omba'apóse, amombe'úse): one newspaper's spelling, 36 forms written 41 times in the texts, 40 of them in abc, where the other sources write the word without it (once against some 295 times). The course writes ahase and never offers or refuses the other spelling (1.7; added on 27 December 2026, after the check of unit 7);
- karu with the food after it («Akaru chipa», «Tomás okaru heta kesu», «Jakaru chipa guasu!»): four lines of the texts have okaru with a thing. The lessons say ha'u with the thing and akaru without one, and no item asks the learner to refuse the other (1.12; added on 27 December 2026, after the blind solve of unit 7);
- «ore ndive», «ne ndive», «ñande ndive» (1.8);
- he'u; ere read as «decís»; «por favor» inside a Guarani sentence; a softened or a loaded command where the plain one is the key (1.9);
- Ani with the e- form (1.10);
- the a- form of a verb (ahai) beside a command that is glossed «escribí (vos)»: with a past moment ahai is «escribí» too (unit 8 days 1 and 4);
- a he'ise question that names the language («Mba'épa he'ise "mamá" guaraníme?»), which the texts use for looking a word up in either direction; and guaraníme before the word in «Mba'éichapa oje'e…?», which the texts have on either side of it (unit 8 day 5).

And two things are never the right answer: ha'eño for «yo» (1.12), and a form that this plan marks «by rule».

## 2. Unit 6 · «Ayer y mañana»

Before day 3 the words kuehe, ko árape and ko'ẽrõ do not appear: days 1 and 2 place their sentences with the moments the learner already has (ko pyhareve, ko ka'aru, ko pyhare, ko jueves, upéi, ag̃aite). From day 3 on, a verb that tells what will happen beside ko'ẽrõ is in -ta in every line of the course, and from day 4 in nd-…-mo'ãi when it will not happen (ruling 1.1).

### Unit 6, day 1 · «Decir qué vas a hacer: akarúta»

Sound focus (fixed): «Repaso: la tilde con sufijo: akarúta, aháta». Skill: reading.

**Point 1.** Form: `aháta · ajapóta · akarúta`, glossed «voy a ir · voy a hacer · voy a comer».

- Rule, in Spanish: «Para decir lo que vas a hacer, pegá -ta al final del verbo: aha, aháta. La -ta no se lleva el acento: por eso aparece la tilde en la vocal de antes.»
- Build examples from: aháta (22), ajapóta (15), ajúta (3), apytáta (2), akarúta (1), amba'apóta (1), ajoguáta (1), ajevýta (1), apytu'úta (1). The title form akarúta has one line (cv: «upévante akarúta»); it is regular and may be a key.
- Examples, in this order:
  1. «Ko ka'aru aháta távape.» = Esta tarde voy a ir al pueblo. **(say)**
  2. «Ko pyhare akarúta ógape.» = Esta noche voy a comer en casa. **(say; mission)**
  3. «Upéi ajapóta chipa.» = Después voy a hacer chipá. **(say)**
  4. «Ag̃aite ajúta.» = Enseguida vengo. **(say)**
  5. A dialogue: Rosa asks «Mba'épa rejapo, Ana?» and Ana answers «Amba'apo. Upéi apytu'úta.»
- The Spanish speaker's mistake: the Spanish future is stressed at the end («iré», «comeré»), so the learner says and writes «ahatá» or leaves the accent out. Bad: «Ko pyhare akaruta ógape.» Good: «Ko pyhare akarúta ógape.»
- Fence (ruling 1.1): where the sentence names a moment that is still to come, the bare verb is never a wrong option beside the -ta form. «Ko pyhare akaru ógape.» is good Guarani, as unit 5's «Ko jueves aha távape.» was. The wrong options for akarúta are the accent slips («akaruta», «akarutá») and another person; from day 2 on, the kuri form as well.

**Point 2.** Form: `Mba'épa rejapóta? · Rehótapa?`, glossed «¿qué vas a hacer? · ¿vas a ir?».

- Rule: «La -ta vale para todas las personas: rejapóta, oúta, jaháta. Para preguntar, -pa va después de -ta: Rehótapa?»
- Build from: rejapóta (9; «Mba'épa rejapóta», 1), Rehótapa (1), Rejútapa (1), repytáta (2), oúta (23), ohóta (42), omba'apóta (25), og̃uahẽta (7), jaháta (5), jajapóta (7; «Mba'épa jajapóta», 2), rohóta (3). Do not use rehóta or rejúta without -pa, nor pehóta: they are in no line.
- Examples:
  1. «Mba'épa rejapóta ko pyhare?» = ¿Qué vas a hacer esta noche? **(say)**
  2. «Rehótapa távape ko jueves?» = ¿Vas a ir al pueblo este jueves? **(say)**
  3. «Che ru oúta ko ka'aru.» = Mi papá va a venir esta tarde. **(say)**
  4. «Upéi jaháta ógape.» = Después vamos a ir a casa (vos y yo). **(say; the review day's round takes it)**
  5. A dialogue: Rosa asks «Mba'épa jajapóta ko jueves?» and Ana answers «Jajapóta chipa.»
- The mistake: the learner hangs -pa on the verb as in unit 1 and then adds -ta. Bad: «Rehópata távape?» Good: «Rehótapa távape?»

**Comparison** (third form in bold): aha, «voy» · aháta, «voy a ir» · **Jajotopáta**, «nos vemos»: the -ta the learner has said since unit 1.

**Words.** Scene: the list Ana writes for her week. All eight are new.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ajogua | compro | 5 (ojogua 62) | a- + jogua | |
| amopotĩ | limpio | 1 (omopotĩ 28) | a- + mo- + potĩ, «hacer limpio» | yes |
| amaña | miro | 8 (omaña 36) | a- + maña | |
| ajohéi | lavo | 1 (ojohéi 3) | a- + johéi | yes |
| añembosarái | juego | 1 (oñembosarái 6) | a- + ñembosarái | yes |
| añemoarandu | estudio | 4 (oñemoarandu 62) | a- + ñemoarandu; arandu is the «saber» of aranduka | |
| aha'arõ | espero | 3 (oha'arõ 6) | a- + ha'arõ | yes |
| tembiapo | trabajo, tarea | 560 | none | |

The four to spell have 31 letters between them.

Sound step. Letters: á, é, í, ó, ú, ý. Note, in Spanish: «-ta no se lleva el acento. El verbo sigue sonando fuerte donde sonaba, y por eso ahora se escribe la tilde: akaRU, akaRÚta, como en koty y kotýpe (unidad 2). Si la vocal fuerte ya lleva ~, no se agrega nada: og̃uahẽta.» Pairs, all real words: akaru / akarúta (1) · aha / aháta (22) · og̃uahẽ / og̃uahẽta (7).

**Skill item.** A reading: a message from Ana to Rosa on a Thursday morning, about what she will do today, in a- forms with -ta and one question with re- and -ta. It might say: «Ko ka'aru aháta távape. Ajoguáta kesu ha kamby.» · «Upéi amopotĩta che róga: ko pyhare oúta che ru.» · «Ha nde, mba'épa rejapóta ko pyhare?» (23 words; amopotĩta is by rule and is not asked about.)

**Leans on:** the persons of unit 2; the accent with an ending from unit 2 day 3; Jajotopáta (unit 1); «Ag̃aite ag̃uahẽta» (unit 3 day 4); ko ka'aru, ko pyhare (unit 1); ko jueves and upéi (unit 5).

**Mission:** «Ko pyhare akarúta ógape.» The learner tells someone what he or she will do tonight.

**Round:** «Ko ka'aru aháta távape.» · «Mba'épa rejapóta ko pyhare?» · «Ko pyhare akarúta ógape.»

### Unit 6, day 2 · «Decir qué hiciste: ahákuri»

Sound focus (fixed): «El final dice cuándo: oúta, oúkuri». Skill: listening.

**Point 1.** Form: `ahákuri · ohókuri · oúkuri`, glossed «fui · fue · vino».

- Rule: «Para dejar dicho que algo ya pasó, pegá kuri al final del verbo: aha, ahákuri. Kuri tampoco se lleva el acento: la tilde va en la vocal de antes, igual que con -ta.»
- Build from: ahákuri (4), ohókuri (31), oúkuri (12), ojapókuri (19), og̃uahẽkuri (16), oĩkuri (35), opytákuri (9), okýkuri (1), rohókuri (2). The course puts no second person with kuri in any item (ruling 1.2), and no rule row, why or explain may say that kuri does not go with «vos»: the texts have it («Mba'épa reipe'ákuri.», cv).
- Examples:
  1. «Ko pyhareve ahákuri távape.» = Esta mañana fui al pueblo. **(say; mission)**
  2. «Che sy oúkuri ko pyhareve.» = Mi mamá vino esta mañana. **(say)**
  3. «Tania ohókuri mbo'ehaópe.» = Tania fue a la escuela.
  4. «Ore rohókuri Ka'akupépe.» = Nosotros fuimos a Caacupé (sin vos). The voice loses an r that opens a line, so «ore» goes in front.
  5. A dialogue: Ana asks «Og̃uahẽpa nde ru?» and Rosa answers «Og̃uahẽkuri ko pyhareve.» A yes-or-no question about the past puts -pa on the bare verb, and «Og̃uahẽpa…?» is unit 3 day 4's own question; the course never writes «Og̃uahẽkuri?» or «Og̃uahẽkuripa?» (ruling 1.2). The texts have no line with og̃uahẽpa itself: they ask so with other verbs («Oĩpa…?», 16 lines; «Óscar ohótapa ko pyhare.», cv).
- The mistake: the accent is left out, the slip of day 1 over again. Bad: «Che sy oukuri.» Good: «Che sy oúkuri.» The note of the mistake ends with the one plain sentence the lead asked for, and adds nothing to it: «También vas a ver kuri escrito aparte, aha kuri: las dos formas se usan.»
- Fence: kuri written apart («ou kuri», «aha kuri») is never a bad form, a wrong option or a refused spelling, here or anywhere after.

**Point 2.** Form: `Mba'épa rejapo ko pyhareve? · Aha távape`, glossed «¿qué hiciste esta mañana? · fui al pueblo».

- Rule: «Si el momento ya pasó, el verbo solo también cuenta lo que pasó: kuri no es obligatorio. Para preguntarle a alguien qué hizo, usá el verbo solo y decí el momento.»
- Build from: every verb the learner has, bare, with ko pyhareve or ko ka'aru said later in the day; questions with rejapo (20), reho (9), reju (7). Model lines: «Moõpiko peho kuehe.», «Aike ñemuhãme, ajogua kamby ha mbujape.» (both cv).
- Examples:
  1. «Mba'épa rejapo ko pyhareve?» = ¿Qué hiciste esta mañana? **(say)**
  2. «Ko pyhareve amba'apo ógape.» = Esta mañana trabajé en casa. **(say)**
  3. «Moõpa reho ko ka'aru?» = ¿Adónde fuiste esta tarde? **(say)**
  4. «Ko pyhareve ajuhu che angirũme távape.» = Esta mañana encontré a mi amiga en el pueblo. **(say)** The person met is a common noun with -me, not a name with a hyphen («Rosa-pe»): the voice tool stops on a hyphenated word.
  5. A dialogue: Rosa asks «Mba'épa rejapo ko pyhareve?» and Moisés answers «Ahákuri távape. Ajogua chipa.»
- The mistake: the learner asks about what is over with the ending of what is coming. Bad, said at night: «Mba'épa rejapóta ko pyhareve?» Good: «Mba'épa rejapo ko pyhareve?» The bad form is good Guarani for «¿qué vas a hacer esta mañana?», so every item made from it says that it is night. Say in the note, without a bad form, that kuri on every verb of a story is heavy: once the moment is said, the verbs go bare.
- Fence (ruling 1.2): nothing in this day or after it sets the bare verb against kuri as right against wrong. The contrast that is asked is kuri against -ta.

**Comparison:** aha, «voy; fui, si el momento ya pasó» · ahákuri, «fui: ya pasó» · **aháta**, «voy a ir» (day 1).

**Words.** Scene: Moisés tells Rosa what happened to him today in Itauguá.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ajuhu | encuentro | 17 (ojuhu 179) | a- + juhu | |
| amombe'u | cuento, relato | 7 (omombe'u 396) | a- + mombe'u | yes |
| ahasa | paso | 4 (ohasa 272) | a- + hasa | yes |
| añemongeta | converso | 7 (oñemongeta 5) | a- + ñemongeta | yes |
| añepyrũ | empiezo | 8 (oñepyrũ 273) | a- + ñepyrũ | yes |
| ho'a | se cae, se cayó | 99 | none (the «yo» form has one line: do not use it) | |
| opa | se termina, se acaba | 7 as Opáma | none; note: Opáma, «ya se acabó» | |
| Mba'épa oiko? | ¿Qué pasa? ¿Qué pasó? | 5 | Mba'épa + oiko, «pasa»; aiko, «vivo», is the same verb | |

Notes for the writer: opa also means «todo» in most of its 790 lines; teach it here only as «se termina», through Opáma. ajuhu is not one of the words to spell: the voice turns a j before u into a stop in some takes, and the spelling step dictates the word. The four to spell have 30 letters.

Sound step. Letters: the two endings, ta and kuri. Note: «Los dos finales se pegan al verbo y ninguno se lleva el acento: la tilde queda en el mismo lugar, oÚta, oÚkuri. Lo único que cambia es el final: -ta mira para adelante, kuri mira para atrás.» Pairs, all real: oúta (23) / oúkuri (12) · ohóta (42) / ohókuri (31) · aháta (22) / ahákuri (4).

**Skill item.** A listening: Rosa (woman's voice) and Moisés (man's voice), in the evening at the door of Rosa's house; she asks what he did in the morning; he answers with kuri, one bare verb and one third person. It might say: Rosa: «Mba'épa rejapo ko pyhareve?» · Moisés: «Ahákuri távape. Ajuhu che angirũme.» · Rosa: «Ha Vicente? Oĩpa ógape?» · Moisés: «Nahániri. Ohókuri Paraguaýpe.» The question is best asked about where Moisés went: «Ahákuri távape.» was heard right in both voices in the trial.

**Leans on:** day 1 (the accent, -ta); og̃uahẽ as «llega, llegó» (unit 3 day 4); «Ko pyhareve arambosa ógape» as past (unit 5 day 2); -pe and -me on a person (unit 5 day 5); Oĩpa…? (unit 1).

**Mission:** «Ko pyhareve ahákuri távape.» The learner tells someone where he or she went today.

**Round:** «Ko pyhareve ahákuri távape.» · «Mba'épa rejapo ko pyhareve?» · «Che sy oúkuri ko pyhareve.»

### Unit 6, day 3 · «Decir cuándo: ayer, hoy, mañana»

Sound focus (fixed): «Dos ~ en una palabra: ko'ẽrõ». Skill: reading.

**Point 1.** Form: `kuehe · ko árape · ko'ẽrõ`, glossed «ayer · hoy · mañana».

- Rule: «La palabra de tiempo suele ir adelante; también puede cerrar la frase. Con kuehe el verbo va solo, o con kuri; con ko'ẽrõ suele llevar -ta.»
- Build from: kuehe (189), ko árape (181), ko'ẽrõ (190), with aha, aháta, amba'apo, oúkuri, oúta, og̃uahẽta. Model lines: «Laura og̃uahẽta ko'ẽrõ.», «Ko'ẽrõ ajúta jaterere hag̃ua.», «Che akosinákuri kuehe.» (all cv).
- Examples:
  1. «Kuehe aha távape.» = Ayer fui al pueblo. **(say)**
  2. «Ko'ẽrõ aháta Paraguaýpe.» = Mañana voy a ir a Asunción. **(say; mission)**
  3. «Ko árape amba'apo ógape.» = Hoy trabajo en casa. **(say)**
  4. «Che sy oúkuri kuehe.» = Mi mamá vino ayer. **(say)** It shows the time word closing the sentence.
  5. A dialogue: Moisés asks «Rehótapa Paraguaýpe ko'ẽrõ?» and Ana answers «Nahániri, ko'ẽrõ aháta Ka'akupépe.»
- The mistake: Spanish has one word, «mañana», for the day and for the part of the day. Bad, for «mañana voy a ir a Asunción»: «Pyhareve aháta Paraguaýpe.» Good: «Ko'ẽrõ aháta Paraguaýpe.» The bad form is good Guarani for «a la mañana voy a ir a Asunción».
- Fences: an item asks for the time word only as the translation of a Spanish sentence that it gives. No item asks for the verb form after ko árape, where aha, aháta and ahákuri all fit. After kuehe the wrong options are the -ta form and another person, never the bare verb and never kuri; after ko'ẽrõ they are the kuri form and another person, never the bare verb. No item marks «Aháta Paraguaýpe ko'ẽrõ.» wrong, and in a build item the time word is in the fixed text.

**Point 2.** Form: `kuehe ka'aru · ange pyhare · ko'ẽrõ pyhareve`, glossed «ayer a la tarde · anoche · mañana a la mañana».

- Rule: «Primero el día y después el momento, sin nada en el medio: ko'ẽrõ pyhareve. "Anoche" tiene nombre propio: ange pyhare. Para preguntar cuándo va a pasar algo: Araka'épa y el verbo con -ta.»
- Build from: kuehe ka'aru (12), ange pyhare (35), ko'ẽrõ pyhareve (9), kuehe pyhareve (3). «ko'ẽrõ ka'aru» is by rule: an example at most, and this plan does not use it.
- Examples:
  1. «Araka'épa oúta nde sy?» = ¿Cuándo va a venir tu mamá? **(say)**
  2. «Ange pyhare aha távape.» = Anoche fui al pueblo. **(say)**
  3. «Kuehe ka'aru amba'apo kokuépe.» = Ayer a la tarde trabajé en la chacra. **(say)**
  4. «Ko'ẽrõ pyhareve aháta távape.» = Mañana a la mañana voy a ir al pueblo. **(say; the review day's round takes it)**
  5. A dialogue: Rosa asks «Araka'épa jaháta Ka'akupépe?» and Ana answers «Ko'ẽrõ pyhareve.»
- The mistake: «anoche» is not «esta noche». Bad, for «anoche fui al pueblo»: «Ko pyhare aha távape.» Good: «Ange pyhare aha távape.» The bad form is good Guarani for «esta noche voy al pueblo».
- Fences: «kuehe pyhare» is never a wrong option for «anoche» (4 lines). A build item on this point may have the two halves of the time phrase as its tiles («ko'ẽrõ» and «pyhareve»), with the verb in the fixed text: the day goes first in every line of the texts (ruling 1.4). The whole phrase is still never a tile beside the verb.

**Comparison:** kuehe, «ayer» · ko'ẽrõ, «mañana: el día que viene» · **pyhareve**, «la mañana: una parte del día» (unit 1).

**Words.** Scene: three days of Juan, the farmer, on the kitchen calendar.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| kuehe | ayer | 189 | none | |
| ko árape | hoy | 181 | ko + ára + -pe, «en este día» | |
| ko'ẽrõ | mañana (el día que viene) | 190 | ko'ẽ + -rõ, «cuando amanezca» | yes |
| ange pyhare | anoche | 35 | none | |
| ko'ẽ | amanecer; amanece | 63 | none | yes |
| pyharevete | bien temprano, de madrugada | 11 | pyhareve + -ete | |
| ka'arupytũ | a la tardecita, al anochecer | 12 | ka'aru + pytũ, «oscuro» | yes |
| akóinte | siempre | 111 | none | yes |

The four to spell have 27 letters.

Sound step. Letters: ẽ, õ. Note: «La ~ no es un acento: marca que la vocal sale por la nariz, y una palabra puede llevar dos. Ko'ẽrõ se arma con ko'ẽ, "amanecer", y -rõ. -rõ no se lleva el acento: el golpe sigue en ẽ, como en ko'ẽ.» Pair, real words: ko'ẽ (63) / ko'ẽrõ (190). Words to contrast, said as such in the note: peteĩ / peteĩteĩ (33, «uno por uno») · ñe'ẽ / ñe'ẽkõi (25, «bilingüe»). The spelling to refuse in the check is «ko'ẽro». No item asks where the stress of ko'ẽrõ falls: no speaker has been heard saying the word for this plan (ruling 1.4).

**Skill item.** A reading: a message from Juan to his daughter, three days in three lines, with the bare verb after kuehe, the present after ko árape and -ta after ko'ẽrõ. It might say: «Mba'éichapa, che rajy?» · «Kuehe amba'apo kokuépe.» · «Ko árape oky: apyta ógape.» · «Ko'ẽrõ pyhareve aháta távape. Ajoguáta kesu.» · «Ha nde, mba'épa rejapóta ko'ẽrõ?» (22 words.) apyta is new to the learner, who has opyta (unit 5 day 4): the reading's note gives its parts, «a- + pyta: me quedo».

**Leans on:** days 1 and 2; Araka'épa (unit 5 day 4); the parts of the day (units 1 and 5); oky (unit 2); kokuépe (unit 2); che rajy (unit 4 day 1).

**Mission:** «Ko'ẽrõ aháta Paraguaýpe.» The learner says where he or she is going tomorrow, with the place changed.

**Round:** «Kuehe aha távape.» · «Araka'épa oúta nde sy?» · «Ko'ẽrõ aháta Paraguaýpe.»

### Unit 6, day 4 · «Decir que no lo vas a hacer»

Sound focus (fixed): «El puso y la vocal nasal: ndahamo'ãi, ko'ẽ». Skill: listening.

**Point 1.** Form: `ndahamo'ãi · ndajapomo'ãi`, glossed «no voy a ir · no voy a hacer».

- Rule: «Para decir que NO vas a hacer algo no se usa -ta. Es el no de la unidad 2, nd-…-i, con mo'ã adentro, después del verbo: nd + aha + mo'ã + i. Va todo junto y sin tilde nueva: la ã ya es la sílaba fuerte.»
- Build from: ndahamo'ãi (3), ndajapomo'ãi (1), ndaikatumo'ãi (6). Nothing else in the first person is in the texts.
- Examples:
  1. «Ko'ẽrõ ndahamo'ãi távape.» = Mañana no voy a ir al pueblo. **(say)**
  2. «Ko pyhare ndajapomo'ãi mba'eve.» = Esta noche no voy a hacer nada. **(say)**
  3. «Araka'eve ndahamo'ãi upépe.» = Nunca voy a ir ahí. **(say)**
  4. «Ko jueves ndahamo'ãi mbo'ehaópe: apytáta ógape.» = Este jueves no voy a ir a la escuela: me voy a quedar en casa. (apytáta, 2 lines; apyta got its parts on day 3.)
  5. A dialogue: Moisés asks «Rehótapa távape ko'ẽrõ?» and Ana answers «Nahániri, ndahamo'ãi. Amba'apóta.»
- The mistake: the learner puts the «no» of unit 2 around the -ta form. Bad: «Ko'ẽrõ ndahatái távape.» Good: «Ko'ẽrõ ndahamo'ãi távape.»
- Fence: «Ko'ẽrõ ndahái távape.» is real Guarani and is never a wrong option. The wrong options for the negative future are «ndahatái», «ndahamo'ã» (the last -i missing), the positive aháta and another person. «ndaha mo'ãi», written apart, is never one of them, nor a refused spelling (ruling 1.13).

**Point 2.** Form: `ndoumo'ãi · ndohomo'ãi · Ndaikatumo'ãi`, glossed «no va a venir · no va a ir · no voy a poder».

- Rule: «Con él o ella cambia solo la persona: nd + ou + mo'ã + i. Si el verbo es nasal, el no empieza con n-, como en la unidad 2: nomba'apomo'ãi. Y la excusa de todos los días es una sola palabra: Ndaikatumo'ãi.»
- Build from: ndohomo'ãi (4), ndoumo'ãi (3), ndojapomo'ãi (3), nomba'apomo'ãi (1), ndaikatumo'ãi (6). No second person in any item.
- Examples:
  1. «Ko'ẽrõ ndaikatumo'ãi.» = Mañana no voy a poder. **(say; mission)**
  2. «Che sy ndoumo'ãi ko'ẽrõ.» = Mi mamá no va a venir mañana. **(say)**
  3. «Tania ndohomo'ãi mbo'ehaópe: hasy.» = Tania no va a ir a la escuela: está enferma.
  4. «Che ru nomba'apomo'ãi ko'ẽrõ.» = Mi papá no va a trabajar mañana. **(say)**
  5. A dialogue: Moisés asks «Ha Vicente?» and Ana answers «Ndoumo'ãi. Omba'apóta.»
- The mistake: the «no» needs its two halves, as in unit 2, and the learner drops the last one. Bad: «Che sy ndoumo'ã ko'ẽrõ.» Good: «Che sy ndoumo'ãi ko'ẽrõ.»

**Comparison:** ndahái, «no voy» (unit 2) · ndahamo'ãi, «no voy a ir» · **aháta**, «voy a ir» (day 1). The check asks for one of them by its Spanish, without ko'ẽrõ beside ndahái.

**Words.** Scene: the plan that falls through; bad weather over Itauguá.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ndaikatumo'ãi | no voy a poder; no se va a poder | 6 | nd- + ikatu + mo'ã + -i | yes |
| araka'eve | nunca | 104 | araka'e + -ve | yes |
| upévare | por eso | 191 | none | |
| avei | también | 2601 | none | |
| arai | nube | 14 | none | |
| kuarahy | sol | 45 | none | yes |
| yvytu | viento | 57 | none (met in a pair in unit 1, never a list word) | |
| ára vai | mal tiempo | 7 | ára, «día, tiempo» + vai, «feo, malo» | |

Three words to spell, 29 letters: the first is long.

Sound step. Letters: the puso, ã, ẽ. Note: «Después del puso puede venir una vocal nasal: cortá la voz y soltá la vocal por la nariz. mo'ã son dos sílabas, mo y ã: no es "moa" ni "mã". Los pares de hoy son palabras para contrastar.» Words to contrast: ndahái, «no voy» / ndahamo'ãi, «no voy a ir» · ndaikatúi, «no puedo» / ndaikatumo'ãi, «no voy a poder» · ko'ápe, «acá» / ko'ẽ, «amanecer». Why these: a pair that differs only by a nasal vowel (hi'a and hi'ã, apu'a and apu'ã) gives the voice nothing to make heard, and «Héẽ» alone is a clip it leaves silent. Each pair here differs by a whole syllable, and «Ndahamo'ãi.» and «Ndaikatumo'ãi.» were heard right in the trial.

**Skill item.** A listening: Ana (woman's voice) and Vicente (man's voice) on the telephone on a Monday; his visit falls through. It might say: Vicente: «Ko'ẽrõ ndahamo'ãi nde rógape, Ana. Amba'apóta.» · Ana: «Ha ko jueves?» · Vicente: «Ko jueves ndaikatumo'ãi avei.» · Ana: «Upévare che aháta nde rógape.» No line opens with the name Vicente.

**Leans on:** nd-…-i and n-…-i (unit 2 day 5); ndaikatúi (unit 3 day 4); days 1 and 3; hasy (in the text of unit 3).

**Mission:** «Ko'ẽrõ ndaikatumo'ãi.» The learner turns down something for tomorrow.

**Round:** «Ko'ẽrõ ndahamo'ãi távape.» · «Ko'ẽrõ ndaikatumo'ãi.» · «Ko pyhare ndajapomo'ãi mba'eve.»

### Unit 6, day 5 · «Mensaje: planes del fin de semana»

Sound focus (fixed): «La g, suave también al empezar: guasu, gueteri». Skill: reading. The weekend is «ko sábado» and «ko domingo», as unit 5 day 3 already wrote them. The voice cannot say either name: they stand in the reading and in two examples that are marked «written only», and in no phrase of the round.

**Point 1.** Form: `aháta ajogua · jaháta jaguata`, glossed «voy a ir a comprar · vamos a ir a caminar».

- Rule: «Para decir a qué vas, poné el segundo verbo al lado, con su misma persona: aháta ajogua. No lleva nada en el medio: ni "a" ni -pe.»
- Build from: aháta with ajogua, ajahu, akaru, amba'apo (cv: «Aháta ajahu.», «Ko'ẽrõ pyhareve aháta ajogua ñandéve.»); jaháta with jaguata, jakaru; oúta with okaru.
- Examples:
  1. «Aháta ajahu.» = Voy a ir a bañarme. **(say)**
  2. «Ko'ẽrõ aháta ajogua so'o.» = Mañana voy a ir a comprar carne. **(say)**
  3. «Ko'ẽrõ jaháta jaguata.» = Mañana vamos a ir a caminar (vos y yo). **(say)**
  4. «Che sy oúta okaru ko domingo.» = Mi mamá va a venir a comer este domingo. (Written only.)
  5. A dialogue: Rosa asks «Mba'épa rejapóta ko sábado?» and Ana answers «Aháta ajogua so'o. Ko domingo jajapóta so'o mbichy.» (Written only.)
- The mistake: Spanish says «voy a comprar» with one person for the two verbs, so the learner leaves the second verb bare. Bad: «Aháta jogua so'o.» Good: «Aháta ajogua so'o.» Add in the note that «aháta ajogua» means that one really goes; plain «voy a comprar» is ajoguáta.

**Point 2.** Form: `Rejútapa? · Jaha jaguata!`, glossed «¿venís? · ¡vamos a caminar!».

- Rule: «Para invitar: Jaha y el verbo con ja- o ña-. Para saber si la otra persona viene: Rejútapa? Se contesta Jaha!, Ajúta o Ndaikatumo'ãi.»
- Build from: Rejútapa (1; «Rejútapa orendive.», cv), ajúta (3), Jaha (31), jaha with jakaru, jaguata, jajapo.
- Examples:
  1. «Rejútapa ko'ẽrõ?» = ¿Venís mañana? **(say; mission)**
  2. «Jaha jaguata!» = ¡Vamos a caminar! **(say)**
  3. «Ajúta pyhareve.» = Voy a venir a la mañana. **(say)**
  4. «Jaha jakaru távape!» = ¡Vamos a comer al pueblo! **(say; the review day's round takes it)**
  5. A dialogue: Santiago says «Ko'ẽrõ jajapóta so'o mbichy. Rejútapa?» and Rosa answers «Ajúta. Aguyje!» (The man says the line that has a re- form at the head of a sentence.)
- The mistake: the two verbs must carry the same person. Bad: «Jaha aguata!» Good: «Jaha jaguata!»
- Fence: to «Rejútapa?» the answers «Jaha!», «Ajúta.» and «Ndaikatumo'ãi.» are all right. An item that wants one of them says in its scene which (the person can come, or cannot).

**Comparison:** Jaha!, «¡vamos!» (unit 2) · Jaha jaguata!, «¡vamos a caminar!»: an invitation now · **Jaháta jaguata**, «vamos a ir a caminar»: a plan.

**Words.** Scene: the family group arranges Sunday at Ana's house.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| guasu | grande | 1104 | none | |
| jeguata | paseo, caminata | 27 | je- + guata | yes |
| aguapy | me siento | 10 (oguapy 36) | a- + guapy | yes |
| guive | desde | 1590 | none; note: «pyhareve guive ka'aru peve: desde la mañana hasta la tarde» (1 line; the frame «… guive … peve» has 74) | |
| peve | hasta | 603 | none; note: «Ko'ẽrõ peve: hasta mañana», the farewell (on the native teacher's list; never a key) | |
| gueteri | todavía | 255 | none | |
| vy'a guasu | fiesta | 34 | vy'a, «alegría» + guasu | yes |
| so'o mbichy | asado | 5 | so'o, «carne» + mbichy, «asado» | yes |

The verb aguata, «camino», has been in the text of units 2, 3 and 5 and is used freely; it is not a list word here. The words to spell are the four that have a letter the pad asks for (guasu, guive, peve and gueteri have none); they have 32 letters.

Sound step. Letters: g, gu. Note: «La g guaraní es siempre suave, como la de "agua", también cuando abre la palabra: guasu, gueteri. Y después de la g, la u se oye siempre (unidad 4): gueteri se dice como con diéresis, "güeteri". Los pares de hoy son palabras para contrastar.» Words to contrast (g at the start, g in the middle, the same sound): gueteri, «todavía» / aguata, «camino» · guasu, «grande» / jagua, «perro» · guarani / Paraguái. These are the lead's pairs after the trial of 13 December: all six were heard right said alone (gueteri has a chosen take). gueteri and guasu are list words of this day, and the learner has the other four from earlier units. guata is not a pair word, and the note does not give it as a word to listen to: alone, the voice says «guasa». Typed as here, the app plays gueteri, jagua and guarani.

**Skill item.** A reading: Ana's message to the family group. It might say: «Ko sábado aháta ajogua so'o.» · «Ko domingo jajapóta so'o mbichy che rógape, pyhareve guive ka'aru peve. Che ru oúta; che jarýi ndoumo'ãi.» · «Rejútapa? Upéi jaha jaguata!» (26 words.)

**Leans on:** days 1 to 4; Jaha! (unit 2); ko sábado (unit 5 day 3); the family words of unit 4.

**Mission:** «Rejútapa ko'ẽrõ?» The learner invites someone for tomorrow.

**Round:** «Aháta ajahu.» · «Rejútapa ko'ẽrõ?» · «Ko'ẽrõ aháta ajogua so'o.» The mission opens with a re- form in the woman's voice: it was heard right in the trial of 13 December and stays.

### Unit 6, review day

- **Comparison, four look-alikes:** aháta · ahákuri («lo que viene · lo que ya pasó»); aháta · ndahamo'ãi («voy a ir · no voy a ir»); ko'ẽrõ · pyhareve («mañana, el día · la mañana, el momento»); ange pyhare · ko pyhare («anoche · esta noche»).
- **Words again** (eight, all from the week): ajogua, aha'arõ, amombe'u, ko'ẽrõ, ange pyhare, ka'arupytũ, ndaikatumo'ãi, jeguata. **Written again** (four of those eight: the build refuses a word to spell that is not among the day's words): aha'arõ, ko'ẽrõ, ka'arupytũ, ndaikatumo'ãi.
- **Sound focus:** «Repaso: la tilde con -ta y kuri, las dos ~, el puso con nasal y la g». Pairs: aha / aháta · oúta / oúkuri · ko'ẽ / ko'ẽrõ · ndahái / ndahamo'ãi · guasu / jagua (the last two as words to contrast).
- **Reading**, about 30 words: a chat on Monday between Rosa and Ana about the weekend that was and the day that comes. It might say: Rosa: «Mba'épa rejapo kuehe?» · Ana: «Kuehe rojapo so'o mbichy. Che ru oúkuri; che jarýi ndoúi.» · Rosa: «Ha ko'ẽrõ?» · Ana: «Ko'ẽrõ aháta ajogua. Rejútapa?» · Rosa: «Ndaikatumo'ãi. Amba'apóta.»
- **Round** (the app takes the last one-line example of days 1, 3 and 5): «Upéi jaháta ógape.» · «Ko'ẽrõ pyhareve aháta távape.» · «Jaha jakaru távape!»
- **Mission:** «Mba'épa rejapóta ko pyhare?» (a1u06d1.p2.x0). The learner asks someone about tonight.

### Unit 6, week test

- **Eight grammar questions, one point each:**
  - day 1 point 1: the form with its accent (akarúta, not «akaruta» nor «akarutá»);
  - day 1 point 2: -pa after -ta (Rehótapa, not «Rehópata»);
  - day 2 point 1: kuri or -ta. Said at night about the morning, «Che sy (   ) ko pyhareve», key oúkuri; wrong: oúta, the accent slip «oukuri», another person. Never the bare «ou» and never «ou kuri»;
  - day 2 point 2: understanding. «Ko pyhareve amba'apo ógape», said at night, means «trabajé»; the options are Spanish;
  - day 3 point 1: for the Spanish «Mañana voy a ir a Asunción», «(   ) aháta Paraguaýpe», key Ko'ẽrõ; wrong: Pyhareve, Kuehe, Ange pyhare. The explain says that «Pyhareve aháta…» is «a la mañana voy a ir»;
  - day 3 point 2: for the Spanish «Anoche fui al pueblo», «(   ) aha távape», key Ange pyhare; wrong: Ko pyhare (which is «esta noche»), Ko'ẽrõ pyhareve, Pyharevete;
  - day 4 point 1: for «Mañana no voy a ir a la escuela», key ndahamo'ãi; wrong: «ndahatái», «ndahamo'ã», aháta. Never ndahái;
  - day 5 point 1: the person on the second verb (aháta ajogua, not «aháta jogua» nor «aháta ojogua»).
- **Six vocabulary questions:** ajogua, añemongeta, kuehe, upévare, kuarahy, gueteri.
- **Three reading questions** on one chat of five lines between Vicente and Ana: what Ana will do on Saturday («aháta ajogua»), who will not come on Sunday («ndoumo'ãi»), when Santiago arrived («og̃uahẽkuri kuehe»).
- **Three «respuesta rápida», heard,** each with three options:
  1. Said by Rosa. Scene: «Lunes. Rosa te llama por teléfono.» Line: «Mba'épa rejapóta ko'ẽrõ?» = ¿Qué vas a hacer mañana? Right answer: «Aháta távape.» Wrong: «Ahákuri távape.» (it is over) and «Ange pyhare.» (it answers «cuándo»). No option has the bare verb: «Aha távape.» would be right too.
  2. Said by Ana. Scene: «De noche, en la puerta de la casa de Ana.» Line: «Moõpa reho ko pyhareve?» = ¿Adónde fuiste esta mañana? Right answer: «Ahákuri távape.» Wrong: «Aháta távape.» (it is still to come) and «Ko pyhareve.» (it answers «cuándo»). No option has the bare verb.
  3. Said by Santiago (a man's voice: the line opens with a re- form). Scene: «Santiago arma un asado para mañana, y mañana vos trabajás.» Line: «Rejútapa ko'ẽrõ?» = ¿Venís mañana? Right answer: «Ndaikatumo'ãi. Amba'apóta.» Wrong: «Kuehe amba'apo.» and «Ahákuri távape.» (both are about what is over). «Héẽ, ajúta.» and «Jaha!» are kept out: without the scene they would be right.

## 3. Unit 7 · «En el mercado y en la mesa»

The market is Teresa's stall in Itauguá (Teresa is Vicente's mother and was already a ñemuhára in the test of unit 3) and the unnamed man «Vendedor» of units 1 and 4. The table is doña Ramona's in Caacupé. No sentence of the unit needs «en el negocio» with an ending (ruling 1.12). Three things come from the voice: the only price that is heard is «Diez mil.», said by the Vendedor; «kílo» is a word without audio that stands in one example (ruling 1.6); and «vosa» has no audio on its card, though the voice says it right inside its sentences.

### Unit 7, day 1 · «Hay, está y no hay: oĩ, ndaipóri»

Sound focus (fixed): «La s escribe la z y la c: asuka, sevói». Skill: reading.

**Point 1.** Form: `Oĩpa…? · Oĩ chipa · oĩ távape`, glossed «¿hay…? · hay chipá · está en el pueblo».

- Rule: «Oĩ es "hay" y también "está", y no cambia con una cosa o con muchas. Si hay mucho: Oĩ heta… Para preguntar: Oĩpa…?»
- Build from: oĩ (854), Oĩpa (16), «Oĩ heta» (23), «oĩ gueteri» (9), «oĩ avei» (59); model line «Ehecha oĩpa y gueteri.» (cv).
- Examples:
  1. «Oĩpa mbujape?» = ¿Hay pan? **(say; mission)**
  2. «Oĩ heta yva.» = Hay mucha fruta. **(say)**
  3. «Che sy oĩ távape.» = Mi mamá está en el pueblo. **(say)**
  4. «Oĩ gueteri chipa.» = Todavía hay chipá. **(say)**
  5. A dialogue: Moisés asks «Oĩpa sevói?» and Teresa answers «Oĩ. Oĩ avei juky.»
- The mistake: for «está» the learner reaches for ha'e, the «es» of unit 3. Bad: «Che sy ha'e távape.» Good: «Che sy oĩ távape.»

**Point 2.** Form: `Ndaipóri · Opáma`, glossed «no hay · se acabó».

- Rule: «"No hay" es una sola palabra, Ndaipóri, y va delante de la cosa. No se arma con nd-…-i sobre oĩ. Si había y se terminó: Opáma.»
- Build from: ndaipóri (225) with any thing; «Ndaipóri mba'eve»; Opáma (7), alone, as an answer.
- Examples:
  1. «Ndaipóri mbujape.» = No hay pan. **(say)**
  2. «Ndaipóri juky ógape.» = No hay sal en casa. **(say)**
  3. «Ko'ápe ndaipóri avati.» = Acá no hay maíz. **(say)**
  4. «Ndaipóri mba'eve.» = No hay nada. **(say; the review day's round takes it)**
  5. A dialogue: Moisés asks «Oĩpa chipa?» and Teresa answers «Opáma. Oĩ mbujape.»
- The mistake: the learner builds the «no» on oĩ with the pattern of unit 2. Bad: «Noĩi mbujape.» Good: «Ndaipóri mbujape.» («Noĩi» is in no line.) In the note, once: for a person who is not there, speech also says ndaipóri, and writing has noĩri; the course asks for neither.
- Fences: noĩri is a real word and is never an answer, a bad form or a wrong option. To «Oĩpa mbujape?» both «Ndaipóri.» and «Opáma.» are true answers: neither is ever the wrong option of the other, and an item that wants Opáma has «se acabó» in its stem.

**Comparison:** oĩ, «hay; está» · ndaipóri, «no hay» · **ha'e**, «es: une dos nombres» (unit 3). The check gives a Spanish sentence and asks for one of the three («Mi mamá está en el pueblo», «No hay pan»). ha'e is the bad form of point 1's own mistake and is never right where oĩ or ndaipóri is. opyta is not in the comparison and is not an option of its check: unit 5 day 4 taught it for where a place is and told the learner that oĩ is heard there too, so no item of this day or after it sets oĩ against opyta (ruling 1.13). A note may remind the learner of it: «Para decir dónde queda un lugar ya tenés opyta (unidad 5); ahí también se oye oĩ.»

**Words.** Scene: Teresa's stall in the market of Itauguá.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| asuka | azúcar | 4 (one source; in the dictionary) | none | yes |
| sevói | cebolla | 3 (in the dictionary) | none (met in a pair in unit 1) | yes |
| kumanda | poroto | 6 (in the dictionary) | none | |
| juky | sal | 4 (in the dictionary) | none | |
| mbujape | pan | 9 | none | yes |
| avati | maíz | 17 | none | |
| yva | fruta | 29 | none | |
| ka'avo | verdura | 37 | none | yes |

kumanda stands where the first plan had arro, «arroz»: the voice has one tap for rr and says «aro», alone and in a sentence, in both voices. The lead decided on 13 December that arro is out for good. The four to spell have 23 letters.

Sound step. Letter: s. Note: «El alfabeto guaraní no tiene z, y la c va solo dentro de la ch. Lo que el castellano escribe con z o con c suave, acá va con s: azúcar, asuka; cebolla, sevói; zapato, sapatu. Y suena siempre s. Los pares de hoy son palabras para contrastar.» Words to contrast, each pair two Guarani words with the Spanish source as the gloss: asuka, «azúcar» / sevói, «cebolla» · sapatu (21), «zapato» / kurusu (34), «cruz». No Spanish word goes into a slot of a pair: the Guarani voice says both slots.

**Skill item.** A reading: a chat between Ana and Teresa before Ana goes to the stall. It might say: Ana: «Maitei, Teresa. Oĩpa mbujape ko árape?» · Teresa: «Ndaipóri mbujape. Oĩ chipa ha heta yva.» · Ana: «Ha sevói?» · Teresa: «Oĩ. Oĩ avei kumanda ha juky.» · Ana: «Aguyje. Ag̃aite aháta.» (24 words.)

**Leans on:** «Oĩpa chipa?» (unit 1); «Che sy oĩ ógape» (unit 2); Ndaipóri (unit 2 day 5, which promised this day); Moõpa oĩ and opyta (unit 5 day 4); ha'e (unit 3); gueteri and avei (unit 6).

**Mission:** «Oĩpa mbujape?» The learner asks in a shop whether there is something, with the thing changed.

**Round:** «Oĩpa mbujape?» · «Ndaipóri mbujape.» · «Oĩ heta yva.»

### Unit 7, day 2 · «Preguntar y entender los precios»

Sound focus (fixed): «Repaso: la v escribe la b y la v: sevói, ovale». The lead put it into the syllabus on 13 December, where «La l: kílo, ovale» stood: the voice says no l but the one of «ovale». The day's own words carry the v (ovale, viru, pakova, vosa, and sevói from the day before), and the focus is the twin of day 1, where the s writes the z and the c. Skill: listening.

**Point 1.** Form: `Mboýpa ovale ko kesu?`, glossed «¿cuánto cuesta este queso?».

- Rule: «Mboýpa ovale y la cosa. Con ko y pe (unidad 4) señalás cuál. Para una cantidad, el número guaraní va delante y no hay "de": mbohapy pakova, peteĩ kílo so'o.»
- Build from: «Mboýpa ovale ko kesu.», «Mboýpa ovale.» (cv); ko, pe; peteĩ to po; aipota (unit 5); «Mba'épa reipota?» (unit 1).
- Examples:
  1. «Mboýpa ovale ko kesu?» = ¿Cuánto cuesta este queso? **(say; mission)** The woman's voice already says this line right in unit 1.
  2. «Mboýpa ovale pe vosa?» = ¿Cuánto cuesta esa bolsa? **(say)**
  3. «Aipota mbohapy pakova.» = Quiero tres bananas. **(say)**
  4. «Aipota mokõi kílo mandi'o.» = Quiero dos kilos de mandioca. (Written only: it is the one example with kílo.)
  5. A dialogue: the Vendedor asks «Mba'épa reipota?» and Rosa answers «Aipota mokõi kesu. Mboýpa ovale?»
- The mistake: Spanish says «un kilo de carne». Bad: «peteĩ kílo so'ógui». Good: «peteĩ kílo so'o».
- Fences: kílo stands in the rule row, in example 4 and in this mistake, and nowhere that is said or heard. The written items of the day's drill and exam may show it (the mistake of this point cannot be drilled without it), as the written question of the week test does: no voice says them. «kilo» without its accent is never a wrong option and never a refused spelling.

**Point 2.** Form: `Diez mil. · Hepy · Ndahepýi`, glossed «el precio, en castellano · es caro · no es caro».

- Rule: «El precio se dice con el número en castellano, solo. Para opinar: Hepy, "es caro"; Hepyeterei, "es carísimo"; Ndahepýi, "no es caro".»
- Build from: hepy (6), hepyeterei (4), ndahepýi (1; ndahepýiva, «barato», 3); ndarekói (12). In anything that is heard the price is «Diez mil.» (ruling 1.6); written options may show «Dos mil.», «Cinco mil.» and «Veinte mil.».
- Examples:
  1. «Ko kesu hepy.» = Este queso es caro. **(say)**
  2. «Hepyeterei!» = ¡Carísimo! **(say)**
  3. «Ndahepýi.» = No es caro. **(say)**
  4. «Ndarekói viru.» = No tengo plata. Parts: nd- + areko + -i, «no tengo»; the learner has seen areko only in the text of unit 4. The phrase is by rule (ndarekói has 12 lines, none with viru): an example, never a key, and on the native teacher's list.
  5. A dialogue: the Vendedor says «Diez mil.» and Ana answers «Ndahepýi. Aipota mokõi.»
- The mistake: for «no es caro» the learner uses ndaha'éi, the «no es» of unit 3. Bad: «Ndaha'éi hepy.» Good: «Ndahepýi.» Say in the note that the seller's Spanish number is not a switch to Spanish: the talk goes on in Guarani.

**Comparison:** Oĩpa kesu?, «¿hay queso?» (day 1) · Mboýpa ovale?, «¿cuánto cuesta?» · **Hepy**, «es caro».

**Words.** Scene: Rosa does the shopping for Sunday.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| kílo | kilo | 1 (kilo, in the newspaper's spelling, 27) | none; no audio | |
| viru | dinero, plata | 216 | none; note: en la calle también se dice pláta | |
| hepy | caro | 6 | none | yes |
| vosa | bolsa | 15 | none; no audio | |
| pira | pescado | 34 | none (met in a pair in unit 1) | |
| kure | cerdo, chancho | 21 | none | yes |
| ryguasu rupi'a | huevo | 17 | ryguasu, «gallina» + rupi'a, «huevo» | yes |
| pakova | banana | 14 (in the dictionary) | none | yes |

pakova stands where the first plan had limõ, which the voice cannot say. Two cards of this day have no audio, and the table says so. kílo: the voice has no l. vosa: said alone, the voice opens the word with a hum and it is heard «mosa», in twelve takes of twelve; inside a sentence it is said right («Mboýpa ovale pe vosa?», a phrase of the round, and «Eguerumína chéve che vosa.» in unit 8 day 4 were both heard right). So vosa stays a list word and keeps its sentences; it is not a pair word, it is not a word to spell, and nothing is heard through the word alone. The four to spell have 27 letters and are the four that have a letter the pad asks for, kílo aside. «ryguasu rupi'a» opens with r and was heard right in the trial of 13 December.

Sound step. Letter: v. Note: «En guaraní no hay b sola: la b va siempre dentro de mb. Lo que el castellano escribe con b o con v, acá va con v: cebolla, sevói; vale, ovale; bolsa, vosa. Suena como en la unidad 4: el labio de abajo roza los dientes. Los pares de hoy son palabras para contrastar.» Words to contrast, as the lead set them after the trial of 13 December: sevói, «cebolla» / ovale, «cuesta, vale» (the two words of the focus) · vaka, «vaca» / kavaju, «caballo» (the v at the start and in the middle; they were the pair of unit 4 day 3 and have been recorded since) · viru, «plata» / pakova, «banana». All six were heard right said alone; viru has a chosen take. vosa stays in the note as a written example and is not a pair word: alone, the voice says «mosa». Evidence for the note: sevói (3), ovale (22), vosa (15), vaka (37), kavaju (37), ovecha (15, «oveja»), kavara (9, «cabra»), votõ (4, «botón»); the one old word that went another way is mburika (6, «burro»), and the note does not need it. Typed as here, the app plays ovale, kavaju and pakova.

**Skill item.** A listening: Rosa (woman's voice) and the Vendedor (man's voice) at the market, with one price. It might say: Rosa: «Mboýpa ovale pe pira?» · Vendedor: «Diez mil.» · Rosa: «Ko pira hepyeterei!» · Vendedor: «Ndahepýi! Ko pira ituicha.» The question is asked about the price or about what Rosa thinks of it. (Not «Ndaipotái.» in Rosa's line: alone, the voice says that word wrong.)

**Leans on:** «Mboýpa ovale?» and «Mba'épa reipota?» (unit 1); ko and pe (unit 4 day 3); the v (unit 4 day 3); the numbers one to five and the Spanish numbers (unit 4 day 5); aipota (unit 5); ituicha (unit 3); day 1.

**Mission:** «Mboýpa ovale ko kesu?» The learner asks the price of a thing he or she points at.

**Round:** «Mboýpa ovale ko kesu?» · «Ko kesu hepy.» · «Mboýpa ovale pe vosa?»

### Unit 7, day 3 · «Decir qué querés hacer: ahase»

Sound focus (fixed): «La sílaba fuerte es se: ahase, ndahaséi». Skill: reading.

**Point 1.** Form: `ahase · ajapose · ajoguase`, glossed «quiero ir · quiero hacer · quiero comprar».

- Rule: «Para decir que querés HACER algo, pegá -se al verbo. -se sí se lleva el acento: ahaSE. Con una cosa seguís diciendo aipota (unidad 5): Aipota chipa, pero Ajoguase chipa.»
- Build from: ahase (2), ajapose (2), aguatase (2), aikuaase (2), ajoguase (1), ahechase (1), ajerokyse (1), amba'apose (1), añe'ẽse (1). Not akese, akaruse, ajuse.
- Examples:
  1. «Ahase távape.» = Quiero ir al pueblo. **(say)**
  2. «Ajoguase peteĩ kamisa.» = Quiero comprar una camisa. **(say; mission)**
  3. «Ajerokyse!» = ¡Quiero bailar! **(say)**
  4. «Ahechase pe ao po'i.» = Quiero ver ese ao po'i. **(say)**
  5. A dialogue: Tomás asks «Mba'épa rejapose ko jueves?» and Samanta answers «Ahase távape.»
- The mistake: the learner says «quiero ir» with the verb of unit 5, which unit 5 itself warned against. Bad: «Aipota aha távape.» Good: «Ahase távape.»

**Point 2.** Form: `Mba'épa rejapose? · ndahaséi`, glossed «¿qué querés hacer? · no quiero ir».

- Rule: «El no abraza todo, el verbo y -se: nd + ahase + i. La sílaba fuerte sigue siendo se, y ahora sí se escribe la tilde: ndahaSÉi. Para preguntar: Mba'épa rejapose?»
- Build from: rejapose (1), rehose (1), re'use (2); ndahaséi (1), ndaikuaaséi (1), nañe'ẽséi (2); ohose (1), ndohoséi (1), ndojaposéi (1).
- Examples:
  1. «Mba'épa rejapose ko pyhare?» = ¿Qué querés hacer esta noche? **(say)**
  2. «Ndahaséi távape.» = No quiero ir al pueblo. **(say)**
  3. «Tomás ndohoséi mbo'ehaópe.» = Tomás no quiere ir a la escuela.
  4. «Ndahaséi amba'apo.» = No quiero ir a trabajar. **(say; the review day's round takes it)** It is a line of cv as it stands.
  5. A dialogue: Rosa says «Jaha távape!» and Tomás answers «Ndahaséi. Chekane'õ.»
- The mistake: the accent. Bad: «Ndahasei távape.» Good: «Ndahaséi távape.»

**Comparison:** aipota, «quiero una cosa» (unit 5) · ahase, «quiero ir: quiero hacer algo» · **aháta**, «voy a ir» (unit 6).

**Words.** Scene: the clothes stall at the fair.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ao | ropa | 86 | none | |
| sapatu | zapato | 21 | none | |
| kamisa | camisa | 5 | none | |
| ao po'i | ao po'i (la camisa bordada) | 7 | ao + po'i, «fino» | yes |
| morotĩ | blanco | 44 | none | yes |
| hũ | negro | 43 | none | yes |
| hovy | azul | 24 | none | |
| sa'yju | amarillo | 17 | sa'y, «color» + ju | yes |

The colour goes after the thing: kamisa morotĩ, ao hũ. pytã, «rojo», is known from the pairs of unit 1 and may be used. The four to spell have 20 letters.

Sound step. Letters: se, é. Note: «-se es al revés de -ta y kuri: sí se lleva el acento. Ahase suena ahaSE y no lleva tilde porque la fuerte es la última. Cuando el no agrega la -i, se sigue siendo la fuerte y entonces se escribe: ndahaSÉi, como apurahéi.» Pairs, real words: aháta (22) / ahase (2) · ahase / ndahaséi (1) · ajapóta (15) / ajapose (2).

**Skill item.** A reading: a chat between Rosa and her daughter Samanta before a party. It might say: Rosa: «Mba'épa rejapose ko sábado?» · Samanta: «Ahase távape.» · Samanta: «Ajoguase peteĩ kamisa morotĩ ha sapatu hũ.» · Rosa: «Che ndahaséi távape: chekane'õ. Tomás ohose.» · Samanta: «Ha ko pyhare ajerokyse!» (23 words.)

**Leans on:** aipota and its note (unit 5 day 1); nd-…-i (unit 2); the accent on éi (unit 4 day 1); two verbs side by side (unit 6 day 5).

**Mission:** «Ajoguase peteĩ kamisa.» The learner says in a shop what he or she wants to buy, with the thing changed.

**Round:** «Ahase távape.» · «Mba'épa rejapose ko pyhare?» · «Ajoguase peteĩ kamisa.»

### Unit 7, day 4 · «Decir con quién: ndive»

Sound focus (fixed): «ndive, suelto o pegado: che sy ndive, chendive». Skill: listening.

**Point 1.** Form: `che sy ndive · Rosa ndive`, glossed «con mi mamá · con Rosa».

- Rule: «ndive va después de la persona, como palabra aparte: che sy ndive. No cambia nunca: no es como -pe y -me.»
- Build from: che sy ndive (2), che rogaygua ndive (1), ne angirũ ndive (1), and by the same pattern che memby ndive, che ru ndive, che angirũ ndive and a name with ndive (ndive after a noun has 1,339 lines). Not «che irũ ndive» (1): the voice cannot say irũ; model lines «Kuehe apurahéi hetaiterei che rogaygua ndive.», «Kuehe ningo che añemongeta Sofía ndive.» (cv).
- Examples:
  1. «Aiko che sy ndive.» = Vivo con mi mamá. **(say; mission)**
  2. «Aha távape che memby ndive.» = Voy al pueblo con mi hijo. **(say)**
  3. «Akaru che rogaygua ndive.» = Como con mi familia. **(say)**
  4. «Amba'apo Rosa ndive.» = Trabajo con Rosa.
  5. A dialogue: Santiago asks «Rejútapa ko'ẽrõ?» and Ana answers «Ajúta che memby ndive.»
- The mistake: the Spanish order. Bad: «Aiko ndive che sy.» Good: «Aiko che sy ndive.»

**Point 2.** Form: `chendive · nendive · hendive`, glossed «conmigo · con vos · con él, con ella».

- Rule: «Con che, nde y ha'e, ndive se pega y hace una sola palabra: chendive, nendive (con ne-, no con nde-), hendive. Con nosotros, sin vos: orendive. Para preguntar: Máva ndivépa…?»
- Build from: chendive (14), nendive (19), hendive (126), orendive (13), «Máva ndivepa» (3); model lines «Rejútapa orendive.», «araka'eve ndahamo'ãi nendive», «Máva ndivepa ha'e oiko.» (cv).
- Examples:
  1. «Rejútapa chendive?» = ¿Venís conmigo? **(say)**
  2. «Aháta nendive.» = Voy a ir con vos. **(say)**
  3. «Tania oĩ hendive.» = Tania está con él (o con ella).
  4. «Máva ndivépa ha'e oiko?» = ¿Con quién vive él (o ella)? It is a line of cv but for the accent of ndivépa (1.8).
  5. A dialogue: Rosa asks «Máva ndivépa reiko?» and Moisés answers «Aiko che angirũ ndive.» The question is by rule in the second person: the frame is the one of example 4.
- The mistake: the learner keeps the pronoun whole. Bad: «Rejútapa che ndive?» Good: «Rejútapa chendive?» These two go into `bad` and `good`. The same slip with ha'e, «Tania oĩ ha'e ndive.» for «Tania oĩ hendive.», is told in the note or asked in a drill item.
- Fence: the only wrong options are «che ndive», «nde ndive» and «ha'e ndive», which no line has. «ore ndive», «ne ndive» and «ñande ndive» are in the texts and are never offered as wrong.

**Comparison:** che sy ndive, «con mi mamá» · chendive, «conmigo» · **che sýpe**, «a mi mamá» (unit 5).

**Words.** Scene: who comes with whom to doña Ramona's on Sunday.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| chendive | conmigo | 14 | che + ndive | yes |
| nendive | con vos | 19 | ne + ndive | |
| hendive | con él, con ella | 126 | none | |
| Máva ndivépa? | ¿Con quién? | 3 | máva + ndive + -pa | |
| oñondive | juntos | 118 | none | yes |
| ha'eño | solo, sola (él, ella) | 31 | ha'e + -ño; note: «Para "yo": Aiko che año, "vivo solo, sola"» | yes |
| che ména | mi esposo | 3 | che + ména (once in the text of unit 4) | yes |
| che rogaygua | mi familia, los de mi casa | 2 (ogaygua 12) | che + róga + -ygua, «los de» | |

Brothers and sisters are kept out of this day: their words depend on who speaks and on who is older. ha'eño is never the answer for «yo» (ruling 1.12): «che año» has 3 lines and «aiko ha'eño» none. The four to spell have 29 letters.

Sound step. Letters: nd. Note: «Después de un nombre, ndive es una palabra aparte: che sy ndive. Con che, nde y ha'e se pega y es una sola palabra: chendive, nendive, hendive. Suelto o pegado, el golpe va siempre en VE.» Words to contrast, said as such (apart and joined): che sy ndive / chendive · nde ru ndive / nendive · Tania ndive / hendive. The third pair has Tania and not Rosa: the voice loses an r that opens what it says.

**Skill item.** A listening: Santiago (man's voice) and his daughter Ana (woman's voice) on the telephone, about tomorrow's lunch. It might say: Santiago: «Rejútapa ko'ẽrõ? Máva ndivépa?» · Ana: «Ajúta che memby ndive.» · Santiago: «Ha Rosa?» · Ana: «Oúta Teresa ndive. Jakarúta oñondive.» Every verb beside ko'ẽrõ has -ta, and the line that opens with a re- form is the man's.

**Leans on:** che, nde, ha'e (unit 1); the family (unit 4); che sýpe and chéve, ndéve, ichupe (unit 5 day 5); Rejútapa and ajúta (unit 6); Mávapa (unit 4).

**Mission:** «Aiko che sy ndive.» The learner says with whom he or she lives, with the person changed. One who lives alone has «Aiko che año.» in the note of ha'eño.

**Round:** «Aiko che sy ndive.» · «Rejútapa chendive?» · «Aha távape che memby ndive.» The second opens with a re- form in the woman's voice: it was heard right in the trial of 13 December and stays.

### Unit 7, day 5 · «Tereré y comida paraguaya»

Sound focus (fixed): «Repaso: la y sola es una palabra: y, ka'ay». Skill: reading.

**Point 1.** Form: `ha'u · re'u · ho'u`, glossed «como, tomo · comés, tomás · come, toma».

- Rule: «'u es comer o tomar ALGO, y es un verbo raro: con yo es ha'u y con él o ella es ho'u. Akaru es comer sin decir qué; ha'u pide la cosa: Ha'u chipa.» One rule row has the «no»: nda'úi, «no como» (1 line).
- Build from: ha'u (8), re'u (2), ho'u (27), ha'use (8), re'use (2), re'usépa (1), nda'úi (1); model line «Che ha'use chipa héva.» (cv).
- Examples:
  1. «Ha'u chipa pyhareve.» = Como chipá a la mañana. **(say)**
  2. «Mba'épa re'u?» = ¿Qué comés? **(say)**
  3. «Ha'use mbeju.» = Quiero comer mbeyú. **(say)**
  4. «Tania ho'u sópa.» = Tania come sopa paraguaya.
  5. A dialogue: Moisés asks «Re'usépa chipa guasu?» and Ana answers «Ha'use. Heterei!»
- The mistake: the learner makes the verb regular, or uses akaru with a food. Bad: «A'u chipa.» Good: «Ha'u chipa.» These two go into `bad` and `good`. The other slip, «Akaru chipa.», is told in the note and asked in a drill item: the comparison sets akaru beside ha'u. (Changed on 27 December 2026, after the blind solve: the texts have okaru with a thing, so the note tells the learner to say ha'u with the thing and calls nothing else a slip, and no item offers akaru with a food as wrong; the comparison's question sets the three verbs apart by what they mean, with «Tomo leche». Rulings 1.12 and 1.13.)
- One line for the table, at the end of the note: «En la mesa vas a oír He'u!: "comé", "tomá".» he'u is the command of 'u (1 line; ruling 1.9). It is on the native teacher's list: a note only, never a key, never a wrong option, and «e'u» is never shown.

**Point 2.** Form: `ja'u · ro'u · pe'u · Jaterere!`, glossed «comemos (vos y yo) · comemos (sin vos) · ustedes comen · ¡tomemos tereré!».

- Rule: «Con nosotros y con ustedes el verbo vuelve a ser regular: ja'u, ro'u, pe'u. Para invitar: Ja'u…! Y el tereré tiene su propio verbo: Jaterere!»
- Build from: ja'u (7, two of them a place name), ro'u (1 as this verb), pe'u (2), jaterere (4), atererese (2); model lines «Jahápy ja'u terere», «Ejúpy jaterere» (cv), without their -py until unit 8. With ko'ẽrõ the forms would be ja'úta and ro'úta, which no line has: this day's lines carry no ko'ẽrõ.
- Examples:
  1. «Jaterere!» = ¡Tomemos tereré! **(say; mission)**
  2. «Ja'u mbeju!» = ¡Comamos mbeyú! **(say)**
  3. «Ore ro'u chipa guasu.» = Nosotros comemos chipa guasú (sin vos).
  4. «Jaha ja'u terere.» = Vamos a tomar tereré. **(say; the review day's round takes it)**
  5. A dialogue: Ana says «Jaterere!» and Moisés answers «Jaha. Oĩpa y ho'ysã?»
- The mistake: the learner carries the odd ha- of «yo» into «nosotros». Bad: «Jaha'u terere.» Good: «Ja'u terere.» Say in the note that Spanish has «comer» and «tomar» and Guarani has one verb for both.

**Comparison:** akaru, «como, sin decir qué» (unit 2) · ha'u, «como o tomo algo» · **akay'u**, «tomo mate» (unit 5).

**Words.** Scene: Sunday at doña Ramona's: the table and the round of tereré.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| tembi'u | comida | 66 | tembi- + 'u, «lo que se come» | yes |
| mbeju | mbeyú | 2 | none | yes |
| chipa guasu | chipa guasú | 3 | chipa + guasu, «grande» | |
| sópa | sopa paraguaya | 4 | none | |
| guampa | guampa | 6 | none | |
| pohã ñana | yuyos, remedio de yuyos | 5 | pohã, «remedio» + ñana, «yuyo» | yes |
| he | rico, sabroso | 12 (heterei 6) | none; note: Heterei!, «¡riquísimo!» | |
| ho'ysã | frío, fresco | 7 | none; note: y ho'ysã, «agua fría» (2) | yes |

The word y, «agua», is not counted among the eight: unit 1 already gave it as a part of ka'ay. This day's sound step makes it a word of its own. The four to spell have 26 letters; guampa has no letter the pad asks for, and the spelling of sópa is on the native teacher's list. guampa has two consonants in a row (mp), and the voice tool stops on such a word until `sound/respell.json` lists it: the lead lists it there when the unit is written. The word stays. In a sentence it was heard right in both voices in the trial of 13 December, and its card has a chosen take.

Sound step. Letter: y. Note: «Y, sola, es una palabra: "agua". Está adentro de ka'ay, que es ka'a más y, "agua de yerba", y de akay'u. No es la "y" del castellano: "y" en guaraní se dice ha.» Pair, real words: ka'a, «yerba» / ka'ay, «mate». A second pair in short frames: «Aipota y.», «quiero agua» / «Aipota ka'ay.», «quiero mate». They are frames because the voice has no clip for a word of one letter; «Aipota ka'ay.» already plays in unit 5. The first plan's «y / ha» is dropped for the same reason.

**Skill item.** A reading: a message from Ana to Moisés, inviting him to Caacupé. It might say: «Mba'éichapa, Moisés?» · «Ko domingo ja'u chipa guasu ha sópa che jarýi rógape.» · «Upéi jaterere korapýpe: oĩ y ho'ysã ha pohã ñana.» · «Re'usépa mbeju? Heterei!» · «Rejútapa orendive?» (26 words.)

**Leans on:** akaru and jakaru (unit 2); akay'u (unit 5); terere and ka'ay (unit 1); -se (day 3); Jaha with a second verb (unit 6 day 5); orendive (day 4).

**Mission:** «Jaterere!» The learner invites someone to share a tereré.

**Round:** «Ha'u chipa pyhareve.» · «Jaterere!» · «Mba'épa re'u?»

### Unit 7, review day

- **Comparison, four look-alikes:** oĩ · ndaipóri («hay · no hay»); aipota · ahase («quiero algo · quiero hacer algo»); che sy ndive · chendive («suelto · pegado»); akaru · ha'u («como · como algo»).
- **Words again** (eight): mbujape, juky, hepy, pakova, morotĩ, sa'yju, oñondive, tembi'u. **Written again** (four of those eight): mbujape, sa'yju, oñondive, tembi'u.
- **Sound focus:** «Repaso: la s, la v, la sílaba se, ndive y la y». Pairs: asuka / sevói · viru / pakova · aháta / ahase · che sy ndive / chendive · ka'a / ka'ay (the first, the second and the fourth are words to contrast). The pair for the v is one of day 2's three: sevói already stands in the first pair of this step, and viru and pakova are words of the week, where vaka and kavaju are unit 4's.
- **Reading**, about 30 words: a chat between Ana and Vicente before Sunday. It might say: Ana: «Ko domingo ja'u chipa guasu che jarýi rógape. Rejútapa orendive?» · Vicente: «Ajúta che sy ndive. Mba'épa reikotevẽ?» · Ana: «Kesu ha juky. Che rógape ndaipóri.» · Vicente: «Aguyje. Ha'use chipa guasu!» (reikotevẽ has 4 lines and is new in this person: the reading's note gives it.)
- **Round** (the last one-line example of days 1, 3 and 5): «Ndaipóri mba'eve.» · «Ndahaséi amba'apo.» · «Jaha ja'u terere.»
- **Mission:** «Mba'épa rejapose ko pyhare?» (a1u07d3.p2.x0). The learner asks someone what he or she feels like doing tonight.

### Unit 7, week test

- **Eight grammar questions, one point each:**
  - day 1 point 1: oĩ, not ha'e, for «está»;
  - day 1 point 2: for «No hay pan», Ndaipóri mbujape; wrong: «Noĩi mbujape», «Ndaha'éi mbujape», «Oĩ mbujape». Never noĩri and never Opáma among the options;
  - day 2 point 1: a quantity with no «de» (written, so kílo may stand: «peteĩ kílo so'o», not «peteĩ kílo so'ógui»);
  - day 3 point 1: ahase, not «aipota aha»;
  - day 3 point 2: ndahaséi with its accent (not «ndahasei», not «ndahase»);
  - day 4 point 1: ndive after the person (che sy ndive, not «ndive che sy»);
  - day 4 point 2: chendive; the wrong options are «che ndive», «nde ndive» and «ha'e ndive» and no others;
  - day 5 point 1: ha'u with a food, not akaru and not «a'u». (Since 27 December 2026 the wrong options are «a'u» and two other persons, re'u and ho'u: akaru with a food is never a wrong option, ruling 1.13.)
- **Six vocabulary questions:** mbujape, juky, viru, sapatu, oñondive, tembi'u.
- **Three reading questions** on one chat of five lines between Rosa and Teresa: what there is at the stall today, what has run out («Opáma», asked as «¿Qué se acabó?»), with whom Rosa will come on Saturday.
- **Three «respuesta rápida», heard,** each with three options:
  1. Said by Teresa. Scene: «En el puesto de Teresa. Pediste pan.» Line: «Ndaipóri mbujape. Mba'épa reipota?» = No hay pan. ¿Qué querés? Right answer: «Aipota chipa.» Wrong: «Aipota mbujape.» (there is none) and «Che sy ndive.» (it answers «con quién»). The line ends in a question, so «Néi.» or «Aguyje.» do not fit it.
  2. Said by Moisés. Scene: «Tania vive con Ana, su mamá. Moisés te pregunta por ella.» Line: «Máva ndivépa oiko Tania?» = ¿Con quién vive Tania? Right answer: «Oiko Ana ndive.» Wrong: «Oiko Itauguápe.» (it answers «dónde») and «Oiko porã.» (it answers «cómo»). The line keeps the frame of the texts («Máva ndivepa ha'e oiko.», cv, which writes it without the accent), with the name in the place of ha'e and after the verb; the second person («Máva ndivépa reiko?») is by rule and is kept out of what is heard.
  3. Said by Ana. Scene: «En la mesa, con Ana.» Line: «Mba'épa re'use?» = ¿Qué querés comer? Right answer: «Ha'use mbeju.» Wrong: «Ho'use mbeju.» (that is «él o ella quiere») and «Ahase távape.» (it answers «adónde querés ir»).

## 4. Unit 8 · «Pedir, mandar, prohibir»

The commands of this unit are built first on verbs the learner already has: aju, aha, ajapo, aike, ahecha, ame'ẽ and apu'ã from units 1 to 5, and aguapy, amaña and aha'arõ from unit 6. So the new thing each day is the form and not the verb. The words lessons then bring new verbs already in the command form, as a teacher or a mother says them. Two things come from the voice. A lost r turns reju into eju, so in this unit no line that is heard opens with a re- form, and the pairs of day 1 are short frames. And the differences between the plain command and -ke, -py, -na, -mi are differences of tone: every item asks for one of them by the Spanish in its stem or by form and accent (ruling 1.9).

### Unit 8, day 1 · «Decirle a alguien qué hacer: e-»

Sound focus (fixed): «Repaso: la r suave separa reju de eju». Skill: reading.

**Point 1.** Form: `eju · eho · ejapo`, glossed «vení · andá · hacé».

- Rule: «Para decirle a una persona que haga algo, el verbo empieza con e- en lugar de re-: reju, eju; rejapo, ejapo. Los verbos con rei- quedan con ei-: reike, eike.»
- Build from: eju (11), eho (7), ejapo (9), eike (24), ehecha (43), eme'ẽ (8; «eme'ẽ chéve», 2), epyta (7), emaña (7), epu'ã (4), eguata (4), eguapy (1), eha'arõ (2). Not ekaru, ejahu, eraha: no line has them.
- Examples:
  1. «Eju ko'ápe.» = Vení acá. **(say)** Heard right in both voices in the trial.
  2. «Eike, eguapy.» = Pasá, sentate. **(say; mission)**
  3. «Eme'ẽ chéve pe aranduka.» = Dame ese libro. **(say)**
  4. «Eho ógape.» = Andá a casa. **(say)**
  5. A dialogue: Susana says «Eike, Karina. Eguapy ko'ápe.» and Karina answers «Aguyje.»
- The mistake: the learner keeps the form that tells. Bad, for «vení acá»: «Reju ko'ápe.» Good: «Eju ko'ápe.» The bad form is good Guarani for «venís acá», so every item made from it gives the Spanish.
- Two verbs stand outside the rule, and the note says so in two sentences: «Ere es "decís" y también "decí": no cambia. Con 'u la orden es He'u!: "comé", "tomá".» he'u is on the native teacher's list (ruling 1.9): the note may name it, no item asks for it, it is never a wrong option, and «e'u» is never shown.

**Point 2.** Form: `peju · peho · peguapy`, glossed «vengan · vayan · siéntense».

- Rule: «Para varias personas no hay forma nueva: es la de siempre, con pe-. Peju es "ustedes vienen" y también "¡vengan!": lo dice la situación.»
- Build from: peju (2), peho (3), peike (1), peguapy (1), pehendu (1), pehecha (3), pemaña (1), pekaru (1).
- Examples:
  1. «Peju ko'ápe.» = Vengan acá. **(say)**
  2. «Peike ha peguapy.» = Pasen y siéntense. **(say)**
  3. «Pehendu!» = ¡Escuchen! **(say)**
  4. «Mitãnguéra, peho korapýpe.» = Chicos, vayan al patio. **(say; the review day's round takes it)**
  5. A dialogue: Santiago says «Peju, jakaru!» and Ana answers «Ag̃aite, che ru.»
- The mistake: the learner makes a plural out of the e- form. Bad: «Ejukuéra ko'ápe!» Good: «Peju ko'ápe!»

**Comparison:** reju, «venís: cuenta» · eju, «vení: a una persona» · **peju**, «vengan: a varias» (unit 2 gave it both meanings).

**Words.** Scene: Susana's class; what the teacher asks for. Each word is given as the command; the note gives the «yo» form where the texts have it.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ehai | escribí (vos) | 17 (ahai 7) | e- + hai | |
| emoñe'ẽ | leé | 3 (amoñe'ẽ 6) | e- + mo- + ñe'ẽ, «hacer hablar» | yes |
| ere | decí | 37 | none; note: «Ere es "decís" y también "decí"» | |
| embohovái | respondé | 2 (ambohovái 6) | e- + mbohovái | yes |
| eiporavo | elegí (vos) | 19 | ei- + poravo | |
| eheka | buscá | 13 (aheka 6) | e- + heka | yes |
| eipe'a | abrí (vos) | 5 (aipe'a 6) | ei- + pe'a | yes |
| emboty | cerrá | 9 | e- + mboty | |

«escribí», «elegí» and «abrí» are also «yo» forms of the Spanish past, and unit 6 taught that ahai with a past moment is «escribí». So the three glosses carry «(vos)», and no item offers the a- form (ahai, aiporavo, aipe'a) as a wrong option beside them. The four to spell have 27 letters.

Sound step. Letter: r. Note: «Una sola r suave al principio cambia todo: reju cuenta, "venís"; eju manda, "vení". Es la r de "pero", un solo toque (unidad 2). Los pares de hoy van en frases cortas, para que la r se oiga bien.» Pairs, in short frames: «Nde reju.», «vos venís» / «Eju ko'ápe.», «vení acá» · «Nde reho.», «vos vas» / «Eho ógape.», «andá a casa» · «Nde rejapo.», «vos hacés» / «Ejapo chipa.», «hacé chipá». Why frames: the pairs are said by the woman's voice, which loses an r that opens a word said alone («Reju.» alone was heard «ndeju», «veju») and said a bare «Eju.» wrong. All six frames were said in the trial of 13 December: five were heard right at once, and «Nde reju.» has a chosen take. The frames are sentences composed of attested forms on a pattern the texts have, as every example is: nde before a re- verb stands in some 60 lines, 17 of them everyday («Nde remaña cherehe.», «Nde reguereko y.», cv), it is the pattern of «Nde remba'apo heta.» (unit 2), and «eju ko'ápe» has a line. Two of the frames are examples of point 1. Typed as here, the app plays «Eju ko'ápe.», «Eho ógape.» and «Nde rejapo.». They are on the native teacher's list because a pair card is heard through them.

**Skill item.** A reading: what Susana writes on the board for the class and for Karina, the new pupil. It might say: «Peike ha peguapy.» · «Karina, eju ko'ápe. Ehai nde réra.» · «Eipe'a pe aranduka. Emoñe'ẽ ha embohovái.» · «Eheka peteĩ ñe'ẽ ha ere chéve.» · «Upéi emboty pe aranduka.» (25 words.)

**Leans on:** re- and pe- (unit 2); peju (unit 2 day 2); eike and «Ikatúpa aike?» (unit 1); the ai- verbs (unit 5 day 1); chéve (unit 5 day 5); aguapy (unit 6 day 5); jakaru (unit 2).

**Mission:** «Eike, eguapy.» The learner receives a guest. It was heard right in both voices in the trial of 13 December; 5.4 names its fallback all the same.

**Round:** «Eju ko'ápe.» · «Peju ko'ápe.» · «Eike, eguapy.»

### Unit 8, day 2 · «Mandar con -ke, apurar con -py»

Sound focus (fixed): «El final sin acento cambia la orden: ejúke, ejúpy». Skill: listening.

**Point 1.** Form: `ejúke · ehóke · eñangarekóke`, glossed «vení (en serio) · andá (ya) · cuidate (mucho)».

- Rule: «-ke carga la orden: es mandar en serio o encargar algo con cariño, como "mirá que…" o "…, eh". No se lleva el acento: eju, ejúke.»
- Build from: eñangarekóke (5), evy'áke (2), eñeha'ãke (2), ejúke (1), ehóke (1), ejapóke (1), epu'ãke (1), ekirirĩke (1), peguapýke (1), peikéke (1). The title form ejúke has one line; it is regular and may be a key. Not eguapýke, eikéke, pejúke, jaháke.
- Examples:
  1. «Eñangarekóke!» = ¡Cuidate! **(say; mission)**
  2. «Ejúke ko'ápe.» = Vení acá, te digo. **(say)**
  3. «Epu'ãke!» = ¡Levantate, eh! **(say)**
  4. «Evy'áke!» = ¡Que la pases bien! **(say)**
  5. A dialogue: Ana says «Ehóke mbo'ehaópe, che memby!» and Genaro answers «Néi, aha.»
- The mistake: the learner hears the Spanish «que» and puts it in front. Bad: «Ke eju ko'ápe.» Good: «Ejúke ko'ápe.»

**Point 2.** Form: `ejúpy · Jahápy`, glossed «vení, dale · ¡vamos, dale!».

- Rule: «-py apura o anima: es "dale", "pues". Se oye sobre todo con venir y con vamos: Ejúpy, Jahápy. Tampoco se lleva el acento.»
- Build from: jahápy (6), ejúpy (3), eñembojápy (2), peñembojápy (2); model lines «Jahápy ja'u terere», «Ejúpy jaterere», «Peñembojápy jakaru.» (all cv), «Jahápy che rógape» («vámonos a mi casa»). Not ehópy: it is in no line and is not shown, right or wrong.
- Examples:
  1. «Ejúpy jaterere.» = Vení, dale, tomemos tereré. **(say)**
  2. «Jahápy!» = ¡Vamos, dale! **(say)**
  3. «Jahápy ja'u terere.» = Vamos, dale, a tomar tereré. **(say)**
  4. «Peñembojápy jakaru.» = Acérquense, dale, que comemos. **(say)**
  5. A dialogue: Santiago says «Jahápy, Ana!» and Ana answers «Néi, jaha.» (Both recognisers write a puso before «Ana» and nothing else wrong: the line is kept by the lead's ruling.)
- The mistake: the accent, which the learner leaves out or moves to the end. Bad: «Jahapy!» Good: «Jahápy!» These two go into `bad` and `good`. The slip to the other side, «Ejupý!» for «Ejúpy!», is told in the note or asked in a drill item.
- Fences for both points: -ke and -py are tone. A question asks for one of them by the Spanish in its stem («vení acá, te digo»; «vení, dale») or by form and accent (ejúke, not «ejuke»), never by a scene alone. Where the key is the plain «Eju ko'ápe.», «Ejúke ko'ápe.» and «Ejúpy.» are not among the wrong options. Where the key is ejúpy, the plain eju may be a wrong option only if the stem has «dale», and the why says that «Eju.» is good Guarani without it.

**Comparison:** eju, «vení» · ejúke, «vení, en serio o con cariño» · **ejúpy**, «vení, dale».

**Words.** Scene: the hurried morning at Ana's house.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| pya'e | rápido | 75 (pya'éke 4) | none | yes |
| mbeguekatu | despacio | 19 | mbegue + katu | yes |
| néi | bueno, dale | 36 | none | |
| okápe | afuera | 41 | oka, «afuera» + -pe | |
| eñangareko | cuidá, cuidate | 8 | e- + ñangareko | |
| ekirirĩ | callate, hacé silencio | 1 (kirirĩ 6) | e- + kirirĩ, «silencio» | yes |
| eñemboja | acercate | 1 (eñembojápy 2, añemboja 3) | e- + ñemboja | |
| eñeha'ã | esforzate, hacé el intento | 3 | e- + ñeha'ã | yes |

The four to spell have 29 letters.

Sound step. Letters: the two endings, ke and py. Note: «-ke y -py no se llevan el acento: el golpe queda en ju, y por eso se escribe la tilde, como en aháta. Lo único que cambia es el final, que suena bajito: ke manda en serio, py apura.» Pairs, real words: ejúke (1) / ejúpy (3) · jaha (31) / jahápy (6) · eñangareko (8) / eñangarekóke (5). «Ejúke!» and «Ejúpy!» were heard right in the trial.

**Skill item.** A listening: Ana (woman's voice) and her son Genaro (man's voice) before school. It might say: Ana: «Epu'ãke, Genaro! Pya'e!» · Genaro: «Néi. Ag̃aite.» · Ana: «Ejúpy, jakaru. Upéi jahápy!» · Genaro: «Néi, jaha.»

**Leans on:** day 1; the accent with -ta and kuri (unit 6); Jaha! (unit 2); jaterere and ja'u (unit 7 day 5).

**Mission:** «Eñangarekóke!» The learner says goodbye to someone with care.

**Round:** «Eñangarekóke!» · «Ejúpy jaterere.» · «Ejúke ko'ápe.» None has a name in it: the first plan's «Epu'ãke, Genaro!» is now «Epu'ãke!», third in its point.

### Unit 8, day 3 · «Prohibir: ani»

Sound focus (fixed): «Las mayúsculas: Ani, Che, Mba'e». Skill: reading.

**Point 1.** Form: `Ani reju · Ani rejapo`, glossed «no vengas · no hagas».

- Rule: «Para prohibir no sirve nd-…-i. Se pone Ani delante, y el verbo va con re-, como cuando contás.» The row ends there.
- Build from: Ani rejepy'apy (4), Ani rekyhyje (3), Ani reheja (2), Ani reñe'ẽ (2), Ani reju (2), Ani rejapo (1), Ani repoko (1), Ani resẽ (1), Ani re'u (1). Model lines: «Ani reju ko'ẽrõ.», «Ani re'u ko kesu. Itujáma.» (cv). «Ani reho» is by rule. «Ani repyta» has no line without -ke: use «Aníke repyta» (2), which is point 2.
- Examples:
  1. «Ani rejepy'apy.» = No te preocupes. **(say; mission)**
  2. «Ani reju ko'ẽrõ.» = No vengas mañana. **(say)** A line of cv as it stands; a prohibition takes no -ta.
  3. «Ani repoko!» = ¡No toques! **(say)**
  4. «Ani re'u ko kesu.» = No comas este queso. **(say)**
  5. A dialogue: Tomás says «Aháta távape.» and Rosa answers «Ani resẽ ko'ág̃a. Okýta.»
- The mistake: the learner uses the «no» of unit 2, which only tells. Bad, for «no vengas»: «Nderejúi!» Good: «Ani reju!» The bad form is good Guarani for «no venís».
- Fences (ruling 1.10): Ani with the e- form is real speech of a minority. No rule row, option or why shows it or names it, as right or as wrong. The wrong options for «Ani reju» are «Nderejúi!», «Reju ani!», «Ani rejúi!» and the wrong person («Ani peju» said to one person).

**Point 2.** Form: `Ani nderesarái · Ani pepoko · Aníke`, glossed «no te olvides · no toquen · ¡no, eh!».

- Rule: «Con varias personas, Ani y pe-. Con los estados de la unidad 3, los de che-, Ani y nde- o ne-: Ani ndepochy. Y con -ke, Aníke prohíbe con más fuerza.»
- Build from: Ani nderesarái (2, and 1 with Aníke), Ani ndepochy (2), Ani pejepy'apy (2), Ani pepoko (1), Ani pe'u (1), Aníke (21; «aníke repyta», 2; «aníke ndejapu», 2).
- Examples:
  1. «Ani nderesarái.» = No te olvides. **(say)**
  2. «Ani pepoko.» = No toquen. **(say)**
  3. «Ani ndepochy.» = No te enojes. **(say)**
  4. «Aníke repyta okápe.» = Ojo, no te quedes afuera. **(say; the review day's round takes it)**
  5. A dialogue: Samanta asks «Moõpa oĩ che aranduka?» and Rosa answers «Ani rejepy'apy. Oĩ ko'ápe.»
- The mistake: the learner puts re- on a state. Bad: «Ani repochy.» Good: «Ani ndepochy.»

**Comparison:** nderejúi, «no venís: cuenta» (unit 2) · Ani reju, «no vengas: prohíbe» · **eju**, «vení: manda» (day 1).

**Words.** Scene: what a mother says before the school outing.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| ajepy'apy | me preocupo | 5 | a- + jepy'apy | yes |
| cheresarái | me olvido | 2 (nderesarái 4) | che- + resarái: a state, as in unit 3 | yes |
| opoko | toca | 9 | o- + poko (the «yo» form is in no text) | |
| osapukái | grita | 30 | o- + sapukái | yes |
| omombo | tira, arroja | 17 | o- + mombo | |
| yty | basura | 11 | none | yes |
| aheja | dejo | 3 (oheja 96, eheja 12) | a- + heja | |
| japu | mentira | 8 (ndejapu 3) | none; note: Aníke ndejapu, «no mientas, eh» (2 lines; without -ke it has none) | |

The four to spell have 30 letters.

Sound step. Letters: A, Ch, Mb, Nd, Ñ, G̃. Note: «La frase empieza con mayúscula, como en castellano. En las letras de dos signos solo se agranda el primero: Che, Mba'e, Nde. La ~ y la tilde no se pierden: Ñande, Óga. Los pares de hoy son palabras para contrastar.» Words to contrast, each with its capital: Ani, «no (prohíbe)» / Che, «yo» · Mba'e, «cosa» / Nde, «vos» · Ñande, «nosotros (con vos)» / Óga, «casa». The first plan paired one word in small and in capital letters; the voice would say the two alike. The check asks for the right capital («Mba'e», not «MBa'e» nor «mba'e») at the head of a sentence. No word begins with the puso: the note of a word may say so.

**Skill item.** A reading: a message from Ana to her daughter Tania before the school outing. It might say: «Tania, che memby:» · «Ani resẽ okápe pyhare.» · «Ani rekyhyje ha ani rejepy'apy.» · «Ani nderesarái: ehenói nde jarýipe.» · «Eñangarekóke ha evy'áke! Nde sy» (22 words.) ehenói has 6 lines; the learner has ahenói (unit 5 day 5). Keep repoko and nderesarái without a thing after them, which is simpler. Where a sentence does need the thing, the texts show how it is joined: with rehe after poko («Ani repoko che pizza rehe.», cv) and with -gui after resarái («ani nderesarái upévagui», cv); the note of the word says it.

**Leans on:** nd-…-i (unit 2 day 5); the states with che- and nde- (unit 3 day 1); akyhyje (unit 3); days 1 and 2.

**Mission:** «Ani rejepy'apy.» The learner calms someone.

**Round:** «Ani rejepy'apy.» · «Ani nderesarái.» · «Ani reju ko'ẽrõ.»

### Unit 8, day 4 · «Pedir algo por favor: eguerúna»

Sound focus (fixed): «La sílaba mi se lleva el acento: ejapomína». Skill: listening.

**Point 1.** Form: `eguerúna · eguapýna · ehasána`, glossed «traé, por favor · sentate, por favor · pasá, por favor».

- Rule: «-na vuelve la orden un pedido: es el "por favor" de todos los días. No se lleva el acento: egueru, eguerúna.»
- Build from: eguerúna (1; «Eguerúna jepe'a.», cv), eguapýna (1), eikéna (1), ehasána (2; «Ehasána nde Juan, eguapy…», cv), ehaína (2), eiporavóna (3), eha'arõna (1), ehejána (1), jahána (4). The title form has one line; it is regular and may be a key. Not eme'ẽna, ejúna, ehóna.
- Examples:
  1. «Eguapýna.» = Sentate, por favor. **(say)**
  2. «Eguerúna y.» = Traé agua, por favor. **(say; mission)**
  3. «Eha'arõna.» = Esperá, por favor. **(say)**
  4. «Ehasána, eguapy.» = Pasá, por favor, sentate. **(say)**
  5. A dialogue: Ana says «Eguapýna, che ramói.» and Casimiro answers «Aguyje.»
- The mistake: the learner leaves the request bare. Bad, for «traé agua, por favor»: «Egueru y.» Good: «Eguerúna y.» The note says: «No hace falta una palabra aparte: -na ya lo dice.» «Egueru y.» is good Guarani without the «por favor», and the why says so.
- Fences: «por favor» inside a Guarani sentence is what many speakers say; it is never a bad form and never a wrong option. A softened command is never wrong where the plain one is the key.

**Point 2.** Form: `eremi chéve · ejapomína · eguerumína`, glossed «decime · hacé, por favor · traé, por favor».

- Rule: «-mi achica el pedido, como "un poquito" o "nomás", y lo hace amable. -mi sí se lleva el acento: ereMI. Las dos juntas, -mína, son el pedido más cortés: ejapomína. Esta -mi ya la conocías: Cheñyrõmi.»
- Build from: ehechami (5), eremi (4; «eremi chéve», 4), ehendumi (3), emañami (2), eipytyvõmi (2), ejumi (1); eremína (4), ehaimína (2), ehechamína (2), ejapomína (2), eguerumína (1), eha'arõmína (1); Chepytyvõmi (2). Model lines: «Ejapomína la terere. Che kaigue'imi.», «Eguerumína chéve che vosa rejukuévo.», «Ejumi ko'ápe sapy'aite.», «Ikatúpa chepytyvõmi…» (all cv). The course leaves the «la» out. Not ejumína, eme'ẽmi, eguerumi, eguapymi.
- Examples:
  1. «Eremi chéve.» = Decime. **(say)**
  2. «Ejapomína terere.» = Hacé tereré, por favor. **(say)**
  3. «Eguerumína chéve che vosa.» = Traeme mi bolsa, por favor. **(say)**
  4. «Eha'arõmína sapy'ami.» = Esperá un ratito, por favor. **(say)**
  5. «Ikatúpa chepytyvõmi?» = ¿Me podés ayudar? **(say)**
- The mistake: the accent. Bad: «ejapomina». Good: «ejapomína». These two go into `bad` and `good`. The opposite slip, «eremí» for «eremi», where no accent is written, is told in the note or asked in a drill item.
- Fence: -na, -mi and -mína are tone. A question asks for one of them by form and accent, or by the Spanish in its stem; no option is wrong for being more courteous or less.

**Comparison:** egueru, «traé» · eguerúna, «traé, por favor» · **eguerumína**, «traé, por favor: lo más amable».

**Words.** Scene: at doña Ramona's table in Caacupé.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| egueru | traé | 1 (ogueru 70; the short eru, 4) | e- + gueru | |
| egueraha | llevá | 1 (ogueraha 82) | e- + gueraha | yes |
| emoĩ | poné | 10 | e- + mo- + ĩ, «hacer estar» | yes |
| ehechauka | mostrá | 9 | e- + hecha + -uka, «hacer ver» | yes |
| ejerure | pedí (vos) | 4 (ajerure 14) | e- + jerure | |
| sapy'ami | un ratito, un momento | 21 | sapy'a + -mi | yes |
| mesa | mesa | 114 | none | |
| jey | otra vez | 508 | none | |

The four to spell have 29 letters. No item offers ajerure as a wrong option beside ejerure, «pedí (vos)».

Sound step. Letters: mi, í. Note: «-mi es fuerte: ereMI, sin tilde porque es la última sílaba. Si después viene -na, que no se lleva el acento, mi sigue siendo la fuerte y ahora se escribe: ejapoMÍna. Compará con eguerúna: ahí -na va sola y el golpe queda en el verbo.» Pairs, real words: eguerúna (1) / eguerumína (1) · ehechami (5) / ehechamína (2) · eremi (4) / eremína (4).

**Skill item.** A listening: Ana (woman's voice) and her grandfather Casimiro (man's voice) at the table. It might say: Ana: «Eguapýna, che ramói.» · Casimiro: «Aguyje. Eguerúna y.» · Ana: «Ag̃aite. Eremi chéve: mba'épa re'use?» · Casimiro: «Ha'use sópa. Eguerumína chéve juky.» No sentence of it opens with a re- form.

**Leans on:** days 1 and 2; Cheñyrõmi and Ikatúpa…? (unit 1 day 5); chéve (unit 5 day 5); the food words of unit 7.

**Mission:** «Eguerúna y.» The learner asks for water, kindly. Both recognisers write a puso before «y» («egueru na'y») and nothing else wrong, so the line is kept by the lead's ruling; 5.4 names its fallback all the same.

**Round:** «Eguapýna.» · «Eremi chéve.» · «Eguerúna y.»

### Unit 8, day 5 · «Escribir una nota con las 33 letras»

Sound focus (fixed): «El achegety: las 33 letras en su orden». Skill: reading. The 33 letters live in the sound step; the two points give the learner what a note needs: asking how a word is said, and writing to someone. The lead accepted this arrangement.

**Point 1.** Form: `Mba'éichapa oje'e…? · Oje'e…`, glossed «¿cómo se dice…? · se dice…».

- Rule: «Para pedir una palabra: Mba'éichapa oje'e, la palabra y guaraníme. Se contesta con Oje'e y la palabra. Oje'e es "se dice" y ojehai es "se escribe": aprendelas enteras.»
- Build from: «Mba'éichapa oje'e» (2 lines with these words, and one more with oje'ekuaa; «Mba'éichapa oje'e kesu Alemanpe», «cómo se dice queso en alemán»), oje'e (134), ojehai (51), guaraníme (414), «upéicha oje'e» (2). «Mba'éichapa ojehai?» and «Upéicha ojehai.» are by rule (the nearest line is «mba'éichapa ojehaiva'erã», 1): examples, never a key and never the bold form of the comparison.
- Examples:
  1. «Mba'éichapa oje'e "mamá" guaraníme?» = ¿Cómo se dice «mamá» en guaraní? **(say; mission)**
  2. «Oje'e sy.» = Se dice sy. **(say)**
  3. «Upéicha oje'e.» = Así se dice. **(say)**
  4. «Mba'éichapa ojehai?» = ¿Cómo se escribe? (By rule.)
  5. A dialogue: Moisés asks «Mba'éichapa oje'e "maní" guaraníme?» and Ana answers «Oje'e manduvi. Upéicha ojehai.» (She writes it for him; the second sentence is by rule. manduvi, «maní», has 4 lines and is in the dictionary: the dialogue shows the question doing its work, which is to get a word the learner does not have.)
- The mistake: the learner uses the question of unit 4, which asks for the meaning of a word one has heard. Bad, to get the Guarani word: «Mba'épa he'ise "mamá"?» Good: «Mba'éichapa oje'e "mamá" guaraníme?» The bad form is the question as unit 4 taught it, with no language named: it is good Guarani for «¿qué significa "mamá"?», so every item made from it gives the scene («Querés saber cómo se dice "mamá" en guaraní»), and the why says that he'ise asks for the meaning of a word one has heard.
- Fences. No item offers a he'ise question that names the language («Mba'épa he'ise "mamá" guaraníme?») as a wrong option or a bad form: the texts use that very wording for looking a word up in either direction («…mba'épa he'ise peteĩ ñe'ẽ guaranígui castellano-pe, ha castellano-gui guaraníme», the language office), so it asks for the Guarani word as well. And the texts put the name of the language on either side of the word (before it: «mba'éichapa oje'ekuaa guaraníme termo»; after it: «ikatuha oje'e "ñembohory $s rehe" guaraníme» and, of another language, «Mba'éichapa oje'e kesu Alemanpe»): in a build item guaraníme is in the fixed text (`after`) and is never a tile, and no option shows guaraníme before the word as wrong. The rule row keeps the one order that this plan's own lines use.
- The Spanish word inside a line that is said. The Guarani voice reads it the Guarani way: every letter as Guarani has it, and the stress on the last vowel unless an accent is written. So a line that is said quotes only a word that comes out right that way: «mamá», «maní». «pan» ends in a consonant, and the voice tool stops on such a word until `sound/respell.json` lists it; «mate» would be said «maté», and the tool gives no warning; «sal» and «leche» have an l, and «maíz» a z. A reading or a written item may quote any word (the review day's reading has «yerba»). In the day's JSON the quoted word goes between « and », as in the example of unit 4 day 4 that asks what jarýi means; this plan writes "mamá" with straight marks only because « » already frame its own quotations.

**Point 2.** Form: `ahai · ehai · ehaimína`, glossed «escribo · escribí (vos) · escribí, por favor».

- Rule: «Con hai, "escribir", juntás todo lo de la unidad: ehai manda, ehaína y ehaimína piden. A quién se le escribe va con chéve, ndéve, ichupe, como en la unidad 5.»
- Build from: ahai (7), ehai (17; «ehai nde réra», 1), ehaína (2), ehaimína (2), ohai (91; «ohai chupe», 1). «Ehaimína chéve» and «ahaíta» are by rule: examples, never keys.
- Examples:
  1. «Ehai nde réra ko'ápe.» = Escribí tu nombre acá. **(say)**
  2. «Ehaína nde réra.» = Escribí tu nombre, por favor. **(say)**
  3. «Ehaimína chéve.» = Escribime, por favor. (By rule.)
  4. «Ahaíta ndéve ko'ẽrõ.» = Te voy a escribir mañana. (By rule.)
  5. «Ahai peteĩ marandu che sýpe.» = Le escribo un mensaje a mi mamá. **(say; the review day's round takes it)**
- The mistake: «a mí» is chéve, not che. Bad: «Eremi che.» Good: «Eremi chéve.» The good form has 4 lines; the first plan's «Ehaimína chéve» is by rule and cannot be the good form of a mistake.
- Fence: the keys of the drill, the exam and the comparison check are ehai, ehaína, ehaimína, ahai and «Mba'éichapa oje'e…?». ahai is never a wrong option where ehai, «escribí (vos)», is the key.

**Comparison:** Mba'épa he'ise…?, «¿qué significa?» (unit 4) · Mba'éichapa oje'e…?, «¿cómo se dice?» · **Upéicha oje'e**, «así se dice».

**Words.** Scene: the note on the refrigerator door.

| Word | Spanish | Lines | Parts | Spell |
|---|---|---|---|---|
| achegety | abecedario | 17 | none; its card may have no audio | |
| tai | letra | 8 | none | |
| kuatia | papel | 234 | none | |
| kuatiañe'ẽ | carta | 13 | kuatia + ñe'ẽ, «palabra» | yes |
| haiha | lápiz, lapicera | 3 | hai + -ha, «lo que sirve para escribir» | yes |
| marandu | mensaje, aviso | 524 | none | yes |
| ojehai | se escribe | 51 | o- + je- + hai | yes |
| Che rohayhu | te quiero | 3 (rohayhu 104, most of them the name of a campaign) | che + rohayhu; a phrase to learn whole | |

The last entry is «Che rohayhu» and not the bare «Rohayhu» of the first plan: it is how the everyday lines of the texts have it, and the voice loses an r that opens a word said alone. The four to spell are kuatiañe'ẽ, haiha, ojehai and marandu, 28 letters. marandu stands where achegety stood, by the lead's decision of 13 December: the Spell step dictates a word with the clip of its card, and the voice does not say achegety (it comes out «achehety»). marandu has nd, one letter with its own key on the pad, which is this day's own point, and its card was heard right in the trial. achegety stays a list word, and its card may come without audio (the lead settles that when the audio is made): it is in no round phrase, no mission, no pair, no listening line and no heard line of the test. In this day only its card and the sound note have it, and the note is written.

Sound step. Letters: the 33, in the order of ruling 1.11. Note: «El abecedario guaraní se llama achegety y tiene 33 letras. Cada vocal va seguida de su nasal: a, ã. Ch, mb, nd, ng, nt y rr son una letra cada una, con su propio lugar. El puso va último.» Words to contrast, for the letters that are one letter: mitã, «niño» / mba'e, «cosa» (m, then mb) · néi, «bueno» / nde, «vos» (n, then nd) · guasu, «grande» / g̃uarã, «para» (g, then g̃). A pair card is heard and chosen, so it cannot ask which word comes first: that question, about the order in the ñe'ẽryru, is the words check. No item asks for the name of a letter, and none sorts by the puso.

**Skill item.** A reading: the note Rosa leaves for her son Tomás. It might say: «Tomás:» · «Aha távape. Ajúta asajepyte.» · «Oĩ chipa ha kamby mesápe.» · «Ejapomína ne rembiapo. Ani resẽ okápe.» · «Ehaimína chéve.» · «Che rohayhu. Nde sy» (22 words.)

Notes for the reading: «ne rembiapo» is «tu tarea», from tembiapo (unit 6 day 1); che rembiapo has 8 lines and ne rembiapo 6. It is ne and not nde because the word is nasal: the rule of unit 4 day 1, whose own example is «ne ramói» and whose mistake is «nde memby». The first plan wrote «nde rembiapo» here and «nde guampa» in the reading of the review day; no line of the texts has nde before either word, nor before ramói, aranduka, marandu or mitã, which all have ne (changed on 30 December 2026, after the blind solve of unit 8). Give the change of t- to r- in the note of the reading, not as a rule, and name the rule of unit 4 there. mesápe has 11 lines. «Ehaimína chéve» is by rule and is not asked about.

**Leans on:** the whole unit; «Mba'épa he'ise?» (unit 4 day 4); chéve, ndéve, ichupe (unit 5 day 5); ñe'ẽryru (unit 1 day 3); guaraníme (in the text since unit 1); upéicha (unit 3 day 4); -ta (unit 6).

**Mission:** «Mba'éichapa oje'e "mamá" guaraníme?» The learner asks a speaker for a word he or she needs, with the word changed.

**Round:** «Mba'éichapa oje'e "mamá" guaraníme?» · «Ehai nde réra ko'ápe.» · «Oje'e sy.» All three are made of attested forms.

### Unit 8, review day

- **Comparison, four look-alikes:** reju · eju («venís · vení»); ejúke · ejúpy («en serio · dale»); eguerúna · ejapomína («-na, sin acento · -mi, con acento»); eju · Ani reju («manda · prohíbe»).
- **Words again** (eight): ehai, embohovái, pya'e, eñangareko, cheresarái, sapy'ami, kuatiañe'ẽ, marandu. **Written again** (four of those eight): embohovái, cheresarái, sapy'ami, kuatiañe'ẽ.
- **Sound focus:** «Repaso: la r de reju, -ke y -py, la sílaba mi, las mayúsculas y el orden de las letras». Pairs: «Nde reju.» / «Eju ko'ápe.» (frames, as on day 1) · ejúke / ejúpy · eguerúna / eguerumína · Ani / Che · mitã / mba'e (the last two as words to contrast).
- **Reading**, about 30 words: Moisés comes to Ana's door. It might say: Ana: «Ejúpy jaterere! Eikéna, eguapy.» · Moisés: «Aguyje. Eha'arõmína sapy'ami: ahai peteĩ marandu che sýpe.» · Ana: «Néi. Ani rejepy'apy.» · Moisés: «Mba'éichapa oje'e "yerba" guaraníme?» · Ana: «Oje'e ka'a. Eguerúna ne guampa. Ani nderesarái!» No thing follows nderesarái (a thing would go with -gui). «ne guampa» is by the rule of unit 4 day 1 (guampa has an m): the texts have «che guampa» once and neither nde nor ne before the word, so it is on the native teacher's list (the first plan wrote «nde guampa»; changed on 30 December 2026, after the blind solve of unit 8).
- **Round** (the last one-line example of days 1, 3 and 5): «Mitãnguéra, peho korapýpe.» · «Aníke repyta okápe.» · «Ahai peteĩ marandu che sýpe.»
- **Mission:** «Ejúpy jaterere.» (a1u08d2.p2.x0). The learner invites someone to a tereré, the way it is said.

### Unit 8, week test

- **Eight grammar questions, one point each:**
  - day 1 point 1: for «Vení acá», Eju ko'ápe; wrong: «Reju ko'ápe» (which is «venís acá»), «Peju ko'ápe», «Oju ko'ápe»;
  - day 1 point 2: peju for several people (the stem names them);
  - day 2 point 1: ejúke with its accent, asked over four different words of which one is written right: «ke eju», «eñangarekoke», ejúke, «evy'aké»;
  - day 2 point 2: for «¡Vamos, dale!», Jahápy; wrong: another person («Ehóke», and «Eñembojápy», which is another verb too) and the same verb with -ta («Jaháta»). Never ehópy, and «Jahána» is not among the options of the test;
  - day 3 point 1: for «No vengas», Ani reju; wrong: «Nderejúi», «Reju ani», «Ani rejúi». Never «Ani eju»;
  - day 3 point 2: Ani ndepochy, not «Ani repochy»;
  - day 4 point 1: for «Traé agua, por favor», Eguerúna y; wrong: -na put before the verb («Na egueru y»), the «yo» form «Agueru y», another verb («Eguapýna»). The plain «Egueru y» is not among the options of the test;
  - day 4 point 2: the accent of ejapomína, asked over four different words of which one is written right: ejapomína, «eremí», «eguerumina», «ehechaminá».
  - The first plan set an accent slip beside its right form in four of these lines: «ejuke»; «Jahapy» and «Jahapý»; «Egueruna y»; «ejapomina». The build takes such a pair for one option («Items», in «How to read this plan»), so the four lines now name wrong options that it can tell apart (changed on 29 December 2026, after the check of unit 8).
- **Six vocabulary questions:** ehai, pya'e, mbeguekatu, yty, sapy'ami, marandu. The question on ehai, «escribí (vos)», has no ahai among its options.
- **Three reading questions** on one note of five lines from Ana to Genaro: what Genaro must do first, what he must not do, when Ana comes back.
- **Three «respuesta rápida», heard,** each with three options:
  1. Said by Ana. Scene: «Llegás a la casa de Ana.» Line: «Eju ko'ápe. Eguapýna.» = Vení acá. Sentate, por favor. Right answer: «Aguyje.» Wrong: «Ndaipóri.» and «Ko'ẽrõ.» (off the subject).
  2. Said by Rosa. Scene: «Rosa ceba tereré en el patio y te ve pasar.» Line: «Ejúpy jaterere.» = Vení, dale, tomemos tereré. Right answer: «Néi, jaha.» Wrong: «Ani rejepy'apy.» and «Opáma.» (off the subject). «Ndaikatumo'ãi.» is kept out: it would be right too.
  3. Said by Casimiro. Scene: «En la mesa, con Casimiro.» Line: «Eguerumína chéve juky.» = Traeme la sal, por favor. Right answer: «Ag̃aite.» Wrong: «Aguyje.» (the thanks are his to give) and «Jaha!». «Ndaipóri juky.» is kept out: it could be true.

## 5. The ledger

### 5.1 Every new word of units 6 to 8, with the day that teaches it

There are 120 list words, eight a day. None is in a words list of units 1 to 5, and none is taught twice. «Lines» is the count in the texts. The Spanish here is the short gloss; the table of the day has the full one.

| Word | Spanish | Lines | Day |
|---|---|---|---|
| ajogua | compro | 5 | 6.1 |
| amopotĩ | limpio | 1 | 6.1 |
| amaña | miro | 8 | 6.1 |
| ajohéi | lavo | 1 | 6.1 |
| añembosarái | juego | 1 | 6.1 |
| añemoarandu | estudio | 4 | 6.1 |
| aha'arõ | espero | 3 | 6.1 |
| tembiapo | trabajo, tarea | 560 | 6.1 |
| ajuhu | encuentro | 17 | 6.2 |
| amombe'u | cuento, relato | 7 | 6.2 |
| ahasa | paso | 4 | 6.2 |
| añemongeta | converso | 7 | 6.2 |
| añepyrũ | empiezo | 8 | 6.2 |
| ho'a | se cae, se cayó | 99 | 6.2 |
| opa | se termina, se acaba | 7 (Opáma) | 6.2 |
| Mba'épa oiko? | ¿Qué pasa? ¿Qué pasó? | 5 | 6.2 |
| kuehe | ayer | 189 | 6.3 |
| ko árape | hoy | 181 | 6.3 |
| ko'ẽrõ | mañana | 190 | 6.3 |
| ange pyhare | anoche | 35 | 6.3 |
| ko'ẽ | amanecer; amanece | 63 | 6.3 |
| pyharevete | bien temprano | 11 | 6.3 |
| ka'arupytũ | a la tardecita | 12 | 6.3 |
| akóinte | siempre | 111 | 6.3 |
| ndaikatumo'ãi | no voy a poder | 6 | 6.4 |
| araka'eve | nunca | 104 | 6.4 |
| upévare | por eso | 191 | 6.4 |
| avei | también | 2601 | 6.4 |
| arai | nube | 14 | 6.4 |
| kuarahy | sol | 45 | 6.4 |
| yvytu | viento | 57 | 6.4 |
| ára vai | mal tiempo | 7 | 6.4 |
| guasu | grande | 1104 | 6.5 |
| jeguata | paseo, caminata | 27 | 6.5 |
| aguapy | me siento | 10 | 6.5 |
| guive | desde | 1590 | 6.5 |
| peve | hasta | 603 | 6.5 |
| gueteri | todavía | 255 | 6.5 |
| vy'a guasu | fiesta | 34 | 6.5 |
| so'o mbichy | asado | 5 | 6.5 |
| asuka | azúcar | 4 | 7.1 |
| sevói | cebolla | 3 | 7.1 |
| kumanda | poroto | 6 | 7.1 |
| juky | sal | 4 | 7.1 |
| mbujape | pan | 9 | 7.1 |
| avati | maíz | 17 | 7.1 |
| yva | fruta | 29 | 7.1 |
| ka'avo | verdura | 37 | 7.1 |
| kílo | kilo | 1 | 7.2 |
| viru | dinero, plata | 216 | 7.2 |
| hepy | caro | 6 | 7.2 |
| vosa | bolsa | 15 | 7.2 |
| pira | pescado | 34 | 7.2 |
| kure | cerdo, chancho | 21 | 7.2 |
| ryguasu rupi'a | huevo | 17 | 7.2 |
| pakova | banana | 14 | 7.2 |
| ao | ropa | 86 | 7.3 |
| sapatu | zapato | 21 | 7.3 |
| kamisa | camisa | 5 | 7.3 |
| ao po'i | ao po'i | 7 | 7.3 |
| morotĩ | blanco | 44 | 7.3 |
| hũ | negro | 43 | 7.3 |
| hovy | azul | 24 | 7.3 |
| sa'yju | amarillo | 17 | 7.3 |
| chendive | conmigo | 14 | 7.4 |
| nendive | con vos | 19 | 7.4 |
| hendive | con él, con ella | 126 | 7.4 |
| Máva ndivépa? | ¿Con quién? | 3 | 7.4 |
| oñondive | juntos | 118 | 7.4 |
| ha'eño | solo, sola (él, ella) | 31 | 7.4 |
| che ména | mi esposo | 3 | 7.4 |
| che rogaygua | mi familia | 2 | 7.4 |
| tembi'u | comida | 66 | 7.5 |
| mbeju | mbeyú | 2 | 7.5 |
| chipa guasu | chipa guasú | 3 | 7.5 |
| sópa | sopa paraguaya | 4 | 7.5 |
| guampa | guampa | 6 | 7.5 |
| pohã ñana | yuyos | 5 | 7.5 |
| he | rico, sabroso | 12 | 7.5 |
| ho'ysã | frío, fresco | 7 | 7.5 |
| ehai | escribí (vos) | 17 | 8.1 |
| emoñe'ẽ | leé | 3 | 8.1 |
| ere | decí | 37 | 8.1 |
| embohovái | respondé | 2 | 8.1 |
| eiporavo | elegí (vos) | 19 | 8.1 |
| eheka | buscá | 13 | 8.1 |
| eipe'a | abrí (vos) | 5 | 8.1 |
| emboty | cerrá | 9 | 8.1 |
| pya'e | rápido | 75 | 8.2 |
| mbeguekatu | despacio | 19 | 8.2 |
| néi | bueno, dale | 36 | 8.2 |
| okápe | afuera | 41 | 8.2 |
| eñangareko | cuidá, cuidate | 8 | 8.2 |
| ekirirĩ | callate | 1 | 8.2 |
| eñemboja | acercate | 1 | 8.2 |
| eñeha'ã | esforzate | 3 | 8.2 |
| ajepy'apy | me preocupo | 5 | 8.3 |
| cheresarái | me olvido | 2 | 8.3 |
| opoko | toca | 9 | 8.3 |
| osapukái | grita | 30 | 8.3 |
| omombo | tira, arroja | 17 | 8.3 |
| yty | basura | 11 | 8.3 |
| aheja | dejo | 3 | 8.3 |
| japu | mentira | 8 | 8.3 |
| egueru | traé | 1 | 8.4 |
| egueraha | llevá | 1 | 8.4 |
| emoĩ | poné | 10 | 8.4 |
| ehechauka | mostrá | 9 | 8.4 |
| ejerure | pedí (vos) | 4 | 8.4 |
| sapy'ami | un ratito | 21 | 8.4 |
| mesa | mesa | 114 | 8.4 |
| jey | otra vez | 508 | 8.4 |
| achegety | abecedario | 17 | 8.5 |
| tai | letra | 8 | 8.5 |
| kuatia | papel | 234 | 8.5 |
| kuatiañe'ẽ | carta | 13 | 8.5 |
| haiha | lápiz, lapicera | 3 | 8.5 |
| marandu | mensaje, aviso | 524 | 8.5 |
| ojehai | se escribe | 51 | 8.5 |
| Che rohayhu | te quiero | 3 (rohayhu 104) | 8.5 |

**Changed since the first plan.** kumanda (7.1) stands where arro stood, and pakova (7.2) where limõ stood: the voice can say neither of the two that went, and the lead decided on 13 December that arro is out for good. Neither new word is in any string of units 1 to 5. «Che rohayhu» (8.5) is the same phrase as the first plan's «Rohayhu», with che in front. No list word changed in the correction of 13 December; one word to spell did (marandu for achegety, 8.5).

**Words to spell.** The pad asks only for the letters that Spanish lacks or spells another way: a nasal vowel or g̃, a vowel with its accent, the puso, ch, mb, nd, ng, nt, rr, and y, k, h, j. A word with none of them (guasu, gueteri, viru, vosa, guampa, eiporavo, egueru) gives the pad nothing to ask and is not listed to spell. kílo and achegety have such letters and are not listed either: the step dictates the word with the clip of its card, and the voice cannot say either of them alone. For the same reason no word whose card has no audio is ever a word to spell (kílo, vosa, and achegety if its card comes without).

**List words that units 1 to 5 had already shown outside a words list.** yvytu, sevói and pira stood in sound pairs; ryguasu rupi'a and che ména stood once each in the text of unit 4; guive stood twice in the text of unit 5; «la guampa» stood in a Spanish note of unit 1; ahai, the «yo» form of ehai, stood in a pair of unit 4. They count as new here because no words lesson taught them.

**Words that the grammar points bring and that are not list words.** kuri; ndive, orendive, ñanendive, penendive; Ani, Aníke; ha'u, re'u, ho'u, ja'u, ro'u, pe'u, jaterere; Opáma, hepyeterei, ndahepýi; oje'e; Chepytyvõmi; ahai; and y, «agua», which the sound step of unit 7 day 5 teaches. Ndaipóri, oĩ, Jaha!, peju, Mboýpa ovale?, aguata, heta, ituicha and upéicha come from earlier units.

**Words that a pair, a reading or an example uses once, with their gloss or their parts given there.** kurusu, «cruz» (7.1, a pair); g̃uarã, «para» (8.5, a pair); apyta, «me quedo» (the reading of 6.3; apytáta in 6.4); ndarekói, «no tengo» (7.2); reikotevẽ, «necesitás» (the reading of the unit 7 review); ehenói, «llamá» (the reading of 8.3); manduvi, «maní» (a dialogue of 8.5); ne rembiapo, «tu tarea», and mesápe, «en la mesa» (the reading of 8.5). The pairs that the lead set on 13 December bring no word of their own: aguata, jagua, guarani and Paraguái (6.5) and vaka and kavaju (7.2) come from units 1 to 4, and the other words of those pairs are list words of units 6 and 7.

**Words named only in a note:** pláta, osẽ for a price, hoy'u, tereho, anitei, noĩri, kueheambue, ko'ẽambuérõ, the letters d, f, ll; kuri written apart («aha kuri»); he'u; «Ko'ẽrõ peve»; «che año».

### 5.2 The cast

No new person is needed. The people and what is fixed about them:

- **Ana**, teacher in Itauguá. Her children are Tania and Genaro, her father is Santiago, her grandfather is Casimiro, her grandmother is doña Ramona, who lives in Caacupé.
- **Rosa**, teacher. Her children are Samanta and Tomás.
- **Vicente**, doctor, son of Teresa. **Teresa** sells at the market of Itauguá.
- **Moisés**, a young doctor from Argentina who is learning Guarani: he is the one who asks prices, asks how a word is said and is invited to the tereré.
- **Juan**, farmer, with a wife, a daughter and a son; to his daughter he says «che rajy» (unit 4 day 1). **Susana**, teacher, and **Karina**, her new pupil.
- **«Vendedor»**, the unnamed man of units 1 and 4, is the only one who says a price aloud, and the price is «Diez mil.».
- A listening always pairs a woman's voice and a man's voice: Rosa and Moisés, Ana and Vicente, Rosa and the Vendedor, Ana and Santiago, Ana and Genaro, Ana and Casimiro. The dialogues among the examples do the same where they can.
- Who says a heard line of a week test: Rosa, Ana and Santiago (unit 6); Teresa, Moisés and Ana (unit 7); Ana, Rosa and Casimiro (unit 8). The one heard line that opens with a re- form is Santiago's.
- No line that is said opens with Vicente or Juan, and none needs to open with Rosa: the voice loses an r at the head of what it says.
- If a writer does need someone new, the reason must be in the scene, and the name must be one the voice already says: Tito, María, Sara and Jacinto are in the voice table and have hardly been used. A name that is not in the table (for example Benita, Mariano, Antonia, Ignacio, all without l, f or d) has to be tried by hand first.

### 5.3 Verbs and persons: what the texts have and what they do not

A form in the right-hand column may stand in an example or a reading and is never the only right answer.

| Pattern | In the texts: may be a key | Not in the texts: by rule |
|---|---|---|
| -ta, I | aháta, ajapóta, ajúta, apytáta, akarúta, amba'apóta, ajoguáta, ajevýta, apytu'úta, aha'arõta | akéta, apu'ãta, ajahúta, arambosáta, akay'úta, ajerokýta, ahendúta, ahecháta, aguatáta, ahaíta, and of the new verbs of unit 6 amopotĩta, amañáta, ajohéita, añembosaráita, añemoarandúta, ahasáta, aguapýta |
| -ta, others | rejapóta, Rehótapa, Rejútapa, ohóta, oúta, ojapóta, omba'apóta, og̃uahẽta, okýta, jaháta, jajapóta, jakarúta, rohóta | rehóta and rejúta without -pa, pehóta, okarúta, rokarúta, ja'úta, ro'úta |
| kuri | ahákuri, ohókuri, oúkuri, ojapókuri, og̃uahẽkuri, oĩkuri, opytákuri, okýkuri, rohókuri | rejapókuri, rehókuri, rejúkuri (other second persons have five lines; none is a key); ajapókuri, akarúkuri, amba'apókuri |
| -mo'ãi | ndahamo'ãi, ndajapomo'ãi, ndaikatumo'ãi, ndohomo'ãi, ndoumo'ãi, ndojapomo'ãi (nomba'apomo'ãi has one line: a rule row and an example, not a key) | every second person; ndajumo'ãi, ndakarumo'ãi, ndapytamo'ãi, namba'apomo'ãi |
| -se | ahase, ajapose, aguatase, aikuaase, ajoguase, ahechase, ajerokyse, ha'use, atererese, rehose, rejapose, re'use, re'usépa, ohose, ndahaséi, ndohoséi | akese, akaruse, ajuse, apytu'use, rehosépa, ndajaposéi, ndajoguaséi |
| 'u | ha'u, re'u, ho'u, ja'u, ro'u, pe'u, nda'úi, ha'use | he'u has one line: a note only, never a key. «e'u» and «aterere» have none and are never shown |
| e- | the list in ruling 1.9 | ekaru, ejahu, eraha |
| -ke, -py | ejúke, ehóke, ejapóke, epu'ãke, eñangarekóke, evy'áke, peguapýke, peikéke; ejúpy, jahápy, eñembojápy, peñembojápy | eguapýke, eikéke, pejúke, jaháke; ehópy (never shown) |
| -na, -mi, -mína | eguerúna, eguapýna, eikéna, ehasána, ehaína, eha'arõna, jahána; ehechami, eremi, emañami, ejumi; ejapomína, eguerumína, eremína, ehaimína, eha'arõmína | eme'ẽna, ejúna, ehóna, erúna, ejumína, eme'ẽmi, eguerumi, eguapymi |
| Ani | with rejepy'apy, rekyhyje, reheja, reñe'ẽ, reju, rejapo, repoko, resẽ, re'u; with nderesarái, ndepochy; with pejepy'apy, pepoko, pe'u; Aníke repyta, Aníke ndejapu | «Ani reho», «Ani reike», «Ani remombo», «Ani resapukái», «Ani pesẽ»; «Ani repyta» and «Ani ndejapu» without -ke |
| Asking for a word, writing | «Mba'éichapa oje'e…?», «Oje'e…», «Upéicha oje'e.», ahai, ehai, ehaína, ehaimína | «Mba'éichapa ojehai?», «Upéicha ojehai.», «Ehaimína chéve.», ahaíta |
| Phrases | «Máva ndivepa ha'e oiko.» (as the texts write it), «Rejútapa orendive?», «Ndahaséi amba'apo.», «Ejúpy jaterere.», «Jahápy ja'u terere.», «Peñembojápy jakaru.», «Ani reju ko'ẽrõ.», «Che rohayhu.» | «Máva ndivépa reiko?», «Ndarekói viru.», «Aiko che año.», «Ko'ẽrõ peve!», «ko'ẽrõ ka'aru» |

The sentences of the examples, the readings and the frames of unit 8 day 1 are composed of forms the texts have; the «Phrases» row names only the phrases whose own make is in question. Persons that units 1 to 5 found missing stay out of keys here as well: rerambosa, rekay'u, repu'ã, ropu'ã, jajevy, japytu'u, ñañeno, peipota, reipytyvõ.

### 5.4 The missions and the rounds, as ids

If the examples keep the order of this plan, the `mission` of each day is the id below (the example index starts at 0). On a study day the mission is one of the three phrases that the round «Decir» takes, which are x0 of point 1, x0 of point 2 and x1 of point 1. The review day's round is the last one-line example of days 1, 3 and 5, and its mission is an example of another day of its unit.

| Day | Mission | Id |
|---|---|---|
| 6.1 | «Ko pyhare akarúta ógape.» | a1u06d1.p1.x1 |
| 6.2 | «Ko pyhareve ahákuri távape.» | a1u06d2.p1.x0 |
| 6.3 | «Ko'ẽrõ aháta Paraguaýpe.» | a1u06d3.p1.x1 |
| 6.4 | «Ko'ẽrõ ndaikatumo'ãi.» | a1u06d4.p2.x0 |
| 6.5 | «Rejútapa ko'ẽrõ?» | a1u06d5.p2.x0 |
| 6, review | «Mba'épa rejapóta ko pyhare?» | a1u06d1.p2.x0 |
| 7.1 | «Oĩpa mbujape?» | a1u07d1.p1.x0 |
| 7.2 | «Mboýpa ovale ko kesu?» | a1u07d2.p1.x0 |
| 7.3 | «Ajoguase peteĩ kamisa.» | a1u07d3.p1.x1 |
| 7.4 | «Aiko che sy ndive.» | a1u07d4.p1.x0 |
| 7.5 | «Jaterere!» | a1u07d5.p2.x0 |
| 7, review | «Mba'épa rejapose ko pyhare?» | a1u07d3.p2.x0 |
| 8.1 | «Eike, eguapy.» | a1u08d1.p1.x1 |
| 8.2 | «Eñangarekóke!» | a1u08d2.p1.x0 |
| 8.3 | «Ani rejepy'apy.» | a1u08d3.p1.x0 |
| 8.4 | «Eguerúna y.» | a1u08d4.p1.x1 |
| 8.5 | «Mba'éichapa oje'e "mamá" guaraníme?» | a1u08d5.p1.x0 |
| 8, review | «Ejúpy jaterere.» | a1u08d2.p2.x0 |

Two missions have a fallback, each another phrase of its own day's round that was heard right in the trial of 13 December, so that the lead can change the `mission` without touching an example:

| Day | If this mission's clip does not come out | The mission becomes | Id |
|---|---|---|---|
| 8.1 | «Eike, eguapy.» (a k before e is weak in this voice; the line was heard right in both voices) | «Eju ko'ápe.» The learner calls someone over. | a1u08d1.p1.x0 |
| 8.4 | «Eguerúna y.» (both recognisers write a puso before «y»; the line is kept by the lead's ruling) | «Eguapýna.» The learner offers a seat, kindly. | a1u08d4.p1.x0 |

The review days' rounds: unit 6, «Upéi jaháta ógape.» (a1u06d1.p2.x3), «Ko'ẽrõ pyhareve aháta távape.» (a1u06d3.p2.x3), «Jaha jakaru távape!» (a1u06d5.p2.x3); unit 7, «Ndaipóri mba'eve.» (a1u07d1.p2.x3), «Ndahaséi amba'apo.» (a1u07d3.p2.x3), «Jaha ja'u terere.» (a1u07d5.p2.x3); unit 8, «Mitãnguéra, peho korapýpe.» (a1u08d1.p2.x3), «Aníke repyta okápe.» (a1u08d3.p2.x3), «Ahai peteĩ marandu che sýpe.» (a1u08d5.p2.x4). In each of these days the example named is the last that is one line; if a writer adds a one-line example after it, the round changes.

## 6. For a native teacher

Each line is a form or a choice that the texts could not settle. The plan uses them as it says; a teacher's word would close them.

1. **How a price is said.** The course has the seller say the Spanish number alone («Diez mil.»). No everyday line in the texts says a price in any way. Is this how it is said at a market stall, and does anything follow the number?
2. **How a price is asked, and what one answers.** «Mboýpa ovale ko kesu?» has two lines; «Mboýpiko osẽ…?» has one. Which is the common one? Is «Ndahepýi» the everyday way to say «es barato»? It has one line, and ndahepýiva is translated «baratos», «más baratas» and «más económico» in three. And for «no tengo plata»: the plan writes «Ndarekói viru.» by rule; the texts have «nda'orevirúi» once, for «no tenemos plata». Which does one say?
3. **kuri with «yo» and with «vos».** ahákuri has four lines; ajapókuri and akarúkuri have none. Of second persons the texts have five lines, one of them a question («Mba'épa reipe'ákuri.»), and none of rejapókuri, rehókuri or rejúkuri. Is «Mba'épa rejapókuri?» said as readily as the bare «Mba'épa rejapo ko pyhareve?» that the plan uses? And is «Og̃uahẽpa nde ru?», the question of unit 3 day 4 that the plan uses once more, the way to ask whether someone has arrived? og̃uahẽpa has no line in the texts; «Oĩpa…?» has 16 and «Óscar ohótapa ko pyhare.» one.
4. **kuri joined or apart.** The plan joins it (ahákuri), with the title and most texts, and tells the learner in one sentence that «aha kuri» is also seen. Is that a fair thing to tell?
5. **«ko'ẽrõ ka'aru».** No line, though «kuehe ka'aru» has twelve. Is it said, or is there another way to say «mañana a la tarde»? The plan does not use it.
6. **Coming and going in an answer.** To «Rejútapa ko'ẽrõ?» the plan answers «Ajúta». Is «Aháta» also right when the speaker will go to the other person's house?
7. **The second person of the negative future** (nderehomo'ãi) and **ndajumo'ãi**: no line.
8. **-se:** akese, akaruse and rehosépa have no line. Are they as ordinary as they look? And one newspaper keeps the root's accent before -se (oikése, oúse, he'íse, omba'apóse: 36 forms written 41 times, 40 of them in abc), where the other sources write the word without it (once against some 295 times). The course writes ahase and refuses neither spelling (1.13): which does a teacher write?
9. **Title forms with one or two lines:** akarúta (1), ejúke (1), eguerúna (1), ejapomína (2), kílo with its accent (1), asuka (4, one source). All are regular; a teacher's ear on each would help.
10. **«Comé», «tomá».** The texts have he'u once («Kóina ápe he'u kóva.») and never «e'u». The plan names «He'u!» in two notes and asks for it nowhere. Is it what one says at the table, and is it pe'u to several people? The other commands with no line are ekaru, ejahu, eme'ẽna, ejúna and ejumína: what does one say for «dame, por favor»?
11. **-ke and -py.** The plan says -ke is firm or caring and -py hurries or cheers on, mostly with eju and jaha, and asks for them only by the Spanish or by their spelling. Is that the right way to tell a learner? Is «ehópy» said?
12. **Ani.** «Ani reho» has no line while «Ani reju» has two: is anything wrong with it? Is «Ani» alone a full answer, «¡No!»? Does a learner need -tei? And how does a teacher judge «Ani eju» or «Ani ejepy'apy», Ani with the command form? It has 12 lines in the texts against 83 with re-; the plan shows it nowhere, neither as right nor as wrong.
13. **The stress of ko'ẽrõ.** The plan tells the learner that -rõ takes no stress and the strong syllable stays ẽ, as in ko'ẽ. It rests on spelling (upérõ, ikatúrõ) and on the grammar note; no speaker has been heard saying the word for this plan.
14. **«Mba'éichapa ojehai?» and «Upéicha ojehai.»** have no line, though «Mba'éichapa oje'e…?» and «upéicha oje'e» have two each. And «Ehaimína chéve» for «escribime». Two more things about asking for a word. The texts use he'ise also for looking a word up from one language into the other («mba'épa he'ise peteĩ ñe'ẽ guaranígui castellano-pe, ha castellano-gui guaraníme»): would a speaker ask «Mba'épa he'ise "mamá" guaraníme?» to get the Guarani word? And the texts put guaraníme before the word («mba'éichapa oje'ekuaa guaraníme termo») as well as after it («ikatuha oje'e "ñembohory $s rehe" guaraníme»): which place does it take in «Mba'éichapa oje'e…?»? The plan teaches «Mba'éichapa oje'e "mamá" guaraníme?» and marks neither of the other two wrong.
15. **The names of the letters,** and where a dictionary puts a word with a puso.
16. **Spellings:** aha'arõ or aha'ãrõ (the second has 7 lines, and 62 in the third person); ñemuhápe or ñemuháme; sópa or sopa.
17. **Glosses to confirm:** pyharevete as «bien temprano»; ka'arupytũ as «a la tardecita»; hovy as «azul»; he and heterei as «rico, riquísimo»; so'o mbichy as «asado»; vy'a guasu as «fiesta»; che rogaygua as «mi familia»; opa and Opáma as «se termina, se acabó»; néi as «bueno, dale»; kumanda as «poroto»; pakova as «banana»; manduvi as «maní»; hepy as «caro».
18. **Phrases the plan builds:** «Jaha jaguata!»; «Máva ndivépa reiko?» and «Máva ndivépa oiko Tania?», with the accent that the course's rule for -pa gives (the texts have «Máva ndivepa ha'e oiko.»); «Oĩpa ógape?» asked of a person; «peteĩ kílo so'o»; «Ore ro'u chipa guasu.»; «Peju, jakaru!»; «ne guampa», by the rule of unit 4 day 1 before a word with m (the texts have neither ne nor nde before guampa; «ne rembiapo», which stood here as «nde rembiapo» until 30 December 2026, has 6 lines and needs no teacher); «Che rohayhu» from a mother to a child at the foot of a note; the frames of unit 8 day 1 («Nde reju.», «Nde reho.», «Nde rejapo.», «Eho ógape.», «Ejapo chipa.»), through which a pair card is heard.
19. **Two things a learner needs at once and the texts do not give.** «Ko'ẽrõ peve!» as the farewell «hasta mañana» (the texts have ko'ẽrõ peve five times, always for something that lasts until tomorrow). And «Aiko che año» for «vivo solo, sola» (che año has three lines, cheaño one; ha'eño is only «él solo, ella sola»).
20. **The v of borrowed words.** The sound focus of unit 7 day 2 is «Repaso: la v escribe la b y la v: sevói, ovale» (it was «La l: kílo, ovale» until 13 December; the reason is the voice, and `notes/REVIEW-NEEDED.md` asks a teacher about the l, which A1 now teaches nowhere as a sound of its own). Under it the plan tells the learner that what Spanish writes with b or v comes into Guarani with v (sevói, ovale, vosa, vaka, kavaju, ovecha) and that there is no b outside mb. One old word goes another way (mburika). Is the statement fair as a first rule?
21. **Regular forms that no text has.** Two stand where a learner reads them: amopotĩta, «voy a limpiar» (the reading of unit 6 day 1), and ahaíta, «voy a escribir» («Ahaíta ndéve ko'ẽrõ.», an example of unit 8 day 5). The others are allowed in examples and are never asked for: they fill the right-hand column of the table in 5.3 (forms in -ta, with kuri, in -mo'ãi and in -se, commands and their endings, Ani with verbs that have no line). Is any of them odd to a speaker's ear?
22. **karu with the thing after it.** The plan taught akaru as «como» with nothing after it and ha'u for eating something. The texts have the third person with a thing in four lines («Okaru ka'a.», «Okaru vícho ha yso.», «Oporandu mitã'ikúerape mba'épa okaru hikuái.», cv; «okaru jopara ha matambre rykue», abc), and the dictionary marks the verb transitive (karu, v.tv, «comer»). Is «Akaru chipa.» wrong to a speaker's ear, merely less usual than «Ha'u chipa.», or fine? Since 27 December 2026 the course says ha'u with the thing and refuses nothing (1.13).

## 7. For the lead

Every voice matter that the earlier plan left open was settled by the lead on 13 December, after the trial, and has one line below. How a chosen take is kept for a clip, and the entries of `sound/respell.json` and `sound/silent.json`, are the lead's work when each unit's clips are made.

**Settled on 13 December, one line each.**

1. **The sound focus of unit 7 day 2** is «Repaso: la v escribe la b y la v: sevói, ovale», as the syllabus has it; the day's pairs are sevói / ovale · vaka / kavaju · viru / pakova, and the review day's focus keeps «la v».
2. **The sound focus of unit 6 day 5** is «La g, suave también al empezar: guasu, gueteri», as the syllabus has it; the day's pairs are gueteri / aguata · guasu / jagua · guarani / Paraguái, guata is no word to listen to, and the review day keeps guasu / jagua.
3. **Prices.** «Diez mil.» is the only price that is heard (one dialogue and the listening of unit 7 day 2); «Dos mil.», «Cinco mil.» and «Veinte mil.» stand in written options only, and no new take of the Spanish voice is ordered.
4. **arro, limõ, Rohayhu.** arro is out for good and kumanda stays in its place; pakova stands where limõ stood; «Che rohayhu» stands where «Rohayhu» stood.
5. **vosa** stays a list word of unit 7 day 2 with no audio on its card; it is not a pair word and not a word to spell, and its two sentences, heard right, stay.
6. **achegety** stays a list word of unit 8 day 5; it is not a word to spell (marandu is, and the four have 28 letters), it stands in no round, mission, pair, listening line or heard test line, and whether its card gets audio is settled when the audio is made.
7. **guampa** stays a list word of unit 7 day 5; the lead lists it in `sound/respell.json` when the unit is written, and tatakua is not needed.
8. **The woman's lines that open with a re- form** («Rejútapa ko'ẽrõ?», «Rejútapa chendive?», «Rehótapa távape ko jueves?») were heard right and stay; every other heard sentence that opens with a re- form is a man's.
9. **Short phrases, and the missions of unit 8.** «Eike, eguapy.», «Jaterere!», «Eñangarekóke!», «Eguapýna.», «Eremi chéve.» and «Mba'éichapa oje'e "mamá" guaraníme?» were heard right and stay; 5.4 names a fallback for the missions of unit 8 day 1 and unit 8 day 4.
10. **A puso heard before a vowel.** «Eguerúna y.» and «Jahápy, Ana!» are kept by the lead's ruling, as «Nahániri, aha.» was in unit 2.
11. **Chosen takes.** Fifteen lines and words needed a chosen take and have one; «How to read this plan» names them, and nobody moves or rewords them for the voice's sake.
12. **The sound steps** stand as the days give them, with three pairs or two: the pairs of unit 6 day 5 and of unit 7 day 2 are the lead's own, and the others are as revised (words to contrast in unit 6 day 4, no bare root in unit 6 day 5 and unit 8 day 5, two Guarani words to a pair in unit 7 day 1, «y» in a frame in unit 7 day 5, frames in unit 8 day 1, different words with their capitals in unit 8 day 3).
13. **Written only.** kílo, and «ko sábado» and «ko domingo» in two examples of unit 6 day 5, are in nothing that is said; the lead names the card of kílo, the card of vosa and the three examples marked «written only» by their keys in `sound/silent.json` when the units are written.
14. **The other limits of the voice** (a j before u, «Héẽ», «mbo'ehaópe», a name with a hyphen, a Spanish word quoted inside a line) are rules for the writers, under «How to read this plan» and in the days; none of them waits for a decision.
15. **kuri.** The plan writes it joined, tells the learner that both spellings are seen, and never marks the spelling apart wrong; the lead brought the grammar note G2 into line (commit 9cfb9bf), and the two agree. G2 has the checker accept mo'ãi written apart as well, so rulings 1.3 and 1.13 now fence that spelling too.

**For the lead to know, or still open.**

16. **The size of a day, and a check that does not exist.** Every point has five examples, every sound step three pairs or two, and the words to spell hold about 30 letters; by the app's reckoning that is about 1,000 seconds a day, under the 1,050 where the page turns from 15 to 20. The critic's note speaks of «the build's minute check»: `tools/build-course.mjs` has none (the reckoning lives in `project/gn-course.js`, and only a browser test reads it). A line in the build that prints each day's minutes would let a writer see the figure before handing in.
17. **Two rules of the app that the plan had to learn.** The review day's round is not chosen: the app takes the last one-line example of days 1, 3 and 5, so the plan orders the examples of those days for it (5.4 names the nine). And the build refuses a review day whose words to spell are not among its eight words: the first plan's review days broke this, and their lists are now four of the eight.
18. **A third thing the build does not check: the sound focus.** It compares a day's title with the syllabus and not the string of `words.sound.focus`. The second check found two foci of this plan that the syllabus no longer had; they are mended, and a writer copies each focus from this plan exactly. A line in the build that compares the two would close the gap.
19. **Titles I can stand behind, with thin evidence.** akarúta, ejúke and eguerúna have one line each, ejapomína two, kílo one, asuka four from one source. All are regular forms and none needs changing; they are on the native teacher's list. No title promises a form the plan cannot stand behind.
20. **Two right ways for the past.** After unit 6 day 2 the bare verb and kuri are both right for something that is over, and after ko'ẽrõ the bare verb is as real as the -ta form. The writers are told never to set one against the other (ruling 1.13); the audit should check this in drills, exams and the tests.
21. **Words counted as new although the course had shown them:** eight list words had stood in pairs or in the running text of units 1 to 5 (they are named under the ledger), and y, «agua», is left out of the eight of unit 7 day 5 for that reason.
22. **Seen in unit 5 while reading it:** day 4 point 2 has only dialogues among its examples, so it gives the round «Decir» no phrase. And unit 5 puts távape into Spanish as «al centro» («Ko jueves aha távape.», «este jueves voy al centro»), where the list of unit 2 has «en el pueblo, en la ciudad»; this plan writes «al pueblo» in every example, and one Spanish word for all eight units is the lead's to choose.
23. **For the audit of units 3 and 4:** the Academy-style guide in the texts calls «Areko…» for owning and «Che ha'e…» for being Spanish syntax. Unit 4 has «Areko mbohapy memby», unit 3 day 3 teaches «X ha'e Y», and this plan's «Ndarekói viru.» is of the same kind (it is on the native teacher's list). The guide also says, in support of ruling 1.2, that Guarani generally has no need of a time particle after the verb, above all for the past.
24. **Searches outside.** Two questions of general grammar were looked up on the web for the revision: the command of the verb 'u, and «ko'ẽrõ peve» as a farewell. Nothing about this project or its people was in a query. The correction of 13 December made no search outside. Every other doubt is on the native teacher's list.
25. **The 27 objections of the first check.** All hold on their evidence, and the plan is changed for each. Eight are met by another remedy than the critic's, with another figure, or one step further:
    - O-12: the question became «Ha Vicente? Oĩpa ógape?», not «Oúpa?», which no line has either.
    - O-13: second persons with kuri have five lines by my count (the critic has seven: one of the seven is a place word with kuri, and one has «ustedes» as its object, not its subject).
    - O-15: plain Ani with re- has 63 lines by my count (the critic has 62), and 83 with Aníke, Anína and Anive.
    - O-17: unit 6 day 5 has guasu / jagua and guarani / Paraguái (the course writes Paraguái); its third pair is now gueteri / aguata, by the lead's decision (item 2).
    - O-20: the budget is in «How to read»; the check the critic asks the writers to run does not exist (item 16).
    - O-21: every heard price is «Diez mil.»; no new take is asked for (item 3).
    - O-25, one step further: no line of a listening and no heard line of a week test has a form or a phrase that the plan marks «by rule». The heard test line of unit 7 on ndive keeps the third person of the texts («Máva ndivépa oiko Tania?»), not the second person of the first plan.
    - O-27: «Ko'ẽrõ peve» is in the note of peve and on the teacher's list, not an example; guive and peve get a use in the reading of unit 6 day 5.
26. **The six objections of the second check.** All six hold on their evidence, and the plan is changed for each:
    - V-1: the foci of unit 6 day 5 and unit 7 day 2 read as the syllabus now has them, and with them the pairs, the notes, the unit 7 review and the teacher's list (items 1 and 2). Every title and every focus of the fifteen days was compared again with `content/levels.json`.
    - V-2: the comparison of unit 7 day 1 no longer sets oĩ against opyta, which unit 5 day 4 taught as two ways to say where a place is. Its third form is ha'e, «es: une dos nombres» (unit 3), and no item offers opyta where oĩ is the key, nor oĩ where opyta is (rulings 1.5 and 1.13).
    - V-3: the bad form of unit 8 day 5 point 1 is unit 4's question as it was taught, «Mba'épa he'ise "mamá"?», with the scene given. A he'ise question that names the language is never a wrong option: the texts use it for looking a word up in either direction (ruling 1.13; the teacher's list, 14).
    - V-4: the texts put guaraníme before the word as well as after it. In a build item it is in the fixed text, and no option shows the other place as wrong (unit 8 day 5; ruling 1.13).
    - V-5: a mistake has one bad form and one good form, and the four points that named two slips now say which pair goes into `bad` and `good` (unit 7 day 4 point 2, unit 7 day 5 point 1, unit 8 day 2 point 2, unit 8 day 4 point 2). kílo may stand in the written items of its day's drill and exam (ruling 1.6). The two halves of a time phrase may be the tiles of a build item when the verb is in the fixed text: the day goes first in every line of the texts (ruling 1.4; unit 6 day 3).
    - V-6: three Spanish notes are mended. Unit 6 day 1 sets akarúta beside «koty y kotýpe», the pair unit 2 used, because óga has its accent already. Unit 7 day 1 says «El alfabeto guaraní no tiene z, y la c va solo dentro de la ch.» (the verifier's wording has achegety, a word the learner meets only in unit 8). Unit 7 day 4 says «Suelto o pegado, el golpe va siempre en VE.», because the pair cards are heard apart and joined.
27. **What the correction of 13 December put into something that is said.** No new word and no new line. The pairs of unit 6 day 5 and unit 7 day 2 are the lead's own; the unit 7 review takes viru / pakova, one of day 2's three; the dictation of marandu plays the clip of its card, which the trial heard right; the two fallback missions are phrases of their own days' rounds.
