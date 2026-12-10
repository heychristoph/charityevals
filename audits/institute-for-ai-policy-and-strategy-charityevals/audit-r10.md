# Audit: institute-for-ai-policy-and-strategy-charityevals, round 10 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 2.649 years of healthy life per $1,000 (range 0.1363 - 24.70, 0% of draws at or below zero); unchanged by the edits since round 9 (headline equals audit-model.ts).
Verdict: pass
Model-sha: 9322c4dcd7e8ae8ece08a95d397c70b933c9eda7ae72fa86eaea8ee19ee94513
Rules: 0.15.3
Scope: round 9's high and medium findings and the changes made for them (`git diff <round 9 commit>..HEAD -- writeups/institute-for-ai-policy-and-strategy-charityevals.md`, commit b720aea5), the model diff since round 9, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 9 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | write-up line 16 | resolved: 'without its backfire step: this model counts its own harms in healthy years (speedup_dalys)'. | - |
| 2 | medium | write-up line 37 | resolved: -5% removed; speeding up AI now counted in healthy years with {{row:capabilities_dollars_per_dollar}}; the -1% hazard clause kept. | - |
| 3 | low | speedup_base_dollars | unchanged; builder's call. | - |

## Checks
- Model diff since round 9: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.
