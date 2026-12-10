# Audit: robot-ai-safety-evaluations-charityevals, round 6 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.01686 years of healthy life per $1,000 (range -1.679 to 0.4240, 63% of draws at or below zero); unchanged from round 5 (model numbers unchanged).
Verdict: pass
Model-sha: 54f64bb75a8a109929bf3d08c7e1993ad0f2bac01c192b180b656d96d31cf730
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/robot-ai-safety-evaluations-charityevals.json writeups/robot-ai-safety-evaluations-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 5 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 5) | write-up | robot-ai-safety-evaluations-charityevals | Safety-washing attributed to the capabilities row; line 42 and 97 stale | Resolved: line 70 splits benchmark-chasing ({{row:capabilities_dollars_per_dollar}}, healthy years) from safety-washing ({{row:safety_washing_share}}); the table has both rows; the smaller-routes line now says "safety-washing in its share ... jailbreaks in the hazard share". | text only |
| 2 | low (round 5) | write-up | robot-ai-safety-evaluations-charityevals | +1,262% | Fixed: +1,237% in all three places. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders all name existing rows (safety_washing_share exists in the model).
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
