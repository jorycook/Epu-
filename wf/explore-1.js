export const meta = {
  name: 'explore-improvements',
  description: 'Read-only survey of the app for the next improvement groups: what is so today, with evidence, and the smallest honest change',
  phases: [{ title: 'Survey', detail: 'one explorer per group, read-only' }],
}

// args: { repo, scratch, build, only? }  — repo: the main tree (read-only for these agents); build: a built copy of the app
const A = args || {}
const REPO = A.repo || '/home/user/epu-'
const SCRATCH = A.scratch
const BUILD = A.build || (REPO + '/epua-app/dist-land')

const HOUSE = [
  'THE PROJECT. ' + REPO + ' is the repository of Epu\'ã, a Paraguayan Guarani course for Spanish speakers: an installable web app for phones (branch epua-design). Read README.md first («What is where», «Build and check», «How the app works»). The screens are project/*.dc.html (boards of a design canvas that the app runs as they are; brief/BRIEF-core.md says how a board is built and what the engine project/gn-course.js gives the screens, brief/BOARDS.md what each board must do). The app around the screens is epua-app/src (gn-app.js: routing, the saved progress and its checks). The lessons are content/ (built into project/gn-course-a1.js by tools/build-course.mjs). The checks are check/flows-test.js, check/platform-test.js, check/sound-test.js and epua-app/check/app-check.js.',
  'YOU CHANGE NOTHING IN THE REPOSITORY. This is a survey. Do not edit, create or delete any file under ' + REPO + ' (no git commands that write, no builds into it). Write your scripts, screenshots and notes only under your scratch folder (named below).',
  'THE APP TO LOOK AT. A build of the current tree is in ' + BUILD + ' (static files; every address is relative). Serve it yourself from your own script on a free port (a small Node http server on 127.0.0.1, port 0) and drive it with Playwright in Chromium: require(\'playwright\') works from any folder, chromium.launch() needs no options. Use an iPhone-sized context (390 x 844, isMobile, hasTouch, deviceScaleFactor 1). On localhost the app has a test hook, read in epua-app/src/gn-app.js (look for «gntest»): ?gntest&screen=Main&level=A1&plan={…}&done={…}&m=[…]&cur=…&now=<ms> and more put any screen in any saved state; check/flows-test.js shows how each state is made and how a learner\'s taps are made (its helpers are worth copying). Saved progress lives in localStorage under the key the flows test names (KEY). Other agents and test suites share this machine (4 CPUs): never run more than one browser script at a time, close browsers you open, and do not run the repository\'s long suites (flows-test, platform-test).',
  'EVIDENCE, NOT IMPRESSIONS. Every finding names where in the code the behaviour comes from (file and the function or the text to search for; line numbers move) and what you saw when you tried it (the state you made, what you tapped, what the screen said: quote the screen\'s words exactly). A thing you did not try, say so. If the app already does the right thing, say that as a finding of rank «leave», so nobody builds it twice.',
  'WHAT THE APP MAY SAY. The interface is Spanish (Paraguayan voseo: «Abrí», «Respondé», «Empezá»); Guarani words on a screen come from the lessons or from the glossary in brief/BRIEF-design.md §6 and are never made up. Any wording you propose is Spanish, short and plain, in the voice the screens already have.',
  'KEEP NOTES AS YOU GO in <scratch>/PROGRESS.md (what you have looked at, what you found, what is left), so that the work survives an interruption. If the file is already there when you start, an earlier run of this task was cut short: read it and go on from where it stopped.',
].join('\n\n')

const OUT = [
  'WHAT TO RETURN. A ranked worklist. For each finding: a short id (B1-1, B2-3 …), its theme, a one-line title, what is so today (with the evidence), why it matters to a learner, the smallest honest change (what the screen would say or do; which files it touches; what must not change), its cost (small: an hour of careful work; medium: half a day; large: more), its risk (what it could break, which saved fields it touches), how a test would prove it (the state, the taps, the words to look for), and a rank: «must» (the app says something untrue, or a learner loses work or time they did not choose to lose), «should» (clearly better, cheap, safe), «could» (nice, or costly for what it gives), «leave» (already right, or not worth it: say why). Be strict with «must». Then: the states you tried, and what you did not look at.',
].join('\n\n')

const GROUPS = {
  B: {
    title: 'honest numbers, exams and the clock',
    brief: [
      'YOUR GROUP: «honest numbers, exams and the clock». Four themes. For each, establish what is actually so today and propose the smallest change that makes the app honest and fair. A1 has 8 units and 5 are written; the other five levels have none written: remember that every time a number speaks of «the level», «the plan» or a date.',
      'B1. HONEST NUMBERS. Every number or promise of time, size or progress the app tells a learner must be true, and must mean what a learner will take it to mean. Walk every screen that states one: the goal screen (minutes a day, the target date, what the plan lays out), the week path (the date chip «faltan N días» / «a tu ritmo», the stamp count, the review row\'s «unos N min», the greeting after days away), the day page, Progreso (every percentage and count, the ñandutí, the areas, the days with study, the next step), the level\'s map, Niveles (how much of each level exists), the exam tab (the mini exam: «20 preguntas», its clock; the level exam: its parts, minutes and pass marks), a week test\'s intro and result, the level exam\'s briefing and its «constancia», the placement check\'s promise of minutes, and the counts of Leer, Escribir and Hablar. For each number: where it comes from, whether it is reckoned from the course and the saved state or written by hand, whether it is right in every state you can make (a fresh learner; mid-week; behind the plan and past its date; all five written units done; the end of the written path; a level with nothing written; a plan of 15, 30 and 45 minutes; a target date nearer than the written content needs, and one further than it), and whether its wording promises what the app cannot deliver (a date by which «A1» is done when three of its units do not exist; a percentage of a level that counts, or silently leaves out, the units that are not written; minutes a day that the day does not take).',
      'B2. EXAMS AND THE CLOCK. The exam-style runner (project/Exam.dc.html: a day\'s exam step, the week test, the mini exam), the level exam (project/LevelExam.dc.html) and the placement check (project/Placement.dc.html) keep time; the review and the reading and listening lessons have timers of their own. Establish exactly what happens today, for each kind of run, when: the app is put aside (the page hidden for 30 seconds, for 5 minutes, for longer than the time left: a call, the lock screen, another app; in Playwright a page can be hidden with CDP Emulation.setFocusEmulationEnabled / Page.setWebLifecycleState or by dispatching visibilitychange with document.visibilityState overridden, and the clock moved with page.clock or by overriding Date.now: say which you used and whether the screen\'s code path was really the one a phone takes); the page is reloaded or the app closed and opened again mid-run (a phone discards a page it has put aside); the phone\'s clock is set back or forward. Is time lost that the learner did not spend? Are answers lost? What does the learner see on return, and is the result that is saved (score, `used`) still true? Then say what is fair for a practice exam on a phone, and propose the smallest design that makes an interruption cost the learner nothing they did not choose: for instance a clock that waits while the app is hidden and says so on return, and a run whose place and answers survive a reload. Name what must stay as it is (the README says an exam-style run is saved when it ends and that a week test or mini exam left part way asks first; the level exam\'s listening part already waits when the app is hidden).',
      'B3. THE PRACTICE\'S PLACE AFTER AN INTERRUPTION. The README says «A lesson left part way opens where it was left» for the words lesson. Find out what is true for each lesson and round: the grammar lesson (Teach, Compare, Drill and its last step, the «Decir» round, then the exam step), the words lesson (sound step, scene, «¿Te acordás?», writing, its exam question), the reading and the listening item, the review day\'s lessons, the review (project/Review.dc.html, a sitting of up to 25 questions), and a round of Leer, Escribir and Hablar. Leave each at every step in each way a phone allows (the screen\'s own arrow or cross, the system\'s back, a reload, the app closed and opened again) and say where the learner lands, what was lost, and whether that is seconds or minutes of work. Read what is saved today for a day (`done[sid]` and its keys: g, ks, kw, k, r, kq, kc, kn, km, say; `doneMore` and LATER in epua-app/src/gn-app.js, PROG and checked() there; the engine\'s save in project/gn-course.js) before you propose a new saved field: a new field costs a migration, a check in checked(), and a line in the flows test\'s FIELDS.',
      'B4. HOW LONG TODAY TAKES. Does a learner know, before starting, how long today\'s three lessons take, and is the «minutes a day» of their plan true of the days as written? Reckon what a day really takes: count, for every written day of the five units, the pages, questions, words to write and the audio\'s length, and put plausible seconds on each kind (say how you chose them; the audio lengths are in the sound manifest sound/A1/manifest.json and the built sound files); compare with the plan\'s 15, 30 and 45 minutes. If an estimate would help, say where it would go on the day page (project/Today.dc.html: the page is full on the days with long titles, see commit fe29d8f, so say what gives way) and how it is reckoned from the content so that it stays true for units that are not written yet. The week path\'s callout (project/Main.dc.html, seat()) has no room for another row: nothing you propose may add one.',
    ].join('\n\n'),
  },
  F: {
    title: 'the week test heard instead of read',
    brief: [
      'YOUR GROUP: «the week test\'s listening questions heard, not read». A week test (and the mini exam drawn from the week tests) has questions of the listening area. Find out, exactly, what a learner gets for them today, and what it would take for them to be heard.',
      'F1. WHAT IS SO TODAY. For every written unit (A1 units 1 to 5: content/a1/parts/uNN-test.json and the assembled content/a1/uNN.json): which week-test items are listening items, what each holds (a script? speakers? a question about it?), and what project/Exam.dc.html shows for them in the week test and in the mini exam (project/ExamTab.dc.html leads to it): is the script printed for the learner to read? Is anything played? Compare with a day\'s listening lesson (project/Listening.dc.html: the answers are shut until the audio has played, a slower version, the transcript afterwards, a line of status that names the speaker, the tag «voz sintética», the stand-in when a clip is missing or the voice is off) and with the level exam\'s listening part (project/LevelExam.dc.html) and the placement check\'s (project/Placement.dc.html).',
      'F2. WHICH CLIPS EXIST. Read sound/VOICE.md «In one screen» and «How to make the clips again», tools/sound-list.mjs (which rows of the course it lists, and which keys a screen can ask for), sound/A1/lista.csv and sound/A1/manifest.json, project/gn-sound-index.js and the player project/gn-sound.js (has(), play(), what a screen is told while a file is on its way). Are the week tests\' listening scripts in the list already (as rows no screen asks for, or not at all)? How many lines and seconds of new audio would the five week tests need, per unit and in all, what would it add to each unit\'s sound file (bytes; the app stores a unit\'s sound ahead for offline use: say what grows), and which lines could not be said (sound/silent.json, the rule for lines the voice must not say)? Could a week test\'s item reuse a recording the days already have?',
      'F3. THE DESIGN. Propose how a listening question is heard inside the exam-style runner: the control and its states (resting, playing, on its way, failed, the voice off: the app has one pattern for these, find it and reuse it), how many times it may be played, what the clock does while the audio plays (another agent is looking at the exam\'s clock and at interruptions: say what you need from the clock, do not redesign it), what the learner sees instead when there is no clip (the script to read, as today, and words that say so), what the result page and the notebook show afterwards (the transcript; the notebook already has a play card for mistakes of listening items: check that it would find these clips), what a learner who cannot hear, or has the voice off, gets (never a question that cannot be answered), and the mini exam, which draws three listening questions from these tests. Say what changes in the content format, if anything (content/ and tools/build-course.mjs check every field), and what the lead must run to make the clips (the voice line is the lead\'s job, not the builder\'s).',
    ].join('\n\n'),
  },
}

const SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          theme: { type: 'string' },
          title: { type: 'string' },
          today: { type: 'string', description: 'what is so today, with the evidence: code reference and what was seen' },
          matters: { type: 'string' },
          change: { type: 'string', description: 'the smallest honest change: what the screen says or does, files touched, what must not change' },
          cost: { type: 'string', enum: ['small', 'medium', 'large'] },
          risk: { type: 'string' },
          test: { type: 'string', description: 'how a check would prove it' },
          rank: { type: 'string', enum: ['must', 'should', 'could', 'leave'] },
        },
        required: ['id', 'theme', 'title', 'today', 'matters', 'change', 'cost', 'risk', 'test', 'rank'],
      },
    },
    tried: { type: 'string' },
    not_looked_at: { type: 'string' },
    notes_file: { type: 'string' },
  },
  required: ['summary', 'findings', 'tried', 'not_looked_at'],
}

phase('Survey')
const which = (A.only && A.only.length ? A.only : Object.keys(GROUPS)).filter((g) => GROUPS[g])
const results = await parallel(which.map((g) => () => {
  const G = GROUPS[g]
  const scratch = SCRATCH + '/explore-' + g
  const prompt = [
    'You are surveying an app before anything is built: group ' + g + ', «' + G.title + '».',
    HOUSE,
    'YOUR SCRATCH FOLDER: ' + scratch + ' (create it).',
    G.brief,
    OUT,
  ].join('\n\n')
  return agent(prompt, { label: 'survey:' + g, phase: 'Survey', schema: SCHEMA }).then((r) => ({ group: g, title: G.title, result: r }))
}))
return results.filter(Boolean)
