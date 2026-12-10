# Audit: darkweb-ai-misuse-briefings-charityevals, round 6 (scoped verification)
Result: 0.04066 years of healthy life per 1,000 dollars, equal to the inventory's after (0.05508 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: 2adac0c0a7e4a834a4ef9634aa93acdbcb6ea8d310762e7aadb87f05be39f37b
Rules: 0.16.0
Scope: round 5's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | gaps | Round 5 #1: gap renamed to the route's name. | none | none |
| 2 | resolved | write-up | Round 5 #2: no sentence says staff are counted; table row, "Staff who move on" and bullets say not counted. | none | none |

Checks:
- Preflight: passes (low lines only).
- Headline 0.04066 equals the inventory's after; text and metadata only.
- Scan: no staff alumni counted or capped.
