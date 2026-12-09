# Audit: animal-senior-talent-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 5.252e-5 uov/$ = 0.001029 years of healthy life per 1,000 dollars (range 1.277e-4 – 0.006029, 0% of draws at or below zero, as audit-model prints them: the page's). Composition: 16 senior placements valued at the animal-welfare portfolio, `value_destinations` 0.0008005 -> 0.0008383 (careers_value 110.7 -> 115.9; no money moved, no policy branch). Headline 9.822e-4 -> 1.024e-3 (sads-v2) -> 1.029e-3 (broiler-breeders).
Verdict: pass
Model-sha: 42599fe1143aa4b894a5220a5f04180a159ba629bc79159ee40e9d51f832e8d9
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: 9.822e-4 -> 1.029e-3 (+4.7%). The move is the rules': the only shared input that moved is `#cause:animal-welfare` (the ACE-fund-weighted portfolio of other models, +4.7%), and the career-change value is linear in it (outcome_total 89.98 -> 94.22, +4.7%). No row text types a SADs figure, a meal figure or the chicken slider (grep).
Preflight: two blocking lines, both pre-existing and identical on a clean export of main 6ca6ece6: `gaps` and `routes` lists missing. No new line.

Findings: none.

## Sources checked
| (all rows) | engine run at 6ca6ece6 and at HEAD | verified | value_destinations, career_change_value, careers_value, outcome_total compared |
| #cause:animal-welfare | (shared portfolio) | read | rises with the restated hen, sow and meal figures in the member models |

## Drivers
- Pay given up (`career_forgone_pay`, $35,000) and the share of moves the fellowship causes: unchanged.
- `value_destinations` (portfolio): the one input the rules moved.

Sanity check: 0.00103 on the page, range 0.00013 to 0.0060, no draw at or below zero, the same shape as before. Nothing in the text contradicts it.
