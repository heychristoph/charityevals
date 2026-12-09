# Audit: metr-charityevals, round 7 (scoped verification)
Result: 0.03024 (was 0.02382, +27%; matches the notes); range 0.001811 - 0.2047, 0% at or below zero; cause median 0.3010 (x0.100). Verdict: fix needed.
Model-sha: fed64728e4f240621dbbf3a9e11c5bb5d2b4e8c93ef580e199b4b7db4c46d76d
Rules: 0.10.1
Scope: the staff-alumni family rule only (9 December 2026: counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; template proposal 2026-12-03 'Status: adopted'). Not a source or scope re-audit. Whole organisation as before (no scope re-audit); staff alumni route only. 13.2 people = $8.23M x 100% AI share / $250k per work-year / 2.5 years.
Preflight: 1 blocking, pre-existing: no gaps list (templates.md Convention 14): pre-existing, not from this change. No line from this change. Pre-existing lines are out of scope and listed as lows.
Previous round: the last audit passed with no open high or medium; nothing carried over.

Checks done: rows and formulas read and compared with the family's rows (identical in the six running models); values re-computed with the engine; cap, uplift, wait, mix and result change compared with the notes. People are staff only (no fellows, stipends or compute counted twice); alumni valued at the model's own mix (not the field's); the cap applied once (min of uncapped and cap x value before the route, or the exact x1.30 where the others' cap form is used); only the rule's adjustments applied to the alumni value; no double cut or count (alumni rows stay out of deaths_averted and the story figures; the story's last step is the residual, so it still totals the result). Alumni 21% of the new result; cap 10% to 50% gives 0.0262 to 0.0302 (the default is just under the cap).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium |presentation | write-up: Biggest uncertainties, 'What drives' | Typed results are not live after the route (+30% at the default, +9% to +30% at the ends): ai_catastrophe_chance 0.0038 to 0.5 'moves from 0.0021 to 0.27'; Rethink's misalignment cut 'from 0.0080 to 0.22'; cybersecurity counted as misuse (10%) 'would be 0.29'; Long-run value set 'about 0.65'. | audit-model tornado: ai_catastrophe_chance 0.002298 - 0.3024; ai_extinction_cut_per_million 0.008758 - 0.2450; ai_misuse_cost_share 0.1 -> 0.3190; Long-run set (discount 0.001, never_started_weight 1) 0.84 (computed) | Replace with 0.0023 to 0.30; 0.0088 to 0.25; 0.32; about 0.84 (or turn them into {{row:}} / recompute with scripts/audit-model.ts after any change). | none on the result; text off by 9% to 30% |
| 2 | low |source | fact staff_share_working (facts/catastrophe.json), restated in this model's alumni text | The fact's source note says GovAI's alumni credit the fellowship with "about a third of their later impact" under the Annual Report 2025 (pp. 11-12). The report has the 60% (fetched, p. 11) but not the third; govai-charityevals' own explainer takes the third from the 2024 Form 990 Part III. | grep of the fetched PDF: no "third" except "third-party" | Reword the note: cite the 60% to the report and the third to the 2024 Form 990 Part III (as govai-charityevals does), or drop the third; the 10% stays a judgment. | none (the fact is a judgment below its anchor) |
| - | low | pre-existing | - | Pre-existing blocker 'no gaps list' (templates.md Convention 14); the model has no routes/gaps lists to update for the new route. | - | outside this change | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified | 'approximately 600 FTEs working on technical AI safety and 500 ... non-technical (1100 in total)' (2025); no tenure survey, so the 2.5 and 4 years are judgments |
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); the 'third' unsupported there | 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended' (p. 11); the third is not in the report (see the low source finding) |
| alumni_cap_share | owner decision 9 December 2026 (docs/normalization.md) | verified | the rule text matches the rows |

## Drivers
ai_catastrophe_chance (judgment), the AI cut per $1M (estimate), mobiliser_share (judgment), win_years_counted (judgment), ai_misuse_cost_share (judgment). The alumni route sits behind the cap: uncapped it is 27% of the result before it, the cap 30% does not bind at the best guess (alumni 21% of the new result, uncapped/before 27%), so the +27% here is set by the 10% uplift share and the missing-data and mobiliser steps, not by the cap.

Notes for the owner: in every model where the cap binds the result rises by exactly the cap share of the rest (x1.30 at the default), so the headline moves with the alumni_cap_share judgment (10% to 50%), not with the uplift share, years per person or wait.
