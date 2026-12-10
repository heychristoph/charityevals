# Audit: consultants-for-impact-charityevals, round 6 (scoped verification of rule no-staff-alumni)
Result: 1.104 years of healthy life per $1,000 (before 1.157, -4.6%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (1.157 -> 1.104).
Verdict: pass
Model-sha: f07100a5863a0b210fbd11b0579005ff078d19049be57089f4eaa664eec999cb
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 3bab3879 (round 5), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 5.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| - | none | - | - | No high or medium finding. | - | - |

## Checks
- Model diff since 3bab3879: No change to the model JSON or write-up since round 5. It moved because the destination values it reads (#cause:ai, #cause:biosecurity, #cause:nuclear) moved with the models that dropped the route; the only repo change it sees is the removal of unread shared facts in facts/catastrophe.json.
- Headline from `npx tsx scripts/audit-model.ts consultants-for-impact-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.
