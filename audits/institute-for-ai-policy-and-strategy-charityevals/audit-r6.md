# Audit: institute-for-ai-policy-and-strategy-charityevals, round 6 (scoped verification: staff-alumni family rule)
Result: 1.958 years of healthy life per $1,000 (range 0.09388-19.01, 0% of draws at or below zero); cause median 0.2477 (x7.9). Verdict: pass.
Model-sha: b2c8a27f7e5cf5caf57381bc1c93fae85262149cd2bacd52237565c27f75d86e
Rules: 0.10.1
Scope: Staff-alumni route only; IAPS's research and policy branches (70% of cost); the fellowship (30%) keeps its own branch and is outside the staff count.
Preflight: 3 blocking, all pre-existing (INV-4 and shared-fact hazard_harm_share; no gaps list); low: generated/distributions.json out of date.
Previous round: r5 passed; no high or medium carried.

## Checks
- Diff against the merge base (6ca6ece6): the only model changes are the 19 added rows (fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share) and the rename outcome_total -> outcome_before_alumni; outcome_before_alumni's formula is character-for-character the old outcome_total's; the new outcome_total = outcome_before_alumni + alumni_value. The four judgment figures are read from facts/catastrophe.json (@catastrophe.staff_years_per_person 2.5, staff_share_working 10%, staff_years_until_effect 4, alumni_cap_share 30%) with the shared ranges.
- Result: 1.834 before the route to 1.958 with the route (scratch run with alumni_cap_share 0 reproduces 1.834 exactly); this is the change the worker notes give. Alumni 6.3% of the result (+6.8%), uncapped.
- People: cost_total x (ai + bio + nuclear + policy cost shares) / @catastrophe.cost_per_work_year (250,000) / 2.5 years per person; staff only (the fellowship branch's spending and stipends are outside the shares), no staff-pay share on top (the proposal's no-double-cut note). Valued at the model's own mix (spend-weighted ai/bio/nuclear deaths and future per million, own misuse split), with the COVID-scale share for bio deaths, bridged through the same value_per_death and $uov_per_daly as the rest. Only missing_data_adj and mobiliser_share are applied to the alumni (evidence, counterfactual and attribution describe the charity's own work; the counterfactual is the uplift share); the cap is min(uncapped, alumni_cap_share x outcome_before_alumni), once. never_started future years carry the weight (0 by default) and the animal-harm row is tagged side_effect.
- npm run check story check (scripts/story.ts --check) passes: the chain's last step is the residual result / (steps above), so the story still totals the result.
- No routes or gaps list in this model (pre-existing).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up 'How the model works' | The inserted sentence ('These shares are of the result before the staff alumni route ...') sits after the colon that introduces the adjustments table: 'weighted by the healthy years each branch gives: These shares are ...'. The 85% fellowship share is of the pre-route result (about 80% of the final). | see finding | Move the sentence to the end of the previous sentence: '(about 85% at the defaults, before the staff alumni route, which adds {{row:alumni_share}} of the final result)' and leave the colon directly above the table. | none (text) |
| 2 | low | presentation | story | The story block was rewritten from one line to a pretty-printed block (scripts/story.ts --set matches a one-line "story" and would add a second key). The story still holds (npm run check story check passes). | see finding | Restore the one-line form. | none |
| 3 | low | source | facts/catastrophe.json staff_share_working (read by this model's fb_staff_share_working) | The shared fact's source note says GovAI's alumni credit the fellowship with about a third of their later impact, citing GovAI Annual Report 2025 pp. 11-12. Fetched: pp. 11-12 give only 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended'; no 'third' appears in the report. The third is govai-charityevals' reading of GovAI's Form 990 Part III alumni survey. | see finding | In the shared fact's note, cite both: the annual report for the 60%, the 2024 Form 990 Part III (as govai-charityevals does) for the third. The figure is a judgment (3% to 25%) and does not change. | none (note only) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fb_staff_* shared figures | facts/catastrophe.json | checked | judgments; see finding 3 |

## Pre-existing, not introduced by this change (out of scope)
- Preflight INV-4 / shared-fact hazard_harm_share = @forecasting_org figure; 'no gaps list'.

## Drivers
Top drivers unchanged (ai_catastrophe_chance, misuse cut, mobiliser_share, win_years_counted, missing_data_discount). The route is not capped (uncapped 6.8% of the pre-route value), so fb_staff_share_working and cost_per_work_year matter here.
