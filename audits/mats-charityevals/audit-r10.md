# Audit: mats-charityevals, round 10 (scoped verification of the round 9 fixes)
Result: 2.695 years of healthy life per $1,000 (range 0.1276-25.59, 0% of draws at or below zero); cause median 0.2477 (x10.9, carried from r9's pass: the fellowship branch is 97% of the result, unchanged). Verdict: pass.
Model-sha: 7e1ea24e882db72318a1d7692b49399daf59955f1a8936a1a2e3b54371c46e51
Rules: 0.10.1
Scope: the previous round's open highs and mediums, the fixer notes (/tmp/fixnotes), and what the fixes could have introduced (prose and route shares against the new values, typed numbers, story, MECE with siblings, staff-alumni rule). No source or scope re-audit.
Preflight: 3 blocking, all pre-existing (INV-4 and shared-fact hazard_harm_share; no gaps list); none from the alumni change or fixes. Stale generated/ lines are out of scope.
Previous round: r9 passed with no high or medium; its lows: sentence after the colon (fixed: the 'shares before the route' sentence now sits after the table, writeups/mats-charityevals.md line 37; result and model unchanged, same sha); shared-fact staff_share_working note (facts/, not owned: still open, low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | hazard_harm_share, gaps | Not introduced by the alumni change or the fixes: INV-4/shared-fact hazard_harm_share (-0.01) and no gaps list. | preflight | Read @forecasting_org.forecast_hazard_share (the model's own figure in `published` if it differs), or add a checked waiver. Add a `gaps` list (a left-out entry for each omitted effect, or []). | none |
| 2 | low | source | facts/catastrophe.json staff_share_working | The note's 'about a third' is still cited to the GovAI Annual Report 2025, which has only the 60%; the third is GovAI's 2024 Form 990 Part III. | r9 | Cite the 990 for the third, the report for the 60%. | none |
