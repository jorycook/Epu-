export const meta = {
  name: 'verify-old-page-repair',
  description: 'Two independent adversarial checks of the repair that keeps an old page from undoing the new build\'s saved progress: a tester with the real November builds, and a reader of the change',
  phases: [
    { title: 'Verify', detail: 'tester (real old builds, by taps) and reader (the code change) in parallel' },
  ],
}

const SPR = '/tmp/claude-0/s/063964463969/scratchpad'
const REPO = '/home/user/epu-'
const HEAD = 'c56a51a'

const SCHEMA = {
  type: 'object',
  properties: {
    claims: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          verdict: { type: 'string', enum: ['holds', 'refuted', 'partly', 'not tried'] },
          evidence: { type: 'string' },
        },
        required: ['id', 'verdict', 'evidence'],
      },
    },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          what: { type: 'string' },
          steps: { type: 'string' },
          reproduce: { type: 'string' },
          confidence: { type: 'string', enum: ['seen', 'likely', 'suspected'] },
        },
        required: ['title', 'severity', 'what', 'steps', 'reproduce', 'confidence'],
      },
    },
    notTried: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string' },
  },
  required: ['claims', 'findings', 'notTried'],
}

const BACKGROUND = `
THE APP. "Epu'ã" is a small static web app (a Guarani course for Spanish speakers; the interface is in Spanish). Repository ${REPO}, branch epua-design, commit ${HEAD}. A learner's progress is one JSON text in localStorage under the key 'epua.v1:' + the folder path of the site ('epua.v1:/' at a server root). The app shell is epua-app/src/gn-app.js (one file, about 2,200 lines); the screens come from project/*.dc.html through epua-app/build.mjs, which writes a complete static site into a folder.

THE FAULT THAT WAS REPAIRED. Seven builds were served to phones in November 2026. Each is a complete static site in ${SPR}/live/builds/<commit>: f8b610e, 322ec06, a55427c, b15a8cb, d0aaaa3 (call these five "blind") and 2d31297, 4f8da7e. All seven write the save in "form 1" ({"v":1,...}); the current build writes "form 2" ({"v":2,"course":{"A1":42},"born":<mark>,...}). A page of a blind build that is still open (they stay old while they are in a lesson or on the Cuaderno / Examen / Progreso screens) writes form 1 over whatever is stored: once by itself about 10 ms after it first hears another tab's save, and again at every change of its own (its remember() re-reads what is stored at that moment and adds its change to it, but keeps only the fields and the steps it knows). Before the repair everything form 1 cannot hold was lost without a word (the voice switch \`voice\`, the days with study \`seen\`/\`seenLate\`, the «lo usé» log \`used\`, a test left under way \`runs\`, \`sealed\`, the later steps of a day in \`done\` (kq, kc, kn, km), a mini exam's result in \`tests\`, notebook entries \`mistakes\` on questions the old course lacks, \`plan.from\`), and the new build's tab, finding form 1 where it had written form 2, took it for another progress and was thrown back to the week path. 2d31297 and 4f8da7e keep off a save of a higher form when they study.

THE REPAIR (commit ${HEAD}; see: git -C ${REPO} show ${HEAD} --stat, and the diff of epua-app/src, epua-app/build.mjs, check/flows-test.js, README.md; in gn-app.js search for "a save an older build wrote over this build's").
1. The new build stores its save twice: under KEY and, the same text, under KEY + '.copy' (function put). A stored save of a lower form that "goes on" from the copy (goesOn: both are started; no step g/ks/kw/k/r of any day and no week test of the copy is missing in it) is read "made whole" from the copy (wholeAgain, raise) wherever the build reads a save: at opening (start), when another tab's save is heard (heard), at its own next save (remember), before an action (takes), for a progress code (holding), and for the way back of an erase or a paste (keptNow). Nothing is written when such a save is merely read or heard: the stored text stays form 1 until the new build's next change, which stores the whole in form 2 and the copy with it. The week path then shows a notice «Una versión vieja guardó tu progreso · Acá no se perdió nada. Si la tenés abierta en otra pestaña, cerrala.» (kit.older, epua-app/src/Shell.dc.html). A lower-form save that does not go on from the copy (a code with less done, pasted in an old page) is "another progress": the new build's tab ends where it stands and opens again on what is stored, as before the repair.
2. The storage listener now acts on what is stored at that moment (stored()) instead of the event's newValue.
3. index.html carries data-gn-doc="<hash of the page as built>" and gn-app.js carries the same hash (DOC); a page that does not carry the script's mark (the old build's page with the new build's scripts, which a browser can produce at the instant the newer service worker takes charge) is reloaded once (sessionStorage 'epua.v1:/.doc' remembers that it was asked for).
Known and accepted (do not report these as findings): the stored text stays form 1 until the new build's next change; a copy with no step and no week test done is "gone on from" by any started save; what an old page itself shows cannot be changed; an old build answers a new build's progress code with «Ese código no sirve…»; a real iPhone cannot be tried here.

THE BUILD TO TEST: ${REPO}/epua-app/dist-land (a static site built from ${HEAD}; build label «Epu'ã 0.1 · 2026-12-22 · f9edcd», version f9edcd4529). The build before the repair, for comparison: ${REPO}/docs (version e94f449159).

RULES. Change nothing in ${REPO}: no edits, no commits, no build into its folders (if you need another build, give build.mjs an output folder of your own: cd ${REPO}/epua-app && EPUA_OUT=<absolute folder of yours> EPUA_DOCS= EPUA_BUILD_DATE=2026-12-22 node build.mjs). Start no sub-agent and no workflow. Contact no outside service. Never run a foreground command for five minutes or more (split long runs; sleep 270 at most). Stop only processes you started. Do not fix the app: find out, prove, report.`

const TESTER = `You are an independent tester. Try to BREAK a repair in a web app by using the real old builds, tap by tap. Your folder for everything you write: ${SPR}/f1v (scripts, outputs, notes). Keep a running file ${SPR}/f1v/NOTES.md (what you tried, what you saw, with the commands), written as you go, so that nothing is lost if you are cut short.
${BACKGROUND}

TOOLS YOU MAY COPY INTO YOUR FOLDER (scratch scripts of the people who wrote the repair: read them first, trust nothing in them): ${SPR}/f1/t/lib.js (a static server that serves a folder as GitHub Pages does and can switch folder between page loads; a 390x844 phone in Chromium through require('playwright'), which is preinstalled: chromium.launch() needs no options; taps by text; a learner made by taps in an old build; env EPUA_NEW = folder of the new build, EPUA_OUT, EPUA_PHONES, PORT), ${SPR}/f1/t/tabs2.js (an old page and a new tab used in turn), ${SPR}/f1/t/vf1.js (a week test under way), ${SPR}/f1/t/make-phone.js; how they are run: ${SPR}/f1/run-all.sh. Browser profiles that already hold a learner made by taps in each old build: ${SPR}/live/phones/<commit>/profile (bound to http://localhost:8951; copy a profile before you use it, never use the original). The notes of the first check that found the fault: ${SPR}/live/found.md and ${SPR}/live/verified.md. The repository's own check of the repair: steps R27 and R28 in ${REPO}/check/flows-test.js (one step: cd ${REPO}/epua-app && ONLY=R STEPS=R27 FLOWS_NOWAIT=1 node ../check/flows-test.js dist-land). Ports that are yours: 8951 and 8961 to 8965.

WHAT TO TRY TO REFUTE, in this order of importance. For each claim say holds / refuted / partly / not tried, with the script, the command and the output that show it.
C1 NOTHING IS LOST. With a page of a blind build left open (try d0aaaa3 and f8b610e at least; in a lesson, on Progreso, on Cuaderno) and one or two tabs of the new build, in any order of saves you can think of, the learner's progress as the new build holds it at the end lacks nothing that either side did: the steps of a day (also the later ones only the new build has: the practice rounds, words written), a week test's result, a mini exam's result, notebook entries (also on questions of units 5 and 6, which the old builds' courses lack), words typed, the «lo usé» log (a place marked on both sides in one week counts once), the voice switch, the days with study, a week test or a mini exam left under way with its clock, a part of the level exam.
C2 NO TAB IS THROWN OUT, NOTHING IS WRITTEN BY LOOKING. No tab of the new build is taken out of where it stands (a lesson, a week test under way, an open sheet) by an ordinary save of the old page. And the new build writes nothing merely because it was opened, shown again or heard another tab's save: the text under the key is the same before and after the app is opened on a save an old page wrote and its four tabs are visited.
C3 ANOTHER PROGRESS IS STILL ANOTHER PROGRESS. A progress code with LESS done, pasted in the old page (Progreso has «Pegar un progreso» in the old builds), ends the new build's tab, which opens again on the pasted progress, without the «versión vieja» notice. And in the NEW build, while what is stored is a form-1 save that an old page wrote: erase everything, then «Deshacer»; paste a code, then «Deshacer»: each leads back to the whole progress, stored in form 2, nothing missing.
C4 THE NOTICE. «Una versión vieja guardó tu progreso» appears on the week path when, and only when, this tab read a save that an old page wrote over (also when the app is opened on one); it can be closed; it covers no control; it is not there at the next opening once the new build has saved again; it is not shown after a paste of another progress.
C5 A DAMAGED SAFETY COPY DOES NO HARM. 'epua.v1:/.copy' missing, not JSON, holding another learner's progress, or impossible to store (fill localStorage until setItem throws): no crash, the save itself is still written and read. Say exactly what the learner then has. (This is the one claim where you may write storage by hand; say where you did.)
C6 THE PAGE MARK. (a) The ordinary update from d0aaaa3 and from f8b610e, with their real service workers (lib.js serves '?sw'), still takes one opening and the same number of page loads as with ${REPO}/docs as the new build (which has no mark): no extra reload in an ordinary opening or update. (b) The old page with the new scripts (answer the first navigation only with the old build's index.html) is loaded once more and the app then runs whole: a clip plays, no «Este audio todavía no está grabado». (c) When the old page keeps coming, exactly one extra load, then the app starts.
C7 TWO TABS OF THE NEW BUILD ALONE still work as before the repair (no old page): what one saves the other takes; an erase in one ends the other; fast alternating saves lose nothing; a tab hidden and shown again catches up. Compare with ${REPO}/docs where in doubt.

HOW TO WORK
- Real pages, real taps: make every learner by tapping through the real old or new page. Never write a save by hand, except for C5.
- Judge by what the learner has: the new build's progress code (window.gnApp.exportProgress() gives 'EPUA1:' + base64 of the save as JSON), what the new build stores at its next change, and what its screens say. Do not judge by the stored text right after an old page wrote: it stays form 1 by design until the new build's next change.
- Be adversarial about order and timing: saves a few milliseconds apart, an old page that goes on through a whole lesson, two new tabs and one old page, the new tab hidden and shown (visibilitychange), reloads between steps, the app closed and opened while only the old page is alive, «Deshacer» after every erase and paste on either side.
- One browser job at a time. Time: about 50 minutes of work in all; breadth before polish; C1, C2, C3 first. When time is up, stop and list what you did not try.

RETURN the structured result: every claim with its verdict and evidence; every finding (what the learner loses or is wrongly told, the exact steps, the script path and command that reproduce it, severity, and whether you saw it or only suspect it); what you did not try.`

const READER = `You are an independent reviewer of one code change. Find faults in it by reading and reasoning; you run no browser (another tester is timing browsers on this machine right now). You may run small pure node snippets. Your folder for everything you write: ${SPR}/f1r. Keep a running file ${SPR}/f1r/NOTES.md as you go. Where you suspect a fault that only a browser can show, write a reproduction script for someone else to run (Playwright is installed: require('playwright'); the built site to serve is ${REPO}/epua-app/dist-land) and say exactly what output would confirm the fault; do not run it.
${BACKGROUND}

WHAT TO READ. The whole save machinery of ${REPO}/epua-app/src/gn-app.js, not only the diff: from SAVE_V to the end of the kit (window.gnApp), about lines 120 to 1400: load, formOf, fromLater, markOf, extrasOf, checked and every *Ok reader, textOf, fieldTexts, start, replay, put, copied, keptNow, goesOn, raise, wholeAgain, gone, replaced, takes, reopen, remember, said, forget, heard, the storage listener, look, catchUp, holding, exportProgress, importProgress, undoPaste, erase, takeOver, and the page-mark guard at the top (DOC). Then epua-app/src/Shell.dc.html (the notices), epua-app/build.mjs (PAGE, DOC), check/flows-test.js steps R26, R27, R28 and the helpers they use, and the README paragraphs the commit changed. The shells of the old builds, for what they really write: ${SPR}/live/checks/<commit>/epua-app_src_gn-app.js (f8b610e, d0aaaa3, 4f8da7e and the others); their engines: ${SPR}/live/builds/<commit>/assets/gn-course.js. Today's engine: ${REPO}/project/gn-course.js (C.addTyped, C.usedLog, C.miss, C.reviewed, the session handlers).

WHAT TO LOOK FOR (say for each: holds / refuted / partly / not tried, with file and line and the reasoning)
R1 THE TAB'S STATE MACHINE. lastSaved, formAt, born, extras, newer, sent, held, older, later, stuck, before, ended, acted: are they left consistent by every path (start, heard, remember, takes, replaced, reopen, look, catchUp, importProgress, undoPaste, erase, takeOver, forget) for every combination of what is stored (nothing; form 1 that goes on from the copy; form 1 that does not; form 2 with the same mark; form 2 with another mark; a later build's save) and of the copy (none; the same progress; a stale one of another progress; a later build's; not JSON)? Look for a path where a tab writes over something it should not, ends when it should not, fails to end when it should, or loses a field.
R2 raise(), FIELD BY FIELD, against what each of the three old shells really writes (f8b610e alone; 322ec06 = a55427c = b15a8cb = d0aaaa3; 2d31297 = 4f8da7e with more fields): is anything the old page did dropped, anything it could not hold not put back, anything counted twice, anything brought back that the learner had taken away?
R3 goesOn(): a save that it wrongly takes for the same progress, or wrongly for another one (think of what an old page can really write: its readers' caps, sessions it does not know, a result it re-took, a level picked, a code pasted).
R4 THE WRITES. Does every write and removal of the save go through put()? Can KEY hold a form-2 text while the copy holds something else? What happens when setItem throws at the save, at the copy? Is anything now written when the app is only opened or looked at?
R5 THE STORAGE LISTENER now reads stored(): a regression for two tabs of this build (an event that used to be acted on and no longer is, or the reverse; a removal; a tab that has ended)?
R6 THE NOTICE: when is kit.older true and false; its place among the shell's notices; can it stay for ever, or show for a progress it is not about?
R7 THE PAGE MARK: can it loop, fire in an ordinary opening or update, break the test hooks (?gntest), or run after something was already read or written? Is the hash the build writes into both files really the same and stable (build.mjs)?
R8 THE CHECKS R27 and R28: do they prove what their sentences say? Would they pass without the repair? Anything fragile (a wait, a selector, a date)?
R9 THE README paragraphs of the commit against the code: any sentence that is not true.

Time: about 25 minutes of work. Depth before breadth: R1 to R4 first.

RETURN the structured result: every point R1 to R9 with its verdict and evidence; every finding (the scenario in concrete steps, what the learner loses or is wrongly told, file and line, the reproduction script you wrote if any and what output would confirm it, severity, and how sure you are); what you did not look at.`

phase('Verify')
const out = await parallel([
  () => agent(TESTER, { label: 'tester: the real November builds, by taps', phase: 'Verify', schema: SCHEMA }),
  () => agent(READER, { label: 'reader: the change itself', phase: 'Verify', schema: SCHEMA }),
])
return { tester: out[0], reader: out[1] }
