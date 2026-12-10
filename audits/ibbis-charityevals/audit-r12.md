# Audit: ibbis-charityevals, round 12 (scoped verification)
Result: 0.002092 daly/$ = 2.092 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: 591c9a91dfc13635c29abf39dfd5ea0613915c2204b1cfc12031b7bcbafa5cf8
Rules: 0.16.0
Scope: round 11's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/ibbis-charityevals.json writeups/ibbis-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 11 findings: Round 11's medium (no gaps list) is fixed: a `gaps` list now has the left-out entry about the charity's own staff's later careers, with the note. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts ibbis-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
