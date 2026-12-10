# Audit: pauseai-global-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.04609 years of healthy life per $1,000 (before the rule 0.0577, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 23baeb0bde65a3182c75368ae194399501605297ffdce7790135f9c0e0fecc0c
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r7)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | routes shares | Typed route shares (0.201, 0.169, 0.322) were sized with the staff route (0.195) in the total and not rescaled; the write-up text "about two fifths" for chapter-building is a rough figure. | Relabel or rescale. |

## Checks
- Rows removed: the 18 staff-alumni rows; outcome_total = outcome_before_alumni + speedup_dalys; labels reworded. The chapter-building participants branch (fb_people, fb_share_working, fb_work_dollars, fb_wait_discount, fb_credit_share) is intact. Route for staff share 0, left-out; table row, alumni paragraph and "shares are of the result before" sentence replaced.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (0.04609).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
