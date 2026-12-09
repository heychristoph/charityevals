# Audit: epoch-ai-charityevals, round 7 (scoped verification of the round 6 fixes)
Result: 0.03776 years of healthy life per $1,000 (range 0.002259-0.3587, 0% of draws at or below zero); cause median 0.3010 (x0.125, unchanged by the fix). Verdict: pass.
Model-sha: 513ca4f0dc7d7a10ee8451e58eb177294cf246706427b9f44fe5216099276537
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list). Stale generated/ lines are out of scope.
Previous round: r6 medium 1 (stale typed sensitivity figures): resolved. Write-up now says 0.0029 to 0.38, 0.013 to 0.29, 0.010 and 0.14, about 0.31; tornado gives 0.002870-0.3776, 0.01296-0.2858, 0.01019 and 0.1399; the Long-run figure is r6's x1.30 of 0.238 (cap binds at every setting). Result unchanged (0.03776). Lows: story one-line restored (story holds); status line added; staff_share_working note still open (not owned).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4 hazard_harm_share and no gaps list. | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. Add a `gaps` list (a left-out entry for each omitted effect, or []). | none |
| 2 | low | source | facts/catastrophe.json staff_share_working | 'A third' cited to the Annual Report 2025, which has only the 60%. | r6 | Cite the 990 Part III for the third. | none |
