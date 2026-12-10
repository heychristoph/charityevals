# Audit: govai-charityevals, round 17, main's round 16 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 3.173 years of healthy life per $1,000 (range 0.2905 - 28.79, 0% of draws at or below zero).
Verdict: pass
Model-sha: ac6dcfc885711359a5d9ccd20b3715a52f6532c8162f8bd2ebc24a99428cb219
Rules: 0.15.2
Scope: only round 15's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/govai-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 15 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 15) | write-up/model | writeup line 19 | Now says the cut is without the backfire step and the model counts its own harms in speedup_dalys. | - | resolved |
| 2 | medium (round 15) | write-up/model | writeup line 41 | Now says speeding up AI is counted in healthy years via {{row:capabilities_dollars_per_dollar}}; the -3% hazard clause is kept. Placeholder exists. | - | resolved |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.
