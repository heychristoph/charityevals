# Audit: alt-protein-scale-up-funding-charityevals, round 5 (scoped verification of rule ecosystem-earth-systems)

Result: 0.4800 ced/$ = 0.001273 years of healthy life per $1,000 (range 0 – 0.01972, 86% of draws at or below zero, as audit-model prints them); cause median 0.001320 (x0.96). Composition at the defaults: tonnes 58%, health 25%, animals 19%, species on freed land 10%, less taxpayers' cost about 11%. Main was 0.001122 (+13%). 
Verdict: pass
Model-sha: 86fd8d519057999b489aa39c442ab7ad64ecaab884d7efae800d255ca13ff794
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 12 rows): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) and the species term in `ced_from_tco2e`; the species-on-freed-land chain (`ruminant_share`, `freed_land_ha_per_kg_meat`, `habitat_species_per_kg_meat`, `freed_land_ha`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `restoration_discount`, `existence_dalys_total`, `existence_dalys_bridged`, `ced_from_existence`) and its sum into `ced_per_donor_dollar`; the summary, routes/gaps and headline-explainer text. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (diff touches neither routes nor gaps; any blocking line listed in Findings is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Country and ruminant share: World (the model is about the whole alternative-protein market), ruminant_share = @nature.ruminant_share_of_meat 0.26, the world mix behind @alt_protein.net_kg_co2e_per_kg_meat; matches.
- Wiring against 2.28: `freed_land_ha` reads the same credited meals and meat kilograms as the model's health row (`dalys_total`); `freed_land_to_nature_share` = min(0.5, 1 - 0) = 0.5; `restoration_discount` = 1.04^-20 = 0.456, applied once; the perpetuity factor r/(1+r) sits only in `habitat_species_per_kg_meat`; the term is bridged with the same `donor_cost_share` (and `marginal_vs_past_average` where the other bridges have it) as the tonnes and health.
- No double count: the reducer's health (`@diet_effects.health_dalys_per_kg_meat`) is read only by `dalys_total`; none of the new rows reads it or any health row. Land-use-change tonnes (Brazilian models) carry the tonne's climate term only; the habitat term is in hectares, never in tonnes. The tipping factor is the only change in the heat part; no model here has tail channels, so no `heat_tail_excluded` is needed.
- Text against numbers: ced_from_existence 0.0478 of 0.480 = 10.0%; summary and write-up composition sentences recomputed from the rows (see findings for the one that is off).
- Pre-existing, out of scope: mechanical lows/mediums on spread and cause median, and `generated/distributions.json` out of date (run summaries.ts at the restamp).

Findings: none.

Pre-existing, not this rule's: preflight blocks on `routes` (no routes list) on main as well; out of scope.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ruminant_share | facts/diet_effects.json or facts/nature.json (OWID per-capita-meat-type / FAOSTAT) | verified against the fact file | the mix matches the country of the model's emissions fact; fact files audited in the rule's own rounds |
| habitat_species_per_kg_meat, restoration_discount | facts/nature.json (Ball et al. 2025, PMC12454142) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |

## Drivers
Of the species term: `$species_existence_value` (judgment, 4 to 50,000; at 0 the result falls by the species share above), `ruminant_share` (sourced), `@nature.freed_land_to_nature_share` and `restoration_lag_years` (judgments). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model). Most improving: a country-specific LIFE ratio per kilogram (not built).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.007936 → 0.007903 (−0.41%), 25 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
