# Audit: foundational-animal-welfare-research-charityevals, round 7
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Result: 0.0001968 years of healthy life per 1,000 dollars (range as the page shows it 8.1e-6–0.001832 uov-scale per dollar, 0% of draws at or below zero); ×0.0897 the animal-welfare median (a pre-existing far-below line, unchanged); cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: 073faee4094026d6f371cf2c25f7b620b796ceffa0b00833acc5a87433739150
Rules: 0.10.1
Scope: scoped verification of the 2026-12-09 story-wording change (/tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pre-existing blocking lines: no gaps list, no routes list (out of scope); low: simulation out of date
Previous round: no open high or medium in round 4.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wording / story | story.sentence, story.steps | The story's figure (dollars of spending changed per $1,000) is conditional on success, so "counting the chance the new charity fails" is false. The figure reads rows that carry no success step; `success_adj` (organisation_success, failure_money_share, failure_cost_share) enters only in the value rows and the result. | `informed_money` = studies_funded * studies_reported_share * ... * discounted_years: no success step (`success_adj` enters `moved_value` and `total_adj` only); sentence and steps use 1000 * informed_money / cost_total | Use 1000 * informed_money * success_adj / cost_total in the sentence, the total and the op (informed_money * success_adj / cost_total), result op unchanged in form; or reword to for a charity that succeeds. | None on the result; the headline sentence and its chain become expectations. |

Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run npx tsx scripts/summaries.ts); preflight lists routes/gaps lines that this change did not introduce.

