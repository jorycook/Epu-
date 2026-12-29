#!/bin/bash
# the whole line with nothing changed: checksums of sound/ and project/ before and after
S=/tmp/claude-0/s/063964463969/scratchpad/unit-08
cd /home/user/epu-u6
find sound project -type f | sort | xargs md5sum > $S/lead/sums-before.txt
git status --short | md5sum > $S/lead/status-before.txt
date -u +%s > $S/lead/same-start.txt
bash $S/voice-run.sh same-run
date -u +%s > $S/lead/same-end.txt
find sound project -type f | sort | xargs md5sum > $S/lead/sums-after.txt
git status --short | md5sum > $S/lead/status-after.txt
echo "files: $(wc -l < $S/lead/sums-after.txt); differing: $(diff $S/lead/sums-before.txt $S/lead/sums-after.txt | grep -c '^[<>]'); status same: $(cmp -s $S/lead/status-before.txt $S/lead/status-after.txt && echo yes || echo no); seconds: $(( $(cat $S/lead/same-end.txt) - $(cat $S/lead/same-start.txt) ))" > $S/lead/same-result.txt
