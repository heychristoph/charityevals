# Audit: council-on-strategic-risks-charityevals, round 12 (scoped verification: staff-alumni family rule)
Result: 8.827 years of healthy life per $1,000 (range 1.217-58.31, 0% of draws at or below zero, as audit-model prints them); cause median 0.2477 (x35.6). Verdict: fix needed.
Model-sha: a62050a26f070e4ae9a5205838c5bac65d20280e9b9c7a3c4671f249ebc4936d
Rules: 0.10.1
Scope: Staff-alumni route only, nuclear 24% and bio 32% of cost as before; the climate-security branch (36% of cost) and the fellowship branch (8%) are outside the staff count (conservative). No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share = @forecasting_org figure; no gaps list); low: generated/distributions.json out of date (summaries.ts not run).
Previous round: r11 passed; no high or medium carried.

## Checks
- Diff against the merge base (6ca6ece6): the only model changes are the 19 added rows (fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share) and the rename outcome_total -> outcome_before_alumni; outcome_before_alumni's formula is character-for-character the old outcome_total's; the new outcome_total = outcome_before_alumni + alumni_value. The four judgment figures are read from facts/catastrophe.json (@catastrophe.staff_years_per_person 2.5, staff_share_working 10%, staff_years_until_effect 4, alumni_cap_share 30%) with the shared ranges.
- Result: 7.906 before the route to 8.827 with the route (scratch run with alumni_cap_share 0 reproduces 7.906 exactly); this is the change the worker notes give. The route is not capped here (uncapped 9,750 vs cap 25,093), so alumni_share is 10.4%, +11.7%.
- People: cost_total x (ai + bio + nuclear + policy cost shares) / @catastrophe.cost_per_work_year (250,000) / 2.5 years per person; staff only (the fellowship branch's spending and stipends are outside the shares), no staff-pay share on top (the proposal's no-double-cut note). Valued at the model's own mix (spend-weighted ai/bio/nuclear deaths and future per million, own misuse split), with the COVID-scale share for bio deaths, bridged through the same value_per_death and $uov_per_daly as the rest. Only missing_data_adj and mobiliser_share are applied to the alumni (evidence, counterfactual and attribution describe the charity's own work; the counterfactual is the uplift share); the cap is min(uncapped, alumni_cap_share x outcome_before_alumni), once. never_started future years carry the weight (0 by default) and the animal-harm row is tagged side_effect.
- npm run check story check (scripts/story.ts --check) passes: the chain's last step is the residual result / (steps above), so the story still totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary (model text) and write-up 'What drives the result' | The summary says the fellowships bring about 68% of the result, the nuclear work 24% and the biological work 8% (summing to 100%). Those were right before the route (removing a branch in a scratch run gives 68.2%, 24.0%, 7.8% of 7.906) but the result now includes 9,750 DALYs of staff alumni, 10.4% of 93,392: the shares of the final result are about 61%, 21%, 7% and 10% staff alumni. The write-up's paragraph already says 'These shares are of the result before the staff alumni route'; the summary, shown first on the page, does not. | see finding | In the summary add after the shares: '(shares of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result)', as the write-up does. | none (text) |
| 2 | low | presentation | write-up 'Biggest uncertainties' (typed figures) | Typed figures already out of step before this change (they matched r11's older result): 'From 45% to 80% biological ... about 9.7 to 8.3' is 8.4 to 7.2 without the route and 9.5 to 7.9 with it; 'fellows ... 4.8 to 18' is 4.1 to 16.0 without it and 5.1 to 16.9 with it; 'nuclear cut 4.5 to 55' is 4.2 to 54.8 (tornado). | see finding | Replace with 9.5 to 7.9, 5.1 to 16.9 and 4.2 to 55 (or use {{...}} placeholders). | none (text) |
| 3 | low | presentation | story | The story block was rewritten from one line to a pretty-printed block (scripts/story.ts --set matches a one-line "story" and would add a second key). The story still holds (npm run check story check passes). | see finding | Restore the one-line form. | none |
| 4 | low | source | facts/catastrophe.json staff_share_working (read by this model's fb_staff_share_working) | The shared fact's source note says GovAI's alumni credit the fellowship with about a third of their later impact, citing GovAI Annual Report 2025 pp. 11-12. Fetched: pp. 11-12 give only 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended'; no 'third' appears in the report. The third is govai-charityevals' reading of GovAI's Form 990 Part III alumni survey. | see finding | In the shared fact's note, cite both: the annual report for the 60%, the 2024 Form 990 Part III (as govai-charityevals does) for the third. The figure is a judgment (3% to 25%) and does not change. | none (note only) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fb_staff_* shared figures | facts/catastrophe.json | checked | judgments (not observed); only the source note in finding 4 is off |

## Pre-existing, not introduced by this change (out of scope)
- Preflight: INV-4 hazard_harm_share copy of @forecasting_org.forecast_hazard_share; 'no gaps list'.
- audit-model lint medium far-above (35.6x the cause median; 31.9x before the route).
- Pre-existing stale typed figures are listed in finding 2 for the fix.

## Drivers
Top drivers unchanged: mobiliser_share, win_years_counted, the nuclear cut per $1M, missing_data_discount, @next_dollar. The route is not binding (uncapped 11.7% of the model's value, cap 30%): its size here rests on fb_staff_share_working (3% to 25%) and cost_per_work_year, both shared judgments.
