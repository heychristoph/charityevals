#!/usr/bin/env bash
# Collects a finished cloud run and pushes it to the shared results branch (docs/eval-skills.md, "Cloud runs"):
#   bash /tmp/bt/finish.sh <case> <batch> <results-branch>   (cloud-run.sh put the copy there)
# The run lands in evaluation/runs/<batch>/<case>/ (model, write-up, audits, research log, facts, report);
# each runner commits only its own folder, so runners pushing at once only need a retry.
set -euo pipefail
# The checkouts below can change this file under bash's feet: run from a copy.
if [ -z "${BT_FINISH_COPY:-}" ]; then mkdir -p /tmp/bt; [ "$0" -ef /tmp/bt/finish.sh ] || cp "$0" /tmp/bt/finish.sh; BT_FINISH_COPY=1 exec bash /tmp/bt/finish.sh "$@"; fi
case_id=${1:?case} batch=${2:?batch} branch=${3:?results branch}
cd "${BT_REPO:-$(git rev-parse --show-toplevel)}"
git checkout -q -- . # bring back the tree cloud-run.sh emptied
dir=/tmp/bt/$case_id
out=evaluation/runs/$batch/$case_id
BACKTEST_RUNS_DIR=evaluation/runs/$batch npx tsx evaluation/backtest.ts collect "$case_id" "$dir"
[ -f "$dir/report.md" ] && cp "$dir/report.md" "$out/report.md"
for f in "$dir"/prompt*.md; do cp "$f" "$out/"; done
stash=$(mktemp -d)
cp -r "$out/." "$stash/"
git config user.name >/dev/null || git config user.name "backtest runner"
git config user.email >/dev/null || git config user.email "noreply@anthropic.com"
for i in 1 2 3 4 5; do
  git fetch -q origin "$branch"
  git checkout -q -f -B "bt-$case_id" FETCH_HEAD
  rm -rf "$out" && mkdir -p "$out" && cp -r "$stash/." "$out/"
  git add "$out"
  git commit -q -m "Backtest $batch: $case_id" || true
  if git push -q origin "HEAD:$branch"; then echo "pushed $out to $branch"; exit 0; fi
  sleep $((i * 5))
done
echo "push failed after 5 tries; the run is in $stash" >&2
exit 1
