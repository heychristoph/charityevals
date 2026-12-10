# Audit: state-of-ai-risk-report-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 2.508 years of healthy life per $1,000 (before the rule 3.263, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: d54376238bff888d109b9d40b55a9403e5d2aa9c94db4d35c0d37abab77cc89a
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r6)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | routes shares | Typed route shares were sized with the staff route (0.231) in the total and not rescaled. | Relabel or rescale. |

## Checks
- Rows removed: the 16 staff-alumni rows; outcome_total = outcome_without_alumni + speedup_dalys; staff_work_year_cost kept, explainer says not used in the result; labels reworded. Route share 0 left-out with the owner-decision note; gaps row added; write-up table row, alumni bullet, cap sentences and the "counted by the staff-alumni rule" line replaced.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (2.508).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.
