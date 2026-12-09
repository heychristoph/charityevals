# Audit: pauseai-global-charityevals, round 4 (scoped verification of the round 3 fixes)
Result: 0.04585 years of healthy life per $1,000 (range 0.004261-0.2814, 0% of draws at or below zero); cause median 0.3010 (x0.152). Unchanged. Verdict: pass.
Model-sha: 89efa9bd6805f792c7f05bb681d9cf9fec07f442542d98736c5abb2620585631
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 1 blocking, pre-existing (INV-4 hazard_harm_share); four lint range lows (ai_/nuclear_smaller_*) pre-existing. Stale generated/ lines are out of scope.
Previous round: r3 passed with no high or medium; its lows: route share now 0.195 (alumni_share is 19.5%, matches) with the other routes x0.805 (sum 1.023, as before the change); spending sentence now 'about 5% up / 5% down' (scratch runs: +4.8% at EUR 130,000, -5.5% at EUR 280,000); write-up table says 'about a fifth' for both; status line added. Not fixed, low: max(0, outcome_before_alumni) in alumni_value (template-wide; 0% of draws at or below zero here); staff_share_working note.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4 hazard_harm_share. | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. | none |
| 2 | low | formula | alumni_value | No max(0, .) round outcome_before_alumni (template-wide). | r3 | Add it in the template and the model. | none now |
