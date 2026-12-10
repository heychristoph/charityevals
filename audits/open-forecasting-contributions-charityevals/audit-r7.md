# Audit: open-forecasting-contributions-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 0.1167 years of healthy life per $1,000 (before 0.1551, -25%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (0.1551 -> 0.1167).
Verdict: pass
Model-sha: e7d586023a39394937a4e4e1034677a9ff132eb86dac191ee4aa650da28f6cfa
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 6), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 6.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | low (note) | text | routes shares | Modelled route shares not renormalised (46.8%, 23.4%, 1.6% now sum to 72%). | Optional: rescale. | note |

## Checks
- Model diff since 0ef6b27d: Removed 15 rows (fb_staff_*, alumni_adj, alumni_cap_share, fb_staff_value_uncapped, alumni_value); outcome_total is outcome_without_alumni + speedup_dalys. No other value changed.
- Headline from `npx tsx scripts/audit-model.ts open-forecasting-contributions-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.
