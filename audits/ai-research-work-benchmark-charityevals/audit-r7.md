# Audit: ai-research-work-benchmark-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: -0.103 years of healthy life per $1,000 (before the rule -0.1011, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 645edbdc135858475c92f4d0d4b33cb8a0462245813a925ae1bce29746db7115
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r6)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | routes shares | Typed rough route shares (e.g. 0.77) were not rescaled after the staff route (0.23) left; they read as shares of a result that included it. | Rescale or label them "of the result before 10 Dec 2026". |

## Checks
- Rows removed: the 16 staff-alumni rows (fb_staff_*, fb_years_until_effect, fb_wait_discount, alumni_adj, alumni_uncapped, alumni_cap_share, alumni_value, alumni_share, alumni_animal_harm); outcome_total = value_before_alumni + speedup_dalys; two labels/explainers reworded. No other row changed. An idea model with no programme of its own, so no participants branch to keep. Route "Staff who go on to other AI-safety jobs" is share 0, left-out, with the owner-decision note; summary and write-up say staff careers are not counted; the old 19% / cap table row and cap sentences are gone.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (-0.103).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
