# Audit: ai-grant-evaluator-charityevals, round 9 (scoped verification of round 8's fixes)
Result: 3.848e-4 uov/$ = 0.007536 years of healthy life per 1,000 dollars (range 4.357e-4 to 0.05451, 0% of draws at or below zero, as audit-model prints them); cause median 0.3097 (x0.0243). Verdict: pass.
Model-sha: bb2dfc083d28b567627d8b9e1aab49de6ff4818fa0eed30e3f45a7716a8de1c9
Rules: 0.10.1
Scope: as round 8 (idea model, free open AI scorer, five years); only round 8's highs and mediums and what the fixes touched.
Preflight: pass (lows only: stored simulation and usage.json out of date, expected).
Previous round: finding 1 resolved; finding 2 resolved; finding 3 resolved; finding 4 resolved (one low remains, L1). Lows 5, 6, 7 also fixed; 8 pending (summaries.ts).

Checks. 1: independent_evaluation_per_year is `@forecasting_org.independent_eval`, no typed value; explainer says it reads the shared figure. 2: fb_work_years = @catastrophe.field_work_years (5, 2-10), fb_staff_career_years gone, fb_staff_work_dollars reads fb_work_years; staff 0 at the best guess, so only the tail moves; alumni rule intact (counterfactual share, wait, own result per dollar, cap via min). 3: small_fund_counterfactual_adj 0.25 (0.1-0.5), explainer names Manival, Graev, grantmaking.ai (noted as a database, not a scorer), Karma, Benevity, Bonterra, ActionFunder, Reviewr and says what the open scorer adds; result 0.0108 to 0.00754 (-30%, as I estimated -25% plus the other fixes). No stale 35% in prose (only "lowered from 35%"). 4: LTFF replaced by the Transformative AI Fund in summary, rows and facts/meta.json explainer; the fund is still counted at about $10M "no budget published", inside the market range ($62M-$255M). SFF totals: I fetched survivalandflourishing.fund/2025/recommendations ("expected to be distributed in association with this round is $34.92MM") and /2026/recommendations ($63.64MM): both verified. 5-7: fb_staff_people no longer x validation_success_chance; own_tooling_scored_share explainer uses the live token (0.35); failure_cost_share divides by total_expenses. MECE with siblings and route shares unchanged in kind; no new typed copy.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | SFF resource note | The second source for the 2025 total cites longtermwiki.com/funding-rounds/xv1syJ1H8z, which redirects to an AI Futures Project $2M grant page and has no $34.33M; the note's "search-snippet figures" are right, but the cited link does not show them. | fetch 9 Dec 2026 (no 34.33 on the page) | Replace the link with survivalandflourishing.fund/2025/recommendations and /2026/recommendations, which carry $34.92MM and $63.64MM. | none |
| L2 | low | presentation | generated/distributions.json, usage.json | Out of date. | preflight | Run summaries.ts. | range only |
| L3 | low | sensitivity | result vs peers | Result is 0.024x the cause median (audit-model's far-below). Explained by the mechanism (second-order route: about 6% of scored grants, 15% adoption, 50% validation, 30% mobiliser share), as in round 8; no row found wrong. | audit-model | none | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| grant_evaluator_market_gcr | survivalandflourishing.fund/2025/recommendations, /2026/recommendations | verified | $34.92MM (2025), $63.64MM (2026); the home page shows an older $21.29MM |
| LTFF closure | funds.effectivealtruism.org/funds/transformative-ai | verified in round 8 | text now matches |
| second source for 2025 total | longtermwiki.com/funding-rounds/xv1syJ1H8z | mismatch | different page (L1) |

## Drivers
mobiliser_share, missing_data_discount, ai_catastrophe_chance (shared), adoption_share, win_years_counted, then small_fund_counterfactual_adj (now anchored on named tools) and the market size.
