# Audit: good-food-institute-charityevals, round 5
Result: 3.641 ced/$ = 4.157e-4 years of healthy life per 1,000 dollars (range 2.094e-5 – 3.642e-3, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×2.7). Verdict: pass.
Model-sha: 0ee0548778854ed69f7b3269047b845b72bc45539327648e016032b5d0f8f26d
Rules: 0.5.1
Scope: unchanged (all 2024 programmes, $26.5m, as one chain). Scoped verification of one change made for another model's audit (humane-society-of-the-united-states-charityevals-plant-based round 2, finding 2; `git diff 6fe5404b d3be6f5b`): `dalys_bridged` now discounts the eaters' health gain by the new shared lag `@diet.meat_health_lag_years` (8 years, 2–15). No full re-audit; the model was not re-stamped, so this round carries its receipt.
Preflight: pass (run on the committed model: no blocking line; two generated/ lows, the simulation and usage files out of date until `npx tsx scripts/summaries.ts`). audit-model: one mechanical medium (spread, own ranges ×72,332), unchanged in kind since round 2 and answered there: nothing in the chain is measured, and the summary says so.
Previous round: round 4 had no high or medium.

The change: `dalys_bridged = dalys_total / cost_total * donor_cost_share * marginal_vs_past_average * (1 + $discount_rate) ^ -@diet.meat_health_lag_years`, with an explainer. The rest of the model is byte-identical to 6fe5404b. Effect: 1.04^-8 = 0.731 on the health part; result 4.617e-4 → 4.157e-4 (−10.0%), page range 1.750e-5–4.459e-3 → 2.094e-5–3.642e-3. Split now (engine `compute`): tonnes `ced_from_tco2e` 2.511 of 3.641 ced/$ (69%), eaters' health `ced_from_daly` 1.094 (30%), animals 0.036 (0.99%); before, 62% / 37% / 0.9%.

Is the 8-year lag right for GFI's eaters too? Yes. The lag is the biology from eating less red and processed meat to the healthy years gained (diabetes and heart disease within a few years of the change, their healthy years lost spread over decades after onset; colorectal and breast cancers over a decade or more), which does not depend on who sells the meal or where. GFI's eaters are mostly adults in high- and middle-income markets, the same diseases and the same risk curves as US institutional diners, and `health_dalys_per_kg_meat` already carries the differences in burden per kg. One shared figure for both models is the site's one way. It is applied after `discounted_years` (which already includes GFI's `wait_discount` for the market gain to arrive): the wait is until the meal is not eaten, the lag from then until the health gain, so nothing is discounted twice. `story.ts --check`: story holds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `summary` | "nearly two thirds from the greenhouse gases … about a third from eaters' health … under one percent from the animals": the tonnes are now 69%, over two thirds; health 30% and animals 0.99% still fit. | Split above. | Change "nearly two thirds" to "about two thirds". | none |
| 2 | low | presentation | writeups/good-food-institute-charityevals.md, "Health" bullet and the checked paragraph | The bullet doesn't say the health gain is counted years later, and the audit history doesn't mention the change. | Write-up lines 33, 55. | Add to the bullet: "counted about 8 years after the meal (the site's shared lag, 2 to 15 years), discounted at the shared rate"; add to the history: "A later shared change discounted the eaters' health for the years before it comes, lowering the result by a tenth." | none |
| 3 | low | normalization | `dalys_per_meal` (seafood term) | The lag is red and processed meat's, but it also discounts the seafood term (lost omega-3, a heart-disease effect that comes sooner). The seafood term is about 2% of the health part. | `dalys_per_meal` = 0.97 × 0.15 × 1e-5 + 0.03 × 0.2 × (−5e-6). | Leave it, or say in `dalys_bridged`'s explainer that the seafood term (2% of it) takes the same lag. | under 0.2% |
| 4 | low | source | `@diet.meat_health_lag_years` | The fact's explainer names cancers as most of the burden; GBD 2021 puts at least as much on type 2 diabetes and heart disease. The same finding as humane-society-of-the-united-states-charityevals-plant-based round 3 #3, with its fix (reword the anchor; value can stay). | PMC12518099: processed meat, 6.1 million DALYs of type 2 diabetes in 2021; PMC13586013. | As there. | +2% at 6 years |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@diet.meat_health_lag_years` (anchor) | Europe PMC: PMC12518099, PMC13586013 | finding 4 | the lag's anchor reads the burden as mostly cancers; diabetes and heart disease are at least as large |
| `@alcohol.health_lag_years` (reference class) | facts/alcohol.json; models/global-health/concentric-policies-charityevals.json | verified | the same formula form, `(1 + $discount_rate) ^ -lag` |

## Drivers
1. `alt_share_gain` (judgment): 6.93e-5 – 2.08e-3.
2. `$mobiliser_share` (shared slider): 6.93e-5 – 1.39e-3.
3. `$win_years_counted` (shared slider): 8.98e-5 – 1.27e-3.
4. `leverage_funging_adj` (judgment, anchored on public research funding's crowd-in): 1.60e-4 – 1.60e-3.
5. `$missing_data_discount` (shared slider): 8.31e-5 – 8.31e-4.

`health_dalys_per_kg_meat` is #7 (2.25e-4 – 1.05e-3); the new lag is outside the top 12 (2 to 15 years moves the result about +8% to −7%). Peers: ×2.7 the cause median, no gap to explain.
