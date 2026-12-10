# Audit: mats-charityevals, round 14 (scoped verification of rule no-staff-alumni)
Result: 3.647 years of healthy life per $1,000 (before the rule 3.693, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 08798f342cc4058210ecd2d1e3afe0a2260c665a41eab8a25df25344ada61874
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r13, re-stamped for talent-to-labs, ignored)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| - | - | - | No open high or medium | - |

## Checks
- Rows removed: the 18 staff-alumni rows; outcome_total = outcome_before_alumni + speedup_dalys; label and explainer reworded. The scholars branch (fb_people, fb_share_working, fb_work_dollars, the extension branch) is untouched; remaining "alumni" in text means MATS scholars. Write-up: staff-alumni paragraphs and the "shares are of the result before" sentence removed; no typed result or sensitivity number depended on the route.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (3.647).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.
