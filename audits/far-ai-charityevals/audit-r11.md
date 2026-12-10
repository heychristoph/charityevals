# Audit: far-ai-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.5166 years of healthy life per $1,000 (before 0.6773, -24%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (0.6773 -> 0.5166).
Verdict: pass
Model-sha: 5b2f80177676f55b66036b0beea0a1d9f74bd28392e1f76a5f9f1782c9a0f9e7
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 10), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 10.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| - | none | - | - | No high or medium finding. | - | - |

## Checks
- Model diff since 0ef6b27d: Removed 18 rows (fb_staff_*, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share); outcome_total is outcome_before_alumni + speedup_dalys. Participants branch rows (fb_people 0, fb_share_working, fb_work_dollars, fb_credit_share) unchanged.
- Headline from `npx tsx scripts/audit-model.ts far-ai-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
