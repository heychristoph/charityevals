# Audit: frontier-lab-accountability-charityevals, round 5 (scoped verification: staff-alumni family rule)
Result: 0.9575 years of healthy life per $1,000 (range 0.000-9.349, 19% of draws at or below zero); cause median 0.2477 (x3.9). Verdict: pass.
Model-sha: 96755600d4f71bab84cd62cd0c6cd9d9bc3fcbffbb68fd8cfe5757002b5262ae
Rules: 0.10.1
Scope: Staff-alumni route only; the idea's five-year budget ($4.51M). Idea model (theoretical).
Preflight: 3 blocking, all pre-existing (INV-4 outside_costs_at_scale and hazard_harm_share; shared-fact hazard_harm_share), plus a pre-existing medium (team_size_at_scale typed in another model); new lows: prose '2.5'; generated/distributions.json out of date.
Previous round: r4 passed; no high or medium carried.

## Checks
- Diff against the merge base: nine fb_staff_* rows added; fb_deaths_averted, fb_future_dalys and future_animal_harm gain the staff terms (no credit share; own-mix deaths and future per million = ai_deaths_per_million / ai_future_per_million); fb_attribution_share_shared made the formula 1 (was an unused judgment 0.5 to 1); fb_attribution_share = shared x mobiliser_share x alumni_cap_k; new alumni_cap_share (@catastrophe), alumni_other_value, alumni_uncapped_value, alumni_cap_k. The idea model's staff route runs through its otherwise unused field-building branch (fb_cost_share 0, fb_people 0), so there is no fellows/stipend double count.
- Result: 0.7366 before the route to 0.9575 with it (alumni_cap_share 0 reproduces 0.7366 exactly); the cap binds at the defaults (alumni_cap_k 0.520), so the alumni are 23% of the result, as the notes say. Scratch runs: cap 0.1 / 0.3 / 0.5 gives x1.10 / x1.30 / 1.50; uplift share 0.03 gives x1.17 (cap not binding there); so the cap is applied once and exactly. Own mix = ai_misuse_cost_share 0.336.
- People: program_expenses / @catastrophe.cost_per_work_year / 2.5 x scale_share_if_running (shared success/survival ratio). Cuts on the alumni: the model's total_adj (missing data, success step, leverage) and the evidence/counterfactual factors of the field-building branch (best 1) and mobiliser_share; the cap is taken on w-weighted values, so it holds as a share of the other routes' value.
- npm run check story check passes; the last step is the residual result / (steps above), so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | fb_evidence_adj, fb_counterfactual_adj (ranges 0.5 to 1.0 / 1.2) | The family rule applies only missing data and mobiliser_share to the alumni (counterfactual is the uplift share). Here the field-building branch's evidence and counterfactual factors (ranged, best 1) also cut the alumni, and total_adj's success and leverage steps and the benefit/harm multiplier apply too. At the defaults nothing moves (best 1, cap binds); in draws with both at 0.5 the result is x1.17 (x1.14, x1.09 in the other two idea models) instead of x1.30 (scratch run). | see finding | Pin fb_evidence_adj and fb_counterfactual_adj to 1 (formula, no range) as in the running models, or say in their explainers that the replacement question is the pending displacement proposal's. | none at the defaults; -10% to -16% in the low corner |
| 2 | low | missing-adjustment | gaps | The old staff gap was deleted and no gap names what the cap leaves out: the alumni's value above the cap (uncapped is the multiple of the other routes' value stated in the route note, against a 30% cap) and their later work beyond the uplift. The cap is an owner decision, but the omission is a known effect left out. | see finding | Add a left-out gap: 'Staff alumni's value above the cap and their later work beyond the job's uplift', with its size, raises the result (as the two-idea batch's models do). | none (text) |
| 3 | low | presentation | fb_staff_years_per_person explainer | Preflight low (new): prose types row fb_staff_years_per_person as '2.5' in the explainer. | see finding | Write '{{row:fb_staff_years_per_person}}' (and the 10%, 4 years, 30% likewise). | none (text) |
| 4 | low | source | route note: 'GovAI Annual Report 2025 ... about a third of their impact credited to the fellowship' | Fetched the report (cdn.governance.ai, 28 pages): it gives the 60% (p. 12, 'about 60% of our alumni have settled into a longer-term role in AI governance a year after their fellowship ended') and no 'third'. The third is govai-charityevals' reading of GovAI's Form 990 Part III alumni survey. | see finding | Cite the 990 for the third (as govai-charityevals does) or drop the clause; same fix in facts/catastrophe.json staff_share_working's note. | none (text) |
| 5 | low | units | fb_staff_work_years_span explainer | Copied text says the outside costs are 'about a sixth of the budget'; here they are 120,000 of a 1.37M full-size year (9%). The count (4.3 people) includes them: no effect at the defaults (cap binds, alumni_cap_k 0.52). | see finding | Say 'about a tenth' or take the outside costs out of the count: (program_expenses - outside_costs_at_scale x (years_counted - 1) x later_years_scale_share x programme_share) / cost_per_work_year. | none at the defaults |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| route note, GovAI 60% | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified (60%); 'a third' unsupported | see finding 4 |

## Pre-existing, not introduced by this change (out of scope)
- Preflight INV-4 outside_costs_at_scale = @ai_work_benchmark.compute_per_year; INV-4 / shared-fact hazard_harm_share; medium shared-fact team_size_at_scale.

## Drivers
Top drivers: ai_catastrophe_chance, the misuse cut per $1M, mobiliser_share, win_years_counted, missing_data_discount.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
