# Rule change ecosystem-earth-systems (8 Dec 2026, issue #37)

Three things, one rules release (0.9.0 → 0.10.0, major: a standard step added), built in three rounds on one unmerged branch (docs/normalization.md 2.5, 2.19 and 2.28):

1. Ecosystem services per intact hectare kept (conservation family): pollination, collapse of local services, Amazon dieback, with a fragility multiplier 1.4 on the last two. No "global catastrophe from nature loss" term and no slider for it (round 1 had one; round 2 removed it).
2. Earth-systems tipping: the factor `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat part of the `tco2e` conversion; AMOC, sea-level and climate-catastrophe channels for work that changes their chance. SilverLining's cut in the catastrophe chance is now derived from its own cooling over the warming expected by 2100 (`min(1, cooling_c / @earth_systems.warming_by_2100_c)`), not typed.
3. Species for their own sake: the slider `$species_existence_value` (healthy years per species kept from extinction, default 400, range 4 to 50,000, 0 allowed) times one pool of species-extinction-equivalents (a fraction of 8.7 million species): per tonne through the `tco2e` conversion (climate-driven loss), per intact hectare in the conservation family and on the farmland a diet change frees in the diet-change models (habitat-driven loss). facts/nature.json holds every number, the arithmetic of the default's two anchors included.

Round 3 (8 December 2026) changed three things on top of round 2:

- **The default, 4,000 → 400.** Two anchors, both in facts/nature.json and held by a test: what keeping a species costs (McCarthy et al. 2012: $4.0 billion a year over 20,219 threatened species, paid for good, 3.9 healthy years at the site's income rate) and what people say they would pay (Subroy et al. 2019 ÷ 10: 4,022). The stated figure fails the adding-up test (the listed species alone would be worth two years of the payers' whole income). 400 lies between, a hundred times the cost and a tenth of the stated figure; it is not the exact middle on a ratio scale, which is about 125. The owner may still pick 4 or 4,000: the one place is `SPECIES_DEFAULT` at the top of scripts/_species-intrinsic-value.py (then rerun the script and the regeneration below; the summaries and write-ups of the models in the list state shares of the result at 400 in words and would need another pass).
- **Freed land as a share.** The diet models' habitat term is `freed_land_to_nature_share × freed_land_ha × habitat_species_per_freed_ha × $species_existence_value`. The share is `min(@nature.freed_land_to_nature_share, 1 − @nature.freed_land_to_cheaper_food_share)`, 1 and 0: the second fact is a named slot for a later world-food-price effect on the same land, not built. No result moves (the land per kilogram cancels while the nature share is 1).
- **Prose and weights.** The sentence round 2 appended to 16 summaries is gone; those summaries, the write-ups' statements of what the result is made of and of what isn't counted, and the idea models' routes (a new modelled route in seven of them) now describe the result with species in it. The conservation models' `<branch>_dalys_raw` weights count the species per intact hectare, so weights × credits add up to the result again; no headline reads them.

Applied by two scripts, run in this order (both safe to run twice): `scripts/_ecosystem-earth-systems.py` (facts/ecosystem.json, facts/earth_systems.json, two facts in facts/climate.json, the sliders `$climate_catastrophe_chance` and `$species_existence_value`, the group Nature, the tipping factor on the conversion) and `scripts/_species-intrinsic-value.py` (facts/nature.json, the slider's label, default and range, the species term on the `tco2e` conversion and on every model's copy of it, the conservation rows and branch weights, the diet rows and their freed-land form, story steps, the wild-animal note, SilverLining's derived cut; summaries, write-ups and routes were edited by hand). The conservation template is generated (`.claude/skills/build-cea/scripts/gen-templates.py`).

The slider-proportionality invariant (INV-10) checks a tonne against the value of a death with the species value held at 0, because the species term does not scale with that slider.

No audit receipt was re-stamped: every charityevals model whose file changed (the 21 edited models and the models whose bridge rows carry the conversion) is stale against its receipt until the independent audit or `scripts/restamp.ts <ids> --rule ecosystem-earth-systems` runs. Preflight on the edited models reports no finding that main does not report. After a change of the default: `python3 scripts/_species-intrinsic-value.py`, `npx tsx scripts/summaries.ts`, `npx tsx scripts/headlines.ts --snapshot` for the models that moved, and the fingerprint of the 0.10.0 release in audits/versions.json if a tracked file changed.

## What the default does

At 400 healthy years per species the species term is a part of the conservation and diet-change results, between an eighth and two fifths of each (table below), and no longer most of them as at round 2's 4,000. Per tonne it adds 1.2e-7 species, 0.0000045 healthy years: 2.4% on a tonne counted for heat deaths only, 0.14% on an average fossil tonne. Per intact tropical forest hectare kept it adds 0.00097 species, 0.39 healthy years, against 0.046 from the ecosystem-service rows; per intact temperate hectare 0.00017 species, 0.067 healthy years, against 0.030. Per kg of meat not produced it adds 4.5e-8 species, 0.000018 healthy years, on 0.0081 hectares freed for a year. The column "at 0" shows each model with the slider at 0. The Coalition for Rainforest Nations model is a small net harm again (at 4,000 it was positive); it is back on the net-harm list of src/engine/mobiliser-share.test.ts.

Not recomputed: the write-ups' sensitivity figures ("at half the weight the result would be about 21% lower") and the routes' older quick-estimate shares, which predate the species term. One summary was wrong on main for another reason and is corrected here: alt-protein-scale-up-funding-charityevals said the result was a net harm, while it is positive on main and here.

## Verification list

Edited beyond the conversion (new or changed rows), 21 models. Conservation and SilverLining: coalition-for-rainforest-nations-charityevals, cool-earth-charityevals, earthjustice-charityevals-biodiversity, environmental-defense-fund-charityevals-health-nature, rainforest-foundation-us-charityevals, sierra-club-foundation-charityevals-lands-health, silverlining-charityevals, the-nature-conservancy-charityevals, wwf-charityevals. Diet change (rows `habitat_species_per_kg_meat`, `freed_land_ha_per_kg_meat`, `freed_land_ha`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `existence_dalys_total`, `existence_dalys_bridged`, `<bridge>_from_existence`): ai-diet-coach-charityevals, ai-plant-based-menus-charityevals, align-ai-models-animal-welfare-charityevals, alt-protein-scale-up-funding-charityevals, animal-clauses-ai-policy-charityevals, free-vegan-food-charityevals, good-food-institute-charityevals, humane-society-of-the-united-states-charityevals-plant-based, peta-charityevals-vegan-outreach, project-slingshot-charityevals, prosocial-movement-charityevals, supermarket-plant-protein-ratio-charityevals.

## Before and after

Healthy years per $1,000, our view, defaults; before = main at 844622f8. "at 0" = the move with `$species_existence_value` at 0 (ecosystem services and tipping only). 'edited' = rows added or changed; 'bridge' = only the model's copy of the conversion changed; 'unit' = no file change, the model reads the unit's conversion or another model that moved. 684 models in all; those not listed did not move.

| model | before | after | move | at 0 | change |
|---|---|---|---|---|---|
| 80000-hours-charityevals | 0.1952 | 0.1952 | +0.0% | +0.0% | unit |
| ai-diet-coach-charityevals | 0.002718 | 0.003726 | +37.1% | +1.2% | edited |
| ai-plant-based-menus-charityevals | 0.0006266 | 0.0008999 | +43.6% | +1.6% | edited |
| ai-readable-animal-data-charityevals | 0.0001066 | 0.0001065 | -0.1% | -0.0% | bridge |
| align-ai-models-animal-welfare-charityevals | 8.914e-05 | 0.0001287 | +44.4% | +0.7% | edited |
| alt-protein-scale-up-funding-aim | 0.006048 | 0.006164 | +1.9% | +1.5% | bridge |
| alt-protein-scale-up-funding-charityevals | 0.001122 | 0.001923 | +71.3% | +1.7% | edited |
| animal-clauses-ai-policy-charityevals | 7.184e-05 | 0.0001019 | +41.9% | +0.8% | edited |
| aspca-charityevals-farm-animals | 0.0002711 | 0.0002707 | -0.2% | -0.1% | bridge |
| automated-violation-reporting-charityevals | 5.209e-06 | 3.952e-06 | -24.1% | -19.1% | bridge |
| bulletin-of-the-atomic-scientists-charityevals | 4.13 | 4.13 | +0.0% | +0.0% | unit |
| cage-free-outreach-asia-aim | 0.0476 | 0.04753 | -0.1% | -0.1% | bridge |
| cage-free-outreach-asia-charityevals | 0.002585 | 0.00258 | -0.2% | -0.2% | bridge |
| california-yimby-education-fund-charityevals | 0.00306 | 0.003072 | +0.4% | +0.3% | bridge |
| carbon180-charityevals | 1.607e-05 | 2.231e-05 | +38.9% | +30.8% | bridge |
| clean-air-task-force-charityevals | 0.00228 | 0.002466 | +8.2% | +6.5% | bridge |
| coalition-for-rainforest-nations-charityevals | -0.0005944 | -0.0003613 | -39.2% | -9.5% | edited |
| consultants-for-impact-charityevals | 1.037 | 1.037 | +0.0% | +0.0% | unit |
| cool-earth-charityevals | 0.01393 | 0.01607 | +15.3% | +1.0% | edited |
| earthjustice-charityevals | 0.000778 | 0.0008317 | +6.9% | +5.5% | bridge |
| earthjustice-charityevals-biodiversity | 2.974e-07 | 4.733e-07 | +59.1% | +24.3% | edited |
| effektiv-spenden-charityevals | 2.41 | 2.41 | +0.0% | +0.0% | unit |
| environmental-defense-fund-charityevals | 0.000655 | 0.0007074 | +8.0% | +6.3% | bridge |
| environmental-defense-fund-charityevals-health-nature | 0.0003378 | 0.0003381 | +0.1% | +0.1% | edited |
| evergreen-collaborative-charityevals | 0.0007593 | 0.000836 | +10.1% | +8.0% | bridge |
| feeding-america-charityevals | 0.0006008 | 0.0006011 | +0.0% | +0.0% | bridge |
| feeding-america-charityevals-advocacy | 0.0002662 | 0.0002662 | +0.0% | +0.0% | unit |
| first-domino-charityevals | 0.4525 | 0.4525 | +0.0% | +0.0% | unit |
| founders-pledge-charityevals | 3.223 | 3.223 | +0.0% | +0.0% | unit |
| free-vegan-food-charityevals | 0.07357 | 0.07359 | +0.0% | +0.0% | edited |
| future-cleantech-architects-charityevals | 0.0001893 | 0.0001964 | +3.7% | +3.0% | bridge |
| good-food-institute-charityevals | 0.0005066 | 0.0008272 | +63.3% | +1.5% | edited |
| heifer-international-charityevals | 0.003879 | 0.003867 | -0.3% | -0.3% | bridge |
| high-impact-professionals-charityevals | 2.716 | 2.716 | +0.0% | +0.0% | unit |
| humane-society-of-the-united-states-charityevals-farm-animals | 0.0009752 | 0.0009737 | -0.2% | -0.1% | bridge |
| humane-society-of-the-united-states-charityevals-plant-based | 0.003403 | 0.004697 | +38.0% | +0.6% | edited |
| industrious-labs-charityevals | 0.00134 | 0.001366 | +1.9% | +1.5% | bridge |
| longview-philanthropy-charityevals | 0.3357 | 0.3357 | +0.0% | +0.0% | unit |
| opportunity-green-charityevals | -0.0154 | -0.01535 | -0.3% | -0.2% | bridge |
| peta-charityevals-vegan-outreach | 5.987e-05 | 7.209e-05 | +20.4% | +1.3% | edited |
| ploughshares-fund-charityevals | 7.184 | 7.184 | +0.0% | +0.0% | unit |
| project-drawdown-charityevals | 0.001709 | 0.00176 | +3.0% | +1.1% | bridge |
| project-slingshot-charityevals | 0.0005404 | 0.0007098 | +31.3% | +0.5% | edited |
| prosocial-movement-charityevals | 0.5514 | 0.5514 | +0.0% | +0.0% | edited |
| rainforest-foundation-us-charityevals | 0.007956 | 0.01377 | +73.1% | +6.3% | edited |
| rewiring-america-charityevals | 0.0002902 | 0.0003045 | +4.9% | +3.9% | bridge |
| shelterbox-charityevals | 0.01275 | 0.01274 | -0.0% | -0.0% | bridge |
| sierra-club-foundation-charityevals | 0.001855 | 0.00197 | +6.2% | +4.9% | bridge |
| sierra-club-foundation-charityevals-lands-health | 0.0002854 | 0.0002854 | +0.0% | +0.0% | edited |
| silverlining-charityevals | 0.05186 | 0.06835 | +31.8% | +29.3% | edited |
| supermarket-plant-protein-ratio-aim | 0.3762 | 0.3836 | +2.0% | +1.6% | bridge |
| supermarket-plant-protein-ratio-charityevals | 0.02267 | 0.03376 | +48.9% | +1.0% | edited |
| terrapraxis-charityevals | 0.001327 | 0.001375 | +3.6% | +2.8% | bridge |
| the-life-you-can-save-charityevals | 1.527 | 1.527 | +0.0% | +0.0% | unit |
| the-nature-conservancy-charityevals | 0.0001806 | 0.000272 | +50.6% | +6.1% | edited |
| union-of-concerned-scientists-charityevals-climate | 0.000456 | 0.0004936 | +8.2% | +6.5% | bridge |
| woodland-trust-sogive | 0.001232 | 0.001387 | +12.6% | +10.0% | unit |
| wwf-charityevals | 6.944e-05 | 0.000123 | +77.2% | +11.2% | edited |
