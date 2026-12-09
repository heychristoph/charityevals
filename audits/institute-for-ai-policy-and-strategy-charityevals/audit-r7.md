# Audit: institute-for-ai-policy-and-strategy-charityevals, round 7 (scoped verification of the round 6 fixes)
Result: 1.958 years of healthy life per $1,000 (range 0.09388-19.01, 0% of draws at or below zero); cause median 0.2477 (x7.9). Unchanged. Verdict: pass.
Model-sha: b2c8a27f7e5cf5caf57381bc1c93fae85262149cd2bacd52237565c27f75d86e
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 3 blocking, all pre-existing (INV-4 and shared-fact hazard_harm_share; no gaps list). Stale generated/ lines are out of scope.
Previous round: r6 passed with no high or medium; its lows: the before-route sentence is now inside the fellowship-share sentence with the colon directly above the table (writeups line 27); story one-line restored (story holds); status line added; staff_share_working note still open (not owned).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4/shared-fact hazard_harm_share and no gaps list. | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. Add a `gaps` list (a left-out entry for each omitted effect, or []). | none |
| 2 | low | source | facts/catastrophe.json staff_share_working | 'A third' cited to the Annual Report 2025, which has only the 60%. | r6 | Cite the 990 Part III for the third. | none |
