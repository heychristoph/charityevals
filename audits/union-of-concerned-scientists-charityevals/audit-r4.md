# Audit: union-of-concerned-scientists-charityevals, round 4 (scoped verification: staff-alumni family rule)

Result: 5.238 (was 4.029, +30.0%); alumni 23%; uncapped 31% of the rest, cap barely binds years of healthy life per $1,000. Verdict: pass (no high or medium; three lows).
Model-sha: d80d4cae45bbcab027ed27f022ec077bda0a46a1238984cc298a7d901ab6881b
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule of 9 December 2026 (docs/normalization.md; facts/catastrophe.json staff_* and alumni_cap_share; templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted). `git diff origin/main` on the model and its write-up. No source or scope re-audit.
Preflight: run on the model as it is now (one model at a time). 2 blocking, pre-existing and not in the diff: INV-4 hazard_harm_share and 'no gaps list'. Low: distributions.json out of date. None of these lines is in the diff; they are pre-existing and out of scope for this round (they do mean the model fails a full preflight until fixed).
Previous round: round 3.

## Checks
- Staff are the nuclear share only (ai, bio, pol shares 0; other_cost_share and gov_cost_share, the climate and food work, excluded): people 9.1 = cost_total x nuclear_cost_share / 250k / 2.5, valued at the nuclear mix only (the division is by nuclear share, not 0). Cap applied once. The food write-up is untouched. Story unchanged (residual).
- Result change: 4.029 -> 5.238 (+30%) as in the notes; uncapped/before 31% (34950/114469 = 30.5%).
- Shared facts added for the rule (staff_years_per_person, staff_share_working, staff_years_until_effect, alumni_cap_share): all four are judgments with ranges; McAleese's field-growth post fetched (about 1,100 FTEs in 2025, 300+100 in 2022: verified); GovAI report: 60% verified, 'a third' is not in the cited pages (finding below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | write-up | Biggest uncertainties | '0.82 to 43' for the nuclear cut (x0.1 / x10 gives 0.52 to 52 now, 0.40 to 40 without the route) is not reproduced by either; every typed result rises about x1.3 where the cap binds. | verified in this tree | Regenerate the range with the audit's sens run. | text only |
| 2 | low | formula | alumni_value | min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni) has no max(0, .) round the base, which the idea models have. If a draw's base value is negative the route would add to the loss (cap x a negative). A 2,000-draw simulation here has 0% of draws at or below zero, so no effect now. | verified in this tree | outcome_before_alumni -> max(0, outcome_before_alumni) in the template and the model. | none now |
| 3 | low | shared fact | staff_share_working (facts/catastrophe.json) | The fact's note says GovAI's alumni 'credit its fellowship with about a third of their later impact' and cites GovAI Annual Report 2025 pp. 11-12. Fetched: the report has the 60% (p. 11) but no 'a third'; that figure is in GovAI's 2024 Form 990 Part III, as govai-charityevals' fb_share_working explainer says. The input itself is a judgment (0.10), so no effect on the result. | verified in this tree | Cite the 990 Part III for the third and the Annual Report only for the 60%; add the quote. | none |
