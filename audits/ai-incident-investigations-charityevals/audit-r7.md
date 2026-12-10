# Audit: ai-incident-investigations-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: 4.297e-4 ced/$ = 0.4297 years of healthy life per 1,000 dollars (range 0.000 - 4.779 years per $1,000, 24% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: 810db5239df07dcf439825704e889b8ce62d597b7d454b90143d08bbd5c6bacc
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-incident-investigations-charityevals.json writeups/ai-incident-investigations-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 6 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup line 56 | Typed "(0.249 to 0.323 years of healthy life per $1,000)" is the old result; the headline is now 0.4297. | Line 56: replace the typed range with {{result}} or recompute from the current rows. | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: monitoring (0.2, 0.01-3) fits an investigator whose reports of agent feats could feed the race only a little.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (11 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
