"""One spelling for looking things up: NFC, lower case, the puso as ', nasal vowels written with a tilde
(the press writes them with a circumflex or a diaeresis: â ê î ô û ÿ), g̃ as g + combining tilde."""
import re
import unicodedata

_MAP = str.maketrans({
    'â': 'ã', 'ê': 'ẽ', 'î': 'ĩ', 'ô': 'õ', 'û': 'ũ', 'ŷ': 'ỹ', 'ÿ': 'ỹ',
    'Â': 'ã', 'Ê': 'ẽ', 'Î': 'ĩ', 'Ô': 'õ', 'Û': 'ũ', 'Ŷ': 'ỹ', 'Ÿ': 'ỹ',
    '’': "'", 'ʼ': "'", '‘': "'", '`': "'", '´': "'", 'ꞌ': "'", 'ʻ': "'", '′': "'",
    'ĝ': 'g̃', 'Ĝ': 'g̃', 'ǧ': 'g̃',
})

def norm(s, loose=False):
    s = unicodedata.normalize('NFC', s).translate(_MAP).lower()
    s = unicodedata.normalize('NFC', s)
    if loose:   # the acute accent dropped (the tilde and the puso kept)
        d = unicodedata.normalize('NFD', s).replace('́', '')
        s = unicodedata.normalize('NFC', d)
    return re.sub(r'\s+', ' ', s).strip()
