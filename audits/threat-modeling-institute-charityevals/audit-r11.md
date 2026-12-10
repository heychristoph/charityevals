# Audit: threat-modeling-institute-charityevals, round 11 (scoped verification)
Result: 0.4323 years of healthy life per $1,000 (range 0.000 to 4.318, 21% of draws at or below zero)
Verdict: pass
Model-sha: 5c5c10a631956e633ff0917307931570139dcd8f455b510224f40d7ee97ef1c4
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

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
