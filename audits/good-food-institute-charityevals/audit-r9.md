# Audit: good-food-institute-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.09734 ced/$ = 0.0005759 years of healthy life per $1,000 (range 0.00003478 - 0.005022, 0% of draws at or below zero). Composition: tonnes 51%, health 22%, animals 18%, species on freed land 9%. Before the rules 0.000567 (+1.6%).
Verdict: fail
Model-sha: 2efdb49542f67656baeb8065490094f1339d02c63a57e689348304d780fef7a3
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main; the meal figure, the alternative-protein ratio, the egg and dairy figures moved.
Preflight: one blocking line, pre-existing on main (no gaps list; model file unchanged); no new blocking line.

Checks:
- Direction: the replaced meal falls (0.902 -> 0.08982) and the alternative-protein ratio rises (0.19 -> 0.63, "alt-protein meal 0.19 -> 0.63 of reference"), so `sads_per_meal` = 0.08982 x 0.63 x 1 = 0.05659 (was 0.171); the egg meal 0.16 -> 0.07654 and the dairy serving 0.002 -> 0.01091 as the rules say; with the slider the animals' years are about level and the headline +1.6%: the table's.
- `meal_mix_vs_reference` 1 (US share a third of the market, US 1.5) stands under the template. `alt_protein_mix` reads the shared fact and `alt_protein_meal_sads_share_*` (fish 0.086, chickens 0.677, mammals 0.237); no model-own SADs constant. The composition sentence in the summary and write-up (over half, over a fifth, a sixth, a tenth) still matches (51/22/18/9).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | `alt_protein_mix` explainer and write-up "Animals" bullet (writeups/good-food-institute-charityevals.md line 31) | Types the old ratio: "The shared ratio for alternative proteins (0.19, 0.1-0.5)" and "(0.19: mostly beef, chicken and pork, about 3% seafood)"; it is now 0.63 (0.598-0.739). | "(0.63, 0.6-0.74)" in the row; "(0.63: mostly beef, chicken and pork, about 3% seafood)" in the write-up. | Text only |
| 2 | low | presentation | `sads_per_meal`, `sads_per_egg_meal`, `sads_per_dairy_meal` explainers | "(2024 SADs)" and "the reference meal's suffering is mostly fish" still true; "about 1/150 of an average laying hen's year (2024 SADs)" holds (0.07654 = 1/150 of the 24.4-day v2 hen mix). Only the labelling of the basis: the figures are v2 days stored on the 2024 basis. | Append "(2026 SADs, stored on the 2024 basis)" instead of "(2024 SADs)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `@alt_protein.market_share_gain`, `mobiliser_share`, `win_years_counted`, `species_existence_value`, `leverage_funging_adj`. Preflight carries one pre-existing blocking line (high, `gaps` list missing): not in the rules' scope, model unchanged since main.
