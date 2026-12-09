# Audit: terrapraxis-charityevals, round 11 (re-verification of rule reform-speedup)
Result: 0.001765 years of healthy life per 1,000 dollars (0.002130 tonnes of CO2e per dollar; range 8.553e-5 - 0.01626, 0% at or below zero).
Verdict: pass
Model-sha: 3573af1df474d5169c0c51be27d920141591fc725b6ea8afc14783fd8483f3df
Rules: 0.14.3
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Only `years_of_impact` changed: `climate_policy` -> `other` (5), explainer reworded as r10 asked; the result returns to main's 0.001765 (+26% on r10's 0.001404). `pathway_middle_year` reads 2040.5, so the text's "about 2040" holds. Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r10): medium 1 (wrong kind): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary, write-up line 30 | "About 95% the tonnes and about 5% those money effects": the rows give about 93% and 7% (tco2e_from_uov 534 of 7,937 before the 5% unmodelled uplift); the write-up says "the shared number of years a result counts". Both unchanged by the fix and the same on main. | outcome_total 8334, nuclear_harm_share -0.005 | Write "about 93% ... about 7%" (or the placeholders). | none |

## Sources checked
No sourced number changed.
