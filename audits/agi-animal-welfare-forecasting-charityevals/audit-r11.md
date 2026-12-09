# Audit: agi-animal-welfare-forecasting-charityevals, round 11
Scoped verification of the follow-up to the story-wording round (/tmp/fixnotes/story-fix.md, "Follow-up"). Previous round 10 failed with one medium: the story figure was conditional on success. No row, input or result changed in this round; only the story sentence and steps.
Result: unchanged from the previous round (no row, input or result changed).
Verdict: pass
Model-sha: 505dd5d88068e8f5f6f62afbdb59750ca271c3ab85fffa475846798566e0c269
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Round 10's medium (story figure conditional on success) and the changes made for it.
Preflight: passes (no blocking problem); low: simulation out of date.
Previous round: round 10 had one open medium (story).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | `story.sentence`, `story.steps` | Resolved. The story figure is now multiplied by `success_adj`, the shared success step the result uses, so it is the unconditional expectation and "counting the chance the new charity fails" is true. | `1000 * moved_per_dollar * success_adj` (sentence and step total) and `1000 * outside_money_amount * success_adj / cost_total` (sentence); op `× {moved_per_dollar * success_adj}`; the ratio op divides by `1000 * moved_per_dollar * success_adj`, so the steps end at `result`. `moved_value` multiplies the movement, AI-safety-shift and outside-money values by the same `success_adj`. | none | none |

No new high or medium found. Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
