# Audit: ai-adoption-benchmark-charityevals, round 10 (re-verification of rule ai-harms-healthy-years)
Result: -6.933e-5 ced/$ = -0.06933 years of healthy life per 1,000 dollars (range -0.1681 - 2.586e-6 years per $1,000, 95% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: 9cad2b4b9ce2faf9c2ff0a8936f0fa61037de0a0e34f8274ea3ccb71d1aa32bb
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-adoption-benchmark-charityevals.json writeups/ai-adoption-benchmark-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 9 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup line 50 | The idea-comparison table still gives the harm as "-12%" (the old speedup_harm_share best guess, now removed) for "a public map of the work left to automate speeds up AI companies". | Line 50: replace "-12%" with "{{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years". | text only |
| 2 | low | writeup/model | writeup line 110 | "The harms (speed-up, privacy, information for attackers): judged shares of the value, not modelled chains" is no longer true of the speed-up, which is now a modelled chain in healthy years. | Line 110: "The harms (privacy, information for attackers): judged shares of the value, not modelled chains; the speed-up is a modelled chain (capabilities_dollars_per_dollar to speedup_dalys)." | text only |
| 3 | low | writeup/model | speedup_base_dollars | Base is cost_total * scale_share_if_running although lab_cost_share (30-70%) of the work is the labour branch. Defensible (one index, one capabilities scoreboard), but the brief reads mixed models as cost_total * ai_cost_share. | Keep, or multiply by ai_cost_share; the latter would cut the harm by about half at the best guess. | harm roughly halves if changed |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: capability_evals (2, 0.2-30) is the right kind: an index of how much of real work AI can do is a scoreboard and a target list.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
