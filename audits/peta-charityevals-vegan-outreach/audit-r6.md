# Audit: peta-charityevals-vegan-outreach, round 6 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.009850 ced/$ = 0.00005828 years of healthy life per $1,000 (range 0.00001043 - 0.0002984, 0% of draws at or below zero). Composition: tonnes 51%, animals 39% (dairy cows' share the largest), health 7%, species on freed land 4%. Before the rules 0.00006299 (-7.5%).
Verdict: pass
Model-sha: 8994ca895386a1130ee979f70644f9483a9b61441e971b6034c0ad8babad254f
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main.
Preflight: one blocking line, pre-existing on main (no gaps list; model file unchanged); no new blocking line.

Checks:
- Direction: the kit and media meals fall (`sads_per_meal` = 0.08982 x 1.5 = 0.1347, was 1.353) and the plant-milk branch's dairy serving rises 5.5x (0.002 -> 0.01091; the branch is 51.1 million servings), so the net is -7.5%: the table's, and the animals' pig-count (cows) row is the largest animal term (0.0025 of 0.0038).
- `meal_mix_vs_reference` 1.5 (0.75-3) is ACE's 2025 US-against-Brazil ratio, the shared rule (normalization.md 2.4); it was derived on v1 days against the old reference meal, so it is not re-derived under v2 (its direction under v2 is not known). It is the rules' own item, left to the owner; low, below. No model-own SADs constant.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | "nearly as much from the fish, chickens, pigs and cows not raised" (animals 39% against the greenhouse gases' 51%). | "about two fifths from the fish, chickens, pigs and cows not raised". | Text only |
| 2 | low | presentation | `sads_per_meal` and `mlk_sads_per_serving` explainers | "a Latin American canteen meal, 2024 SADs" and "our judgment in 2024 SADs": the meal is now an average-diet meal on 2026 SADs and the dairy serving is anchored on a cow's life (852.9 days on v2). | `sads_per_meal`: "(a meal of the average diet on Ambitious Impact's 2026 SADs, stored on the 2024 basis) times the US meal-mix ratio"; `mlk_sads_per_serving`: "the site's one figure for a dairy serving (about 250 ml of milk), on 2026 SADs counted as pigs and other mammals". | Text only |
| 3 | low | structure | `meal_mix_vs_reference` 1.5 (0.75-3) | The US ratio was taken against the old reference (Sinergia's Latin American canteen meal, ACE's v1 days where fish counted many times more); the reference is now the global average diet on v2. Direction under v2 unclear (fewer fish, more chickens in a US meal). Same ratio is read by the Humane League and GFI models. | A site-wide question for the owner: either keep 1.5 as the labelled rule or set 1 (0.5-2) like other countries; at 1 this model would be about -6%. | about -6% at 1 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `missing_data_discount`, `species_existence_value`, `mobiliser_share`, `mlk_drinks_per_store_day`, `win_years_counted`. Preflight carries one pre-existing blocking line (high, `gaps` missing): not in the rules' scope. Mechanical `far-below` medium (0.0293x the median) is pre-existing (0.032x on main).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.00006299 → 0.0001812 (+1.9e+2%), 31 rows changed, against c7a2733c.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, against 6ef3a9a8.
