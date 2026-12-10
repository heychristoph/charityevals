# Audit: council-on-strategic-risks-charityevals, round 15 (scoped verification of rule no-staff-alumni)
Result: 7.925 years of healthy life per $1,000 (before the rule 8.849, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 111d796fcc8c7aa0dd4df5b77c793812c2c905a30a67624ff33db217b32e11e1
Rules: 0.16.0
Scope: the model's diff since its latest round (027fa773 (r14)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| - | - | - | No open high or medium | - |

## Checks
- Rows removed: the 18 staff-alumni rows; outcome_total = outcome_before_alumni; label and explainer reworded. The fellowships branch (fb_people, fb_work_dollars, fb_share_working, fb_cost and the rest) is intact. Summary names the rule. Write-up typed numbers checked against the engine: nuclear cut 3.916 to 48.02 (text 3.9 to 48), bio split 8.434 / 7.247 (8.4 to 7.3), fellows share 4.140 to 16.036 (4.1 to 16.0); fellowships 68% (10% x 54.07 + 0 = 5.41 of 7.925); the 24% and 8% branch shares are unchanged since the removed route was additive.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (7.925).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.
