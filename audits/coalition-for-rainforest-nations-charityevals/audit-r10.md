# Audit: coalition-for-rainforest-nations-charityevals, round 10 (scoped verification of rule ecosystem-earth-systems)

Result: -0.0003633 years of healthy life per $1,000 (range -0.05241 – 0.03769, 49% of draws at or below zero, as audit-model prints them). Main (844622f8) was -0.0005944: the harm is 39% smaller. Composition at the defaults (outcome -1.77 healthy years a year before cost): the finance goal's net harm as before; the forest branches' species +0.81 (about a third of the harm taken off, as the summary and write-up say), pollination +0.04 and breakdown risk +0.02 (ecosystem_uov 1.2 units of value); the tipping factor and the tonne's species term move the tonnes a few percent.
Verdict: pass
Model-sha: 81385ea0b992cd14d11491f524fe2bcf77aabb94bfb3c233cf715450954fb775
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 39 rows): the tipping factor and species term in `dalys_from_tco2e`; the conservation rows (`eco_intactness_lost`, `rbf_intact_ha`, `itmo_intact_ha`, `rbf_amazon_share`, `itmo_amazon_share`, `eco_intact_ha_kept`, `eco_amazon_intact_ha_kept`, S/P/R rows, `species_kept`, `existence_dalys`), their sums into `uov_bridged` and `dalys_direct`, the branch weights `rbf_dalys_raw`/`itmo_dalys_raw`, the summary and the write-up bullet. Programmes, reach, cost and the finance branch are as in round 9 and not re-audited.
Preflight: 1 blocking line (gaps: no gaps list), pre-existing on main, out of scope. No new blocking line.

Checks (all pass unless a finding says otherwise):
- Hectares: `rbf_ha_per_year` and `itmo_ha_per_year` are the branches' tonnes (already × permanence × (1 − leakage), the ITMO forest tonnes × Guyana's evidence) ÷ `tco2_per_ha_lost`, so the intact hectares are hectares of lasting loss avoided, × `protection_years` as the tonnes, × 0.725 (cleared to crops or pasture), × each branch's credit (evidence, counterfactual, attribution × mobiliser, missing data, next dollar) as the tonnes and pandemic rows. The ITMO hectares are gross of the buyers' extra emissions, correctly: those offset tonnes, not forest.
- No double count: the species are per hectare only; the tonnes carry only the climate term; S, P, R are read once (S in `dalys_direct`, P+R in `uov_bridged`); κ = 1; the pandemic rows are unchanged and separate. `unmodelled_benefits_adj` names no biodiversity or water.
- Amazon share 40% (10-80%): the payments counted are all REDD+ results-based payments 2010-2021; Brazil's Amazon Fund, Guyana, Colombia's and Ecuador's Amazon results make up roughly two fifths of them, so the number stands (see finding 1 on its explainer). Tropical richness 3.5 and remote-forest pollination weight right for the land.
- Text: existence 0.81 of a harm of 2.65 before it is about a third: summary and write-up hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | rbf_amazon_share | The explainer says the largest single result is Guyana's. The branch counts all REDD+ results-based payments committed 2010-2021 (rbp_committed_2010_2021), of which Brazil's Amazon Fund (Norway, Germany) is by far the largest; Guyana's $250M is about 5%. | Reword: "The payments counted are all REDD+ results-based payments; the largest, Brazil's Amazon Fund, and Guyana's, Colombia's and Ecuador's Amazon results come to roughly two fifths. Our judgment, 40% (10% to 80%)." | none |
| 2 | low | presentation | tco2_per_ha_lost | The explainer still says it is "only used to turn tonnes into hectares for the pandemic-risk rows"; it now also sets the ecosystem and species hectares. | "...for the pandemic-risk, ecosystem and species rows." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| rbp_committed_2010_2021 (for the Amazon share) | https://forestdeclaration.org/wp-content/uploads/2022/08/Forest-rewards-Progress-since-2014-low-res.pdf | fetched | $4.6 billion of results-based payments confirmed; the summary gives no country split, so the Amazon share rests on the known recipients (judgment) |
| @ecosystem.*, @nature.* | facts/ecosystem.json, facts/nature.json | not re-fetched | shared facts, audited with the rule; read unchanged |

## Drivers
The result's sign is still the finance goal's (`fin_new_aid_share` first in the tornado). `$species_existence_value` is now second (at 50,000 the result turns positive, 0.022). The ecosystem inputs this model sets (Amazon shares, intactness class) move the result under 1%.

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline -0.0003633 → 0.00005316 (+1.1e+2%), 29 rows changed, against e2c8e91f.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.00005316 → 0.008722 (+1.6e+4%), 17 rows changed, against 7f61979c.
