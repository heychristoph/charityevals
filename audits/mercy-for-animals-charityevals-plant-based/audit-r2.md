# Audit: mercy-for-animals-charityevals-plant-based, round 2
Result: 0.08281 ced/$ = 0.000220 years of healthy life per 1,000 dollars (range 0.000049–0.00099, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00123 (×0.18). Verdict: fix needed.
Model-sha: 6debda9ff91a55a15bd07ba0300f8974c0d1ee7eddc1ed96c22475d5c0feb455
Rules: 0.9.1
Scope: unchanged from round 1 (2024; a fifth of the public-engagement line, $3.25M, $4.50M with overhead; four wins).
Preflight: pass (one low: stored simulation out of date). audit-model: lint 0 findings; `npm run check` passes.
Previous round:
- 1 (high, next dollar misses the end of the Brazilian grants): resolved. New `@next_dollar.mercy_for_animals_plant_based` 0.26 (0.12–0.45) = 0.75 × 0.6 × (0.30 ÷ 0.5) × 0.95, US spending share a ranged judgment (30–70%), Schedule F of both returns cited; `marginal_vs_past_average` reads it. The 0.30 matches the model's beneficiaries (USA 0.28, CAN 0.02).
- 2 (medium, institutions' savings missing): resolved in structure (rows per 2.23 with the shared payer multiples, `mcpf`, survey-scale Brazil consumption, `side_effect: added`, uov bridge, route modelled), but the new branch carries one wrong cut: finding 1 below.

Scope of this round: the two findings above and the changes for them and for the lows (`sch_new_meals` recipe, land-use carbon, gap wording, write-up).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | double-counting | `sav_uov` | New in this round's changes: the savings take the meal branches' credited meals, which include `evidence_adj` (0.55). That row's own explainer says what it holds: "diners may eat more meat at other meals". Whether diners eat meat elsewhere doesn't change what the canteen saves on the meals it serves, so the savings are cut for a doubt that isn't theirs. The builder already takes `production_response` back out for the same reason; `evidence_adj` is the same case (2.23's analogue: a fixed sum takes "all but the evidence step"). | Rows `gov_credited_meals`, `gs_credited_meals`, `sch_credited_meals` (× `*_total_adj`, which × `*_evidence_adj` = `evidence_adj`); `evidence_adj` explainer | Divide each branch's term in `sav_uov` by its `*_evidence_adj` as well as by `production_response`: `((gov_credited_meals / gov_evidence_adj * us_public_payer_uov_per_dollar + gs_credited_meals / gs_evidence_adj * gs_payer_uov_per_dollar) * sav_usd_per_meal_us + sch_credited_meals / sch_evidence_adj * sav_usd_per_meal_bra * bra_public_payer_uov_per_dollar) / production_response`, and say so in the explainer. Recheck the US share of the result in the next-dollar fact (barely moves). | +14% (scratch run: 0.000220 → 0.000250; savings alone are 17% of the result now) |
| 2 | low | structure | `luc_share_of_tonnes` | Leaves the coffee-shop dairy tonnes out of the denominator, so methane's share is a shade low (builder: about −1%). | row explainer | Add `milk_shops`-branch tonnes on the same basis (servings × credit × delivered share × `dairy_kg_co2e_per_serving`) to the denominator. | about +1% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.mercy_for_animals_plant_based` (Schedule F 2025: NA 2,057,391, South Asia 673,568, no South America; 2024: South America 4,700,000) | https://projects.propublica.org/nonprofits/organizations/542076145/202642799349300724/full ; …/202502259349301135/full | verified (round 1 reading of both returns) | Matches the quote. |
| sch_running_meals_2025 | https://file-cdn.mercyforanimals.org/mfaorg.wpenginepowered.com/sites/2/2026/07/2025-Annual-Report-PAGES.pdf p. 11 | verified (round 1) | "more than 700 schools ... over 16 million plant-based meals" |
| expenses_2018 … expenses_2024 | https://projects.propublica.org/nonprofits/organizations/542076145 | verified (round 1) | Identical to the corporate model's rows. |
| expenses_2025 | 2025 Form 990, Part I line 18 | verified (round 1) | 18,573,157 |
| `@diet_effects.bra_school_meat_luc_kg_co2_per_kg` | facts/diet_effects.json | shared fact | Read as in ai-plant-based-menus-charityevals. |
| `sav_usd_per_meal_us`, `sav_usd_per_meal_bra` | (judgments; anchors Friends of the Earth 2017 Oakland USD case study, PNAE per-pupil transfer) | judgment with anchors | Ranges include zero/negative as round 1 asked. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders).
2. `@next_dollar.mercy_for_animals_plant_based` (0.26; estimate on a judged US spending share).
3. `@welfare_ranges.fish_vs_chicken` (shared; fish dominate the reference meal, owner question from round 1 stands).
4. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10–30%).
5. `evidence_adj` and `sch_attribution_share_shared` (judgments).

Peers: ×0.18 the cause median, inside the cause's spread; the gap is credit (four shared wins × mobiliser share against a fifth of a large line) and now the lower next-dollar figure, both supported by the evidence. What would most improve the model: MFA's split of plant-based spending between the US and Brazil, and whether grants to Brazil resume in 2026.
