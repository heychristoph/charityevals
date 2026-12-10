# Audit: oversight-of-cot-monitorability-charityevals, round 11 (scoped verification)
Result: -0.006867 years of healthy life per 1,000 dollars, equal to the inventory's after (-0.003308 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: be9a89d0e3b7ca1fa4fd3de54de49e0fe3084da581b84eacb45b0bdc63d636bb
Rules: 0.16.0
Scope: round 10's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | write-up route table | Round 10 #1: the staff row shows "left out" with share "—" (no 23%). | none | none |

Checks:
- Preflight: passes.
- Headline -0.006867 equals the inventory's after; text only.
- Scan: staff careers are described only as not counted; no cap text left.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
