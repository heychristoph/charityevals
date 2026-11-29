# Audit: peta-charityevals-vegan-outreach, round 2
Result: 0.4921 ced/$ = 5.618e-5 years of healthy life per 1,000 dollars (range 9.347e-6–3.315e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.100e-4 (×0.51). Verdict: fix needed.
Model-sha: 1701c7056d71e42756f92e79c91822f764226c3a540bf5eccd1e1ee5e5f0df9a
Rules: 0.5.1
Scope: unchanged from round 1 (PETA, Inc., year to 31 July 2025; the food share of outreach, campaigns, merchandise and the non-companion part of research, investigations and rescue), now in cash: $17.05m once the donated advertising, legal services, goods and rent (AFS note 11) are out, with the shared outreach split now 31% food.
Preflight: pass (lows only: generated/ out of date).
Previous round:
- H1 (no climate or eaters' health rows): resolved as structure. `tco2e_total` → `tco2e_bridged` → `ced_from_tco2e`, and `dalys_total` (land meat × `@diet_effects.health_dalys_per_kg_meat`, tagged `side_effect`) → `ced_from_daly` are added. Both bridges match good-food-institute-charityevals word for word, and both are summed into `ced_per_donor_dollar`. They read the new shared facts/diet_effects.json for meat per meal, health per kg, dairy emissions, methane share and air-pollution weight, and the milk path reads `@sad_factors.production_response_milk`. `beneficiaries` is now "world", and the summary and story are updated. Climate is 87% of the result, health 11% and the animals 2%. The tonnes are 2,252, 80% of them from the milk branch. The dairy figure those tonnes rest on is a new high (finding 1).
- M2 (summary silent on the spread): resolved. The sentence is added, but its figure is now wrong (finding 2, low).
- M3 (`med_meals_per_view` anchor): resolved. The unnamed "online-ad trials" clause is gone, and 0.01 is shown as 1.4 meals × 0.1 dose × 0.1 reachable views = 0.014, anchored on the Green and colleagues meta-analysis.

Lows from round 1 are fixed (kit low-end quote, in-kind out of cost and credit, milk production response, the drinks judgment's search) and are not re-opened. The new `fsap_staff_share` (0.876, observed) is verified against the Foundation's 990 Part IX: 208,573 + 15,847,706 + 169,508 + 1,650,050 + 1,188,932 of 21,752,297.

Mechanical (audit-model): lint 0 findings; invariants none; no peer or median finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `dairy_kg_co2e_per_meal` (milk branch, 80% of the tonnes; tornado #7) | The meals and the milk use two different emissions bases in one model. The meat judgment `kg_co2e_per_meal` is built, as its explainer says, from US figures without tropical deforestation ("global per-kg figures carry it, US meat mostly doesn't"). The dairy servings, the replaced milk in US and Canadian coffee chains, read `@diet_effects.dairy_kg_co2e_per_meal`. That figure is Poore and Nemecek's global mean (milk 3.15 kg CO2e/kg with 0.51 of land-use change, against soy milk 0.98), which carries both deforestation and the world's low-yield herds. The US life-cycle figure is about two thirds of it: 2.05 (90% limits 1.77–2.4) kg CO2e per kg of milk consumed, cradle to grave, including 12% retail and 20% consumer loss. American eaters take US life-cycle figures, as for the sister models (one consistent way). The shared global figure stays right for GFI's worldwide meals. | Thoma et al. 2013, International Dairy Journal 31:S3 (abstract, Europe PMC); OWID's copy of Poore and Nemecek (ghg-per-kg-poore, food-emissions-supply-chain); `kg_co2e_per_meal` explainer. | Add to facts/diet_effects.json a shared `us_dairy_kg_co2e_per_serving`: (2.05 − soy milk 0.80 without land-use change) × 0.258 kg = about 0.3 kg CO2e per 250 ml serving, range 0.15–0.45, kind estimate, source Thoma et al. 2013 (doi 10.1016/j.idairyj.2012.08.013, abstract: "2.05 (90% confidence limits: 1.77-2.4) kg CO2e per kg milk consumed"). Point this model's `dairy_kg_co2e_per_meal` at it, and say why in the explainer (US eaters, US life cycle, as for the meat). In the same change, move the US meat judgment `kg_co2e_per_meal` (1.4, 0.6–3) into facts/diet_effects.json, for example as `us_kg_co2e_per_animal_product_meal`, so this model and the other US diet models read one figure. Update the summary's "most of it from the greenhouse gases" if the shares move. | −32% (5.62e-5 → 3.84e-5; tonnes 2,252 → 1,428) |
| 2 | low | presentation | summary | "The model's own ranges together span more than a thousandfold": audit-model's joint low–high of the model's own ranges is now 1.50e-6–9.03e-4, 603×. The summary also ends without a full stop ("…what it achieved"). | audit-model spread line. | After finding 1, re-run audit-model and give the span it prints. At today's values, say "several hundredfold". Restore the final full stop. | none |
| 3 | low | source | `@sad_factors.production_response_milk` | The value is verified on the cited page ("One Pound of Milk 0.56 lbs"), but the `quote` is the chicken line ("One Pound of Chicken: 0.76 lbs"). | reducing-suffering.org/comments-on-compassion-by-the-pound, Figure 8.2 as reproduced. | Set `quote` to "One Pound of Milk 0.56 lbs". | none |
| 4 | low | source | `kg_co2e_per_meal` explainer | It credits "pork about 5 and chicken about 3.5" per kg carcass to "Poore and Nemecek 2018's figures without land-use change". In OWID's copy, without land-use change, those figures are 10.1 (pork) and 6.4 (poultry) per kg retail, about 7 and 4.5 per kg carcass. The 5 and 3.5 match only once supply-chain losses are also taken out. | OWID food-emissions-supply-chain CSV: pig meat 12.31 total, 2.24 land-use change, 1.66 losses; poultry 9.87, 3.51, 1.45. | When moving the figure to facts (finding 1), cite US pork and chicken life-cycle studies, or say "without land-use change and losses". At 7 and 4.5 the meal is about 1.6 kg. | +2% at 1.6 |
| 5 | low | missing-adjustment | `dalys_total` | Fish meals' omega-3 loss isn't counted. The explainer says it is "within the shared figure's range", but that figure is for land meat only. GFI counts it as `seafood_health_dalys_per_kg` (−5e-6 per kg). | GFI rows `dalys_per_meal`, `seafood_health_dalys_per_kg`. | Add a fish-meal term, as in GFI: (1 − `land_meat_meal_share`) × the fish share of the other meals × the seafood portion × GFI's per-kg figure, ideally moved to facts/diet_effects.json. | about −1% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `dairy_kg_co2e_per_meal` (shared) | https://ourworldindata.org/grapher/ghg-per-kg-poore | verified (as a global figure) | milk 3.15, soy milk 0.98 kg CO2e/kg; land-use change 0.51 and 0.18 (supply-chain CSV); global, so finding 1 for US eaters |
| US milk life cycle (finding 1) | https://doi.org/10.1016/j.idairyj.2012.08.013 | verified | Europe PMC abstract: "2.05 (90% confidence limits: 1.77-2.4) kg CO2e per kg milk consumed, which accounted for loss of 12% at retail and an additional 20% loss at consumption" |
| `kg_co2e_per_meal` (pork, chicken parts) | https://ourworldindata.org/grapher/food-emissions-supply-chain | partly supported | finding 4; Rotz et al. 2019 US beef (about 21 per kg carcass) not re-fetched |
| `@sad_factors.production_response_milk` | https://reducing-suffering.org/comments-on-compassion-by-the-pound | verified (value) | "One Pound of Milk 0.56 lbs"; quote field is chicken's (finding 3) |
| `in_kind_advertising`, `in_kind_programme`, `in_kind_total` | https://www.peta.org/wp-content/uploads/2026/03/PETA-AFS-FY25.pdf | verified | note 11: "Advertising 4,489,905 5,239 4,495,144"; "4,754,070 … 68,273 … 4,822,343" |
| `fsap_staff_share` | FSAP Form 990 FY to June 2025 (IRS e-file 202611359349304691) | verified | Part IX lines 5, 7, 8, 9, 10 sum to 19,064,769 of 21,752,297 (87.6%) |

## Drivers
Top 5 (tornado):
- `$missing_data_discount` (shared);
- `$mobiliser_share` (shared, on the milk wins);
- `$deaths_per_tco2e` (shared);
- `mlk_drinks_per_store_day` (judgment, no data; the search is now stated);
- `$win_years_counted` (shared).

Next come `@next_dollar.peta` (sourced), `@diet_effects.dairy_kg_co2e_per_meal` (finding 1) and `mlk_partner_share` (judgment). The result now rests on the plant-milk branch's tonnes. What would most improve it: the US dairy figure (finding 1), then any published count of plant-milk orders after the upcharges ended.
