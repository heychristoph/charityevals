# Audit: charityevals-charityevals, round 5
Result: 1.752 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: 4f9df7758a429caa4faae416c9b08fbbcc3c6a4312c0e86c7616f6f553194e5a
Rules: 0.11.1
Scope: unchanged. Scoped verification of the story-figure follow-up (/tmp/fixnotes/story-fix.md, "Follow-up"): the story figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: one blocking line, no routes list: pre-existing, not introduced by this change (out of scope; low for this round). Low: generated/distributions.json out of date (pre-existing).
Previous round: round 4 failed on one medium (story figure conditional on success).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | story.sentence, story.steps | Sentence and steps use 1000 * (money_moved + informed_money) * success_adj / cost_total; neither term has a success factor (success_adj is read in moved_value and the route values), so the figure is the unconditional expectation. | `npx tsx scripts/story.ts charityevals-charityevals --check`: story holds. | none | none |

Checked: success_adj is the shared step ((organisation_success + (1 - organisation_success) * failure_money_share) / (organisation_success + (1 - organisation_success) * failure_cost_share)); the figure rows carry no success factor of their own, so multiplying by it counts it once (no double count); the ratio step divides by the same product and the chain ends at `result`; the words "counting the chance the new charity fails" are now true.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
