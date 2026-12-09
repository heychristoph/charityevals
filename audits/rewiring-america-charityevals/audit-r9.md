# Audit: rewiring-america-charityevals, round 9 (verification of rule reform-speedup)
Result: 3.889e-4 years of healthy life per 1,000 dollars (main 4.293e-4, -9.4%; range 5.633e-5 - 0.002017, 2% at or below zero).
Verdict: fail
Model-sha: ea11dd75b0a7089f0b2abda2e00381951c6d416313d9ddd755f514811be6a07f
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.climate_policy`; `credit_years_counted` = `min(@reform_speedup.climate_policy, credit_years)` (still 3); one explainer reworded. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r8): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the Inflation Reduction Act: climate_policy right; the tools branch keeps its own `tools_years_brought_forward`. Because only the law branch changed, the composition moved: households' money (net gain and public money won) 31.6% -> 35.2% of the result, the tonnes 67.6% -> 64.0%, indoor air 0.8%. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | `summary` (and write-up line on the split) | The summary says the households' gain is "about a third of the result (32%), the tonnes the switches cut most of the rest (67%)"; at HEAD they are 35% and 64% (air about 1%). The write-up's "about two fifths ... about three fifths" does not match either. | tco2e_from_uov 1.371e4, tco2e_from_daly 317.5, outcome_total 3.895e4 | Summary: "(35%)" and "(64%)"; write-up: "about a third of the result" and "about two thirds". | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
