# Audit: the-nature-conservancy-charityevals, round 6 (scoped verification of rule ecosystem-earth-systems)

Result: 0.0002708 years of healthy life per $1,000 (range 8.888e-5 – 0.001029, 0% of draws at or below zero, as audit-model prints them). Main (844622f8) was 0.0001806 (+50%). Composition at the defaults (458.7 healthy years a year): by branch Pará cattle 38%, PRANA 35%, Chaco soy 15%, Ecuador deal 7%, the rest 6%; by kind, species 29% and pollination and breakdown risk 3% of the whole.
Verdict: pass
Model-sha: 95a2157211d57a823491e25b003ab2bdc055f119c5f02b300f1cfc566c0a77dd
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 60 rows): the tipping factor and species term in `dalys_from_tco2e`; per-branch intact hectares and Amazon shares (`deal_`, `prot_`, `zdc_`, `conv_`), `eco_*`, `species_kept`, `existence_dalys`, their sums and the four branch weights; summary and write-up. Branches, cost and adjustments as in round 5, not re-audited.
Preflight: 2 blocking lines (gaps; methane_share), both pre-existing on main, out of scope. No new blocking line.

Checks (all pass unless a finding says otherwise):
- Hectares: each forest branch's intact hectares follow its tonnes' own chain (`deal_`/`prot_at_risk_ha_per_year` × `protection_years`; `zdc_`/`conv_ha_per_year` × years ÷ years of work) × 0.725, × the branch's credit: Ecuador 29, policy 10, Pará 168, Chaco 139 intact ha; 346 in all.
- Amazon shares: Ecuador deal and Pará 1, the Chaco 0, policy work the shared 30%. Right. The Chaco dry woodland takes the tropical richness (stated in the row as a judgment, checked in the rule's audit).
- No double count: species per hectare only; S, P, R once; no branch's unmodelled share named biodiversity (siting and mine-land "habitat kept" are branches without ecosystem rows).
- Text: summary and write-up recomputed from the branch rows (zdc 175.6, prana 158.7, conv 67.6, deal 30.4, species 134.9, services 11.8 of 458.7): all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | missing-adjustment | eco_intact_ha_kept | The explainer leaves the land-purchase branch out because "it counts carbon at a management weight, not hectares kept from conversion". It does count hectares kept from conversion: `land_at_risk_ha_per_year` = 41,158 ha bought × 0.4% = 165 ha a year, × `land_protection_years` 4.6, × `land_credit` 0.22: about 124 intact ha more (+36% of the hectares), temperate. | Add `land_intact_ha` = `land_at_risk_ha_per_year * land_protection_years * eco_intactness_lost`, × `land_credit` into `eco_intact_ha_kept` and the land weight row, with its species scaled by `@nature.richness_temperate_vs_average / @nature.richness_tropical_forest_vs_average` (Amazon share 0); or correct the explainer's reason. | about +2.5% |
| 2 | low | presentation | writeup "The biggest swings" | Leaves out `$species_existence_value`, now first in the tornado (0.00019 at 4, 0.010 at 50,000). | Add "the value of a species kept, a reader's setting" to the shared settings. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @ecosystem.amazon_share_of_tropical_forest, other @ecosystem/@nature facts | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule |

## Drivers
`$species_existence_value` first; then the mobiliser's share, the missing-data discount, the years a win counts, the discount rate and the next-dollar figure, as before; `@nature.species_share_lost_per_ha` enters the top ten.
