# Audit: mats-charityevals, round 9 (scoped verification)
Result: 2.695 (was 2.660, +1.3%; matches the notes); range 0.1276 - 25.59, 0% at or below zero; cause median 0.2477 (x10.9, 10.7 before the route). Verdict: pass.
Model-sha: 7e1ea24e882db72318a1d7692b49399daf59955f1a8936a1a2e3b54371c46e51
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Whole organisation as before; staff alumni route only. 2.2 people = $2.93M x AI 0.462 (the fellowship's 54% is out, so the staff who run it are not counted: conservative) / $250k / 2.5.
Preflight: 3 blocking, all pre-existing: INV-4 and shared-fact on hazard_harm_share (-0.01, copy of @forecasting_org.forecast_hazard_share) and 'no gaps list'. No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Cap 10% to 50%: no change (uncapped value is below the cap).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low |presentation | write-up line 29 | The inserted sentence 'These shares are of the result before the staff alumni route...' sits after a colon that introduces the adjustments table ('weighted by the healthy years each branch gives: These shares are...'). | writeups/mats-charityevals.md line 29 | Move the sentence to after the table, or end the previous sentence with a full stop. | none |
| 2 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |
| - | low | pre-existing | - | Pre-existing: INV-4/shared-fact hazard_harm_share, 'no gaps list'. | - | outside this change | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
ai_catastrophe_chance, the misuse cut per $1M, mobiliser_share, win_years_counted, missing_data_discount; the fellowship branch is 97% of the result. The alumni route is 1.3% of the new result and the cap never binds (uncapped 1.3% of the result before it).

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.
