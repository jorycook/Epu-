#!/bin/bash
# The suites the machine's restart of 13:29 UTC (27 Dec) cut off, on epua-app/dist-land, in two streams; smoke again with the fixed tool.
S=/tmp/claude-0/s/063964463969/scratchpad/land/suites
cd /home/user/epu-/epua-app || exit 2
: > $S/all2.log; date -u >> $S/all2.log; git -C /home/user/epu- log --oneline -1 >> $S/all2.log
A() { ( time node ../check/flows-test.js dist-land ) > $S/flows.log 2>&1; echo "flows exit $?" >> $S/all2.log; }
B() {
  ( EPUA_TESTDIR=dist-test-land PORT=8975 node check/app-check.js ) > $S/app-check.log 2>&1; echo "app-check exit $?" >> $S/all2.log
  ( cd .. && PORT=8976 node check/sound-test.js ) > $S/sound-test.log 2>&1; echo "sound-test exit $?" >> $S/all2.log
  for d in 5 6; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/platform-d$d node ../check/platform-test.js dist-land ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all2.log; done
  ( cd .. && node tools/smoke-boards.mjs ) > $S/smoke2.log 2>&1; echo "smoke exit $?" >> $S/all2.log
}
A & B & wait
date -u >> $S/all2.log; cat $S/all2.log
