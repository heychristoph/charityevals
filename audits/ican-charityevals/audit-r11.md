# Audit: ican-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 2.213 years of healthy life per $1,000 (before the rule 2.876, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 7e5c0d03a81406f456803fce498a3ff721a4e6bbd27a20bd189a794ea64c1cae
Rules: 0.16.0
Scope: the model's diff since its latest round (027fa773 (r9)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| - | - | - | No open high or medium | - |

## Checks
- Rows removed: the 18 staff-alumni rows; outcome_total = outcome_before_alumni; label and explainer reworded. Nothing else changed. Write-up: alumni paragraphs and "shares are of the result before the alumni route" removed; typed numbers re-checked against the engine: long-run 8.624 (text 8.6), nuclear cut 0.3911 to 20.43 (0.39 to 20), treaty 1.493 to 9.412 (1.5 to 9.4), campaign 1.035 to 5.509 (1.0 to 5.5).
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (2.213).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

(Renumbered from round 10 when merging main's rule reform-speedup, whose rounds 10-10 came first.)
