# Audit: law-following-ai-eval-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -0.01605 years of healthy life per $1,000 (range -0.02815 - 9.463e-4, 79% of draws at or below zero).
Verdict: fail
Model-sha: e4bc0ad97361e712c658d62be334847878db7f4ec605ad25e49931803abe58fe
Rules: 0.15.2
Scope: only round 6's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/law-following-ai-eval-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 6 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 6) | write-up/model | writeup line 54 | The table cell now reads counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} per dollar; no longer the removed -2.5%. | - | resolved |
| 2 | medium | write-up | writeup line 118 | The Not-modelled/limits bullet still lists "easier deployment" among the harms "in the catch-all shares above". Since the rule (and the builder's own line 54 and line 81) easier deployment is counted in healthy years (speedup_dalys, -69.9 DALYs), not in a catch-all share; the sentence contradicts the table. | Line 118: drop "easier deployment, " from the list and add "; easier deployment is counted separately in healthy years (speedup_dalys)". | text only |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.
