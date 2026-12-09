# Audit: ai-adoption-benchmark-charityevals, round 7 (scoped verification of the fix after round 6; MECE against ai-research-work-benchmark-charityevals)
Result: 2.691e-6 daly/$ = 0.002691 years of healthy life per 1,000 dollars (range 0.000–0.02976, 21% of draws at or below zero, as audit-model prints them); cause median 0.3010 (×0.00894). Verdict: pass.
Model-sha: 3c77205f336856b896eb9e5f7a8a95ffed84033bff5407caf000eeaeaa415a50
Rules: 0.10.1
Scope: unchanged (the owner's pitch, both aims, a new nonprofit's first five years, about $5.85M, no accounts); only round 6's highs and mediums and the changes made for them.
Preflight: pass (no blocking line); lows: stale generated/distributions.json, five typed numbers in prose (fb_staff_years_per_person, fb_staff_share_working, alumni_cap_share, other_uses_side_effect, automation_share).
Previous round (round 6): finding 1 (high) resolved; 2 (high) resolved; 3 (medium) resolved; 4 (medium) resolved; 5 (medium) resolved. Lows 6 and 7 resolved; 8 and 9 left (lows).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | prose | Five typed numbers in prose (fb_staff_years_per_person "2.5", fb_staff_share_working "10%", alumni_cap_share "30%", other_uses_side_effect "8%", automation_share "60%"), plus the lab_counterfactual_adj explainer repeats a list of competitors twice (Anthropic's exposure index, arXiv 2603.01203, California tracker, JobBench and ALE appear two times each). | preflight; row text | Use {{row:...}} for the five; delete the duplicated sentence; run summaries.ts. | none |
| 2 | low | consistency | lab_counterfactual_adj | Set to 0.2 here but 0.3 in the sibling for the same labour index; the labour branch carries about 0.03% of value, so it moves nothing. | rows | Set both to the same best (0.2, the one anchored on the newer work). | ~0 |

## Round 6 findings, one by one
1. High, catastrophe_relevant_share id (resolved). Preflight no longer blocks. The fixer kept the own 0.55 (0.3-0.8) and added INV-4 and shared-fact waivers against @forecasting_org.forecast_catastrophe_share (a literal-value match after the central rename of the forecasting rows); the reason, a different quantity (share of demonstrations and briefings, not forecasts), holds; the row's explainer says what it is.
2. High, hazard_harm_share (resolved). No longer flagged after the central rename; kept -0.015 (-0.05 to 0); explainer, gap and route texts say -1.5% (-5% to 0), matching the value.
3. Medium, 17 typed rows twice (resolved correctly). facts/ai_work_benchmark.json (21 rows) holds them; each fact value, range, domain and kind equals the model's earlier row exactly (checked all 21 against the pre-move model, git 5b966632^: employer_cost_uplift 0.15/0.25/0.35, sal_economist 110k/124,720/140k, sal_ops 90k/102,320/115k, place_pay_factor 0.55/0.85/1.2, fte_ops 0.3/0.6/1.2, paid_hours 15/30/60, automation_share 0.3/0.6/0.9, pipeline_compute 15k/40k/150k, legal 30k/60k/150k, security 10k/25k/60k, hosting 5k/20k/60k, admin 10k/20k/50k, third_party 15k/30k/70k, setup 20k/40k/100k, compute 40k/120k/400k, ai_effect_lag 0.5/1.5/3, lab_policy_dollars 30/200/1000, lab_gap_closed 0.0002/0.002/0.01, lab_effect_lag 1/2/4, other_uses 0/0.08/0.25, privacy -0.05/-0.01/0). The model rows keep their ids as formula rows `@ai_work_benchmark.<id>` with the fact's range shown, sources (BLS, arXiv 2510.04374, AISI blog) are in the fact. None of the 21 ids is a row of any build-cea template or of another fact file; preflight shows no shared-fact line for either benchmark model. One side effect outside this model: it created a blocking id match in threat-modeling-institute-charityevals (ai_effect_lag), reported in that audit.
4. Medium, alumni and mobiliser_share (resolved). alumni_adj = success_adj * missing_data_adj * leverage_funging_adj * mobiliser_share in both models, explainer updated; at the best guess the cap binds so the result does not move.
5. Medium, competitors and counterfactual (resolved). ai_misalignment_counterfactual_adj best 0.2 (0.08-0.45) and lab_counterfactual_adj 0.2 (0.1-0.6), with JobBench (arXiv 2605.26329), Agents' Last Exam (2606.05405), arXiv 2603.01203, California's tracker, the exposure index and Economic Index named in the explainers and write-up. Result 0.0040 to 0.0027, as the scratch run predicted (-33%). Two names (AutomationBench, the exposure index) have no verified URL; cited by name only, low.
6/7 (low, resolved). The write-up sentence on the budget barely moving value per dollar and lab_cost_share as the main difference is in; participant_hourly_pay 50 (25-100) anchored on BLS economists $59.96/h.

## Checks
- Peers: 0.0089× the cause median still prints as medium "far-below"; the cause was found in round 1/6 (total adjustment about 0.013 on a typical 5 deaths per $1M cut, the labour half 0.03% of value), not a missing row.
- MECE with ai-research-work-benchmark-charityevals: the 21 shared rows now read one figure; the 11 differing values are the declared variant (panel, task count and hours, grader pay, lab share 0.5 vs 0.2, relevance 0.55 vs 0.75, counterfactual, speed-up -12% vs -20%, hazard -1.5% vs -4%). The pair stays alternatives, never summed.
- Staff-alumni rule intact (own full cost, uplift only, wait, cap).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| sal_economist | bls.gov/ooh/.../economists.htm | verified in round 6 ($124,720, $59.96/h); fact keeps the same source and value | now in the fact |
| competitors (JobBench, ALE, 2603.01203) | arxiv.org | not re-fetched; named with the ids found in round 6's search | low |

## Drivers
ai_catastrophe_chance (shared judgment), extinction cut per $1M (shared estimate), mobiliser_share, win_years_counted, research_uptake_adj (judgment, no anchor on decisions changed), the counterfactual share. Most improving: a named user of the index.
