# The lead's kit: what a new container needs before work can go on

This branch holds no part of the app. It keeps the scripts that live outside the repository while the work is done
(a session's scratch folder), so that a replaced container does not cost them again. Paths inside the scripts name
the scratch folder of the session that wrote them: change `SPR` to the new one.

1. The repository: `git fetch origin epua-design && git checkout epua-design`.
2. The build: `cd epua-app && npm ci && bash fetch-fonts.sh`, and `pip install fonttools brotli`.
3. The texts for looking forms up (`corpus/`): clone, each with `--depth 1`, into `corpus/src`:
   pln-fing-udelar/jojajovai, apertium/apertium-grn, apertium/apertium-grn-spa, AmericasNLP/americasnlp2021,
   pln-fing-udelar/gua-spa-2023, and common-voice/common-voice with `--filter=blob:none --sparse` and
   `git sparse-checkout set server/data/gn`. Then `python3 -I corpus/tools/build_index.py corpus/src corpus/lines.tsv`.
4. The voice (`voice/setup-voice.sh`): a venv with torch 2.15.0 and transformers 5.22.2 (the versions
   `sound/A1/voz/takes.json` records) and the four models, 5.1 GB, into `voice/models` (HF_HOME). The line itself is
   in `sound/VOICE.md`, «How to make the clips again».
5. The suites: `run-suites.sh` runs every check on `epua-app/dist-land` in two streams (about an hour).
6. The workflows (`wf/`): explore-1 (a read-only survey before a group of improvements), improve-3 (build, independent
   test, repair), gate-4 (an independent re-check of merged work, then repair), plan-units (the plan of A1 units 6
   to 8, with a critic), write-unit-3 (one unit: two writers, two checkers, a fixer, a blind solver, a resolver).

7. The save code's regression kit (`f1/`, `f1v/`, `f1r/`): two-tab scripts that run a page of each build that was
   served in November 2026 beside a new build (`f1/run-all.sh`, `f1/regress.sh`; the old builds are `docs/` of the
   commits named in `check/flows-test.js`, SERVED), the independent tester's scripts and notes (`f1v/`), and the
   reader's model of the save code with its random walks (`f1r/sim.js`, `fuzz*.js`, `repro.js`).

Backup branches (`epua-wip/…`) can be pushed and moved from a session but not deleted: delete them on GitHub when
the work they held is in `epua-design`.
