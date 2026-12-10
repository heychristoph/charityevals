# Audit: arms-control-association-charityevals, round 9 (scoped verification)
Result: 0.01058 daly/$ = 10.58 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: 9edfd5869254ece7b2237c2c630db92ece17507a46fea9a13d23e7da2c1794f0
Rules: 0.16.0
Scope: round 8's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/arms-control-association-charityevals.json writeups/arms-control-association-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 8 findings: Round 8's mediums are fixed: the output line no longer says staff who move on are included, and a `gaps` list now has the left-out entry (note kept). Low 3 (stray "Name the survey." in an unused row) not re-opened. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts arms-control-association-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).
