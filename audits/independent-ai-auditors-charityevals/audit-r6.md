# Audit: independent-ai-auditors-charityevals, round 6 (scoped verification of the round 5 fixes)
Result: 1.273 years of healthy life per $1,000 (range 0.000-13.84, 18% of draws at or below zero); cause median 0.2477 (x5.1). Unchanged. Verdict: pass.
Model-sha: 4812486cf0d3dbd6508938c462baaa37ee6a27d0ad489baced4173cfceb50344
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 and shared-fact hazard_harm_share). Stale generated/ lines are out of scope.
Previous round: r5 passed with no high or medium; its lows: route shares now 0.593, 0.23, 0.128, 0.018, 0.025, 0.006 summing to 1.0; write-up table 59%, 23%, 13%, 2%, 2%, under 1% consistent; the explainer's 2.5 is tokenised; the story holds; status line added. Not fixed, low: fb_evidence_adj and fb_counterfactual_adj in alumni_uncapped_value (both 1 at the best guess).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4 and shared-fact hazard_harm_share (-0.01). | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. | none |
| 2 | low | normalization | alumni_uncapped_value | Takes fb_evidence_adj and fb_counterfactual_adj as well as the rule's two steps. | r5 | Drop them from the alumni value. | none at the default |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
