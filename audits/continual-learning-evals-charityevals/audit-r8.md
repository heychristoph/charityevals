# Audit: continual-learning-evals-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -3.283e-5 ced/$ = -0.03283 years of healthy life per 1,000 dollars (range -0.08699 - 0.006287 years per $1,000, 72% of draws at or below zero).
Verdict: pass
Model-sha: f5894c460b08f539adc246670f1adca0c6e7c9c31f6247b90ab75110568fbbad
Rules: 0.15.2
Scope: only round 7's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/continual-learning-evals-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 7) | write-up/model | writeup lines 44 and 121 | Line 44 now names {{row:capabilities_dollars_per_dollar}} counted in healthy years; line 121 reads "attack recipes, in the harm share; the speed-up is a modelled chain in healthy years". Placeholder exists. Alumni "adds about 30%" also removed. | - | resolved |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.
