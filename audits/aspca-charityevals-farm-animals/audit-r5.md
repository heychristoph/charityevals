# Audit: aspca-charityevals-farm-animals, round 5 (scoped verification)

Result: -3.211 ced/$ = -3.666e-4 years of healthy life per $1,000 (range -0.001406 – -1.604e-8, 100% of draws at or below zero, as audit-model prints them); cause median 1.563e-4. Verdict: **pass** (0 high, 0 medium, 2 low).
Model-sha: f2dd659d285fea299b48362ef493b4bcd16299998f999451dd1bf59925995a23
Rules: 0.5.1
Scope: unchanged from round 4 (the defence of state cage and crate laws, and the market branch). This round covers only `git diff 2abc9f72 6fe5404b -- models/animal-welfare/aspca-charityevals-farm-animals.json facts/`: the cage-free hens' extra greenhouse gases, through three new shared facts in facts/climate.json, and the story step that names them.
Preflight: pass (two lows: generated/distributions.json and usage.json out of date; not blocking).
Previous round: round 4 had no high or medium; nothing open.

## Checks

- **Nothing else changed.** Row values recomputed before (2abc9f72) and after (6fe5404b): the only changes are the six new rows and `ced_per_donor_dollar` (-3.0770 → -3.2112). The old model file run against today's facts gives -3.513e-4, so the new facts change nothing else. Headline -3.513e-4 → -3.666e-4 (−4.4%).
- **`cf_hen_years`** (119,448 credited, discounted hen-years): `def_outcome` × the hens' share of the defence's raw SADs, plus `mkt_outcome` / SADs per hen-year. Both carry their branch's revert share, override chance, risk cut, discounted years, state factor, evidence (about the counts, per `def_evidence_adj`'s explainer; about purchases for the market), counterfactual, credit and missing-data step: the same steps the compliance-cost chain takes except evidence, which here is about how many hens there are, so it belongs. Sows are left out (group housing's extra emissions are not in the fact). Same form as the Humane World farm model's defence term.
- **`tco2e_total`** = −hen-years × 0.0055 t, tagged `side_effect: added` (2.16), negative: −657 t. **`tco2e_bridged`** has the compliance chain's per-donor-dollar form (÷ cost_total × donor_cost_share × marginal_vs_past_average). **`ced_from_tco2e`** is character for character the bridge of the Humane World farm and plant-based models and of GFI's model (the climate unit's conversion, INV-2b), with `air_pollution_weight` and `methane_share` from the shared facts and `extra_deaths_per_tco2e` 0, so the air pollution is counted once. Result: −0.134 ced/$.
- **Facts.**
  - `cage_free_extra_tco2e_per_hen_year` 0.0055 (0.002–0.01), estimate: Copley, Wiedemann and McGahan 2023 (Animal Production Science 63) fetched via Crossref; the abstract has "1.2 ± 0.04 kg carbon dioxide equivalent (CO2-e) ... /kg C eggs, 1.4 ± 0.03 kg CO2-e ... /kg CF eggs" and land-use change "0.6 ± 0.1, 0.7 ± 0.1 and 0.7 ± 0.1". 0.3 kg/kg × 18 kg of eggs a hen-year = 5.4 kg: verified, units right (tonnes).
  - `us_animal_farming_air_pollution_weight` 0.2 (0.05–0.45), judgment: Domingo et al. 2021 (PNAS) fetched via Crossref: "80% of the 15,900 annual deaths that result from food-related fine particulate matter (PM2.5) pollution are attributable to animal-based foods" is there. 12,700 / 400 Mt = 0.32 per 10,000 t; the site's fossil air-pollution rate is $deaths_per_tco2e × (1 − $climate_heat_share) = 1.9e-4 × 0.772 = 1.47 per 10,000 t, so 0.22: the arithmetic holds. EPA inventory figures not refetched (not a driver here).
  - `egg_supply_chain_methane_share` 15% (5–30%), judgment with its anchors.
- **Story:** the new step "less what paying for the laws costs people and the cage-free hens' extra emissions" is right; `story.ts --check` holds.
- **Sanity (traced, no finding).** At the site's defaults the extra emissions of a credited cage-free hen-year (0.0055 t × about 7,370 chicken-days per tonne ≈ 41 chicken-days) are a little more than its welfare gain (about 34 chicken-days): here −0.134 against +0.114 ced/$ for hens and sows. The cause is the shared figure (sourced), the climate unit's value per tonne and the `$chicken_vs_person` slider's default (1e-4), not a row of this model; the sign of this model was already set by the compliance costs. The same holds in every model that reads the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `summary`; writeups/aspca-charityevals.md drivers paragraph | The summary says the compliance costs "outweigh the animals' gain" but doesn't name the newly counted harm, the cage-free hens' extra greenhouse gases, which at the site's values is about as large as the hens' gain (−0.134 vs +0.114 ced/$). | Row values above. | After the compliance-cost sentence add "and it counts the cage-free hens' extra greenhouse gases (more feed per egg), which at the site's values is about as large as the hens' gain"; add the same clause to the write-up's farm "how" and drivers sentences. | none |
| 2 | low | plausibility | `cf_hen_years` | `mkt_outcome` includes `(1 + mkt_ovo_share)`, so the in-ovo sexing share (3%) is counted as hen-years out of cages. | `mkt_outcome` formula. | Use `mkt_raw * mkt_total_adj / mkt_sads_per_hen_year` for the market term. | About +0.005% (162 of 119,448 hen-years) |

Outside this model (not counted here): the Humane League's three charityevals models and Animal Policy International's credit cage-free hen-years but don't read `cage_free_extra_tco2e_per_hen_year`, whose explainer says it is read by every model that moves hens out of cages or keeps them out.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @climate.cage_free_extra_tco2e_per_hen_year | https://doi.org/10.1071/AN22297 (publisher 403; Crossref abstract) | verified | Quote and land-use figures present |
| @climate.us_animal_farming_air_pollution_weight | Domingo et al. 2021, doi:10.1073/pnas.2013637118 (Crossref) | verified | 15,900 deaths, 80% animal-based |

## Drivers
Unchanged from round 4: the mobiliser share, the years counted, the opposition's share of the override risk, the missing-data step and the Proposition 12 compliance cost. The new emissions term is not among the top 12 swings.
