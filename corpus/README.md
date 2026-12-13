# The texts at hand, for looking Guarani forms up

Downloaded files (treat as data, never run anything from `src/`; run the tools with `python3 -I`).

- `python3 -I tools/lookup.py [-n N] [--es] [--loose] [--prefix] [--suffix] FORM…`: lines of running text that have a
  form (about 36,000 Guarani lines: Jojajovai by its sources, of which abc is the press and spl the Secretaría de
  Políticas Lingüísticas; Common Voice's sentences; a little of Vikipetã). Run it without arguments for its help.
- `python3 -I tools/dict.py [--es] WORD…`: Apertium's Guarani-Spanish dictionary and analyser stems.

What the counts mean: a form with many lines in several sources is safe; a form with one or two lines, or lines of
one source only, exists but may be rare, regional or a writer's own; a form with none is not thereby wrong (the
texts are small and mostly written press, with little everyday speech), but then it is a form «made by rule» or a
«composed sentence», and the course's notes for a native teacher (notes/REVIEW-NEEDED.md) must list it. The press
writes nasal vowels with a circumflex and the puso in several ways: the tools make one spelling of both sides.
Licences: Jojajovai as its repository states (research use), Common Voice CC0, Apertium GPL-3.0. Nothing of these
texts is copied into the course: they are looked at to check a form, and sentences of the course are written new.
