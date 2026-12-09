# Audit: animal-talent-placements-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 0.0009854 years of healthy life per 1,000 dollars (range 1.284e-4 to 0.006025, 0% of draws at or below zero; round 5: 0.000941). Composition: an idea model that places people; the animal-welfare part of their work is valued at the live animal-welfare portfolio (`#cause:animal-welfare`), so the move is the portfolio's.
Verdict: pass
Model-sha: d3a94e476a83703ac076f4c9668043550e9ba8b2288c55104301de4cac38129a
Rules: 0.11.1
Scope: rule sads-v2 (inventory: 0.000941 to 0.0009812, +4.3%) and the broiler-breeders portfolio effect (a further +0.4%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty. No SADs, meal or slider figure is typed in the model or the write-up (the write-up names the slider only as "shared, through the animal welfare charities' figure").
Preflight: two blocking lines, `gaps` and `routes` (no lists), both pre-existing on main and not introduced by the rules; low: simulation out of date. audit-model: 0 findings.
Previous round: round 5 passed.

Checks: the changed rows (value_destinations, moved_dollar_value, prior_dollar_value, moved_dollar_net_value and those built on them) all read the portfolio; the direction (+4.7% in all) follows the portfolio's mixed move.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No finding. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: the animal-welfare portfolio's value (the animal slider), the placed careers' share of credit, success_adj, the missing-data discount. The round passes.
