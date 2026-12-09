# Audit: open-forecasting-contributions-charityevals, round 3 (scoped verification of fix B after round 2)
Result: 1.264e-4 daly/$ = 0.1264 years of healthy life per 1,000 dollars (range 0.000-1.610, 19% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round (result unchanged from round 2). Verdict: pass.
Verdict: pass
Model-sha: 4e7e415da20908abb8f1ca4b8d58c9999da61ba75bc27c5b582c886aad09e121
Rules: 0.10.1
Scope: unchanged from round 2 (idea model, grant of about five years to an existing platform); round 2 had no open high or medium, so this checks fix B's text lows and the row hosting_legal_admin, and what they touched.
Preflight: pass (no blocking line). Lows: generated/ stale (out of scope) and five typed-number prose lows (programme_share 87%, conditional_share 70%, conditional_counterfactual_adj 25%, unconditional_counterfactual_adj 10%, crowding_out_harm_share -2%).
Previous round: round 2 had only lows. Low 1 resolved: the alumni route note, row explainer and write-up table use {{row:fb_staff_people}} and "several times the result without the route"; no "1.6 people" or "+101%" remains (grep of model and write-up). The 23% share and 30% cap are unchanged. Low 2 resolved: the nuclear gap's explainer says "adds only a few percent (the merged model prints the two results)"; no "0.41 against 0.39" or "+6%" remains. Low 3 partly open (the prose lows above are the builder's).
hosting_legal_admin: typed again, 20000 (10000-50000), kind judgment, domain positive, explainer gives the basis (the host already runs a site, legal and accounting; only the grant's own hosting, data agreement and administration). Not a collision: facts/ai_work_benchmark.json no longer exists and nothing reads it, so preflight has no INV-4 or shared-fact line. Same value as before, so the result is unchanged (0.1264). Read in year-1 and later-years cost formulas only, no stale prose (the write-up names hosting without a figure).
Staff alumni (rule of 9 Dec): intact (cap binds, one min(), uplift only).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | prose rows | The five typed-number prose lows from preflight remain. | preflight | Replace each by its {{row:...}} token. | none |

## Sources checked
None re-fetched; round 2's list stands (AIRO repo and the Coefficient RFP unreachable, 403).

## Drivers
Unchanged: ai_catastrophe_chance, the misuse cut per million, mobiliser_share, win_years_counted, missing_data_discount; own os_open_value_adj, funder_act_rate, funder_share_bearing, host_keeps_open_chance, os_gap_adj (judgments).
