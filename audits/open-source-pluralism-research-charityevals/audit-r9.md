# Audit: open-source-pluralism-research-charityevals, round 9 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.03045 years of healthy life per $1,000 (range -1.274 to 2.127, 53% of draws at or below zero).
Verdict: pass
Model-sha: aa28ea97a30eca6923fb67472667f7cf5ddb834c32971718dd250b7106e40eca
Rules: 0.15.2
Scope: only round 8's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/open-source-pluralism-research-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 8) | write-up/model | writeup line 40 | Row now reads racing as its own row in healthy years with {{row:capabilities_dollars_per_dollar}} and {{range:capabilities_dollars_per_dollar}}; both exist. | - | resolved |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
