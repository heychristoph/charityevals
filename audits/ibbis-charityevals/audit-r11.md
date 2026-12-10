# Audit: ibbis-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.002092 daly/$ = 2.092 years of healthy life per 1,000 dollars (range 0.1665 - 15.18 years per $1,000, 0% of draws at or below zero); moved by the rule from 2.719 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: af91f91ccb211fa6455b2abe59eaad183a5e7346a0a88b9981db484417a4707d
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 027fa773 HEAD -- models/catastrophic-risk/ibbis-charityevals.json writeups/ibbis-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, write-up and the model's gaps.
Previous round: round 10 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps | gaps (absent) | The model has no `gaps` list (preflight blocking line "no gaps list"), so the model itself nowhere says the later careers of the charity's own staff are left out; only the write-up does. | Add `"gaps": [{"what": "The later careers of the charity's own staff", "handling": "left-out", "note": "Left out for every charity (owner decision 10 December 2026): no evaluator counts them, and counting them only for some causes would favour those causes. Leaving them out lowers the result."}, ...]` plus the other omissions Convention 14 asks for. | none |

## Checks
- Row diff against 027fa773: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share; outcome_total is now outcome_before_alumni; label and explainer text changed; no other value or formula changed. No programme participants (no fb_people row), nothing else to keep.
- audit-model: 2.092 years per $1,000, equal to the "after" in the inventory.
- Write-up: the staff-alumni paragraph is replaced by "Staff who move on" (not counted); the "alumni_share" placeholders and the "before the staff alumni route" clause are gone; the typed long-run figure "about 36" matches the engine (discount_rate 0.001, never_started_weight 1 gives 36.4); no cap or alumni percentage remains.
