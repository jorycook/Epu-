#!/bin/bash
# Re-runs the tester's finding scripts one after another (one browser at a time); outputs to verify/out/tester.
cd /tmp/claude-0/s/063964463969/scratchpad/live
export EPUA_OUT=$PWD/verify/out/tester TMPDIR=$PWD/verify/tmp
run() { local name=$1; shift; timeout 200 node "$@" > verify/out/tester/run-$name.log 2>&1; echo "$name exit $?" >> verify/out/tester/rerun-exits.txt; }
: > verify/out/tester/rerun-exits.txt
run tabs-f8b610e-old-first scripts/tabs.js f8b610e old-first
run tabs-4f8da7e-old-first scripts/tabs.js 4f8da7e old-first
run tabs-d0aaaa3-new-first scripts/tabs.js d0aaaa3 new-first
run codes-d0aaaa3-strict scripts/codes.js d0aaaa3 strict
run codes-4f8da7e-strict scripts/codes.js 4f8da7e strict
run rich-d0aaaa3-pace scripts/rich.js d0aaaa3 pace
run rich-4f8da7e-pace scripts/rich.js 4f8da7e pace
echo done >> verify/out/tester/rerun-exits.txt
