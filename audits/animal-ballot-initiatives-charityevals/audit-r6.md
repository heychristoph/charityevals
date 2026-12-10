# Audit: animal-ballot-initiatives-charityevals, round 6
Result: 2.256 ced/$ = 0.01335 years of healthy life per 1,000 dollars (range 0.000–0.1439, 48% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001231 (×10.85). Verdict: pass.
Model-sha: 057dcfb8b4b753cf1f1df9cc0a8f69dd3ff880b3bdd87cdd634c16a3d6162bb0
Rules: 0.15.3
Scope: a scoped verification round (audit-cea "Rounds") of the changes since round 5: R5-1. `git diff` shows one file changed, the model, two formulas, and nothing else.
Preflight: pass (no blocking line; low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`, R4-5). audit-model's lint: one medium `far-above` (×10.85 the cause median), traced in round 2 to its rows and unchanged.
Previous round: R5-1 (low) resolved. R4-3 left for the owner; R4-5 open, to be done by `npx tsx scripts/summaries.ts`. No high or medium open.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | No new finding. | | | |

Checks made:

- **R5-1, resolved.** `cage_sads_per_animal_year` reads `if(cage_hen_years + cage_sow_years > 0, cage_downstream / (cage_hen_years + cage_sow_years), 0)`; the numerator and divisor are unchanged. The fallback 0 is right: both years rows carry `cage_p_success`, so a zero divisor means no animal-years and `cage_downstream` is 0 as well. The only consumer, the blended `sads_per_animal_year` row, weights it by `cage_weight * cage_outcome` and has its own `<> 0` guard, so the 0 never enters a result.
- **`cage_unmodelled_benefits_adj` guard.** It reads `if(cage_downstream <> 0, <unchanged expression>, se_precedent_share + se_backlash_share)`. When `cage_downstream` is 0 the side-effect ratio is 0/0 and the two shares that do not depend on animal-years are kept, which is the sensible limit (the leakage ratio does not depend on the chance of success). `cage_outcome = cage_downstream * ...` is 0 then, so the fallback cannot move a result; the blended adjustment row also has a `<> 0` guard.
- **Forced edits (scratch copies, audit-model).** cage_p_qualify 0: 0.007790 (builder: 0.00779). brl_p_qualify 0: 0.01001 (0.01001). Both 0: 0.000 (0). All numbers, no NaN.
- **Best guess unchanged.** 2.256 ced/$ = 0.01335 years per $1,000, the same as round 5, with the same range, tornado and 48% of draws at or below zero.
- **Nothing else changed.** `git diff --stat`: one file, two lines. No value, range, source, explainer, write-up or other row changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | | | No source, value or range changed. |

## Drivers
Unchanged from round 5: the shared value judgments (`$daly_per_sad`, `$mobiliser_share`, `$missing_data_discount`, `@reform_speedup.animal_laws`, `$chicken_vs_person`), then cage_campaign_cost, the SADs figures, cage_p_pass and cage_share_still_caged (judgments with reference classes). The most useful next evidence is still an Ohio caged share by housing type, and a poll of Ohio and California voters on the two measures.
