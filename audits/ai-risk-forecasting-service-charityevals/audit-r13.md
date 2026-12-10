# Audit: ai-risk-forecasting-service-charityevals, round 13 (re-verification of rule ai-harms-healthy-years)
Result: 4.655e-4 ced/$ = 0.4655 years of healthy life per 1,000 dollars (range 0.000 - 5.151 years per $1,000, 26% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: f3006a615e9225cef4f05d3646046969d30b6f33202b038a8eabe0863adb4daf
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-risk-forecasting-service-charityevals.json writeups/ai-risk-forecasting-service-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 12 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup line 116 (and line 5) | Typed "The branch is about 59% of the result ... Without it the result is about 0.15 years per $1,000" is from the old 0.3628. The headline is now 0.4655, so without the funders branch it is about 0.19. The shares on line 5 and the table (three fifths, a quarter, 8%, 6%) were not re-derived after the cut changed. | Line 116: "Without it the result is about 0.19 years per $1,000" (recompute exactly from the branch rows) and recheck the shares on lines 5 and 58. | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: policy (0.3, 0.02-3) fits forecasting and policy research that tells decision-makers AI is coming.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
