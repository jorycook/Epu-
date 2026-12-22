export const meta = {
  name: 'update-from-live-builds-3',
  description: 'Test the update from the seven builds that really went live (4 to 17 Nov) to the build about to be published: saved progress read whole, the offline copy replaced, an old tab left open; then an independent re-run of every finding and a look for what was not tried',
  phases: [
    { title: 'Test', detail: 'one tester: a learner made in each old build by taps, then the new build at the same address through the real service worker' },
    { title: 'Verify', detail: 'one verifier: each finding run again and refuted or confirmed, and what the tester did not try' },
  ],
}

const A = args || {}
const REPO = A.repo
const SCRATCH = A.scratch
const DIST = A.dist
const PORTS = A.ports || '8951 to 8959'
const WORK = SCRATCH + '/live'
const CPU = A.cpu == null ? '3' : String(A.cpu)
const SHARED = A.shared !== false
const MIN_TEST = String(A.minutesTest || 120)
const MIN_VERIFY = String(A.minutesVerify || 90)

const BUILDS = [
  'f8b610e  sw VERSION 0023d94a7e  live 4 Nov to 8 Nov',
  '322ec06  sw VERSION 6921b49bee  live 8 Nov to 10 Nov',
  'a55427c  sw VERSION 3d02b1e85c  live 10 Nov, 04:29 to 12:32 UTC',
  'b15a8cb  sw VERSION cd02b5f64f  live 10 Nov, 12:32 to 14:52 UTC',
  'd0aaaa3  sw VERSION dded30a2dc  live 10 Nov to 17 Nov (the longest: seven days)',
  '2d31297  sw VERSION 1d792818a7  live 17 Nov, 17:24 to 19:50 UTC',
  '4f8da7e  sw VERSION 4825426a30  live 17 Nov 19:50 to 18 Nov 18:39 UTC (the last one)',
].join('\n')

const FACTS = [
  'THE APP. Epu\'ã teaches Guarani to Spanish speakers on a phone: a web app served as static files (the built site is docs/ of the repository ' + REPO + ', branch epua-design; its source is epua-app/ and project/). It keeps a learner\'s progress in localStorage under the key «epua.v1:» followed by the folder\'s path (at a server\'s root: «epua.v1:/»), and stores an offline copy of itself through a service worker (sw.js: one cache named «epua:<path>:<VERSION>»; on localhost the page registers the worker only when the address carries «?sw»; with «?gntest» in the address the app saves nothing, so never use that for this work). «window.__gnBuild» names the build a page runs; the screen shown is the element «#gn-stage > .sc-host» (attribute data-sc-name, and the same on a nested .sc-host). README.md and epua-app/README.md say how saved progress works today: a save has a form number (v), today\'s build writes form 2 with the measure of its course and a mark, reads form 1 whole, writes only when something saved changes (never by merely opening), and keeps off a save it cannot understand.',
  '',
  'WHAT WAS FOUND. GitHub\'s list of deployments shows that the site (GitHub Pages) was deployed from this branch at every push from 4 Nov to 17 Nov, and that on 18 Nov its source was switched to another branch that holds no site. Nothing built after 17 Nov has reached a phone. The repository\'s checks, though, take six LATER builds for «the builds published before» (FORM1 in check/flows-test.js: 8a9117c, 872e705, f9d98cc, bbaeee0, bd85b6d, 17cee10) and have never run the builds a phone can really hold. Those are seven (commit, the VERSION in its docs/sw.js, when it was live):',
  BUILDS,
  'docs/ of each commit is that build. Each commit also holds the checks of its day (epua-app/check/app-check.js and check/flows-test.js as they were), which show how THAT build is opened and tapped: the first-run screens, the names of its buttons, the shape of its saved state. The builds up to d0aaaa3 have a small shell that reads any save field by field and has no notion of a save from a later build; 2d31297 and 4f8da7e have the larger shell that keeps off a save whose form number is higher than its own.',
  '',
  'WHAT IS ALREADY SET UP AND KNOWN (the lead unpacked and read the seven builds on 22 December; check whatever you come to rely on). The seven builds are unpacked, untouched, in ' + WORK + '/builds/<commit>/ (index.html, sw.js, assets/…): read them, serve them, never change them (copy one if you need a variant). Each commit\'s own checks and sources are in ' + WORK + '/checks/<commit>/: check_flows-test.js, check_platform-test.js, epua-app_check_app-check.js, epua-app_src_gn-app.js (the shell\'s source, with its comments), epua-app_src_sw.js and README.md, as they were at that commit. Read from f8b610e, d0aaaa3 and 4f8da7e:',
  ' - Three shells in all. f8b610e has its own (assets/gn-app.js of 37,858 bytes; a small sw.js that stores every file at install; no sound files). 322ec06, a55427c, b15a8cb and d0aaaa3 share ONE shell, byte for byte (38,449 bytes; sw.js alike but for the version; one sound file): they differ in the course, the engine (assets/gn-course.js) and the screens. 2d31297 and 4f8da7e have the larger shell (80,895 and 82,119 bytes; eight sound files, stored only as needed). None has a 404.html.',
  ' - All seven keep the save under the same key and write it as the text «{"v":1» followed by their fields in a fixed order. The fields up to d0aaaa3: started, level, plans, plan, cur, done, tests, exams, mistakes, tp, set, placement, typed, profile, exposure. 2d31297 and 4f8da7e add seen, seenLate, voice, which is the list of fields the new build has too (what form 2 adds is in README.md, «Saved progress»). What is INSIDE each field (a day\'s steps in done, an entry of mistakes and its dates, a plan, exposure, typed, profile) is what nobody has compared: it is the heart of head 2.',
  ' - In all seven the first change after opening rewrites the save in that build\'s own form, whatever was stored (their shells have a flag for it), and two tabs of the same build add their changes to each other\'s save.',
  ' - All seven register the service worker under the same condition as today (https, or localhost with «?sw» in the address) and hand over the same way as the new build: sw.js calls skipWaiting() at the end of install and clients.claim() in activate and deletes the other caches of its prefix; the page, when the worker in charge changes, restarts itself only at a quiet moment (on the week path or the goal screen; just after opening only if nothing was touched yet; later at the next return to the week path, and not if it cannot save), and it asks for a newer worker each time the page becomes visible again.',
  '',
  'THE BUILD ABOUT TO BE PUBLISHED is the folder ' + DIST + ' (form 2). Read it, serve it, never change it. When the owner switches the site back, a phone that used the app between 4 and 18 Nov meets this build at the same address: with the old build\'s offline copy still stored and its service worker in control (a Home Screen app, or a Safari tab), or with nothing stored but the saved progress.',
].join('\n')

const RULES = [
  'RULES.',
  '- Change nothing in ' + REPO + ' (no file, no commit, no branch) and nothing in ' + DIST + '. Everything you write goes under ' + WORK + ' (it exists; keep scripts in ' + WORK + '/scripts and outputs in ' + WORK + '/out; ' + WORK + '/builds and ' + WORK + '/checks are read-only). Keep a running file of notes, ' + WORK + '/NOTES.md, updated after every step that taught you something, so that the work can be taken up by someone else if you are cut off.',
  '- Playwright is installed («require(\'playwright\')» works from any folder; chromium.launch() needs no options; do not install anything). Chromium stands in for a phone: use a 390 x 844 viewport and an iPhone user agent where the app looks at it. What only a real iPhone does (Safari\'s seven-day limit on stored data, the separate storage of a Home Screen app, its own service worker timing) cannot be tested here: say so, do not guess.',
  '- Serve the builds yourself: one small node server on one port of ' + PORTS + ', whose folder you can switch from an old build to the new one between two page loads, so that both are «the same address» to the browser. Serve the way GitHub Pages does: unknown paths answer 404 with the folder\'s 404.html when there is one, and every file carries «Cache-Control: max-age=600»; run the update once more with «no-cache» only to tell a caching fault from another. One browser context per learner, kept open across the switch (its stored data and service worker are the phone).',
  '- A learner is made by taps in the OLD build, the way a person would: the first-run screens, then real study (at least one whole day sealed, answers right and wrong so the notebook has entries, a second day begun, a week test taken where that build lets you reach it quickly; use that commit\'s own checks to learn the taps). Never write a save by hand for this: the point is what those builds really wrote. A richer learner than taps can make in reasonable time (several weeks done) may be made in addition by putting a state on the phone and letting the OLD build read it and save it again after a real change, but say which results rest on which kind of learner.',
  SHARED
    ? '- THIS MACHINE IS SHARED (4 CPUs): a timed suite of someone else runs beside you on the other processors. Start every command that runs node, a server or a browser with «taskset -c ' + CPU + ' » (so: «taskset -c ' + CPU + ' node script.js»; the browsers a script launches inherit it), one browser at a time, close what you open, generous timeouts (a wait that fails once is tried again before it counts, since one processor is slow), and never run the repository\'s long suites (check/flows-test.js, check/platform-test.js, epua-app/check/app-check.js).'
    : '- THE MACHINE (4 CPUs) is yours for this work, and nobody else\'s browser runs beside you: still one browser at a time, close what you open (look for stray chrome processes of your own before you start a script, and stop only those you started), and never run the repository\'s long suites (check/flows-test.js, check/platform-test.js, epua-app/check/app-check.js).',
  '- THE SERVICE WORKER UNDER PLAYWRIGHT IS NOT A PHONE\'S. Playwright attaches a debugger to every service worker, and Chromium hands over differently then. Found on 22 December with the app\'s own update check: when a newer worker finishes installing at the very moment a page is loading through the old one, the newer worker can be left «installed» (waiting) until the page goes, the page stays on the old build, and a reload in that state hangs for 30 seconds or more. It happened about one time in eight under Playwright and in none of 29 such rounds in a Chromium started by hand with a DevTools session on the page alone (' + SCRATCH + '/land/L/update-raw.js does that: it spawns the binary with --remote-debugging-port, connects a WebSocket to the page target only and drives the page with Runtime.evaluate; ' + SCRATCH + '/land/L/update-probe-2.js is the Playwright probe that shows the fault, and epua-app/check/app-check.js, at «a newer build found just as the app opens», says it in a comment). The moment arises when you switch the folder and reload at once: every page looks for a newer worker about 1.7 seconds after it opens (your server sees a request for sw.js), and a look that is still pending when you switch is answered with the newer worker just as your reload starts. So: (a) after every opening, wait until your server has answered that request for sw.js before you switch the folder or build anything; (b) a newer worker left waiting, a reload that hangs, or a page that stays on the old build after the switch is NOT a finding until you have seen it in a hand-started Chromium with no debugger on its workers; for head 3, say for each result which of the two browsers it rests on, and run the timing of the hand-over (how many openings, how many seconds) in the hand-started one for at least the builds d0aaaa3 and 4f8da7e. Start that Chromium with «--disable-background-networking --disable-component-update --disable-sync --no-first-run» so it asks the network for nothing of its own.',
  '- WAITING COSTS. Never sleep longer than 270 seconds in one command and never run a foreground command that takes five minutes or more: after five minutes of silence everything you have read is read in again at full price. Scripts for one build should run in a minute or two; run them one build at a time.',
  '- A test never quotes the name of a person of the course\'s lessons; it reads names, titles and counts from the course (window.gnCourse on the page).',
  '- Report what you saw, not what you expect: every claim in your result names the script and the output file that show it. A finding is something a learner loses, is told wrongly, or cannot get past; it comes with a script under ' + WORK + '/scripts that exits 1 while the fault is there and would exit 0 once it is gone, and with the build(s) it happens from. What is merely different from today\'s build but harms no one is listed apart.',
].join('\n')

const ASK = [
  'WHAT TO ESTABLISH, for each of the seven builds (all seven; where two builds behave alike, show it rather than assume it):',
  ' 1. Opening. On the old learner\'s phone the new build opens on the week path (never an error page, a blank screen, a logic error box, a console error or a page error), with the offline copy stored or without.',
  ' 2. Nothing lost. Hold what the OLD build showed and stored for that learner (the week path, the days done and their steps, the day sealed, test results, the notebook\'s entries and their due dates, the plan and its dates, the goal\'s answers, the level, the days with study, the voice setting, whatever else that build kept) against what the NEW build shows on its screens and, after the learner\'s first change, stores. List every field or key of the old save that the new build drops, renames or reads differently, and for each say what the learner sees of it (a number that changed, a day no longer marked, a plan gone) or that nothing is seen. The new build writes nothing by being opened: show that the stored text is to the letter what the old build left until the first change, and that the first change writes form 2 whole.',
  ' 3. The offline copy. With the old build\'s service worker in control, the folder switched to the new build: after how many openings (reloads, or the app closed and opened) and how many seconds does the page run the new build; is the old cache removed and exactly one cache left; does the app then open offline, and a lesson with it; is there any moment when an old page runs with new files or a new page with old ones (look at what each page loaded and from where); what does a learner see meanwhile (a notice, a restart in the middle of something). Do this with the warm HTTP cache of the old visit and max-age=600 as Pages serves it.',
  ' 4. An old tab left open. The old build still open in one tab, the new build opened in a second tab at the same address and used (a change saved). Then the old tab is used again (a tap that saves). What does each tab do and say, what is stored at the end, and what did the learner lose? The builds up to d0aaaa3 cannot know of a later save, so the question there is what the NEW build does when its save is written over by them, and whether the learner is told the truth. And the reverse order: the new build opened first and used, then a page of the old build opened anew (as the old service worker would serve it once more).',
  ' 5. The progress code. Each old build could copy the progress as a code (window.gnApp.exportProgress() and its screen): does the new build take a code made by each old build, whole; and what does each old build do with a code made by the new build.',
  ' 6. From the Home Screen: the same opening with navigator.standalone true (an addInitScript before the first page), where the old build shows its app and not the install page.',
  'Then anything else about this update that you find could go wrong while doing the above. Time-box yourself by the clock (read «date -u» when you start and after each build): the seven builds come first, breadth before depth, heads 1 to 3 on all seven before heads 4 to 6 on any (heads 4 to 6 depend on the shell: one build of each of the three shells is enough for them, d0aaaa3 and 4f8da7e first, and say which builds each result was run on); after about ' + MIN_TEST + ' minutes of work finish the build you are on, and say what is still not tried.',
].join('\n')

const FOUND = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    per_build: { type: 'array', items: { type: 'object', properties: {
      commit: { type: 'string' }, learner: { type: 'string' }, opens: { type: 'string' }, kept: { type: 'string' }, dropped_or_changed: { type: 'string' },
      offline_copy: { type: 'string' }, old_tab: { type: 'string' }, code: { type: 'string' }, home_screen: { type: 'string' },
    }, required: ['commit', 'learner', 'opens', 'kept', 'dropped_or_changed', 'offline_copy', 'old_tab', 'code', 'home_screen'] } },
    findings: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] }, builds: { type: 'string' }, what_the_learner_meets: { type: 'string' },
      cause: { type: 'string' }, script: { type: 'string' }, output: { type: 'string' }, could_the_new_build_help: { type: 'string' },
    }, required: ['id', 'severity', 'builds', 'what_the_learner_meets', 'cause', 'script', 'output', 'could_the_new_build_help'] } },
    differences_without_harm: { type: 'array', items: { type: 'string' } },
    not_tested: { type: 'array', items: { type: 'string' } },
    notes_file: { type: 'string' },
  },
  required: ['summary', 'per_build', 'findings', 'differences_without_harm', 'not_tested', 'notes_file'],
}

const VERDICTS = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    verdicts: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, verdict: { type: 'string', enum: ['confirmed', 'refuted', 'confirmed in part', 'could not run'] }, what_i_ran: { type: 'string' }, what_i_saw: { type: 'string' }, severity_as_i_see_it: { type: 'string' },
    }, required: ['id', 'verdict', 'what_i_ran', 'what_i_saw', 'severity_as_i_see_it'] } },
    claims_checked: { type: 'array', items: { type: 'object', properties: { claim: { type: 'string' }, holds: { type: 'boolean' }, how: { type: 'string' } }, required: ['claim', 'holds', 'how'] } },
    new_findings: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] }, builds: { type: 'string' }, what_the_learner_meets: { type: 'string' }, cause: { type: 'string' }, script: { type: 'string' }, output: { type: 'string' },
    }, required: ['id', 'severity', 'builds', 'what_the_learner_meets', 'cause', 'script', 'output'] } },
    not_tried_by_anyone: { type: 'array', items: { type: 'string' } },
  },
  required: ['summary', 'verdicts', 'claims_checked', 'new_findings', 'not_tried_by_anyone'],
}

phase('Test')
const found = await agent([
  'You are testing one thing: what happens on a phone that used an OLD build of an app when it meets the NEW build at the same address. You change no code; you find out and report, with scripts that show it.',
  '', FACTS, '', RULES, '', ASK, '',
  'RETURN, for each build, what you established under each of the six heads (with the kind of learner it rests on), then the findings (each with its script and output), what differs without harm, what you could not test, and the path of your notes file.',
].join('\n'), { label: 'test: the seven live builds', phase: 'Test', schema: FOUND })

if (!found) return { found: null, verified: null }
log('Tester: ' + found.findings.length + ' finding(s) from the seven builds; ' + found.not_tested.length + ' thing(s) not tested')

phase('Verify')
const verified = await agent([
  'Another tester has just examined what happens on a phone that used an OLD build of an app when it meets the NEW build at the same address. You did not see their work being done and you owe them nothing: your job is to find out which of their claims are true. Assume each finding is wrong until your own run shows it, and assume each «all is well» is untested until you have seen its evidence or made your own.',
  '', FACTS, '', RULES.replace(WORK + '/NOTES.md', WORK + '/VERIFY-NOTES.md').split(WORK + '/scripts').join(WORK + '/verify').replace('outputs in ' + WORK + '/out', 'outputs in ' + WORK + '/verify/out'), '',
  'THE TESTER\'S RESULT (their scripts are under ' + WORK + '/scripts, their outputs under ' + WORK + '/out, their notes in ' + WORK + '/NOTES.md; read their scripts before trusting an output):',
  JSON.stringify(found),
  '',
  'WHAT TO DO.',
  ' 1. Every finding: read its script (does it test what the finding says, on a learner made by the old build itself, or does it fail for a reason of its own: a wait too short, a tap that missed, a state written by hand?), run it, and give a verdict with what you ran and saw. Where you confirm, say how grave it is for a learner in your own judgment.',
  ' 2. The claims that all is well: pick the ones a learner depends on most (the new build opens on every old save; nothing of the progress is lost; the offline copy is replaced and the app opens offline after; the new build never writes by being opened) and check each on at least three of the seven builds with a script of your own that does not reuse the tester\'s helpers, on a learner you make yourself by taps in the old build. Say for each claim whether it holds and how you know.',
  ' 3. What was not tried: read the tester\'s list of what they could not test and their per-build notes, think about what else can go wrong in this update (a phone that was in the middle of a lesson, a test or the level exam when it last closed the old build; a save made by one old build and then used by a later old build before the new one; a learner at a level above A1 if those builds allowed one; storage full or refused; two old tabs; the page opened at a deep address or with a query; the offline copy half stored), choose the three most likely to hurt a learner, and try them. A fault you find comes with a script that exits 1 while it is there. Time-box yourself by the clock («date -u»): about ' + MIN_VERIFY + ' minutes in all, the findings first.',
  'RETURN a verdict for each finding, the claims you checked, your own findings, and what nobody has tried.',
].join('\n'), { label: 'verify: every finding and the claims of «all is well»', phase: 'Verify', schema: VERDICTS })

return { found, verified }
