# Audit: animal-charity-evaluators-charityevals, round 12 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 6.855e-5 uov/$ = 0.001342 years of healthy life per 1,000 dollars (range 4.178e-4 to 0.004544, 0% of draws at or below zero; round 11: 0.0001617 before the later rules; after sads-v2 0.005445). Composition: a mover model (money moved to its eight Recommended Charities at the fund's split, plus Movement Grants at their average); The Humane League is now read at our own models, which takes the headline from 0.005445 to 0.001342 (-75%).
Verdict: fail
Model-sha: c0db476a4b2f7f715022f081f79c92cb826d8e0a46e922bc72ad37a702ac439c
Rules: 0.11.1
Scope: rules sads-v2 (0.005076 to 0.005445, +7.3%) and broiler-breeders (0.00134 to 0.001342, +0.22%) and the owner's change of 9 Dec 2026 (commit 09f923f5: `#ace:the-humane-league` replaced by `#charityevals:the-humane-league` in `moved_dollar_value`, with the summary, row explainer and write-up line changed). `git diff 6ca6ece6..HEAD`: three model hunks (summary, formula, explainer) and one write-up line.
Preflight: one blocking line, `gaps` (no gaps list), the same on main (not introduced); low: simulation out of date. audit-model: 0 findings.
Previous round: round 11 passed (no open high or medium).

Checks:
- sads-v2 and broiler-breeders: the destinations' values rose with the portfolio as the inventory shows; +7.3% and +0.22%.
- The owner change: the formula reads `#charityevals:the-humane-league` (the aggregate of the three THL models, about 0.0035) in place of ACE's import (0.0805), weighted by the fund's split exactly as before, so the headline falls x0.25. The direction is the decision's. The summary and the explainer of `moved_dollar_value` say so.
- No model-own SADs constant, meal or slider figure is typed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | Medium | Text | writeups/animal-charity-evaluators-charityevals.md line 19 | The write-up still says "Those figures are ACE's own evaluations, because that is what the rankings show, so this model is not an independent check of ACE's choices." Since the owner decision the biggest destination (The Humane League) is read at our own models, so the sentence is false for it; the summary and the row explainer were changed, the write-up's "How it is counted" paragraph was not. | Line 19 against the formula and the changed summary. | Replace "Those figures are ACE's own evaluations, because that is what the rankings show, so this model is not an independent check of ACE's choices." with "Those figures are ACE's own evaluations, except The Humane League's, which is read at our own models of it (owner decision, December 2026); so this model is not an independent check of ACE's choices." | none (text) |
| 2 | Low | Source | `moved_dollar_value` explainer | The explainer says ACE's import "credits it with 85-89% of every pledge it works on while other charities' models claim shares of the same hens". No row, fact or doc in the repo carries those two figures, so the sentence cannot be checked here. | grep of models/, facts/, docs/ finds no 85-89%. | Cite where the 85-89% is read (the ACE THL sheet's cell), or drop the figures: "credits it with most of every pledge it works on". | none |
| 3 | Low | Mechanical | audit-model | "Joint low-high (every input at its end at once): 4.043e-8 to -0.4212": the high end is negative, which the earlier rounds' range (3.6e-10 to 1.234) was not. The page's 5-95% range (4.178e-4 to 0.004544) is fine. | audit-model output. | Check the joint high with `resource_shares` and the THL aggregate's own negative branches; no fix to the model needed if it is the joint corner only. | none at defaults |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed. |

## Drivers
mobiliser_share, daly_per_sad, missing_data_discount, `@next_dollar.animal_charity_evaluators`, win_years_counted, chicken_vs_person. Round fails on finding 1 (medium, a one-sentence text fix).
