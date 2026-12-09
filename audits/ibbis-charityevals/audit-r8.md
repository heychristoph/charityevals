# Audit: ibbis-charityevals, round 8 (scoped verification)
Result: 2.711 (was 2.086, +30%; matches the notes); range 0.2680 - 20.28, 0% at or below zero; cause median 0.2477 (x10.9). Verdict: fix needed.
Model-sha: 08f411992e47f5d0e5b56410d425eaa3e28e4008d24bcc8a2da9142dcd55aa0b
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Whole organisation as before; staff alumni route only. 3.7 people = $2.34M x 100% bio / $250k / 2.5; no fellowship branch (fb_people 0); COVID-scale part of the bio mix valued at covid_value_per_death (fb_staff_covid_share 0.22, as the model's own uov_bridged does).
Preflight: 1 blocking, pre-existing: no gaps list (templates.md Convention 14): pre-existing, not from this change. No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Cap 10% to 50% gives 2.29 to 2.84: the result is set by the cap judgment, not the uplift share.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium |presentation | write-up: Biggest uncertainties, 'What drives' | Typed results are not live after the route (+30%): win_years_counted 1 to 20 'a 0.52 to 7.3'; the pandemic cut 'about 1.3 to 13'; next dollar 26% to 95% '1.0 to 3.8'; Long-run set 'about 37'. 'What drives' gives shares of the result (about half, 37%) without saying they are before the route (ICAN's and MATS's write-ups say so). | tornado: win_years_counted 0.5856 - 8.277; bio_catastrophe_cut 1.475 - 15.08, bio_extinction_cut 1.508 - 14.75; @next_dollar.ibbis 1.175 - 4.293; Long-run set 47.1 (computed) | Replace with 0.59 to 8.3; about 1.5 to 15; 1.2 to 4.3; about 47; add 'These shares are of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result.' to 'What drives the result'. | none on the result; text off by up to 30% |
| 2 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |
| - | low | pre-existing | - | Pre-existing blocker 'no gaps list'. | - | outside this change | none |
| - | low | pre-existing | - | Result is 10.9x the ranked cause median (was 8.4x before the route; 10x is the lint's line): the row is found (the family's bio per-death cuts and the +30% cap step), no new defect. | - | outside this change | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
mobiliser_share, win_years_counted, the bio catastrophe and extinction cuts per $1M (estimates), missing_data_discount, bio_evidence_adj. Alumni 23% of the new result: the cap (30%) binds; uncapped it would be 36% of the result before the route.

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.
