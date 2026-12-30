#!/bin/bash
# Unit 8's voice run, in the worktree that holds the unit: the course built, the sound list, the voice (new rows only,
# every take verified), the app's MP3s, and the hearing of the MP3s. One stage after the other; a stage that fails
# stops the run. The log is never printed raw: read its «exit <stage> <code>» lines and the totals.
#   usage: bash voice-run.sh <log name>   (start it with the Bash tool, run_in_background: true; never nohup)
SPR=/tmp/claude-0/s/063964463969/scratchpad
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
cd /home/user/epu-u6 || exit 9
L=$SPR/unit-08/${1:-voice-run}.log
echo "start $(date -u +%H:%M:%S) $(git rev-parse --short HEAD)" > $L
stage() { name=$1; shift; "$@" >> $L 2>&1; code=$?; echo "exit $name $code $(date -u +%H:%M:%S)" >> $L; [ $code -eq 0 ] || { echo "stopped at $name" >> $L; exit $code; }; }
stage build-course node tools/build-course.mjs
stage sound-list node tools/sound-list.mjs A1
stage make-tts nice -n 19 python3 tools/make-tts.py --out sound/A1/voz --verify --changed
stage make-sound nice -n 19 node tools/make-sound.mjs sound/A1/voz --manifest sound/A1/voz/manifest.json --kind synthetic
stage hear-sound nice -n 19 python3 tools/hear-sound.py sound/A1/voz
echo "end $(date -u +%H:%M:%S)" >> $L
