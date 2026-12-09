# Audit: mercy-for-animals-charityevals-plant-based, round 9
Result: 0.09257 ced/$ = 0.0002456 years of healthy life per 1,000 dollars (range 0.0000606–0.001010, 0% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read (result unchanged from round 8: ×0.11). Verdict: pass.
Model-sha: d9cc29c6fd165a7b8f1e5a2cac704ac192952057a5d5d12b910b3a3f30eeea5b
Rules: 0.10.1
Scope: unchanged from rounds 1-8 (2024; a fifth of the public-engagement line, four wins). Scoped round: the species-on-freed-land term split into a US stream and a Brazilian school stream (HEAD, f1603681), and that nothing else changed.
Preflight: pass (one low: stored simulation out of date, `generated/distributions.json`, expected).
Previous round: round 8 had no open high or medium. Its two lows: route overlap sentence (still open, builder's), stale simulation (still open, expected).

## Fixes checked

- **`ruminant_share` now one shared fact.** Formula `@diet_effects.us_ruminant_share_of_meat`, which matches the test's pattern (`src/engine/normalization.test.ts` line 535). Label and explainer now say US meat. Resolved.
- **Shared formulas exact.** `existence_dalys_total`, `restoration_discount`, `freed_land_to_nature_share`, `habitat_species_per_kg_meat`, `habitat_species_per_freed_ha` and `freed_land_ha_per_kg_meat` are character-for-character the strings the test requires; `freed_land_ha` ends in `* freed_land_ha_per_kg_meat`.
- **US stream kilograms.** `freed_land_ha` = (gov + gs credited meals) × `meat_per_meal_kg` × land per kg. These are the same meals and kilograms as the US health row (`(gov_credited_meals + gs_credited_meals) * meat_per_meal_kg * health_dalys_per_kg_meat`). Credited meals already carry the production response. Consistent.
- **School stream.** `sch_ruminant_share` reads `@diet_effects.bra_school_ruminant_share_of_meat`, the fact the school emissions per kg rest on. `sch_habitat_species_per_kg_meat` and `sch_freed_land_ha_per_kg_meat` are the shared formulas with `sch_ruminant_share` substituted for `ruminant_share`, and I found no other difference (every `@nature.*` fact and the `$discount_rate / (1 + $discount_rate)` factor are the same). `sch_freed_land_ha` = `sch_credited_meals * meat_per_meal_kg * sch_freed_land_ha_per_kg_meat`: the same kilograms as `child_dalys_total` (`sch_credited_meals * meat_per_meal_kg * health_dalys_per_kg_meat`). Consistent.
- **Equivalence.** `sch_existence_dalys_total` = share × `sch_freed_land_ha` × (species per kg ÷ land per kg) × `restoration_discount` × `$species_existence_value`. The land factor cancels, leaving school kilograms × species per kg at the school mix. The US stream does the same at the US mix. Both are linear in the ruminant share, so the sum equals the old kilogram-weighted single stream exactly. audit-model confirms this: 2.456e-4, the same as round 8.
- **Bridge.** `existence_dalys_bridged` = (`existence_dalys_total` + `sch_existence_dalys_total`) ÷ `cost_total` × `donor_cost_share` × `marginal_vs_past_average`. Both streams are in, once each. No double count: `freed_land_ha` no longer includes school meals.
- **Labels and explainers.** The new rows are labelled and explained for the Brazilian school stream and point back to the shared rows. The old rows now say "US". `sch_habitat_species_per_kg_meat` carries `side_effect: "added"` like the shared row. Fine.

## Regression check
- Diff of the model between round 8 and now is these rows only (59 lines): no source, fact, slider, range, or text changed. The write-up and story are unchanged and still true ("about 7% of the result", half of the land after about 20 years).
- Tornado order and range are unchanged (`mobiliser_share`, `win_years_counted`, `species_existence_value`, `missing_data_discount`, next dollar). Range 6.063e-5 to 0.001010, 0% at or below zero.
- The same commit regenerates `generated/browser-models.json` and `src/engine/mobiliser-share-snapshot.json` (the snapshot also moved for other models' entries: CIWF, Lever). These are generated files, not the model; I did not check them against a rebuild.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `routes` ("Species on freed farmland") | The route's `rows` list names only `ruminant_share`, `freed_land_ha`, `existence_dalys_total`, `ced_from_existence`; the school stream's rows are not listed, though its note says school meals are counted. | routes list | Add `sch_ruminant_share`, `sch_freed_land_ha`, `sch_existence_dalys_total` to that route's `rows`. | none |
| 2 | low | presentation | `habitat_species_per_kg_meat`, `freed_land_ha_per_kg_meat` | Labels and explainers say "this model's meat mix" and "a kg of meat"; they are now the US mix. | rows | Say "US meat mix" in both explainers. | none |
| 3 | low | presentation | `routes` | Round 8's low still open: the first route's `overlap` does not say branch and outcome routes are two cuts of one result. | routes list | Add: "Branch routes (who acts) and outcome routes (what changes) are two cuts of the same result." | none |
| 4 | low | presentation | `generated/distributions.json` | Stored simulation out of date (preflight low). | preflight | Run `npx tsx scripts/summaries.ts` before merge. | none |

`npm run check` and the normalization test were not run (per the request); the test strings above were compared by reading.

## Sources checked
None new: no source or fact changed this round.

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders); `species_existence_value` third in the tornado (slider, owner's decision).
2. `@next_dollar.mercy_for_animals_plant_based` (estimate, 0.11 to 0.41).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10-30%).
4. `@welfare_ranges.fish_vs_chicken` (shared).
5. `sch_attribution_share_shared` (judgment); Brazilian school meals are about 73% of the result.

Verdict: pass (no open high or medium; four lows are the builder's).

Re-stamped (9 Dec 2026): r8/r9 lows: route rows and overlap, US-mix wording in two explainers (text only). Mechanical: headline unchanged, against f1603681.
