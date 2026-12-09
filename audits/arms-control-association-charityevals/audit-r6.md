# Audit: arms-control-association-charityevals, round 6 (scoped verification of the fixes to round 5's staff-alumni findings, 9 December 2026)
Result: 13.69 years of healthy life per 1,000 dollars as audit-model prints it (unchanged by the fix (10.55 -> 13.69 in round 5)). Verdict: pass.
Verdict: pass
Model-sha: b2050721a0be9e93bc98912c76f5c97a7ed4ab3f0252a75f27e0d07a3ccef508
Rules: 0.10.1
Scope: only round 5's highs and mediums and the changes made for them (the fixes since the round-5 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list).
Previous round: round 5, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r5 medium 1 (write-up typed figures stale): fixed. Long-run set 'about 55' (live 54.7); 'from 2.5 to 126' matches the tornado (2.469-125.9). r5 low 2 (story wording): fixed. Low 4 (GovAI note): fixed in the fact.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
