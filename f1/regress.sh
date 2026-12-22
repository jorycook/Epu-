#!/bin/bash
# the tester's own scripts, on the copy named in DIST
cd /tmp/claude-0/s/063964463969/scratchpad/f1v
D=/home/user/epu-/epua-app/${DIST:-dist-f1}
O=$PWD/out2
mkdir -p $O
for a in "s2.js d0aaaa3 main" "s5.js d0aaaa3" "s1.js d0aaaa3 lesson" "s1.js f8b610e cuaderno" "s1.js d0aaaa3 progreso" "s2.js f8b610e progreso" "s8.js d0aaaa3 late" "s6.js b f8b610e" "s6.js c d0aaaa3"; do
  echo "=========== $a"
  EPUA_NEW=$D EPUA_OUT=$O EPUA_PHONES=$PWD/phones PORT=8951 timeout 900 node t/$a > $O/run-$(echo $a | tr ' .' '--').log 2>&1
  echo "exit $?"; grep -E "^RESULT|FAILED|failed  " $O/run-$(echo $a | tr ' .' '--').log | tail -6 | cut -c1-300
done
echo ALL DONE
