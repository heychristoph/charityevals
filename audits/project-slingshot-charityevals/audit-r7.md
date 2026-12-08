# Audit: project-slingshot-charityevals, round 7 (scoped verification of rule ecosystem-earth-systems)
Result: 5.756e-4 years of healthy life per 1,000 dollars (main 5.404e-4, +6.5%; range 0.000 – 0.004278 from the stored simulation, 18% of draws at or below zero). Composition: animals 66% (chicken pledges 34%, fish 32%), tonnes 18%, eaters' health 11%, species 5.5%, compliance costs −1.5%.
Verdict: fail
Model-sha: 7a4c90cfebfb1af1d561984930379b84b8d0653bc15aa99043cbffa10fcffac7
Rules: 0.10.0
Scope: The UK and US-cities campaigns' diet branch (meals cut). The model's emissions row reads the US fact (labelled 'UK and US mix'), so the US ruminant share is the matching one; there is no UK fact. Scoped to the rule's rows, the summary, routes and write-up.
Previous round (r6): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Wiring as 2.28 says.** `ruminant_share` reads `@diet_effects.us_ruminant_share_of_meat`, the same country as the emissions row (`diet_kg_co2e_per_kg_meat 10 via @diet_effects.us_kg_co2e_per_kg_meat`); `habitat_species_per_kg_meat` = LIFE per kg (3e-11 × (ruminant share × 340 + (1 − share) × 14 − 3.4 legumes) ÷ 30,000 × 8.7M species × r/(1+r)); `freed_land_ha_per_kg_meat` nets the legumes' land; `existence_dalys_total` = freed_land_to_nature_share (0.5, min with 1 − cheaper-food share 0) × hectares × species per hectare × restoration_discount (1.04^-20 = 0.456) × `$species_existence_value` (400). I recomputed the chain by hand from the facts: it matches the model to four digits.
- **No double counting.** Species-per-kg is the habitat route only; the emissions' effect on species sits in the tonnes row's species term (tcre × extinction share per °C × species) and the explainer says so. Eaters' health is not re-added (`existence_dalys_total` reads no health row). Kilograms are the same kilograms the health row counts (meat per meal × the model's own meat-meal share and adjustments), hectares are counted once, species once; dairy, eggs and fish land are not counted (stated in the explainer; conservative).
- **Tonnes row.** `ced_from_tco2e` gains `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat-death term and the species term, both weighted by the model's `methane_share`; it moves the tonnes branch by about 5% (ced_from_tco2e share of the result below), as in the shared unit conversion.
- **Country and mix.** Ruminant share 0.31 (US) pairs with the US emissions fact the model already uses for both UK and US meals; no UK fact exists in facts/diet_effects.json. Consistent with the emissions row (finding 2, low).
- **Hectares.** `freed_land_ha` = diet_credited_meals (2.147M) × 0.7 meat-meal share × 0.15 kg × 0.00994 = 2,241 ha year; same kilograms as `dalys_total`. `existence_dalys_bridged` has no `marginal_vs_past_average`, like `dalys_bridged` and `tco2e_bridged` in this idea model. Consistent.
- **Text.** Summary 'about a twentieth of the result': computed 5.5%. Matches. Write-up table row 'about 6%': matches. **Routes note does not**: the new route's `share` is 0.055 but its note says 'about 23% of the result at the default' (finding 1).

Preflight against main (844622f8): passes (no blocking problem), as on main. One new low (generated/ out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | text | routes[].note (species route) | The new route's note says the species term is 'about 23% of the result at the default of Value of one species kept', while the same route's `share` is 0.055, the summary says about a twentieth and the write-up table 6%. The computed share is 5.5% (ced_from_existence 0.01197 of 0.2170). A published figure that is four times too high. | ced_from_existence ÷ ced_per_donor_dollar = 0.0120 ÷ 0.2170 = 5.5% | Change 'about 23%' to 'about 5.5%' in the route note. | none (text only) |
| 2 | low | wiring | diet_kg_co2e_per_kg_meat / ruminant_share | The emissions row is labelled 'UK and US mix' but reads the US fact; ruminant_share also reads the US fact (no UK fact exists). Consistent, but the label overstates. | Row labels | Say 'US mix, used for the UK too' in the label, or add a UK ruminant share when a UK emissions fact exists. | none |
| 3 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed in this model; the new inputs are shared facts (facts/nature.json, facts/climate.json, facts/diet_effects.json) that the whole-rule audit fetched in rounds 1 and 2. I read the values the model uses and recomputed from them; I fetched no new source.

## Drivers
Top (tornado): `missing_data_discount`, `diet_changer_share`, `species_existence_value` (5.434e-4 – 0.004601, third), `diet_meals_per_changer`, fish welfare range. Open finding 1 is a text fix; the numbers are right.
