# Audit: animal-simulation-data-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.05974 ced/$ = 0.0003535 years of healthy life per $1,000 (range 0 - 0.009829, 83% of draws at or below zero). Composition: people's repairs, deaths and injuries 95%, people's health 5%, the animals' strike pain 0.03%. Before the rules 0.0003393 (+4.2%).
Verdict: pass
Model-sha: 0885b278dc82d5ad495a7584923315b3bba94705524dd35417eabbb5fb9a10df
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main.
Preflight: no new blocking line (model unchanged; lows: covered_share, simulation out of date).

Checks:
- The animals are 0.03% of the result (`ced_other` 0.000019 of 0.0597), read from `@sad_factors.sads_per_large_mammal_vehicle_strike` on 2026 SADs with species weight 1, which the rules did not restate. The only moves are the shared slider and `lives`/`aim_wp` facts: the people's value reads the shared `$life_value_multiplier`, whose diet term (`lives.sads_per_person_year` 2819.7 -> 98.35 and the species shares) moved; the headline at the old slider is 0.000355, so the +4.2% is the life-value assumption and not the animals. The move is the rules'.
- No model-own SADs constant; no broiler or meal row.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | routes "Braking and self-driving developers use the data; fewer animal-vehicle collisions spare strike pain" | Note says "About 0.6% of the result" (share 0.005); computed 0.03% (0.000019 of 0.0597). Not caused by the rules (the animals were 0.015% before), but a typed share on the page. | "About 0.03% of the result"; share 0.0003. | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `side_effect_weight`, `covered_share`, `collision_reduction`, `mobiliser_share`, `win_years_counted`. The animals' term does not drive anything.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
