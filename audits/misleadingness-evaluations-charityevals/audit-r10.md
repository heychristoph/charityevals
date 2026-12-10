# Audit: misleadingness-evaluations-charityevals, round 10 (scoped verification)
Result: 0.0004662 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: 103796fd54b09d0bbf43f67ee0891ed5a1a0689faa11373b7fe7ad2ca1d0c616
Rules: 0.16.0
Scope: round 9's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/misleadingness-evaluations-charityevals.json writeups/misleadingness-evaluations-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 9 findings: Round 9's medium (build history says staff are counted) is fixed: the sentence now says staff who go on to other jobs are left out. Low 2 (the 23% share cell) is fixed too (now a dash), and the gap's `what` is renamed to the route's name. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts misleadingness-evaluations-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
