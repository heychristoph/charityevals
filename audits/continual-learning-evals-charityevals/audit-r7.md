# Audit: continual-learning-evals-charityevals, round 7 (re-verification of rule ai-harms-healthy-years)
Result: -3.283e-5 ced/$ = -0.03283 years of healthy life per 1,000 dollars (range -0.08699 - 0.006287 years per $1,000, 72% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: fail
Model-sha: 8769bcfb5174738e673b3b474c727d0ec752e76732c16473478abe1a3cbfcd65
Rules: 0.15.1
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/continual-learning-evals-charityevals.json writeups/continual-learning-evals-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 6 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup lines 44 and 121 | Line 44 (comparison table): "Speed-up: tools that make learning after release look safe | in a catch-all | 1% | in the speed-up share" and line 121: "Harms: speed-up and attack recipes, in the harm shares" describe the old speedup_harm_share (4%), now removed. | Line 44: "modelled: {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years". Line 121: "Harms: attack recipes, in the harm share; the speed-up is a modelled chain in healthy years." | text only |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: capability_evals (2, 0.2-30) is right: suites that measure what models do after release are scoreboards; safety_washing_share_research applied.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.
