# Audit: safeguard-drift-monitor-charityevals, round 9 (scoped verification)
Result: 0.1892 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: dcf4ddc4b9b1d837da50aac30c32ef6fe25c2acc0bea0fb825dda838f44e8d82
Rules: 0.16.0
Scope: round 8's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/safeguard-drift-monitor-charityevals.json writeups/safeguard-drift-monitor-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 8 findings: Round 8's medium is fixed: the gap's `what` is now "Staff who go on to other AI-safety jobs", note kept. Preflight passes.
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts safeguard-drift-monitor-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
