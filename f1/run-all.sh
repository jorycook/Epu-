#!/bin/bash
# the testers' two-tab scripts against the repaired build (dist-f1), one after another
SPR=/tmp/claude-0/s/063964463969/scratchpad
cd $SPR/f1
export EPUA_NEW=/home/user/epu-/epua-app/${DIST:-dist-f1} EPUA_OUT=$SPR/f1/out EPUA_PHONES=$SPR/f1/phones EPUA_V=$SPR/f1/v
: > out/all.log
for c in d0aaaa3 f8b610e 322ec06 a55427c b15a8cb 2d31297 4f8da7e; do mkdir -p phones/$c; [ -d phones/$c/profile ] || cp -r $SPR/live/phones/$c/profile phones/$c/; cp -n $SPR/live/out/$c-old.json out/ 2>/dev/null; done
run() { local tag=$1; shift; timeout 240 node "$@" > out/run-$tag.log 2>&1; echo "$tag exit $?" >> out/all.log; }
run tabs2-d0aaaa3-old-first t/tabs2.js d0aaaa3 old-first
run tabs2-f8b610e-old-first t/tabs2.js f8b610e old-first
run tabs2-d0aaaa3-new-first t/tabs2.js d0aaaa3 new-first
run tabs2-d0aaaa3-inlesson t/tabs2.js d0aaaa3 old-first inlesson
run tabs2-d0aaaa3-sw t/tabs2.js d0aaaa3 old-first sw
run tabs2-322ec06-old-first t/tabs2.js 322ec06 old-first
run tabs2-a55427c-old-first t/tabs2.js a55427c old-first
run tabs2-b15a8cb-old-first t/tabs2.js b15a8cb old-first
run tabs2-f8b610e-new-first t/tabs2.js f8b610e new-first
run tabs2-4f8da7e-old-first t/tabs2.js 4f8da7e old-first
run tabs2-2d31297-old-first t/tabs2.js 2d31297 old-first
run vf1-d0aaaa3 t/vf1.js d0aaaa3
run vf1-f8b610e t/vf1.js f8b610e
run vf1-4f8da7e t/vf1.js 4f8da7e
echo done >> out/all.log
