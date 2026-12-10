# Audit: ai-incident-investigations-charityevals, round 6 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 0.3232 years of healthy life per 1,000 dollars (3.232e-4 daly/$; range 0.000-3.269, 21% of draws at or below zero, as audit-model prints them), was 0.2486 (x1.30). Verdict: pass.
Verdict: pass
Model-sha: 49a302c0774077527175e76547b41d0376d599551b21d393e444021e786b4d3b
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 4 blocking, all pre-existing (INV-4 / shared-fact: ai_effect_lag = @ai_work_benchmark.ai_effect_lag, catastrophe_relevant_share = @forecasting_org.forecast_catastrophe_share); new this change: one low (prose types fb_staff_years_per_person as 2.5).
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 4.06 people (programme spending / $250k shared work-year / 2.5 years x running scale); the model's outside costs (about a sixth) are left in, so up to ~17% high; the cap binds so the result does not move.
- Cap and size: cap binds: alumni_cap_k 0.468 (uncapped alumni 1,228 vs 0.3 x other routes 1,915 = 575); result = 1.30 x without; alumni share of new result 23.1%; checked headline with alumni_cap_share 0 = 0.2486 = the old result.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | fb_staff_*_per_million rows, fb_staff_share_working, fb_staff_years_per_person explainers | Row explainers type the shared figures ("catastrophe.staff_years_per_person, 2.5, 1.5 to 4"); preflight prose low: types row fb_staff_years_per_person as 2.5. | preflight low | Drop the typed values from the explainers (name the fact only). | none |
| 2 | low | double-counting | fb_evidence_adj, fb_counterfactual_adj | The alumni path takes fb_evidence_adj (0.7-1.2) and fb_counterfactual_adj (0.8-1) although the rule applies only missing-data and mobiliser_share (counterfactual is the uplift). Both are 1 at the best guess, so the result is unchanged; at the low end the counterfactual cuts the uplift a second time. | alumni_uncapped_value formula | Set both rows' alumni use to 1 (formula 1, as fb_attribution_share_shared already is) or note the range as intended. | none at best guess; range only |
| 3 | low | structure | fb_staff_work_years_span | Counts the outside (non-staff) costs, about a sixth of the budget, as staff work-years (the explainer says so). | row explainer | Use program_expenses less non_staff_costs. | none (cap binds) |
| 4 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 5 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
ai_catastrophe_chance, misuse cut per $1M, mobiliser_share, win_years_counted, missing_data_discount (all judgments or shared estimates; none new). The alumni add exactly the cap (30%, 10-50%, judgment, reference class: owner decision of 9 Dec 2026).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
