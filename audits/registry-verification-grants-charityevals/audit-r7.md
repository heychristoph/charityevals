# Audit: registry-verification-grants-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: -0.03083 years of healthy life per $1,000 (before -0.02894, -6.5%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (-0.02894 -> -0.03083).
Verdict: fail
Model-sha: 48c8749719dbb790c4c52c37c47c36db93643ae2c9d8d4f3f4f40fca35229a41
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 6), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 6.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium | text | model summary (line 17) | Still says "Staff who go on to other AI-safety work are counted by the site's family rule, at a small cap." The route is left out. | Delete the sentence or replace it with "The later careers of the charity's own staff are not counted (owner decision)." | open |
| 2 | low (note) | text | routes shares | Modelled route shares not renormalised (sum 54.5% after the 23% route went to 0). | Optional: rescale. | note |

## Checks
- Model diff since 0ef6b27d: Removed 12 rows (fb_staff_*, alumni_dalys_before_adj, alumni_adj, alumni_cap_share, alumni_value); outcome_total is value_before_alumni + speedup_dalys. No other value changed.
- Headline from `npx tsx scripts/audit-model.ts registry-verification-grants-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted except the finding above.
