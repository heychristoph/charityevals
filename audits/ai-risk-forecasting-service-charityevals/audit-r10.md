# Audit: ai-risk-forecasting-service-charityevals, round 10 (scoped verification of round 9's fix)
Result: 3.620e-4 daly/$ = 0.3620 years of healthy life per 1,000 dollars (range 0.000-3.868, 23% of draws at or below zero, as audit-model prints them); cause median 0.2477 (x1.461). Verdict: pass.
Verdict: pass
Model-sha: 3eac372f7cc862ce948d7ff08180bdf379c14707919ad44c5a1752d851cc5006
Rules: 0.10.1
Scope: as round 9; only round 9's one medium and what its fix touched.
Preflight: pass (lows: stale simulation and the pre-existing typed-number lows in prose).
Previous round: finding 1 (medium) resolved. The alumni route note and write-up line 112 now say "(now {{result}} years of healthy life per $1,000)", with "about 30%" (live: cap 0.3 binds, alumni 23% of the result); the funders' branch reads 59% in the route table, gap, notes and write-up (scratch in r9: 0.148 without it of 0.362), open-source 8%, audits 6%; the typed "0.387 to 0.503" and "0.41 against 0.39" are gone from the model and write-up (grep clean). Result unchanged at 0.3620 (prose only). Findings 2 and 3 were lows.

Checks. The nuclear and policy-biosecurity text no longer types two results ("a few percent, set nuclear_bio_included to 1 to see both results"). By scratch run with the row at 1 the result is 0.393 (+8.5%), so "a few percent" slightly understates it; within the ranges and a ruled-out version, so low. Staff alumni intact (cap k 0.170, applied once).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | nuclear gap, route note, row explainer, write-up lines 68 and 72 | "A few percent" for adding nuclear and policy-biosecurity questions; scratch run with nuclear_bio_included = 1 gives 0.393 against 0.362 (+8.5%). | scratch run of audit-model | Say "under 10%" or "about 8%". | none |
| L2 | low | presentation | prose rows | Typed-number lows (spotcheck_rate, programme_share, os_catastrophe_share, advisers' hours and others), pre-existing. | preflight lows | Use {{row:...}}. | none |
| L3 | low | presentation | generated/distributions.json | Out of date. | preflight | Run summaries.ts. | range only |

## Sources checked
Nothing new to fetch: round 9's fix touched prose only; the AIRO code claim is as in round 9 (github.com/forecastingresearch/airo unreachable from this environment).

## Drivers
ai_catastrophe_chance, the misuse cut per million, mobiliser_share, win_years_counted, missing_data_discount, then the funders' branch (forecast_grant_choice_gain, funder_share_bearing, funder_counterfactual_adj, funder_act_rate), all judgments.
