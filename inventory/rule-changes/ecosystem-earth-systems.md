# Rule change ecosystem-earth-systems (8 Dec 2026, issue #37)

Three things, one rules release (0.9.0 → 0.10.0, major: a standard step added), built in three rounds on one unmerged branch (docs/normalization.md 2.5, 2.19 and 2.28):

1. Ecosystem services per intact hectare kept (conservation family): pollination, collapse of local services, Amazon dieback, with a fragility multiplier on the last two (1.4 in rounds 1 to 3, 1 since the audit). No "global catastrophe from nature loss" term and no slider for it (round 1 had one; round 2 removed it).
2. Earth-systems tipping: the factor `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat part of the `tco2e` conversion; AMOC, sea-level and climate-catastrophe channels for work that changes their chance. SilverLining's cut in the catastrophe chance is now derived from its own cooling over the warming expected by 2100 (`min(1, cooling_c / @earth_systems.warming_by_2100_c)`), not typed.
3. Species for their own sake: the slider `$species_existence_value` (healthy years per species kept from extinction, default 400, range 4 to 50,000, 0 allowed) times one pool of species-extinction-equivalents (a fraction of 8.7 million species): per tonne through the `tco2e` conversion (climate-driven loss), per intact hectare in the conservation family and on the farmland a diet change frees in the diet-change models (habitat-driven loss: half of it returning to nature after 20 years, in each model's own meat mix). facts/nature.json holds every number, the arithmetic of the default's two anchors included.

Round 3 (8 December 2026) changed three things on top of round 2:

- **The default, 4,000 → 400.** Two anchors, both in facts/nature.json and held by a test: what keeping a species costs (McCarthy et al. 2012: $4.0 billion a year over 20,219 threatened species, paid for good, 3.9 healthy years at the site's income rate) and what people say they would pay (Subroy et al. 2019 ÷ 10: 4,022). The stated figure fails the adding-up test (the listed species alone would be worth two years of the payers' whole income). 400 lies between, a hundred times the cost and a tenth of the stated figure; it is not the exact middle on a ratio scale, which is about 125. The owner may still pick 4 or 4,000: the one place is `SPECIES_DEFAULT` at the top of scripts/_species-intrinsic-value.py (then rerun the script and the regeneration below; the summaries and write-ups of the models in the list state shares of the result at 400 in words and would need another pass).
- **Freed land as a share.** The diet models' habitat term is `freed_land_to_nature_share × freed_land_ha × habitat_species_per_freed_ha × $species_existence_value`. The share is `min(@nature.freed_land_to_nature_share, 1 − @nature.freed_land_to_cheaper_food_share)`, 1 and 0: the second fact is a named slot for a later world-food-price effect on the same land, not built. No result moves (the land per kilogram cancels while the nature share is 1).
- **Prose and weights.** The sentence round 2 appended to 16 summaries is gone; those summaries, the write-ups' statements of what the result is made of and of what isn't counted, and the idea models' routes (a new modelled route in seven of them) now describe the result with species in it. The conservation models' `<branch>_dalys_raw` weights count the species per intact hectare, so weights × credits add up to the result again; no headline reads them.

Audit round 1 (8 December 2026, inventory: /mnt/project-files/proposals/audit-r1-findings.md; 1 high, 4 medium, 8 low) changed, still in the 0.10.0 release:

- **Diet models' species term, about a fifth of its round-3 size.** Half the freed land returns to nature (`@nature.freed_land_to_nature_share` 0.5, 0.2 to 0.9, a judgment; was 1), after a wait (`@nature.restoration_lag_years`, 20 years, 5 to 50; the new row `restoration_discount`, 0.46 at 4%), since LIFE's values assume instant restoration and Ball et al. warn it "can take many years". A year's kilogram is that share of land spared for good: × r ÷ (1 + r) (1/26), not ÷ a 30-year annuity (1/18), as a conservation hectare counts for good. Each model reads its own meat mix (`ruminant_share`, from new FAOSTAT facts `@diet_effects.{us,bra,bra_school,cn,au,mwi}_ruminant_share_of_meat`, the mixes its emissions per kilogram cite), and the world's default is FAOSTAT's 2024 production, 26% (was an unsourced 25%). Summaries, write-ups' composition sentences and the routes' shares follow.
- **Adding up over the pool the slider is applied to** (8.7 million species, in years of the high-income households' whole income): about 0.9 at 4, 28 at 125, 91 at 400 and 917 at 4,022. Only about 4 passes; the slider's note and explainer (now short: two anchors, the default, a link to the method page), the method page and 2.28 say so. "Many effective altruists", 125 throughout. The default stays 400 (the owner's decision).
- **Fragility multiplier 1** (was 1.4, now a judgment): P and R already spread their chance over the hectares still to be lost, where the concave curves are nearly straight (0.97). The row stays.
- **Sources fetched**: the World Bank report's 2.3% (p. xi, section 4.3); Urban 2024's figures in the paper itself (14.9% at 4.3°C confirmed); IUCN's Table 1 for the 20,219; the UK nature security assessment's key judgement and its yardstick ("realistic possibility" 40% to just under 50%); FAOSTAT via Our World in Data for the meat mixes.
- **Tipping tail share 1.6%** (was 2%), derived from the site's own AMOC and sea-level facts (6.7 points of AMOC chance per °C, not a typed 8); 8.4% + 1.6% keeps the 0.10.
- **SilverLining**: the cut in the catastrophe chance takes a ranged judgment (`catastrophe_cut_vs_warming_share`, 1, 0.3 to 2); sea-level deaths × the share of the years to 2100 the cooling is held (`slr_share_held`, 50 of 60); the future (`dalys_bridged`) takes the same side effects as the deaths; "nearly a fifth" from the catastrophe channel (18%). Not changed: `heat_tail_excluded` still scales the tonne's species term (about 0.04% of the result; the split would need the heat-death value, a rate a model row may not read, INV-2b), and `@earth_systems.tail_death_delay_years` stays a fact rather than reading `$climate_heat_death_delay` for the same reason (INV-2b, INV-10).
- **Notes**: P spreads a scenario with sea fisheries in it over land hectares, part of whose loss is climate-driven (fact and row text); the Sierra Club lands and WWF policy explainers no longer say species "count nothing" or list species among things not counted where hectares are; EDF's and the Sierra Club's 0-hectare ecosystem rows say what a build counting hectares must change; the WWF mangrove and TNC Chaco richness, the Amazon shares and Earthjustice's logged hectares were checked and kept, with notes.

Per-model scoped verifications (8 December 2026, audits/<id>/ latest rounds; fix list /mnt/project-files/proposals/per-model-fix-list.md) changed, still in the 0.10.0 release:

- **Values.** WWF's companies' forests take their own intactness, `mkt_tropical_share` × the intensive class + the rest × (intensive − plantation) (0.32, not 0.725: the temperate 70% is working forest already cut and regrown), and a species figure mixed by the same weights (`mkt_species_per_intact_ha`, temperate land at `@nature.richness_temperate_vs_average`, new row `eco_temperate_species_per_intact_ha`): −10%. WWF's ranch grassland counts the intactness ploughing rangeland into cropland takes (`ranch_intact_ha`, intensive − extensive, 0.057), at the temperate figure: +2%. Together −8.7% (0.0001225 → 0.0001118). TNC's land purchases count their hectares kept (`land_intact_ha`, about 124 intact hectares after credit, temperate): +2.5% (0.0002708 → 0.0002777). SilverLining's `catastrophe_discount` spreads the chance by 2100 over the years from a decision to use cooling (2100 − `slr_years_to_2100`, about 2040), discounted from 2024, 0.21 (was 0.32 from 2022): −6.2% (0.06849 → 0.06423); its catastrophe channel is now about an eighth of the result (13%; "nearly a fifth" above was before this). The Sierra Club Foundation's `outcome_total` reads its compliance bridge `tco2e_from_uov` (a net saving): +0.1%. Founders Pledge, which reads SilverLining, −0.005%. Branch weights (`mkt_`, `ranch_`, `land_dalys_raw`) count the same species and hectares, so weights × credits still add up to the result.
- **Text.** The diet models' species route notes give the route's computed share (ai-diet-coach 7%, ai-plant-based-menus 11%, align-ai-models 5%, animal-clauses 7%, project-slingshot 5.5%); the plant-menus write-up's composition; GFI's "not modelled" (wild animals' welfare, not species); Earthjustice biodiversity's species and services; SilverLining's write-up (the three channels, a sudden halt at −5%, ice-sheet tipping beyond the century, about $3 a tonne); WWF's summary range and shares, Cool Earth, RFUS, TNC and WWF swings with `$species_existence_value`; automated-violation-reporting's sign thresholds (0.725, 1.42, 1.32) and methane share (0.29); Slingshot's "US mix" label; CfRN's explainers; Cool Earth's and RFUS's local water back in the unmodelled shares (values kept); the sign sentences of Carbon180, Evergreen Collaborative, Industrious Labs and UCS climate (positive since rules 0.7.0); Rewiring America's and TerraPraxis's composition (tonnes 58% and 93%); the tonne's figures in the `deaths_per_tco2e` explainer (1.7 hours, 0.19, 1.2 days, 3.2) and 2.6% in 2.28. `scripts/_species-intrinsic-value.py` now keeps the hand-set `species_kept`, weights and explainers when rerun.

Applied by two scripts, run in this order (both safe to run twice): `scripts/_ecosystem-earth-systems.py` (facts/ecosystem.json, facts/earth_systems.json, two facts in facts/climate.json, the sliders `$climate_catastrophe_chance` and `$species_existence_value`, the group Nature, the tipping factor on the conversion) and `scripts/_species-intrinsic-value.py` (facts/nature.json, the slider's label, default and range, the species term on the `tco2e` conversion and on every model's copy of it, the conservation rows and branch weights, the diet rows and their freed-land form, story steps, the wild-animal note, SilverLining's derived cut; summaries, write-ups and routes were edited by hand). The conservation template is generated (`.claude/skills/build-cea/scripts/gen-templates.py`).

The slider-proportionality invariant (INV-10) checks a tonne against the value of a death with the species value held at 0, because the species term does not scale with that slider.

No audit receipt was re-stamped: every charityevals model whose file changed (the 21 edited models and the models whose bridge rows carry the conversion) is stale against its receipt until the independent audit or `scripts/restamp.ts <ids> --rule ecosystem-earth-systems` runs. Preflight on the edited models reports no finding that main does not report. After a change of the default: `python3 scripts/_species-intrinsic-value.py`, `npx tsx scripts/summaries.ts`, `npx tsx scripts/headlines.ts --snapshot` for the models that moved, and the fingerprint of the 0.10.0 release in audits/versions.json if a tracked file changed.

## What the default does

At 400 healthy years per species the species term is a large part of the conservation results (an eighth to two fifths of each) and a small part of the diet-change results (about a twentieth to a tenth since the audit; two fifths and more in round 3). Per tonne it adds 1.2e-7 species, 0.0000045 healthy years: 2.6% on a tonne counted for heat deaths only (2.4% of one with the tipping factor in), 0.14% on an average fossil tonne. Per intact tropical forest hectare kept it adds 0.00097 species, 0.39 healthy years, against 0.038 from the ecosystem-service rows (S 0.020, P 0.007, R 0.012 with the multiplier at 1); per intact temperate hectare 0.00017 species, 0.067 healthy years. Per kg of the world's meat not produced it adds 3.2e-8 species for land spared for good, 7.3e-9 after half returning to nature after 20 years, 0.0000029 healthy years, on 0.0084 hectares freed for a year. The column "at 0" shows each model with the slider at 0. The Coalition for Rainforest Nations model is a small net harm (at 4,000 it was positive); it is on the net-harm list of src/engine/mobiliser-share.test.ts.

Not recomputed: the write-ups' sensitivity figures ("at half the weight the result would be about 21% lower") and the routes' older quick-estimate shares of other routes, which predate the species term; the species route's share and the summaries' and write-ups' composition sentences were recomputed at the audit. One summary was wrong on main for another reason and is corrected here: alt-protein-scale-up-funding-charityevals said the result was a net harm, while it is positive on main and here.

## Verification list

Edited beyond the conversion (new or changed rows), 21 models. Conservation and SilverLining: coalition-for-rainforest-nations-charityevals, cool-earth-charityevals, earthjustice-charityevals-biodiversity, environmental-defense-fund-charityevals-health-nature, rainforest-foundation-us-charityevals, sierra-club-foundation-charityevals-lands-health, silverlining-charityevals, the-nature-conservancy-charityevals, wwf-charityevals. Diet change (rows `ruminant_share`, `habitat_species_per_kg_meat`, `freed_land_ha_per_kg_meat`, `freed_land_ha`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `restoration_discount`, `existence_dalys_total`, `existence_dalys_bridged`, `<bridge>_from_existence`): ai-diet-coach-charityevals, ai-plant-based-menus-charityevals, align-ai-models-animal-welfare-charityevals, alt-protein-scale-up-funding-charityevals, animal-clauses-ai-policy-charityevals, free-vegan-food-charityevals, good-food-institute-charityevals, humane-society-of-the-united-states-charityevals-plant-based, peta-charityevals-vegan-outreach, project-slingshot-charityevals, prosocial-movement-charityevals, supermarket-plant-protein-ratio-charityevals.

## Before and after

Healthy years per $1,000, our view, defaults; before = main at 844622f8. "at 0" = the move with `$species_existence_value` at 0 (ecosystem services and tipping only). 'edited' = rows added or changed; 'bridge' = only the model's copy of the conversion changed; 'unit' = no file change, the model reads the unit's conversion or another model that moved. 684 models in all; those not listed did not move.

| model | before | after | move | at 0 | change |
|---|---|---|---|---|---|
| 80000-hours-charityevals | 0.1952 | 0.1952 | +0.0% | +0.0% | unit |
| ai-diet-coach-charityevals | 0.002718 | 0.002964 | +9.1% | +1.2% | edited |
| ai-plant-based-menus-charityevals | 0.0006266 | 0.000717 | +14.4% | +1.6% | edited |
| ai-readable-animal-data-charityevals | 0.0001066 | 0.0001065 | -0.1% | -0.0% | bridge |
| align-ai-models-animal-welfare-charityevals | 8.914e-05 | 9.431e-05 | +5.8% | +0.7% | edited |
| alt-protein-scale-up-funding-aim | 0.006048 | 0.006164 | +1.9% | +1.5% | bridge |
| alt-protein-scale-up-funding-charityevals | 0.001122 | 0.001273 | +13.5% | +1.7% | edited |
| animal-clauses-ai-policy-charityevals | 7.184e-05 | 7.817e-05 | +8.8% | +0.8% | edited |
| aspca-charityevals-farm-animals | 0.0002711 | 0.0002707 | -0.2% | -0.1% | bridge |
| automated-violation-reporting-charityevals | 5.209e-06 | 3.952e-06 | -24.1% | -19.1% | bridge |
| bulletin-of-the-atomic-scientists-charityevals | 4.13 | 4.13 | +0.0% | +0.0% | unit |
| cage-free-outreach-asia-aim | 0.0476 | 0.04753 | -0.1% | -0.1% | bridge |
| cage-free-outreach-asia-charityevals | 0.002585 | 0.00258 | -0.2% | -0.2% | bridge |
| california-yimby-education-fund-charityevals | 0.00306 | 0.003072 | +0.4% | +0.3% | bridge |
| carbon180-charityevals | 1.607e-05 | 2.231e-05 | +38.9% | +30.8% | bridge |
| clean-air-task-force-charityevals | 0.00228 | 0.002466 | +8.2% | +6.5% | bridge |
| coalition-for-rainforest-nations-charityevals | -0.0005944 | -0.0003633 | -38.9% | -9.1% | edited |
| consultants-for-impact-charityevals | 1.037 | 1.037 | +0.0% | +0.0% | unit |
| cool-earth-charityevals | 0.01393 | 0.01604 | +15.1% | +0.7% | edited |
| earthjustice-charityevals | 0.000778 | 0.0008317 | +6.9% | +5.5% | bridge |
| earthjustice-charityevals-biodiversity | 2.974e-07 | 4.694e-07 | +57.8% | +22.9% | edited |
| effektiv-spenden-charityevals | 2.41 | 2.41 | +0.0% | +0.0% | unit |
| environmental-defense-fund-charityevals | 0.000655 | 0.0007074 | +8.0% | +6.3% | bridge |
| environmental-defense-fund-charityevals-health-nature | 0.0003378 | 0.0003381 | +0.1% | +0.1% | edited |
| evergreen-collaborative-charityevals | 0.0007593 | 0.000836 | +10.1% | +8.0% | bridge |
| feeding-america-charityevals | 0.0006008 | 0.0006011 | +0.0% | +0.0% | bridge |
| feeding-america-charityevals-advocacy | 0.0002662 | 0.0002662 | +0.0% | +0.0% | unit |
| first-domino-charityevals | 0.4525 | 0.4525 | +0.0% | +0.0% | unit |
| founders-pledge-charityevals | 3.223 | 3.223 | +0.0% | +0.0% | unit |
| free-vegan-food-charityevals | 0.07357 | 0.07357 | +0.0% | +0.0% | edited |
| future-cleantech-architects-charityevals | 0.0001893 | 0.0001964 | +3.7% | +3.0% | bridge |
| good-food-institute-charityevals | 0.0005066 | 0.000567 | +11.9% | +1.5% | edited |
| heifer-international-charityevals | 0.003879 | 0.003867 | -0.3% | -0.3% | bridge |
| high-impact-professionals-charityevals | 2.716 | 2.716 | +0.0% | +0.0% | unit |
| humane-society-of-the-united-states-charityevals-farm-animals | 0.0009752 | 0.0009737 | -0.2% | -0.1% | bridge |
| humane-society-of-the-united-states-charityevals-plant-based | 0.003403 | 0.00367 | +7.8% | +0.6% | edited |
| industrious-labs-charityevals | 0.00134 | 0.001366 | +1.9% | +1.5% | bridge |
| longview-philanthropy-charityevals | 0.3357 | 0.3357 | +0.0% | +0.0% | unit |
| opportunity-green-charityevals | -0.0154 | -0.01535 | -0.3% | -0.2% | bridge |
| peta-charityevals-vegan-outreach | 5.987e-05 | 6.299e-05 | +5.2% | +1.3% | edited |
| ploughshares-fund-charityevals | 7.184 | 7.184 | +0.0% | +0.0% | unit |
| project-drawdown-charityevals | 0.001709 | 0.001737 | +1.7% | +1.1% | bridge |
| project-slingshot-charityevals | 0.0005404 | 0.0005756 | +6.5% | +0.5% | edited |
| prosocial-movement-charityevals | 0.5514 | 0.5514 | +0.0% | +0.0% | edited |
| rainforest-foundation-us-charityevals | 0.007956 | 0.01367 | +71.8% | +5.0% | edited |
| rewiring-america-charityevals | 0.0002902 | 0.0003045 | +4.9% | +3.9% | bridge |
| shelterbox-charityevals | 0.01275 | 0.01274 | -0.0% | -0.0% | bridge |
| sierra-club-foundation-charityevals | 0.001855 | 0.001972 | +6.3% | +5.0% | edited |
| silverlining-charityevals | 0.05186 | 0.06381 | +23.0% | +21.4% | edited |
| supermarket-plant-protein-ratio-aim | 0.3762 | 0.3836 | +2.0% | +1.6% | bridge |
| supermarket-plant-protein-ratio-charityevals | 0.02267 | 0.02508 | +10.6% | +1.0% | edited |
| terrapraxis-charityevals | 0.001327 | 0.001375 | +3.6% | +2.8% | bridge |
| the-life-you-can-save-charityevals | 1.527 | 1.527 | +0.0% | +0.0% | unit |
| the-nature-conservancy-charityevals | 0.0001806 | 0.0002777 | +53.8% | +6.5% | edited |
| union-of-concerned-scientists-charityevals-climate | 0.000456 | 0.0004936 | +8.2% | +6.5% | bridge |
| woodland-trust-sogive | 0.001232 | 0.001387 | +12.6% | +10.0% | unit |
| wwf-charityevals | 6.944e-05 | 0.0001118 | +61.0% | +9.8% | edited |

## 10 December 2026: default 400 → 20,000

The owner set `$species_existence_value` to 20,000 healthy years (range 480 to 1.2 million, slider 0 to 10 million; docs/normalization.md 2.28 and its decision of that date; the approaches behind it in docs/species-value-approaches.md). Rules 0.15.2 → 0.16.0 (major: Rainforest Foundation US moves ×17 and the Coalition for Rainforest Nations goes from near zero to clearly positive). The figures above under "What the default does" are at 400 and stay as the record of that round.

At 20,000 the species term is most of every conservation and diet-change result: Rainforest Foundation US 96%, The Nature Conservancy 95%, WWF 94%, Earthjustice biodiversity 89%, Cool Earth 86%; the diet-change models 56% (Compassion in World Farming) to 89% (AI plant-based menus); per tonne it adds 0.000225 healthy years, about 7% on an average fossil tonne (0.14% at 400). The summaries' and write-ups' composition sentences and the species routes' shares were recomputed for that (headline with the setting at 0, 400 and 20,000; other routes scaled by the headline's ratio, branch splits from the credited intact hectares). Not recomputed, as before: the write-ups' sensitivity figures. No audit receipt was re-stamped; the edited models are stale against their receipts until the next audit.
