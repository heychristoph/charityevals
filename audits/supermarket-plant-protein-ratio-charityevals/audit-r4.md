# Audit: supermarket-plant-protein-ratio-charityevals, round 4 (scoped verification of rule ecosystem-earth-systems)
Result: 0.02508 years of healthy life per 1,000 dollars (main 0.02267, +11%; range 0.000 – 0.2115 from the stored simulation, 17% of draws at or below zero). Composition: animals 42% (fish 33%), tonnes 34%, eaters' health 16%, species 8.5%.
Verdict: pass
Model-sha: 362c583eb737af7075bbc81938bcabc2c434c61623a0165fd72e0d5502b5cdd1
Rules: 0.10.0
Scope: Country: Australia (Coles, Woolworths, Aldi). Scoped to the rule's rows, the summary and the write-up.
Previous round (r3): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Wiring as 2.28 says.** `ruminant_share` reads `@diet_effects.au_ruminant_share_of_meat`, the same country as the emissions row (`kg_co2e_per_kg_meat 10 via @diet_effects.au_kg_co2e_per_kg_meat`); `habitat_species_per_kg_meat` = LIFE per kg (3e-11 × (ruminant share × 340 + (1 − share) × 14 − 3.4 legumes) ÷ 30,000 × 8.7M species × r/(1+r)); `freed_land_ha_per_kg_meat` nets the legumes' land; `existence_dalys_total` = freed_land_to_nature_share (0.5, min with 1 − cheaper-food share 0) × hectares × species per hectare × restoration_discount (1.04^-20 = 0.456) × `$species_existence_value` (400). I recomputed the chain by hand from the facts: it matches the model to four digits.
- **No double counting.** Species-per-kg is the habitat route only; the emissions' effect on species sits in the tonnes row's species term (tcre × extinction share per °C × species) and the explainer says so. Eaters' health is not re-added (`existence_dalys_total` reads no health row). Kilograms are the same kilograms the health row counts (meat per meal × the model's own meat-meal share and adjustments), hectares are counted once, species once; dairy, eggs and fish land are not counted (stated in the explainer; conservative).
- **Tonnes row.** `ced_from_tco2e` gains `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat-death term and the species term, both weighted by the model's `methane_share`; it moves the tonnes branch by about 5% (ced_from_tco2e share of the result below), as in the shared unit conversion.
- **Country and mix.** `ruminant_share` reads `au_ruminant_share_of_meat` (0.32), the emissions row `au_kg_co2e_per_kg_meat` (10): both Australian, not the US fact. Right for the charity.
- **Hectares.** `freed_land_ha` = credited meals (13.03M) × (1 − seafood share 0.130) × 0.15 kg × production_response × 0.010252 = 13,246 ha year; the same kilograms as `dalys_total` (which uses (1 − seafood share) × meat_per_meal_kg × production_response). Eggs and dairy land are not counted although the model cuts them (stated in the explainer: none counted; conservative).
- **Text.** Summary: animals about two fifths (42%), tonnes about a third (34%), health about a sixth (16%), species about a twelfth (8.5%). Matches. The write-up's paragraph repeats it and matches. The story's new line `{ced_from_existence / ced_per_donor_dollar * result|y}` is live.
- **Size of the move.** +11% = 8.5% ÷ (1 − 0.085) ≈ +9.3% plus about 1.7% from the tonnes uplift.

Preflight against main (844622f8): identical to main (missing routes list: pre-existing, out of scope). One new low (generated/ out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed in this model; the new inputs are shared facts (facts/nature.json, facts/climate.json, facts/diet_effects.json) that the whole-rule audit fetched in rounds 1 and 2. I read the values the model uses and recomputed from them; I fetched no new source.

## Drivers
Top (tornado): `animal_sales_fall`, `mobiliser_share`, `win_years_counted`, `species_existence_value` (0.02291 – 0.2962, fourth), `missing_data_discount`.
