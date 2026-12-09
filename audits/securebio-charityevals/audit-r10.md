# Audit: securebio-charityevals, round 10 (scoped verification: staff-alumni family rule)

Result: 2.458 (was 1.891, +30.0%); alumni 23%; uncapped 37% of the rest, cap binds years of healthy life per $1,000. Verdict: fix needed (1 medium, text only).
Model-sha: 1243c2d2397d59e75f74e2e2c3392c620373dbb05d0698e7174c5ba100b5e4dc
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule of 9 December 2026 (docs/normalization.md; facts/catastrophe.json staff_* and alumni_cap_share; templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted). `git diff origin/main` on the model and its write-up. No source or scope re-audit.
Preflight: run on the model as it is now (one model at a time). 2 blocking, pre-existing and not in the diff: INV-4 bio_years_until_effect and 'no gaps list'. Lows: lint range lines, distributions.json out of date. None of these lines is in the diff; they are pre-existing and out of scope for this round (they do mean the model fails a full preflight until fixed).
Previous round: round 9.

## Checks
- Diff read: same twelve rows. Own mix = AI 22% (ai_cost_share 0.221) + bio remainder, covid share (bio_cost_share x bio_deaths x bio_covid_scale_share over the total) feeds fb_staff_uov; people 6.8 = cost_total / 250k / 2.5; no fb_people. Cap applied once. Story unchanged (residual step). Write-up row references exist.
- Result change: 1.891 -> 2.458 (+30%) as in the notes; cap 0.1 / 0.5 -> 2.080 / 2.585.
- Shared facts added for the rule (staff_years_per_person, staff_share_working, staff_years_until_effect, alumni_cap_share): all four are judgments with ranges; McAleese's field-growth post fetched (about 1,100 FTEs in 2025, 300+100 in 2022: verified); GovAI report: 60% verified, 'a third' is not in the cited pages (finding below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | write-up | Biggest uncertainties (writeups/securebio-charityevals.md) | Typed figures are stale. Re-run here: years-counted slider 1 to 20 -> 0.53 to 7.5 (text 0.47 to 6.7; the model without the route gives 0.41 to 5.8, so the text was already out); next dollar 17% to 85% -> 0.85 to 4.3 (text 0.76 to 3.8; without the route 0.66 to 3.3). The pandemic-figure range 'about 1.6 to 7.9' is also a result and rises by the same factor (about x1.3). | verified in this tree | Replace with 0.53 to 7.5, 0.85 to 4.3 and regenerate the pandemic-figure range with the audit's sens run. Text only. | text only |
| 2 | low | formula | alumni_value | min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni) has no max(0, .) round the base, which the idea models have. If a draw's base value is negative the route would add to the loss (cap x a negative). A 2,000-draw simulation here has 0% of draws at or below zero, so no effect now. | verified in this tree | outcome_before_alumni -> max(0, outcome_before_alumni) in the template and the model. | none now |
| 3 | low | shared fact | staff_share_working (facts/catastrophe.json) | The fact's note says GovAI's alumni 'credit its fellowship with about a third of their later impact' and cites GovAI Annual Report 2025 pp. 11-12. Fetched: the report has the 60% (p. 11) but no 'a third'; that figure is in GovAI's 2024 Form 990 Part III, as govai-charityevals' fb_share_working explainer says. The input itself is a judgment (0.10), so no effect on the result. | verified in this tree | Cite the 990 Part III for the third and the Annual Report only for the 60%; add the quote. | none |
