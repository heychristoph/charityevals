# Audit: mercy-for-animals-charityevals-plant-based, round 8
Result: 0.09257 ced/$ = 0.0002456 years of healthy life per 1,000 dollars (range 0.0000606–0.001010, 0% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read (result and rows unchanged from round 7: ×0.11). Verdict: pass.
Model-sha: f7753af3ffc332e7157257f1571eebf92ed27df8e2c7fc662c7361177907c514
Rules: 0.10.1
Scope: unchanged from rounds 1-7 (2024; a fifth of the public-engagement line, four wins). Scoped round: round 7's one medium (write-up and story text) and one low (branch route shares), and that nothing regressed.
Preflight: pass (one low: stored simulation out of date, `generated/distributions.json`, expected).
Previous round: round 7's medium (write-up and story out of date for 0.10.0): resolved. Its low on branch route shares: resolved. Its low on the stale simulation: still open, expected, builder's to fix.

## Fixes checked

- **Write-up health share.** Now "about 6%" (scratch run in round 7: 5.6%). Resolved.
- **Species sentence.** "The model also counts the species kept on the farmland the meals free: half of that land returns to nature after about 20 years, valued at the site's species setting (about 7% of the result; 0 counts none). Dairy land isn't counted." Matches the model (species 7.5% in round 7, `freed_land_to_nature_share`, 20-year restoration discount, dairy outside `freed_land_ha`) and the route's note. No comparison with others. Resolved.
- **History paragraph.** The last paragraph says the rules added the tipping factor and species terms, the result rose by about a tenth (2.240e-4 to 2.456e-4, +9.6% in round 7), and the seventh round checked the new rows. Matches the numbers. Resolved.
- **Story step 4.** Now lists "the emissions avoided, the species kept on the freed farmland, the eaters' health, the institutions' savings and the coffee-shop milk". Resolved. The summary uses `{{result}}`.
- **Route shares.** Government 0.09, Guest Services 0.11, school meals 0.73, plant milk 0.06: the round 7 scratch-run shares (9%, 11%, 73.5%, 6%). Resolved.

## Regression check
- Model rows unchanged: audit-model prints the same result as round 7 (2.456e-4), the same range (6.063e-5 to 0.001010), 0% at or below zero, the same tornado order (`mobiliser_share`, `win_years_counted`, `species_existence_value`, `missing_data_discount`, next dollar). The model-sha differs from round 7 only through the text and route edits.
- Preflight passes; the only line is the expected stale-simulation low.
- Write-up: no peer or median comparison added; "the Brazilian school meals are about 70% of the result" still fits the 73% share (round 7: about 73% of the credited kilograms).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes` | The branch route shares (sum 0.99) and the outcome routes (0.37, 0.06, 0.25, 0.07) are two cuts of the same result, so the list sums to about 1.7; the first route's `overlap` still says only "Each branch counts its own meals." | routes list | Add to the first route's `overlap`: "Branch routes (who acts) and outcome routes (what changes) are two cuts of the same result." | none |
| 2 | low | presentation | `generated/distributions.json` | Stored simulation out of date (preflight low). | preflight | Run `npx tsx scripts/summaries.ts` before merge. | none |

`npm run check` was not run (slow, per the request); the write-up and story edits are text only.

## Sources checked
None new: no source or fact changed this round.

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders); `species_existence_value` third in the tornado (slider, owner's decision).
2. `@next_dollar.mercy_for_animals_plant_based` (estimate, 0.11 to 0.41).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10-30%).
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `sch_attribution_share_shared` (judgment); Brazilian school meals are about 73% of the result.

Verdict: pass (no open high or medium; two lows are the builder's).
