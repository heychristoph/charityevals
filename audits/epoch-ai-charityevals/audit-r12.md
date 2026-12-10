# Audit: epoch-ai-charityevals, round 12 (scoped verification)
Result: -0.01834 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: d53f2f7bdbc41ed321ab5e4a4364dfee21dd282de0331fcf5a946c591cb82c9e
Rules: 0.16.0
Scope: round 11's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/epoch-ai-charityevals.json writeups/epoch-ai-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 11 findings: Round 11's medium (typed Long-run result 0.188) is fixed: the write-up now says about 0.087, the figure round 11 gave. The builder also added a gaps entry for the left-out staff route. Low 2 (row id outcome_before_alumni) is optional. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts epoch-ai-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).
