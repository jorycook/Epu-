#!/bin/bash
# Lead's second pass over the clips (27 Dec): scratch trials first, then the candidate words in the course's folder.
SPR=/tmp/claude-0/s/063964463969/scratchpad
cd /home/user/epu-u6 || exit 1
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
L=$SPR/unit-07/clips2.log
T=$SPR/unit-07/clips2
mkdir -p $T
step() { name=$1; shift; echo "== $name $(date -u +%H:%M:%S)" >> $L; nice -n 19 "$@" >> $L 2>&1; echo "exit $name $? $(date -u +%H:%M:%S)" >> $L; }
loud() { nice -n 19 node tools/make-sound.mjs $T/$1 --manifest $T/$1/manifest.json --out $T/$1-snd --kind synthetic > $T/$1.snd.txt 2>&1; echo "exit loud-$1 $? $(date -u +%H:%M:%S)" >> $L; }
echo "start $(date -u +%H:%M:%S) $(git rev-parse --short HEAD)" > $L
for k in 1 2 3; do step tavape-$k python3 tools/make-tts.py --manifest sound/A1/manifest.json --out $T/tavape-$k --verify both --tries 1 --seed $((7919*k)) --only a1u07d3.p2.x4.l0; loud tavape-$k; done
step sapatu-pause python3 tools/make-tts.py --manifest sound/A1/manifest.json --out $T/sapatu-pause --verify both --only a1u07d3.w.sapatu --cut pause; loud sapatu-pause
for k in 0 1 2 3 4; do step nemuhara-$k python3 tools/make-tts.py --manifest sound/A1/manifest.json --silent none --out $T/nemuhara-$k --verify both --tries 1 --seed $((7919*k)) --cut onset --only a1u03d3.w.nemuhara; done
step vyaguasu python3 tools/make-tts.py --out sound/A1/voz --verify --redo --only a1u06d5.w.vyaguasu
step ndaipotai-hiagui python3 tools/make-tts.py --out sound/A1/voz --verify --redo --only a1u05d1.w.ndaipotai a1u05d4.w.hiagui a1u05d6.w.hiagui --cut onset
echo "end $(date -u +%H:%M:%S)" >> $L
