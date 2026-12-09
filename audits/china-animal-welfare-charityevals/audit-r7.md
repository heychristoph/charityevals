# Audit: china-animal-welfare-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 4 on main, renumbered.)
Result: 3.319e-4 years of healthy life per 1,000 dollars (0.0561 ced/$; range 0.000 to 0.004155, 19% of draws at or below zero; round 3: 3.249e-4). Composition: sows only; the shared sow-year figure fell with the rebuilt basis (16.71 to 7.65, x0.458) and the chicken slider rose (0.0023237 to 0.0051832, x2.23), so the two nearly cancel.
Verdict: pass
Model-sha: d0c2cca7311f796c78e550f289d9d989fb6456bcea588a634710bd5a50984b1a
Rules: 0.11.1
Scope: rule sads-v2 (inventory: 0.0003249 to 0.0003319, +2.2%); broiler-breeders does not touch it. `git diff 6ca6ece6..HEAD` on the model and write-up is empty.
Preflight: two blocking lines, `gaps` and `routes` (no lists), pre-existing on main and not introduced by the rules (the model is unchanged); low: simulation out of date. audit-model: 0 high, one low (spread).
Previous round: round 3 passed (name-only re-stamp).

Checks:
- Direction as the rules say: a sow branch on a fact that fell x0.458 and a slider that rose x2.23 gives x1.02, the +2.2% the inventory shows. The species step reads `@aim_sads.pig_2024` and `@welfare_ranges.pig_vs_chicken`, on the same stored (2024) basis as the restated sow fact, so the division still cancels the weight the fact has built in.
- No model-own SADs constant and no judgment anchored on 16.71: the model's rows read `@sad_factors.sads_per_sow_year_group_housing` and carry no typed copy. The explainers say "2024 SADs", which is the fact's storage basis. The write-up's "in 2024 SADs" is the same.
- No meal, dairy or chicken composition is typed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No finding. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: @welfare_ranges.pig_vs_chicken, share_reached, mobiliser_share, win_years_counted, daly_per_sad; judgments and estimates. The round passes.
