#!/bin/bash
# V4: the rows of sound/A1/manifest.json that have no clip in sound/A1/voz today (v4-keys.json: the 48 that are a line of
# their own), said into scratch folders with the finished tool at its own thread count: once with its defaults, and once
# more with --cut onset for the short rows that open with ñ, m, n, h or ch and were still left out.
SPR=/tmp/claude-0/s/063964463969/scratchpad
P=$SPR/improve-V/port; T=/home/user/epu-iV
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1 HF_HUB_OFFLINE=1 PATH=$SPR/venv-tts/bin:$PATH
cd $T
KEYS=$(python3 -c "import json;print(' '.join(json.load(open('$P/v4-keys.json'))))")
echo "V4a start $(date -u +%H:%M:%S)" >> $P/STATUS
nice -n 19 python3 tools/make-tts.py --silent none --out $P/v4-default --verify both --tries 6 --only $KEYS > $P/v4-default.log 2>&1
echo "V4a exit $? $(date -u +%H:%M:%S)" >> $P/STATUS
python3 - "$P/v4-default/tts-report.json" > $P/v4-onset-keys.txt <<'PY'
import json, sys
r = json.load(open(sys.argv[1], encoding='utf-8'))
left = r.get('left_out') or {}
left = set(left) if isinstance(left, dict) else {x['key'] if isinstance(x, dict) else x for x in left}
print(' '.join(c['key'] for c in r['clips'] if c['key'] in left and c['lang'] == 'gn' and c['sentences'] == 1 and len(c['said'].split()) <= 2 and c['said'][0] in 'ñmnhc'))
PY
echo "V4b keys: $(cat $P/v4-onset-keys.txt)" >> $P/STATUS
if [ -s $P/v4-onset-keys.txt ] && [ -n "$(tr -d ' \n' < $P/v4-onset-keys.txt)" ]; then
  nice -n 19 python3 tools/make-tts.py --silent none --out $P/v4-onset --verify both --tries 6 --only $(cat $P/v4-onset-keys.txt) --cut onset > $P/v4-onset.log 2>&1
  echo "V4b exit $? $(date -u +%H:%M:%S)" >> $P/STATUS
fi
echo "V4 done $(date -u +%H:%M:%S)" >> $P/STATUS
