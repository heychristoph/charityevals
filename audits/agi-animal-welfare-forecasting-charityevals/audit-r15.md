# Audit: agi-animal-welfare-forecasting-charityevals, round 15 (scoped verification of rule no-staff-alumni)
Result: 0.0002793 years of healthy life per $1,000 (before the rule 0.0002617, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 6e4ee7e98f68a475f6dc9a6db27d0cbdb9b174a29b509204279516ab06e206b9
Rules: 0.16.0
Scope: the model's diff since its latest round (9fde95c3 (r13)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| - | - | - | No open high or medium | - |

## Checks
- No model or write-up change since r13 (git diff 9fde95c3..HEAD on the model and write-up is empty). The model has no staff-alumni rows; its +6.7% is from reading the moved catastrophic-risk models through outside_prior_value, outside_dollar_value, outside_money_value, ai_safety_dollar_value and the rows after them. Its own text on careers (gap "careers are left out", fb_people 0) already says staff careers are not counted, and no typed number in it quotes a figure that moved.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (0.0002793).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

(Renumbered from round 14 when merging main's rule reform-speedup, whose rounds 14-14 came first.)
