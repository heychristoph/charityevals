# Rule change broiler-breeders (9 Dec 2026)

Better Chicken Commitment figure adds the breeders' chronic hunger (Welfare Footprint). Applied by `scripts/_broiler-breeders.py`; files changed: 1. 38 models moved; 0 receipts re-stamped (headline within 1%), 8 to verify, 0 other models moved more than 2×.

Rules 0.11.0 → 0.11.1 (minor); 9 receipts moved to 0.11.1, the 8 to verify stay on theirs until verified.

## Verification list

- [ ] **compassion-in-world-farming-charityevals**: rule broiler-breeders moved the headline 0.003428 → 0.004745 (+38%); rows changed: bcc_sads_per_chicken, bcc_raw, bcc_outcome, raw_total +13. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **ai-readable-animal-data-charityevals**: rule broiler-breeders moved the headline 0.0001519 → 0.0002084 (+37%); rows changed: chk_sads_per_broiler, sads_2025, chk_outcome, outcome_total +5. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **project-slingshot-charityevals**: rule broiler-breeders moved the headline 0.0004482 → 0.0005486 (+22%); rows changed: brl_sads_per_broiler, sads_per_animal_year, brl_outcome, branch_sads +14. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **the-humane-league-charityevals-owa-grants**: rule broiler-breeders moved the headline 0.004811 → 0.005017 (+4.3%); rows changed: broiler_sads_full, owabcc_sads, ukjr_sads, branch_sads +15. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **mercy-for-animals-charityevals**: rule broiler-breeders moved the headline 0.007534 → 0.007817 (+3.8%); rows changed: sads_per_animal_year, br_outcome, years_until_effect, wait_discount +15. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **footpad-burn-turkeys-charityevals**: rule broiler-breeders moved the headline 0.006131 → 0.005934 (−3.2%); rows changed: bcc_loss_sads, bcc_outcome, outcome_total, sads_per_dollar +4. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **farmkind-charityevals**: rule broiler-breeders moved the headline 0.00149 → 0.001494 (+0.24%); rows changed: value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **animal-charity-evaluators-charityevals**: rule broiler-breeders moved the headline 0.00134 → 0.001342 (+0.22%); rows changed: value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +7. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| compassion-in-world-farming-charityevals | 0.003428 | 0.004745 | +38% | bcc_sads_per_chicken, bcc_raw, bcc_outcome, raw_total +13 | verify |
| ai-readable-animal-data-charityevals | 0.0001519 | 0.0002084 | +37% | chk_sads_per_broiler, sads_2025, chk_outcome, outcome_total +5 | verify |
| project-slingshot-charityevals | 0.0004482 | 0.0005486 | +22% | brl_sads_per_broiler, sads_per_animal_year, brl_outcome, branch_sads +14 | verify |
| humane-society-of-the-united-states-ace-2016 | 0.432 | 0.464 | +7.4% | sads_per_bcc_broiler, sads_chicken_2025, ced_chicken_2025, ced_per_donor_dollar | - |
| animal-welfare-observatory | 0.02084 | 0.02204 | +5.8% | p1_sads_averted_per_chicken_as_a_result_of_ecc_impl, p1_sads_averted, p1_sads_averted_per_chicken_as_a_result_of_ecc_impl_2, p1_sads_averted_2 +8 | - |
| the-humane-league-charityevals-owa-grants | 0.004811 | 0.005017 | +4.3% | broiler_sads_full, owabcc_sads, ukjr_sads, branch_sads +15 | verify |
| mercy-for-animals-charityevals | 0.007534 | 0.007817 | +3.8% | sads_per_animal_year, br_outcome, years_until_effect, wait_discount +15 | verify |
| footpad-burn-turkeys-charityevals | 0.006131 | 0.005934 | −3.2% | bcc_loss_sads, bcc_outcome, outcome_total, sads_per_dollar +4 | verify |
| agi-animal-welfare-forecasting-charityevals | 0.0009365 | 0.0009411 | +0.49% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +11 | receipt current |
| animal-welfare-estimates-charityevals | 0.00092 | 0.0009239 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +8 | receipt current |
| global-south-intervention-research-charityevals | 0.0007488 | 0.000752 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| ai-animals-field-coordination-charityevals | 0.0003967 | 0.0003984 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| ai-farm-observatory-charityevals | 0.002331 | 0.002341 | +0.43% | value_destinations, moved_dollar_value, own_harms_value, prior_dollar_value +11 | receipt current |
| animal-movement-growth-charityevals | 0.001238 | 0.001243 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +7 | receipt current |
| animal-senior-talent-charityevals | 0.001024 | 0.001029 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | receipt current |
| animal-welfare-academic-research-charityevals | 0.0009113 | 0.0009152 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| foundational-animal-welfare-research-charityevals | 0.0002052 | 0.000206 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| rethink-priorities-charityevals | 0.0008183 | 0.0008218 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| wild-animal-welfare-technology-charityevals | 0.0001182 | 0.0001187 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| animal-talent-placements-charityevals | 0.0009812 | 0.0009854 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | receipt current |
| farmed-animal-life-quality-charityevals | 0.0002834 | 0.0002846 | +0.43% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +8 | receipt current |
| farmkind-charityevals | 0.00149 | 0.001494 | +0.24% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | verify (receipt stale before the rule) |
| animal-charity-evaluators-charityevals | 0.00134 | 0.001342 | +0.22% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +7 | verify (receipt stale before the rule) |
| the-humane-league | 0.08036 | 0.08052 | +0.20% | p2_sads_averted_per_broiler_chicken_as_a_result_of, p2_companies_that_reported_progress_sads_averted, p2_companies_that_did_not_report_progress_sads_aver, p2_sum_sads_averted +7 | - |
| the-humane-league-charityevals-other-programmes | 0.003937 | 0.003942 | +0.15% | owabcc_sads_per_broiler, sads_per_animal_year, owabcc_outcome, branch_sads +14 | receipt current |
| supermarket-plant-protein-ratio-aim | 0.3513 | 0.3513 | +0.013% | sads_per_broiler, sads_total_chickens, sads_total, impact_per_unit_per_year +22 | - |
| ai-first-animal-incubator-charityevals | 0.01086 | 0.01086 | −0.012% | prior_dollar_value, moved_dollar_net_value, shifted_dollar_value, moved_value +3 | receipt current |
| rethink-priorities-charityevals-cross-cause | 0.05558 | 0.05558 | +0.00048% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +7 | receipt current |
| high-impact-professionals-charityevals | 2.719 | 2.719 | +0.00048% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +6 | receipt current |
| giving-what-we-can-charityevals | 6.845 | 6.845 | +0.00035% | value_destinations, moved_dollar_value, moved_dollar_net_value, moved_value +5 | receipt current |
| prosocial-movement-charityevals | 0.5518 | 0.5518 | +0.00034% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +9 | receipt current |
| ai-grant-evaluator-charityevals | 0.003521 | 0.003521 | +0.00032% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +8 | receipt current |
| effektiv-spenden-charityevals | 2.412 | 2.412 | +0.00030% | value_destinations, moved_dollar_value, shifted_dollar_value, informed_money_value +7 | receipt current |
| consultants-for-impact-charityevals | 1.039 | 1.039 | +0.00016% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | receipt current |
| first-domino-charityevals | 0.4526 | 0.4526 | +0.00012% | prior_dollar_value, founded_talent_costs_value, founded_costs_value, value_destinations +9 | receipt current |
| charityevals-charityevals | 1.753 | 1.753 | +0.000083% | value_destinations, moved_dollar_value, prior_dollar_value, shifted_dollar_value +9 | receipt current |
| 80000-hours-charityevals | 0.1956 | 0.1956 | +0.000065% | value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value +6 | receipt current |
| ambitious-impact-charityevals | 3.678 | 3.678 | −0.0000027% | prior_dollar_value, shifted_dollar_value, informed_money_value, moved_dollar_net_value +4 | receipt current |
