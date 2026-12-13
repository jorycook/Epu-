#!/bin/bash
# The voice line's Python and models, as sound/VOICE.md «How to make the clips again» asks (the versions takes.json records).
set -e
SPR=/tmp/claude-0/s/063964463969/scratchpad
python3 -m venv $SPR/venv-tts
$SPR/venv-tts/bin/pip install -q --upgrade pip
$SPR/venv-tts/bin/pip install -q torch==2.15.0 transformers==5.22.2 soundfile numpy huggingface_hub
$SPR/venv-tts/bin/python -c "import torch, transformers, soundfile, numpy; print('torch', torch.__version__, 'transformers', transformers.__version__, 'threads', torch.get_num_threads())"
export HF_HOME=$SPR/voice/models HF_HUB_DISABLE_XET=1
$SPR/venv-tts/bin/python $SPR/voice/scripts/prefetch.py
du -sh $SPR/voice/models $SPR/venv-tts
