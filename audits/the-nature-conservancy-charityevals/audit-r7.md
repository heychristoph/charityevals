# Audit: the-nature-conservancy-charityevals, round 7 (scoped verification of fix e2c8e91f, rule ecosystem-earth-systems)

Result: 0.0002777 years of healthy life per $1,000 (range 9.990e-5 – 0.001001, 0% of draws at or below zero, as audit-model prints them). Round 6 was 0.0002708 (+2.5%). Composition at the defaults (470.3 healthy years a year): by branch Pará cattle 37%, PRANA 34%, Chaco soy 14%, Ecuador deal 6.5%, land bought 3.9%, the rest 4%; by kind, species 30% and pollination 2% of the whole.
Verdict: pass
Model-sha: 6d17d4bbd6d2d625d259312f57f9f129989cb8e2eb4cd509eda22dacc15d48aa
Rules: 0.10.0
Scope: only round 6's findings and the fix (`git diff b36c2df4..e2c8e91f`): new rows `land_intact_ha`, `eco_temperate_species_per_intact_ha`; `eco_intact_ha_kept`, `species_kept`, `land_dalys_raw`, the summary and write-up. Everything else as in round 6, not re-audited. Round 6 passed; verified because the value moved +2.5%.
Preflight: 2 blocking lines (gaps; methane_share), both pre-existing on main, out of scope. No new blocking line. audit-model: no finding.
Previous round: #1 (low, land purchases' hectares) resolved: `land_intact_ha` = 164.6 ha a year × 4.63 discounted years × 0.725 = 552.6, × `land_credit` 0.225 = 124.2 intact ha, at the temperate species figure, Amazon share 0, as the fix said. #2 (low, species value in the swings) resolved: the write-up's first swing gives 0.7× at 4 and about 40× at 50,000 (tornado: 1.93e-4 and 0.0109 against 2.78e-4).

Checks (all pass unless a finding says otherwise):
- Wiring: `land_intact_ha` follows `land_tco2e`'s own chain (`land_at_risk_ha_per_year` × `land_protection_years`). It enters `eco_intact_ha_kept`, so pollination (`ecosystem_dalys`) and breakdown risk (`ecosystem_uov`) count it; `land_dalys_raw` adds species, pollination and breakdown risk to match, and no Amazon term. `species_kept` takes the land out of the tropical sum and adds it at 1.67e-4: 0.358 species-equivalents. Counted once: `land_unmodelled_benefits_adj` names no biodiversity (water, flood protection, recreation, gifts of land).
- Text recomputed from the branch rows (zdc 175.6, prana 158.7, conv 67.6, deal 30.4, land 18.2 of 470.3; species 143.2): summary "nearly two fifths", "about a third", "three tenths" and the write-up's "about a seventh", "about a fifteenth", "land bought ... a little" all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|

No open finding.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @ecosystem.intactness_lost_intensive, @nature.richness_temperate_vs_average | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule; the land row's intensive class is a stated stand-in |

## Drivers
`$species_existence_value` first; then the mobiliser's share, the missing-data discount, the years a win counts, the discount rate and the next-dollar figure, as before.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.0002777 → 0.0003072 (+11%), 56 rows changed, against e2c8e91f.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.0003072 → 0.004486 (+1.4e+3%), 34 rows changed, against aba27395.
