# Audit: ai-liability-insurance-mandate-charityevals, round 5 (re-verification of rule ai-harms-healthy-years)
Result: 1.243e-5 ced/$ = 0.01243 years of healthy life per 1,000 dollars (range -0.4989 - 0.3475 years per $1,000, 91% of draws at or below zero); moved by the rule from the value in inventory/rule-changes/ai-harms-healthy-years.md (before, after as in its table).
Verdict: pass
Model-sha: 096c3995bc5b447c0c4ebdb58cf8af08c1c5f2d778c30a1955e81f363ef5bea6
Rules: 0.15.2
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/ai-liability-insurance-mandate-charityevals.json writeups/ai-liability-insurance-mandate-charityevals.md`): the speedup block, outcome_total, safety-washing where present, removal of speedup_harm_share, the capabilities_dollars_per_dollar figure, and whether the write-up still reads true.
Previous round: round 3 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | writeup/model | audit-model far-below | audit-model prints one medium (0.0124 is 0.0256x the median of ranked catastrophic-risk models). Not caused by this rule (earlier 0.01757, round 2 accepted the same flag for a typed policy-win idea with a small effect and a missing-data discount). | None. | none |

## Checks
- Rule applied as written: capabilities_dollars_per_dollar, speedup_base_dollars, speedup_safety_dollars_lost, speedup_deaths_per_million, speedup_future_per_million, speedup_deaths_added, speedup_future_lost, speedup_future_animal, speedup_uov, speedup_dalys_from_uov and speedup_dalys are present and identical in formula to the template (checked mechanically against the other 15 models); `+ speedup_dalys` is in outcome_total; the cut rows come from the shared catastrophe facts; no other row changed (row-level diff against 61efceb0: only the speedup rows, outcome_total/value_before_alumni, safety_washing_share where used, and the removed speedup_harm_share).
- Base and success step: see the speedup_base_dollars row in the model; ideas use cost_total * scale_share_if_running and success_adj in speedup_dalys; charities use their spending and no success_adj.
- Plausibility of capabilities_dollars_per_dollar: policy (0.3, 0.02-3) fits: the work argues for a liability regime; moral hazard and cheaper cover are the push.
- Write-up: no 0.772 and no claim that the result cannot be negative (grep); the findings above list stale text where found.
- audit-model: exit 0, no high (1 findings, lows and at most the far-below medium noted above); audit-receipt Model-sha as above.

## Drivers
The capabilities investment a dollar of the work is worth (capabilities_dollars_per_dollar), ai_safety_effort_per_year over ai_capabilities_investment_per_year, speedup_preparation_multiplier, and the shared AI cut per million.

Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

(Numbered 4 on its branch; renumbered at merge.)
