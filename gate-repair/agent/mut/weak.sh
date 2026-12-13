#!/bin/bash
# weak.sh <mutant> <PART> [STEPS]: breaks one thing in a scratch copy of the worktree's built app (mutate.py) and runs
# one part of the worktree's flows test against it. Exits 0 when a check fails (the suite notices), 1 when all pass.
cd "$(dirname "$0")"
m=$1; part=$2; steps=$3
python3 -I mutate.py "$m" || exit 2
out=run-$m-$part.txt
(cd /home/user/epu-gG/epua-app && ONLY=$part STEPS=$steps PORT=${PORT:-8963} timeout 1800 node ../check/flows-test.js "/tmp/claude-0/s/063964463969/scratchpad/gate-repair/mut/$m" > "/tmp/claude-0/s/063964463969/scratchpad/gate-repair/mut/$out" 2>&1)
code=$?
tally=$(grep -E "[0-9]+ checks passed, [0-9]+ failed" "$out" | tail -1)
if [ $code -eq 0 ]; then echo "part $part against the copy broken by «$m»: $tally -> NOT noticed"; exit 1; fi
echo "part $part against the copy broken by «$m»: $tally -> noticed:"; grep "FAIL" "$out" | cut -c1-420 | head -8; exit 0
