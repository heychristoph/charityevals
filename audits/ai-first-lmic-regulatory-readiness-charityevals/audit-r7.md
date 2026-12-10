# Audit: ai-first-lmic-regulatory-readiness-charityevals, round 7
Result: 0.5130 years of healthy life per 1,000 dollars (unchanged). Verdict: pass.
Verdict: pass
Model-sha: 0a8b736926ccfc7b8f9fb9264f84e81c8cbc3fbcc9843f28c90b7e5aa6777af7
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

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
