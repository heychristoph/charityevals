#!/usr/bin/env bash
# Sets up one backtest case in a fresh cloud session (docs/eval-skills.md, "Cloud runs"):
#   bash evaluation/cloud-run.sh <case>
# Installs what the sandbox needs, makes the case's sandbox and prompt in /tmp/bt/<case>, then empties this
# clone's working tree (git keeps it; cloud-finish.sh restores it), so the reference models, write-ups and
# facts that name the charity can't be read by accident during the run. Git history is still there: the
# prompt forbids it.
set -euo pipefail
case_id=${1:?usage: cloud-run.sh <case>}
cd "$(git rev-parse --show-toplevel)"
command -v rsync >/dev/null || { apt-get update -qq >/dev/null && apt-get install -y -qq rsync >/dev/null; }
[ -d node_modules ] || npm ci --no-audit --no-fund --loglevel=error
dir=/tmp/bt/$case_id
rm -rf "$dir"
npx tsx evaluation/backtest.ts prepare "$case_id" "$dir"
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name node_modules -exec rm -rf {} +
echo "ready: follow $dir/prompt.md; write the final report to $dir/report.md"
