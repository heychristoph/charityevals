# Audit: ai-company-ratings-agency-charityevals, round 6 (re-verification of rule ai-harms-healthy-years)
Result: 1.943e-4 ced/$ = 0.1943 years of healthy life per 1,000 dollars (range -0.1477 - 7.829 years per $1,000, 26% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: 7a00db5f9434d33c69f975c478609c674946fce381dff61edc5e4b449f92f8ac
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-company-ratings-agency-charityevals.json writeups/ai-company-ratings-agency-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 5 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup line 71 | Typed "(0.124 to 0.161 years of healthy life per $1,000)" for the alumni route is the old result; the headline is now 0.1943. | Line 71: replace the typed range with {{result}} or recompute from the current rows. | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: Typed 0.3 (0.02-5) judgment, near the policy figure (0.3, 0.02-3) with a higher tail for ratings that companies chase; reasonable. safety_washing_share_audits applied.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
