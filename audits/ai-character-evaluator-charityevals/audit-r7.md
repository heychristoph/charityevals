# Audit: ai-character-evaluator-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -5.152e-6 ced/$ = -0.005152 years of healthy life per 1,000 dollars (range -0.7606 - 0.9747 years per $1,000, 51% of draws at or below zero).
Verdict: pass
Model-sha: 682524a6c664b06fcb10d2b42d994af40f3adc2d11ed427822b613d75619245a
Rules: 0.15.2
Scope: only round 6's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/ai-character-evaluator-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 6 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 6) | write-up/model | writeup line 75 (typed range and about 30%) | Line 75 now reads "capped (the result is {{result}} ... with it)"; the typed 0.0079 to 0.0103 and "about 30%" are gone (also from line 28). {{result}} resolves. | - | resolved |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.
