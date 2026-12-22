#!/bin/bash
# The platform test with the site's folder spelled as GitHub Pages spells it (/Epu-/), on the tested build, from a
# scratch worktree: the whole test, then the far days.
S=/tmp/claude-0/s/063964463969/scratchpad/prefix
WT=/tmp/claude-0/s/063964463969/scratchpad/wt-prefix
SITE=/home/user/epu-/epua-app/dist-land
cd $WT/epua-app || exit 2
: > $S/all.log
date -u >> $S/all.log
( time PLATFORM_OUT=$S/out/platform node ../check/platform-test.js $SITE ) > $S/platform.log 2>&1; echo "platform exit $?" >> $S/all.log
for d in 1 3 4 5 6; do ( ONLY=screens FAR_DAY=$d PLATFORM_OUT=$S/out/platform-d$d node ../check/platform-test.js $SITE ) > $S/platform-d$d.log 2>&1; echo "platform-d$d exit $?" >> $S/all.log; done
date -u >> $S/all.log
cat $S/all.log
