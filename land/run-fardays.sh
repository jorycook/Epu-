#!/bin/bash
# What a landing still owes when its build is byte for byte one whose four suites already passed: the day pages far
# into the course (ONLY=screens FAR_DAY=1,3,4,5,6) and the content and board tools. Logs in $S; one line each in all.log.
S=/tmp/claude-0/s/063964463969/scratchpad/land/suites
cd /home/user/epu-/epua-app || exit 2
: > $S/all.log
date -u >> $S/all.log
git -C /home/user/epu- log --oneline -1 >> $S/all.log
stream1() { for d in 5 6 1; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/platform-d$d node ../check/platform-test.js dist-land ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all.log; done; }
stream2() {
  for d in 3 4; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/platform-d$d node ../check/platform-test.js dist-land ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all.log; done
  ( cd .. && node tools/build-course.mjs --check ) > $S/content.log 2>&1; echo "content exit $?" >> $S/all.log
  ( cd .. && node tools/lint-board.mjs project/*.dc.html ) > $S/lint.log 2>&1; echo "lint exit $?" >> $S/all.log
  ( cd .. && node tools/smoke-boards.mjs ) > $S/smoke.log 2>&1; echo "smoke exit $?" >> $S/all.log
  ( cd .. && node tools/deep-holes.mjs $S/deep-holes.json ) > $S/deep-holes.log 2>&1; echo "deep-holes exit $?" >> $S/all.log
}
stream1 & stream2 & wait
date -u >> $S/all.log
cat $S/all.log
