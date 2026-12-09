# Audit: project-drawdown-charityevals, round 18 (re-verification of rule reform-speedup)
Result: 0.001943 years of healthy life per 1,000 dollars (0.002616 tonnes of CO2e per donor dollar; range 2.304e-4 - 0.01402, 0% at or below zero).
Verdict: pass
Model-sha: 12016a593b0ca53e73dd4c9efb00eb2c6be9b29aba567e502c99597500a90626
Rules: 0.15.1
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Only `years_of_impact` changed: `@reform_speedup.climate_policy` -> `@reform_speedup.other` (5, 1 to 12), explainer reworded as r17 asked. The kind fits: the row credits changed budgets, fund strategies and habits, no won reform (normalization.md 2.9: field building, giving and research read `other`); the funders' branch does not read it. No text quotes the years or a composition. Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r17): medium 1 (wrong kind): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up line 29 | Says "the shared years a won reform counts"; the row now reads the fallback. | write-up | Say "the site's fallback years for work that wins no reform". | none |

## Sources checked
No sourced number changed.
