# Audit: lever-foundation-charityevals-plant-based, round 3
Result: 5.063 ced/$ = 0.01343 years of healthy life per 1,000 dollars (range 0.001612–0.08849, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001273 (×10.55). Verdict: pass.
Model-sha: 482e13ec50beeb499ad359f23093e4d1d4cb969b00ac32827a3c395b301de7a0
Rules: 0.10.1
Scope: Round 3, scoped verification of the changes the rules 0.10.0 scripts made to this model (inventory/rule-changes/ecosystem-earth-systems.md; docs/normalization.md 2.5 and 2.28): the tipping factor and species term on `ced_from_tco2e`, the diet species rows, the model's entry in DIET/RUMINANT in scripts/_species-intrinsic-value.py, and the summary and write-up sentences about the species term. Programmes, year (2024) and cost are unchanged from round 2.
Preflight: pass. One low, expected: generated/distributions.json is out of date (regenerated at merge).
Previous round: audit-r2.md (0 high, 0 medium, 2 low, unchanged).

## What was checked

- **Rows against the other diet models.** `ruminant_share`, `habitat_species_per_kg_meat`, `freed_land_ha_per_kg_meat`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `restoration_discount`, `existence_dalys_total` and `ced_from_existence` match ai-diet-coach-charityevals formula for formula. The differences are right: `ruminant_share` reads `@diet_effects.cn_ruminant_share_of_meat`, the same China mix as this model's `net_kg_co2e_per_kg_meat` (`cn_kg_co2e_per_kg_meat`; the fact's own explainer says it is the mix behind it); `freed_land_ha` has no `land_meat_meal_share` (that is the coach idea's own row; here every meal replaces a meat meal through `evidence_adj`, already inside `credited_meals`). The ranges and defaults of the shared facts are not touched.
- **Kilograms match the health row's.** `freed_land_ha` = `credited_meals * meat_per_meal_kg * freed_land_ha_per_kg_meat`; `dalys_total` and `tco2e_total` use the same `credited_meals * meat_per_meal_kg`, so all three read one stock of kilograms, after the production response, the adjustments and the discounted years (`credited_meals` carries `production_response`).
- **Bridge.** `existence_dalys_bridged` has the same `/ cost_total * donor_cost_share * marginal_vs_past_average` as `tco2e_bridged` and `dalys_bridged` (a past average, so the `@next_dollar` factor belongs, as in the health row). It has no health lag because the species term has its own wait (`restoration_discount`, 20 years at the shared rate); the health lag is not applied twice. `ced_from_existence` uses the same healthy-years bridge as `ced_from_daly`. The row is in `ced_per_donor_dollar` once.
- **No double counting with the tonnes.** The tonnes' species term (`tcre_c_per_tco2 * extinction_share_per_c * species_total`) is climate-driven loss; the new rows are habitat-driven loss on freed land, and the `habitat_species_per_kg_meat` explainer says so ("what the meat's emissions do to species is in the tonnes"). The tipping factor sits on the heat part of the tonnes only (heat deaths), not on the air-pollution part or the species term. The eaters' health is not in the species rows. The conversion row is identical to the coach's.
- **Rule.** Matches 2.28 and the rule log: half the land to nature (`@nature.freed_land_to_nature_share`, min with the cheaper-food slot), a 20-year wait discounted at `$discount_rate`, × r ÷ (1 + r) in `habitat_species_per_kg_meat`, the slider `$species_existence_value`, and the model's own meat mix. All sliders and facts are read, none retyped; no new model-local number.
- **Scratch runs (audit-model on copies with one bridge row set to 0).** Without `ced_from_existence`: 0.01259, so the species term is 6.2% of the result (summary and write-up: "about a sixteenth", correct). Without `ced_from_tco2e`: 0.009910, so the tonnes are 26% ("about a quarter", correct). Without `ced_from_daly`: 0.01039, so the eaters' health is 23% ("about a quarter", correct); the animals are the remaining 45% ("about half", fair). The move from 0.01248 to 0.01343 (+7.6%) is the species term (+6.2%) plus the tipping factor on the tonnes (about +1.4%).
- **Prose.** The summary and the write-up (line 17) describe the species term correctly: farmland freed, half returned to nature after 20 years, valued at the site's species setting. Nothing compares with other charities. The gaps note for diners' savings and the other gaps are unchanged and still right. The two round 2 lows (public education inside the Lever China allowance; the EA Forum 429) are unchanged and remain the builder's.

## Findings

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | | | | | | | |

Lows from round 2 stand and are the builder's. The far-above line (×10.55 against the cause's median, was ×10.2) is the same cause as in round 2, Lever's estimate of meals per policy (about 60 meals a year per dollar), now ranged and carrying the missing-data discount; the median itself moved up because other models gained the species term. Not a new finding.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| diet_effects.cn_ruminant_share_of_meat | facts/diet_effects.json | verified | Sourced fact (FAOSTAT via Our World in Data per the rule log, fetched in the rules audit); explainer says it is the mix behind `cn_kg_co2e_per_kg_meat`. Not re-fetched: a shared fact. |
| @next_dollar.lever_foundation | EA Forum post | unreachable in round 2 | Not re-checked; unchanged. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
2. `$species_existence_value` (judgment, 4 to 50,000: tornado 0.0126 to 0.1205), though at the default of 400 it is 6% of the result.
3. `@welfare_ranges.fish_vs_chicken` (shared).
4. mm_meals_2025 (estimate, 15M to 60M); Lever's per-policy arithmetic would improve the model most.
5. `@next_dollar.lever_foundation` and `@diet_effects.health_dalys_per_kg_meat`.
