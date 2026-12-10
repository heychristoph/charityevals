# Audit: ai-character-evaluator-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: -5.152e-6 ced/$ = -0.005152 years of healthy life per 1,000 dollars (range -0.7606 - 0.9747 years per $1,000, 51% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: e5044182815fc7f4059fd4d31c420edc344a6897a47b35cbb2cc418f464f02c3
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-character-evaluator-charityevals.json writeups/ai-character-evaluator-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 5 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup line 75 | Typed headline range "(0.0079 to 0.0103 years of healthy life per $1,000)" and "adds about 30% to the result" are the old values; the result is now -0.005152. | Line 75: replace the typed range with {{result}} and drop or recompute "about 30%" (the cap is on the value without the route, which is now smaller or negative). | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: safety_evals (0.5, 0.05-8) fits an evaluator of model character that developers use to fix products, with safety_washing_share_audits (-5%) applied.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
