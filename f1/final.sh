#!/bin/bash
SPR=/tmp/claude-0/s/063964463969/scratchpad
D=${DIST:-dist-f1}
echo "== batch of two-tab scripts on all seven builds ($D)"
DIST=$D bash $SPR/f1/run-all.sh > $SPR/f1/out/run-all-final.out 2>&1
tail -30 $SPR/f1/out/all.log
cd $SPR/f1v
mkdir -p out3
for a in "s3b.js d0aaaa3 x" "s3b.js d0aaaa3 y" "s3b.js f8b610e x" "s3.js d0aaaa3 c" "s3.js f8b610e c" "s3.js d0aaaa3 ab" "s3b.js d0aaaa3 b" "s3b.js d0aaaa3 d" "s5.js d0aaaa3" "s1.js d0aaaa3 lesson" "s2.js d0aaaa3 main"; do
  echo "=========== $a"
  EPUA_NEW=/home/user/epu-/epua-app/$D EPUA_OUT=$PWD/out3 EPUA_PHONES=$PWD/phones PORT=8951 timeout 900 node t/$a > out3/run-$(echo $a | tr ' .' '--').log 2>&1
  echo "exit $?"; grep -E "^RESULT" out3/run-$(echo $a | tr ' .' '--').log | tail -2 | cut -c1-200
done
echo "== the reviewer's reproductions ($D)"
sed "s#/home/user/epu-/epua-app/dist-land#/home/user/epu-/epua-app/$D#" $SPR/f1r/repro.js > $SPR/f1/t/repro-f1.js
(cd $SPR/f1/t && timeout 600 node repro-f1.js all 2>&1 | grep -E "^(SETUP|FAULT|no fault|atomic)" | cut -c1-200)
echo FINAL DONE
