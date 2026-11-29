# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 3
Result: 13.74 ced/$ = 1.568e-3 years of healthy life per 1,000 dollars (range 1.436e-4 – 9.890e-3, 1% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×10.3). Verdict: fix needed (no high; 1 medium, in the charity's write-up).
Model-sha: 70b8de58d47bd78f79df8eb04b88f68ba045908a5f7983a08c4a9c52cd61dc3b
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2 (2025 plant-based food service work; $3,296,556 × 1.448 = $4.77m; 160.6m US and 2.3m foreign meals a year). Scoped verification of round 2's mediums and the changes made for them (`git diff 6fe5404b d3be6f5b`), no full re-audit.
Preflight: pass (the given r3 output, on the committed model: no blocking line; the two generated/ lows remain). audit-model's two mechanical mediums (far-above, spread) are answered under Drivers.
Previous round: #1 resolved; #2 resolved; #3 resolved.

Where the result comes from now (scratch evaluation at the defaults, the engine's `compute`): the eaters' health `ced_from_daly` 6.84 of 13.74 ced/$ (50%), the tonnes avoided `ced_from_tco2e` 6.17 (45%), the animals 0.72 (5%: fish 0.59, chicken 0.11, pig 0.03). Round 2 predicted about 1.57e-3 for findings 1 and 2 together; the model gives 1.568e-3.

| # | Previous | Status | Evidence |
|---|---|---|---|
| 1 | medium, `net_kg_co2e_per_kg_meat` built from global means but labelled US | resolved | Now {6, 10, 25}, sourced to Rotz et al. 2019 (abstract re-fetched: "Environmental intensities expressed per kg of carcass weight produced were 21.3 ± 2.3 kg CO2e", farm gate, 150 systems in seven regions, dairy culls included). The derivation holds: (27 × 23 + 23 × ~3.5 + 45 × ~2.5) / 95 ≈ 8.6 kg CO2e per kg carcass by ERS consumption, about 9; less the dish and plus some imported, land-clearing production, 10. Poore and Nemecek's global means are kept as the high end only, for production trade moves abroad. GFI's global figure (15, 7–30) is untouched, as it should be. `methane_share` 0.5 still fits: beef is about three quarters of the derived tonnes and most of beef's footprint is enteric and manure methane. Tonnes 12.34 → 6.17 ced/$ (exactly half, as the best value). |
| 2 | medium, eaters' health counted with no wait | resolved | New shared fact `@diet.meat_health_lag_years` {2, 8, 15} (facts/diet.json, judgment, anchored on the site's alcohol lag, 3 years, 0.5–8). `dalys_bridged` now ends `* (1 + $discount_rate) ^ -@diet.meat_health_lag_years`, the same form as concentric-policies-charityevals' alcohol lag; GFI reads it identically, and no other model counts eaters' health from meat (grep of `health_dalys_per_kg`, `dalys_per_meal`). Factor 1.04^-8 = 0.731; health 9.36 → 6.84 ced/$. Not double counted: `credited_meals` discounts the years the commitment runs; the lag is from each meal to its health gain. The anchor wording is low finding 3. |
| 3 | medium, summary and story silent on the health effect | resolved | Summary: "improves the eaters' health; at the site's defaults the tonnes avoided and the eaters' health make most of the result, the animals a small part", and the biggest uncertainties now open with the health effect and say the range spans orders of magnitude. `health_dalys_per_kg_meat` replaced `us_meal_mix` among the questions (it is the model's own #2 driver in story.ts, 17% of the spread). The step total reads "days of suffering spared, and the tonnes and eaters' health in the same days, counted in hens' days". `story.ts --check`: story holds. |

Round-2 low #4 (`methane_share`): explainer re-anchored on the US derivation; value kept. Not reopened.

New findings from the changes:

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | writeups/humane-society-of-the-united-states-charityevals.md, paragraph 1 | The charity's write-up still says the plant-based result is "most of it from the greenhouse gases of the meat no longer produced, then the eaters' health and the animals". After findings 1 and 2 the tonnes are 45% and the eaters' health 50%: the health part is now the larger, and neither is "most". The write-up was not touched in d3be6f5b. The same misreading round 2 #3 found in the summary (docs/story.md: misleading is medium). | Scratch evaluation above. | Replace with "…per $1,000, most of it from the eaters' health and the greenhouse gases of the meat no longer produced, a small part from the animals." | none (words) |
| 2 | low | presentation | same write-up, "checked" paragraph | The audit history stops at round 1; rounds 2 and 3 (US emission figures, the health lag, the summary) are not described. | Write-up paragraph 35. | Add a sentence: "Round 2 (plant-based: 3 medium) put US meat on US life-cycle figures, halving the emissions per kg, discounted the eaters' health for the years before it comes, and made the summary name it; round 3 checked these." | none |
| 3 | low | source | `@diet.meat_health_lag_years` (facts/diet.json) | The explainer says red and processed meat's attributed burden is "mostly colorectal and breast cancers". GBD 2021 puts 6.1 million DALYs of type 2 diabetes on processed meat alone, against 2.41 million of breast cancer on red meat (the anchor both models cite), so diabetes and heart disease are at least as large as the cancers. 8 years stays defensible as a mean (diabetes' healthy years lost accrue over decades after onset), but not on the stated anchor. | Europe PMC, PMC12518099 (2025, GBD 2021): "Processed meat consumption accounted for 20.3% … of global T2DM burden in 2021 … DALYs tripled from 2.0 to 6.1 million"; PMC13586013 (UK modelling of red and processed meat cuts): "Up to 95% of health gains were attributable to cardiovascular outcomes". | Reword: "…attributed burden is split between type 2 diabetes and heart disease, whose risk follows diet within a few years but whose healthy years lost accrue over decades after onset (GBD 2021: 6.1 million DALYs of diabetes from processed meat), and colorectal and breast cancers, which follow diet over a decade or more (2.41 million DALYs of breast cancer from red meat). 8 years, 2 (mostly diabetes and heart disease) to 15 (mostly cancers)." Value can stay; at 6 years the result would rise 4%. | +4% at 6 years, −4% at 10 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `net_kg_co2e_per_kg_meat` | https://doi.org/10.1016/j.agsy.2018.11.005 (abstract via Semantic Scholar API) | verified | quote, unit (kg CO2e per kg carcass), farm gate as stated |
| `net_kg_co2e_per_kg_meat` (Pelletier 2008, named in the explainer) | doi:10.1016/j.agsy.2008.03.007 | unreachable (no abstract returned) | not in the top 10; the "few kg per kg carcass" for broilers and pork matches the US LCAs' usual 1.4–2.5 kg CO2e per kg live weight |
| `@diet.meat_health_lag_years` (anchor) | Europe PMC: PMC12518099, PMC13586013 | finding 3 | burden composition |

## Drivers
1. `$mobiliser_share` (shared slider): 2.61e-4 – 5.23e-3.
2. `$win_years_counted` (shared slider): 3.39e-4 – 4.79e-3.
3. `$missing_data_discount` (shared slider): 3.14e-4 – 3.14e-3.
4. `health_dalys_per_kg_meat` (judgment, GBD 2021 and Burden of Proof anchors): 5.27e-4 – 4.95e-3.
5. `@next_dollar.humane_society_of_the_united_states` (estimate, verified in round 1): 6.18e-4 – 2.95e-3.

Next: `us_new_share`, `plant_share_of_farm`, `implementation_adj`, `evidence_adj`, `$discount_rate`. The lag fact is outside the top 12. Peers (audit-model's far-above): ×10.3 the cause median. The row is the tonnes and health bridges (95% of the result), which the animal-only peers don't have and the rules require; the animals alone (8.3e-5) sit below the median. Supported. The spread (own ranges ×7,512) is real: `health_dalys_per_kg_meat`'s range crosses zero and `us_new_share` and `implementation_adj` are unmeasured, and the summary says the range spans orders of magnitude. What would most improve the model: a sample of the 2025 commitments with the meals each serves and what they replace (beef or chicken sets both the emissions and the health effect).
