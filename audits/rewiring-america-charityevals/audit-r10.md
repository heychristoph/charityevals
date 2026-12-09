# Audit: rewiring-america-charityevals, round 10 (re-verification of rule reform-speedup)
Result: 3.889e-4 years of healthy life per 1,000 dollars (7.624e-4 tonnes of CO2e per dollar; range 5.633e-5 - 0.002017, 2% at or below zero).
Verdict: pass
Model-sha: 89627e5b41ddcf405453ff6bddc23a6eae3b83629bb007ddeb2402c22ef6a1f1
Rules: 0.14.3
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: the summary's shares now 35% (households' gain net of the taxpayers' cost), 64% (tonnes) and about 1% (air); the write-up's "about a third ... about two thirds". Rows: tco2e_from_uov 13,712, tco2e_from_daly 317, outcome_total 38,948 = 35.2% / 0.8% / 64.0%. Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r9): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
none

## Sources checked
No sourced number changed.
