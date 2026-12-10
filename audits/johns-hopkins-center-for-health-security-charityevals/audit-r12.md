# Audit: johns-hopkins-center-for-health-security-charityevals, round 12 (scoped verification of rule no-staff-alumni)
Result: 2.511 years of healthy life per $1,000 (before the rule: 3.18, rules 0.15.3; range 0.2314 to 18.52, 0% of draws at or below zero); the move is the rule's.
Verdict: pass
Model-sha: 1ccc0d4da416c38557a264cabe54f3321b58507a6488f8460572cf1f6e332cd4
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 61efceb0..HEAD -- models/catastrophic-risk/johns-hopkins-center-for-health-security-charityevals.json writeups/johns-hopkins-center-for-health-security-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 11 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | write-up | cut sensitivity "1.4 to 14" | Matches the tornado for the catastrophe cut alone (1.367 to 13.96); both bio cuts together give 0.25 to 25. Same convention as the previous text. | Optional: say which cut. | text only |

## Checks
- Model diff since 61efceb0: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts johns-hopkins-center-for-health-security-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
