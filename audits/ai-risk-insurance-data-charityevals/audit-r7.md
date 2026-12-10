# Audit: ai-risk-insurance-data-charityevals, round 7 (scoped verification of round 6)
Result: 2.542e-6 daly/$ = 0.002542 years of healthy life per 1,000 dollars (range 0.000-0.03221, 20% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round (unchanged result). Verdict: pass.
Verdict: pass
Model-sha: 4259296e11d5e4592ce6cdeaf123fbe640f73968a7c6683fd9b0001ca6bf70c0
Rules: 0.10.1
Scope: unchanged from round 6 (idea model, theoretical); only round 6's open highs.
Preflight: pass (no blocking line); lows: route "industry or NIST shared incident database" has no share, generated/ stale (out of scope).
Previous round: #1 (high, hosting_security_per_year vs @ai_work_benchmark.third_party_review_per_year) resolved: facts/ai_work_benchmark.json no longer exists (deleted on purpose 9 Dec), no model reads @ai_work_benchmark, preflight raises no INV-4 line. #2 (high, pipeline_compute_per_year shared-fact id collision) resolved the same way: no fact with that id remains. The model is unchanged since round 6 (same Model-sha), result unchanged 0.002542, so no stale typed number or prose arises. #3 (low, route without share) still open: the builder's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | routes | The route "industry or NIST shared incident database" still has no share (preflight low, round 6 finding 3). | preflight | Give it the share of its quick estimate per impact-routes.md section 2. | none |

## Sources checked
None re-fetched; round 6's sources stand.

## Drivers
Unchanged: ai_catastrophe_chance (shared), the shared misuse cut, mobiliser_share, uptake_adj (judgment), win_years_counted.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
