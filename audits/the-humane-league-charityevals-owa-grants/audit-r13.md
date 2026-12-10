# Audit: the-humane-league-charityevals-owa-grants, round 13 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.6980 ced/$ = 0.004130 years of healthy life per 1,000 dollars (range 7.682e-4 - 0.01657, 1% of draws at or below zero); ranked animal-welfare median about 0.0015 (x2.8). Was 0.004046 in round 12 (`se_market` -10% -> -8%, +2%, as the round predicted).
Verdict: pass
Model-sha: fcc2636fa0e05346761e1ce971f6153cbea3fd1931217432aaff8da7b481ae21
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 12 finding 1 (`payer_consumption_hic` peer mention): resolved, clause dropped. Finding 2 (text): resolved: the summary and the write-up summary say every pledge and law branch counts its compliance cost, "about a fifth" (`ced_from_uov` -0.163 of 0.861 gross = 19%); restored-pledges bullet renders `owaacc_counterfactual_adj` (20%); a Compliance costs bullet names the payers (UK branches at UK spending, abroad split between the UK stand-in and LMIC spending); "What drives the result" names the cost inputs and the LMIC payers and says UK space commitments carry most (61% of the cost, checked) and the two laws under 2% (1.7%); the three side effects render `se_capacity`, `se_spillover`, `se_market`. Finding 3 (low, `se_market`): taken, best -0.08 and the explainer says about -8% weighted (hens' branches -14%, broilers -5% to -8%), which holds.
Preflight: passes (no blocking line); low: simulation out of date. The `peer-mention` is gone.
Previous round: round 12 (fail: 2 mediums).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | gaps catch-all ("Cage eggs sold to other buyers, dearer eggs and chicken ...") | The catch-all's share is typed 0.1 of the result; `se_market` is now -8%. | model `gaps` | Set `share` to 0.08. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared facts | facts/coalition_credit.json, cage_free_counterfactual.json, compliance_costs.json | read | decisions not reopened; no value clearly wrong |

## Drivers
Unchanged: `daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `chicken_vs_person`, `sads_per_broiler_space_only`, the cost inputs.

Sanity check: 0.0041, 2.8x the ranked animal-welfare median, 1% of draws at or below zero; plausible.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026): England cage-ban attribution now reads the shared england_cage_ban pool in facts/coalition_credit.json (same values as the typed judgments it replaces); headline unchanged. Mechanical: headline unchanged, against 8b6a06ab.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.00413 → 0.004128 (−0.043%), 38 rows changed, against the tree before the rule.
