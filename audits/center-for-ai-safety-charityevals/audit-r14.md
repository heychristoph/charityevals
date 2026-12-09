# Audit: center-for-ai-safety-charityevals, round 14 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 3.582 years of healthy life per 1,000 dollars (0.003582 daly/$; range not re-run), was 3.376 (+6%). Verdict: fix needed.
Verdict: fix needed
Model-sha: 215584e99fca6629cd6bcb4d373be3814041f6d6c0d31f3f8b3b175ac39dca9f
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list); no new line.
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 10.36 people: WRONG BASE (finding 1): cost_total x ai_cost_share 90.4% / $250k / 2.5 includes the $2.95M of GPU compute cluster (256 A100s, Form 990 Part III line 4a); without it about 5.0 people.
- Cap and size: cap does not bind: alumni 3,690 = 6.1% of the model before the route (cap 30%); 5.75% of the new result; alumni_cap_share 0 gives 3.376 = old; own mix = AI only, ai_misuse_cost_share.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | double-counting | fb_staff_people | The people count is programme spending over the cost of a work-year, but 47% of CAIS's programme spending ($2,947,497 of $6,288,786) is the compute cluster, a purchase of GPU time, not staff. The count (10.4) is about twice the staff-funded work-years; the brief's check is staff, not compute. | charities/center-for-ai-safety.json lines (990 Part III 4a compute $2,947,497); model program_spend explainer; fb_staff_people explainer says the base is the risk-area spending | Add an observed row compute_cluster_spend = 2947497 (990 Part III line 4a, as the model already cites) and set fb_staff_people = (cost_total * (ai_cost_share + bio_cost_share + nuclear_cost_share + pol_cost_share) - compute_cluster_spend * overhead_ratio) / @catastrophe.cost_per_work_year / fb_staff_years_per_person: about 5.0 people. | result 3.582 -> about 3.475 (-3.0%); small, but the brief's people check fails |
| 2 | low | presentation | story last step | The last story step is the residual "years of healthy life for each [life]"; it now also carries the staff alumni's years (their deaths are not in the life count above it), so the per-life figure reads high by the alumni's share (about +30% where the cap binds). The total still equals the result. | story steps: `× {result / (1000 * deaths_averted * ...)}`; alumni deaths sit in fb_staff_deaths_averted, outside deaths_averted | Add to that step's text "(the later work of staff who move on included)", as the idea models' story did. | wording only |
| 3 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 4 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
AI catastrophe chance, Rethink's misuse cut per $1M, misuse share of CAIS's work, course uptake (5%), next dollar 40%; alumni are a 6% add.
