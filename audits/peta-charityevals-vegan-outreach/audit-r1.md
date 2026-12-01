# Audit: peta-charityevals-vegan-outreach, round 1
Result: 0.008640 ced/$ = 9.863e-7 years of healthy life per 1,000 dollars (range 3.917e-8–9.869e-6, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.234e-4 (×0.0080). Verdict: fix needed.
Model-sha: 3d951d793a5299e06fd58dc636e43309c9591b98be3227e13e192ab55dee8327
Rules: 0.5.1
Scope: PETA, Inc., year to 31 July 2025 (audited statements). Food and vegan-eating work: 38% (`@peta.outreach_share_food`) of public outreach and education ($25.10m), international grassroots campaigns ($16.48m) and merchandise ($0.55m), plus the food part of research, investigations and rescue ($28.80m) once its companion share (45%) is taken out. That is $22.69m of $70.92m programme spending, and it matches charities/peta.json's `vegan-outreach` line. The three PETA lines add up to the programme total ($31.06m + $22.69m + $17.17m). There are three branches: starter kits (92,800 requests), social-media views (100m) and the plant-milk upcharges won (Starbucks in November 2024, then about 17,000 more stores). Farm investigations, billboards, the slaughter-truck tour and the other food campaigns are in `unmodelled_benefits_adj` (+25% good, −10% backfire). No programme is missing.
Preflight: pass (lows only: generated/ out of date).
Previous round: none (round 1).

Mechanical (audit-model): lint 0 findings; invariants none. Two mediums:
- far-below (×0.008 of the cause median). The row behind it is found: finding 1 (no climate or health effect from the replaced meals). With finding 1 fixed, the result is about ×0.43 of the median, so no gap remains to explain.
- spread: see finding 2.

`estimate_basis` `past_average` is accepted. The cost is the year's whole food budget, much of it campaigns and investigations whose wins are not items bought at a known price. Kit requests and views are not bought at a known price either (normalization.md 2.10). `@next_dollar.peta` (46%, 20–80%) is sourced and dated 2026-11-28.

Checked and consistent with the peers:
- `meal_mix_vs_reference` 1.5 (0.75–3) is the site's US meal ratio (normalization.md 2.9).
- `production_response`, `sads_per_meal_replaced`, `sads_per_dairy_meal_replaced` and the meal species shares are the shared figures.
- The species step uses 2024 SADs on every `ced_` row.
- The plant-milk win counts `$win_years_counted` with no wait, credit `"win"` × `mobiliser_share`, and no compliance cost (the surcharge is a transfer, as its explainer says).
- Kits and views are flows counted once.
- Every branch is thin, so it takes `$missing_data_discount`.
- The good of animals never bred comes through the shared meal figure (normalization.md 2.25).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | missing-adjustment | `ced_per_donor_dollar` (no climate or health rows) | The meals and the dairy servings replaced also avoid greenhouse gases, and the replaced meat has health effects on the eaters. The site's other charityevals diet-change model, good-food-institute-charityevals, counts both for the same physical change: `tco2e_total` → `tco2e_bridged` → `ced_from_tco2e`, and `health_dalys_per_kg_meat` (a side effect) → `ced_from_daly`. Here neither is a row, and neither is in `unmodelled_benefits_adj`'s list. That breaks one consistent way and leaves out a known effect (normalization.md 2.16, 2.17). PETA's own 990 claims both ("a positive impact on the planet and themselves"). The milk branch is a small share of the SADs (2%) but credits 4.9m discounted dairy servings, so it carries most of the tonnes. | GFI model rows `tco2e_per_meal`, `dairy_kg_co2e_per_meal` (0.55 kg per 250 ml, Poore and Nemecek), `methane_share` (0.45), `air_pollution_weight` (0.2, Domingo et al. 2021), `ced_from_tco2e`, `health_dalys_per_kg_meat`. Scratch copy below. | (1) Add the climate rows as in the GFI model. `kg_co2e_per_meal` is a judgment from Poore and Nemecek's per-kg figures for the US mix of an animal-product meal (about 1.5 kg, 0.7–3). `kg_co2e_per_dairy` is 0.55 (0.2–1.5). Add `methane_share`, `air_pollution_weight` and `extra_deaths_per_tco2e` 0. Then `tco2e_total = (kit_meals*kit_discounted_years*production_response*kit_total_adj + med_meals*production_response*med_total_adj) * kg_co2e_per_meal/1000 + mlk_servings*discounted_years*production_response*mlk_total_adj * kg_co2e_per_dairy/1000`, `tco2e_bridged = tco2e_total/cost_total*donor_cost_share*marginal_vs_past_average`, and `ced_from_tco2e` copied word for word from the GFI model. (2) Add an eaters'-health side effect: kg of meat per meal × `health_dalys_per_kg_meat`, bridged by `ced_from_daly`. (3) Sum both into `ced_per_donor_dollar`. Better still, put the per-kg emissions and health judgments in facts/ (sad_factors or climate), so both diet models read one figure. Then update the summary, the story and `beneficiaries` (climate deaths are worldwide). | Climate alone at the values above: 9.86e-7 → 5.32e-5 (×54; 3,181 t, 84% of it from the milk branch). Health adds about 0.08 ced/$ more (about ×10 of today's result on its own). |
| 2 | medium | sensitivity | summary | With shared assumptions and facts at their best, the model's own ranges span 5,898× (6.5e-9–3.8e-5). The summary names the biggest uncertainties but doesn't say the figure is mostly uncertainty. | audit-model spread line. | After finding 1, re-run audit-model. If the spread is still over 1,000×, add one sentence to the summary: "the model's own ranges together span more than a thousandfold, so the figure is mostly uncertainty" (as the Dogs Trust model does). | none |
| 3 | medium | source | `med_meals_per_view` (tornado #6, the model's biggest own judgment) | Part of the anchor ("online-ad trials of this kind have found no detectable effect") names no study. The step from a trial's 0.35 meals a week to 0.01 meals per view isn't shown as arithmetic. 90 million of the 100 million views are one stunt video (the 990's "Memorial Day dog BBQ demo video"). | Row explainer; Form 990 Schedule O. | Cite the online-ad and video trials the explainer means (title, year, URL, the effect and its interval), or drop the clause. Show 0.01 as (trial meals per participant over the effect's duration) × (a view's share of a full exposure) × (share of views by people who could change), each a stated number. Keep the 0.001–0.05 range unless the arithmetic moves it. | none at the defaults; range ends −43% / +190% |
| 4 | low | source | `kit_effect_smd` low end | The best value and the interval are verified (abstract: "SMD = 0.07 (95 % CI: [0.02, 0.12])"). The low end, 0.01, is called "the authors' estimate corrected for publication bias", but that isn't in the abstract. The full text (PMC12376840) couldn't be reached from here. | Europe PMC abstract. | Quote the corrected estimate and its table or page in `source`, or set the low end to the interval's 0.02. | −(small); low end only |
| 5 | low | normalization | `poe_spend`, `total_expenses`, `program_expenses` | Donated goods and services ($4,822,343, of which $4,489,905 is advertising in the programmes, AFS note 11) are inside cost_total. Convention 2 says donated goods are never in `cost_total`: they come off both sides of the overhead ratio, and the donors' share goes into credit. | AFS p. 4 and note 11, p. 30. | Add `in_kind_program` 4,754,070 and `in_kind_total` 4,822,343 (observed, note 11). Take the advertising out of `poe_spend` and the totals out of `program_expenses` and `total_expenses`. Lower each branch's `*_attribution_share_shared` by the donated share of its food outreach (about 7%). | cost alone +7% (9.86e-7 → 1.06e-6); about 0 net |
| 6 | low | normalization | `production_response` on `mlk_outcome` | The dairy servings take chicken's 0.76. The shared fact's own explainer gives milk 0.56 (Norwood and Lusk). Once finding 1 is fixed, the milk branch dominates the result, so this matters. | facts/sad_factors.json `production_response` explainer. | Add a shared `@sad_factors.production_response_milk` (0.56, a range) and read it on every dairy path: here and in the GFI model's dairy meals. | −0.5% today; about −22% after finding 1 |
| 7 | low | source | `mlk_drinks_per_store_day` | Five extra plant-milk drinks per store a day is a judgment with no data. After finding 1 it becomes a top driver (milk carries 84% of the tonnes). | Row explainer. | Anchor it on any published post-change figure: a chain's or an analyst's report of plant-milk share after the surcharge ended, or a price-elasticity study for coffee add-ons. Say which in the explainer, and keep the 1–15 range. | none today |

Outside this model: the shared write-up (writeups/peta-charityevals.md, "What drives the result") says the main model "is lower than the farm-animal campaign models". That compares with other models (the lint's `comparison` code), so it is a high for the main model's audit. It is left to that audit.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| poe_spend, igc_spend, rir_spend, merch_spend, program_expenses, total_expenses | https://www.peta.org/wp-content/uploads/2026/03/PETA-AFS-FY25.pdf | verified | pp. 4–5: 25,099,742; 16,476,543; 28,802,519; 545,792; 70,924,596; 84,680,060 |
| staff_salaries | same | verified | p. 6: 18,464,391 |
| fsap_services | same | verified | note 12: "FSAP provided $22,621,803 in services to PETA" |
| kit_requests | IRS e-file 202601329349304820 (ProPublica link) | verified | "WE ALSO FULFILLED 92,800 REQUESTS FOR VEGAN STARTER KITS" (annual review p. 19: "nearly 92,800") |
| med_views | same | verified | "MORE THAN 100 MILLION VIEWS IN 2025", 90 million of them one video (calendar 2025, not the fiscal year: a wording point) |
| mlk_stores | same | verified | "NEARLY 17,000 STORES ... OVER 35,000 STORES" (the range ends); Starbucks' 2024 decision is confirmed by the 990; Axios not fetched |
| kit_effect_smd | https://doi.org/10.1016/j.appet.2025.108233 | verified (best and interval) / unsupported (low 0.01) | Europe PMC abstract; full text unreachable (pmc.ncbi.nlm.nih.gov blocked, Europe PMC 403/500) |
| kit_years_lasting | https://faunalytics.org/a-summary-of-faunalytics-study-of-current-and-former-vegetarians-and-vegans/ | verified | 34% within three months, 53% within a year |
| @peta.outreach_share_* | Form 990 Part III / Schedule O | verified as anchor | issue narrative present; the word-count split is a judgment, not re-counted |
| @next_dollar.peta | AFS pp. 3–5 | verified | net assets 67,879,335; 35,802,797 restricted |

## Drivers
Top 5 (tornado): `$chicken_vs_person`, `@welfare_ranges.fish_vs_chicken`, `@sad_factors.sads_per_meal_replaced`, `$daly_per_sad` and `$missing_data_discount`. All are shared and outside the builder's hands. Among the model's own inputs:

| Input | Kind |
|---|---|
| `med_meals_per_view` | judgment (finding 3) |
| `@next_dollar.peta` | estimate, sourced |
| `meal_mix_vs_reference` | the site's judgment |
| `kit_years_lasting` | judgment anchored on Faunalytics |
| `kit_effect_smd` | sourced meta-analysis |

What would most improve the model: the climate and health rows (finding 1). After them, the plant-milk branch leads, so its extra drinks per store and the dairy production response (findings 6 and 7) become the inputs to source.
