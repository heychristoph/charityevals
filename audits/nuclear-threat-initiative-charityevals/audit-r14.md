# Audit: nuclear-threat-initiative-charityevals, round 14 (scoped verification)
Result: 8.203 (was 6.325, +30%; matches the notes); range 0.9113 - 56.47, 0% at or below zero; cause median 0.2477 (x33.1). Verdict: fix needed.
Model-sha: d97d0bb5e9314b40ca54ae545a121d278706f0681e25a30b8b33be3714eb96eb
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Whole organisation as before; staff alumni route only. 37.3 people = $23.3M x (AI 0.05 + bio 0.29 + nuclear 0.66) / $250k / 2.5; valued at the model's own three-area mix (1,003 deaths per $1M) with the COVID-scale part at covid_value_per_death.
Preflight: 2 blocking, both pre-existing: no gaps list (templates.md Convention 14): pre-existing, not from this change; INV-4 hazard_harm_share = 0 is a literal copy of @forecasting_org.forecast_hazard_share (a row this change did not touch). No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Cap 10% to 50% gives 6.96 to 8.20.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium |presentation | write-up: Biggest uncertainties, 'What drives' | Typed results are not live after the route (+30%): the nuclear cut 'from 1.9 to 61'; Long-run set 'about 33'. | tornado: nuclear_catastrophe_cut_per_million 2.120 - 69.04; Long-run set 40.9 (computed) | Replace with 2.1 to 69; about 41. | none on the result; text off by 10% to 30% |
| 2 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |
| - | low | pre-existing | - | Pre-existing INV-4 hazard_harm_share copy of @forecasting_org.forecast_hazard_share (fix: read the shared fact) and 'no gaps list'. | - | outside this change | none |
| - | low | pre-existing | - | Result is 33x the ranked cause median (25x before); the row is found (nuclear cut per $1M and three areas), not a new defect. | - | outside this change | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
the nuclear cut per $1M, mobiliser_share, win_years_counted, missing_data_discount, nuclear death share. Alumni 23% of the new result; the cap barely binds (uncapped 29.7% of the result before the route against 30%).

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.
