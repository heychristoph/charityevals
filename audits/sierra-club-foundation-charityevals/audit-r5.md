# Audit: sierra-club-foundation-charityevals, round 5 (verification of rule reform-speedup)
Result: 0.002354 years of healthy life per 1,000 dollars (main 0.002887, -18%; 0.00382 tonnes of CO2e per donor dollar; range 3.256e-4 - 0.01272).
Verdict: fail
Model-sha: b868926c0f2f6178decc7399c38ac1699d22877ee7721aace27e9de556f77894
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_of_impact` -> `@reform_speedup.climate_policy`; no text changed. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r4): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: coal closings, EPA methane, power-plant and vehicle rules, ACC II: climate_policy right; every branch reads the one row (x0.815), so the coal share ("about four fifths") is unchanged. Text: the summary's "averts about 0.016 tonnes of CO2e (about $64 a tonne)" matches neither main (0.0107 per dollar of cost, 0.0047 per donor dollar) nor HEAD (0.0087, 0.0038). Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | `summary` | "A dollar given averts about 0.016 tonnes of CO2e (about $64 a tonne)" is not what the rows give (0.0038 per donor dollar at HEAD, about $260 a tonne; it did not match main either). | tco2e_per_donor_dollar 0.00382 | Replace with the placeholder {{row:tco2e_per_donor_dollar}} ("averts about {{row:tco2e_per_donor_dollar}} tonnes of CO2e") and drop the dollars-a-tonne figure. | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
