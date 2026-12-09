# Audit: ai-farm-observatory-charityevals, round 9
Result: 0.002236 years of healthy life per 1,000 dollars (range 0.000349–0.01125 as the page shows it, 0% of draws at or below zero); ×1.756 the animal-welfare median; cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: 8d66af1b538f9f629e204bf442ae5cf3742706a9ad72624435378b74e3fe7c93
Rules: 0.10.1
Scope: scoped verification of the 2026-12-09 story-wording change (/tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pre-existing blocking line: no routes list (high, older model, out of scope this round); low: simulation out of date
Previous round: no open high or medium in round 8.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wording / story | story.sentence, story.steps | The story's figure (dollars redirected / gained / equalled, per $1,000) is conditional on success, so "counting the chance the new charity fails" is false. The figure reads rows that carry no success step; `success_adj` (organisation_success, failure_money_share, failure_cost_share) enters only in the value rows and the result. | `informed_money`, `better_work_money`, `decision_money` have no `success_adj`/`organisation_success` factor (formulas read reach_ramp, counterfactual_adj, attribution, implementation_adj, years_used_discounted only); sentence uses 1000 * informed_money / cost_total etc. | Multiply each of the three sentence figures and the story's step totals and the `op` by `success_adj` (e.g. 1000 * informed_money * success_adj / cost_total), keeping the final step `result / (...)` consistent; or reword to say the figure is for a charity that succeeds. | None on the result; the headline sentence and its chain become expectations. |

Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run npx tsx scripts/summaries.ts); preflight lists routes/gaps lines that this change did not introduce.

