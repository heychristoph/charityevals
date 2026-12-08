# Audit: wwf-charityevals, round 5 (scoped verification of rule ecosystem-earth-systems)

Result: 0.0001225 years of healthy life per $1,000 (range 3.283e-5 – 5.210e-4, 0% of draws at or below zero, as audit-model prints them). Main (844622f8) was 0.00006944 (+76%). Composition at the defaults (44.97 healthy years a year): by branch permanence deals 29%, companies' forests 23%, Great Plains ranches 19%, protection policy 15%, mangroves 9%, the rest 4%; by kind carbon 38%, species 36%, pandemic risk, pollination, breakdown risk and incomes the rest.
Verdict: fail
Model-sha: dd95c6dc6528ea75e0f57eeed7488c0e829cdf61ea86d632cb5bc033108df420
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 48 rows): the tipping factor and species term in `dalys_from_tco2e`; per-branch intact hectares and Amazon shares (`pfp_`, `pol_`, `mkt_`, `mang_`), `eco_*`, `species_kept`, `existence_dalys`, their sums and the branch weights; the summary, story step and write-up. Branches, cost and adjustments as in round 4, not re-audited.
Preflight: 2 blocking lines (gaps; methane_share), both pre-existing on main, out of scope. No new blocking line.

Checks (all pass unless a finding says otherwise):
- Hectares: the permanence deals, policy and mangrove intact hectares follow their tonnes' chains (with `pfp_average_spend_vs_year` for the deals) × 0.725 × each branch's credit: 13, 7, 17 (companies) and 5 intact ha; 42 in all.
- Amazon shares: deals 80% (ARPA, Peru, Colombia; Bhutan out), policy the shared 30%, companies 5%, mangroves 0. Right.
- No double count: species per hectare only; S, P, R once; the ranch grassland and other branches add no hectares.
- Text: summary and write-up shares recomputed from the branch rows (pfp 13.05, mkt 10.54, ranch 8.60, pol 6.79, mang 4.11 of 44.93; species 16.41, carbon 17.08): all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | wrong-input | mkt_intact_ha, eco_species_richness_weight | The companies' forests branch takes the model's one tropical richness weight (3.5) and the full intactness of natural forest cleared to crops (0.725), but its own rows say the forests are 70% temperate (`mkt_tropical_share` 0.3) working forests "cut and regrown", already at GLOBIO's forestry class. Its species are 6.55 healthy years, 15% of the result: about three times too high. | `mkt_intact_ha` = `mkt_at_risk_ha_per_year * (mkt_tropical_share * @ecosystem.intactness_lost_intensive + (1 - mkt_tropical_share) * (@ecosystem.intactness_lost_intensive - @ecosystem.intactness_lost_plantation))`, and in `species_kept` (and the branch's weight row) scale the branch's species by `(mkt_tropical_share * eco_intactness_lost * @nature.richness_tropical_forest_vs_average + (1 - mkt_tropical_share) * (@ecosystem.intactness_lost_intensive - @ecosystem.intactness_lost_plantation) * @nature.richness_temperate_vs_average) / (that intactness * @nature.richness_tropical_forest_vs_average)`. Update the summary's and write-up's shares after. | about −10% (−8% from the richness alone) |
| 2 | medium | presentation | summary (audit-model spread) | New since main: with shared assumptions and facts at their best the model's own ranges span 19,847×, and the summary doesn't say the result is mostly uncertainty (audit-model's spread check; no spread finding on main). | Add to the summary: "the result is mostly uncertainty (plausible range {{range}})", as the other conservation models' summaries have it. | text only |
| 3 | low | missing-adjustment | eco_intact_ha_kept | The ranch grassland is left out because "grazed rangeland kept as rangeland loses no intactness", but the branch counts rangeland kept from being ploughed into cropland, which by the site's own facts loses 0.725 − 0.668 = 0.057 of a hectare's intactness. | Add `ranch_intact_ha` = the ranch branch's avoided hectares × `(@ecosystem.intactness_lost_intensive - @ecosystem.intactness_lost_extensive)` × `ranch_credit`, species at the temperate weight; or correct the reason. | about +2% |
| 4 | low | presentation | writeup "The biggest swings" | Says about one in eight draws fall at or below zero (0% now and on main) and leaves out `$species_existence_value`, first in the tornado. | "None of the simulation's draws falls at or below zero"; add the value of a species to the shared settings. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| mkt_tropical_share, mkt_loss_rate | model rows (WWF Forests Forward; certification studies) | read | the 70% temperate working forests are the model's own judgment, used for its carbon but not for its species |
| @ecosystem.intactness_lost_*, @nature.richness_* | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule |

## Drivers
`$species_existence_value` first (7.7e-5 at 4, 0.0058 at 50,000); then the missing-data discount, the mobiliser's share, the discount rate, the years a win counts, the next-dollar figure, as before.
