# Audit: compassion-in-world-farming-charityevals-other, round 3
Result: 0.02874 ced/$ = 0.00007625 years of healthy life per 1,000 dollars (range 0.00001231–0.0003667, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.0348). Verdict: fix needed.
Model-sha: f7e4aabb93e1a916a83ebfcdcaa6d590d781d753c3996ca02f588f641ff36f5a
Rules: 0.9.2
Scope: unchanged from round 2 (the other campaigns, year to 31 March 2026). Not re-audited.
Preflight: 1 blocking line (INV-3 on `bb_hen_sads`, finding 1), plus the known low about the out-of-date simulation (`npx tsx scripts/summaries.ts`).
Previous round: no open high or medium in round 2 (pass).

Change 1, the SADs-version mix in `bb_hen_sads`: the diagnosis and the number are right, the form is not. Change 2, `source.url`: right.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `bb_hen_sads` | The reviewer's catch is real: `sads_per_hen_year_enriched_to_aviary` is 2025 SADs and `sads_per_hen_year_cage_to_aviary` is 2024 (SAD_FACT_VERSION in src/engine/templates.ts, and each fact's note), so adding them and dividing by the 2024 weight understated the enriched term by 0.347/0.464 (it needed ×1.34). The arithmetic of the new formula is right. But it puts `@aim_sads.*` in a non-`ced_*` row, which INV-3 forbids ("No other row reads `@welfare_ranges.*` or `@aim_sads.*`"). The rule for two versions of one species is a second pair `sads_<s>_<v>` / `ced_<s>_<v>`. The broiler terms are already on their own basis: `bb_sads` (2025 space-only) feeds `sads_chicken_2025` / `ced_chicken_2025`, correct and unchanged. | `npx tsx scripts/preflight.ts compassion-in-world-farming-charityevals-other`: "high INV-3 bb_hen_sads species weight: only ced_* rows may read species weights". | Keep `bb_hen_sads` as the battery term only (`bb_hen_battery_share * @sad_factors.sads_per_hen_year_cage_to_aviary`, 2024 SADs). Add `bb_hen_sads_enr` = `(1 - bb_hen_battery_share) * @sad_factors.sads_per_hen_year_enriched_to_aviary` (2025 SADs) and `bb_raw_hens_enr` = `bb_hens * bb_hen_sads_enr * discounted_years`. Set `bb_raw` = `bb_raw_broilers + bb_raw_hens + bb_raw_hens_enr`. Leave `sads_chicken` as is (battery hens, 2024). Make `sads_chicken_2025` = `... * bb_outcome * (bb_raw_broilers + bb_raw_hens_enr) / bb_raw`, so the enriched hens go through `ced_chicken_2025` (÷ the 2025 weight). Update the labels and explainers (the 2025 stream is broilers and enriched-cage hens). | Scratch copy with exactly this change: 0.02874 ced/$ = 7.625e-5, the same as the current model. So the fix passes preflight form without moving the result. |
| 2 | low | presentation | `bb_hen_sads` explainer | After fix 1 the explainer sentence about putting the enriched figure on the 2024 basis no longer applies. | n/a | Replace it with the split above. | 0 |
| 3 | low | presentation | write-up and summary | The earlier 7.39e-5 appears in the write-up wherever the result is quoted. | `npx tsx scripts/summaries.ts` is also due | After fix 1, re-run summaries.ts and update the write-up's result to 7.6e-5. | 0 (text) |

Change 2, `source.url` is `https://charityevals.org/compassion-in-world-farming`: right. build-cea SKILL.md says "`https://charityevals.org/<charity>` for the charity's main model, else `/<charity>/<id>`". By `charities/compassion-in-world-farming.json` `lines`, this model's line (other-campaigns) is $6,085,329, against $4,563,996 each for food-business and cage-legislation, so it is the largest. The two siblings keep their `/<charity>/<id>` URLs.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `sads_per_hen_year_enriched_to_aviary` version | facts/sad_factors.json note | verified | "2025 SADs ... Models divide it by Ambitious Impact's 2025 hen weight"; SAD_FACT_VERSION says 2025 |
| `sads_per_hen_year_cage_to_aviary` version | facts/sad_factors.json note | verified | "2024 SADs: 28.94 = 62.38 ... × ... 2024 hen weight 0.464"; SAD_FACT_VERSION says 2024 |
| `sads_per_broiler_space_only` version | facts/sad_factors.json note | verified | 2025 SADs, via `sads_chicken_2025`, on its own basis |

## Drivers
Unchanged from round 2: the shared `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `daly_per_sad` and the fish welfare range lead the tornado. The benchmark is still about half of the result. The correction raised the result by 3% only, because the enriched share is 70% of the hens and hens are about a third of the result.
