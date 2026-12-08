# Audit: ai-diet-coach-charityevals, round 9 (scoped verification of rule ecosystem-earth-systems)

Result: 1.117 ced/$ = 0.002964 years of healthy life per $1,000 (range 0 – 0.02659, 20% of draws at or below zero, as audit-model prints them); cause median 0.001273 (x2.33). Composition at the defaults: tonnes 36%, health 13%, animals 44%, species on freed land 7% (species at 0 would give 0.002749; species is 7.3% of the result incl. the tonne term). Main was 0.002718 (+9.1%). 
Verdict: fail
Model-sha: 0cd0fe6d1afdd3b4544633a1fab17b2b8ffb7e5b4c41cf7d6bf72d5406c61f8f
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 12 rows): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) and the species term in `ced_from_tco2e`; the species-on-freed-land chain (`ruminant_share`, `freed_land_ha_per_kg_meat`, `habitat_species_per_kg_meat`, `freed_land_ha`, `freed_land_to_nature_share`, `habitat_species_per_freed_ha`, `restoration_discount`, `existence_dalys_total`, `existence_dalys_bridged`, `ced_from_existence`) and its sum into `ced_per_donor_dollar`; the summary, routes/gaps and headline-explainer text. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (diff touches neither routes nor gaps; any blocking line listed in Findings is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Country and ruminant share: Brazil, ruminant_share = @diet_effects.bra_ruminant_share_of_meat 0.35 (0.30-0.40), the mix behind the model's own emissions fact bra_kg_co2e_per_kg_meat (17 kg/kg); matches.
- Wiring against 2.28: `freed_land_ha` reads the same credited meals and meat kilograms as the model's health row (`dalys_total`); `freed_land_to_nature_share` = min(0.5, 1 - 0) = 0.5; `restoration_discount` = 1.04^-20 = 0.456, applied once; the perpetuity factor r/(1+r) sits only in `habitat_species_per_kg_meat`; the term is bridged with the same `donor_cost_share` (and `marginal_vs_past_average` where the other bridges have it) as the tonnes and health.
- No double count: the reducer's health (`@diet_effects.health_dalys_per_kg_meat`) is read only by `dalys_total`; none of the new rows reads it or any health row. Land-use-change tonnes (Brazilian models) carry the tonne's climate term only; the habitat term is in hectares, never in tonnes. The tipping factor is the only change in the heat part; no model here has tail channels, so no `heat_tail_excluded` is needed.
- Text against numbers: ced_from_existence 0.078 of 1.117 = 7.0%; summary and write-up composition sentences recomputed from the rows (see findings for the one that is off).
- Pre-existing, out of scope: mechanical lows/mediums on spread and cause median, and `generated/distributions.json` out of date (run summaries.ts at the restamp).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | routes: "The same meals: species that can live on the land..." note | The note says the route is "about 26% of the result"; the route's own `share` (0.07), the summary ("about a fourteenth"), the write-up (7%) and the computed rows (ced_from_existence 0.078 of 1.117 = 7.0%) all say about 7%. The 26% is the round-3 figure before the audit fixes cut the term about fivefold. | Set the note to "about 7% of the result at the default of 'Value of one species kept from extinction'". | Text only, none on the number |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ruminant_share | facts/diet_effects.json or facts/nature.json (OWID per-capita-meat-type / FAOSTAT) | verified against the fact file | the mix matches the country of the model's emissions fact; fact files audited in the rule's own rounds |
| habitat_species_per_kg_meat, restoration_discount | facts/nature.json (Ball et al. 2025, PMC12454142) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |

## Drivers
Of the species term: `$species_existence_value` (judgment, 4 to 50,000; at 0 the result falls by the species share above), `ruminant_share` (sourced), `@nature.freed_land_to_nature_share` and `restoration_lag_years` (judgments). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model). Most improving: a country-specific LIFE ratio per kilogram (not built).
