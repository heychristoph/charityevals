# Audit: misleadingness-evaluations-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.006243 years of healthy life per $1,000 (range -1.285 - 0.1666, 62% of draws at or below zero); unchanged by the edits since round 7 (headline equals audit-model.ts).
Verdict: pass
Model-sha: 34112314d551b1f350f466932bde8541c4da99dc8f4dd2a71b99e85ce36bd996
Rules: 0.15.2
Scope: round 7's high and medium findings and the changes made for them (`git diff <round 7 commit>..HEAD -- writeups/misleadingness-evaluations-charityevals.md`, commit b720aea5), the model diff since round 7, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | write-up line 43 | resolved: cell reads 'counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar' and the route is marked modelled; line 99 and line 60 also fixed. No -5% harm share left in the text. | - |
| 2 | low | capabilities_dollars_per_dollar | unchanged (0.5, nearer 1 arguably); builder's call. | - |
| 3 | low | audit-model far-below | unchanged, explained by the speed-up term. | - |

## Checks
- Model diff since round 7: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
