# Audit: free-vegan-food-charityevals, round 3
Result: 27.73 ced/$ = 0.07357 years of healthy life per 1,000 dollars (range 0.000–0.3235, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×62.7). Verdict: pass.
Model-sha: a727d3be75f88773819b36219b6b3820c9cece5387169aa93aa2e7e8f81c2858
Rules: 0.8.0
Scope: round 3, a scoped verification. It checks round 2's six lows, the changes made for them, and any new high or medium those changes brought in. Round 2's low 1 changes the value, so it is the reason for this round. The programme is unchanged: a daily fortified plant-based meal for a year for each person in poor Malawian households, handed out as a monthly ration, with five years counted (year 1 setup and pilot, years 2–5 handing out food). `theoretical` without `runs`. No accounts exist.
Preflight: pass (run for this round: "passes (no blocking problem)"). Its one low line says generated/distributions.json is out of date. That line also appears on existing models (for example ai-diet-coach-charityevals), so it is not this model's. audit-model's own lint gives one medium, far-above (×62.7 the cause median). This is round 1's traced peers note: the result is a food-transfer result. It is not a finding.
Previous round: round 2 had no high or medium. Round 1's highs (1–3) and medium (4), resolved in round 2, stay resolved: `consumption_mean` and the `eaten_share` cancellation in `uov_total` are unchanged, and a scratch copy with only the old nutrition bracket gives round 2's 0.07182 exactly. Round 2's lows: 1 resolved; 2 resolved; 3 resolved; 4 partly resolved (finding 1 below); 5 resolved; 6 resolved.

How each was checked:

- **Low 1, resolved.**
  - `uov_total` now ends `* (1 + income_mortality_ratio * $life_value_multiplier) * (1 + nutrition_share)`.
  - This is the anchor's own way: world-food-programme-charityevals has `outcome_total = (dalys_direct + dalys_from_uov + dalys_from_wellby) * (1 + unmodelled_benefits_adj)`, and its `ue_nutrition_share` is one of the summed shares.
  - Scratch:
    - `nutrition_share` at 0 gives 0.07143, so the nutrition route is now exactly 3.0% of the result. That matches the route's `share` 0.03 and the write-up's "3%".
    - Putting the old bracket back gives 0.07182, round 2's headline. So this formula is the only change to the value: 0.07182 → 0.07357 (+2.4%), as round 2 estimated.
  - The explainers of `nutrition_share` ("only the non-fatal illness and lost growth") and `uov_total` still hold. The share sits on the whole value, as in the anchor, and no death is counted twice: the share is a proxy for non-fatal harm, scaled to the value.
- **Low 2, resolved.**
  - "How this model was checked" now names round 1's three highs: the claim that no one runs this in Malawi, against Mary's Meals, WFP and the government; the skipped price-year conversion; and the UNICEF sheet without the price.
  - It names the medium (the double cut) separately and adds a sentence on round 2.
  - The "about 14% poorer" matches round 1's finding 2.
- **Low 3, resolved.** The write-up's "Biggest uncertainties" now reads "a little below Mary's Meals' all-in cost of 10p, about $0.13, a meal, averaged over the countries it works in". I re-fetched marysmeals.org.uk: "Each meal costs just 10p to provide" and "We serve our meals in 16 countries around the world". £0.10 × 1.3175 = $0.132.
- **Low 4, partly resolved.**
  - Done: the crowding-out route's actor is now "Mary's Meals, WFP, the government", and its share is 0.2, matching `counterfactual_adj` 0.8. Its note adds the overlap with school meals.
  - Not done:
    - `counterfactual_adj` still cites the marysmeals.org Malawi page right after "usually a fortified maize-soya porridge". I re-fetched that page. It has "more than 1,315,000 children in Malawi", but no porridge, phala, maize or soya.
    - The write-up's route table still says 15%.
  - See finding 1.
- **Low 5, resolved.** `spoiled_share` no longer cites WFP's losses. It is a judgment with its reason ("Dry staples in sealed bags keep well over a month"), at 5% (2–10%). Its range moves the result by about ±3% (round 2), so the plain judgment is acceptable.
- **Low 6, resolved.**
  - The vouchers version now reads "about ×1.05" in both `routes` and the write-up's delivery table.
  - The other versions also agree between the two: India ×1.00, Brazil ×0.051, US ×0.011, school ×0.83, powder ×0.28, home delivery ×0.37.
  - The write-up's absolute figures follow from the new headline: India about 0.074, Brazil 0.0038 (0.051 × 0.07357 = 0.00375), US 0.0008.
  - The moves since round 2 are what the new bracket gives. It scales every version's consumption value by the same ×1.024 and leaves the animal parts unchanged. So Brazil, where about a tenth is animals and climate, falls slightly (×0.052 → ×0.051), and Malawi vouchers, about level, round to ×1.05.
  - No version is 10% or more above the one modelled.
- **New highs or mediums from the changes: none.** The only value change is +2.4%, on a sourced anchor and the site's way of counting it. The tornado's top five are unchanged.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `counterfactual_adj`, `food_cost_per_meal`, write-up "Who already does something like it" | Round 2's low 4 asked for a Mary's Meals page that describes the meal, and none was added. The porridge is still cited to pages that don't describe it. (1) `counterfactual_adj`: "usually a fortified maize-soya porridge (https://www.marysmeals.org/what-we-do/where-we-work/malawi)". That page has the 1,315,000 children but not the porridge. (2) `food_cost_per_meal`: "serves fortified porridge to schoolchildren" is cited to the UK homepage, which doesn't describe the meal. (3) The write-up's sentence "Mary's Meals serves a daily porridge of likuni phala (maize-soya blend) to about 1.3 million schoolchildren, at about 10p a meal" links only the UK homepage. That page has the 10p, but as a 16-country average, and it says "three million children" overall. It has neither likuni phala nor the Malawi 1.3 million. | Re-fetched today. The marysmeals.org Malawi page has none of "porridge", "phala", "maize" or "soya". The marysmeals.org.uk homepage has "Each meal costs just 10p to provide" and "16 countries". https://www.marysmeals.org.uk/what-we-do/where-we-work/malawi: "We currently feed more than 1.3 million children in Malawi. What meal do we provide? The meal provided is a maize and soya porridge locally referred to as likuni phala, fortified with essential vitamins and minerals." | Cite https://www.marysmeals.org.uk/what-we-do/where-we-work/malawi (retrieved 2026-12-03) for the porridge: in `counterfactual_adj` beside the existing URL, and in `food_cost_per_meal` after "fortified porridge". In the write-up, link the meal and the 1.3 million to that page, and change "at about 10p a meal" to "at about 10p a meal averaged over the 16 countries it works in", linking the homepage for that figure. | 0 |
| 2 | low | presentation | write-up route table and "How this model was checked" | The route table still gives "Crowding out other food aid … 15%". The model's route share is 0.2 and `counterfactual_adj` is 0.8. Round 2's low 4 asked for this change, and it was not made. The checking paragraph then says round 2's small findings "are fixed", which overstates it until this and finding 1 are done. | Write-up line 49 against `routes` "Crowding out other food aid" (`share` 0.2). | Change the table's 15% to 20%. Once finding 1 is fixed, the sentence "are fixed" holds as written. | 0 |

## Routes

Round 3 is scoped, so my route list from round 1 stands and was not redone. Changes to `routes` since round 2:

- "Better-fed children…": its 3% now holds (scratch, above).
- "Crowding out other food aid": its actor and share were corrected (low 4).
- The version ratios: re-run for the new bracket and consistent with it (low 6).

No route is newly missing. None counts a change twice: the nutrition share is non-fatal only, beside the shared deaths averted, as in the anchor model. No steelman inflation was found.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| food_cost_per_meal | https://www.marysmeals.org.uk/ | verified | "Each meal costs just 10p to provide, and £19.15 serves a child a daily school meal for a whole school year." It also says "We serve our meals in 16 countries around the world". ×1.3175 (facts: fx.usd_per_gbp_2025) = $0.132, all in. The page doesn't describe the meal (finding 1). |
| counterfactual_adj | https://www.marysmeals.org/what-we-do/where-we-work/malawi | verified (reach only) | "Mary's Meals is serving more than 1,315,000 children in Malawi". There is no porridge on this page (finding 1). |
| counterfactual_adj, food_cost_per_meal, write-up (proposed) | https://www.marysmeals.org.uk/what-we-do/where-we-work/malawi | verified | "We currently feed more than 1.3 million children in Malawi … The meal provided is a maize and soya porridge locally referred to as likuni phala, fortified with essential vitamins and minerals." |
| nutrition_share | world-food-programme-charityevals `ue_nutrition_share`, `outcome_total` | verified | {0, 0.03, 0.08}, applied as `× (1 + unmodelled_benefits_adj)` to the whole outcome. The new `uov_total` follows it. |
| spoiled_share | none | judgment | Reasoned judgment, no longer citing an absent WFP figure (low 5). |

## Drivers
- Top 5 (tornado), unchanged from round 2:
  1. `@aid_value.income_mortality_uov_ratio`: shared judgment; 0.01355–0.1636.
  2. `missing_data_discount`: slider; 0.01471–0.1471.
  3. `retail_value_per_meal`: judgment, $0.08–0.25; 0.04095–0.1160.
  4. `daly_per_child_death`: slider; 0.04955–0.09758.
  5. `food_cost_per_meal`: judgment anchored on Mary's Meals' verified 10p; 0.09319–0.05177.
- `distribution_cost_per_meal`, `uov_per_ln_consumption`, `counterfactual_adj` and `recipients_consumption_share` follow.
- The model's own joint low–high is 0.0066–0.48. About a fifth of draws are at zero, as I4's closing gives.
- What would most improve the model, as in round 2: a Malawian market price for the ration (FEWS NET or Malawi's market price bulletins) for `retail_value_per_meal`. Then a cost per ration split into food and delivery from Mary's Meals' or WFP Malawi's accounts for `food_cost_per_meal` and `distribution_cost_per_meal`.

Verdict: pass. Round 2's lows 1, 2, 3, 5 and 6 are resolved, and low 4 is partly resolved. The value change from low 1 (+2.4%, 0.07182 → 0.07357) checks out and brings in no new high or medium. Findings: 2 low (the builder's to fix; they do not reopen a round).
Model-sha: a727d3be75f88773819b36219b6b3820c9cece5387169aa93aa2e7e8f81c2858

Re-stamped (3 Dec 2026): Round 3's two lows fixed: Mary's Meals' Malawi page cited for the porridge, the 10p said to be a 16-country average, the write-up's crowding-out share 20%. Values unchanged. Mechanical: headline unchanged, against 2116787f.

Re-stamped (3 Dec 2026): social_spillover_share's side_effect tag changed from factor to added (it enters as 1 + share), so the side-effects slider removes it; values at the defaults unchanged. Mechanical: headline unchanged, against 32c04cae.
