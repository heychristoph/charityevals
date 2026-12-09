# Audit: lever-foundation-charityevals, round 5 (re-verification of rules coalition-credit and pledge-cost)
Result: 1.309 ced/$ = 0.007747 years of healthy life per 1,000 dollars (range -0.03644 - 0.08197, 25% of draws at or below zero); unchanged by the fix (text and one explainer).
Verdict: fail
Model-sha: c9ec5770e7dd12ca6f4a069164afc41122d8b1e0d99de34d389f624dc79f79cb
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 4 finding 1 (`payer_consumption_hic` peer mention): resolved. Finding 2 (text): resolved in the summary (the cost to the shoppers who pay, mostly in LMICs) and the write-up (leakage and substitution rendered, a Compliance cost bullet naming the payers, `cost_price_level_lmic` and `hic_hen_share` 7%, the cost inputs added to "What drives the result"; "takes most of the hens' gain" holds at 63%); the write-up's gap line on higher egg prices was removed. The model's own gap and route were not.
Preflight: passes (no blocking line); lows: simulation notes on the shared cost inputs. The `peer-mention` is gone.
Previous round: round 4 (fail: 2 mediums).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `gaps` entry and `routes` entry "Companies' cost of switching and egg prices" | Both say egg prices for consumers are "not counted" and "would lower the result slightly" (`handling` and `decision` left-out, share 0.0). The model now counts that cost (`egg_compliance_uov`, `prod_compliance_uov`, -63% of the hens' gain), and the write-up dropped its matching line. | model lines 158-162 and 247-254 | Rename the gap and the route "Companies' and producers' cost of switching", keep left-out for them only, note "Companies' and producers' costs are outside the credit (the mobiliser's share); the consumers' price is counted in the compliance rows (docs/normalization.md 2.21)", and drop "and egg prices" from the `what` and `route` text. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared facts | facts/coalition_credit.json, cage_free_counterfactual.json, compliance_costs.json | read | decisions not reopened; no value clearly wrong |

## Drivers
Unchanged: `daly_per_sad`, `chicken_vs_person`, `sads_per_hen_year_cage_to_aviary`, `cage_free_cost_per_hen_year_eur`, `cost_price_level_lmic`, `compliance_cost_payer_multiple`, `egg_hens_per_pledge`.

Sanity check: 0.0077, 5.2x the ranked animal-welfare median, 25% of draws at or below zero; plausible for a result that carries the LMIC payers' cost.
