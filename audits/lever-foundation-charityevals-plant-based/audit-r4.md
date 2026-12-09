# Audit: lever-foundation-charityevals-plant-based, round 4 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 1.610 ced/$ = 0.009528 years of healthy life per $1,000 (range 0.001372 - 0.05199, 0% of draws at or below zero). Composition: tonnes 37%, health 32%, animals 22%, species on freed land 9%. Before the rules 0.01343 (-29%).
Verdict: fail
Model-sha: 482e13ec50beeb499ad359f23093e4d1d4cb969b00ac32827a3c395b301de7a0
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main.
Preflight: no new blocking line (low: simulation out of date).

Checks:
- Direction: meal-based, falls (-29%): `sads_per_meal` 0.08982 (was 0.902) x `meal_mix_vs_reference` 1; 3,045,500 credited meals x 0.08982 = 273,540 SADs. Animals' share 22% (was about half), tonnes and health ced fall with the slider but their years do not.
- `meal_mix_vs_reference` 1 (0.5-2) stands (template rule; no Asian published comparison). No model-own SADs constant; no broiler row.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary and write-up | Composition now false: "each meal not eaten spares animals (about half the result), cuts greenhouse gases and improves eaters' health (about a quarter each) and frees farmland... (about a sixteenth ...)". Computed: tonnes 37%, health 32%, animals 22%, species 9%. | Summary: "each meal not eaten cuts greenhouse gases (about two fifths of the result), improves eaters' health (about a third), spares animals (about a fifth) and frees farmland ... (about a tenth, at the site's value of a species)". Write-up line 21: "It is about a quarter of the result" (health) -> "It is about a third of the result". | Text only |
| 2 | low | presentation | `sads_per_meal`, `meal_mix_vs_reference` explainers | "(2024 SADs)"; "Chinese meals lean on pork, South-East Asian ones on chicken and fish, which spare more animals per meal" - the reference meal is now a meal of the average diet (fish 56%), so fish-heavy meals no longer "spare more". | `sads_per_meal`: "(a meal of the average diet on Ambitious Impact's 2026 SADs, stored on the 2024 basis)"; drop "which spare more animals per meal" or say "(the reference meal is already 56% fish)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `mobiliser_share`, `species_existence_value`, `win_years_counted`, `missing_data_discount`, `@diet_effects.health_dalys_per_kg_meat`.
