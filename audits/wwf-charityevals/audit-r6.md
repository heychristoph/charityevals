# Audit: wwf-charityevals, round 6 (scoped verification of fix e2c8e91f, rule ecosystem-earth-systems)

Result: 0.0001118 years of healthy life per $1,000 (range 3.219e-5 – 5.279e-4, 0% of draws at or below zero, as audit-model prints them). Round 5 was 0.0001225 (−9%). Composition at the defaults (41.03 healthy years a year): by branch permanence deals 32%, Great Plains ranches 23%, protection policy 17%, companies' forests 14%, mangroves 10%, the rest 4%; by kind carbon 42%, species 31%, pandemic risk, pollination, breakdown risk and incomes the rest.
Verdict: pass
Model-sha: 446b4bbec6aeb41924fc0ec6bd0518eb5d8afa8349e7b9487094f98d4d896bd5
Rules: 0.10.0
Scope: only round 5's findings and the fix (`git diff b36c2df4..e2c8e91f`): new rows `mkt_intactness_lost`, `mkt_species_per_intact_ha`, `eco_temperate_species_per_intact_ha`, `ranch_intact_ha`; `mkt_intact_ha`, `eco_intact_ha_kept`, `species_kept`, the ranch and companies' weight rows, the summary and write-up. Everything else as in round 5, not re-audited.
Preflight: 2 blocking lines (gaps; methane_share), both pre-existing on main, out of scope. No new blocking line. audit-model: no finding.
Previous round: #1 (medium, companies' forests' intactness and richness) resolved: `mkt_intactness_lost` = 0.3 × 0.725 + 0.7 × (0.725 − 0.576) = 0.3218, and `mkt_species_per_intact_ha` weights tropical (9.74e-4) and temperate (1.67e-4) species by that intactness = 7.13e-4, the fix as written; wired into `species_kept` and `mkt_dalys_raw`. #2 (medium, summary spread) resolved: the summary ends "the result is mostly uncertainty (plausible range {{range}})". #3 (low, ranch grassland) resolved: `ranch_intact_ha`. #4 (low, write-up swings) resolved: the species value is the first swing (0.69× at 4, 40× at 50,000, as the tornado gives), the draws sentence says none fall at or below zero.

Checks (all pass unless a finding says otherwise):
- `ranch_intact_ha` follows `ranch_avoided_tco2e`'s own chain (new hectares × loss rate × site factor × discounted commitment years) without the tonnes per hectare, × (0.725 − 0.668): 83.5 ha, × `ranch_credit` 0.122 = 10.2 intact ha. In `eco_intact_ha_kept` (breakdown risk) and `species_kept` at the temperate figure; not in `eco_service_intact_ha_kept` or the Amazon sum, and `ranch_dalys_raw` matches (species and breakdown risk, no pollination). Counted once.
- `species_kept` = 0.0317 species-equivalents (12.67 healthy years at the default value): the tropical branches at the tropical figure, the companies at their mix, the ranches at the temperate one.
- Text recomputed from the branch rows (raw × credit; pfp 13.05, ranch 9.35, pol 6.79, mkt 5.86, mang 4.11 of 41.03; carbon 17.08, species 12.67): summary "about two fifths carbon, about three tenths species" and the write-up's "about three tenths, nearly a quarter, about a sixth, about a seventh, about a tenth" all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | double-count | ranch_unmodelled_benefits_adj; writeup "What isn't modelled" | The ranch branch's unmodelled share (+20%) still names "grassland birds and pollinators (not on the scale)", and the write-up still lists grassland birds among effects counted only as shares, but the ranch grassland's species are now counted (`ranch_intact_ha` at the temperate figure). The overlap is the birds' part of the +20%: about 1% of the result at most. | Take grassland birds out of the explainer (as cool-earth took biodiversity out of its share) and lower the best guess to about +15%; drop "grassland birds" from the write-up's list. | about −1% |
| 2 | low | wrong-input | ranch_intact_ha, mkt_intactness_lost | Both subtract one shared intactness fact from another (intensive − extensive, 0.725 − 0.668; intensive − plantation, 0.725 − 0.576). The facts' ranges are GLOBIO's two taxon groups and are drawn independently (src/engine/montecarlo.ts has no correlation), so in the simulation the difference can be negative: by the ranges, roughly a third of the ranch draws and a tenth of the companies' temperate draws (ploughing rangeland counted as gaining species). The default is unaffected. | Wrap each difference in `max(0, …)`, or give the two gaps their own shared facts (from the same taxon groups, so low with low) and read those. | none at the default; narrows the range slightly |
| 3 | low | presentation | writeup "The biggest swings" | "Local incomes ... the result moves by about −7% and +13%": with `ln_gain_per_person_year` at −0.02 and 0.04 it moves by −7% and +10%. | "about −7% and +10%". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @ecosystem.intactness_lost_intensive / _extensive / _plantation, @nature.richness_temperate_vs_average | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule; read unchanged |

## Drivers
`$species_existence_value` first (7.7e-5 at 4, 0.0045 at 50,000); then the discount rate, the missing-data discount, the mobiliser's share, the years a win counts and the next-dollar figure, as before. `mkt_tropical_share` now also moves the companies' species.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.0001118 → 0.0001529 (+37%), 33 rows changed, against e2c8e91f.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.0001529 → 0.001896 (+1.1e+3%), 21 rows changed, against aba27395.
