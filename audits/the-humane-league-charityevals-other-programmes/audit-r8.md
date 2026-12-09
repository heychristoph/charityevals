# Audit: the-humane-league-charityevals-other-programmes, round 8 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.6663 ced/$ = 0.003942 years of healthy life per $1,000 (range 0.001695 - 0.0113, 0% of draws at or below zero). Composition: hens 100% (battery branch 84%, enriched 16%), sows and Better Chicken Commitment broilers 0%, meals 0%, cost to shoppers of the state laws -0.3%. Before the rules 0.00355 (+11% from sads-v2); broiler-breeders +0.15% (0.003937 -> 0.003942).
Verdict: pass
Model-sha: 9bdc443a836cb9fe9bc709b5064f445bc5e6f9a4688fc1c915419caed863fda3
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main.
Preflight: one blocking line, pre-existing on main (no gaps list; model file unchanged); no new blocking line.

Checks:
- Direction: hens' cage-free branches barely move for the battery figure (7.841 SADs on the 2024 basis x slider 2.23 = x1.0) and rise for the enriched figure (3.05 -> 3.716 x 2.23 = x2.7), so +11%, as for the other cage-free models; sow group housing 16.71 -> 7.653 x 2.23 = x1.0; the Animal Policy Alliance meals: `apa_sads_per_meal` 0.102 (0.08982 x 1.5 x 0.76) and dairy 0.0083 (was 0.0015): about 380 SADs, negligible. Better Chicken Commitment broilers: `sads_per_broiler_bcc` 0.64 -> 0.7607 (breeders' hunger), +0.15% headline, the table's.
- `apa_dairy_share` text "a dairy serving ... far below a mixed meal's" still true (0.011 against 0.135). No model-own SADs constant; `new_battery_share` 0.7 and `vol_battery_share` 0.9 are shares of hens.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | `apa_meal_mix` explainer | "the shared per-meal figure is a Latin American canteen meal" now false (an average-diet meal on 2026 SADs). | "...at 1.5 times the global one (0.75-3); the shared per-meal figure is a meal of the average diet (fish 56%, chickens 34%, mammals 10%)". | Text only |
| 2 | low | presentation | explainers "(2024 SADs)" / "(2025 SADs)" in `new_sads_per_hen_year`, `owa_sads_per_hen_year`, `owabcc_sads_per_broiler`, `def_sads_per_sow_year`, `sads_pig`, `sads_fish`, `apa_sads_per_dairy_meal` | They name the old SADs version of the stored basis; the figures are v2 days stored on those bases. | Say "(2026 SADs, stored on the 2024 basis)" etc.; `owabcc_sads_per_broiler` "(both 2025 SADs)" -> "(2026 SADs, now with the breeders' hunger)". | Text only |
| 3 | low | presentation | summary, write-up line 5 | Pre-existing, not the rules': "defending the state laws also keeps their compliance costs ... which at the site's values outweigh the animals' gain, so the result is below zero in expectation". The result is positive: the defend branch's animals (0.034 ced) outweigh its cost (-0.0018 ced) 19 to 1, and the headline is positive since round 7's rule. | "... which at the site's values are a small fraction of the animals' gain, so the branch is net positive" and remove "so the result is below zero in expectation" in the summary and write-up. | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `chicken_vs_person`, `@next_dollar.the_humane_league`, `sads_per_hen_year_cage_to_aviary`. Preflight carries one pre-existing blocking line (high, `gaps` missing): not in the rules' scope.
