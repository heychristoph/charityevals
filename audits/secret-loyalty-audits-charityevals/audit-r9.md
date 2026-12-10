# Audit: secret-loyalty-audits-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 0.0005559 years of healthy life per $1,000 (before the rule: 0.002907, rules 0.15.3; range see the page); the move is the rule's.
Verdict: fail
Model-sha: 0d289681c18beae0d3db0d845a26cd754b56f938910465502077e5cb4fb9ab28
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/secret-loyalty-audits-charityevals.json writeups/secret-loyalty-audits-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 8 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | writeups/secret-loyalty-audits-charityevals.md, route table | The staff-alumni row now says "left out" but still shows "23%" in the Rough share column (the old route's share of the result). | Replace 23% with "—" (the route's share in the model is 0). | text only |
| 2 | medium | model text | story/steps/5/text | The result's walkthrough step still ends "plus the staff who go on to other AI-safety work (capped)", describing the removed route as counted. | Delete the clause: "...(and any future kept, where counted)". | text only |
| 3 | low | labels | fb_work_dollars and friends | Labels still say "the alumni's added work" for the participants' branch. | Optional. | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts secret-loyalty-audits-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.
