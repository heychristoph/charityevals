# Audit: secret-loyalty-audits-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.002907 years of healthy life per $1,000 (range -0.2226 to 0.1416, 52% of draws at or below zero); unchanged by the edits since round 6 (headline equals audit-model.ts).
Verdict: fail
Model-sha: 6062b26df8c35f2c7f6373ffb3b81134421ce330a1a3449bac99b663aabbdc91
Rules: 0.15.2
Scope: round 6's high and medium findings and the changes made for them (`git diff <round 6 commit>..HEAD -- writeups/secret-loyalty-audits-charityevals.md`, commit b720aea5), the model diff since round 6, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 6 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | write-up line 53 and 116 | resolved: the table row is 'its own row, in healthy years' with {{row:capabilities_dollars_per_dollar}}; the harms line names the hazard share and the capabilities push. The row exists. | - |
| 2 | low | capabilities_dollars_per_dollar | unchanged (monitoring 0.2 vs audits 0.5); builder's call. | - |
| 3 | medium (new) | write-up line 70 | 'from Rethink Priorities' cross-cause model with its chance of backfiring' is false since rules 0.15.0/0.15.2 (the AI cut leaves the backfire step out); the same sentence was a medium in IAPS r9 and Redwood r13. The previous round missed it. | Reword to 'from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys)'. |

## Checks
- Model diff since round 6: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative; one backfire wording left (finding 3).
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.
