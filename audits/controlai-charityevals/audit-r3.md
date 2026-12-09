# Audit: controlai-charityevals, round 3 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 0.02270 years of healthy life per 1,000 dollars (2.270e-5 daly/$; range not re-run), was 0.01746 (+30%). Verdict: pass.
Verdict: pass
Model-sha: 4a9ac1cc4b4d4204cae636beecb7127f2399fee04cda309594013b140f429d52
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: pass: no line at all (0 blocking).
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 3.26 people from cost_total $2.04M x 100% / $250k / 2.5 (about 11 staff on lower UK pay; ads and creator spending are in the base but the count stays under the staff count); sensible.
- Cap and size: cap binds: uncapped 46.7 vs 0.3 x 125.2 = 37.6; alumni 23.1% of new; alumni_cap_share 0 gives 0.01746 = old; own mix = AI only.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | routes | Route shares now sum to 0.993 (1.0 before): the shares of the other routes were scaled by 1 - 0.23 and rounded. | sum of routes[].share | Rescale to sum to 1 (add the 0.007 to the largest route). | none |
| 2 | low | presentation | story last step | The last story step is the residual "years of healthy life for each [life]"; it now also carries the staff alumni's years (their deaths are not in the life count above it), so the per-life figure reads high by the alumni's share (about +30% where the cap binds). The total still equals the result. | story steps: `× {result / (1000 * deaths_averted * ...)}`; alumni deaths sit in fb_staff_deaths_averted, outside deaths_averted | Add to that step's text "(the later work of staff who move on included)", as the idea models' story did. | wording only |
| 3 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 4 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
chance of an AI catastrophe, briefing and campaign multipliers (judgments), mobiliser_share, missing_data_discount; alumni add exactly the cap. Route list and gap list updated consistently (staff route modelled, old gap removed).
