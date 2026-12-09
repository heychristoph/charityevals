# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 5 (scoped verification of rule ecosystem-earth-systems)
Result: 0.003670 years of healthy life per 1,000 dollars (main 0.003403, +7.8%; range 3.682e-4 – 0.02309 from the stored simulation, 0% of draws at or below zero). Composition at the defaults: animals 52% (fish 42%, chickens 8%, pigs 2%), eaters' health 21%, tonnes 20%, species on freed land 6.6%.
Verdict: pass
Model-sha: 643a86a9dcf16dfd6e962ca8784017a109c25ffcc123ef412c12ad8f929c94fe
Rules: 0.10.0
Scope: Country: the United States (US institutional meals; 2.3M of 162.9M credited meals are abroad, 1.4%, left in the US mix). Rule ecosystem-earth-systems adds a species-per-kg-of-meat side effect through freed land and the tipping/species terms in the tonne conversion. Scoped to those rows, the summary and the write-up.
Previous round (r4): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Wiring as 2.28 says.** `ruminant_share` reads `@diet_effects.us_ruminant_share_of_meat`, the same country as the emissions row (`us_kg_co2e_per_kg_meat 10 (typed as net_kg_co2e_per_kg_meat = 10, equal to the fact)`); `habitat_species_per_kg_meat` = LIFE per kg (3e-11 × (ruminant share × 340 + (1 − share) × 14 − 3.4 legumes) ÷ 30,000 × 8.7M species × r/(1+r)); `freed_land_ha_per_kg_meat` nets the legumes' land; `existence_dalys_total` = freed_land_to_nature_share (0.5, min with 1 − cheaper-food share 0) × hectares × species per hectare × restoration_discount (1.04^-20 = 0.456) × `$species_existence_value` (400). I recomputed the chain by hand from the facts: it matches the model to four digits.
- **No double counting.** Species-per-kg is the habitat route only; the emissions' effect on species sits in the tonnes row's species term (tcre × extinction share per °C × species) and the explainer says so. Eaters' health is not re-added (`existence_dalys_total` reads no health row). Kilograms are the same kilograms the health row counts (meat per meal × the model's own meat-meal share and adjustments), hectares are counted once, species once; dairy, eggs and fish land are not counted (stated in the explainer; conservative).
- **Tonnes row.** `ced_from_tco2e` gains `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat-death term and the species term, both weighted by the model's `methane_share`; it moves the tonnes branch by about 5% (ced_from_tco2e share of the result below), as in the shared unit conversion.
- **Country and mix.** US throughout: ruminant share 0.31 (low 0.30, high 0.32) against emissions 10 kg CO2e per kg, the US consumption mix. Consistent.
- **Hectares.** `freed_land_ha` = credited meals (8.59M, after production response and total adjustments) × 0.12 kg × 0.00994 ha year/kg = 10,250 ha year; × 0.5 × 3.76e-6 species/ha × 0.456 × 400 = 3.52 DALYs, about 6.6% of the result.
- **Text.** The summary now says about half from animals, about a fifth each from eaters' health and tonnes, about a fifteenth from species: computed 52%, 21%, 20%, 6.6% (1/15 = 6.7%). Matches. No write-up text mentions composition.
- **Size of the move.** +7.8% = species 6.6% ÷ (1 − 0.066) ≈ +7.1% plus the roughly 1% from the tonnes uplift.

Preflight against main (844622f8): identical blocking lines to main (4 shared-fact lines for typed meat_per_meal_kg, net_kg_co2e_per_kg_meat, health_dalys_per_kg_meat and methane_share, and the missing gaps list: pre-existing, out of scope, not counted). One new low (generated/ out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed in this model; the new inputs are shared facts (facts/nature.json, facts/climate.json, facts/diet_effects.json) that the whole-rule audit fetched in rounds 1 and 2. I read the values the model uses and recomputed from them; I fetched no new source.

## Drivers
Top (tornado): `mobiliser_share`, `win_years_counted`, `species_existence_value` (new in the top three: 0.003424 – 0.03443 across 4 to 50,000), `missing_data_discount`, fish welfare range. The species slider is the new lever: it moves the result about ten times upward at its high end; at 0 the result falls about 7%.
