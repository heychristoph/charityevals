# Audit: rainforest-foundation-us-charityevals, round 6 (scoped verification of rule ecosystem-earth-systems)

Result: 0.01367 years of healthy life per $1,000 (range 0.003561 – 0.05553, 0% of draws at or below zero, as audit-model prints them). Main (844622f8) was 0.007956 (+72%). Composition at the defaults (153.9 healthy years a year): species 38%, pandemic risk 38%, carbon 17%, pollination and breakdown risk 4%, the patrollers' pay 3%; Peru's territories about 70%.
Verdict: pass
Model-sha: 8298ccc2c567ab0376e686ece8b588f12799135de358553bbba2929b2672d618
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 51 rows): the tipping factor and species term in `dalys_from_tco2e`; per-branch intact hectares and Amazon shares (`terpe_`, `tero_`, `glob_`, `land_`), `eco_*`, `species_kept`, `existence_dalys`, their sums and the four branch weights; `terpe_`/`tero_unmodelled_benefits_adj` (0 to −5%, biodiversity and water out); summary, story step and write-up. Branches, cost and the trial evidence as in round 5, not re-audited.
Preflight: 1 blocking line (gaps), pre-existing on main, out of scope. No new blocking line. audit-model's far-above medium is pre-existing (12× on main).

Checks (all pass unless a finding says otherwise):
- Hectares: each branch's intact hectares are its `*_lasting_loss_ha_per_year` (the same hectares as its tonnes and pandemic rows) × its discounted years (`land_protection_years` for titles) × 0.725, × its own credit: Peru 935 → 109, others 1,945 → 19, global 340,531 → 2.5, titles 435 → 21 intact ha; 152 in all.
- Amazon shares: Peru's Loreto territories and the Peruvian titles 1; the other territories by acres, Guyana and Brazil in, Panama out (Guyana with the Guiana Shield, as RAISG maps it); the global alliance 30% (15-50%) for COICA's share. Right. Tropical richness and remote-forest pollination right.
- No double count: species per hectare only; S, P, R once; biodiversity removed from the two territory branches' unmodelled shares.
- Text: summary and write-up shares recomputed from the rows (species 59.2, pandemic 58.5, carbon 26.1, services 5.8, pay 4.2 of 153.9; Peru 108 of 154) all hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | writeup "What drives the result" | The swings list leaves out `$species_existence_value`, now first in the tornado (0.0084 at 4, 0.67 at 50,000), and the species-per-hectare fact (third-to-fifth). | Add "the value of a species kept (a reader's setting) and the species a hectare holds" to the list. | none |
| 2 | low | presentation | writeup "Global work" | "about 3% of the result": the branch is about 1.6% (2.4 of 154; about 1.5% on main too). | "about 2% of the result". | none |
| 3 | low | presentation | terpe_/tero_unmodelled_benefits_adj | Water was taken out of the positive side with biodiversity, though no ecosystem row counts local water; the write-up still lists water as a share. | Keep "water" in the explainers' positive list. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ter_*_acres (Amazon split) | model's RFUS sources | not re-fetched | split taken from the model's own acre rows |
| @ecosystem.*, @nature.* | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts audited with the rule |

## Drivers
`$species_existence_value` first; then permanence, the discount rate, Peru's counterfactual and `@nature.species_share_lost_per_ha`. The model's own new inputs (Amazon shares) move the result under 1%.

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.01367 → 0.01582 (+16%), 30 rows changed, against e2c8e91f.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.01582 → 0.2762 (+1.6e+3%), 19 rows changed, against aba27395.
