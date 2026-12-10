# Audit: redwood-research-charityevals, round 14 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -0.03372 years of healthy life per $1,000 (range -0.06676 to 0.002933, 64% of draws at or below zero); unchanged by the edits since round 13 (headline equals audit-model.ts).
Verdict: pass
Model-sha: 5e43921c9482d0f64b8d89ccbd17f9980c9a065de872d4073ce7325f28ebdd9d
Rules: 0.15.2
Scope: round 13's high and medium findings and the changes made for them (`git diff <round 13 commit>..HEAD -- writeups/redwood-research-charityevals.md`, commit b720aea5), the model diff since round 13, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 13 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | write-up lines 48-51 | resolved: -0.0026 to -0.34, -0.068 to 0.27, 0.57 and 0.88. Rechecked by engine runs: catastrophe chance 0.0038 gives -0.0026, 0.5 gives -0.337; ai_misuse_cost_share 0.15 gives 0.572 (0.4 x the per-dollar 1.429). The ten-times cut figures were not rerun. | - |
| 2 | medium | write-up line 16 and the sign | resolved: 'without its backfire step' and a new paragraph says the result is below zero because of the speed-up, positive only under about 1.7 dollars per dollar. Rechecked: capabilities 1.67 gives 0.0000 and 0.3 gives +0.0347; placeholders row and range exist. | - |
| 3 | low | hazard_harm_share explainer | still says 'a typical project's backfire'; builder's to fix. | - |

## Checks
- Model diff since round 13: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
