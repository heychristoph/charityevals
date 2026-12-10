# Audit: oversight-of-cot-monitorability-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: -6.867e-6 ced/$ = -0.006867 years of healthy life per 1,000 dollars (range -0.01341 - 0.001261 years per $1,000, 67% of draws at or below zero); moved by the rule from -0.003308 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: ed5eda890df57ae3707234f6eac55d9fd5c3cf733a8c6086ae8343e9141b0657
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/oversight-of-cot-monitorability-charityevals.json writeups/oversight-of-cot-monitorability-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the gaps, routes and output text, write-up and typed numbers.
Previous round: round 9 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup | routes table, "Staff who go on to other AI-safety jobs" | The row now says "left out" but still shows the old share, 23%, though the model's route share is 0: a stale alumni percentage beside a route that is not counted. | Set the share cell to 0% (or "-"), as `"share": 0` in the model. | none |
| 2 | low | dead row | staff_work_year_cost | Nothing reads it any more (its only reader, fb_staff_people, is gone); the explainer still says it turns spending into the people employed. | Delete the row. | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_animal_harm, alumni_adj, alumni_cap_share, fb_staff_value_uncapped, alumni_value; outcome_total is now outcome_without_alumni + speedup_dalys; labels and explainers changed; no other value or formula changed. No programme participants (no fb_people row).
- audit-model: -0.006867 years per $1,000, equal to the "after" in the inventory.
- Text: gaps entry, routes row (share 0, left-out), output line and write-up bullets say staff careers are left out; the cap and uncapped +270% text is gone; the typed sign figure "about 67% of draws" matches the engine (67% at or below zero); placeholders name existing rows.
