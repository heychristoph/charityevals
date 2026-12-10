# Audit: horizon-institute-for-public-service-charityevals, round 10 (scoped verification)
Result: 1.256 years of healthy life per 1,000 dollars, equal to the inventory's after (1.305 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: 1a13ecd7ae853871b17dcba2bc0c050755ec8496e533bf0161fe27c6ce5bb459
Rules: 0.16.0
Scope: round 9's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | gaps | Round 9 #1: gap renamed "Staff who go on to other AI-safety or biosecurity jobs", matching the route. | none | none |
| 2 | resolved | write-up route table | Round 9 #2: the staff row now shows "left out" with share "—" (no 3.9%). | none | none |

Checks:
- Preflight: passes (no blocking problem).
- Headline 1.256 equals the inventory's after; text and metadata only.
- Scan: staff careers are not counted; the remaining alumni text is the fellows (the charity's own programme participants), which still count.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
