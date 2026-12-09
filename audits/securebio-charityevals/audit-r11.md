# Audit: securebio-charityevals, round 11 (scoped verification of the fixes to round 10's staff-alumni findings, 9 December 2026)
Result: 2.458 years of healthy life per 1,000 dollars as audit-model prints it (unchanged (1.891 -> 2.458 in round 10; text-only fix, model sha unchanged)). Verdict: pass.
Verdict: pass
Model-sha: 1243c2d2397d59e75f74e2e2c3392c620373dbb05d0698e7174c5ba100b5e4dc
Rules: 0.10.1
Scope: only round 10's highs and mediums and the changes made for them (the fixes since the round-10 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 1 blocking, pre-existing (no gaps list); the INV-4 line of round 10 no longer prints. Lows: lint range lines, distributions.json out of date.
Previous round: round 10, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r10 medium 1 (typed figures stale): fixed. Years-counted slider 0.53 to 7.5 (0.5310-7.505); next dollar 0.85 to 4.3 (0.8529-4.264); pandemic figure now two typed ranges, catastrophe cut 1.8 to 8.9 (1.818-8.860) and extinction cut 1.8 to 8.7 (1.835-8.691), each moved alone; Long-run set 'about 26' (26.4). The 'Long-run' sentence also gained the shares-before-route sentence with the live {{row:alumni_share}}, so a reader knows the shares exclude the alumni route.
- r10 low 2 (alumni_value has no max(0, .) round the base): not fixed, still low, no effect now (0% of draws at or below zero); a template-wide change for the builder.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
