# Audit: terrapraxis-charityevals, round 10 (verification of rule reform-speedup)
Result: 0.001404 years of healthy life per 1,000 dollars (main 0.001765, -20%; range 7.336e-5 - 0.01181).
Verdict: fail
Model-sha: aaa37d24928a4a3a01821a2b6f190ff27d3a2e3ec986c77b0abaa71aad357ab6
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.climate_policy`; one explainer reworded. `pathway_middle_year` still reads 2040 ("about 2040" in the text stays right). The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r9): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the row counts how many years sooner advanced nuclear is deployed (its explainer: "speeding a technology brings its tonnes forward"; the write-up: "TerraPraxis doesn't campaign for laws"). No won reform is credited, and climate_policy's evidence (carbon pricing, renewable standards) is not about technology deployment; a judgment call for the owner. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | wrong kind | `years_of_impact` | Reads `climate_policy` (4) although the credited quantity is a technology's deployment brought forward, not a won reform. | Row explainer; write-up | Read `@reform_speedup.other` (5, 1 to 12) and reword the explainer ("deployment brought forward by the shared fallback figure; no reform is won"). If the owner holds the COP28 pledge yardstick to be a won climate policy, close as a note. | about +25% |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
