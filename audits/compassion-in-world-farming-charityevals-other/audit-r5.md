# Audit: compassion-in-world-farming-charityevals-other, round 5
Result: 0.02973 ced/$ = 0.00007886 years of healthy life per 1,000 dollars (range 0.00001134–0.0004045, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002194 (×0.0360). Verdict: pass.
Model-sha: 0fd78b9a9d54cedea62d2e63406351f187e4e6c6c3a53a98bc7dbb5bc9f08396
Rules: 0.10.1
Scope: unchanged from round 2 (the other campaigns, year to 31 March 2026). Not re-audited.
Preflight: pass (no blocking line); the known low about the out-of-date simulation (`npx tsx scripts/summaries.ts`), expected.
Previous round: round 4 had no open high or medium; its two lows (relabel `ced_chicken_2025`; regenerate summaries) are the builder's.

Scoped round: the changes of rules 0.10.0 (docs/normalization.md 2.5 and 2.28, inventory/rule-changes/ecosystem-earth-systems.md) as applied to this model, and what the model added with them.

- **Rows match the other diet models.** Compared with project-slingshot-charityevals: `ruminant_share`, `habitat_species_per_kg_meat`, `freed_land_ha_per_kg_meat`, `freed_land_to_nature_share`, `restoration_discount`, `habitat_species_per_freed_ha`, `existence_dalys_total` and `ced_from_existence` are formula-for-formula the same (shared `@nature.*` and `@diet_effects.*` facts, `$species_existence_value`, `$discount_rate`). `ruminant_share` reads `@diet_effects.us_ruminant_share_of_meat` (0.31), the same US mix `kg_co2e_per_kg_meat` reads (`@diet_effects.us_kg_co2e_per_kg_meat`), so the meal mix is one for emissions and land; there is no UK fact, and the explainer says so. The only difference is `existence_dalys_bridged`, which also multiplies by `marginal_vs_past_average`: right, since this model's `tco2e_bridged` and `dalys_bridged` do, and Slingshot's do not.
- **Kilograms consistent with the health row.** `freed_land_ha` = `meals_credited * land_meat_meal_share * meat_per_meal_kg * freed_land_ha_per_kg_meat`; `dalys_total` takes `meals_credited * land_meat_meal_share * meat_per_meal_kg * health_dalys_per_kg_meat` for its land meat part (the fish part is separate and has no land). Same meals (123,465 after the production response and adjustments), same 0.6 share, same 0.15 kg: 11,112 kg, × 0.009941 ha/kg = 110.46 ha (recomputed, equals the row). `existence_dalys_total` = 0.5 × 110.46 × 3.758e-6 × 0.4564 × 400 = 0.0379, equals the row.
- **No double counting.** The habitat term is hectares freed by the meat not produced (land-driven loss); `tco2e_total`'s species term is climate-driven loss per tonne; the two are separate channels (2.28), and the route's overlap note says so. The eaters' health stays in `dalys_total` only. Compliance costs (`ced_from_uov`) are untouched. `ced_per_donor_dollar` sums `ced_fish + ced_fish_2024 + ced_octopus + ced_chicken + ced_chicken_2025 + ced_pig + ced_from_uov + ced_from_tco2e + ced_from_daly + ced_from_existence`, each once. The `freed_land_to_cheaper_food_share` slot is 0, so no share of the land is counted twice.
- **Story still adds up.** Step 4 is now `− {-1000 * (ced_from_uov + ced_from_tco2e + ced_from_daly + ced_from_existence)}`, the same four rows as the net sum in `ced_per_donor_dollar` (gross ced_* species rows, then the four bridges); step 5 is `1000 * ced_per_donor_dollar`; step 6 divides by `ced_per_donor_dollar / result`. Its text names "climate, health and species gains". `ced_from_existence` = +0.000885, `ced_from_daly` +0.001643, `ced_from_tco2e` +0.003043, `ced_from_uov` -0.001758: all signs as described.
- **Prose.** The route "species on the freed farmland" has share 0.03 and the computed share is 0.000885 / 0.02973 = 2.98%. Rows are `freed_land_ha`, `existence_dalys_total`, `ced_from_existence`. The write-up sentence (half the freed farmland returns to nature, about 3% of the result at the site's value of a species) is right, and the model's summary uses live `{{result}}`. The not-modelled paragraph still lists the money savers and prices as before, with no contradiction.
- **Result move.** 7.625e-5 to 7.886e-5 (+3.4%): the species term (+3.0%) plus the tipping factor and species term in `ced_from_tco2e` (+0.4% net of the other changes). audit-model's tornado now has `species_existence_value` (4 to 50,000, 7.6e-5 to 3.8e-4) as a judgment among the drivers, a shared slider the model cannot narrow.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `meat_per_meal_kg` unit | Its unit says "kg"; Slingshot's says "kg / meal". | model row unit | Set the unit to "kg / meal". | 0 (text) |
| 2 | low | presentation | write-up and summaries | The stored simulation and quoted results are regenerated after this round (preflight's out-of-date line); r4's low about the `ced_chicken_2025` label still stands. | preflight | Run `npx tsx scripts/summaries.ts`; relabel `ced_chicken_2025` "broilers and enriched-cage hens at benchmarked companies". | 0 (text) |

No open high or medium.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ruminant_share` | facts/diet_effects.json `us_ruminant_share_of_meat` | verified | shared fact, 0.31; the mix `kg_co2e_per_kg_meat` uses |
| `freed_land_to_nature_share`, `restoration_lag_years` | facts/nature.json | verified | 0.5 (min with 1 minus the cheaper-food share 0) and 20 years; reading shared facts is no finding |
| `land_meat_meal_share` | none (model judgment 0.4, 0.6, 0.8) | unchanged | the share the health row uses, unchanged since earlier rounds |

## Drivers
The shared `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `daly_per_sad` and `species_existence_value` lead the tornado, then the diet work's `dt_shift_share` and the fish welfare range. The species-on-farmland route is about 3% of the result.
