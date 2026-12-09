# Audit: allfed-charityevals, round 10 (scoped verification of the fixes to round 9's staff-alumni findings, 9 December 2026)
Result: 9.211 years of healthy life per 1,000 dollars as audit-model prints it (7.086 -> 9.211 (+30%, round 9)). Verdict: pass.
Verdict: pass
Model-sha: 87508c90f28d3ff3b13efb532cbfeaa24c065c5c9118eefb9f4524fa695636b9
Rules: 0.10.1
Scope: only round 9's highs and mediums and the changes made for them (the fixes since the round-9 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 1 blocking, pre-existing (no gaps list). Low: generated/distributions.json out of date.
Previous round: round 9, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r9 medium 1 (write-up typed figures stale): fixed. Long-run set now typed 'about 20' (live 19.8, recomputed with discount_rate 0.001, never_started_weight 1); 'from 1.2 to 90' matches the tornado (1.165-89.67).
- r9 low 2 (story last-step wording): fixed, the step now reads '(the later work of staff who move on included)'. r9 low 4 (GovAI 'third' source note): fixed in facts/catastrophe.json (staff_share_working note cites the 2024 Form 990 Part III for the third, the annual report for the 60%).
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
