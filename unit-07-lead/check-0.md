## half
a

## report
  ## summary
  Days 1 to 3 of unit 7 (/home/user/epu-u6/content/a1/parts/u07-d1.json, u07-d2.json, u07-d3.json, as committed at 8ab22d4) are sound, with one wrong option that should be replaced before they ship. I answered all 36 questions before reading the keys: every key is right, no second answer stands by the standard spelling, and each of the nine builds fits one order only.

- **The one to fix:** «ajoguáse» in a1u07d3.d1 is refused as a misspelling, but keeping the root's accent before -se is the newspaper's regular spelling in the texts, which ruling 1.13 says is never offered as wrong.
- **One known weakness:** five of the nine builds have two tiles.
- **Two points of polish:** ko and pe in the listening of day 2, and a new word with no Spanish in a1u07d1.d4.
- **The plan:** nothing in Guarani that is said departs from it. The only new said wording is the narrator's two Spanish lines in the listening of day 2.
- **Where the writer left the plan, rightly:** the plan's test of «ndahaséi» against «ndahasei» in one question cannot be built, because tools/build-course.mjs (lines 26 and 93) refuses options that are equal once accents are folded. The writer asks the accent over four different verbs instead (a1u07d3.d1 and .d3).
- **For the lead to know:** the sound step of day 3 plays aháta, ahase and ajapóta. That is the app's pick, and typing each pair the other way round gives the same word. Of the focus's two words only ahase is heard there; ndahaséi is recorded and never played in the step.

The earlier attempt left scripts and outlines in /tmp/claude-0/s/063964463969/scratchpad/unit-07/check-a but no notes and no result. Nothing a checker does here is harmful to repeat, so I re-ran each script and added my own. I changed nothing in /home/user/epu-u6 or /home/user/epu-; the worktree is clean.

  ## issues
    - [0]
      ## id
      A

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d3.json · a1u07d3.d1 · options[1] «ajoguáse» and why[1]

      ## severity
      ambiguous

      ## what
      The drill refuses «ajoguáse» as a wrong spelling («Ajoguáse guarda la tilde de ajoguáta. Pero -se sí se lleva el acento…»). Keeping the root's accent before -se is the regular spelling of the newspaper in the texts, and ruling 1.13 opens by saying that a newspaper spelling is never offered as wrong. The writer looked up the word (0 lines) and not the pattern; the same writer kept «asúka» out of the wrong options of day 1 for this very reason.

      ## evidence
      Scripts se_pairs.py and se_abc.py in /tmp/claude-0/s/063964463969/scratchpad/unit-07/check-a: 36 distinct verb forms, 41 occurrences, keep the root's accent before -se; 40 are in joja:abc and 1 in joja:seminario. Examples: oikése 2, oipe'áse 2, he'íse 2, oúse («Médicos ImaHelps-gua oúse jey Paraguáipe» = «desean volver a Paraguay»), omba'apóse («Mitãpyahu omba'apóse» = «El joven hoy quiere trabajar»), amombe'úse, ajerurése. Inside abc: 40 occurrences with the accent against 56 without, and many of those 56 end in a nasal vowel, which takes no acute, or are not this ending (he'ise 5, japonese 2). Every other source: 1 with against 295 without, so the spelling the day teaches (ahase) is sound. In the negative abc writes both accents (ndoikuaáséi, nde'íséi, 1 each), so «ndojapósei» in a1u07d3.d3 is not its spelling and can stay. Plan 1.7 counts amombe'use 3 and ajerurese 2 without naming amombe'úse and ajerurése beside them; 1.13 and the list for a native teacher (section 6) are silent on it.

      ## fix
      Replace the option and its why; the rest of the item stays. options[1]: «ajogua-se». why[1]: «El guion es para un nombre en castellano, como Ramona-pe (unidad 5). Con un verbo guaraní, -se va pegado y sin guion: ajoguase.» A verb with -se after a hyphen has 0 lines, and -se written apart has 0. I tried this text in a second scratch copy (/tmp/claude-0/s/063964463969/scratchpad/unit-07/check-a/copy2) and «node tools/build-course.mjs --check» passes. Also add one line to plan 1.13 and to the list for a native teacher: the root's accent kept before -se (oikése, oúse), the newspaper's spelling, is never a wrong option or a refused spelling.

    - [1]
      ## id
      B

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d1.json · a1u07d1.d5, a1u07d1.d6, a1u07d1.e3; u07-d2.json · a1u07d2.d5, a1u07d2.d6

      ## severity
      weak

      ## what
      Five of the nine builds have two tiles, and all three builds of day 1 do. With two tiles the bank can only be the answer turned round, so each is solved by tapping the right tile and then the left. In a1u07d1.d5 the capital of «Itaugua» also shows which tile is first.

      ## evidence
      Tiles: Itaugua + pe, opa + ma, oĩ + pa, kílo + kumanda, hepy + eterei; bank [1, 0] in all five. /home/user/epu-u6/notes/REVIEW-NEEDED.md records the same weakness for units 2, 4 and 6 (line 1081: «Builds of two tiles, which are a coin toss»); unit 6 has 4 in 18, unit 7 has 7 in 18. I looked for longer builds that are safe and found none for day 1: its forms are whole words (Ndaipóri is not taken apart), and in each sentence I tried another order is in the texts (oĩ heta 23 against heta oĩ 11, oĩ avei 59 against avei oĩ 8; the place and the time word open or close the sentence). The writer's notes say the same («No sentence build: every other order is attested»).

      ## fix
      No change to the items that I can stand behind. Name the five in the unit 7 notes of notes/REVIEW-NEEDED.md, as was done for unit 6, so that a teacher who confirms a longer form can give day 1 a real build.

    - [2]
      ## id
      C

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d2.json · skill.audio[1] and skill.audio[3] (clips a1u07d2.r1.l1 and .l3), beside a1u07d2.d3

      ## severity
      polish

      ## what
      In the listening Rosa calls the same fish «pe pira» in her first line and «ko pira» in her second. This is the day whose rule row 2 and whose drill a1u07d2.d3 make ko against pe the one right answer; the why that refuses ko there is «Ko es «este»: lo que está cerca de quien habla. El pan lo tiene el vendedor». Both lines are the plan's and both are good Guarani, and the item's question does not turn on it.

      ## evidence
      audio: F «Mboýpa ovale pe pira?» · M «Diez mil.» · F «Ko pira hepyeterei!» · M «Ndahepýi! Ko pira ituicha.» (plan, day 2, «It might say»). a1u07d2.p1 rule row 2: «ko, lo que tenés cerca; pe, lo que está cerca de quien te escucha». The writer's notes hold the matching doubt about d3 («a speaker standing close might say ko»).

      ## fix
      Leave the lines as the voice tried them and put the point on the list for a native teacher. If the lead wants Rosa to follow the day's own rule, her second line becomes «Pe pira hepyeterei!»; that is a new wording in something that is said, so the voice must try it first.

    - [3]
      ## id
      D

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d1.json · a1u07d1.d4 · q

      ## severity
      polish

      ## what
      Teresa's second sentence, «Oĩ ka'avo.», holds a word the learner has not met, and the scene does not give it in Spanish. Its card comes after the grammar lesson and no example of the two points has it. It is not needed for the answer; the learner finds out what it meant only in the why of the right option.

      ## evidence
      My script (the words of each question against units 1 to 6 and the day's two points): ka'avo is in no string of units 1 to 6 and in neither point. The other new nouns in the questions of these days are given by the scene or by the Spanish line: kumanda in a1u07d1.d1 («si hay porotos»), ka'avo in a1u07d1.e3 (es «¿Hay verdura hoy?», which the build screen shows as its title), kure in a1u07d2.d2 («un chancho»).

      ## fix
      Scene: «(Ana pide fruta. Teresa tenía, pero ^se acabó^, y le ofrece verdura.)» The rest of the item stays.


  ## said_new
    - /home/user/epu-u6/content/a1/parts/u07-d2.json · skill.audio[0] (clip a1u07d2.r1.l0, narrator, Spanish voice N): «En el mercado. Rosa pregunta el precio de un pescado. ¿Qué dice Rosa del pescado?»
    - /home/user/epu-u6/content/a1/parts/u07-d2.json · skill.audio[5] (clip a1u07d2.r1.l5, narrator, Spanish voice N): «¿Qué dice Rosa del pescado?»

  ## found_right
  The three days are the plan's days, line for line. Two scripts agree on what is said: said.py reads the parts (82 said rows) and said2.py reads the app's own sound list, built in my scratch copy (94 rows with slow takes and joined dialogues). Every example, word, pair, sound note, reading and listening line is the plan's, in its order and voice.

- **By place:** titles equal the syllabus and each words.sound.focus equals content/levels.json codepoint for codepoint (3 of 3). Rounds and missions are those of plan 5.4: day 1 «Oĩpa mbujape?» · «Ndaipóri mbujape.» · «Oĩ heta yva.», mission a1u07d1.p1.x0; day 2 «Mboýpa ovale ko kesu?» · «Ko kesu hepy.» · «Mboýpa ovale pe vosa?», mission a1u07d2.p1.x0; day 3 «Ahase távape.» · «Mba'épa rejapose ko pyhare?» · «Ajoguase peteĩ kamisa.», mission a1u07d3.p1.x1. The review day takes a1u07d1.p2.x3 and a1u07d3.p2.x3 as planned.
- **Week test:** its three heard items have the brief's form and the plan's lines and voices.
- **Shape:** the content check passes with no warning for unit 7. Counts, labels (all with precedent), areas, blanks, support marks and build fields hold; the right answers sit in positions 6/9/6/6 over 27 choices; the page says 15 minutes for each day (941, 981 and 945 seconds).
- **Points:** all 30 grammar questions are filed on the page I would choose, including a1u07d1.d5 on a1u03d5.p2 and a1u07d2.d3 on a1u04d3.p1.
- **Rulings:** nothing that ruling 1.13 names is a wrong option, a bad form or a refused spelling; no by-rule form is a key; no voice rule is broken.

  ## not_checked
  - **No native speaker and no clip heard.** Three things only a teacher can settle:
  - «Oĩ.» alone as the yes is the key of a1u07d1.e2 and Teresa's line in a dialogue. My script bare_oi.py finds no line of the texts with it alone; it rests on the plan's ruling that the yes is the verb again.
  - «Ndaha'éi hepy» as wrong is the plan's bad form. The texts have ndaha'éi before nouns, -va forms and Spanish adjectives, and never before a bare Guarani quality.
  - The order -i before -se has one press line (nomoapañuãise) against 54 occurrences in -séi. The two negative builds of day 3 treat it as wrong and I left that.
- **Voice step not done yet.** /home/user/epu-u6/sound/silent.json names no unit 7 row. The plan wants three rows without audio: a1u07d2.w.kilo, a1u07d2.w.vosa and the example a1u07d2.p1.x3. Run in my scratch copy, tools/sound-list.mjs lists all three as clips for the woman's voice.
- **Days 4 to 6 and the week test were not read.** I checked only their rounds and missions and the test's three heard items, by script.
- **The app's screens were not opened and the suites in check/ were not run.** They name no unit 7 item yet; the two questions filed with a whole id will need entries in the page list of check/flows-test.js.
- **The texts are small and mostly press**, so a count of 0 is weak evidence.
- **What I wrote, all under /tmp/claude-0/s/063964463969/scratchpad/unit-07/check-a:** forms.py, forms.txt, after.py, shape2.py, teach-u01.txt, said2.py, targets3.mjs, targets4.mjs, bare_oi.py, copy2 (the second copy holding the tried fix), and copy/sound/A1 (the list written by the tool I ran inside the copy). Re-running the earlier attempt's extract.py and said.py rewrote its strings.tsv and said.json with the same content.
- **Nothing was committed, pushed or sent outside.**

