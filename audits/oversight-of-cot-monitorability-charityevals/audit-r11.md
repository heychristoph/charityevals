# Audit: oversight-of-cot-monitorability-charityevals, round 11 (scoped verification)
Result: -0.006867 years of healthy life per 1,000 dollars, equal to the inventory's after (-0.003308 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: d78b6c6942f683470433b718e06a05bf1e162a41313189bc02bfdcb13809aafd
Rules: 0.16.0
Scope: round 10's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | write-up route table | Round 10 #1: the staff row shows "left out" with share "—" (no 23%). | none | none |

Checks:
- Preflight: passes.
- Headline -0.006867 equals the inventory's after; text only.
- Scan: staff careers are described only as not counted; no cap text left.
