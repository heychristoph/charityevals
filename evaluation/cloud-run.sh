#!/usr/bin/env bash
# Sets up one backtest case in a fresh cloud session (docs/eval-skills.md, "Cloud runs"):
#   bash evaluation/cloud-run.sh <case>
# Installs what the sandbox needs, makes the case's sandbox and prompt in /tmp/bt/<case>, then empties this
# clone's working tree (git keeps it; /tmp/bt/finish.sh, a copy of cloud-finish.sh, restores it), so the
# reference models, write-ups and facts that name the charity can't be read by accident during the run. Git
# history is still there: the prompt forbids it.
set -euo pipefail
case_id=${1:?usage: cloud-run.sh <case>}
cd "$(git rev-parse --show-toplevel)"
# make-sandbox.sh copies with node when rsync is missing.
[ -d node_modules ] || npm ci --no-audit --no-fund --loglevel=error
dir=/tmp/bt/$case_id
rm -rf "$dir"
# Quiet: preparation names the charities it removes, which an idea run must not see.
npx tsx evaluation/backtest.ts prepare "$case_id" "$dir" > /tmp/bt-prepare.log 2>&1 || { echo "prepare failed (log: /tmp/bt-prepare.log)"; exit 1; }
# The finishing script, from outside the tree it is about to empty.
cp evaluation/cloud-finish.sh /tmp/bt/finish.sh
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name node_modules -exec rm -rf {} +
echo "ready: follow $dir/prompt.md; write the final report to $dir/report.md"
