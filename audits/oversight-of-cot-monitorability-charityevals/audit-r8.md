# Audit: oversight-of-cot-monitorability-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -0.003787 years of healthy life per $1,000 (range -0.007778 to 9.945e-4, 62% of draws at or below zero); unchanged from round 7 (model numbers unchanged).
Verdict: pass
Model-sha: 0d046566a137130f0936f9fc53c9e5cf0616d6b92c60d70490238f3d627e9c99
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/oversight-of-cot-monitorability-charityevals.json writeups/oversight-of-cot-monitorability-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 7) | write-up | oversight-of-cot-monitorability-charityevals | Table row described the removed speed-up share | Resolved: now "its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $ | not a share of value". | text only |
| 2 | medium (round 7) | write-up | oversight-of-cot-monitorability-charityevals | Write-up never said the result is below zero | Resolved: intro says it, and a "The sign" bullet under the biggest uncertainties (62% of draws). | text only |
| 3-4 | low (round 7) | write-up | oversight-of-cot-monitorability-charityevals | Double count of false reassurance; +267% | Low 4 fixed (+279% everywhere); low 3 not fixed, a note only. Effect line also says the backfire step is left out, and the safety-washing share is listed. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders all name existing rows.
- New "+279%" matches the round 7 model value.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).
