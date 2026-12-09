# Audit: mercy-for-animals-charityevals-plant-based, round 5
Result: 0.08446 ced/$ = 0.000224 years of healthy life per 1,000 dollars (range 0.000056–0.000929, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.10). Verdict: fix needed.
Model-sha: 7dc31c8a8795f47a874bfbec149a4d06d62e58834504d83ccc34d8a41d1dd322
Rules: 0.9.2
Scope: unchanged from rounds 1-4 (2024; a fifth of the public-engagement line, four wins). Scoped round: the reviewer's finding on `luc_share_of_tonnes`, the change for it, and what it touches.
Preflight: pass (one low: stored simulation out of date, run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings. `scripts/check.ts`: all models valid.
Previous round: round 4 had no open high or medium. The reviewer's finding after it (dairy overweighted in `luc_share_of_tonnes`: no own years, no production response, no evidence step): resolved, see below.

Checked, resolved:
- Formula. Each branch's weight is meals (or servings) × credit share × delivered share × evidence step × production response × years, with the farm kg CO2e per kg meat (US for gov/gs, Brazil plus land-use for school meals, and `dairy_kg_co2e_per_serving / meat_per_meal_kg` for milk, so all four terms are per kg of meat). That is the same product the credited rows use: `gov_/gs_/sch_credited_meals` = meals × years × production_response × (evidence × counterfactual 1 × credit × delivered × missing-data), and `milk_credited_servings` = servings × years × `milk_production_response` × `milk_total_adj`. What is dropped is common to every branch (`mobiliser_share`, `missing_data_adj`, `counterfactual_adj` = 1, `meat_per_meal_kg`, 1/1000). The numerator is the school land-use term of `sch_luc_tco2`; the school denominator term is `bra + luc`, as `farm_tco2e` and `sch_luc_tco2` sum. Milk's `milk_implementation_adj` is included. Right.
- Evaluated on the model: formula share 0.2070; the exact `sch_luc_tco2 / tco2e_total` is 0.2049 (1% apart, at the default years; farm 1,687.6 t, land-use 434.9 t). Result 2.240e-4 as the reviewer says; the old formula's 2.297e-4 was 2.5% high. With the weight's stand-in years at its ends (1 and 20) the result is 2.301e-4 and 2.222e-4 (+2.7% / -0.8%): the stand-in is an unobserved fixed weight, undiscounted, and the loss against an exact share is small and stated in the explainer.
- `mix_meal_years` (judgment 1 / 5 / 20, positive, years). Anchor: the shared `win_years_counted` default and range (5, 1 to 20, `assumptions/default.json`); the explainer says why a row stands in (INV-2b), that it is fixed at the default, and bounds the error. Accepted as a judgment row. It never touches the credited rows, only the methane and air-pollution weights, so it moves the result by at most the figures above. It is a drawn input in the simulation independent of `win_years_counted` (the sim can pair 1 year with a 20-year slider); the effect is under 3% of the result, so not a finding.
- Nothing else regressed: preflight and check pass, lint 0, no sign or money row touched; `methane_share` and `air_pollution_weight` read the share as before. The cause median rose from 0.001225 to 0.002194 (other models; ×0.10 here, just inside a tenth), not from this change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `writeups/mercy-for-animals-charityevals-plant-based.md` | The check history types past results: "0.00028 to 0.00022" (round 1) and "0.00026 to about 0.00023" (round 3). The round-3 figure is now stale against the live 0.000224 and the prose should use placeholders, not typed results. The history also stops at round 3. | Lines 25 and 29 of the write-up; live result 2.240e-4 | Replace the two sentences with the change in words ("the result fell by about a fifth", "by about a tenth"), or no number; add one sentence for rounds 4 and 5 (the next-dollar fact and beneficiaries; the land-use share now weights the coffee-shop dairy by its own years, production response and evidence step, moving the result down by about 2%). Keep `{{result}}`. | none |
| 2 | low | presentation | `generated/distributions.json` | Stored simulation out of date (preflight low). | preflight | Run `npx tsx scripts/summaries.ts` before merge. | none |

Typed numbers elsewhere: `charities/mercy-for-animals.json` types no result for this model (its story uses live expressions); the model's `summary` uses `{{result}}`; the write-up's shares ("about 7%", "about 70%", "about a sixth") are not touched by this change (the share only moves the methane and air-pollution weights by about 1% of the climate part) and were not re-derived this round.

## Sources checked
None: no source or fact changed this round (the new row is a judgment anchored on a shared default, verified in `assumptions/default.json`: win_years_counted 1 / 5 / 20).

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders).
2. `@next_dollar.mercy_for_animals_plant_based` (0.23, 0.11–0.41).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10–30%).
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `sch_attribution_share_shared` (judgment).
