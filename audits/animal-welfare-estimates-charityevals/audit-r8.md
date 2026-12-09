# Audit: animal-welfare-estimates-charityevals, round 8
Scoped verification of the follow-up to the story-wording round (/tmp/fixnotes/story-fix.md, "Follow-up"). Previous round 7 failed with one medium: the story figure was conditional on success. No row, input or result changed in this round; only the story sentence and steps.
Result: unchanged from the previous round (no row, input or result changed).
Verdict: pass
Model-sha: 68c9a6b088fdccc189e37d0227e963a8df0a1d2e84c27fddc9eddbfaf7b95406
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Round 7's medium (story figure conditional on success) and the changes made for it.
Preflight: passes (no blocking problem); low: simulation out of date.
Previous round: round 7 had one open medium (story).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | `story.sentence`, `story.steps` | Resolved. The story figure is now multiplied by `success_adj`, the shared success step the result uses, so it is the unconditional expectation and "counting the chance the new charity fails" is true. | `1000 * grants_informed * success_adj / cost_total` and `1000 * money_moved * success_adj / cost_total` (sentence), op `× {grants_informed * success_adj / cost_total}`, total and ratio op likewise, ending at `result`. `moved_value` multiplies both branches (grants informed and money moved) by `success_adj`. | none | none |

No new high or medium found. Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
