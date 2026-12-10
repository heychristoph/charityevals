# Audit: epoch-ai-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: -0.01834 years of healthy life per $1,000 (before the rule: -0.006014, rules 0.15.3; range -0.05645 to 0.002974, 64% of draws at or below zero); the move is the rule's.
Verdict: fail
Model-sha: a4ddb2eba07e94b0660fa1f8dcef2305381bfb5f217ad11d778332d7a55c4f5f
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/epoch-ai-charityevals.json writeups/epoch-ai-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 10 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/epoch-ai-charityevals.md line 55 | Typed Long-run result "about 0.188" is stale: with discount rate 0.1% and never-started weight 1 the headline is 0.087 (default -0.01834). | Retype "about 0.087". | text only |
| 2 | low | row id | outcome_before_alumni | Row id keeps the old name. | Optional rename. | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts epoch-ai-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.
