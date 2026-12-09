# Audit: center-for-ai-safety-charityevals, round 15 (scoped verification of the fixes to round 14's staff-alumni findings, 9 December 2026)
Result: 3.475 years of healthy life per 1,000 dollars as audit-model prints it (3.582 -> 3.475 (-3.0%, as r14 predicted)). Verdict: pass.
Verdict: pass
Model-sha: bdb4816cb026f731e0ffaf2149d5fbb5e519ee47ab66826e2c12608aaf7924ad
Rules: 0.10.1
Scope: only round 14's highs and mediums and the changes made for them (the fixes since the round-14 audit files, read with git diff), plus anything those changes introduced. No source or scope re-audit.
Preflight: 2 blocking, both pre-existing (INV-4 hazard_harm_share vs @forecasting_org.forecast_hazard_share; no gaps list); lows: four lint range lines, distributions.json out of date. None is in the fix.
Previous round: round 14, verdict fix needed (one medium, or one medium and lows); no open high.

## Checks
- r14 medium 1 (people count included the compute cluster): fixed. fb_staff_people = (cost_total x (ai+bio+nuclear+pol shares) - spend_cluster x overhead_ratio) / @catastrophe.cost_per_work_year / fb_staff_years_per_person = (7,163,607 x 0.9039 - 2,947,497 x 1.1391) / 250,000 / 2.5 = 4.99 people (was 10.36). Explainer says why (GPU time, 47% of programme spending, not staff). spend_cluster is the model's existing observed row (990 Part III 4a), not a new typed number. The training branch's fb_people (240 students) is not in the base, so no overlap.
- Consistency after the fix: cap does not bind (alumni 1,777 = 2.9% of the new result, 2.9% of the 60,459 before the route; cap 30%), so the alumni route is the uplift share alone; the write-up's typed figures were retyped from the new model and all match: Long-run 8.1 (live 8.11), AI catastrophe chance 0.26 to 35 (0.2641-34.75), misuse cut 0.48 to 33 (0.4752-33.47), course uptake 1.2 to 9.0 (1.247-9.044). The write-up's alumni token is live ({{row:alumni_share}}). No stale '10 people' or 4.7-type literal in the model or write-up.
- r14 low 2 (story wording): fixed.
- Typed numbers, prose and routes: every figure the fix touched was recomputed here with scripts/audit-model.ts (tornado) and the engine at the default settings (Long-run set = discount_rate 0.001, never_started_weight 1) and agrees with the text to the digits shown; route shares and notes read live tokens.
- Staff-alumni rule intact: people are staff, not fellows or compute; own mix; cap applied once; no double cut or count; story last step is a residual so the story totals the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | The model's stored simulation is out of date (summaries.ts not run, by the brief). | preflight low | Run npx tsx scripts/summaries.ts at merge. | none |

No open high or medium. Round passes.
