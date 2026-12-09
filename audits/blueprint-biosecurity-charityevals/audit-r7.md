# Audit: blueprint-biosecurity-charityevals, round 7 (scoped verification of the fixes to round 6's staff-alumni findings, 9 December 2026)
Result: 1.795 years of healthy life per 1,000 dollars as audit-model prints it (unchanged by the fix (1.381 -> 1.795 in round 6)). Verdict: pass.
Verdict: pass
Model-sha: 79128b15d4e921347ee9a8ea634fd2545e656f7c7f27f9092c67d5a7af890f66
Rules: 0.10.1
Scope: only round 6's highs and mediums and the changes made for them (the fixes since the round-6 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list).
Previous round: round 6, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r6 medium 1 (write-up typed figures stale): fixed. Every figure re-run on the live model: Long-run 'about 32' (32.4), 8% discount 'about 1.5' (1.54), one year 0.39 and twenty 5.5 (0.3877, 5.479), extinction figure 1.0 to 9.8 (0.9980-9.764 and 0.9764-9.980), next dollar 0.65 to 3.8 (0.6549-3.832). r6 low 2 (story wording): fixed. Low 4 (GovAI note): fixed in the fact.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
