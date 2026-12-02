# Rule change pain-weights-2026-anchors (2 Dec 2026)

a judgment anchored on another species' suffering takes AIM's 2026 (v2) figure for it from ACE's 2026 SADs summary, not a 2024 or 2025 SADs figure with the species weight taken out. Applied by `scripts/_pain-weights-2026-anchors.py`; files changed: 2. 3 models moved; 0 receipts re-stamped (headline within 1%), 3 to verify, 0 other models moved more than 2×.

Rules 0.6.0 → 0.6.1 (minor); 4 receipts moved to 0.6.1, the 3 to verify stay on theirs until verified.

## Verification list

- [ ] **juvenile-fish-welfare-charityevals**: rule pain-weights-2026-anchors moved the headline 0.0002173 → 0.0002556 (+18%); rows changed: sads_per_animal_year, outcome_total, sads_per_dollar, sads_per_donor_dollar +3. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **space-animal-suffering-prevention-charityevals**: rule pain-weights-2026-anchors moved the headline 6.015e-9 → 5.513e-9 (−8.3%); rows changed: sads_per_larva_hatched, downstream_value, outcome_total, sads_per_dollar +4. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.
- [ ] **insect-farming-lmics-charityevals**: rule pain-weights-2026-anchors moved the headline 0.002241 → 0.002198 (−1.9%); rows changed: sads_per_larva_hatched, downstream_value, fish_feed_side_effect, outcome_total +7. Scoped verification (sonnet): the move is the rule's, applied as it says, and nothing else in the model changed; then a passing round on the current Model-sha.

## Before and after

| model | before | after | move | rows changed | receipt |
|---|---|---|---|---|---|
| juvenile-fish-welfare-charityevals | 0.0002173 | 0.0002556 | +18% | sads_per_animal_year, outcome_total, sads_per_dollar, sads_per_donor_dollar +3 | verify |
| space-animal-suffering-prevention-charityevals | 6.015e-9 | 5.513e-9 | −8.3% | sads_per_larva_hatched, downstream_value, outcome_total, sads_per_dollar +4 | verify |
| insect-farming-lmics-charityevals | 0.002241 | 0.002198 | −1.9% | sads_per_larva_hatched, downstream_value, fish_feed_side_effect, outcome_total +7 | verify |
