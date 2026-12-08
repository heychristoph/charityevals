# Rule change ecosystem-earth-systems (8 Dec 2026, issue #37)

Ecosystem breakdown per intact hectare kept (conservation family) and Earth-systems tipping (the tonne's conversion, SilverLining's tail channels): docs/normalization.md 2.5, 2.19 and 2.28. Shared part applied by `scripts/_ecosystem-earth-systems.py` (facts/ecosystem.json, facts/earth_systems.json, two facts in facts/climate.json, three sliders and the group Nature, the factor `(1 + @climate.tipping_feedback_vs_heat_deaths)` on the heat part of the `tco2e` conversion and on every model's copy of it); the conservation template and its eight models and SilverLining were edited in the same commit.

Rules 0.9.0 → 0.10.0 (major: a standard step added). No audit receipt was re-stamped: every charityevals model whose file changed (the nine edited models and the models whose bridge rows carry the conversion) is stale against its receipt until the independent audit or `scripts/restamp.ts <ids> --rule ecosystem-earth-systems` runs.

## Verification list

The nine models edited by hand (new rows, not only the conversion's factor): coalition-for-rainforest-nations-charityevals, cool-earth-charityevals, earthjustice-charityevals-biodiversity, environmental-defense-fund-charityevals-health-nature, rainforest-foundation-us-charityevals, sierra-club-foundation-charityevals-lands-health, silverlining-charityevals, the-nature-conservancy-charityevals, wwf-charityevals.

## Before and after

Healthy years per $1,000, our view, defaults. 'bridge' = only the model's copy of the conversion changed; 'unit' = no file change, the model reads the unit's conversion or another model that moved.

| model | before | after | move | change |
|---|---|---|---|---|
| 80000-hours-charityevals | 0.1952 | 0.1952 | +0.0% | unit |
| ai-diet-coach-charityevals | 0.002718 | 0.002749 | +1.2% | bridge |
| ai-plant-based-menus-charityevals | 0.0006266 | 0.0006368 | +1.6% | bridge |
| ai-readable-animal-data-charityevals | 0.0001066 | 0.0001065 | -0.0% | bridge |
| align-ai-models-animal-welfare-charityevals | 8.914e-05 | 8.975e-05 | +0.7% | bridge |
| alt-protein-scale-up-funding-aim | 0.006048 | 0.00614 | +1.5% | bridge |
| alt-protein-scale-up-funding-charityevals | 0.001122 | 0.001141 | +1.7% | bridge |
| animal-clauses-ai-policy-charityevals | 7.184e-05 | 7.24e-05 | +0.8% | bridge |
| aspca-charityevals-farm-animals | 0.0002711 | 0.0002708 | -0.1% | bridge |
| automated-violation-reporting-charityevals | 5.209e-06 | 4.214e-06 | -19.1% | bridge |
| bulletin-of-the-atomic-scientists-charityevals | 4.13 | 4.13 | +0.0% | unit |
| cage-free-outreach-asia-aim | 0.0476 | 0.04755 | -0.1% | bridge |
| cage-free-outreach-asia-charityevals | 0.002585 | 0.002581 | -0.2% | bridge |
| california-yimby-education-fund-charityevals | 0.00306 | 0.00307 | +0.3% | bridge |
| carbon180-charityevals | 1.607e-05 | 2.102e-05 | +30.8% | bridge |
| clean-air-task-force-charityevals | 0.00228 | 0.002427 | +6.5% | bridge |
| coalition-for-rainforest-nations-charityevals | -0.0005944 | -0.0005238 | -11.9% | edited |
| cool-earth-charityevals | 0.01393 | 0.01424 | +2.2% | edited |
| earthjustice-charityevals | 0.000778 | 0.0008206 | +5.5% | bridge |
| earthjustice-charityevals-biodiversity | 2.974e-07 | 4.499e-07 | +51.3% | edited |
| effektiv-spenden-charityevals | 2.41 | 2.41 | +0.0% | unit |
| environmental-defense-fund-charityevals | 0.000655 | 0.0006965 | +6.3% | bridge |
| environmental-defense-fund-charityevals-health-nature | 0.0003378 | 0.0003381 | +0.1% | edited |
| evergreen-collaborative-charityevals | 0.0007593 | 0.0008201 | +8.0% | bridge |
| feeding-america-charityevals | 0.0006008 | 0.0006011 | +0.0% | bridge |
| feeding-america-charityevals-advocacy | 0.0002662 | 0.0002662 | +0.0% | unit |
| founders-pledge-charityevals | 3.223 | 3.223 | +0.0% | unit |
| free-vegan-food-charityevals | 0.07357 | 0.07357 | +0.0% | bridge |
| future-cleantech-architects-charityevals | 0.0001893 | 0.0001949 | +3.0% | bridge |
| good-food-institute-charityevals | 0.0005066 | 0.0005142 | +1.5% | bridge |
| heifer-international-charityevals | 0.003879 | 0.003869 | -0.3% | bridge |
| high-impact-professionals-charityevals | 2.716 | 2.716 | +0.0% | unit |
| humane-society-of-the-united-states-charityevals-farm-animals | 0.0009752 | 0.000974 | -0.1% | bridge |
| humane-society-of-the-united-states-charityevals-plant-based | 0.003403 | 0.003422 | +0.6% | bridge |
| industrious-labs-charityevals | 0.00134 | 0.00136 | +1.5% | bridge |
| longview-philanthropy-charityevals | 0.3357 | 0.3357 | +0.0% | unit |
| opportunity-green-charityevals | -0.0154 | -0.01536 | -0.2% | bridge |
| peta-charityevals-vegan-outreach | 5.987e-05 | 6.063e-05 | +1.3% | bridge |
| ploughshares-fund-charityevals | 7.184 | 7.184 | +0.0% | unit |
| project-drawdown-charityevals | 0.001709 | 0.001728 | +1.1% | bridge |
| project-slingshot-charityevals | 0.0005404 | 0.0005431 | +0.5% | bridge |
| prosocial-movement-charityevals | 0.5514 | 0.5514 | +0.0% | bridge |
| rainforest-foundation-us-charityevals | 0.007956 | 0.008913 | +12.0% | edited |
| rewiring-america-charityevals | 0.0002902 | 0.0003015 | +3.9% | bridge |
| shelterbox-charityevals | 0.01275 | 0.01275 | -0.0% | bridge |
| sierra-club-foundation-charityevals | 0.001855 | 0.001946 | +4.9% | bridge |
| silverlining-charityevals | 0.05186 | 0.07146 | +37.8% | edited |
| supermarket-plant-protein-ratio-aim | 0.3762 | 0.3821 | +1.6% | bridge |
| supermarket-plant-protein-ratio-charityevals | 0.02267 | 0.02289 | +1.0% | bridge |
| terrapraxis-charityevals | 0.001327 | 0.001365 | +2.8% | bridge |
| the-life-you-can-save-charityevals | 1.527 | 1.527 | +0.0% | unit |
| the-nature-conservancy-charityevals | 0.0001806 | 0.0001985 | +9.9% | edited |
| union-of-concerned-scientists-charityevals-climate | 0.000456 | 0.0004858 | +6.5% | bridge |
| woodland-trust-sogive | 0.001232 | 0.001355 | +10.0% | unit |
| wwf-charityevals | 6.944e-05 | 8.111e-05 | +16.8% | edited |
| sierra-club-foundation-charityevals-lands-health | - | - | unchanged | edited |
