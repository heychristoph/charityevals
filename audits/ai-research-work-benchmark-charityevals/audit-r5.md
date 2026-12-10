# Audit: ai-research-work-benchmark-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: -1.011e-4 ced/$ = -0.1011 years of healthy life per 1,000 dollars (range -0.1092 - 4.277e-5 years per $1,000, 94% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: 7b65b2b72fd59b8d768cf0e9d994d91f03adb0fc61dec83daf1aecc99d428bec
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-research-work-benchmark-charityevals.json writeups/ai-research-work-benchmark-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 4 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup lines 20 and 125 | Line 20 (comparison table) still says "(down to -45%)" for this version and "-12% (down to -35%)" for the all-occupations version: the old speedup_harm_share ranges. Line 125 says the speed-up is a "judged share of the value, not a modelled chain". | Line 20: this version "{{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years (0.3 to 40)"; all-occupations "2 (0.2 to 30), counted in healthy years". Line 125: take "speed-up" out of the judged-share list. | text only |
| 2 | low | writeup/model | speedup_base_dollars | As the all-occupations idea: base ignores lab_cost_share (5-40%). | Keep or multiply by ai_cost_share. | small |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: Typed 3 (0.3-40) above capability_evals (2): an index weighted to AI research work is closer to a target list for automating AI R&D; fine.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
