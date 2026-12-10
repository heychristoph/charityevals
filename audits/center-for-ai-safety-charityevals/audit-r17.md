# Audit: center-for-ai-safety-charityevals, round 17 (re-verification of rule ai-harms-healthy-years)
Result: 0.004695 ced/$ = 4.695 years of healthy life per 1,000 dollars (range 0.1853 - 49.82 years per $1,000, 0% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: pass
Model-sha: ac96b51b922a8044472d836d636e3dfc8d0b43eaa4a1eda9b823a24b802f1ebd
Rules: 0.15.2
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/center-for-ai-safety-charityevals.json writeups/center-for-ai-safety-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 16 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | writeup/model | speedup_base_dollars | Base is cost_total, while ai_cost_share (about 0.9) leaves out the 9.6% field-building spend; a mixed model reads as cost_total * ai_cost_share. The field-building (textbook, workshops) is not a capabilities push. | Optional: cost_total * ai_cost_share; harm falls about 10%. | about 10% of the harm |
| 2 | low | writeup/model | capabilities_dollars_per_dollar | Typed 1 (0.1-20). The explainer argues from alignment techniques only; Humanity's Last Exam, a capabilities benchmark labs report and race on (the write-up says so), is the evals kind (2, 0.2-30). The blend is about 1-2, so 1 is at the low side but not clearly wrong. | Add the benchmark argument to the explainer, or type 1.5 (0.1-25). | harm up about 50% if 1.5 |
| 3 | low | writeup/model | writeup | No sentence says the AI speed-up is counted as a harm in healthy years (the old -5% share was never described either). | Add one sentence to the harms paragraph. | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: Blend of alignment research and capability benchmarks (HLE).
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (4 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
