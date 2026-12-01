# Audit: peta-charityevals-vegan-outreach, round 4
Result: 0.2956 ced/$ = 3.374e-5 years of healthy life per 1,000 dollars (range 5.980e-6–1.611e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.427e-4 (×0.24). Verdict: pass.
Model-sha: a6512aff61a7a4341311fe5542ffb48e986d77a91a887cd16b519df81b1442c3
Rules: 0.5.1
Scope: unchanged from round 3 (PETA, Inc., year to 31 July 2025, the food share of outreach, campaigns, merchandise and the non-companion part of research, investigations and rescue; $17.05m cash). Scoped verification of one change: `dalys_bridged` now lags eaters' health gains by `@diet.meat_health_lag_years`.
Preflight: pass (lows only: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings; no invariant, peer or median finding. Joint low–high of the model's own ranges 8.484e-7–5.085e-4 (about 600×), so the summary's "several hundredfold" still holds.
Previous round (r3): no high or medium was open; r3 passed. The change since is checked below.

Change verified:
- **Formula matches the peers.** `dalys_bridged` = `dalys_total / cost_total * donor_cost_share * marginal_vs_past_average * (1 + $discount_rate) ^ -@diet.meat_health_lag_years`. The text is the same, character for character, as `dalys_bridged` in good-food-institute-charityevals and in humane-society-of-the-united-states-charityevals-plant-based. Only these three models read `@diet_effects.health_dalys_per_kg_meat` or `seafood_health_dalys_per_kg`, so every model that counts eaters' health now lags it, as facts/diet.json's explainer requires. As in GFI, the lag also covers the seafood (omega-3) term in `dalys_total`.
- **No double discounting.** I traced every row the health chain reads:
  - `kit_discounted_years` (`pv_annuity_due(1, $discount_rate, kit_years_lasting)`) discounts when the changed meals happen, not the delay until the health effect. HSUS does the same with `discounted_years`, and GFI with `discounted_years`/`wait_discount`. The lag adds the delay from meal to health effect on top, which is the intended structure.
  - The media branch has no discount.
  - `health_dalys_per_kg_meat`, `seafood_health_dalys_per_kg`, `meat_per_meal_kg` and `seafood_per_meal_kg` carry no lag or discount of their own: they are plain judgments in facts/diet_effects.json.
  - Downstream, `ced_from_daly` = `dalys_bridged * $uov_per_daly / ($chicken_vs_person * $daly_per_sad * $uov_per_daly)` adds no discount.
- **Size of the change.** At the default 4%, 1.04^-8 = 0.731, which cuts the health branch by 27%. Health was 16% of the r3 result, so the result falls about 4.3%: 0.3085 → 0.2956 (−4.2%), as observed. New shares at the defaults are about 84% climate, 12% eaters' health and 3% animals. The summary's order (greenhouse gases, then eaters' health, then the animals) still holds.
- **No stale figures.**
  - The summary uses `{{result}}` and states no health figure.
  - The story's sentence and steps are all live expressions (`ced_from_daly` and others).
  - writeups/peta-charityevals.md cites the result only as `{{result:peta-charityevals-vegan-outreach}}`, says "mostly through the greenhouse gases" (still true), and gives no health share or figure.
  - charities/peta.json holds no figure.
  - audit-r3.md's figures are that round's record and are not stale text on the site.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | Preflight reports generated/distributions.json and generated/usage.json out of date after the change. Until they are regenerated, the page's range and the fact's usage list lag the model. | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@diet.meat_health_lag_years` | facts/diet.json (judgment) | consistent | 8 years (2–15), anchored to the alcohol lag and GBD 2021's diabetes, heart-disease and cancer split. Its explainer's rule ("discounted at the shared rate by every model that counts eaters' health from meat displaced") is now met by all three models that count it. |

No sourced number changed this round, so I fetched no new source.

## Drivers
Top five (tornado) are unchanged from r3:
- `$missing_data_discount`, `$deaths_per_tco2e` and `$mobiliser_share` (shared);
- `mlk_drinks_per_store_day` (a judgment, with no data);
- `$win_years_counted` (shared).

`$discount_rate` (shared) is now eighth, partly through the new lag. `@diet_effects.health_dalys_per_kg_meat` (a shared judgment) is tenth. What would most improve the model is still any published count of plant-milk orders after the upcharges ended.
