# Audit: redwood-research-charityevals, round 11 (scoped verification of the fixes to round 10's staff-alumni findings, 9 December 2026)
Result: 0.03206 years of healthy life per 1,000 dollars as audit-model prints it (0.03281 -> 0.03206 (-2.3%, as r10 predicted)). Verdict: pass.
Verdict: pass
Model-sha: dd26ca223e1192952d5bef72eca1f8c886af7a0399fa44d88f458f82daf6b6f7
Rules: 0.10.1
Scope: only round 10's highs and mediums and the changes made for them (the fixes since the round-10 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 1 blocking, pre-existing (no gaps list); the INV-4 line of round 10 no longer prints. Lows: lint range lines, distributions.json out of date.
Previous round: round 10, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r10 medium 1 (typed figures stale): fixed. Re-run on the live model: AI catastrophe chance 0.0024 to 0.32 (0.002436-0.3206); both Rethink AI cuts scaled by 0.1 and 10 give 0.0032 and 0.32 (0.03206 x 0.1 and x 10, checked by scaling the four shared AI cut facts); misuse share 15% gives 0.49 (0.4913); Long-run set 0.91 (0.9074).
- r10 low 2 (people base): fixed. fb_staff_people = spend_research x overhead_ratio x (shares) / work-year cost / years = 1,967,404 x 1.1039 / 250,000 / 2.5 = 3.475 people (was 4.68); the Constellation transfers ($680k, no Redwood staff) are out of the base, said in the explainer and the write-up's Staff alumni paragraph. Cap does not bind (alumni 21.3% of the result; uncapped = capped), so it is the uplift share that sets the route; the story's last step is a residual and still totals the result. Status line updated.
- r10 low 3 (alumni_value has no max(0, .) round the base): not fixed, still low, no effect now (0% of draws at or below zero); a template-wide change for the builder.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
