# Audit: securebio-charityevals, round 15 (scoped verification of rule no-staff-alumni)
Result: 2.177 years of healthy life per $1,000 (before 2.831, -23%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (2.831 -> 2.177).
Verdict: pass
Model-sha: 097b9f9fd839e51cde619d8eea52b44086bd904e8452ca00260f05ec85820cf1
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 14), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 14.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | low (note) | text | writeup, Long-run figure | "rises to about 21" was rescaled from 27 by the headline ratio (2.177/2.831), consistent; not recomputed with the Long-run set. | None. | note |

## Checks
- Model diff since 0ef6b27d: Removed 18 rows (fb_staff_*, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share); outcome_total is outcome_before_alumni + speedup_dalys. Participants branch rows unchanged.
- Headline from `npx tsx scripts/audit-model.ts securebio-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.
