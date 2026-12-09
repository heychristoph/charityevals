# Audit: mercy-for-animals-charityevals-plant-based, round 12 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.03668 ced/$ = 2.170e-4 years of healthy life per 1,000 dollars (range 6.899e-5 - 8.470e-4, 0% of draws at or below zero); ranked animal-welfare median about 0.0015 (x0.14). Was 1.664e-4 in round 11: the next-dollar figure restated (+30%, as the round predicted).
Verdict: pass
Model-sha: 860997cfe8e6d034e7c371b870b62b9b39139f836f7ebc210e67c927818c798c
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 11 finding 1 (stale next dollar and `beneficiaries`): resolved. Measured with the engine: with `sch_attribution_share_shared` at 0 the result is 35.2% of the default, so the school meals are 65% and the US branches 35% of the result. `@next_dollar.mercy_for_animals_plant_based`: use 0.6 x 0.35 / 0.5 = 0.42, best 0.75 x 0.42 x 0.95 = 0.30, from 0.14 to 0.53 (the old 0.11 / 0.23 / 0.41 scaled by the same 1.31); note and explainer restated with the 65% and 35%. `beneficiaries` BRA 0.65, USA 0.33, CAN 0.02 and the note match the script's entry; the write-up's round-3 paragraph carries the new figures; "below the figure we use for MFA's corporate work" holds (0.30 against 0.51).
Preflight: passes (as on main); low: simulation out of date.
Previous round: round 11 (fail: 1 medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `@next_dollar.mercy_for_animals_plant_based` note | "Room 0.75 and run 0.95, as for mercy_for_animals (0.75 x 0.42 x 0.95 = 0.30)" reads as MFA's corporate figure, which is 0.75 x 0.72 x 0.95 = 0.51; 0.42 is this model's use. | facts/next_dollar.json | Write "Room 0.75 and run 0.95, as for mercy_for_animals: 0.75 x 0.42 x 0.95 = 0.30 here". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pool | facts/coalition_credit.json (Brazil school meals) | read | sums 100% |

## Drivers
Unchanged: `mobiliser_share`, `species_existence_value`, `missing_data_discount`, `win_years_counted`, `@next_dollar.mercy_for_animals_plant_based`, the shared Brazil school credit (30%).

Sanity check: 0.00022, 0.14x the ranked animal-welfare median, 0% of draws at or below zero; plausible for a plant-based line.
