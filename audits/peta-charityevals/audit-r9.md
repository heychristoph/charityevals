# Audit: peta-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.001206 ced/$ = 7.137e-6 years of healthy life per $1,000 (range 6.750e-7 – 4.437e-5, 0% of draws at or below zero, as audit-model prints them); main was the same 0.001206 ced/$ = 3.200e-6 years (x2.23: the unit is chicken pain days, the slider turns them into healthy years). Composition: pigs 85% (fur, fibre skins, labs), other animals 15%.
Verdict: pass
Model-sha: bba51c103eac27f638a96ff27ba5cb389d25075090acfbff17abddd985f71767
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty; no row value changed. Every SADs fact it reads is already a 2026 figure (`sads_per_lab_primate_year_2026`, `..._lab_rodent_2026`, `..._dissection_frog_2026`, `..._fur_animal_not_farmed_2026`, `..._fibre_skin_animal_2026`: not restated), plus `commitment_fulfilment_cage_free`; only `$chicken_vs_person` moved, x2.2306, which is the whole move (3.200e-6 x 2.2306 = 7.137e-6).
Preflight: passes (no blocking line). audit-model: no high; mediums: `implementation_adj` (the checked false positive of rounds 3 to 8: PETA's pledges are not cage-free or broiler pledges), spread (3,221x, almost all judgment, as the summary says), and far-below the cause median (x0.0036; round 3 traced it: the wins cover tens of thousands of animals against the millions of hen and broiler pledges, each spared weeks at most; not changed by the rules).

## Checks
- **The move is the rules' and goes the way they say**: a figure already in 2026 SADs rises x2.2 and nothing else moves.
- **Judgments anchored on an old shared figure**: none. The model's SADs rows read 2026 facts; `sads_pig` and `sads_other` are split from them. The stand-in list and never-bred note (round 8) type no number the rules changed.
- **Text**: summary and write-up type no chicken weight, hen-year, meal or per-animal day count from the restated facts ("two orders of magnitude" in the summary is the range's width, unchanged: 66x).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No finding. | | none |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
mobiliser_share, `@welfare_ranges.pig_vs_chicken` (0.015 – 3.1), win_years_counted, daly_per_sad, missing_data_discount, chicken_vs_person (0.0032 – 0.013): the slider is now one of the top six.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
