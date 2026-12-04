# Audit: danish-refugee-council-charityevals, round 7 (scoped verification)

Result: 0.009622 years of healthy life per $1,000 (range 0.004627 – 0.02710, as audit-model prints it); headline 0.009947 → 0.009622 (-3.3%). Verdict: **pass** (0 high, 0 medium, 1 low).
Model-sha: 10fa93141f95ac991daeb7c27730223d7843e9e07db4fc578a4fe0d581849001
Rules: 0.8.2
Scope: the code review finding on round 6's only changed judgment row: `pro_evidence_adj` was a blended 0.8 assuming half legal aid and half protection, but `pro_total_adj` multiplies both `pro_uov` (legal aid, `pro_legal_share` = 25%, not 50%) and `pro_wellbys` (protection) by it. Fix under check: `pro_evidence_adj` = 1; new row `pro_protection_evidence_adj` 0.6 (0.3-0.9) multiplied into `pro_wellbys` only.
Previous round: round 6 passed (no open high or medium); this round re-checks its blended-row change.

## Checks

- **The diff is only this.** Three hunks in the model: `pro_evidence_adj` becomes a formula row of 1 (explainer says why, old 0.55 and the double cut named); `pro_protection_evidence_adj` is added (0.6, 0.3-0.9, kind judgment, explainer with its reason); the `pro_wellbys` formula gains `* pro_protection_evidence_adj`. No other row moved.
- **Legal part carries 1, protection part exactly 0.6.** `pro_uov` = people * legal_share * gain * uov_per_ln * `pro_total_adj`, whose evidence factor is now 1. `pro_wellbys` = people * (1 - legal_share) * wellbys * `pro_total_adj` * 0.6. Each part has its factor once. Legal-aid thinness is only in `pro_missing_data_adj` (normalization.md 2.12), not cut twice.
- **Headline** 0.009947 → 0.009622 (-3.3%): the 0.8 on the 25% legal part was too low (+) and on the 75% protection part too high (-); net down, as expected. No driver in the tornado's top rows moved rank.
- **`pro_dalys_unadjusted`** (`pro_dalys / pro_total_adj`) no longer includes the evidence factor on the legal part (it is 1) but still includes the 0.6 on the protection part, because `pro_dalys` carries it through `pro_wellbys` and `pro_total_adj` does not. So it understates the protection part's unadjusted size by 0.6. It feeds only the outcome-weighted averages (evidence, counterfactual, missing-data rows) and is not on the result's path (the result goes through uov_bridged, wellbys_bridged, dalys_direct). Effect: a slightly lower weight for protection in those displayed averages. Low, display only (see finding below).
- **Preflight.** The only lines are the `gaps` blocker and the out-of-date simulation (low), both pre-existing. audit-model runs with no high finding from the change.

## Findings

- Low: `pro_dalys_unadjusted` should divide by `pro_total_adj * pro_protection_evidence_adj` for the wellby part (or exclude that factor), so the displayed weights are before all adjustments. Display only; the builder's to fix.
