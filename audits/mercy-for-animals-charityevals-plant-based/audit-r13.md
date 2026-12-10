# Audit: mercy-for-animals-charityevals-plant-based, round 13 (verification of rule reform-speedup)
Result: 2.034e-4 years of healthy life per 1,000 dollars (main 2.424e-4, -16%; range 5.2e-5 - 8.2e-4, 0% at or below zero).
Verdict: fail
Model-sha: ef38ff31ccec4e3909d2ddc680bfc7884b0bad04053d49d97b1b381c3c094869
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.15.0 and 0.15.1): `years_of_impact` -> `@reform_speedup.institutional_food`; two explainers reworded ("slider's"); the model's own pointer text changed. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r12): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: government food contracts, Guest Services' menu pledge, school meals: institutional_food is right (the milk branch keeps its own `milk_years`). Result composition in the write-up still matches (health 6.1%, species 7.0%, institutions' savings 25% of the result at HEAD). Missed by the rule: the stand-in `mix_meal_years` for the meals' years is still the old default 5 (1 to 20) and its explainer and the land-use-share explainer still call the years "the site's years-a-win-counts slider". Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | `mix_meal_years` and the `luc_share_of_tonnes` explainer | The weight for the land-use share uses a typed 5 (1 to 20) as the meals' years, but the meals now read `@reform_speedup.institutional_food` (4, 2 to 8); the row explainers still say "the site's years-a-win-counts slider" and "Moving the slider changes the meals' tonnes", which no longer exists. | `mix_meal_years` value {low 1, best 5, high 20}; explainer text of `mix_meal_years` and `luc_share_of_tonnes` | Set `mix_meal_years` to {low 2, best 4, high 8} (the fact's figures) and reword both explainers: the meals' years are `@reform_speedup.institutional_food`, typed here as a fixed figure because a conversion row may not read a fact. | under 1% of the climate part |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
