# Audit: threat-modeling-institute-charityevals, round 11 (scoped verification)
Result: 0.4323 years of healthy life per $1,000 (range 0.000 to 4.318, 21% of draws at or below zero)
Verdict: pass
Model-sha: 2bcaf5c94c2e21972c69f386e71d0e1f545d90f86bdc016d59f6754d40bcfefe
Rules: 0.15.2
Scope: round 10's open medium (line 54 backfire wording) and the edit of b4c42945 for it, plus any new high or medium. No source or scope re-audit.
Previous round: round 10 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 10) | write-up | line 54 | Resolved: now "without its backfire step: this model counts its own harms in healthy years", as the fix asked. | - | none |

## Checks
- Model unchanged by b4c42945; headline and Model-sha as in round 10.
- Placeholders all name existing rows (checked by script).
- Grep of the write-up for backfir finds only the corrected sentence; no speed-up share left.
