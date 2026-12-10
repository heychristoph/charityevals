# Audit: ai-character-evaluator-charityevals, round 5 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 0.01027 years of healthy life per 1,000 dollars (1.027e-5 daly/$; range as the page shows it not re-run), was 0.007899 (x1.30). Verdict: pass.
Verdict: pass
Model-sha: 8211c90611194f68a6caf221f312ae3ab653e9e44122efb200b1b21385dad2bb
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 1 blocking, pre-existing (INV-4 outside_costs_at_scale = @ai_work_benchmark.pipeline_compute_per_year); pre-existing medium shared-fact team_size_at_scale; new this change: one low (prose types fb_staff_years_per_person as 2.5).
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 3.87 people (same recipe; outside costs, API calls and raters, about a sixth, left in).
- Cap and size: cap binds: alumni_cap_k 0.175 (uncapped 110.9 vs 0.3 x 64.7 = 19.4); result x1.30; alumni 23.1% of new; alumni_cap_share 0 gives 0.007899 = old.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | fb_staff_* explainers | Row explainers type the shared figures (2.5, 10%, 4); preflight prose low. | preflight low | Drop typed values from the explainers. | none |
| 2 | low | double-counting | fb_evidence_adj, fb_counterfactual_adj | Same as the other idea models: ranges on both rows reach the alumni although the rule applies only missing-data and mobiliser_share; both 1 at the best guess. | alumni_uncapped_value formula | Use 1 for the alumni or note it as intended. | none at best guess |
| 3 | low | structure | fb_staff_work_years_span | Outside costs (about a sixth) counted as staff work-years. | row explainer | Use program_expenses less outside costs. | none (cap binds) |
| 4 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 5 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
power_catastrophe_share and misuse share, uptake and counterfactual judgments, mobiliser_share, missing_data_discount; the alumni add exactly the cap.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
