# Audit: union-of-concerned-scientists-charityevals-climate, round 11 (verification of rule reform-speedup)
Result: 6.439e-4 years of healthy life per 1,000 dollars (main 7.896e-4, -18%; 0.001314 tonnes of CO2e per donor dollar; range 8.17e-5 - 0.004032).
Verdict: fail
Model-sha: 6faca6e9dcdaa24037ea23edb91dc85929c75f0c05a53f2a37c4b192a2698883
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.climate_policy`; `ira_credit_years_counted` = `min(@reform_speedup.climate_policy, @climate.ira_home_credits_years)` (still 3). The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r10): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the IRA, EPA rules, ACC II, cap-and-invest: climate_policy right. Composition: the act is still about three fifths of the gross tonnes (58.5%) and the money's cost about 4.8% of their worth, as quoted. Quoted figure not updated: the summary's "averts about 0.0051 tonnes of CO2e (about $200 a tonne)" is the gross tonnes per dollar before the rule (0.00513); at HEAD it is 0.00418, about $240 a tonne. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | `summary` | "a dollar given averts about 0.0051 tonnes of CO2e (about $200 a tonne)" is the pre-rule gross figure. | (outcome_total 1.306e5 - tco2e_from_uov -6517) / 3.282e7 = 0.00418 | Write "about 0.0042 tonnes of CO2e (about $240 a tonne)". | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
