#!/bin/bash
# The lead's reference runs for group V, made with the tool BEFORE the change (tree-before = tools/ and sound/ of 2800bed).
SPR=/tmp/claude-0/s/063964463969/scratchpad
REF=$SPR/improve-V/ref
EV=$SPR/improve-V/evidence
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
cd $REF/tree-before
date -u +"%H:%M start" > $REF/STATUS
# (a) every kept take said again from its record, with the tool's own thread count (the takes' `with`)
nice -n 19 python3 tools/make-tts.py --takes sound/A1/voz/takes.json --out $REF/before-takes > $REF/before-takes.log 2>&1
echo "a exit $? $(date -u +%H:%M)" >> $REF/STATUS
python $REF/cmpclips.py $REF/before-takes sound/A1/voz $REF/before-takes.cmp.txt >> $REF/STATUS 2>&1
tail -1 $REF/before-takes.cmp.txt >> $REF/STATUS
# (b), (c) the tool's default on the broad sample, three tries and two, in the trials' environment (two threads)
export OMP_NUM_THREADS=2 MKL_NUM_THREADS=2
nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest-broad.json --respell $EV/respell-try.json --silent none --out $REF/before-t3 --verify both --tries 3 --only 'b*' > $REF/before-t3.log 2>&1
echo "b exit $? $(date -u +%H:%M)" >> $REF/STATUS
nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest-broad.json --respell $EV/respell-try.json --silent none --out $REF/before-t2 --verify both --tries 2 --only 'b*' > $REF/before-t2.log 2>&1
echo "c exit $? $(date -u +%H:%M)" >> $REF/STATUS
echo "done $(date -u +%H:%M)" >> $REF/STATUS
