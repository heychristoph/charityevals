# Audit: project-drawdown-charityevals, round 19 (scoped verification of rule no-staff-alumni)
Result: 0.002436 before -> 0.001953 years of healthy life per $1,000 after the rule (range 2.569e-4 - 0.01377, 0% of draws at or below zero); the headline equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
Verdict: pass
Model-sha: b389298324d5435316ec459e830f7dc74cca028c155b38215eae87ef2af5d607
Rules: 0.16.0
Scope: rule no-staff-alumni (commits 1aa73caf, 43cce887) only: the model diff since the last round, the headline, and model text and write-up for any description of the staff-alumni route as counted. Lows are notes.
Previous round: round 16 (Verdict: pass).

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| 1 | low | model | preflight | Preflight's blocking lines (the three methane-share rows that retype @diet_effects.methane_share, and no gaps list) are in the unchanged model and predate the rule; not in this diff. | Read @diet_effects.methane_share and add gaps in the model's own next round. | open (note) |

## Checks
- The model file is unchanged since the last round (git diff of models/climate/project-drawdown-charityevals.json since b36c2df4 is empty); the headline moves only because the models it reads moved (80,000 Hours, Consultants for Impact, High-Impact Professionals, Longview).
- Headline from `npx tsx scripts/audit-model.ts project-drawdown-charityevals`: 0.001953, equal to the inventory's after figure.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically); no fb_staff_* or alumni_* id is left in the model text or write-up.
- Typed numbers the rewrite introduced were checked against the engine where there are any.
- The "generated/distributions.json out of date" preflight line is the regeneration step after the rule, not a model finding.

(Renumbered from round 17 when merging main's rule reform-speedup, whose rounds 17-18 came first.)
