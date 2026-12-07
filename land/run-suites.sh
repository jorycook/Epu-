#!/bin/bash
# The landing pass: every suite on epua-app/dist-land, in two streams. Logs in $S; one line per suite in all.log.
S=/tmp/claude-0/s/063964463969/scratchpad/land/suites
cd /home/user/epu-/epua-app || exit 2
: > $S/all.log
date -u >> $S/all.log
git -C /home/user/epu- log --oneline -1 >> $S/all.log
stream1() {
  ( time node ../check/flows-test.js dist-land ) > $S/flows.log 2>&1; echo "flows exit $?" >> $S/all.log
  ( EPUA_TESTDIR=dist-test-land PORT=8975 node check/app-check.js ) > $S/app-check.log 2>&1; echo "app-check exit $?" >> $S/all.log
  ( cd .. && PORT=8976 node check/sound-test.js ) > $S/sound-test.log 2>&1; echo "sound-test exit $?" >> $S/all.log
  for d in 5 6; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/platform-d$d node ../check/platform-test.js dist-land ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all.log; done
}
stream2() {
  ( time PLATFORM_OUT=$S/platform node ../check/platform-test.js dist-land ) > $S/platform.log 2>&1; echo "platform exit $?" >> $S/all.log
  for d in 1 3 4; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/platform-d$d node ../check/platform-test.js dist-land ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all.log; done
  ( cd .. && node tools/build-course.mjs --check ) > $S/content.log 2>&1; echo "content exit $?" >> $S/all.log
  ( cd .. && node tools/lint-board.mjs project/*.dc.html ) > $S/lint.log 2>&1; echo "lint exit $?" >> $S/all.log
  ( cd .. && node tools/smoke-boards.mjs ) > $S/smoke.log 2>&1; echo "smoke exit $?" >> $S/all.log
  ( cd .. && node tools/deep-holes.mjs $S/deep-holes.json ) > $S/deep-holes.log 2>&1; echo "deep-holes exit $?" >> $S/all.log
}
stream1 & stream2 & wait
date -u >> $S/all.log
cat $S/all.log
