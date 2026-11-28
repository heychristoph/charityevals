# Audit: humane-society-of-the-united-states-charityevals-farm-animals, round 2
Result: -4.836 ced/$ = -5.521e-4 years of healthy life per 1,000 dollars (range -0.001852 – 5.147e-6, 63% of draws at or below zero, as audit-model prints them: the page's); cause median 1.563e-4 (×-3.53). Verdict: pass.
Model-sha: 525c9134da4c79b70a4d56e921912a3dd2f5cce94b2c906ca401d7bf7ac24f44
Rules: 0.5.1
Scope: unchanged from round 1 (2025 farm-animal work less plant-based; cost $13,186,223 × 1.448 = $19.1m), plus the new `intacc_` branch for companies pressed abroad (round-1 low #3). Scoped verification of round 1's mediums and the changes made for them (`git diff 71a9eef8 6fe5404b`), no full re-audit.
Preflight: pass (no blocking line; the two generated/ lows remain).
Previous round: #1 resolved; #2 resolved.

Where the result comes from now (scratch evaluation at the defaults): animals +0.353 ced/$ (`ced_chicken` 0.344, `ced_chicken_2025` 0.001, `ced_pig` 0.007), the defended laws' compliance cost `ced_from_uov` −4.788, cage-free hens' extra emissions `ced_from_tco2e` −0.401. The page's share of draws at or below zero rose from 32% to 63%: in the draws where the override doesn't happen, the emissions (−0.40) now outweigh the animal gain (+0.35), so those draws are negative too. That follows from the model and its summary now says so.

| # | Previous | Status | Evidence |
|---|---|---|---|
| 1 | medium, summary, story and questions told the opposite of the number | resolved | Summary: the compliance costs ("about $300 million a year net of retailers' margin", the fact's best 3e8) "outweigh the hens' and sows' gain, and the extra feed cage-free hens eat adds emissions, so the result is below zero"; uncertainties are the tornado's own (that cost, the risk cut, revert share, coalition spend, next dollar). Story sentence ends "but making eggs and pork cost more"; the step subtracts `ced_from_uov + ced_from_tco2e`; the total reads "net". Questions are `def_opposition_risk_cut`, `def_revert_share`, `def_p_override_without`, `def_coalition_spend`, `farm_share_of_lobbying`. |
| 2 | medium, cage-free extra emissions missing | resolved | New shared facts in facts/climate.json: `cage_free_extra_tco2e_per_hen_year` {0.002, 0.0055, 0.01} (estimate; Copley et al. 2023 abstract fetched, quote verified: 1.2 / 1.4 kg CO2e per kg cage / cage-free eggs, plus 0.6 / 0.7 land-use change, so 0.3 kg × 18 kg a hen-year ≈ 5.4 kg) and `egg_supply_chain_methane_share` {0.05, 0.15, 0.3}. `cf_hen_years` (572,508) = each hen branch's credited SADs ÷ its SADs per hen-year, so the emissions carry every branch's adjustments; `tco2e_total` −3,149 t, tagged `side_effect`; `tco2e_bridged` and `ced_from_tco2e` are character for character GFI's bridge (formula hashes match GFI, the plant-based model and ASPCA's farm model); `ced_from_tco2e` is in `ced_per_donor_dollar`. Effect −8.7% at the shared figure, as round 1 estimated. |

Round-1 lows #3–#7: done (`intacc_` branch +0.35m SADs, the spillover applied to the company branches only, the USDA 29 August 2025 report cited, the write-up sentence fixed, volunteers' lobbying time explained). None reopens the round.

New findings from the changes:

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | `air_pollution_weight` | The tonnes' air pollution reads `@climate.us_animal_farming_air_pollution_weight` (built from US deaths over US tonnes) for every credited hen, but 17% of `cf_hen_years` are hens abroad (`int_`, `intacc_`: Mexico, India, South-East Asia, Latin America). | (`int_outcome` + `intacc_outcome`) ÷ 17.49 = 95,330 of 572,508 hen-years. | One explainer line saying the US weight stands in for the producer countries (denser rural populations make it, if anything, higher), or weight it by branch if a non-US figure is added to facts/climate.json. | <1% |
| 2 | low | units | `@climate.cage_free_extra_tco2e_per_hen_year` | Filed `domain: "signed"`, though every value is positive and the harm's sign is set in `tco2e_total`. | facts/climate.json. | Set `domain` to `positive`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@climate.cage_free_extra_tco2e_per_hen_year` | https://doi.org/10.1071/AN22297 (abstract via api.crossref.org) | verified | "1.2 ± 0.04 kg carbon dioxide equivalent (CO2-e) ... /kg C eggs, 1.4 ± 0.03 kg CO2-e ... /kg CF eggs"; land use 0.6 / 0.7 / 0.7 |
| `@climate.us_animal_farming_air_pollution_weight` | facts/climate.json | verified | 0.05 / 0.2 / 0.45 and the explainer moved unchanged from good-food-institute-charityevals `air_pollution_weight` |
| `acc_switched_per_year` (note) | USDA AMS cage-free report, 29 August 2025 | checked in round 1 | 136,353,554 now cited |

## Drivers
1. `$mobiliser_share` (shared slider): −9.2e-5 to −1.84e-3.
2. `$win_years_counted` (shared slider).
3. `@farm_animal_laws.us_preemption_opposition_risk_cut` (shared judgment).
4. `$missing_data_discount` (shared slider).
5. `@compliance_costs.ca_prop12_net_cost_per_year` (shared estimate, CDFA).

All five are the site's. Among the model's own rows, `farm_share_of_lobbying` and `def_nonlobbying_spend` set its share of the coalition; HSUS's LD-2 disclosures would anchor them best.

Re-stamped (28 Nov 2026): Round-2 lows, wording and sources only: Pets for Life report page and data years; the US air-pollution weight's use for hens abroad explained; the cage-free emissions fact's domain set to positive; a typed 365-day row replaced by the literal. Mechanical: headline unchanged, against 6fe5404b.
