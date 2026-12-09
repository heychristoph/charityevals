# Audit: mercy-for-animals-charityevals-plant-based, round 11 (verification of rules coalition-credit and pledge-cost)
Result: 0.02812 ced/$ = 1.664e-4 years of healthy life per 1,000 dollars (range 5.271e-5 – 6.478e-4, 0% of draws at or below zero, as audit-model prints them: the page's); ranked animal-welfare median about 0.0015 (x0.11). Headline on main 9fde95c3 2.204e-4 -> 1.664e-4 (-24%). Pledge-cost: no pledge branch, no change.
Verdict: fail
Model-sha: 860997cfe8e6d034e7c371b870b62b9b39139f836f7ebc210e67c927818c798c
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD` on the model: one row, `sch_attribution_share_shared` now `@coalition_credit.brazil_school_meals_mercy_for_animals` (30%, was a typed 45%). The Brazil pool adds to 100% (35/30/20/10/5; test passes); the US branches' 50% and 75% stay typed (explained). The move is the rule's: the school branch's share of the result at 0.73 x (0.30/0.45) + 0.27 = 0.757 reproduces the -24% (0.755 observed). Invariants pass.
Preflight: passes (as on main; low: simulation out of date).
Previous round: round 10 passed (no open high or medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | double-counting | `@next_dollar.mercy_for_animals_plant_based`, `beneficiaries` | The next-dollar figure is anchored on the Brazilian school meals being 73% of the result and the US branches 27%: "0.6 x 0.27 / 0.5 = 0.32 ... 0.75 x 0.32 x 0.95 = 23%". After the rule the school meals are 0.73 x 0.667 / 0.757 = 64% and the US branches 36% of the result, so the figure restated by the rule is stale and the next dollar (which buys mostly the US work, since the grants to Brazil ended) is understated by a third. `beneficiaries` (BRA 0.73, USA 0.25, CAN 0.02) and the write-up's round-3 line are the same stale split. | the fact's `source.note`; rule table above | In facts/next_dollar.json set `use` to 0.6 x 0.36 / 0.5 = 0.43, best 0.75 x 0.43 x 0.95 = 0.31 (low and high scaled the same, about 0.15 and 0.54), restate the note and explainer with the 64% and 36% (recompute both from the engine after the change), and set `beneficiaries` to about BRA 0.64, USA 0.34, CAN 0.02 with scripts/beneficiary-countries.ts. | result about +33% (1.7e-4 to 2.2e-4) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pool | facts/coalition_credit.json (Brazil school meals) | read | sums 100% |

## Drivers
`mobiliser_share`, `species_existence_value`, `missing_data_discount`, `win_years_counted`, `@next_dollar.mercy_for_animals_plant_based`, the shared Brazil school credit (30%).

Sanity check: 0.00017, 0.11x the ranked animal-welfare median, 0% of draws at or below zero; plausible for a plant-based line, as in round 10.
