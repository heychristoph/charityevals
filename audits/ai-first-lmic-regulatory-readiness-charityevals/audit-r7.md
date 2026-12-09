# Audit: ai-first-lmic-regulatory-readiness-charityevals, round 7
Result: 0.5130 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: 0cedc0c225fc437ee52dac5ea5c4fab8a4eac889ab7a8a62ad296ef846949fab
Rules: 0.11.1
Scope: unchanged. Scoped verification of the story-figure follow-up (/tmp/fixnotes/story-fix.md, "Follow-up"): the story figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pass. Low: generated/distributions.json out of date (pre-existing).
Previous round: round 6 failed on one medium (story figure conditional on success).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | story.sentence, story.steps | Sentence and steps use 1000 * pair_years_brought_forward * success_adj / cost_total; the pair-years row has no success_adj (it sits in total_adj, after the figure; p_success is the separate decision chance), so the figure is the unconditional expectation. | `npx tsx scripts/story.ts ai-first-lmic-regulatory-readiness-charityevals --check`: story holds. | none | none |

Checked: success_adj is the shared step ((organisation_success + (1 - organisation_success) * failure_money_share) / (organisation_success + (1 - organisation_success) * failure_cost_share)); the figure rows carry no success factor of their own, so multiplying by it counts it once (no double count); the ratio step divides by the same product and the chain ends at `result`; the words "counting the chance the new charity fails" are now true.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
