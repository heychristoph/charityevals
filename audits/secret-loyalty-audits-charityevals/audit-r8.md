# Audit: secret-loyalty-audits-charityevals, round 8 (scoped verification)
Result: 0.002907 years of healthy life per $1,000 (range -0.2226 to 0.1416, 52% of draws at or below zero)
Verdict: pass
Model-sha: 6062b26df8c35f2c7f6373ffb3b81134421ce330a1a3449bac99b663aabbdc91
Rules: 0.15.2
Scope: round 7's open medium (line 70 backfire wording) and the edit of b4c42945 for it, plus any new high or medium. No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 7) | write-up | line 70 | Resolved: "without its backfire step (this model counts its own harms in healthy years)". | - | none |

## Checks
- Model unchanged by b4c42945; headline and Model-sha as in round 7.
- Placeholders all name existing rows (checked by script).
- Grep of the write-up: no other backfire-included wording; speed-up is its own row in healthy years (line 53).
