# Audit: free-vegan-food-charityevals, round 2
Result: 27.07 ced/$ = 0.07182 years of healthy life per 1,000 dollars (range 0.000–0.3332, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001173 (×61.2). Verdict: pass.
Model-sha: 996f28815033e5e4e7515256ab05e69d009745ca9e8284eb3c9ea5b827355aa3
Rules: 0.8.0
Scope: round 2, a scoped verification. It checks round 1's highs (findings 1–3), its medium (finding 4), the changes made for them, and any new high or medium those changes brought in. The programme is unchanged: a daily fortified plant-based meal for a year for each person in poor Malawian households, handed out as a monthly ration, with five years counted (year 1 setup and pilot, years 2–5 handing out food). `theoretical` without `runs`. No accounts exist.
Preflight: pass (preflight-r2.txt). Its one low line says generated/distributions.json is out of date. That line also appears on existing models after scripts/summaries.ts has run, so it is not this model's. audit-model's own lint gives one medium, far-above (×61.2 the cause median). This is round 1's traced peers note: the result is a food-transfer result. It is not a finding.
Previous round: 1 (high, Mary's Meals and the existing food aid in Malawi): resolved. 2 (high, `consumption_mean` conversion): resolved. 3 (high, `food_cost_per_meal` source): resolved. 4 (medium, the food's value cut twice by `eaten_share`): resolved.

How each was checked:

- **Finding 1, resolved.**
  - The write-up's "Who already does something like it" now names Mary's Meals (about 1.3 million schoolchildren, likuni phala, about 10p a meal), WFP and the government's lean-season rations. It says that what the idea adds in Malawi "is more food aid, not the vegan element". The old false sentence now reads "No one gives free food at scale in Malawi in order to spare animals", which is true.
  - `counterfactual_adj`'s explainer names Mary's Meals beside WFP and the government. It says the charity serves households these don't feed at home, and keeps 0.8 (0.6–1).
  - The summary carries the sentence the fix asked for.
  - Malawi stays the placement, and `routes` gives the reason against India, the close alternative.
  - The write-up does not name the site's own WFP model. Preflight blocks site prose that names peer models, and site text must not compare with other charities, so leaving it out follows the rules and is not an open part of the fix.
  - I re-fetched the Mary's Meals Malawi page: "Mary's Meals is serving more than 1,315,000 children in Malawi".
- **Finding 2, resolved.** `consumption_mean` now uses exactly the shared formula. It computes to $308.90, identical to world-food-programme-charityevals' `cons_mwi` ($308.90; scratch compute of both models).
- **Finding 3, resolved.**
  - `food_cost_per_meal` is now a judgment anchored on a verified quote. The Mary's Meals UK homepage, fetched today, says: "Each meal costs just 10p to provide, and £19.15 serves a child a daily school meal for a whole school year."
  - At facts: fx.usd_per_gbp_2025 (1.3175) that is $0.132 all in. The model takes $0.10 for the food alone, for a larger ration with beans and oil (range $0.06–0.18). That is a reasoned best guess inside the anchor, not a mismatch.
  - The UNICEF spec sheet is now cited only for 380 kcal per 100 g, which round 1 verified.
  - The model's all-in $0.19 a meal ($0.10 food, fortification, $0.08 delivery), against Mary's Meals' $0.13, is consistent with a 500 kcal ration and paid distribution, against a school porridge cooked by volunteers.
- **Finding 4, resolved.**
  - `uov_total` reads `people_per_later_year / eaten_share * (1 - spoiled_share)`, so `eaten_share` cancels out of the food's value. Only spoilage and waste ({0.02, 0.05, 0.1}) cut it.
  - `eaten_share` stays on the animal, climate and health rows (`meals_eaten_credited`, `people_per_later_year`).
  - Resale below the food's price stays in the shared in-kind value, and diversion stays in `implementation_adj`. Each loss is cut once.
  - Scratch: `spoiled_share` at 0 gives 0.07560 (+5.3%), as expected.
- **New highs or mediums from the changes: none.**
  - The headline moved 0.07346 → 0.07182 (−2.2%). This is the net of finding 2 (−13%), finding 4 (+12%), the nutrition share (+0.5%) and the small lows. It matches round 1's estimate that the fixes nearly offset.
  - The re-run version estimates put India level with Malawi (×1.00). My rough check with the shared consumption chain agrees with "about level". It uses India's 2022–23 household survey mean consumption at about $700 a person a year at market prices, three fifths of it about $420, and a $0.33 meal at the shared in-kind value 0.8 against $0.23 a meal. That gives about ×0.9 to ×1.0 Malawi's ln gain per dollar.
  - No version is now above the one modelled by 10% or more. Malawi vouchers, at ×1.06, are 6% above it, under the 10% bar for a finding. They are ruled out with a reason that holds: the restriction doesn't bind, so the version has no vegan element.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation / comparability | `nutrition_share`, `uov_total`, route "Better-fed children…", write-up route table | The nutrition share is added inside the bracket, `(1 + income_mortality_ratio * $life_value_multiplier + nutrition_share)`. So it is 3% of the consumption value alone: about 0.55% of the result, not the "3%" in the route's `share` (0.03) and in the write-up's route table. The model it is anchored on (world-food-programme-charityevals) applies its `ue_nutrition_share` to the whole value, deaths included: `outcome_total = (…) * (1 + unmodelled_benefits_adj)`. | Scratch: `nutrition_share` at 0 gives 0.07143 (−0.55%). Applying it as `… * (1 + income_mortality_ratio * $life_value_multiplier) * (1 + nutrition_share)` gives 0.07357 (+2.4%). | Follow the anchor's way: in `uov_total`, change `… * (1 + income_mortality_ratio * $life_value_multiplier + nutrition_share)` to `… * (1 + income_mortality_ratio * $life_value_multiplier) * (1 + nutrition_share)`. The route's 0.03 and the write-up's "3%" then hold. | +2.4% (0.07182 → 0.07357). |
| 2 | low | presentation | write-up "How this model was checked" | It says round 1's three highs were the consumption conversion, the double cut on the food's value and the UNICEF price. Round 1's highs were the Mary's Meals and existing food aid scope (finding 1), the conversion (2) and the price source (3). The double cut was the medium (4). As written, the scope finding, the most material change to the write-up's claims, isn't mentioned. | audit-r1.md table, findings 1–4. | Rewrite the sentence along these lines: "Round 1 found three high-severity problems: the write-up said no one gives free plant-based food at scale in Malawi, when Mary's Meals, WFP and the government do (now named, and the idea claims only more food aid there); the households' consumption skipped the shared price-year conversion; and the cited UNICEF sheet did not hold the food price. It found one medium-severity problem: the food's value was cut twice for food sold on or shared." | 0 |
| 3 | low | presentation | write-up "Biggest uncertainties"; `food_cost_per_meal` | "bought in bulk for about {{row:food_cost_per_meal}} (Mary's Meals' cost of a meal of likuni phala)" makes $0.10 sound like Mary's Meals' figure. Mary's figure is 10p, about $0.13. It is all in, for a school meal, and a global average over 16 countries. The model's $0.10 is the food alone, a judgment below that figure. | marysmeals.org.uk: "Each meal costs just 10p to provide", next to "We serve our meals in 16 countries". | Change the parenthesis to "(our judgment for the food alone, below Mary's Meals' all-in cost of about 10p, some $0.13, for a school meal)". | 0 |
| 4 | low | source | `counterfactual_adj`, route "Crowding out other food aid" | The explainer cites the Mary's Meals Malawi page for "usually a fortified maize-soya porridge (likuni phala)". That page shows the 1,315,000 children but not the porridge. The crowding-out route's actor is still "WFP, the government", without Mary's Meals. Its share, 0.15, doesn't match the 20% cut. | Fetched page: the reach is there, and "phala" and "porridge" are absent. | Add a Mary's Meals page that describes the meal (its "our meals" or likuni phala page) as a second URL for the porridge. Set the route's actor to "Mary's Meals, WFP, the government" and its share to 0.2, and change the write-up's 15% to 20%. | 0 |
| 5 | low | source | `spoiled_share` | "WFP reports post-distribution losses of a few per cent" has no citation. | Row explainer. | Cite a WFP post-distribution monitoring report or WFP's annual performance report's food-loss figure (the share of commodities lost after delivery), with its year. | 0 (its range moves the result about ±3%) |
| 6 | low | presentation | write-up delivery table, route "Version: plant-food vouchers at Malawian markets" | The write-up gives Malawi vouchers ×1.06, and the route note gives "about ×1.1". | Both texts. | Use one figure in both: ×1.06 if that is the re-run. | 0 |

## Routes

Round 2 is scoped, so my route list from round 1 stands and was not redone. The changes to `routes` were checked:

- The new "Better-fed children…" entry covers round 1's finding 5. Its share is overstated (finding 1 above).
- The emissions entry now says the extra food's own emissions are not counted, which matches every model that values consumption.
- The version notes were re-run. India is level with Malawi, and my rough check agrees (above). Brazil (×0.052), the US (×0.011) and the delivery versions are well below.

No route is newly missing. None counts a change twice: the nutrition share is non-fatal only, beside the shared deaths averted. No steelman inflation was found.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| food_cost_per_meal | https://www.marysmeals.org.uk/ | verified | "Each meal costs just 10p to provide, and £19.15 serves a child a daily school meal for a whole school year." It is a 16-country average, all in. ×1.3175 (facts: fx.usd_per_gbp_2025) = $0.132. The $0.10 food-only best guess is a judgment inside it. |
| food_cost_per_meal (kcal) | https://www.unicef.org/supply/media/21071/file | verified in round 1 | 380 kcal per 100 g, now the only use of this file. |
| counterfactual_adj | https://www.marysmeals.org/what-we-do/where-we-work/malawi | verified (reach) | "Mary's Meals is serving more than 1,315,000 children in Malawi". The porridge isn't on this page (finding 4). |
| consumption_mean | facts: survey_consumption.mwi_*, cpi.usa_2021/2024 | verified | Shared formula, $308.90, equal to the WFP model's `cons_mwi`. |
| spoiled_share | none | judgment, uncited anchor | Finding 5. |

## Drivers
- Top 5 (tornado):
  1. `@aid_value.income_mortality_uov_ratio`: shared judgment.
  2. `missing_data_discount`: slider.
  3. `retail_value_per_meal`: judgment, $0.08–0.25, consistent with the 1.5 retail-to-bulk ratio of in-kind food aid.
  4. `daly_per_child_death`: slider.
  5. `food_cost_per_meal`: judgment, now anchored on Mary's Meals' verified 10p a meal.
- `distribution_cost_per_meal`, `uov_per_ln_consumption`, `counterfactual_adj` and `recipients_consumption_share` follow.
- The model's own joint low–high is 0.0066–0.45. About a fifth of draws are at zero, as I4's closing gives.
- What would most improve the model: a Malawian market price for the ration (FEWS NET or Malawi's market price bulletins) for `retail_value_per_meal`. Then a cost per ration split into food and delivery from Mary's Meals' or WFP Malawi's accounts for `food_cost_per_meal` and `distribution_cost_per_meal`.

Verdict: pass. Round 1's three highs and one medium are resolved, and no new high or medium was found. Findings: 6 low (the builder's to fix; they do not reopen a round).
Model-sha: 996f28815033e5e4e7515256ab05e69d009745ca9e8284eb3c9ea5b827355aa3
