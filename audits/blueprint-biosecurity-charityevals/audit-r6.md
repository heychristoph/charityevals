# Audit: blueprint-biosecurity-charityevals, round 6 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 1.795 years of healthy life per 1,000 dollars (0.001795 daly/$; range 0.1826-12.20, 0% of draws at or below zero, as audit-model prints them), was 1.381 (+30%). Verdict: fix needed.
Verdict: fix needed
Model-sha: 19823426d544667df5496bd3fb37410fd3ee8dbe0b91a4ee004e8111cf208d21
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list); no new line.
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 4.95 people from $3.10M / $250k / 2.5; 10 employees on the 2024 return plus contractors; the research grants to universities in the base are small ($12.5k Schedule I, $96k contractors), so the count is sensible.
- Cap and size: cap binds: uncapped 3,880 vs 0.3 x 11,551 = 3,465; alumni 23.1% of new; alumni_cap_share 0 gives 1.381 = old; own mix = bio only, covid share set.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "What drives the result" / "Biggest uncertainties" | Figures typed in the write-up were not refreshed and now differ from the live model by 10-30% because the alumni route moved the result: "the Long-run set ... about 25" is now 32.4 (was 24.9 before); "at an 8% discount rate about 1.4" is now 1.5; "at one year 0.34, at twenty 4.9" is now 0.39 and 5.5; "extinction figure ... 0.89 to 8.7" is now 1.0 to 9.8; "from 0.58 to 3.4" is now 0.65 to 3.8 (audit-model tornado). | Live values: scripts/audit-model.ts tornado and the Long-run set (discount_rate 0.001, never_started_weight 1) at the default settings; the typed Long-run figure matched the old model (cap 0) and not the new. | Retype the figures as listed, or replace them by live tokens where one exists. | typed figures 10-30% below the live ones |
| 2 | low | presentation | story last step | The last story step is the residual "years of healthy life for each [life]"; it now also carries the staff alumni's years (their deaths are not in the life count above it), so the per-life figure reads high by the alumni's share (about +30% where the cap binds). The total still equals the result. | story steps: `× {result / (1000 * deaths_averted * ...)}`; alumni deaths sit in fb_staff_deaths_averted, outside deaths_averted | Add to that step's text "(the later work of staff who move on included)", as the idea models' story did. | wording only |
| 3 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 4 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
mobiliser_share, win_years_counted, bio catastrophe cut per $1M, missing_data_discount, next dollar; alumni add exactly the cap.
