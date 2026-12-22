#!/bin/bash
# twelve seeds of the lines of unit 6, day 4 and 5, each made as the line of the notes makes a clip, and heard as the app would play it
export HF_HOME=/tmp/claude-0/s/063964463969/scratchpad/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=/tmp/claude-0/s/063964463969/scratchpad/venv-tts/bin:$PATH
cd /home/user/epu-u6
for k in 0 1 2 3 4 5 6 7 8 9 10 11; do
  d=/tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/k$k; mkdir -p $d/project
  python3 tools/make-tts.py --manifest /tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/mini.json --out $d --seed $((7919*k)) > $d/tts.log 2>&1 || { echo "k$k tts failed" >> /tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/STATUS; continue; }
  node tools/make-sound.mjs $d --manifest $d/manifest.json --out $d/project --kind synthetic > $d/sound.log 2>&1 || { echo "k$k sound failed" >> /tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/STATUS; continue; }
  python3 tools/hear-sound.py $d --project $d/project --check --save > $d/hear.log 2>&1; echo "k$k hear exit $?" >> /tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/STATUS
done
echo done >> /tmp/claude-0/s/063964463969/scratchpad/unit-06/retake/STATUS
