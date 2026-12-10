# Audit: robot-ai-safety-evaluations-charityevals, round 8 (scoped verification)
Result: 0.00464 years of healthy life per 1,000 dollars, equal to the inventory's after (0.01686 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: 4780c277d736f0f265952d18077ed21c41b37b8b9552c55fad11f11ad7f496be
Rules: 0.16.0
Scope: round 7's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | write-up route table | Round 7 #1: the staff row shows "left out" with share "—" (no 23%). | none | none |

Checks:
- Preflight: passes.
- Headline 0.00464 equals the inventory's after; text only.
- Scan: staff careers only described as not counted; no cap text left.
