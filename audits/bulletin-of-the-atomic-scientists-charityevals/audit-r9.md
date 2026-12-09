# Audit: bulletin-of-the-atomic-scientists-charityevals, round 9 (scoped verification of the fixes to round 8's staff-alumni findings, 9 December 2026)
Result: 5.369 years of healthy life per 1,000 dollars as audit-model prints it (unchanged by the fix (4.130 -> 5.369 in round 8)). Verdict: pass.
Verdict: pass
Model-sha: b5376ace8e036e31bd4b4c04e44834794262ca28395e25ebb9d93fffdef479e3
Rules: 0.10.1
Scope: only round 8's highs and mediums and the changes made for them (the fixes since the round-8 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share; no gaps list).
Previous round: round 8, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r8 medium 1 (write-up typed figures stale): fixed. Long-run 'about 23' (23.4); 'from 1.1 to 48' (1.149-47.57); 'from 1.2 to 16' (1.160-16.39). r8 low 3 (story wording): fixed. Low 5 (GovAI note): fixed in the fact. The pre-existing low (prose typing nuclear_cost_share as 45%) is also fixed: the summary, the cost-split sentence and the row explainer now read {{row:nuclear_cost_share}} (a percent row), so they follow the model.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
