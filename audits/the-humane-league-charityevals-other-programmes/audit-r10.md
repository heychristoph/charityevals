# Audit: the-humane-league-charityevals-other-programmes, round 10 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.2787 ced/$ = 0.001649 years of healthy life per 1,000 dollars (range -4.066e-4 - 0.007271, 7% of draws at or below zero); ranked animal-welfare median about 0.0015 (x1.1). Was 0.001772 in round 9: `new_counterfactual_adj` now applies the pledge-stage cut (0.7965 = (0.5 x 0.77 + 0.5) x 0.9).
Verdict: pass
Model-sha: 7503eb45b036aacfa4de93e26e32c1bd640d5aa586bab472bb0c5a01d4438fd9
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 9 finding 1 (`new_counterfactual_adj` formula): resolved, formula now `(new_us_share * @cage_free_counterfactual.pledge_not_law_share_us + (1 - new_us_share)) * (1 - later_pressed_share * acc_counterfactual_share)`, label as asked, value 0.7965 reproduced. Finding 2 (typed `thl_us_cost_share`): resolved, now `ace_cost_block2 / (ace_cost_block1 + ace_cost_block2)`. Finding 3 (`payer_consumption_eur` peer mention): resolved, clause dropped. Finding 4 (text): resolved: (a) the "below zero" sentences are gone, summary and write-up say the pledges' and laws' costs take about two fifths of the gain (`ced_from_uov` -0.191 of 0.465 ced/$ gross = 41%); (b) `{{row:acc_counterfactual_share}}` rendered; (c) `{{row:thl_acc_share}}` rendered with its composition; (d) leakage, substitution and pork rows rendered, and the branches they apply to match the rows (hens' branches, sows); (e) `beneficiaries_note` 63/12/17/8 and `beneficiaries` 0.51 world / 0.49 USA recomputed from the branch SADs and weights (new commitments 66% x 0.885 against the rest gives 63%; US = 63% x 0.5 + 17% x 0.55 + 8% = 49%); (f) compliance bullet added. Alliance "about 8%" and "(80%)" checked against `owa_attribution_share_shared` (0.083) and `new_attribution_share_shared`.
Preflight: blocking `gaps` (no gaps list), identical on main 9fde95c3 and in round 8; low: simulation out of date. The medium lint lines on `thl_us_cost_share` and the `peer-mention` on `payer_consumption_eur` are gone.
Previous round: round 9 (fail: 4 mediums).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | - | - | - | No open high or medium. | - | - | - |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `thl_us_cost_share` | https://animalcharityevaluators.org/charity-review/the-humane-league/ | not fetched | the two costs are the model's own rows; ratio recomputed 0.6776 |

## Drivers
Unchanged from round 9; the pledge cost's LMIC payer inputs remain in the tornado's top ten.

Sanity check: 0.0016, about the ranked animal-welfare median, 7% of draws at or below zero; plausible.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.001649 → 0.001647 (−0.11%), 40 rows changed, against the tree before the rule.

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
