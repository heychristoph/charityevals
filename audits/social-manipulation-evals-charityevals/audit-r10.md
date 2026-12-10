# Audit: social-manipulation-evals-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: -1.516e-5 ced/$ = -0.01516 years of healthy life per 1,000 dollars (range -0.02841 - 0.0003212 years per $1,000, 81% of draws at or below zero); moved by the rule from -0.01413 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: d95faebb082853ed960f7876de997d599088687f1df019b19dec74afdb50be9f
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/social-manipulation-evals-charityevals.json writeups/social-manipulation-evals-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the gaps, routes and output text, write-up and typed numbers.
Previous round: round 9 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup | routes table, "Staff go on to other AI-safety jobs" | The row now says "left out" but still shows the old share, 23%, though the model's route share is 0: a stale alumni percentage beside a route that is not counted. | Set the share cell to 0% (or "-"), as `"share": 0` in the model. | none |
| 2 | low | dead row | staff_work_year_cost | Nothing reads it any more (its only reader, fb_staff_people, is gone); its explainer still says it turns spending into the people employed. | Delete the row. | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_animal_harm, alumni_adj, alumni_cap_share, fb_staff_value_uncapped, fb_uncapped_over_without, alumni_value; outcome_total is now outcome_without_alumni + speedup_dalys; labels and explainers changed; no other value or formula changed (the wellbeing share on the output chain still reads outcome_without_alumni / outcome_total, now 1). No programme participants (no fb_people row).
- audit-model: -0.01516 years per $1,000, equal to the "after" in the inventory.
- Text: gaps entry, routes row (share 0, left-out), output line and write-up bullets say staff careers are left out; the cap, the "dwarfs the rest" sentence and the {{row:fb_uncapped_over_without}} placeholders are gone; remaining placeholders name existing rows.
