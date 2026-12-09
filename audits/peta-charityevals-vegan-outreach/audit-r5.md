# Audit: peta-charityevals-vegan-outreach, round 5 (scoped verification of rule ecosystem-earth-systems)
Result: 6.299e-5 years of healthy life per 1,000 dollars (main 5.987e-5, +5.2%; range 1.025e-5 – 3.652e-4 from the stored simulation, 0% at or below zero). Composition: tonnes 47%, animals 43% (fish 34%), eaters' health 6.3%, species 3.4%.
Verdict: pass
Model-sha: 5d5712ca47b754c5e8e07f9dc942f6180830754a305e46f6d1b6e4317bb7857f
Rules: 0.10.0
Scope: Country: the United States (PETA's food work in the year to 31 July 2025; US emissions mix). Scoped to the rule's rows, the summary and the write-up.
Previous round (r4): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Wiring as 2.28 says.** `ruminant_share` reads `@diet_effects.us_ruminant_share_of_meat`, the same country as the emissions row (`us_kg_co2e_per_kg_meat 10 via @diet_effects.us_kg_co2e_per_kg_meat`); `habitat_species_per_kg_meat` = LIFE per kg (3e-11 × (ruminant share × 340 + (1 − share) × 14 − 3.4 legumes) ÷ 30,000 × 8.7M species × r/(1+r)); `freed_land_ha_per_kg_meat` nets the legumes' land; `existence_dalys_total` = freed_land_to_nature_share (0.5, min with 1 − cheaper-food share 0) × hectares × species per hectare × restoration_discount (1.04^-20 = 0.456) × `$species_existence_value` (400). I recomputed the chain by hand from the facts: it matches the model to four digits.
- **No double counting.** Species-per-kg is the habitat route only; the emissions' effect on species sits in the tonnes row's species term (tcre × extinction share per °C × species) and the explainer says so. Eaters' health is not re-added (`existence_dalys_total` reads no health row). Kilograms are the same kilograms the health row counts (meat per meal × the model's own meat-meal share and adjustments), hectares are counted once, species once; dairy, eggs and fish land are not counted (stated in the explainer; conservative).
- **Tonnes row.** `ced_from_tco2e` gains `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat-death term and the species term, both weighted by the model's `methane_share`; it moves the tonnes branch by about 5% (ced_from_tco2e share of the result below), as in the shared unit conversion.
- **Country and mix.** `us_kg_co2e_per_kg_meat` and `us_ruminant_share_of_meat` are both US. Consistent.
- **Hectares.** `freed_land_ha` = meals credited (313,946) × 0.6 meat-meal share × 0.15 kg × 0.00994 = 281 ha year, the same meat-meal share and kilograms as `dalys_total`. Plant-milk servings (`mlk_servings`) and the fish meals take no land (dairy and fish land not counted, stated), so the species term is the meat meals only; no overlap with the tonnes row, which carries the dairy and meal emissions.
- **Text.** Summary: nearly half from greenhouse gases (47%), nearly as much from animals (43%), a sixteenth from eaters' health (6.3%), a thirtieth from species (3.4%). Matches. The `story` has the new line `+ {1000 * ced_from_existence}` in the same days as the other lines.

Preflight against main (844622f8): identical to main (missing gaps list: pre-existing, out of scope). One new low (generated/ out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed in this model; the new inputs are shared facts (facts/nature.json, facts/climate.json, facts/diet_effects.json) that the whole-rule audit fetched in rounds 1 and 2. I read the values the model uses and recomputed from them; I fetched no new source.

## Drivers
Top (tornado): `missing_data_discount`, `species_existence_value` (6.066e-5 – 3.547e-4), fish welfare range, `@next_dollar.peta`, `med_meals_per_view`. The species slider is now the second driver.
