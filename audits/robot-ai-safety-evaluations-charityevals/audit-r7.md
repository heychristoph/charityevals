# Audit: robot-ai-safety-evaluations-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 4.640e-6 ced/$ = 0.00464 years of healthy life per 1,000 dollars (range -1.868 - 0.2265 years per $1,000, 65% of draws at or below zero); moved by the rule from 0.01686 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: 8bf6b7e170971567fd54e27dd24c10f9afd39166d0ae0baeb54de01c87b0a26f
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/robot-ai-safety-evaluations-charityevals.json writeups/robot-ai-safety-evaluations-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the gaps, routes and output text, write-up and typed numbers.
Previous round: round 6 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup | routes table, "Staff who go on to other AI-safety jobs" | The row now says "left out" but still shows the old share, 23%, though the model's route share is 0: a stale alumni percentage beside a route that is not counted. | Set the share cell to 0% (or "-"), as `"share": 0` in the model. | none |
| 2 | low | dead row | staff_work_year_cost | Nothing reads it any more (its only reader, fb_staff_people, is gone); its explainer still says it turns spending into the people employed. | Delete the row. | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_animal_harm, alumni_adj, alumni_cap_share, fb_staff_value_uncapped, alumni_value; outcome_total is now outcome_without_alumni + speedup_dalys; labels and explainers changed; no other value or formula changed. No programme participants (no fb_people row).
- audit-model: 0.00464 years per $1,000, equal to the "after" in the inventory.
- Text: gaps entry, routes row (share 0, left-out), output line and write-up bullets say staff careers are left out; the cap and the uncapped +1,237% text are gone; placeholders name existing rows.
