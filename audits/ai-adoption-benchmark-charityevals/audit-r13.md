# Audit: ai-adoption-benchmark-charityevals, round 13 (scoped verification)
Result: -0.07025 years of healthy life per 1,000 dollars (inventory/rule-changes/no-staff-alumni.md after; `npx tsx scripts/audit-model.ts` prints -0.07025).
Verdict: pass
Model-sha: 9db1b61ed17f0032201fd6eec4837dcb4b8275030ac96739926192788aae4aa9
Rules: 0.16.0
Scope: round 12's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/ai-adoption-benchmark-charityevals.json writeups/ai-adoption-benchmark-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 12 findings: Round 12's medium (the left-out route's gap not named like the route) is fixed: the gap's `what` is now "Staff who go on to other AI-safety jobs" with its note kept. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts ai-adoption-benchmark-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
