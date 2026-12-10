# Audit: ai-adoption-benchmark-charityevals, round 11 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -6.933e-5 ced/$ = -0.06933 years of healthy life per 1,000 dollars (range -0.1681 - 2.586e-6 years per $1,000, 95% of draws at or below zero); unchanged by the edits since round 10 (headline equals audit-model.ts).
Verdict: pass
Model-sha: 67bb1d74763f70c8dabbb3396323685912e123368aa1e1bd279ab1b7a9ff0a1b
Rules: 0.15.2
Scope: round 10's high and medium findings and the changes made for them (`git diff <round 10 commit>..HEAD -- writeups/ai-adoption-benchmark-charityevals.md`, commit b720aea5), the model diff since round 10, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 10 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | writeup line 50 | resolved: the cell now reads '{{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years'; the row exists; no -12% left (grep). | - |
| 2 | low | writeup line 110 | resolved: the speed-up is named a modelled chain (a note in prose, as the fix said). | - |
| 3 | low | speedup_base_dollars | unchanged, defensible; builder's call. | - |

## Checks
- Model diff since round 10: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.
