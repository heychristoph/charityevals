# Audit: ai-risk-insurance-data-charityevals, round 6
Result: 2.542e-6 daly/$ = 0.002542 years of healthy life per 1,000 dollars (range 0.000-0.03221, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3010 (x0.0084). Verdict: fix needed.
Verdict: fix needed
Model-sha: 02ba1b4c3b98078b8dfa71c548aececa48c9958156958e08f0733f42cc4e9464
Rules: 0.10.1
Scope: unchanged from round 5 (idea model, theoretical; verification of the round-5 fixes only).
Preflight: 2 blocking (rows 1-2 below), both raised by the shared file facts/ai_work_benchmark.json (written 9 Dec 14:11, after the fixer's run), not by the fix; 1 low (route without share), 1 low (generated/ stale, out of scope).
Previous round: r5 #1 resolved (employer_load reads @forecasting_org.oncost_factor, explainer names it; the sibling too); #2 resolved (loss_data_catastrophe_share everywhere, no stale references in model or write-up); #3 resolved (best 0.25, 0.1-0.6, blueprint named in both counterfactual explainers, resources and a route; -25% effect as the fixer reports 0.0034 to 0.00254); #4 resolved in text (uptake_adj, the regulators route and gap say zero if the mandate version is funded; the sibling lists the data version at the high end of others_resources_musd); lows 5-8 done (waivers removed, explainers corrected).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | hosting_security_per_year | Preflight INV-4: 15000 equals @ai_work_benchmark.third_party_review_per_year's low end (15000; best 30000). Different quantity (hosting and secure handling of claims, not independent review), so a coincidence of value, but the line blocks. | preflight | Change the best guess to a figure with its own basis (e.g. 18000, 5000-40000, same explainer) or add the INV-4 waiver with the reason "different quantity; equals the fact's low end" in src/engine/normalization-waivers.json | none to +1% |
| 2 | high | normalization | pipeline_compute_per_year | Preflight shared-fact: same id as @ai_work_benchmark.pipeline_compute_per_year (40000, 15000-150000). Here 25000 is the compute of a loss-data pipeline, a different programme, so the id collides. | preflight | Rename to `loss_data_compute_per_year` (update formulas variable_costs_later_years, {{row:}} references, write-up) or waive in "shared-fact" with the reason | none (id only) |
| 3 | low | presentation | routes | The new route "industry or NIST shared incident database" has no share (preflight low). | preflight | Give it the share of its quick estimate (or the counterfactual cut's value share) per impact-routes.md section 2 | none |

Staff alumni, sibling MECE and route list: unchanged by the fix and still correct (checked: cap, uplift-only, mobiliser_share once; the regulators share is explicit that it is zero if the mandate version is funded). Prose and typed numbers: no stale 0.0034, 0.35 or catastrophe_relevant_share left (grep of model and write-up); "cut from 35% to 25%" in the counterfactual explainer is a history note, harmless. Sources: the blueprint (underwriting-agents.com/report.pdf) was verified in round 5; not re-fetched.

## Drivers
Unchanged: ai_catastrophe_chance (shared), the shared misuse cut, mobiliser_share, uptake_adj (judgment, cyber reference class), misuse_counterfactual (now 0.25).
