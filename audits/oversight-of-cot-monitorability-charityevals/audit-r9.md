# Audit: oversight-of-cot-monitorability-charityevals, round 9 (scoped verification)
Result: -0.003308 years of healthy life per $1,000 (range -0.007322 to 0.001071, 61% of draws at or below zero); round 8: -0.003787 (range -0.007778 to 9.945e-4, 62%)
Verdict: pass
Model-sha: 65200bb34fffead73a1873bae84efe60e903d1bdb6016dec6c6f4b5aba6feb9f
Rules: 0.15.2
Scope: commit b874cf4b (false assurance / safety stamp moved out of unmodelled_benefits_adj into the shared safety_washing_share): the double count, the new best and range of unmodelled_benefits_adj against its explainer, routes, gaps and write-up, typed numbers the change touched, and any new high or medium. No source or scope re-audit.
Previous round: round 8 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | none open | double count | unmodelled_benefits_adj | Resolved: the false-reassurance item is out of the explainer, best (+5% to +8%) and low (-5% to 0); the route (line 238) points to safety_washing_share as modelled; the gap entry is removed (the everyday-benefits gap now reads about +8%); write-up lines 62, 93 and the omitted list agree. | - | result about 13% less negative |
| 2 | low | stale text | route note line 235 | Still reads 'About +8% inside the net +5% of unmodelled_benefits_adj (-5% to +25%)'; the row is now +8% (0 to +25%). | Say 'In unmodelled_benefits_adj (+8%, 0 to +25%)'. | none |
| 3 | low | typed number | model notes lines 152 and 316 | Staff-alumni uncapped size typed +267%; the engine gives 186.52 / 69.05 = +270%, as the write-up now states. | Replace +267% with +270%. | none |

## Checks
- Typed +270% checked: _rowvals fb_staff_value_uncapped 186.52 and outcome_without_alumni 69.05, ratio 2.70; write-up's three mentions agree.
- Item: +8% best, 0 to +25%; no item dropped.
- Headline from audit-model.ts.
- Placeholders in the model and write-up all name existing rows (checked by script).
- Grep of model and write-up: no sentence says the AI cut includes Rethink's backfire chance (the remaining 'backfire step included' text is on the pandemic and nuclear rows, where it is true), and no speed-up share.
- safety_washing_share is in the formula of the result; the item no longer appears in the catch-all list, its route points to it as modelled, and its gap entry is gone.

Re-stamped (10 Dec 2026): notes only: route note's net share and the alumni size retyped to the engine (round 9's lows). Mechanical: headline unchanged, against b874cf4b.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
