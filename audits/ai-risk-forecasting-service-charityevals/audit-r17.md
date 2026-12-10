# Audit: ai-risk-forecasting-service-charityevals, round 17 (scoped verification)
Result: 0.3555 years of healthy life per 1,000 dollars, equal to the inventory's after (0.4655 before the rule).
Verdict: pass (0 high, 0 medium)
Model-sha: b6743c19cdbdfa7d850a02b2e72f02d68e5902ea76ed4e6b295ceb9fde864c5a
Rules: 0.16.0
Scope: round 15's findings and the fixes of commit 335485b3 (leftover route wording) on models/ and writeups/; headline against inventory/rule-changes/no-staff-alumni.md; preflight; a last scan for staff alumni still counted or capped.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | gaps | Round 15 #1: gap `what` renamed to "Staff who go on to other AI-safety jobs" (the route's name), note kept. | none | none |
| 2 | resolved | write-up | Round 15 #2: the write-up now says staff are not counted (table row left out, "Staff who move on", not-modelled bullet, history line); no sentence says staff are counted. | none | none |

Checks:
- Preflight: passes (no blocking problem).
- Headline 0.3555 equals the inventory's after; no number changed.
- Scan of model and write-up: staff alumni are only described as not counted; "alumni" labels left refer to the unused field-building participants rows.

(Renumbered from round 16 when merging main's rule reform-speedup, whose rounds 15-15 came first.)

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
