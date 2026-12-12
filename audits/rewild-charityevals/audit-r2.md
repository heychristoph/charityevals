# Audit: rewild-charityevals, round 2
Result: 5.481e-5 daly/$ = 0.0548 years of healthy life per 1,000 dollars (range 0.0116–0.292, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00203 (×27.0). Verdict: pass.
Model-sha: dd0bbcc3930329d57072fcfbbd3d2d5d5358ee72398af590c306404606a10e06
Rules: 0.19.2
Scope: unchanged since round 1. All programme spending is covered: $74.8M (year to June 2025) and $66.4M (2024, restated) plus the $7.5M of Guafo land, averaged in 2025 dollars, in five branches. This round is a scoped verification of round 1's four mediums and of the changes made for them (commit 2a23d565). The fixes touched a top-5 driver (`@next_dollar.rewild`), so this round ran on the strongest model.
Preflight: pass. The one low "generated" line only says summaries are not regenerated. audit-model: one medium, `far-above` (×27.0 the climate median). Its row is found: `existence_dalys` is 5,925 of the 5,930 direct healthy years, the conservation family's species term at the shared 20,000 healthy years a species. This is the same explained gap as in round 1, so it is not carried as a finding.
Previous round: 1 resolved; 2 resolved; 3 resolved; 4 resolved (no highs in round 1).

Branch shares at the defaults, after credit and before leverage. Each was computed by setting that branch's credit to 0 in a scratch copy: management 46.3%, recognitions 29.5%, species 17.2%, tropical purchases 5.8%, Guafo and other purchases 1.1% (sum 99.9%). These match the builder's figures and the shares the next-dollar note uses.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| r1-1 | medium, resolved | normalization | `sp_named_lasting_raw`, `sp_named_raw`, `sp_lasting_share`, `sp_ongoing_horizon_factor`, `sp_species_raw` | Resolved. The lasting factor now multiplies only the iguana's and racer's secure populations in full. The rhino, tamaraw, gorilla, turtle, shark and the portfolio take `1 + sp_lasting_share × (sp_horizon_factor − 1)`. `sp_lasting_share` is a ranged judgment, 0.3 (0.1–0.6), and names its anchors (Bolam 2021 abstract, verbatim; Butchart et al. 2006 p. 275). The explainers of `sp_horizon_factor`, `sp_chance_cr`, `species_kept` and the summary say this. | Formulas read from the model. Scratch run: `sp_lasting_share` 0 → 0.05266 (−3.9%), so the row is live. | none | done (part of 0.0495 → 0.0448 with fixes 2, 9 and 10) |
| r1-2 | medium, resolved | double-counting | `mgt_intensity`, `mgt_ha`, `mgt_species_sites_ha` | Resolved. `mgt_intensity` divides the management money by all managed land (`mgt_ha_reported × mgt_land_share`), and only `mgt_ha`, net of the species sites, is counted. The take-out now moves the result. The explainer states that the sites are taken at the average cost a hectare. | Scratch runs: `mgt_species_sites_ha` 0 → 0.05526, 2M (default) → 0.05481, 8M → 0.05346. In round 1 all three gave the same result. | none | −0.8% at the default against no take-out |
| r1-3 | medium, resolved | source | facts `@nature.recovery_programme_cut`, `sp_counterfactual_adj` | Resolved. The fact is now defined as the share of the shared (average-attention) 100-year chance that a sustained programme removes beyond average attention. Its note states that Bolam's all-action-versus-none figure is an upper bound on that base, and gives the reason 30% sits below it. `sp_counterfactual_adj` is 1, with the explainer the audit asked for. The `sp_programme_cut` explainer and the proposal say the same. | facts/nature.json diff; Bolam et al. 2021 abstract re-read via the Semantic Scholar API: the quote is now verbatim. | none | none (30% kept on the shared base) |
| r1-4 | medium, resolved | normalization | facts `@next_dollar.rewild` | Resolved. Use is built from the branches: lumpy wins (recognitions 29.5% and Guafo/other 1.1%, 31%) at 0.5, and flows (69%) at 1.0, giving 0.85. The fact is 0.9 × 0.85 × 1.0 = 0.77. Low is 0.8 × 0.6 × 0.9 = 0.43, where use 0.6 is the lumpy wins at 0 and the flows at 0.69 × 0.85 ≈ 0.59. High is 1.0. The shares match the engine (above). The unverified 2023 revenue figure is gone. The explainer and the write-up's "The next dollar" bullet agree. | facts/next_dollar.json diff; scratch branch shares. | none | +22% (0.0448 → 0.0548) |
| 1 | low | presentation | writeups/rewild-charityevals.md, "How this model was checked" | The section still says "Round 2 is pending". | Write-up line 98. | Replace that sentence with: "Round 2 (11 December 2026) found every medium resolved and no new high or medium." | none |
| 2 | low | presentation | `summary` | "funds recovery work for about 260 threatened species" overstates the threatened count. The portfolio is 261 species in 2025, or 246.5 on the two-year mean the model uses, and 79% of them are threatened (about 195). This wording predates round 1's fixes. | 2025 impact report (round 1, verified): 261 total, 79% threatened; `sp_port_species_mean`. | Write "funds recovery work for about 250 species, four fifths of them threatened". | none |
| 3 | low | structure | `sp_port_species_mean` | The formula divides by `sp_window_years`, which is the number of years of wins. It equals 2 only because both happen to be two years. | Formula `(sp_port_species + sp_port_species_2024) / sp_window_years`. | Write `/ 2`, or name the two reports in a row of its own. | none |

No new high or medium came from the changes. The changed rows' domains (`sp_lasting_share` share; `sp_port_species_2024` positive, observed) and ranges are as stated. The new catch-all route for rangers' pay (share 0.02, good, with a `gaps` entry) is consistent with the +3 points added to `mgt_unmodelled_benefits_adj`: 0.03 × 46% of the result ≈ 1.4%.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @nature.recovery_programme_cut, _years; `sp_lasting_share` | https://doi.org/10.1111/conl.12762 | verified | The abstract (Semantic Scholar API, 2026-12-11) matches the quote word for word: "We found that conservation prevented 21–32 bird and 7–16 mammal extinctions since 1993 … Many remain highly threatened, and may still become extinct in the near future … 2.9–4.2 times greater without conservation action". |
| `sp_port_species_2024` | https://www.rewild.org/uploads/2025/10/Rewild-Impact-Report-2024.pdf | verified | Printed page 14 (PDF page 17): "Species Total 276 / 95 Directly Engaged / 137 Supporting Conservation / 44 Legacy … are actively conserving over 200 species 232 Species Active". |
| `mgt_cost_per_ha_year` (top-5 swing; a judgment, quote added for round 1's low 8) | https://library.dbca.wa.gov.au/FullTextFiles/061850.pdf | verified | Table 3 (p. 14): South America 100/90/190, Africa 114/215/329, South-East Asia 433/309/742, Central America 559/250/809, Caribbean 1,043/1,949/2,992, total 157/353/510 (1996 US$ per km²). The quoted "only 30% adequate, given their mean protected area budget of $157 km²" is there. The conversion is right: $90/km² = $0.90/ha × 2.05 = $1.85. |
| @next_dollar.rewild | https://www.rewild.org/uploads/2026/04/Rewild-Audited-Financial-Statements-2025.pdf | verified (round 1) | No new number. Only the use factor and the range changed. |

## Drivers
Top inputs (tornado):
1. `$species_existence_value`: the reader's slider.
2. `$missing_data_discount`: a slider.
3. `@nature.species_share_lost_per_ha`: a shared judgment.
4. `@nature.richness_tropical_forest_vs_average`: a shared judgment.
5. `mgt_cost_per_ha_year`: a model judgment, now anchored on James et al. 1999's regional shortfalls.

Next come `mgt_loss_rate` (judgment) and `@next_dollar.rewild` (an estimate, 0.43–1.0).

What would most improve the model:
- Re:wild's managed hectares by region. Weighted by hectares, James's shortfalls would put the cost a hectare nearer South America's $1.85 than the $5 used; weighted by money, nearer the developing-country $7.24. The range 1.5–15 spans both.
- Re:wild's own spending split by strategy (`mgt_spend_share` is judged).
- A Red List count of the portfolio.
- The shared `@nature.recovery_lasting_share` the proposal names, so later ongoing-species models read one figure.

Peers: ×27.0 the climate median, from `existence_dalys`, as in round 1. Within the conservation family, species kept per dollar still sits between The Nature Conservancy and Rainforest Foundation US / Island Conservation.

Sanity check of the page: nothing a donor would find odd. The range is 0.0116–0.292 with no draws at or below zero. The summary's "about four fifths through the forest … a fifth through the threatened species" matches the branch shares (species branch 17.2% of the result, about 18% of species kept). Round 1's sign note on finding 10 is correct: the two-year mean lowers the species branch, so round 1's "+2%" had the wrong sign.

Re-stamped (11 Dec 2026): Round-2 lows: wording fixed; value-changing lows listed in the write-up. Mechanical: headline unchanged, against 2a23d565.

Re-stamped (12 Dec 2026): Codex review on PR 142: direct-species extinction chances capped at 1 ÷ the lasting factor applied (rule 2.28); best guess unchanged. Mechanical: headline 0.05481 → 0.05481 (+0.0000044%), 24 rows changed, against d4eb28c0.

Re-stamped (12 Dec 2026): Explainers state the cap. Mechanical: headline unchanged, against HEAD~1.
