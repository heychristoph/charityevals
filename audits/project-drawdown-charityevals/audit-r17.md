# Audit: project-drawdown-charityevals, round 17 (verification of rule reform-speedup)
Result: 0.001867 years of healthy life per 1,000 dollars (main 0.00192, -2.8%; 0.002514 tonnes of CO2e per donor dollar; range 2.303e-4 - 0.01227).
Verdict: fail
Model-sha: 136a28b62112cd391c2d917aa1b01471ce6e7993f157a683d216a847fe54e435
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.climate_policy`; no other change (the row explainer was not reworded). The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r16): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: this model values information that changed companies', investors' and households' budgets and habits (its own explainer: "our judgment that a changed budget, a fund's strategy or a household's habit lasts like a won reform"); no reform is won. docs/normalization.md 2.9: a model whose years are not a won reform (field building, giving, research) reads `other` until it has its own figure. The explainer also still says "the shared years a won reform counts". Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wrong kind | `years_of_impact` | Reads `climate_policy` (4, 1 to 10) for changed corporate and investor choices and household habits, which are not a won reform. | Row explainer; normalization.md 2.9 | Read `@reform_speedup.other` (5, 1 to 12) and reword the explainer: "Our judgment that a changed budget, fund strategy or household habit lasts like a won reform, so it reads the fallback figure `other` (docs/normalization.md 2.9)". | about +2% (years 5 instead of 4 on the three non-funder branches) |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
