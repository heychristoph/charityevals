# Audit: british-heart-foundation-charityevals-health, round 6 (scoped verification of commit fadd1ea0)
Result: 8.709e-6 uov/$ = 0.003787 years of healthy life per $1,000 (range 8.23e-4 – 0.0205, 0% of draws at or below zero, as audit-model prints them); cause median 0.5695 (×0.0066). Verdict: pass.
Model-sha: 0ccab1accb8768f2240354870c46d730e1ea1b20e19be2a8cb9d88ae27536fbe
Rules: 0.5.8
Scope: only nhs_extra_cost_gbp, nhs_net_cost_uov, nhs_cost_share_of_value, the rows removed (survivor_nhs_cost_gbp_per_year, ohca_peer_life_years, chd_peer_life_years, nhs_cost_per_death_averted_gbp), info_admission_rrr's kind, treatment_costs_share's and ohca_hospital_cost_gbp_2012's explainers, summary, story, write-up, resources, and the explainer of @public_funds.uk_tax_payer_multiple. Programmes and year unchanged since round 3.
Preflight: pass (one low: generated/distributions.json out of date).
Previous round: r5 #1 (survivors' later NHS care netted here and nowhere else, against 2.7's one value of a death): resolved.

Arithmetic, recomputed: nhs_extra_cost_gbp = 2.286 survivors × £71,875 (hospital stay to discharge, £50,000 × 153.135/106.529) − 20,843 × 0.08 × 0.10 × 1.5 × £4,000 × 0.1442 (admissions averted, £144,000) = £20,027 (model £20,027); × 1.3175 × 143.857/147.642 × 5.766e-5 = −1.48 uov, 0.19% of the value. Result 0.003342 → 0.003787 (+13%), as r5 predicted. The rule is applied sign-neutrally: later health spending counts in neither direction (a death caused is not credited with care it saves either), and the two event costs the work changes stay in the main chain both ways (2.16, 2.20). No dangling references: the removed rows, the ONS life tables and the Full Fact and ICAEW sources are gone from the model, write-up and facts; ohca_survivor_life_share and info_patient_life_share still feed uov_deaths. The shared fact's explainer now names "NHS hospital costs and savings". Summary, story step and write-up describe what is counted and why.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

No high or medium open.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ohca_hospital_cost_gbp_2012 | europepmc (Petrie 2015, BMJ Open) | verified in r5 | unchanged value and quote |
| info_admission_rrr | europepmc (Anderson 2017, Cochrane) | verified in r5 | now a judgment between RR 0.93 and Ellis 2025's 0.73, as r5's low asked |

## Drivers
Unchanged: missing_data_discount, info_reading_dose, info_mortality_rrr, info_views_per_reader, info_patient_share (all judgments but the RRR). The NHS rows are now 0.2% of the value. Far-below the cause median stands as explained in round 3.
