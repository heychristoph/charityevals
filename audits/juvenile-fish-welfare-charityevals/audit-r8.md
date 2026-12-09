# Audit: juvenile-fish-welfare-charityevals, round 8 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Result: 2.239 ced/$ = 0.01325 years of healthy life per $1,000 (range 0.000 – 0.2152, 18% of draws at or below zero, as audit-model prints them); main was the same 2.239 ced/$ = 0.00594 years (x2.23: the unit is chicken pain days, the slider turns them into healthy years). One branch: farmed carp larvae, fish.
Verdict: pass
Model-sha: af6c2921598b62e104bd536bdc84041935c3c3a8824a9365fe4e5356e53275df
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty; no row changed value (the inventory lists none). The model reads `sads_per_juvenile_fish_nursery_reform` (already 2026 SADs: not restated), `young_fish_capacity_vs_adult` and the fish weights; only `$chicken_vs_person` moved, 0.0023237 -> 0.0051832, x2.2306, which is the whole move (0.00594 x 2.2306 = 0.01325).
Preflight: `npx tsx scripts/preflight.ts juvenile-fish-welfare-charityevals`: one blocking line, "no routes list" (high). It is the model's own, not this change's: the model file has no `routes` and did not change since main; the rules touched nothing in it. Out of scope here, and the builder's to fix. audit-model: no finding.

## Checks
- **The move is the rules' and goes the way they say**: a figure built in 2026 SADs rises x2.2 and nothing else moves. No fact it reads changed.
- **Judgments anchored on an old shared figure**: none. The fact's own note (about 17 days in a carp nursery times the pain the better practices spare per day) is on the 2026 basis already; `young_fish_capacity_vs_adult` is a share.
- **Text**: no typed number the rules changed (no meal, hen-year, chicken weight against a person).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No new finding. Pre-existing and not caused by the rules: the missing routes list (a high in preflight). | List the routes (impact-routes.md). | none |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
`@welfare_ranges.fish_vs_chicken` (0.0015 – 1.63), `sads_per_juvenile_fish_nursery_reform`, mobiliser_share, win_years_counted, share_reached, daly_per_sad: unchanged.
