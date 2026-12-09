# Audit: lever-foundation-charityevals, round 4 (verification of rules coalition-credit and pledge-cost)
Result: 1.309 ced/$ = 0.007747 years of healthy life per 1,000 dollars (range -0.03644 – 0.08197, 25% of draws at or below zero, as audit-model prints them: the page's); ranked animal-welfare median about 0.0015 (x5.2). Headline on main 9fde95c3 0.02433 -> 0.007747 (-68%). Coalition-credit does not touch this model (Asian pledges, no US pool).
Verdict: fail
Model-sha: c5cd6bc2ff588f1f5db1c4548651796dfd13c1a86213c895aac45cd47ebb0dfd
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD` on the model (the write-up is unchanged). `se_leakage_share` (-9%) and new `se_substitution_share` (-5%) in `unmodelled_benefits_adj` with the +10% spillover (net -4%); `egg_compliance_uov` and `prod_compliance_uov`: hen-years credited over `evidence_adj` (1), battery ratio at `battery_share` 0.95, cost per hen-year, fx and cpi, payers split by `hic_hen_share` (0.07: Hong Kong and the rest of the world, the beneficiary split) between the UK stand-in and LMIC spending at `cost_price_level_lmic`, times (1 + `unmodelled_benefits_adj`); `compliance_uov_per_donor_dollar`, `ced_from_uov`. The cost is -2.63 of 4.15 ced/$ gross (63%), the top of the proposal's 25-65% LMIC band, with the evidence step not carried and no leakage on a non-egg branch; the climate harm (`ced_from_tco2e`) is a separate externality of the extra feed, not the shoppers' money, so no overlap. Invariants pass.
Preflight: passes (no blocking line). New medium (absent on main): `peer-mention` on `payer_consumption_hic`. New lows: four simulation notes on the shared cost inputs.
Previous round: round 3 passed (no open high or medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `payer_consumption_hic` explainer | Compares with Animal Policy International's model ("as in Animal Policy International's model"); preflight `peer-mention`, absent on main. | preflight | Drop the clause: "The site's European figure (UK household consumption per person on the survey scale), standing in for the rich countries' shoppers." | none |
| 2 | medium | presentation | model `summary`, write-up "How the model works", "What drives the result" | Text no longer matches the rows. (a) Side effects: "caged eggs sold to other buyers (the shared -10%)": now -9% and, as a separate row, -5% for dearer eggs moving buyers to chicken (net -4% with the +10% spillover). (b) The summary and the write-up price the greenhouse gases of cage-free hens but nowhere say that the result also counts the cage-free change's cost to the shoppers who pay (63% of the hens' gain, the reason the headline fell by two thirds and 25% of draws are now at or below zero). | summary "less the extra greenhouse gases of cage-free hens"; write-up Side effects bullet | (a) "caged eggs sold to other buyers ({{row:se_leakage_share}}) and dearer eggs moving buyers to chicken ({{row:se_substitution_share}})"; (b) summary: "...less the extra greenhouse gases of cage-free hens and the cost to the shoppers who pay for cage-free eggs (docs/normalization.md 2.21)"; a "Compliance cost" bullet naming the payers (mostly low- and middle-income countries) and `cost_price_level_lmic`; add the cost inputs to "What drives the result". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared cost facts | facts/compliance_costs.json | read | decisions not reopened; no value clearly wrong |

## Drivers
`daly_per_sad`, `chicken_vs_person`, `sads_per_hen_year_cage_to_aviary`, `cage_free_cost_per_hen_year_eur`, `cost_price_level_lmic`, `compliance_cost_payer_multiple` (the cost inputs now swing the result's sign), `egg_hens_per_pledge`.

Sanity check: 0.0077, 5.2x the ranked animal-welfare median, 25% of draws at or below zero; plausible for a result that now carries the LMIC payers' cost.
