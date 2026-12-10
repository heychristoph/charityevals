# Audit: longview-philanthropy-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: 0.386 years of healthy life per 1,000 dollars (before the rule: 0.4499, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.386).
Verdict: pass (0 high, 0 medium)
Model-sha: a22b2ca849b97bd54f2a0a46fe6896f0cd313b97e8f2d8a92aa25ae53489d488
Rules: 0.16.0
Scope: only the shared facts and rows the model reads moved (rule no-staff-alumni via other models' rows); the model file itself has no change since the last round; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | | | |

Checks:
- Diff: No row or top-level field of the model changed since the round's commit (structural diff by row id).
- Headline: `npx tsx scripts/audit-model.ts longview-philanthropy-charityevals` gives 0.386, the inventory's "after" figure.
- Text: model text and write-up no longer describe the staff-alumni route as counted; no cap or alumni percentage typed in the model; placeholders all name existing rows.

(Renumbered from round 9 when merging main's rule reform-speedup, whose rounds 9-9 came first.)
