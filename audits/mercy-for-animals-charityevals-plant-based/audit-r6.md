# Audit: mercy-for-animals-charityevals-plant-based, round 6
Result: 0.08446 ced/$ = 0.000224 years of healthy life per 1,000 dollars (range 0.000056–0.000929, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.10). Verdict: pass.
Model-sha: 7dc31c8a8795f47a874bfbec149a4d06d62e58834504d83ccc34d8a41d1dd322
Rules: 0.9.2
Scope: unchanged from rounds 1-5 (2024; a fifth of the public-engagement line, four wins). Scoped round: the round-5 medium (write-up's typed past results and history) and that nothing regressed. Model file unchanged since round 5 (same Model-sha).
Preflight: pass (one low: stored simulation out of date, `generated/distributions.json`; refreshed before merge as expected).
Previous round: round 5 medium (write-up typed past results, history stopped at round 3): resolved. Round 5 low (stale simulation): open, expected, builder's to fix.

Checked, resolved:
- The two typed results ("0.00028 to 0.00022", "0.00026 to about 0.00023") are gone. Round 1 now reads "The result fell by about a fifth" and round 3 "The result fell by about a tenth". Both match the earlier figures (0.00028 to 0.00022 is -21%; 0.00026 to 0.00023 is -12%). The page's result still comes from `{{result}}` and `{{range}}`; no typed live result remains.
- History now covers rounds 4 and 5: the fourth round passed, the later review found dairy overweighted in the land-use share, each branch is now weighed by its own years, production response and evidence step, the result fell by about 2.5% (live check: 2.297e-4 to 2.240e-4 is -2.5%), and the fifth round checked it. Accurate against audit-r5.
- The remaining numbers in the history are inputs, not results (the US share 0.30 to 0.27, next-dollar 0.32 / 0.23 / 0.11–0.41, beneficiaries 73% / 25% / 2%); they match the model's `@next_dollar` figure (0.23, 0.11–0.41 in the tornado).
- No regression: model unchanged (sha identical to round 5), preflight passes apart from the stale simulation, audit-model result 2.240e-4 and range 5.573e-5–9.289e-4 as in round 5, no site text compares with other charities, a median or peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `generated/distributions.json` | Stored simulation out of date (preflight low). | preflight | Run `npx tsx scripts/summaries.ts` before merge. | none |

## Sources checked
None: no source or fact changed since round 5.

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders).
2. `@next_dollar.mercy_for_animals_plant_based` (0.23, 0.11–0.41, estimate).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10–30%).
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `sch_attribution_share_shared` (judgment).
