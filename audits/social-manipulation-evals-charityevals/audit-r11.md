# Audit: social-manipulation-evals-charityevals, round 11 (scoped verification)
Result: -0.01516 years of healthy life per 1,000 dollars, equal to the inventory's after (-0.01413 before the rule).
Verdict: fail (1 high, 0 medium)
Model-sha: 8d7d55e0040acb814a08a1b8c0a969cb656a30d088e0c5563e92a83a2f43943f
Rules: 0.16.0
Scope: round 10's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | write-up route table | Round 10 #1: the staff row shows "left out" with share "—" (no 23%). | none | none |
| 2 | high | routes | Preflight blocks: route "Harm: a good score used as a safety stamp to market a companion app": another modelled route ends in the same outcome ("chatbot users' wellbeing"); say in overlap how the change is counted once. Not from this rule; round 10 did not list it. | Fill that route's `overlap` with how the shared wellbeing outcome is counted once (impact-routes.md section 4). | none |

Checks:
- Preflight: 1 blocking line (above), copied as high.
- Headline -0.01516 equals the inventory's after; text only.
- Scan: staff careers only described as not counted; no cap text left.
