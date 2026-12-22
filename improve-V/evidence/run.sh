#!/bin/bash
# usage: run.sh <cut: closure|pause> <outdir> <tries>
SPR=/tmp/claude-0/s/063964463969/scratchpad
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH OMP_NUM_THREADS=2 MKL_NUM_THREADS=2
cd $SPR/voice/try-soft
mkdir -p $2
nice -n 19 python softcut.py /home/user/epu-/tools/make-tts.py --manifest $SPR/voice/try-soft/manifest.json --respell $SPR/voice/try-plan/respell-try.json --silent none --out $SPR/voice/try-soft/$2 --verify both --tries $3 --only 'soft*' --cut $1 > $2/run.log 2>&1
echo "exit $?" >> $2/run.log
