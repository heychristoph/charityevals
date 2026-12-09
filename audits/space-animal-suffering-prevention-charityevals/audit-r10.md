# Audit: space-animal-suffering-prevention-charityevals, round 10 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.02903 ced/$ = 1.718e-4 years of healthy life per $1,000 (range 0.000 – 0.002465, 21% of draws at or below zero, as audit-model prints them); main was the same 0.02903 ced/$ = 7.702e-5 years (x2.23: the unit is chicken pain days, the slider turns them into healthy years). Composition: insects (space-food mealworms and Earth's insect farms) almost all, research animals under NASA's rules the rest, unchanged.
Verdict: pass
Model-sha: ea9be4d675c990465d2c0b4069d5ddb0cdf22060a6b1f046a68c2e23f99c605c
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty; no row value changed. Its SADs facts (`sads_per_farmed_mealworm`, `sads_per_lab_rodent_2026`) are 2026 figures, not restated; only `$chicken_vs_person` moved, x2.2306, which is the whole move.
Preflight: passes (no blocking line; low: generated/distributions.json out of date). audit-model: no high; mediums: far-below the cause median (x0.086; the earlier rounds traced it to the reach, the larvae reared for space-food research, a sliver of those farmed on Earth, and it is not changed by the rules) and the spread of the model's own ranges (the summary says the range runs over several orders of magnitude).

## Checks
- **The move is the rules' and goes the way they say**: a figure in 2026 SADs rises x2.2; nothing else moves.
- **Judgments anchored on an old shared figure**: none; the "5 SADs" in the NASA route note equals `sads_per_lab_rodent_2026` (5, a 2026 figure, not restated).
- **Text**: summary and write-up type no weight of a chicken against a person or a figure the rules changed.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No finding. | | none |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
`@welfare_ranges.insect_vs_chicken` (0.006 – 0.21), `sads_per_farmed_mealworm`, earth_space_insect_research_per_year, earth_output_elasticity_to_rd, mobiliser_share, earth_crew_research_shade.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
