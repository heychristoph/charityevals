# Audit: safeguard-drift-monitor-charityevals, round 7 (scoped verification)
Result: 0.2515 years of healthy life per $1,000 (range -0.2098 to 7.281, 30% of draws at or below zero); round 6: 0.2515 (range -0.2098 to 7.281, 30%)
Verdict: pass
Model-sha: a4ab1507a6967c1f2bdf942a9c344851d04cf405b3ebcbb97adeefce86c34506
Rules: 0.15.2
Scope: commit 636cddf7 (stale notes): round 6's one medium (typed staff-alumni uncapped size in the model's gaps note and route note against the engine and the write-up), that nothing else in the model changed, and any new high or medium. No source or scope re-audit.
Previous round: round 6 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | none open | typed number | model gaps note (line 179) and route note (line 338) | Resolved: both now say +663% of the result without the route, which is the engine's ratio (2863.75 / 431.79 = 6.63) and what the write-up states (lines 100 and 119 area). | - | none |
| 2 | none open | new issues | whole model | None found: the commit changes only those two note strings. | - | none |

## Checks
- _rowvals fb_staff_value_uncapped 2863.75 and outcome_without_alumni 431.79: ratio 6.63, so +663%.
- Grep of model and write-up: no remaining +352% or +692%; the write-up's +663% agrees with both model notes.
- git diff of the commit on the model: 2 lines changed, both notes; no value, row or range changed. Result and range identical to round 6.
- Headline from audit-model.ts.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
