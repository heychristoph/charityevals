# Audit: arms-control-association-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.01058 daly/$ = 10.58 years of healthy life per 1,000 dollars (range 0.8276 - 105.4 years per $1,000, 0% of draws at or below zero); moved by the rule from 13.72 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: fbfbe38f5206b71b11d20a8ac97b397a4470ba26ad101c1b3b75f880f958e494
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 61efceb0 HEAD -- models/catastrophic-risk/arms-control-association-charityevals.json writeups/arms-control-association-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the output text, write-up and the model's gaps.
Previous round: round 7 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | output (the "years of healthy life for each, with your values" line) | Still reads "(the later work of staff who move on included)", describing the removed route as counted, on the page's result chain. | Delete the parenthesis: "years of healthy life for each, with your values". | none |
| 2 | medium | gaps | gaps (absent) | The model has no `gaps` list (also the one blocking preflight line, "no gaps list", noted in round 7), so the model itself nowhere says the later careers of the charity's own staff are left out; only the write-up does. | Add `"gaps": [{"what": "The later careers of the charity's own staff", "handling": "left-out", "note": "Left out for every charity (owner decision 10 December 2026): no evaluator counts them, and counting them only for some causes would favour those causes. Leaving them out lowers the result."}, ...]` plus the other omissions Convention 14 asks for (or `[]` beyond this entry). | none |
| 3 | low | text | fb_share_working | Explainer's sentence "Name the survey." is the template's instruction left in (row unused, fb_people 0). | Drop it. | none |

## Checks
- Row diff against 61efceb0: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share; outcome_total is now outcome_before_alumni; labels and explainers reworded; no other value or formula changed. No programme (fb_people and fb_cost_share are 0), so the participants' branch is intact as before.
- audit-model: 10.58 years per $1,000, equal to the "after" in the inventory.
- Write-up: the staff-alumni paragraph is replaced by "Staff who move on" (not counted); no cap or alumni percentage remains; the typed long-run figure "about 42" matches the engine (discount_rate 0.001, never_started_weight 1 gives 42.24).
