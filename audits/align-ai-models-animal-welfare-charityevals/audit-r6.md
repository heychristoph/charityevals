# Audit: align-ai-models-animal-welfare-charityevals, round 6 (scoped verification of rule ecosystem-earth-systems)

Result: 0.03555 ced/$ = 0.00009431 years of healthy life per $1,000 (range 0 – 0.001597, 76% of draws at or below zero, as audit-model prints them); cause median 0.001320 (x0.071). Composition at the defaults: animals 55%, tonnes 25%, health 14%, species on freed land 4.7%. Main was 0.00008914 (+5.8%). 
Verdict: fail
Model-sha: dacd74ad254a69e71b1f098ef9f96361014af90c28a4190017d482e88dfe610c
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 12 rows): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) and the species term in `ced_from_tco2e`; the species-on-freed-land chain (`ruminant_share`, `freed_land_ha_per_kg_meat`, `habitat_species_per_kg_meat`, `freed_land_ha`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `restoration_discount`, `existence_dalys_total`, `existence_dalys_bridged`, `ced_from_existence`) and its sum into `ced_per_donor_dollar`; the summary, routes/gaps and headline-explainer text. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (diff touches neither routes nor gaps; any blocking line listed in Findings is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Country and ruminant share: China, ruminant_share = @diet_effects.cn_ruminant_share_of_meat 0.17 (0.13-0.18), the mix behind cn_kg_co2e_per_kg_meat (8.5); matches.
- Wiring against 2.28: `freed_land_ha` reads the same credited meals and meat kilograms as the model's health row (`dalys_total`); `freed_land_to_nature_share` = min(0.5, 1 - 0) = 0.5; `restoration_discount` = 1.04^-20 = 0.456, applied once; the perpetuity factor r/(1+r) sits only in `habitat_species_per_kg_meat`; the term is bridged with the same `donor_cost_share` (and `marginal_vs_past_average` where the other bridges have it) as the tonnes and health.
- No double count: the reducer's health (`@diet_effects.health_dalys_per_kg_meat`) is read only by `dalys_total`; none of the new rows reads it or any health row. Land-use-change tonnes (Brazilian models) carry the tonne's climate term only; the habitat term is in hectares, never in tonnes. The tipping factor is the only change in the heat part; no model here has tail channels, so no `heat_tail_excluded` is needed.
- Text against numbers: ced_from_existence 0.00165 of 0.03555 = 4.65%; summary and write-up composition sentences recomputed from the rows (see findings for the one that is off).
- Pre-existing, out of scope: mechanical lows/mediums on spread and cause median, and `generated/distributions.json` out of date (run summaries.ts at the restamp).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | routes: species route note | The note says "about 30% of the result"; the route's `share` (0.047), the summary and write-up ("about a twentieth") and the rows (4.65%) say under 5%. | Set the note to "about 5% of the result at the default ...". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ruminant_share | facts/diet_effects.json or facts/nature.json (OWID per-capita-meat-type / FAOSTAT) | verified against the fact file | the mix matches the country of the model's emissions fact; fact files audited in the rule's own rounds |
| habitat_species_per_kg_meat, restoration_discount | facts/nature.json (Ball et al. 2025, PMC12454142) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |

## Drivers
Of the species term: `$species_existence_value` (judgment, 4 to 50,000; at 0 the result falls by the species share above), `ruminant_share` (sourced), `@nature.freed_land_to_nature_share` and `restoration_lag_years` (judgments). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model). Most improving: a country-specific LIFE ratio per kilogram (not built).
