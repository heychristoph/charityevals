# Audit: allfed-charityevals, round 9 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 9.211 years of healthy life per 1,000 dollars (0.009211 daly/$; range 0.4599-81.48, 0% of draws at or below zero, as audit-model prints them), was 7.086 (+30%). Verdict: fix needed.
Verdict: fix needed
Model-sha: a85808c830032c437bbf0c0b4cec073708a766cd880c53e981fab3f6dcf36b46
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 1 blocking, pre-existing (no gaps list); no new line.
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 1.46 people: (cost_total x (ai+bio+nuclear+pol shares, other_cost_share left out) / $250k / 2.5); ALLFED's spending is research, awareness and policy, no grants or compute; sensible.
- Cap and size: cap binds: uncapped 4,521 vs 0.3 x 12,856 = 3,857; alumni 3,857 = 23.1% of the new result; alumni_cap_share 0 gives 7.086 = old; own mix = nuclear and bio by cost share, covid share set.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "What drives the result" / "Biggest uncertainties" | Figures typed in the write-up were not refreshed and now differ from the live model by 10-30% because the alumni route moved the result: "the result rises to about 17" with the Long-run set is now 19.8 (was 15.2 before this change, so +30%; the typed figure was already 12% off); "from 1.1 to 80" is now 1.2 to 90 (tornado 1.165-89.67). | Live values: scripts/audit-model.ts tornado and the Long-run set (discount_rate 0.001, never_started_weight 1) at the default settings; the typed Long-run figure matched the old model (cap 0) and not the new. | Retype the figures as listed, or replace them by live tokens where one exists. | about 14-16% too low in the write-up |
| 2 | low | presentation | story last step | The last story step is the residual "years of healthy life for each [life]"; it now also carries the staff alumni's years (their deaths are not in the life count above it), so the per-life figure reads high by the alumni's share (about +30% where the cap binds). The total still equals the result. | story steps: `× {result / (1000 * deaths_averted * ...)}`; alumni deaths sit in fb_staff_deaths_averted, outside deaths_averted | Add to that step's text "(the later work of staff who move on included)", as the idea models' story did. | wording only |
| 3 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 4 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
nuclear catastrophe cut per $1M (sourced estimate, ten-fold range), mobiliser_share, win_years_counted, missing_data_discount, nuclear_evidence_adj (judgments); staff alumni are the cap judgment.
