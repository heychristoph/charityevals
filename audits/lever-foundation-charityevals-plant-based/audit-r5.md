# Audit: lever-foundation-charityevals-plant-based, round 5 (re-verification of rules sads-v2 and broiler-breeders)

Result: 1.610 ced/$ = 0.009528 years of healthy life per $1,000 (range 0.001372 - 0.05199, 0% of draws at or below zero), unchanged by the fix (text only). Composition at the defaults, recomputed from the rows (ced_* over ced_per_donor_dollar 1.6103): tonnes 37.1% (ced_from_tco2e 0.5976), health 31.9% (0.5140), animals 22.2% (ced_fish 0.1104 + ced_chicken 0.1848 + ced_pig 0.0617), species on freed land 8.8% (0.1418).
Verdict: pass
Model-sha: feac0b497b9e05e25ae2e02084600d4f240cb18046e1d17a4644dba3255be010
Rules: 0.11.1
Scope: the findings of round 4 and the text changes made for them (`git diff 38123601..df130819`: the summary composition clause, the `meal_mix_vs_reference` and `sads_per_meal` explainers, two sentences of the write-up). No row value or formula changed.
Preflight: `npx tsx scripts/preflight.ts lever-foundation-charityevals-plant-based`: passes (no blocking problem); low 'simulation out of date'. audit-model: 0 findings, result as in round 4.

Previous round:
- Finding 1 (medium, composition typed from the old meal): RESOLVED. Summary: "cuts greenhouse gases (about two fifths of the result), improves eaters' health (about a third), spares animals (about a fifth) ... (about a tenth ...)": computed 37%, 32%, 22%, 9% (two fifths is the nearest of the words for 37%, as round 4 prescribed). Write-up: the "Each meal not eaten" bullet gives the same order and the health line says "about a third of the result"; both match. No other text types the old composition (grep for half, quarter, sixteenth: none left).
- Finding 2 (low, explainers typed the old reference meal): RESOLVED. `sads_per_meal` now says "a meal of the average diet on Ambitious Impact's 2026 SADs, stored on the 2024 basis"; `meal_mix_vs_reference` drops "which spare more animals per meal" for "(the reference meal is already 56% fish)", the shared fish share (`meal_sads_share_fish` 0.555). The value stays 1 (0.5-2) under the template rule.

No new high or medium introduced by the fix.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | | | | No open finding in this round's scope. | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | audited with the rules |
| model-own sources | as in the previous round | not re-fetched | no source or value changed |

## Drivers
As in round 4: mobiliser_share, species_existence_value, win_years_counted, missing_data_discount, `@diet_effects.health_dalys_per_kg_meat`.
