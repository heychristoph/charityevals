# Audit: frontier-lab-accountability-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 1.207 years of healthy life per $1,000 (range 0.000 - 11.20, 19% of draws at or below zero); unchanged by the edits since round 6 (headline equals audit-model.ts).
Verdict: pass
Model-sha: f1a6d722b5f8c03661ac8faf9e6a86cda4eb9be4ef2c8dcdee4e0ec6e1d977a6
Rules: 0.15.2
Scope: round 6's high and medium findings and the changes made for them (`git diff <round 6 commit>..HEAD -- writeups/frontier-lab-accountability-charityevals.md`, commit b720aea5), the model diff since round 6, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 6 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | write-up line 49 and table | resolved: credibility harm now reads {{row:safety_washing_share}} 'of the value', and the capabilities row is given to 'making models more reliable removes a brake on deployment'; the table row says modelled with the safety-washing row. Both rows exist. | - |
| 2 | medium | write-up line 62 | resolved: '(0.926 to 1.207 ...)' agrees with the engine (route zeroed: 0.9260; headline 1.207; +30%). | - |
| 3 | low | capabilities_dollars_per_dollar | unchanged (0.3 vs shared 0.5, no stated reason); builder's call. | - |

## Checks
- Model diff since round 6: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
