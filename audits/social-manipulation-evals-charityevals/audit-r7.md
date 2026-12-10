# Audit: social-manipulation-evals-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -0.01428 years of healthy life per $1,000 (range -0.03756 to 3.779e-4, 82% of draws at or below zero); unchanged from round 6 (model numbers unchanged).
Verdict: fail
Model-sha: 8ba4d572764d0b39167e4a9056e8735e3876221866bf6ba079e58d7d83a9f948
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/social-manipulation-evals-charityevals.json writeups/social-manipulation-evals-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 6 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 6) | write-up | social-manipulation-evals-charityevals | Line 5 "of it" applied the share to the negative headline | Resolved: "of the good before the speed-up harm", plus the sentence that the capabilities harm outweighs the good so the headline is below zero. | text only |
| 2a | medium (round 6) | write-up | social-manipulation-evals-charityevals | Line 67 persuasion harm described as a -6% catch-all share | Resolved: now "its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ per $". | text only |
| 2b | medium (round 6), NOT resolved | write-up | social-manipulation-evals-charityevals | Line 63 "Harm: a good score used as a safety stamp ... -3%" still in the catch-all, and `unmodelled_benefits_adj` still carries the same -3% (its explainer: "a good score used as a safety stamp to market a companion app, about -3%") while `safety_washing_share` (-5%, safety_washing_share_audits) prices the same mechanism: counted twice. Line 113 still lists "a safety stamp" in the catch-all shares. | Remove the safety-stamp -3% from unmodelled_benefits_adj (best -0.08 to -0.05; explainer text) and change line 63 to point to {{row:safety_washing_share}} (line 113 likewise), or state in the explainer that the two are separate mechanisms. About +3% of the value before alumni. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Model diff since round 6 is the ai-cut-wording explainer only; no number changed.
- Placeholders all name existing rows.
- The edits for finding 1 and 2a introduced nothing new that is false.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).
