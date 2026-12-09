# Rule change climate-growth-damages (9 Dec 2026)

Climate damage beyond a tonne's heat deaths counts growth persistence and deaths by other routes: @climate.nondeath_damages_vs_deaths 0.6 -> 2.05 (level loss 0.6 x persistence 3 + other routes 0.25). Applied by editing facts/climate.json (four rows: nondeath_damages_vs_deaths now the sum of market_damages_vs_deaths × growth_persistence_multiplier + other_damages_vs_deaths; docs/normalization.md 2.5); files changed: 1. The conversion and every model's bridge copy are unchanged (they read the fact). 96 models moved; 0 receipts re-stamped (headline within 1%), 42 to verify, 0 other models moved more than 2×.

Rules 0.11.3 → 0.12.0 (major); 0 receipts moved to 0.12.0, the 42 to verify stay on theirs until verified.

## Audit round 1 (9 December 2026, independent fresh agent)

No high finding. Fixed: the deaths slider's high end (5.1) is now justified as deaths only (Rethink's whole-damages figure no longer read as a stand-in for all damage, which would count crops and coasts twice); Bilal and Känzig's figure is about 14 times the level loss (10 to 22), not nine, and is from output alone (about $1,600 with their mortality); the cross-check compares 2030 tonnes with EPA's $230 for 2030; a limitation note (the parts are ratios of EPA's dollars); the range's construction stated; the Newell quote exact; Rethink's 5 is "mid-upper range"; "×1.15–1.75" with smoke; undernutrition excepted from "what it leaves out"; the 0.4% overlap of the tipping factor's tail deaths with the other routes noted in the ownership table. Prose recomputed at the new value: sign and thresholds in Coalition for Rainforest Nations (zero at about 40% new aid), automated violation reporting (zero at 0.66, 1.13, 1.14) and Carbon180 (a third of the tonnes' worth; negative above about 6% discount); shares in Rewiring America (32% / 67%), Industrious Labs (seven tenths; 13 times the quotes), SilverLining (a twelfth), Rainforest Foundation US, Evergreen (a fourteenth), TerraPraxis (95% / 5%; $47), Cool Earth, The Nature Conservancy, WWF and UCS climate (4%). Opportunity Green's summary now reads its result ({{result}}) instead of a stale −0.13. Not recomputed: the branch shares in WWF's write-up and other models' sensitivity figures below a tenth of their result.

## Verification list

- [ ] **carbon180-charityevals**: rule climate-growth-damages moved the headline 0.00001931 → 0.00006878 (+2.6e+2%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **automated-violation-reporting-charityevals**: rule climate-growth-damages moved the headline 0.000004164 → -0.000005797 (−2.4e+2%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **coalition-for-rainforest-nations-charityevals**: rule climate-growth-damages moved the headline -0.0003536 → 0.00005316 (+1.2e+2%); rows changed: dalys_from_tco2e, tco2e_value_here, rbf_dalys_raw, itmo_dalys_raw +11. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **silverlining-charityevals**: rule climate-growth-damages moved the headline 0.06399 → 0.1125 (+76%); rows changed: tco2e_from_uov, tco2e_from_daly, outcome_total, tco2e_per_dollar +1. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **evergreen-collaborative-charityevals**: rule climate-growth-damages moved the headline 0.0008289 → 0.001436 (+73%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **earthjustice-charityevals-biodiversity**: rule climate-growth-damages moved the headline 4.712e-7 → 7.685e-7 (+63%); rows changed: dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **union-of-concerned-scientists-charityevals-climate**: rule climate-growth-damages moved the headline 0.0004918 → 0.0007896 (+61%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **clean-air-task-force-charityevals**: rule climate-growth-damages moved the headline 0.002467 → 0.00394 (+60%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **environmental-defense-fund-charityevals**: rule climate-growth-damages moved the headline 0.0007079 → 0.001123 (+59%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **earthjustice-charityevals**: rule climate-growth-damages moved the headline 0.0008334 → 0.001258 (+51%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **sierra-club-foundation-charityevals**: rule climate-growth-damages moved the headline 0.001977 → 0.002887 (+46%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **wwf-charityevals**: rule climate-growth-damages moved the headline 0.0001123 → 0.0001529 (+36%); rows changed: dalys_from_tco2e, tco2e_value_here, pfp_dalys_raw, mang_dalys_raw +15. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **rewiring-america-charityevals**: rule climate-growth-damages moved the headline 0.000316 → 0.0004293 (+36%); rows changed: tco2e_from_uov, tco2e_from_daly, outcome_total, tco2e_per_dollar +1. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **future-cleantech-architects-charityevals**: rule climate-growth-damages moved the headline 0.0001971 → 0.000253 (+28%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **terrapraxis-charityevals**: rule climate-growth-damages moved the headline 0.00139 → 0.001765 (+27%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **ai-plant-based-menus-charityevals**: rule climate-growth-damages moved the headline 0.0004737 → 0.0005764 (+22%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **rainforest-foundation-us-charityevals**: rule climate-growth-damages moved the headline 0.01376 → 0.01582 (+15%); rows changed: dalys_from_tco2e, tco2e_value_here, terpe_dalys_raw, tero_dalys_raw +13. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **ai-diet-coach-charityevals**: rule climate-growth-damages moved the headline 0.002116 → 0.002432 (+15%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **industrious-labs-charityevals**: rule climate-growth-damages moved the headline 0.001364 → 0.001567 (+15%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **alt-protein-scale-up-funding-charityevals**: rule climate-growth-damages moved the headline 0.001282 → 0.001472 (+15%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **good-food-institute-charityevals**: rule climate-growth-damages moved the headline 0.0005759 → 0.0006522 (+13%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **peta-charityevals-vegan-outreach**: rule climate-growth-damages moved the headline 0.00005828 → 0.00006588 (+13%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **mercy-for-animals-charityevals-plant-based**: rule climate-growth-damages moved the headline 0.0002204 → 0.0002463 (+12%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **supermarket-plant-protein-ratio-charityevals**: rule climate-growth-damages moved the headline 0.01904 → 0.02123 (+12%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **project-drawdown-charityevals**: rule climate-growth-damages moved the headline 0.001728 → 0.00192 (+11%); rows changed: value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +12. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **animal-clauses-ai-policy-charityevals**: rule climate-growth-damages moved the headline 0.00004996 → 0.00005549 (+11%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **the-nature-conservancy-charityevals**: rule climate-growth-damages moved the headline 0.0002785 → 0.0003072 (+10%); rows changed: dalys_from_tco2e, tco2e_value_here, deal_dalys_raw, deal_dalys +28. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **align-ai-models-animal-welfare-charityevals**: rule climate-growth-damages moved the headline 0.00006025 → 0.00006644 (+10%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **lever-foundation-charityevals-plant-based**: rule climate-growth-damages moved the headline 0.009528 → 0.01044 (+9.6%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **humane-society-of-the-united-states-charityevals-plant-based**: rule climate-growth-damages moved the headline 0.002425 → 0.002615 (+7.8%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **project-slingshot-charityevals**: rule climate-growth-damages moved the headline 0.0005486 → 0.0005753 (+4.9%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **cool-earth-charityevals**: rule climate-growth-damages moved the headline 0.01741 → 0.01818 (+4.4%); rows changed: dalys_from_tco2e, tco2e_value_here, for_dalys_raw, evidence_adj +8. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **california-yimby-education-fund-charityevals**: rule climate-growth-damages moved the headline 0.003334 → 0.00343 (+2.9%); rows changed: dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **heifer-international-charityevals**: rule climate-growth-damages moved the headline 0.003982 → 0.003883 (−2.5%); rows changed: uov_from_tco2e, outcome_total, uov_per_dollar, uov_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **compassion-in-world-farming-charityevals-policy**: rule climate-growth-damages moved the headline 0.001988 → 0.001941 (−2.4%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **opportunity-green-charityevals**: rule climate-growth-damages moved the headline -0.01606 → -0.01569 (+2.3%); rows changed: tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **compassion-in-world-farming-charityevals-other**: rule climate-growth-damages moved the headline 0.0001045 → 0.0001066 (+2.0%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **aspca-charityevals-farm-animals**: rule climate-growth-damages moved the headline 0.0002693 → 0.0002657 (−1.3%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **cage-free-outreach-asia-charityevals**: rule climate-growth-damages moved the headline 0.003008 → 0.002969 (−1.3%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **humane-society-of-the-united-states-charityevals-farm-animals**: rule climate-growth-damages moved the headline 0.0009788 → 0.0009666 (−1.2%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **compassion-in-world-farming-charityevals**: rule climate-growth-damages moved the headline 0.004745 → 0.004686 (−1.2%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **lever-foundation-charityevals**: rule climate-growth-damages moved the headline 0.02433 → 0.02405 (−1.2%); rows changed: ced_from_tco2e, ced_per_donor_dollar. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| carbon180-charityevals | 0.00001931 | 0.00006878 | +2.6e+2% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| automated-violation-reporting-charityevals | 0.000004164 | -0.000005797 | −2.4e+2% | ced_from_tco2e, ced_per_donor_dollar | verify |
| coalition-for-rainforest-nations-charityevals | -0.0003536 | 0.00005316 | +1.2e+2% | dalys_from_tco2e, tco2e_value_here, rbf_dalys_raw, itmo_dalys_raw +11 | verify |
| woodland-trust-sogive | 0.001391 | 0.002622 | +89% | - | - |
| silverlining-charityevals | 0.06399 | 0.1125 | +76% | tco2e_from_uov, tco2e_from_daly, outcome_total, tco2e_per_dollar +1 | verify |
| evergreen-collaborative-charityevals | 0.0008289 | 0.001436 | +73% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| earthjustice-charityevals-biodiversity | 4.712e-7 | 7.685e-7 | +63% | dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar | verify |
| union-of-concerned-scientists-charityevals-climate | 0.0004918 | 0.0007896 | +61% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| clean-air-task-force-charityevals | 0.002467 | 0.00394 | +60% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| environmental-defense-fund-charityevals | 0.0007079 | 0.001123 | +59% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| earthjustice-charityevals | 0.0008334 | 0.001258 | +51% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| sierra-club-foundation-charityevals | 0.001977 | 0.002887 | +46% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| wwf-charityevals | 0.0001123 | 0.0001529 | +36% | dalys_from_tco2e, tco2e_value_here, pfp_dalys_raw, mang_dalys_raw +15 | verify |
| rewiring-america-charityevals | 0.000316 | 0.0004293 | +36% | tco2e_from_uov, tco2e_from_daly, outcome_total, tco2e_per_dollar +1 | verify |
| future-cleantech-architects-charityevals | 0.0001971 | 0.000253 | +28% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| terrapraxis-charityevals | 0.00139 | 0.001765 | +27% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| ai-plant-based-menus-charityevals | 0.0004737 | 0.0005764 | +22% | ced_from_tco2e, ced_per_donor_dollar | verify |
| supermarket-plant-protein-ratio-aim | 0.3513 | 0.4099 | +17% | ced_from_tco2e, ced_per_donor_dollar | - |
| rainforest-foundation-us-charityevals | 0.01376 | 0.01582 | +15% | dalys_from_tco2e, tco2e_value_here, terpe_dalys_raw, tero_dalys_raw +13 | verify |
| ai-diet-coach-charityevals | 0.002116 | 0.002432 | +15% | ced_from_tco2e, ced_per_donor_dollar | verify |
| industrious-labs-charityevals | 0.001364 | 0.001567 | +15% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| alt-protein-scale-up-funding-charityevals | 0.001282 | 0.001472 | +15% | ced_from_tco2e, ced_per_donor_dollar | verify |
| good-food-institute-charityevals | 0.0005759 | 0.0006522 | +13% | ced_from_tco2e, ced_per_donor_dollar | verify |
| peta-charityevals-vegan-outreach | 0.00005828 | 0.00006588 | +13% | ced_from_tco2e, ced_per_donor_dollar | verify |
| alt-protein-scale-up-funding-aim | 0.0071 | 0.008018 | +13% | ced_from_tco2e, ced_per_donor_dollar | - |
| mercy-for-animals-charityevals-plant-based | 0.0002204 | 0.0002463 | +12% | ced_from_tco2e, ced_per_donor_dollar | verify |
| supermarket-plant-protein-ratio-charityevals | 0.01904 | 0.02123 | +12% | ced_from_tco2e, ced_per_donor_dollar | verify |
| project-drawdown-charityevals | 0.001728 | 0.00192 | +11% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +12 | verify |
| animal-clauses-ai-policy-charityevals | 0.00004996 | 0.00005549 | +11% | ced_from_tco2e, ced_per_donor_dollar | verify |
| the-nature-conservancy-charityevals | 0.0002785 | 0.0003072 | +10% | dalys_from_tco2e, tco2e_value_here, deal_dalys_raw, deal_dalys +28 | verify |
| align-ai-models-animal-welfare-charityevals | 0.00006025 | 0.00006644 | +10% | ced_from_tco2e, ced_per_donor_dollar | verify |
| lever-foundation-charityevals-plant-based | 0.009528 | 0.01044 | +9.6% | ced_from_tco2e, ced_per_donor_dollar | verify |
| humane-society-of-the-united-states-charityevals-plant-based | 0.002425 | 0.002615 | +7.8% | ced_from_tco2e, ced_per_donor_dollar | verify |
| project-slingshot-charityevals | 0.0005486 | 0.0005753 | +4.9% | ced_from_tco2e, ced_per_donor_dollar | verify |
| cool-earth-charityevals | 0.01741 | 0.01818 | +4.4% | dalys_from_tco2e, tco2e_value_here, for_dalys_raw, evidence_adj +8 | verify |
| california-yimby-education-fund-charityevals | 0.003334 | 0.00343 | +2.9% | dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar | verify |
| heifer-international-charityevals | 0.003982 | 0.003883 | −2.5% | uov_from_tco2e, outcome_total, uov_per_dollar, uov_per_donor_dollar | verify |
| compassion-in-world-farming-charityevals-policy | 0.001988 | 0.001941 | −2.4% | ced_from_tco2e, ced_per_donor_dollar | verify |
| opportunity-green-charityevals | -0.01606 | -0.01569 | +2.3% | tco2e_from_uov, outcome_total, tco2e_per_dollar, tco2e_per_donor_dollar | verify |
| compassion-in-world-farming-charityevals-other | 0.0001045 | 0.0001066 | +2.0% | ced_from_tco2e, ced_per_donor_dollar | verify |
| aspca-charityevals-farm-animals | 0.0002693 | 0.0002657 | −1.3% | ced_from_tco2e, ced_per_donor_dollar | verify |
| cage-free-outreach-asia-charityevals | 0.003008 | 0.002969 | −1.3% | ced_from_tco2e, ced_per_donor_dollar | verify |
| humane-society-of-the-united-states-charityevals-farm-animals | 0.0009788 | 0.0009666 | −1.2% | ced_from_tco2e, ced_per_donor_dollar | verify |
| compassion-in-world-farming-charityevals | 0.004745 | 0.004686 | −1.2% | ced_from_tco2e, ced_per_donor_dollar | verify |
| lever-foundation-charityevals | 0.02433 | 0.02405 | −1.2% | ced_from_tco2e, ced_per_donor_dollar | verify |
| cage-free-outreach-asia-aim | 0.04752 | 0.04698 | −1.2% | ced_from_tco2e, ced_per_donor_dollar | - |
| environmental-defense-fund-charityevals-health-nature | 0.0003392 | 0.0003413 | +0.63% | dalys_from_tco2e, ag_dalys_raw, counterfactual_adj, attribution_share_shared +6 | receipt current |
| feeding-america-charityevals | 0.0006543 | 0.0006564 | +0.32% | dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar | receipt current |
| farmkind-charityevals | 0.001494 | 0.001498 | +0.29% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | receipt current |
| ai-readable-animal-data-charityevals | 0.0002084 | 0.0002079 | −0.25% | ced_from_tco2e, ced_per_donor_dollar | receipt current |
| shelterbox-charityevals | 0.01306 | 0.01305 | −0.093% | dalys_from_tco2e, outcome_total, dalys_per_dollar, dalys_per_donor_dollar | receipt current |
| founders-pledge-charityevals | 3.229 | 3.231 | +0.064% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +8 | receipt current |
| effektiv-spenden-charityevals | 2.412 | 2.412 | +0.0099% | value_destinations, moved_dollar_value, shifted_dollar_value, informed_money_value +7 | receipt current |
| free-vegan-food-charityevals | 0.07539 | 0.07539 | +0.0058% | ced_from_tco2e, ced_per_donor_dollar | receipt current |
| prosocial-movement-charityevals | 0.5518 | 0.5518 | +0.0025% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +10 | receipt current |
| feeding-america-charityevals-advocacy | 0.0003422 | 0.0003422 | +0.0014% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | receipt current |
| high-impact-professionals-charityevals | 2.719 | 2.719 | +0.00056% | career_employer_value, career_change_value, careers_value, outcome_total +2 | receipt current |
| bulletin-of-the-atomic-scientists-charityevals | 4.139 | 4.139 | +0.000047% | climate_value_per_dollar, climate_uov, uov_bridged, dalys_from_uov +8 | receipt current |
| the-life-you-can-save-charityevals | 1.529 | 1.529 | +0.000025% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | receipt current |
| ploughshares-fund-charityevals | 7.2 | 7.2 | +0.000022% | grl_uov, grl_dalys, outcome_total, dalys_per_dollar +1 | receipt current |
| longview-philanthropy-charityevals | 0.3365 | 0.3365 | +0.0000034% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +8 | receipt current |
| 80000-hours-charityevals | 0.1956 | 0.1956 | +0.0000012% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | receipt current |
| consultants-for-impact-charityevals | 1.039 | 1.039 | +7.6e-7% | value_destinations, moved_dollar_value, moved_dollar_net_value, career_employer_value +5 | receipt current |
| first-domino-charityevals | 0.4526 | 0.4526 | +6.0e-7% | value_destinations, moved_dollar_value, moved_dollar_net_value, career_employer_value +6 | receipt current |
| agent-reputation-layer-charityevals | 0.01461 | 0.01461 | unchanged | climate_value_per_dollar | receipt current |
| ai-adoption-benchmark-charityevals | 0.003134 | 0.003134 | unchanged | climate_value_per_dollar | receipt current |
| ai-character-evaluator-charityevals | 0.007924 | 0.007924 | unchanged | climate_value_per_dollar | receipt current |
| ai-company-ratings-agency-charityevals | 0.1245 | 0.1245 | unchanged | climate_value_per_dollar | receipt current |
| ai-incident-investigations-charityevals | 0.2492 | 0.2492 | unchanged | climate_value_per_dollar | receipt current |
| ai-risk-forecasting-service-charityevals | 0.4524 | 0.4524 | unchanged | climate_value_per_dollar | receipt current |
| ai-risk-insurance-data-charityevals | 0.003622 | 0.003622 | unchanged | climate_value_per_dollar | receipt current |
| ai-uplift-for-safety-orgs-charityevals | 0.1694 | 0.1694 | unchanged | climate_value_per_dollar | receipt current |
| ai-worm-monitoring-charityevals | 0.0626 | 0.0626 | unchanged | climate_value_per_dollar | receipt current |
| continual-learning-evals-charityevals | 0.04146 | 0.04146 | unchanged | climate_value_per_dollar | receipt current |
| controlai-charityevals | 0.01752 | 0.01752 | unchanged | climate_value_per_dollar | receipt current |
| darkweb-ai-misuse-monitoring-charityevals | 0.07423 | 0.07423 | unchanged | climate_value_per_dollar | receipt current |
| forecaster-auditor-charityevals | 0.1045 | 0.1045 | unchanged | climate_value_per_dollar | receipt current |
| frontier-capabilities-observatory-charityevals | 0.5976 | 0.5976 | unchanged | climate_value_per_dollar | receipt current |
| frontier-lab-accountability-charityevals | 0.7382 | 0.7382 | unchanged | climate_value_per_dollar | receipt current |
| government-ai-watchdog-charityevals | 0.03502 | 0.03502 | unchanged | climate_value_per_dollar | receipt current |
| horizon-institute-for-public-service-charityevals | 1.131 | 1.131 | unchanged | climate_value_per_dollar | receipt current |
| independent-ai-auditors-charityevals | 0.9814 | 0.9814 | unchanged | climate_value_per_dollar | receipt current |
| law-following-ai-eval-charityevals | 0.002338 | 0.002338 | unchanged | climate_value_per_dollar | receipt current |
| misleadingness-evaluations-charityevals | 0.01465 | 0.01465 | unchanged | climate_value_per_dollar | receipt current |
| open-source-ai-forecaster-charityevals | 0.08352 | 0.08352 | unchanged | climate_value_per_dollar | receipt current |
| open-source-pluralism-research-charityevals | 0.02713 | 0.02713 | unchanged | climate_value_per_dollar | receipt current |
| oversight-of-cot-monitorability-charityevals | 0.009253 | 0.009253 | unchanged | climate_value_per_dollar | receipt current |
| reliability-tracker-charityevals | 0.05102 | 0.05102 | unchanged | climate_value_per_dollar | receipt current |
| robot-ai-safety-evaluations-charityevals | 0.03082 | 0.03082 | unchanged | climate_value_per_dollar | receipt current |
| rogue-incident-detection-charityevals | 0.215 | 0.215 | unchanged | climate_value_per_dollar | receipt current |
| secret-loyalties-investigations-charityevals | 0.02561 | 0.02561 | unchanged | climate_value_per_dollar | receipt current |
| secret-loyalty-audits-charityevals | 0.007439 | 0.007439 | unchanged | climate_value_per_dollar | receipt current |
| sentinel-bio-charityevals | 1.847 | 1.847 | unchanged | climate_value_per_dollar | receipt current |
| social-manipulation-evals-charityevals | 0.01031 | 0.01031 | unchanged | climate_value_per_dollar | receipt current |
| state-of-ai-risk-report-charityevals | 1.992 | 1.992 | unchanged | climate_value_per_dollar | receipt current |
| threat-modeling-institute-charityevals | 0.262 | 0.262 | unchanged | climate_value_per_dollar | receipt current |
