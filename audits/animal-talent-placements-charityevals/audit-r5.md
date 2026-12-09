# Audit: animal-talent-placements-charityevals, round 5
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 4 on main, renumbered.)
Result: 0.000941 years of healthy life per 1,000 dollars (range 1.2e-4–0.005753 as audit-model prints it, 0% of draws at or below zero); ×0.429 the animal-welfare median; cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: 6625ddadada5305b496f71b5789c4a7629b0af792775fa4b97231fb5d2c10b8c
Rules: 0.10.1
Scope: scoped verification of the 2026-12-09 story-wording change (/tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pre-existing blocking lines: no gaps list, no routes list (older model, out of scope this round); low: simulation out of date
Previous round: no open high or medium in round 3.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wording / story | story.sentence, story.steps | The story's figure (cost per person placed and people placed per $1,000) is conditional on success, so "counting the chance the new charity fails" is false. The figure reads rows that carry no success step; `success_adj` (organisation_success, failure_money_share, failure_cost_share) enters only in the value rows and the result. | `careers_changed` = placements_per_full_year * (years_counted - 1) * later_years_scale_share: no success step; sentence is cost_total / careers_changed|$ per person placed | Divide by `success_adj` in the cost per placement and multiply the people-placed total (1000 * careers_changed * success_adj / cost_total), with the following op adjusted; or reword to for a charity that succeeds. | None on the result; the headline sentence and its chain become expectations. |

Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run npx tsx scripts/summaries.ts); preflight lists routes/gaps lines that this change did not introduce.

