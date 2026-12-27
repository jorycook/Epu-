#!/bin/bash
# After the lead moved the choice of cuts into functions (shape_of, ways_to_try, filler_of, way_of): the check, the dry run, and proofs A (r rows) and B again.
SPR=/tmp/claude-0/s/063964463969/scratchpad
P=$SPR/improve-V/port; T=/home/user/epu-iV
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
cd $T
echo "again: check start $(date -u +%H:%M:%S)" >> $P/STATUS
nice -n 19 python3 check/voice-test.py > $P/voice-test.out 2>&1; echo "again: check exit $? $(date -u +%H:%M:%S)" >> $P/STATUS
nice -n 19 python3 tools/make-tts.py --dry-run > $P/dry-run.out 2>&1; echo "again: dry run exit $? $(date -u +%H:%M:%S)" >> $P/STATUS
bash $P/run-port.sh A2 B2
python3 $P/cmp-report.py $SPR/improve-V/evidence/rD/tts-report.json $P/A-r/tts-report.json > $P/A-r.cmp.txt 2>&1
python3 $SPR/improve-V/ref/cmpclips.py $P/B-before $P/B-after $P/B.cmp.txt > /dev/null 2>&1
python3 $SPR/improve-V/ref/cmpclips.py $P/B-after $T/sound/A1/voz $P/B-voz.cmp.txt > /dev/null 2>&1
echo "again: done $(date -u +%H:%M:%S) | A (r rows): $(tail -n 1 $P/A-r.cmp.txt) | B before/after: $(tail -n 1 $P/B.cmp.txt) | B after/voz: $(tail -n 1 $P/B-voz.cmp.txt)" >> $P/STATUS
