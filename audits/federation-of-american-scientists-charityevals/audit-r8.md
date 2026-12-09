# Audit: federation-of-american-scientists-charityevals, round 8 (scoped verification of the round 7 fixes)
Result: 0.4859 years of healthy life per $1,000 (range 0.05814-3.719, 0% of draws at or below zero); cause median 0.2477 (x1.96). Verdict: pass.
Model-sha: c2e93255f26afc8d7bda80e055174716059ea67b2fe5c6160dc364b8f528bb01
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list). Stale generated/ lines are out of scope.
Previous round: r7 medium 1 (summary shares): resolved. The summary now says the 91/7/2/under-1% shares are 'of the result before the staff alumni route (which adds {{row:alumni_share}} of the final result)'; alumni_share is 23.1%, so the unqualified reading is gone and the write-up carries the same qualifier. Lows: 0.11-3.7 became 0.12-4.1 (tornado 0.1217-4.128, matches); story one-line (story holds); status line added; staff_share_working note still open (not owned). Result unchanged.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4 hazard_harm_share and no gaps list. | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. Add a `gaps` list (a left-out entry for each omitted effect, or []). | none |
| 2 | low | source | facts/catastrophe.json staff_share_working | 'A third' cited to the Annual Report 2025, which has only the 60%. | r7 | Cite the 990 Part III for the third. | none |
