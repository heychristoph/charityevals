# Audit: johns-hopkins-center-for-health-security-charityevals, round 9 (scoped verification)
Result: 3.171 (was 2.504, +27%; matches the notes); range 0.3350 - 25.17, 0% at or below zero; cause median 0.2477 (x12.8). Verdict: fix needed.
Model-sha: c9ab8e1168bff8615c4dcb810efa86c2d6408c89bef9a129bc439021cf98479f
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Whole organisation as before; staff alumni route only. 20.0 people = $13.8M x bio 0.904 / $250k / 2.5; the fellows' 9.6% (fb, 34 fellows) is excluded and its fellows are separate people. Valued at the bio mix with the COVID-scale part at covid_value_per_death.
Preflight: 1 blocking, pre-existing: no gaps list (templates.md Convention 14): pre-existing, not from this change. No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Cap 10% to 50% gives 2.75 to 3.17.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium |presentation | write-up: Biggest uncertainties, 'What drives' | Typed results are not live after the route (+27%): the pandemic cut 'range 1.6 to 16'; win_years_counted 1 to 20 '0.62 to 8.8'; Long-run set 'about 45'. The shares of the result in 'What drives' (half, 37%) are not said to be before the route. | tornado: bio_catastrophe_cut 1.725 - 17.63, bio_extinction_cut 1.763 - 17.25; win_years_counted 0.6849 - 9.681; Long-run set 57.3 (computed) | Replace with 1.7 to 18; 0.68 to 9.7; about 57; add the 'These shares are of the result before the staff alumni route, which adds {{row:alumni_share}}' sentence. | none on the result; text off by up to 27% |
| 2 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |
| - | low | pre-existing | - | Pre-existing blocker 'no gaps list'. | - | outside this change | none |
| - | low | pre-existing | - | Result is 12.8x the ranked cause median (10.1x before the route); row found, as above. | - | outside this change | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
mobiliser_share, win_years_counted, the bio cuts per $1M, missing_data_discount, the next-dollar figure. Alumni 21% of the new result; the cap does not bind at the default (uncapped 27% of the result before the route, cap 30%), so the uplift share does matter here (3% to 25% gives 2.70 to 3.26).

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.
