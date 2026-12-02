# Rule change pain-weights-2026 (2 Dec 2026)

2026 SADs weight hurtful pain at 0.245 and annoying at 0.057 of disabling pain (AIM's v2 pain scaling), not the unsourced tenth and hundredth; judgments restated from their hours by pain level. Applied by `scripts/_pain-weights-2026.py`; files changed: 14. 10 models moved; 6 receipts re-stamped (headline within 1%), 3 to verify, 0 other models moved more than 2×.

Rules 0.5.16 → 0.6.0 (major); 1 receipts moved to 0.6.0, the 3 to verify stay on theirs until verified.

## Verification list

- [ ] **open-farm-monitoring-data-charityevals**: rule pain-weights-2026 moved the headline 0.000006841 → 0.00001796 (+1.6e+2%); rows changed: sads_per_severe_lesion, sads_per_animal_year, outcome_total, sads_per_dollar +4. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **footpad-burn-turkeys-charityevals**: rule pain-weights-2026 moved the headline 0.0000872 → 0.0001676 (+92%); rows changed: sads_per_animal_year, turkey_gain_sads, turkey_outcome, outcome_total +5. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **peta-charityevals**: rule pain-weights-2026 moved the headline 7.857e-8 → 1.377e-7 (+75%); rows changed: lab_sads_per_primate_year, lab_sads_per_other, lab_raw, lab_outcome +31. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| open-farm-monitoring-data-charityevals | 0.000006841 | 0.00001796 | +1.6e+2% | sads_per_severe_lesion, sads_per_animal_year, outcome_total, sads_per_dollar +4 | verify |
| footpad-burn-turkeys-charityevals | 0.0000872 | 0.0001676 | +92% | sads_per_animal_year, turkey_gain_sads, turkey_outcome, outcome_total +5 | verify |
| peta-charityevals | 7.857e-8 | 1.377e-7 | +75% | lab_sads_per_primate_year, lab_sads_per_other, lab_raw, lab_outcome +31 | verify |
| peta-charityevals-companion-animals | 0.00005449 | 0.00005477 | +0.52% | neu_pain_days_adult_life, pain_days_per_unowned_life, neuter_pain_days, neu_outcome +36 | re-stamp |
| dogs-trust-charityevals | 0.00005345 | 0.00005367 | +0.43% | reh_suffering_share_avoided, reh_pain_days_per_animal, reh_raw, reh_outcome +36 | re-stamp |
| aspca-charityevals | 0.0001336 | 0.0001338 | +0.11% | reh_suffering_share_avoided, reh_pain_days_per_animal, reh_raw, reh_outcome +39 | re-stamp |
| peta-charityevals-policy | -0.002274 | -0.002273 | +0.067% | gov_sads_per_rodent, gov_sads_per_covered_animal, gov_raw_rodent, gov_raw_dog +24 | re-stamp |
| animal-law-enforcement-charityevals | -0.02757 | -0.02755 | +0.063% | sads_docking_averted, sads_measures_gain, sads_tail_biting_added, value_per_unit_year +7 | receipt current |
| humane-society-of-the-united-states-charityevals | 0.0002326 | 0.0002328 | +0.059% | vet_pain_days_per_animal, vet_raw, vet_outcome, neu_pain_days_adult_life +39 | re-stamp |
| animal-clauses-ai-policy-charityevals | -0.0006776 | -0.0006775 | +0.0083% | sads_violation_pig, sads_violation_cattle, sads_violation_poultry, downstream_value_pig +13 | re-stamp |
