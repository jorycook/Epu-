#!/bin/bash
# The lead's port of the onset cut: proofs A and B, V2 and V4, with the tool in /home/user/epu-iV (nice 19, one after another).
# usage: run-port.sh <stage> [<stage> ...]     stages: A2 A1 B1 B2 V2a V2b
SPR=/tmp/claude-0/s/063964463969/scratchpad
P=$SPR/improve-V/port; EV=$SPR/improve-V/evidence; REF=$SPR/improve-V/ref; T=/home/user/epu-iV
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
cd $T
for st in "$@"; do
  echo "$st start $(date -u +%H:%M:%S)" >> $P/STATUS
  case $st in
    A1) OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest.json --respell $EV/respell-try.json --silent none --out $P/A-soft --verify both --tries 6 --only 'soft*' --cut onset > $P/A-soft.log 2>&1 ;;
    A2) OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest-r.json --respell $EV/respell-try.json --silent none --out $P/A-r --verify both --tries 6 --only 'softr*' --cut onset > $P/A-r.log 2>&1 ;;
    B1) nice -n 19 python3 tools/make-tts-before.py --takes sound/A1/voz/takes.json --out $P/B-before > $P/B-before.log 2>&1 ;;
    B2) nice -n 19 python3 tools/make-tts.py --takes sound/A1/voz/takes.json --out $P/B-after > $P/B-after.log 2>&1 ;;
    V2a) OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest-broad.json --respell $EV/respell-try.json --silent none --out $P/after-t3 --verify both --tries 3 --only 'b*' > $P/after-t3.log 2>&1 ;;
    V2b) OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 nice -n 19 python3 tools/make-tts.py --manifest $EV/manifest-broad.json --respell $EV/respell-try.json --silent none --out $P/after-t2 --verify both --tries 2 --only 'b*' > $P/after-t2.log 2>&1 ;;
    *) echo "unknown stage $st" >> $P/STATUS; continue ;;
  esac
  echo "$st exit $? $(date -u +%H:%M:%S)" >> $P/STATUS
done
echo "done $(date -u +%H:%M:%S)" >> $P/STATUS
