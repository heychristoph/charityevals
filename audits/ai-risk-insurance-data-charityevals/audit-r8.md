# Audit: ai-risk-insurance-data-charityevals, round 8 (re-verification of rule ai-harms-healthy-years)
Result: -9.052e-5 ced/$ = -0.09052 years of healthy life per 1,000 dollars (range -0.2338 - 0.000 years per $1,000, 96% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: pass
Model-sha: b98c47d90a21c45cd4f24e9327fff6cabfce41c492e1ffcad963ba4870d45f50
Rules: 0.15.2
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-risk-insurance-data-charityevals.json writeups/ai-risk-insurance-data-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 7 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | writeup/model | capabilities_dollars_per_dollar | Typed 3 (0.3-30), ten times the liability mandate (0.3) and three times the same-mechanism agent-reputation-layer (1). The explainer is the shared "makes AI insurable or trustworthy" one; it does not say why data collection is ten times a policy dollar. It drives the result to -0.09 (every draw but a few at or below zero). | Not clearly wrong. If kept, add one sentence on why; a case for 1 (0.1-10) like agent-reputation-layer would move the headline from about -0.09 to about -0.03. | result sign unchanged |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: Mechanism plausible (data lowers a barrier to deploying agents) but the best guess is the highest of the AI ideas.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
