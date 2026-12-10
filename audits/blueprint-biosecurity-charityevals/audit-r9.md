# Audit: blueprint-biosecurity-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 1.385 years of healthy life per $1,000 (before the rule 1.8, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 09a81c99b838874c56fe258c1fe75ff17b4b1a0aaa730b191c01583fd8dc4877
Rules: 0.16.0
Scope: the model's diff since its latest round (027fa773 (r8)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| - | - | - | No open high or medium | - |

## Checks
- Rows removed: the 18 staff-alumni rows (fb_staff_*, fb_years_until_effect, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share); outcome_total = outcome_before_alumni; label and explainer reworded. Nothing else changed in the model. Write-up: staff-alumni paragraph replaced by one sentence, "shares are of the result before the alumni route" sentence removed, 4 typed sensitivities rewritten and checked (long-run 25.04, 8% 1.196, years counted 0.2991 to 4.227, extinction cut 0.7696 to 7.535, next dollar 0.5052 to 2.956: all match).
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (1.385).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.
