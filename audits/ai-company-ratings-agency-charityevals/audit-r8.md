# Audit: ai-company-ratings-agency-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.1469 years of healthy life per $1,000 (before the rule: 0.1943, rules 0.15.3; range -0.4658 to 6.336, 33% of draws at or below zero); the move is the rule's.
Verdict: fail
Model-sha: 9608b11feb21893bd61e468296cb12a801f120170e3cd8d22413b53d620489d4
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/ai-company-ratings-agency-charityevals.json writeups/ai-company-ratings-agency-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 7 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/ai-company-ratings-agency-charityevals.md, route table | The staff-alumni row now says "left out" but still shows "23%" in the Rough share column (the old route's share of the result). | Replace 23% with "—" (the route's share in the model is 0). | text only |
| 2 | low | write-up | route table and gaps | "Version: a rating weighted to misuse defences ... about +52%" is now +56% on the new base (misuse_rating_share 0.37 gives 0.2296 against 0.1469). | Retype +56%. | text only |
| 3 | low | labels | fb_work_dollars and friends | Labels and explainers still say "the alumni's added work" for the participants' branch (zero here). Not wrong for a programme's participants. | Optional: say "trained people's". | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts ai-company-ratings-agency-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.
