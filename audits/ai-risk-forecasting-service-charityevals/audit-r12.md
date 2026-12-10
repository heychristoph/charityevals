# Audit: ai-risk-forecasting-service-charityevals, round 12 (scoped verification of the pair-waiver re-keying)
Result: 3.628e-4 daly/$ = 0.3628 years of healthy life per 1,000 dollars (range 0.000-3.877, 23% of draws at or below zero, as audit-model prints them); round 11 had the same result within noise. Verdict: pass (no open high or medium)
Verdict: pass (no open high or medium)
Model-sha: 7f9850c3e21f72a4b0c472955f69f54012517843e2adcf94617d61069c3cf756
Rules: 0.12.3
Scope: the previous round's one medium (pair waivers keyed in the wrong order) and the change made for it.
Preflight: pass (no blocking line); no shared-fact line and no stale-waiver line; lows only (stale generated/distributions.json, typed numbers in prose).

No open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium (resolved) | waiver | src/engine/normalization-waivers.json shared-fact-pair | Waivers for programme_share and catastrophe_relevant_share are now keyed "ai-risk-forecasting-service-charityevals X = open-forecasting-contributions-charityevals X" (service first), reason text kept; the hazard_harm_share waiver is removed (not flagged). | git diff HEAD~1 of the waivers file; preflight of both models no longer prints the shared-fact medium or the stale-waiver lows | none | none |

## Checks
- Only the waivers file changed for this fix; model values unchanged (result as before within noise).
- The two models stay alternatives (never summed); the waiver reason (alternative versions of one idea reading the same judgment) still holds for the two typed rows.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
