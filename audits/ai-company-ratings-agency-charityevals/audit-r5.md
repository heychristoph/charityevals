# Audit: ai-company-ratings-agency-charityevals, round 5 (scoped verification: staff-alumni family rule, 9 December 2026)
Result: 0.1615 years of healthy life per 1,000 dollars (1.615e-4 daly/$; range not re-run), was 0.1242 (x1.30). Verdict: pass.
Verdict: pass
Model-sha: 9e77429bb89218ef7b4d61303aa12c5ce23c061d33fa7d65fe69de52576b6bb6
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule (counterfactual career uplift only, valued at the model's own mix, capped at @catastrophe.alumni_cap_share; facts/catastrophe.json staff_* and alumni_cap_share; proposal 2026-12-03-catastrophic-risk-staff-alumni.md, Status: adopted), read with `git diff origin/main` of the model and write-up. Programmes, spending year and sources are as the last passing audit.
Preflight: 4 blocking, all pre-existing (INV-4: ai_cf_misuse x3 copies of @forecasting_org counterfactual figures, hazard_harm_share); new this change: one low (prose types fb_staff_years_per_person as 2.5). Preflight was killed for memory by other jobs twice; the third run completed.
Previous round: no open high or medium from the last round; the only change since is this rule.

Checks: rows and formulas as the rule says (people x share working x discounted later work-years x the shared work-year cost x wait discount; own-mix deaths and future per $1M; covid share where bio; animal harm side effect; bridge rows; mobiliser_share once; missing-data step once; cap once); the result with alumni_cap_share set to 0 equals the previous result; the result change is what the workers' notes say.
- People: 4.34 people from the model's own Amsterdam work-year ($147k) while the alumni's later work is valued at the shared $250k: consistent with the notes (later work at the field's cost); no stipends, fellows or compute in the base.
- Cap and size: cap binds: alumni_cap_k 0.0708 (uncapped 2,976 = 4.24 x other 702); result x1.30; alumni 23.1% of new; alumni_cap_share 0 gives 0.1242 = old.
- Story: the last step is a residual, so the story still totals the result. Route, gap and write-up text name the route as modelled and agree with the rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | fb_staff_* explainers | Row explainers type shared figures; preflight prose low. | preflight low | Drop typed values from the explainers. | none |
| 2 | low | double-counting | fb_evidence_adj, fb_counterfactual_adj | Ranges on both rows reach the alumni although the rule applies only missing-data and mobiliser_share; both 1 at best. | alumni_uncapped_value | Use 1 for the alumni or note as intended. | none at best guess |
| 3 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, as the workers noted). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |
| 4 | low | source | staff_share_working (facts/catastrophe.json) and the route note | The anchor text says GovAI Annual Report 2025 (pp. 11-12) gives "about a third of their impact credited to the fellowship" (and the same words in the route note of the idea models). The report (fetched, PDF p. 12) has the 60% in a longer-term AI governance role a year after the fellowship and 81 fellows from 18,000 applications, but no "third" and no alumni-survey credit. | pdf text of https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf, p. 12: 60% and 18,000 verified; "third" absent. The third is the figure govai-charityevals reads from GovAI's 2024 Form 990 Part III. | In the fact's source note (and the three idea models' route notes, where they repeat it) credit the third to GovAI's 2024 Form 990 Part III as govai-charityevals does, or drop it; keep the report for the 60%. | none (the 0.10 is a judgment; wording) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working (anchor) | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified in part | PDF p. 12: "about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended"; 81 fellows and 18,000 applications also there. The "about a third" credit is not in this report (finding on the anchor). The 0.10 is a judgment. |
| staff_years_per_person, staff_years_until_effect | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | not fetched | judgments anchored on the field's age and turnover; no tenure survey exists |

## Drivers
rating uptake, counterfactual and misuse shares, mobiliser_share, missing_data_discount; the alumni add exactly the cap (the uncapped route is 4.2x the rest, so the 30% cap, not the uplift share, sets it).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
