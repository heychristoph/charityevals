# Audit: misleadingness-evaluations-charityevals, round 6 (scoped verification)
Result: 0.01899 (was 0.01461, +30%; matches the notes); range 0.000 - 0.1611, 18% at or below zero; cause median 0.3010 (x0.063: pre-existing far-below, 0.049 before the route). Verdict: pass.
Model-sha: afccc82eca43f58a3518a5d2140f95a734f9430ae87779266501e309cd7c64d6
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Idea model (the new charity's first five years). 4.9 people = programme spending / $250k (@catastrophe.cost_per_work_year) / 2.5 x the running scale 0.70; valued at the model's own AI mix; alumni_value = min(fb_staff_value_uncapped, cap x max(0, outcome_without_alumni)), applied once; outcome_total = outcome_without_alumni + alumni_value. Uncapped is +87% of the result without the route, so the cap (30%) binds and the result is x1.300 exactly.
Preflight: 3 blocking, all pre-existing: INV-4 and shared-fact on catastrophe_relevant_share (0.75, copy of @forecasting_org.forecast_catastrophe_share) and shared-fact compute_per_year (id of @ai_work_benchmark.compute_per_year). No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Route shares sum to 99.9% (staff route 23%, others rescaled); gaps carry the staff route's value above its cap (+87%); write-up routes table agrees.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low |normalization | alumni_adj | The alumni value takes fb_evidence_adj, leverage_funging_adj and success_adj as well as the rule's missing-data and mobiliser steps. success_adj (x0.94) is a defensible idea-stage step (no staff if the charity never gets going); evidence and funging are 1 at the best guess. The cap binds, so the default does not move; the docs rule says only missing-data and mobiliser apply. | alumni_adj = fb_evidence_adj * fb_attribution_share * leverage_funging_adj * missing_data_adj * success_adj | Drop fb_evidence_adj and leverage_funging_adj from alumni_adj and write success_adj into the rule's idea-model note (docs/normalization.md, 9 December 2026 decision), or drop all three. | none at the best guess |
| 2 | low |presentation | write-up (How the model works) | The staff count's years per person is typed ('about 2.5 years each') instead of {{row:fb_staff_years_per_person}}. | write-up text | Use {{row:fb_staff_years_per_person}}. | none |
| 3 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
ai_catastrophe_chance, mobiliser_share, win_years_counted, missing_data_discount, the AI cut per $1M. The alumni route is 23% of the new result and the cap (not the uplift share or the wait) sets it: cap 10% to 50% gives 0.01607 to 0.02191.

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
