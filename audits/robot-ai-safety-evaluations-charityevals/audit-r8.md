# Audit: robot-ai-safety-evaluations-charityevals, round 8 (scoped verification)
Result: 0.00464 years of healthy life per 1,000 dollars, equal to the inventory's after (0.01686 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: c43e5fbbe241d35561894416912202611471cbfe6d2bceafe066ad39334b2908
Rules: 0.16.0
Scope: round 7's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | write-up route table | Round 7 #1: the staff row shows "left out" with share "—" (no 23%). | none | none |

Checks:
- Preflight: passes.
- Headline 0.00464 equals the inventory's after; text only.
- Scan: staff careers only described as not counted; no cap text left.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
