# Audit: machine-intelligence-research-institute-charityevals, round 13 (scoped verification of rule no-staff-alumni)
Result: 2.858e-5 ced/$ = 0.02858 years of healthy life per 1,000 dollars (range -0.1426 - 0.685 years per $1,000, 21% of draws at or below zero); moved by the rule from 0.039 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: fail
Model-sha: ae8e31b6f9d73e112b46e118afe6720d68941ea5f8e973c026a150febc05d0ce
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/machine-intelligence-research-institute-charityevals.json writeups/machine-intelligence-research-institute-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, write-up, typed numbers and the model's gaps.
Previous round: round 12 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps | gaps (absent) | The model has no `gaps` list (preflight blocking line "no gaps list"), so the model itself nowhere says the later careers of the charity's own staff are left out; only the write-up does. | Add `"gaps": [{"what": "The later careers of the charity's own staff", "handling": "left-out", "note": "Left out for every charity (owner decision 10 December 2026): no evaluator counts them, and counting them only for some causes would favour those causes. Leaving them out lowers the result."}, ...]` plus the other omissions Convention 14 asks for. | none |
| 2 | low | shared-fact | capabilities_dollars_per_dollar | Preflight also blocks on the typed 0.3 where @catastrophe.capabilities_per_dollar_policy holds the same value; not from this rule and unchanged since round 12. | Read @catastrophe.capabilities_per_dollar_policy, or add the waiver with its reason. | none |
| 3 | low | text | fb_share_working | Explainer ends with the template's "Name the survey." (row unused). | Drop the sentence. | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share; outcome_total is now outcome_before_alumni + speedup_dalys; labels and explainers changed; no other value or formula changed. fb_people stays 0 (no programme).
- audit-model: 0.02858 years per $1,000, equal to the "after" in the inventory.
- Write-up: "Staff who move on" replaces the alumni paragraph; the alumni_share sentence is gone; typed figures rewritten by the rule match the engine: catastrophe chance 0.38% gives 0.0022 and 50% gives 0.2858 (text 0.0022 to 0.29); the long-run figure 0.96 gives 0.962.
