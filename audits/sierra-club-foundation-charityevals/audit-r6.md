# Audit: sierra-club-foundation-charityevals, round 6 (re-verification of rule reform-speedup)
Result: 0.002354 years of healthy life per 1,000 dollars (0.003820 tonnes of CO2e per donor dollar; range 3.256e-4 - 0.01272, 0% at or below zero).
Verdict: pass
Model-sha: 9accf2729b83a4a26619c2954d36d4ac5636f20173d9a2421ccd90093296a473
Rules: 0.15.1
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: the summary and the write-up's first bullet read `{{row:tco2e_per_donor_dollar}}` (a model row, per donor dollar, unit t CO2e/$) and no dollars-a-tonne figure. No stale 0.016 or $64 remains in the models, write-ups or generated files; "about four fifths" from coal holds (coal 78% of the branch tonnes). Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r5): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
none

## Sources checked
No sourced number changed.
