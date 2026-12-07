#!/bin/bash
# The whole voice line with nothing changed: it must say nothing, hear nothing and leave every file as it was.
S=/tmp/claude-0/s/063964463969/scratchpad
export HF_HOME=$S/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1
export PATH=$S/venv-tts/bin:$PATH
cd /home/user/epu- || exit 9
L=$S/voice/check
{ date -u; git status --short | wc -l; } > $L/all.log
node tools/build-course.mjs > $L/1-course.log 2>&1; echo "course exit $?" >> $L/all.log
node tools/sound-list.mjs A1 > $L/2-list.log 2>&1; echo "list exit $?" >> $L/all.log
( time python tools/make-tts.py --out sound/A1/voz --verify --changed ) > $L/3-tts.log 2>&1; echo "tts exit $?" >> $L/all.log
( time node tools/make-sound.mjs sound/A1/voz --manifest sound/A1/voz/manifest.json --kind synthetic ) > $L/4-sound.log 2>&1; echo "sound exit $?" >> $L/all.log
( time python tools/hear-sound.py sound/A1/voz ) > $L/5-hear.log 2>&1; echo "hear exit $?" >> $L/all.log
git status --short > $L/status.txt; echo "changed files: $(wc -l < $L/status.txt)" >> $L/all.log
date -u >> $L/all.log
