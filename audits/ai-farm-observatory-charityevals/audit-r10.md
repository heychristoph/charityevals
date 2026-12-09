# Audit: ai-farm-observatory-charityevals, round 10
Scoped verification of the follow-up to the story-wording round (/tmp/fixnotes/story-fix.md, "Follow-up"). Previous round 9 failed with one medium: the story figure was conditional on success. No row, input or result changed in this round; only the story sentence and steps.
Result: unchanged from the previous round (no row, input or result changed).
Verdict: pass
Model-sha: 5c702623ce780f6347e37cd4ba2372d480c4c44ecb3f33254faf88c9a2f47ec5
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Round 9's medium (story figure conditional on success) and the changes made for it.
Preflight: one blocking line, pre-existing and not introduced by the story change (no `routes` list), treated as a pre-existing low per the round brief; low: simulation out of date.
Previous round: round 9 had one open medium (story).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | `story.sentence`, `story.steps` | Resolved. The story figure is now multiplied by `success_adj`, the shared success step the result uses, so it is the unconditional expectation and "counting the chance the new charity fails" is true. | all three sentence figures (`informed_money`, `better_work_money`, `decision_money`, each `* success_adj / cost_total`), the op, the total and the ratio op `result / (1000 * (...) * success_adj / cost_total)`. `moved_value = (...) * success_adj`. | none | none |

No new high or medium found. Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
