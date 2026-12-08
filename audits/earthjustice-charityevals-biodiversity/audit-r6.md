# Audit: earthjustice-charityevals-biodiversity, round 6 (scoped verification of rule ecosystem-earth-systems)

Result: 4.694e-7 years of healthy life per $1,000 (range 2.223e-8 – 4.541e-6, 0% of draws at or below zero, as audit-model prints them). Main (844622f8) was 2.974e-7 (+58%). Composition at the defaults (88.2 healthy years before adjustments): the Tongass carbon 71%, species 20%, pollination 6%, breakdown risk 2%.
Verdict: fail
Model-sha: 5ddd945c8c4dae40ac63373a78aa1f8690b610a566bf8544f2e3cd7ce7d0776b
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 24 rows): the tipping factor and species term in `dalys_from_tco2e`; the conservation rows (`eco_intactness_lost`, `eco_intact_ha_kept`, `eco_amazon_share`, `eco_*`, `species_kept`, `existence_dalys`) and their sums into `uov_bridged` and `dalys_direct`; the summary, story step; and the text that describes this model in writeups/earthjustice-charityevals.md. The win, cost and adjustments as in round 5, not re-audited.
Preflight: 1 blocking line (gaps), pre-existing on main, out of scope. No new blocking line. audit-model's outlier, far-below and spread mediums are pre-existing (on main too).

Checks (all pass unless a finding says otherwise):
- Hectares: `eco_intact_ha_kept` = 3.79M roadless ha (9.37M acres) × 0.003% logged a year × `protection_years` × 0.576 (clear-cut old growth regrown, GLOBIO's forestry class) = 270 intact ha before adjustments; the same chain as `tco2e_per_hectare_year`, and every ecosystem row then goes through the same `total_adj`, `(1 + unmodelled_benefits_adj)` and next-dollar step as the carbon.
- Biome inputs: Amazon share 0 (temperate rainforest; no threshold published), temperate richness 0.6, remote-forest pollination weight: right.
- No double count: species per hectare only; S in `dalys_direct`, P in `uov_bridged`; single-species wins add none; `other_wins_share` names no biodiversity value.
- Text: summary's "about a fifth of the result" (18.0 of 88.2) holds.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | writeups/earthjustice-charityevals.md (lines 7 and 29) | The charity's write-up still describes this model's result as "from the Tongass forest's carbon" and the Tongass win as "counted for the old-growth carbon that logging would have released". Now about 29% of it is the species the old growth holds and its pollination and breakdown risk. | Line 7: "from the Tongass forest's carbon and the species and services of the old growth kept (about a fifth of it the species, at a value the reader sets)". Line 29: "It is counted for the old-growth carbon that logging would have released, the species the old growth holds and what it does for people while intact." | text only |
| 2 | low | presentation | species_kept | The explainer (shared wording) says "after the same credit and wait as the other ecosystem rows"; in this model the ecosystem rows are before adjustments, which `outcome_total` applies to all. | "Intact hectares kept (before adjustments, which apply to it as to the carbon) × ...". | none |
| 3 | low | missing-adjustment | leakage_share | The −50% leakage, judged on carbon ("those stands hold less carbon than Tongass old growth"), now applies to the species and services as well; the second-growth stands that make up the timber elsewhere hold fewer species than old growth, so leakage of species is likely smaller. | Say in the explainer that the share is applied to the species and services as a stand-in, or split it (e.g. −30% for the non-carbon part). | under +10% if split |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tongass_acres (hectares) | model's KTOO / CRS R46505 sources | not re-fetched | 9.37M acres × 0.4047 = 3.79M ha, the row's value |
| @ecosystem.intactness_lost_plantation, @nature.richness_temperate_vs_average | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule |

## Drivers
`$species_existence_value` is first in the tornado (3.7e-7 at 4, 1.3e-5 at 50,000); then the discount rate, `logged_share_per_year`, the mobiliser's share and the years a win counts, as before.
