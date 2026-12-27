## half
b

## report
  ## summary
  Independent check of unit 7, days 4, 5, the review day and the week test (/home/user/epu-u6/content/a1/parts/u07-d4.json, u07-d5.json, u07-d6.json, u07-test.json), at commit 41aa8e7. I changed nothing in /home/user/epu-u6 or /home/user/epu- (git status clean before and after; no file there is newer than the writer's last commit). My scripts and notes are in /tmp/claude-0/s/063964463969/scratchpad/unit-07/check-b/w.

Result: no wrong key and no wrong Guarani form offered as right. Thirteen findings: 2 wrong statements, 1 ambiguous note, 5 weak points, 5 matters of polish.
- Wrong: the review day's tembi'u card cuts the word «tem-bi-'U», against the syllable rule unit 5 teaches; the explanation of a1u07t.13 gives a false rule («suelto va solo después de un nombre»).
- Ambiguous: the hendive card says «No se arma con ha'e: es una palabra aparte», against the day's own rule row.
- Weak: a1u07t.13 keys hendive where the plan says chendive, and chendive is the key of no question in the unit; day 4's rule row says -pe turns to -me «con una palabra nasal»; the two-tile build a1u07d4.d6 shows its first tile with a capital (1 build of 48); the reading question of day 5 is answered in Spanish by the day's words intro and by its last drill item; a1u07t.8 is day 1's example word for word and is heard again in a1u07t.18.

Said lines: every one of the 75 Guarani lines a voice says is the plan's, letter for letter; the only said wording that is not the plan's is the Spanish narrator's two lines in the listening of day 4.

Beyond the plan, looked up and standing: rule row 4 of a1u07d4.p1, one ndive for two persons («che aiko che ru ha che sy ndive» and 2 more lines), which a1u07d6.d6 asks; hendivekuéra (60 lines), hoy'u (11), ñanendive (3) and penendive (3), named in notes or a rule row. The test's reading is the writer's own text: each word is taught and each form has lines (opytáta 13, ndohoséi 1, «apyta ógape» 1), but «opytáta ógape» and «Oĩpa so'o ko árape?» have no line as they stand.

The earlier, interrupted attempt left scripts and listings in check-b and no findings. I ran its scripts again and redid the said-lines listing with my own. This task has no step that must not happen twice (nothing is written outside the scratch folder and nothing is sent), so nothing was left undone for that reason.

  ## issues
    - [0]
      ## id
      B1

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d6.json · words.words[7] (id tembiu, «tembi'u») · note

      ## severity
      wrong

      ## what
      The card cuts the word as «tem-bi-'U»: a syllable closed by m, and the letter mb cut in two. The course teaches the opposite.

      ## evidence
      The note ends «Lleva puso: tem-bi-'U.» Unit 5 day 2 has the sound focus «Cada sílaba termina en vocal: arambosa, añeno» and the note «En guaraní ninguna sílaba termina en consonante: mb, nd, ñ y el puso abren la sílaba, nunca la cierran. Por eso se corta a-ra-mbo-sa, no «a-ram-bo-sa»». The same review day's mbujape card says «mb, que es una sola letra: mbu-ja-PE», and day 4 has «che-ndi-VE». Script w/splits.py: of 118 splits with a stressed syllable in capitals in units 1 to 7, this is the only one with a syllable that ends in a consonant.

      ## fix
      note: «Del día 5. «Lo que se come»: adentro está 'u, el verbo de ha'u y ja'u. Lleva puso: te-mbi-'U.»

    - [1]
      ## id
      B2

      ## where
      /home/user/epu-u6/content/a1/parts/u07-test.json · a1u07t.13 · explain

      ## severity
      wrong

      ## what
      A false rule in the reason: «"Ha'e ndive", suelto, no se escribe: suelto va solo después de un nombre, como en Tania ndive.» ndive stands apart after more than a noun. The key itself (hendive) is right.

      ## evidence
      Day 4 itself writes ndive apart after máva: the card «Máva ndivepa?», two examples, and a1u07d4.d6, whose explanation says «Ndive va detrás de máva como detrás de cualquier persona». The texts have «ore ndive» (2 lines), «ne ndive» (1) and «ñande ndive» (1), which rulings 1.8 and 1.13 say are never to be refused; «solo después de un nombre» refuses them. Content brief, rule 2: a reason never teaches something that is not true in general.

      ## fix
      Cut the clause. explain: «Con che, nde y ha'e, ndive se pega y es una sola palabra. Con ha'e, además, cambia: hendive, «con él» o «con ella». Genaro oñembosarái hendive: Genaro juega con ella. «Ha'e ndive», suelto, no se escribe. Las otras dos tampoco van sueltas, y son de otra persona: «conmigo» es chendive, y «con vos», nendive.» (If B3 is taken, its explanation replaces this one.)

    - [2]
      ## id
      B3

      ## where
      /home/user/epu-u6/content/a1/parts/u07-test.json · a1u07t.13 · q, options, answer

      ## severity
      weak

      ## what
      The plan's test question for day 4 point 2 asks chendive; the file asks hendive. As a result chendive, the form in the day's title and sound focus, its first word to spell and a phrase of its round, is the right answer of no question in the whole unit.

      ## evidence
      Plan, unit 7 week test: «day 4 point 2: chendive; the wrong options are «che ndive», «nde ndive» and «ha'e ndive» and no others». Script over days 1 to 6 and the test: chendive is the key nowhere and a wrong option in a1u07d4.c1, a1u07d4.d1 («chendive ra'y»), a1u07d4.d3 and a1u07d4.e1; nendive is the key twice (a1u07d4.d3, a1u07d6.d3), hendive twice (a1u07d4.d4, a1u07t.13), orendive once (a1u07d4.e1).

      ## fix
      Ask chendive in a sentence that is not the lesson's «Rejútapa chendive?». q: «Tania dice: «Mi abuelo juega conmigo.»\nTania: Che ramói oñembosarái (   ).» options: [«che ndive», «chendive», «nde ndive», «ha'e ndive»], answer 2 (the same position, so the test keeps 5 keys in each position). explain: «Con che, nde y ha'e, ndive se pega y es una sola palabra: con che, chendive, «conmigo». Che ramói oñembosarái chendive: mi abuelo juega conmigo. «Che ndive», suelto, no se escribe. Las otras dos tampoco van sueltas, y son de otra persona: «con vos» es nendive, y «con él» o «con ella», hendive.» If the lead keeps hendive, take B2's explanation and note the departure from the plan in REVIEW-NEEDED.

    - [3]
      ## id
      B4

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json · words.words[2] (id hendive) · note

      ## severity
      ambiguous

      ## what
      The card says «No se arma con ha'e: es una palabra aparte, y la h suena.» The day's rule says hendive is ha'e joined to ndive, and «palabra aparte» is the day's term for ndive written apart, so the card can be read as saying the opposite of what it means.

      ## evidence
      a1u07d4.p2, rule row 1: «Con che, nde y ha'e, ndive se pega y hace una sola palabra» with «ha'e + ndive → hendive»; its watch note: «che, nde y ha'e se pegan a ndive»; a1u07d4.d4, reason 1: «Ha'e no queda entero delante de ndive: los dos hacen una sola palabra, hendive»; a1u07t.13: «Con ha'e, además, cambia: hendive». «palabra aparte» stands 8 times in the day: 7 times for ndive written apart («Después de un nombre, ndive es una palabra aparte: che sy ndive»), once here for a joined word.

      ## fix
      note: «Es el «con él» o «con ella»: no se dice ha'e ndive, sino hendive, en una sola palabra, y la h suena. Con varios: hendivekuéra, «con ellos».»

    - [4]
      ## id
      B5

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json · a1u07d4.p1 · connect[1].pos

      ## severity
      weak

      ## what
      The row recalls the change of -pe to -me as happening «con una palabra nasal». The course's rule goes by the last syllable, and «palabra nasal» is its term for something wider, which takes in memby: read with it, the row gives «membýme».

      ## evidence
      The row: «No cambia nunca. No es como -pe, que con una palabra nasal pasa a -me (unidad 2)». Unit 2 day 3: «Si la última sílaba es nasal (vocal con ~, o junto a m, n, ñ), -pe se vuelve -me». Unit 5 day 5: «va -me si la última sílaba es nasal (~, m, n, ñ); si no, -pe. La mb no cuenta: memby lleva -pe». Unit 4 day 1 defines «palabra nasal» as «con ~, o con m, n, ñ, mb, nd, ng, nt», and this same day uses it so two rows further on: «delante de una palabra nasal nde pierde la d, como en ne memby». The row above has «che memby ndive» as its example.

      ## fix
      pos: «No cambia nunca. No es como -pe, que después de una sílaba nasal pasa a -me (unidad 2)»

    - [5]
      ## id
      B6

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json · a1u07d4.d6 · tiles

      ## severity
      weak

      ## what
      A build of two tiles whose first tile is written with a capital: «Máva», «ndivepa». The capital says which tile opens the sentence, so the item asks nothing.

      ## evidence
      Script w/firsttile.py: 48 builds of units 1 to 7 have a first tile that opens the sentence; 47 write it in lower case (mávapa, kuehe, máva, mboy, mba'e, re …) and show the capital in `full` only; this is the one with a capital. The screens show tiles as typed (project/Build.dc.html line 265: tiles = it.tiles.map((t) => C.plain(text(t)))); the answer check lowers case, so a lower-case tile passes (47 builds do).

      ## fix
      tiles: [«máva», «ndivepa»]; `full` stays «{Máva ndivepa} ha'e oiko?».

    - [6]
      ## id
      B7

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d5.json · a1u07d5.r1 (with words.intro and a1u07d5.d6)

      ## severity
      weak

      ## what
      The reading asks «¿Qué van a hacer después de comer?» and the day has already answered it twice in Spanish before the learner reaches the passage. Only one option names tereré, so no reading is needed.

      ## evidence
      words.intro: «Primero la mesa, con la comida de las fiestas; después, la ronda de tereré en el patio.» a1u07d5.d6, the drill's last item, same people and same Sunday: scene «(Después del almuerzo, Ana invita a Moisés al patio.)», es «Ana: Después vamos a tomar tereré al patio.» The key is «Tomar tereré en el patio.»; the other options are «Tomar mate en la cocina.», «Comer mbeyú en el patio.», «Ir a la casa de la abuela.» Unit 6 had the same fault and mended it (REVIEW-NEEDED, unit 6: «the words check of the same day says in Spanish that Juan goes to the pueblo «mañana». The four options now hold a day and a moment each, so the passage is needed»).

      ## fix
      Three small changes. (1) words.intro: «Domingo, en lo de doña Ramona. Primero la mesa, con la comida de las fiestas; después, la ronda de tereré. Tocá cada palabra.» (2) a1u07d5.d6, another place: before «(En la escuela, Ana invita a Moisés a su casa.)\nAna: Upéi», after «terere che rógape.», full «(En la escuela, Ana invita a Moisés a su casa.)\nAna: Upéi {jaha ja'u} terere che rógape.», es «Ana: Después vamos a tomar tereré a mi casa.» («Jaha che rógape» has 1 line.) (3) a1u07d5.r1, options that need the passage: [«Tomar tereré en el patio.», «Tomar tereré en la cocina.», «Tomar mate en el patio.», «Comer mbeyú en el patio.»], answer 1, short [«Tereré en el patio», «Tereré en la cocina», «Mate en el patio», «Mbeyú en el patio»], why: [«Ana escribe Upéi jaterere korapýpe: «después tomamos tereré en el patio».», «Tereré sí, pero no en la cocina: Ana escribe korapýpe, «en el patio».», «En el patio sí, pero no toman mate: Ana escribe jaterere, «tomamos tereré», y hay agua fría, y ho'ysã.», «El mbeyú es parte de la comida: Re'usépa mbeju?, «¿querés comer mbeyú?». En el patio se toma tereré.»]. The key in place 1 also breaks the run of B12.

    - [7]
      ## id
      B8

      ## where
      /home/user/epu-u6/content/a1/parts/u07-test.json · a1u07t.8

      ## severity
      weak

      ## what
      The question asks day 1's own sentence word for word, as the plan words it, and the same sentence is heard again ten questions later in the same test.

      ## evidence
      «Ndaipóri mbujape.» is the key of a1u07t.8; it is example a1u07d1.p2.x0, a rule row and a phrase of day 1's round (6 strings of day 1), and the wrong option «Noĩi mbujape.» is day 1's `bad`. a1u07t.18 says «Ndaipóri mbujape. Mba'épa reipota?» (the plan's heard line, which must stay). Unit 6's test had the same and was mended (REVIEW-NEEDED, unit 6: «Items 9, 10 and 11 were the lessons' own sentences, as the plan words them; each now has another place … with the plan's key and wrong options»).

      ## fix
      Another thing of the week, with the plan's key form and wrong forms. q: «En el puesto de Teresa _no hay verdura_. ¿Cómo lo dice Teresa?» options: [«Noĩi ka'avo.», «Ndaipóri ka'avo.», «Ndaha'éi ka'avo.», «Oĩ ka'avo.»], answer 2. explain: ««No hay» es Ndaipóri, una palabra aparte, y va delante de la cosa: Ndaipóri ka'avo. No se arma con el «no» de la unidad 2 sobre oĩ: «noĩi» no se dice. Ndaha'éi es «no es»: Ndaha'éi ka'avo sería «no es verdura». Y Oĩ ka'avo dice lo contrario: «hay verdura».» («ndaipóri ka'avo» has 2 lines; the unit does not have the sentence yet.)

    - [8]
      ## id
      B9

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d5.json · a1u07d5.d6 and u07-d4.json · a1u07d4.d6

      ## severity
      polish

      ## what
      Two builds of two tiles, the kind unit 6 lists as a coin toss. In a1u07d5.d6 (jaha, ja'u) the hint also names the order: «Primero jaha, que invita.»

      ## evidence
      REVIEW-NEEDED, unit 6: «Builds of two tiles, which are a coin toss: a1u06d2.d6 …, a1u06d3.d6 …, a1u06d5.d5 …, a1u06d5.e3». Neither build can take a third tile: ruling 1.13 keeps a time word (upéi) out of the tiles; «terere» before the verb, and «ha'e oiko» against «oiko ha'e», are orders I cannot call wrong.

      ## fix
      Leave both at two tiles and list them with unit 6's four in REVIEW-NEEDED. For a1u07d5.d6 a hint that does not give the order: «Los dos verbos llevan ja-. Pensá cuál invita y cuál dice qué van a hacer.»

    - [9]
      ## id
      B10

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json · a1u07d4.p2 · watch.note

      ## severity
      polish

      ## what
      The note names ha'e, then says «Con ha'e pasa lo mismo», as if ha'e had not been named.

      ## evidence
      «Uno deja che entero y escribe ndive aparte, como con un nombre. Pero che, nde y ha'e se pegan a ndive. Con ha'e pasa lo mismo: no es «ha'e ndive» sino hendive, como en Tania oĩ hendive.»

      ## fix
      «Uno deja che entero y escribe ndive aparte, como con un nombre. Pero che y nde se pegan a ndive: chendive, nendive. Con ha'e pasa lo mismo: no es «ha'e ndive» sino hendive, como en Tania oĩ hendive.»

    - [10]
      ## id
      B11

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json · a1u07d4.d2 · options

      ## severity
      polish

      ## what
      The four Spanish options are written inside «…». No other «Qué significa» question of the course does that.

      ## evidence
      Script over units 1 to 7: 31 grammar questions labelled «Qué significa»; 30 give plain options («Mi hijo va a la escuela.», «Que hoy hay muchas.»); a1u07d4.d2 alone has «Voy al pueblo con mi hijo.» with the angle quotes in the option text.

      ## fix
      options: [«Voy al pueblo con mi hijo.», «Mi papá va al pueblo conmigo.», «Mi hijo va al pueblo con mi papá.», «Mi hijo va a la casa de mi papá.»] written without the angle quotes.

    - [11]
      ## id
      B12

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d4.json, u07-d5.json, u07-d6.json · c1 and r1 · answer

      ## severity
      polish

      ## what
      In unit 7 the comparison's check has its key in the last place in five days of six, and in days 4, 5 and 6 both the check and the skill question are keyed 3. The screens do not shuffle options.

      ## evidence
      Script w/positions.py. Unit 7, c1: 3, 3, 2, 3, 3, 3; r1: 2, 2, 2, 3, 3, 3. Unit 5, c1: 2, 3, 2, 2, 1, 2. Unit 6, c1: 2, 2, 1, 3, 2, 2. No shuffle in project/Compare.dc.html, Drill.dc.html, Exam.dc.html, Reading.dc.html, Listening.dc.html (grep).

      ## fix
      Move two of the three keys, with their reasons. a1u07d4.c1: options [«che sy ndive», «che sýpe», «chendive»], answer 1, why in the order 3, 1, 2 of the present ones. a1u07d5.c1: options [«Akaru», «Ha'u», «Akay'u»], answer 2, why in the order 1, 3, 2. With B7, a1u07d5.r1 is keyed 1.

    - [12]
      ## id
      B13

      ## where
      /home/user/epu-u6/content/a1/parts/u07-d5.json · a1u07d5.e2 · explain

      ## severity
      polish

      ## what
      The explanation gives akaruse a meaning as a fact («Akaruse es «quiero comer», pero sin decir qué»). The form has no line, and the plan has put the question to a native teacher.

      ## evidence
      lookup.py: akaruse 0 lines. Plan 1.7: «Not found (by rule, never a key): akese, akaruse …»; plan section 6, item 8: «akese, akaruse and rehosépa have no line. Are they as ordinary as they look?» It is a wrong option here, which the plan allows; only the sentence that explains it asserts the form.

      ## fix
      In the explanation, replace that sentence with: «Akaruse sópa tampoco va: akaru es comer sin decir qué, y no lleva la cosa detrás.»


  ## said_new
    - a1u07d4.r1 · audio line 1 · narrator, Spanish voice: «Por teléfono. Santiago prepara el almuerzo de mañana y llama a Ana, su hija. ¿Con quién va a venir Rosa?»
    - a1u07d4.r1 · audio line 6 · narrator, Spanish voice: «¿Con quién va a venir Rosa?»

  ## found_right
  The Guarani is the plan's. Two scripts (the earlier attempt's said_new.py and my own w/said_mine.py) list 77 said lines: the 75 Guarani ones stand letter for letter in the plan's section for their day, with the plan's speakers and voices, and no plan line is missing. The app's own code, run in node on a build written to my scratch folder, gives the plan's rounds and missions for days 4, 5 and 6 and 15 minutes for each day; titles and sound foci equal content/levels.json.

I answered all 56 questions before reading the keys and reached the same key each time, tried the other tile orders of the eight builds, and placed the 38 grammar questions on the same page as the file. Every form I looked up has the count the plan gives. Ruling 1.13 holds item by item, the voice rules hold (no line over 7 words; the one woman's line that opens with re- is the plan's tried exception), every back-reference to an earlier unit is true, every word leaned on is taught, the cast agrees with plan 5.2, and `node tools/build-course.mjs --check` passes with only the two old warnings of units 1 and 3.

  ## not_checked
  - No native speaker has read this, and I heard nothing: no clip exists for these lines yet, so how the voice says «he», «sópa», «guampa» or «Rejútapa chendive?» is untested here.
- The screens were not opened in a browser. I read the code of the build screens and ran gn-course.js's own functions (sayings, mission, daySeconds) in node.
- Forms that rest on the plan's ruling alone, by rule or on one line: «Máva ndivepa reiko?», «Aiko che año», akaruse, re'usépa (1), nda'úi (1), ho'use (1), ohose (1), ndahaséi (1), pe'u (2), he'u (1). The plan's claims that a form is wrong (akaru with a food, «aipota aha», «noĩi», «a'u», «che ndive») rest on its absence from the texts.
- Whether a native would accept a refused tile order such as «Aipota asuka mbohapy kílo» (a1u07d6.d5). The texts have number, kilo, thing in every line of that kind, and one «garrafa 10 kilogramo».
- Days 1 to 3 were read as context only: for the `point` ids, the cross-references and the answer positions.
- tools/assemble-unit.mjs was not run, because it writes into the repo; content/a1/u07.json was only compared with the parts (equal). The test suites (check/flows-test.js and the others) were not run. build-course.mjs was run twice: with --check in place, and once with GN_OUT set to my scratch folder so the app's code could be loaded.
- Spanish spelling was checked by eye and through a list of the 121 words these four files have and no earlier lesson has; no spell checker is installed.
- The fixes I propose are not built or tested: after any of them the unit must be assembled and checked again.

