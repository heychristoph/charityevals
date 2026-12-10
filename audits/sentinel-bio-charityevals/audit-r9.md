# Audit: sentinel-bio-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 1.846 years of healthy life per 1,000 dollars (before the rule: 1.946, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 1.846).
Verdict: pass (0 high, 0 medium)
Model-sha: 432089494e3e6ffaacac0d49c4a9fcf02457c3312848a5b685c8e61ae4a492ff
Rules: 0.16.0
Scope: only the shared facts and rows the model reads moved (rule no-staff-alumni via other models' rows); the model file itself has no change since the last round; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | | | |

Checks:
- Diff: No row or top-level field of the model changed since the round's commit (structural diff by row id).
- Headline: `npx tsx scripts/audit-model.ts sentinel-bio-charityevals` gives 1.846, the inventory's "after" figure.
- Text: model text and write-up no longer describe the staff-alumni route as counted; no cap or alumni percentage typed in the model; placeholders all name existing rows.
