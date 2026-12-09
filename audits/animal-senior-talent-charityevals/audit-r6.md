# Audit: animal-senior-talent-charityevals, round 6
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Result: 9.822e-4 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: 42599fe1143aa4b894a5220a5f04180a159ba629bc79159ee40e9d51f832e8d9
Rules: 0.10.1
Scope: unchanged. Scoped verification of the story-figure follow-up (/tmp/fixnotes/story-fix.md, "Follow-up"): the story figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: two blocking lines, no gaps list and no routes list: pre-existing, not introduced by this change (out of scope; lows for this round). Low: generated/distributions.json out of date (pre-existing).
Previous round: round 4 failed on one medium (story figure conditional on success).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | story.sentence, story.steps | Sentence and steps use 1000 * careers_changed * success_adj / cost_total; careers_changed has no success term (success_adj enters outcome_total only), so the figure is the unconditional expectation. | `npx tsx scripts/story.ts animal-senior-talent-charityevals --check`: story holds. | none | none |

Checked: success_adj is the shared step ((organisation_success + (1 - organisation_success) * failure_money_share) / (organisation_success + (1 - organisation_success) * failure_cost_share)); the figure rows carry no success factor of their own, so multiplying by it counts it once (no double count); the ratio step divides by the same product and the chain ends at `result`; the words "counting the chance the new charity fails" are now true.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
