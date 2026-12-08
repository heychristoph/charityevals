# Audit: compassion-in-world-farming-charityevals-other, round 4
Result: 0.02874 ced/$ = 0.00007625 years of healthy life per 1,000 dollars (range 0.00001231–0.0003667, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.0348). Verdict: pass.
Model-sha: a9a3b2bd0c494c6ffb8e92aeaa69beda33f7435afa98d711f054ee6acd2fe51f
Rules: 0.9.2
Scope: unchanged from round 2 (the other campaigns, year to 31 March 2026). Not re-audited.
Preflight: pass (no blocking line); the known low about the out-of-date simulation (`npx tsx scripts/summaries.ts`), expected.
Previous round: round 3 finding 1 (high, INV-3 and the SADs-version mix in `bb_hen_sads`): resolved. Findings 2 (explainer) and 3 (write-up and summary result, regenerate summaries) were lows: finding 2 resolved, finding 3 still due, the builder's.

Scoped round: only round 3's high and the changes made for it.

- **SAD years.** `SAD_FACT_VERSION` (src/engine/templates.ts): `sads_per_hen_year_cage_to_aviary` 2024, `sads_per_hen_year_enriched_to_aviary` 2025, `sads_per_broiler_space_only` 2025. `bb_hen_sads` is now only `bb_hen_battery_share * cage_to_aviary` (2024). `bb_hen_sads_enr` is `(1 - bb_hen_battery_share) * enriched_to_aviary` (2025). `bb_sads` is the broilers' 2025 figure. Each stream has a single SAD year.
- **INV-3.** No row but `ced_*` reads `@aim_sads.*` or `@welfare_ranges.*`: `bb_hen_sads*` read `@sad_factors.*` only. Preflight passes, no INV-3 line. `ced_chicken` divides the 2024 stream by the 2024 hen weight; `ced_chicken_2025` divides the 2025 stream by the 2025 weight, each its own year's.
- **No double counting, shares sum to 1.** `bb_raw = bb_raw_broilers + bb_raw_hens + bb_raw_hens_enr`, and `bb_hens` is split only by `bb_hen_battery_share` and its complement, so each hen is in one of the two hen rows. `downstream_value` reads `bb_raw`. `sads_chicken` takes `bb_outcome * bb_raw_hens / bb_raw` (2024), `sads_chicken_2025` takes `bb_outcome * (bb_raw_broilers + bb_raw_hens_enr) / bb_raw` (2025): the two fractions sum to 1 and the finance branch's `bb_outcome` is counted once. The diet branches' shares are 0.922 + 0.065 + 0.013 = 1 (`meal_sads_share_*`). Every branch's outcome therefore reaches exactly one species row, and the species rows sum to `sads_per_donor_dollar`.
- **Nothing else regressed.** audit-model prints 7.625e-5, the same as round 3 (range, 0% at or below zero and the cause median ×0.0348 unchanged; tornado order unchanged). The other branches' rows are untouched. `source.url` is `https://charityevals.org/compassion-in-world-farming`, right for the charity's largest dollars line (round 3 checked: $6,085,329 against $4,563,996 for each sibling).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `ced_chicken_2025` label | The label says "broilers at benchmarked companies"; its stream now also holds the enriched-cage hens. | `ced_chicken_2025` label; `sads_chicken_2025` label says "broilers and enriched-cage hens". | Relabel it "broilers and enriched-cage hens at benchmarked companies". | 0 (text) |
| 2 | low | presentation | write-up and summary | Summaries and the write-up are regenerated after this round (preflight's out-of-date simulation line). | preflight-r4 | Run `npx tsx scripts/summaries.ts` and set quoted results to 7.6e-5. | 0 (text) |

No open high or medium.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `sads_per_hen_year_cage_to_aviary` version | src/engine/templates.ts `SAD_FACT_VERSION` | verified | 2024 |
| `sads_per_hen_year_enriched_to_aviary` version | src/engine/templates.ts `SAD_FACT_VERSION` | verified | 2025 |
| `sads_per_broiler_space_only` version | src/engine/templates.ts `SAD_FACT_VERSION` | verified | 2025 |
| `meal_sads_share_fish/chicken/pig` | facts/sad_factors.json | verified | 0.922 / 0.065 / 0.013, sum 1 |

## Drivers
Unchanged from round 3: the shared `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `daly_per_sad` and the fish welfare range lead the tornado; the finance branch's own `bb_counterfactual_adj`, `bb_hen_share_moved` and `bb_attribution_share_shared` are judgments inside the benchmark branch.

Re-stamped (8 Dec 2026): Relabel ced_chicken_2025 to include enriched-cage hens (r4 low; text only). Mechanical: headline unchanged, against 6621ba98.
