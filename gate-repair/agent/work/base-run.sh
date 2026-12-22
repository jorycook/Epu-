#!/bin/bash
# Runs a copy of the worktree's flows test, with its learners saved in form 1, against the unrepaired build
# (docs/ of 17cee10): how a new check is seen to fail for its own reason on the tree the repair started from.
# usage: ONLY=R STEPS=R2 PORT=8962 ./base-run.sh [folder of a built site]
W=/tmp/claude-0/s/063964463969/scratchpad/gate-repair
node -e '
const fs = require("fs");
let s = fs.readFileSync("/home/user/epu-gG/check/flows-test.js", "utf8");
if (!s.includes("const FORM = 2;")) throw new Error("FORM not found");
s = s.replace("const FORM = 2;", "const FORM = 1;").split("__dirname").join(JSON.stringify("/home/user/epu-gG/check"));
fs.writeFileSync(process.argv[1], s);
' "$W/work/flows-base.js"
cd /home/user/epu-gG/epua-app && node "$W/work/flows-base.js" "${1:-$W/base/docs}"
