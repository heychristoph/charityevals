# Audit: controlai-charityevals, round 6 (scoped verification of rule no-staff-alumni)
Result: 2.254e-5 ced/$ = 0.02254 years of healthy life per 1,000 dollars (range -0.005194 - 0.2461 years per $1,000, 8% of draws at or below zero); moved by the rule from 0.02957 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: f9c61772d7df1ce127d759b9a8dafea5cd00dcf37f0cd5c0933768557c29f21e
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/controlai-charityevals.json writeups/controlai-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the gaps and routes text, summary and write-up.
Previous round: round 5 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup | routes table, "Staff go on to other AI-risk work" | The write-up row is now "Left out" but still carries the old share, 23%, though the model's route share is 0: a stale alumni percentage beside a route that is not counted. | Set the share cell to 0% (or "-"), matching `"share": 0` in the model. | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share; outcome_total is now outcome_before_alumni + speedup_dalys; labels and explainers reworded; no other value or formula changed. No programme (fb_people and fb_cost_share are 0), so the participants' branch is intact as before.
- audit-model: 0.02254 years per $1,000, equal to the "after" in the inventory.
- Text: gaps entry and routes row say staff careers are left out for every charity; summary, write-up paragraph "Staff who move on" and the gap bullet say the same; no cap or alumni_share placeholder remains; remaining placeholders name existing rows.
