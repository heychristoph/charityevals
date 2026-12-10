# Audit: nuclear-threat-initiative-charityevals, round 17 (scoped verification of rule no-staff-alumni)
Result: 6.373 years of healthy life per $1,000 (before the rule: 8.265, rules 0.15.3; range 0.7955 to 50.74, 0% of draws at or below zero); the move is the rule's.
Verdict: fail
Model-sha: 6b5dbf387ca494729ea587ea1cf2e6f47e2716bc7480e4bfeca6649639ba4c05
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 027fa773..HEAD -- models/catastrophic-risk/nuclear-threat-initiative-charityevals.json writeups/nuclear-threat-initiative-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 16 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/nuclear-threat-initiative-charityevals.md line 53 | Typed Long-run result "about 41" is stale: the Long-run set now gives 31.7 (default 6.373). | Retype "about 32". | text only |

## Checks
- Model diff since 027fa773: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts nuclear-threat-initiative-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.
