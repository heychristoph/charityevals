# Audit: the-humane-league-charityevals-corporate-campaigns, round 9 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.1115 ced/$ = 6.596e-4 years of healthy life per 1,000 dollars (range 8.768e-5 - 0.002814, 2% of draws at or below zero, as audit-model prints them); unchanged by the fix.
Verdict: pass
Model-sha: 2ef477e96c280960e8096cd0c773b0a0f88a0b518426c4027cd22df99b7b1492
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 8 finding 1 (typed `thl_us_cost_share`): resolved, now `ace_cost_us / (ace_cost_us + ace_cost_global)` (0.678, no `kind`, `source` or `value`). Finding 2 (text): resolved, (a) summary and write-up render `{{row:acc_counterfactual_share}}` (20%); (b) Credit bullet renders `{{row:thl_acc_share}}` and says US part at its share of the one credit, global at ACE's (matches the formula); (c) side effects render `se_leakage_share` (-9%) and `se_substitution_share` (-5%), the +10% spillover is kept; (d) summary, a Compliance cost bullet ("net about a quarter of the hens' gain": cost -24% of gross, checked) and the "What drives the result" bullet name the cost. Remaining typed 30% and 0.87 appear only in the dated round-1 history lines. No new row.
Preflight: blocking `gaps` (no gaps list), identical on main 9fde95c3 and in round 8; low: simulation out of date. The two medium lint lines on `thl_us_cost_share` are gone.
Previous round: round 8 (fail: 2 mediums).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | - | - | - | No open high or medium. | - | - | - |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared facts | facts/coalition_credit.json, cage_free_counterfactual.json, compliance_costs.json | read | decisions not reopened; no value clearly wrong |

## Drivers
Unchanged: `daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `acc_counterfactual_share`.

Sanity check: 0.00066, 0.44x the ranked animal-welfare median, 2% of draws at or below zero; plausible after sharing the credit and netting the cost.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
