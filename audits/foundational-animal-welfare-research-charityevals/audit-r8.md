# Audit: foundational-animal-welfare-research-charityevals, round 8
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 1.968e-4 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: ca1a103d2785e77111ef5163a2f2688f5552d456ae7073c662328fe81e8309a3
Rules: 0.10.1
Scope: unchanged. Scoped verification of the story-figure follow-up (/tmp/fixnotes/story-fix.md, "Follow-up"): the story figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: two blocking lines, no gaps list and no routes list: pre-existing, not introduced by this change (out of scope; lows for this round). Low: generated/distributions.json out of date (pre-existing).
Previous round: round 5 failed on one medium (story figure conditional on success).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | story.sentence, story.steps | Sentence and steps use 1000 * informed_money * success_adj / cost_total; informed_money has no success term, so the figure is the unconditional expectation. | `npx tsx scripts/story.ts foundational-animal-welfare-research-charityevals --check`: story holds. | none | none |

Checked: success_adj is the shared step ((organisation_success + (1 - organisation_success) * failure_money_share) / (organisation_success + (1 - organisation_success) * failure_cost_share)); the figure rows carry no success factor of their own, so multiplying by it counts it once (no double count); the ratio step divides by the same product and the chain ends at `result`; the words "counting the chance the new charity fails" are now true.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
