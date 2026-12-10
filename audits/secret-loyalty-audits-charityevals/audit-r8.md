# Audit: secret-loyalty-audits-charityevals, round 8 (scoped verification)
Result: 0.002907 years of healthy life per $1,000 (range -0.2226 to 0.1416, 52% of draws at or below zero)
Verdict: pass
Model-sha: e529317d776c6cbd79c3b7e1e2ccd2e3256508309bb43e06b7d429bd2fbb828a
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

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
