"""Fills the Hugging Face cache (HF_HOME) with the files tools/make-tts.py and tools/hear-sound.py load:
the two voices and the two recognisers. Downloads only; loads no model."""
import os, sys
from huggingface_hub import HfApi, snapshot_download
api = HfApi()
WANT = {
    'facebook/mms-tts-grn': None,
    'facebook/mms-tts-spa': None,
    'ivangtorre/wav2vec2-xlsr-300m-guarani': None,
    'facebook/mms-1b-all': ['adapter.grn.safetensors', 'adapter.spa.safetensors'],
}
for repo, adapters in WANT.items():
    files = api.list_repo_files(repo)
    small = [f for f in files if f.endswith(('.json', '.txt')) and '/' not in f]
    weights = ['model.safetensors'] if 'model.safetensors' in files else [f for f in files if f in ('pytorch_model.bin',)]
    allow = small + weights + (adapters or [])
    print(repo, '->', allow, flush=True)
    path = snapshot_download(repo, allow_patterns=allow)
    size = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(path) for f in fs)
    print('  in', path, round(size / 1e6), 'MB', flush=True)
print('done')
