# Audit: animal-welfare-academic-research-charityevals, round 7
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 8.742e-4 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: b68a868049b2b282c16383986ccc2d14aebb5caca08d2008f1499bc6cbbcc2c0
Rules: 0.10.1
Scope: unchanged. Scoped verification of the story-figure follow-up (/tmp/fixnotes/story-fix.md, "Follow-up"): the story figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: one blocking line, no routes list: pre-existing, not introduced by this change (out of scope; low for this round). Low: generated/distributions.json out of date (pre-existing).
Previous round: round 5 failed on one medium (story figure conditional on success).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | story.sentence, story.steps | Sentence and steps use 1000 * informed_money * success_adj / cost_total; informed_money has no success term of its own (success_adj enters moved_value and total_adj only), so the figure is the unconditional expectation. | `npx tsx scripts/story.ts animal-welfare-academic-research-charityevals --check`: story holds. | none | none |

Checked: success_adj is the shared step ((organisation_success + (1 - organisation_success) * failure_money_share) / (organisation_success + (1 - organisation_success) * failure_cost_share)); the figure rows carry no success factor of their own, so multiplying by it counts it once (no double count); the ratio step divides by the same product and the chain ends at `result`; the words "counting the chance the new charity fails" are now true.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
