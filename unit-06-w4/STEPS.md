# Placing a unit's questions on its pages (the list of check/flows-test.js, part W4)

A written unit with no question in the list PAGES of check/flows-test.js fails the flows test (W4). Before a unit
lands, in the worktree that holds it (NN = the unit, two digits):

1. `node <kit>/unit-06-w4/dump.js content/a1/uNN.json $SPR/unit-NN/w4/blind`
   `node <kit>/unit-06-w4/make-args.js $SPR/unit-NN/w4 N`      (moves key.json out of the readers' folder)
2. Workflow { scriptPath: "$SPR/wf/place-unit-2.js", args: <the content of $SPR/unit-NN/w4/args.json> }
   (two blind readers, then a judge for the questions on which the readers and the lessons do not all agree;
   unit 6: 3 agents, 392 k subagent tokens, 21 minutes)
3. Read its table (journal.jsonl of the run has each agent's result). Where both readers and the judge name another
   page than the lesson, read the question and the two pages yourself against brief/CONTENT-BRIEF.md («point»), and
   change "point" in content/a1/parts/uNN-dN.json (a page of another day is named by its whole id). Then
   `node tools/assemble-unit.mjs a1 N && node tools/build-course.mjs && node tools/build-course.mjs --check &&
   node tools/sound-list.mjs A1` (the sound list must be what it was).
4. Add the unit's questions to PAGES (those on which the readers agree, which the lessons now name), with a comment
   that says who read them, when, and what moved; update README («A place to look things up», and how the unit was
   written). Unit 6's entries were written by the script in the lead's turn of 22 December (python: table.json →
   lines of 'id': 'page', grouped review day, week test, days).
5. `ONLY=W node ../check/flows-test.js <built folder>` from epua-app/ (four minutes) before the whole suites.
