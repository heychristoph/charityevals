# Audit: high-impact-professionals-charityevals, round 5 (scoped verification of rule no-staff-alumni)
Result: 2.842 years of healthy life per $1,000 (before 2.898, -1.9%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (2.898 -> 2.842).
Verdict: pass
Model-sha: 64ba3750fb3b2297703ba9481870f8013b667eb0ee17ae424d2ff3f6a4b2e10e
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 5d8d9dd6 (round 4), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 4.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| - | none | - | - | No high or medium finding. | - | - |

## Checks
- Model diff since 5d8d9dd6: No change to the model JSON or write-up since round 4; it moved only through the destination values it reads (#cause:*, GiveWell and ACE results of models that moved).
- Headline from `npx tsx scripts/audit-model.ts high-impact-professionals-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.
