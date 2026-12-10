# Audit: ai-worm-monitoring-charityevals, round 7 (scoped verification of round 6's fixes)
Result: 2.468e-5 daly/$ = 0.02468 years of healthy life per 1,000 dollars (range 0.000-0.3211, 19% of draws at or below zero, as audit-model prints them); cause median 0.3010 (x0.0820). Verdict: pass.
Verdict: pass
Model-sha: 8dc15fefd9d7cad0be370feee15263b604c3ff38e97b8ec40a02ca28c8327be0
Rules: 0.10.1
Scope: as round 6 (honeypot agents, five years' budget of a new charity); only round 6's mediums and what the fixes touched.
Preflight: pass (low: stored simulation out of date).
Previous round: finding 1 (medium) resolved. Live values: ai_misuse_value_share 0.9916, detection_uptake_adj 0.21, deception_counterfactual 0.3, alumni_cap_k 0.0053; routes now misuse 0.73, unintended 0.007, lures 0.034, alumni 0.23, and the catch-alls and harms exactly as I listed; the write-up table matches (73%, 0.7%, 3%, 23%); the three "under 1% of the value" phrases on the lures are "about 3% of the result" (the one remaining "under 1% of the value" is the unintended-replication route's own, 0.7%, which is right); the lure paragraph reads {{range:deception_counterfactual}} and {{row:deception_counterfactual}}. Finding 2 (low) fixed too ("a judgment from a rough base rate, not a measured one").

Checks. employer_cost_load is typed again (0.25, 0.2-0.35, judgment, no shared fact exists now that facts/ai_work_benchmark.json was deleted on purpose); preflight and INV-4 clean, no waiver needed. security_pay_us still reads @darkweb_ai_misuse.analyst_median_wage. Result unchanged. The far-below flag (x0.082 the cause median) was traced in round 6 to the product of the model's own cuts, each anchored or a stated judgment; no new reason found. Staff alumni intact (cap binds, applied once, own mix).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | generated/distributions.json | Stored simulation out of date. | preflight | Run summaries.ts. | range only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| employer_cost_load | none | judgment | "no payroll source fetched" stated in the explainer; a ranged judgment (20-35%) |

## Drivers
ai_catastrophe_chance, the misuse cut per million, mobiliser_share, win_years_counted, missing_data_discount; model-specific catastrophe_relevant_share, p_worms_in_wild (stated base rate), uptake_given_find, misuse_counterfactual.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
