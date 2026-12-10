# Audit: 80000-hours-charityevals, round 16 (scoped verification of rule no-staff-alumni)
Result: 0.2381 years of healthy life per 1,000 dollars (before the rule: 0.2644, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.2381).
Verdict: pass (0 high, 0 medium)
Model-sha: 14deb6baf0be52a9d0ddf111b37d46eda0de03df4911edc15d552cf7378952d6
Rules: 0.16.0
Scope: only the shared facts and rows the model reads moved (rule no-staff-alumni via other models' rows); the model file itself has no change since the last round; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | | | |

Checks:
- Diff: No row or top-level field of the model changed since the round's commit (structural diff by row id).
- Headline: `npx tsx scripts/audit-model.ts 80000-hours-charityevals` gives 0.2381, the inventory's "after" figure.
- Text: model text and write-up no longer describe the staff-alumni route as counted; no cap or alumni percentage typed in the model; placeholders all name existing rows.

(Renumbered from round 14 when merging main's rule reform-speedup, whose rounds 12-13 came first.)
