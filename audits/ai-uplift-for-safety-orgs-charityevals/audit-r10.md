# Audit: ai-uplift-for-safety-orgs-charityevals, round 10 (re-verification of rule ai-harms-healthy-years)
Result: 2.719e-4 ced/$ = 0.2719 years of healthy life per 1,000 dollars (range -0.1373 - 5.952 years per $1,000, 57% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: pass
Model-sha: 7ed0c50f868912406aba486a09f7c57016ceb50914808a11311605ec58f0d6b7
Rules: 0.15.2
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-uplift-for-safety-orgs-charityevals.json writeups/ai-uplift-for-safety-orgs-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 9 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | writeup/model | capabilities_dollars_per_dollar | Uses the shared monitoring figure (0.2); the explainer is the shared one about incident monitoring and does not describe an AI coach built on a frontier model for safety staff. The figure is plausible (the product uses models, it does not train them). | Optionally type a one-line reason in the model; no value change. | none |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: 0.2 (0.01-3) fits.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (0 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
