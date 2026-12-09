# Audit: federation-of-american-scientists-charityevals, round 7 (scoped verification: staff-alumni family rule)
Result: 0.4859 years of healthy life per $1,000 (range 0.05814-3.719, 0% of draws at or below zero); cause median 0.2477 (x1.96). Verdict: fix needed.
Model-sha: 1b1b3507fa79066c1d91c336e4ff6a9aec343241aec47a67d7e6502e8b5d5406
Rules: 0.10.1
Scope: Staff-alumni route only; FAS's year to June 2025 ($36.4M, about 5% on catastrophic risks). Staff counted only from the 5% (3.0 people); the other 95% (science policy, fellows, sponsored projects) is outside the count (conservative).
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list); low: generated/distributions.json out of date.
Previous round: r6 passed; no high or medium carried.

## Checks
- Diff against the merge base (6ca6ece6): the only model changes are the 19 added rows (fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_staff_wait_discount, fb_staff_work_dollars, fb_staff_deaths_per_million, fb_staff_future_per_million, fb_staff_covid_share, fb_staff_deaths_averted, fb_staff_future_dalys, fb_staff_future_animal_harm, fb_staff_uov, fb_staff_dalys_from_uov, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share) and the rename outcome_total -> outcome_before_alumni; outcome_before_alumni's formula is character-for-character the old outcome_total's; the new outcome_total = outcome_before_alumni + alumni_value. The four judgment figures are read from facts/catastrophe.json (@catastrophe.staff_years_per_person 2.5, staff_share_working 10%, staff_years_until_effect 4, alumni_cap_share 30%) with the shared ranges.
- Result: 0.3738 before the route to 0.4859 with the route (scratch run with alumni_cap_share 0 reproduces 0.3738 exactly); this is the change the worker notes give. The cap binds (alumni 23.1%).
- People: cost_total x (ai + bio + nuclear + policy cost shares) / @catastrophe.cost_per_work_year (250,000) / 2.5 years per person; staff only (the fellowship branch's spending and stipends are outside the shares), no staff-pay share on top (the proposal's no-double-cut note). Valued at the model's own mix (spend-weighted ai/bio/nuclear deaths and future per million, own misuse split), with the COVID-scale share for bio deaths, bridged through the same value_per_death and $uov_per_daly as the rest. Only missing_data_adj and mobiliser_share are applied to the alumni (evidence, counterfactual and attribution describe the charity's own work; the counterfactual is the uplift share); the cap is min(uncapped, alumni_cap_share x outcome_before_alumni), once. never_started future years carry the weight (0 by default) and the animal-harm row is tagged side_effect.
- npm run check story check (scripts/story.ts --check) passes: the chain's last step is the residual result / (steps above), so the story still totals the result.
- No routes or gaps list in this model (pre-existing).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary (model text) | The summary says '91% of that is the nuclear work ..., 7% the AI work, 2% the pandemic work and under 1% the science-policy work'. These were right before the route but the cap-bound alumni now are 23% of the result (7,708 of 33,402), so the nuclear work is 70% of the final result, AI 5%, pandemic 1.5%. The write-up's paragraph carries the qualifier; the summary (shown first) does not. | see finding | Add '(shares of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result)' to the summary sentence, as in the write-up. | none (text) |
| 2 | low | presentation | write-up 'Biggest uncertainties' (typed figure) | 'from 0.11 to 3.7' for the nuclear cut matches neither the old (0.094 to 3.2) nor the new value: now 0.12 to 4.1 (tornado). | see finding | Replace with 0.12 to 4.1. | none (text) |
| 3 | low | presentation | story | The story block was rewritten from one line to a pretty-printed block (scripts/story.ts --set matches a one-line "story" and would add a second key). The story still holds (npm run check story check passes). | see finding | Restore the one-line form. | none |
| 4 | low | source | facts/catastrophe.json staff_share_working (read by this model's fb_staff_share_working) | The shared fact's source note says GovAI's alumni credit the fellowship with about a third of their later impact, citing GovAI Annual Report 2025 pp. 11-12. Fetched: pp. 11-12 give only 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended'; no 'third' appears in the report. The third is govai-charityevals' reading of GovAI's Form 990 Part III alumni survey. | see finding | In the shared fact's note, cite both: the annual report for the 60%, the 2024 Form 990 Part III (as govai-charityevals does) for the third. The figure is a judgment (3% to 25%) and does not change. | none (note only) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fb_staff_* shared figures | facts/catastrophe.json | checked | judgments; see finding 4 |

## Pre-existing, not introduced by this change (out of scope)
- Preflight INV-4 hazard_harm_share; 'no gaps list'.

## Drivers
Top drivers unchanged (the nuclear cut per $1M, mobiliser_share, win_years_counted, missing_data_discount, the nuclear death share). The cap binds (uncapped 7,997 vs cap 7,708): +30%, so the route's size is the cap judgment.
