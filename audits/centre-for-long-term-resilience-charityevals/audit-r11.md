# Audit: centre-for-long-term-resilience-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 1.631 years of healthy life per $1,000 (before the rule: 2.108, rules 0.15.3; range 0.2521 to 9.234, 0% of draws at or below zero); the move is the rule's.
Verdict: pass
Model-sha: b6c2b18997bd74ab689483ae2bd14e741624662e523555503a54601785e6067f
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/centre-for-long-term-resilience-charityevals.json writeups/centre-for-long-term-resilience-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 10 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | row id | outcome_before_alumni | Row id keeps the old name; label and explainer are right. | Optional rename. | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts centre-for-long-term-resilience-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
