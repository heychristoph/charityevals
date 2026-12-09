# Audit: ai-grant-evaluator-charityevals, round 6
Result: 0.003514 years of healthy life per 1,000 dollars (range 2.4e-4–0.0238 uov-scale as audit-model prints them, 0% of draws at or below zero); cause median 0.2985 (×0.0118, pre-existing far-below, unchanged); cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: 6286eeaa8672b1ca70c927a5f2b40506e93a4e12a9a405cc8a0dc79e366d16a0
Rules: 0.10.1
Scope: scoped verification of the 2026-12-09 story-wording change (/tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: passes (no blocking problem); low: simulation out of date
Previous round: no open high or medium in round 5.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wording / story | story.sentence, story.steps | The story's figure (dollars put to better use per $1,000) is conditional on success, so "counting the chance the new charity fails" is false. The figure reads rows that carry no success step; `success_adj` (organisation_success, failure_money_share, failure_cost_share) enters only in the value rows and the result. | `informed_money` = decisions + review_time + applicant_time money, each from grants_scored * ... * grant_wait_discount: no success step (`success_adj` is in the *_route_value and moved_value rows); sentence figure 1000 * informed_money / cost_total | Use 1000 * informed_money * success_adj / cost_total in the sentence, the total and the op; or reword to for a charity that succeeds. | None on the result; the headline sentence and its chain become expectations. |

Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run npx tsx scripts/summaries.ts); preflight lists routes/gaps lines that this change did not introduce.

The move to catastrophic-risk is consistent: model cause, charity record (charities/ai-grant-evaluator.json) and write-up (round 4 line) agree; result unchanged at 0.003514.

