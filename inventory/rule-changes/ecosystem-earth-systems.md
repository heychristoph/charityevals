# Rule change ecosystem-earth-systems (8 Dec 2026, issue #37)

Three things, one rules release (0.9.0 → 0.10.0, major: a standard step added), built in two rounds on one unmerged branch (docs/normalization.md 2.5, 2.19 and 2.28):

1. Ecosystem services per intact hectare kept (conservation family): pollination, collapse of local services, Amazon dieback, with a fragility multiplier 1.4 on the last two. No "global catastrophe from nature loss" term and no slider for it (round 1 had one; round 2 removed it).
2. Earth-systems tipping: the factor `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat part of the `tco2e` conversion; AMOC, sea-level and climate-catastrophe channels for work that changes their chance. SilverLining's cut in the catastrophe chance is now derived from its own cooling over the warming expected by 2100 (`min(1, cooling_c / @earth_systems.warming_by_2100_c)`), not typed.
3. Species for their own sake: the slider `$species_existence_value` (healthy years per species kept from extinction, default 4,000, 0 allowed) times one pool of species-extinction-equivalents (a fraction of 8.7 million species): per tonne through the `tco2e` conversion (climate-driven loss), per intact hectare in the conservation family and per kg of meat in the diet-change models (habitat-driven loss). facts/nature.json holds every number, the default's arithmetic included.

Applied by two scripts, run in this order (both safe to run twice): `scripts/_ecosystem-earth-systems.py` (facts/ecosystem.json, facts/earth_systems.json, two facts in facts/climate.json, the sliders `$climate_catastrophe_chance` and `$species_existence_value`, the group Nature, the tipping factor on the conversion) and `scripts/_species-intrinsic-value.py` (facts/nature.json, the slider's label, default and range, the species term on the `tco2e` conversion and on every model's copy of it, the conservation rows, the diet rows, story steps, a sentence in 16 summaries, the wild-animal note, SilverLining's derived cut). The conservation template is generated (`.claude/skills/build-cea/scripts/gen-templates.py`).

The slider-proportionality invariant (INV-10) checks a tonne against the value of a death with the species value held at 0, because the species term does not scale with that slider.

No audit receipt was re-stamped: every charityevals model whose file changed (the 21 edited models and the models whose bridge rows carry the conversion) is stale against its receipt until the independent audit or `scripts/restamp.ts <ids> --rule ecosystem-earth-systems` runs. Preflight on the 21 edited models reports no finding that main does not report.

## What the default does

At 4,000 healthy years per species the species term is larger than everything else in the conservation models and in the diet-change models (table below). Per tonne it adds 1.2e-7 species, 0.000045 healthy years: 24% on a tonne counted for heat deaths only, 1.4% on an average fossil tonne. Per intact tropical forest hectare kept it adds 0.00097 species, 3.9 healthy years, against 0.046 from the ecosystem-service rows; per intact temperate hectare 0.00017 species, 0.67 healthy years, against 0.030. Per kg of meat not produced it adds 4.5e-8 species, 0.00018 healthy years. The column "at 0" shows each model with the slider at 0.

The models' summaries, routes and write-ups still describe the result as it was composed before; 16 summaries carry one added sentence that says the result now also counts species for their own sake. They need a rewrite at the next audit.

## Verification list

Edited beyond the conversion (new or changed rows), 21 models. Conservation and SilverLining: coalition-for-rainforest-nations-charityevals, cool-earth-charityevals, earthjustice-charityevals-biodiversity, environmental-defense-fund-charityevals-health-nature, rainforest-foundation-us-charityevals, sierra-club-foundation-charityevals-lands-health, silverlining-charityevals, the-nature-conservancy-charityevals, wwf-charityevals. Diet change (rows `habitat_species_per_kg_meat`, `existence_dalys_total`, `existence_dalys_bridged`, `<bridge>_from_existence`): ai-diet-coach-charityevals, ai-plant-based-menus-charityevals, align-ai-models-animal-welfare-charityevals, alt-protein-scale-up-funding-charityevals, animal-clauses-ai-policy-charityevals, free-vegan-food-charityevals, good-food-institute-charityevals, humane-society-of-the-united-states-charityevals-plant-based, peta-charityevals-vegan-outreach, project-slingshot-charityevals, prosocial-movement-charityevals, supermarket-plant-protein-ratio-charityevals.

## Before and after

Healthy years per $1,000, our view, defaults; before = main at 844622f8. "at 0" = the move with `$species_existence_value` at 0 (ecosystem services and tipping only). 'edited' = rows added or changed; 'bridge' = only the model's copy of the conversion changed; 'unit' = no file change, the model reads the unit's conversion or another model that moved. 684 models in all; those not listed did not move.

| model | before | after | move | at 0 | change |
|---|---|---|---|---|---|
| 80000-hours-charityevals | 0.1952 | 0.1952 | +0.0% | +0.0% | unit |
| ai-diet-coach-charityevals | 0.002718 | 0.01252 | +360.7% | +1.2% | edited |
| ai-plant-based-menus-charityevals | 0.0006266 | 0.003268 | +421.5% | +1.6% | edited |
| ai-readable-animal-data-charityevals | 0.0001066 | 0.0001064 | -0.2% | -0.0% | bridge |
| align-ai-models-animal-welfare-charityevals | 8.914e-05 | 0.0004793 | +437.7% | +0.7% | edited |
| alt-protein-scale-up-funding-aim | 0.006048 | 0.006381 | +5.5% | +1.5% | bridge |
| alt-protein-scale-up-funding-charityevals | 0.001122 | 0.008957 | +698.2% | +1.7% | edited |
| animal-clauses-ai-policy-charityevals | 7.184e-05 | 0.0003678 | +412.0% | +0.8% | edited |
| aspca-charityevals-farm-animals | 0.0002711 | 0.0002698 | -0.5% | -0.1% | bridge |
| automated-violation-reporting-charityevals | 5.209e-06 | 1.602e-06 | -69.2% | -19.1% | bridge |
| bulletin-of-the-atomic-scientists-charityevals | 4.13 | 4.13 | +0.0% | +0.0% | unit |
| cage-free-outreach-asia-aim | 0.0476 | 0.04741 | -0.4% | -0.1% | bridge |
| cage-free-outreach-asia-charityevals | 0.002585 | 0.002571 | -0.5% | -0.2% | bridge |
| california-yimby-education-fund-charityevals | 0.00306 | 0.003095 | +1.1% | +0.3% | bridge |
| carbon180-charityevals | 1.607e-05 | 3.398e-05 | +111.5% | +30.8% | bridge |
| clean-air-task-force-charityevals | 0.00228 | 0.002813 | +23.4% | +6.5% | bridge |
| coalition-for-rainforest-nations-charityevals | -0.0005944 | 0.001231 | -307.1% (sign flips) | -9.5% | edited |
| consultants-for-impact-charityevals | 1.037 | 1.037 | +0.0% | +0.0% | unit |
| cool-earth-charityevals | 0.01393 | 0.03406 | +144.4% | +1.0% | edited |
| earthjustice-charityevals | 0.000778 | 0.000932 | +19.8% | +5.5% | bridge |
| earthjustice-charityevals-biodiversity | 2.974e-07 | 1.407e-06 | +373.0% | +24.3% | edited |
| effektiv-spenden-charityevals | 2.41 | 2.41 | +0.0% | +0.0% | unit |
| environmental-defense-fund-charityevals | 0.000655 | 0.0008053 | +22.9% | +6.3% | bridge |
| environmental-defense-fund-charityevals-health-nature | 0.0003378 | 0.0003386 | +0.2% | +0.1% | edited |
| evergreen-collaborative-charityevals | 0.0007593 | 0.0009792 | +29.0% | +8.0% | bridge |
| feeding-america-charityevals | 0.0006008 | 0.0006016 | +0.1% | +0.0% | bridge |
| feeding-america-charityevals-advocacy | 0.0002662 | 0.0002662 | +0.0% | +0.0% | unit |
| first-domino-charityevals | 0.4525 | 0.4525 | +0.0% | +0.0% | unit |
| founders-pledge-charityevals | 3.223 | 3.224 | +0.0% | +0.0% | unit |
| free-vegan-food-charityevals | 0.07357 | 0.07377 | +0.3% | +0.0% | edited |
| future-cleantech-architects-charityevals | 0.0001893 | 0.0002096 | +10.7% | +3.0% | bridge |
| good-food-institute-charityevals | 0.0005066 | 0.003644 | +619.3% | +1.5% | edited |
| heifer-international-charityevals | 0.003879 | 0.003843 | -0.9% | -0.3% | bridge |
| high-impact-professionals-charityevals | 2.716 | 2.716 | +0.0% | +0.0% | unit |
| humane-society-of-the-united-states-charityevals-farm-animals | 0.0009752 | 0.0009708 | -0.5% | -0.1% | bridge |
| humane-society-of-the-united-states-charityevals-plant-based | 0.003403 | 0.01617 | +375.3% | +0.6% | edited |
| industrious-labs-charityevals | 0.00134 | 0.001413 | +5.5% | +1.5% | bridge |
| longview-philanthropy-charityevals | 0.3357 | 0.3357 | +0.0% | +0.0% | unit |
| opportunity-green-charityevals | -0.0154 | -0.01527 | -0.9% | -0.2% | bridge |
| peta-charityevals-vegan-outreach | 5.987e-05 | 0.0001752 | +192.6% | +1.3% | edited |
| ploughshares-fund-charityevals | 7.184 | 7.184 | +0.0% | +0.0% | unit |
| project-drawdown-charityevals | 0.001709 | 0.002047 | +19.8% | +1.1% | bridge |
| project-slingshot-charityevals | 0.0005404 | 0.00221 | +308.9% | +0.5% | edited |
| prosocial-movement-charityevals | 0.5514 | 0.5519 | +0.1% | +0.0% | edited |
| rainforest-foundation-us-charityevals | 0.007956 | 0.0616 | +674.2% | +6.3% | edited |
| rewiring-america-charityevals | 0.0002902 | 0.0003312 | +14.1% | +3.9% | bridge |
| shelterbox-charityevals | 0.01275 | 0.01274 | -0.0% | -0.0% | bridge |
| sierra-club-foundation-charityevals | 0.001855 | 0.002184 | +17.8% | +4.9% | bridge |
| sierra-club-foundation-charityevals-lands-health | 0.0002854 | 0.0002854 | +0.0% | +0.0% | edited |
| silverlining-charityevals | 0.05186 | 0.07975 | +53.8% | +29.3% | edited |
| supermarket-plant-protein-ratio-aim | 0.3762 | 0.3974 | +5.6% | +1.6% | bridge |
| supermarket-plant-protein-ratio-charityevals | 0.02267 | 0.1316 | +480.4% | +1.0% | edited |
| terrapraxis-charityevals | 0.001327 | 0.001463 | +10.2% | +2.8% | bridge |
| the-life-you-can-save-charityevals | 1.527 | 1.527 | +0.0% | +0.0% | unit |
| the-nature-conservancy-charityevals | 0.0001806 | 0.0009955 | +451.1% | +6.1% | edited |
| union-of-concerned-scientists-charityevals-climate | 0.000456 | 0.0005639 | +23.6% | +6.5% | bridge |
| woodland-trust-sogive | 0.001232 | 0.001677 | +36.2% | +10.0% | unit |
| wwf-charityevals | 6.944e-05 | 0.000535 | +670.5% | +11.2% | edited |
