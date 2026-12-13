#!/bin/bash
# usage: run3.sh <manifest> <cut> <outdir> <tries> <pattern> <seed>   (as run2.sh, with --seed)
SPR=/tmp/claude-0/s/063964463969/scratchpad
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH OMP_NUM_THREADS=2 MKL_NUM_THREADS=2
cd $SPR/voice/try-soft
mkdir -p $3
nice -n 19 python softcut.py /home/user/epu-/tools/make-tts.py --manifest $SPR/voice/try-soft/$1 --respell $SPR/voice/try-plan/respell-try.json --silent none --out $SPR/voice/try-soft/$3 --verify both --tries $4 --only "$5" --cut $2 --seed $6 > $3/run.log 2>&1
echo "exit $?" >> $3/run.log
