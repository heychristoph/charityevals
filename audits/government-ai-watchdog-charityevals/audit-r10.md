# Audit: government-ai-watchdog-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: 0.03253 years of healthy life per $1,000 (before the rule: 0.04338, rules 0.15.3; range -0.1282 to 0.5428, 37% of draws at or below zero); the move is the rule's.
Verdict: fail
Model-sha: 0164ac2447dc94289bc1e46b0cf56839a7b006f6b4d3bf6908468e79d7071bc5
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/government-ai-watchdog-charityevals.json writeups/government-ai-watchdog-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 9 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/government-ai-watchdog-charityevals.md, route table | The staff-alumni row now says "left out" but still shows "23%" in the Rough share column (the old route's share of the result). | Replace 23% with "—" (the route's share in the model is 0). | text only |
| 2 | low | labels | fb_work_dollars and friends | Labels still say "the alumni's added work" for the participants' branch (zero here). | Optional. | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts government-ai-watchdog-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.
