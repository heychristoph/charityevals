# Audit: ai-uplift-for-safety-orgs-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.2495 years of healthy life per $1,000 (before the rule: 0.2719, rules 0.15.3; range -0.1038 to 5.788, 58% of draws at or below zero); the move is the rule's.
Verdict: pass
Model-sha: eacc899a0dd76901fd861578256c3c412acb808d2eeedc503c062a9a05188e12
Rules: 0.16.0
Scope: the model diff since the previous round's commit (`git diff 0ef6b27d..HEAD -- models/catastrophic-risk/ai-uplift-for-safety-orgs-charityevals.json writeups/ai-uplift-for-safety-orgs-charityevals.md`), rule no-staff-alumni (rules 0.16.0, commits 1aa73caf and 43cce887); inventory/rule-changes/no-staff-alumni.md. No source or scope re-audit.
Previous round: round 10 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | labels | fb_work_dollars and friends | Labels still say "the alumni's added work" for the participants' (fb_people) branch, which is kept. | Optional rewording. | none |
| 2 | low | row id | outcome_before_alumni | The row id (and label "before the speed-up harm") keeps the old name. Harmless. | Optional rename. | none |

## Checks
- Model diff since 0ef6b27d: only the rule's row removals (alumni_*, fb_staff_*, the cap and its scaling of fb_attribution_share where present, fb_wait_discount and fb_years_until_effect) and the formula edits (outcome_total, and fb_deaths_averted, fb_future_dalys, future_animal_harm where the staff term sat), plus label, explainer, gap, route and summary text. No other value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and the rest) is intact.
- Headline from `npx tsx scripts/audit-model.ts ai-uplift-for-safety-orgs-charityevals` equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
- Placeholders in the model and write-up all name existing rows; no formula or route row refers to a removed row.
- Typed numbers re-checked against the engine where the rewrite retyped them (tornado, joint cut ranges, Long-run set); those not listed as findings agree.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
