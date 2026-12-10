# Audit: project-innerspace-charityevals, round 2 (verification of round 1)
Result: 0.001572 tco2e/$ = 0.001728 years of healthy life per 1,000 dollars (range 7.299e-5 to 0.01423, 0% of draws at or below zero, as audit-model prints them); cause median 0.002902 (x0.60). Verdict: pass (no open high or medium).
Model-sha: d1f2062e025fc0b4d9a39b4cc9f7daf16974ed5f13451f094167b3b8ba9df921
Rules: 0.16.2
Previous round: audit-r1.md (three medium, five low). Scope of this round: whether the three mediums are fixed, and whether the fixes (commit afd5ac667) introduced a new high or medium. The fixes touched top-5 drivers (p_success, attribution) and a money row, so this round ran on the strongest model.

Mechanical: preflight passes (two low lines: generated/distributions.json and generated/usage.json stale, run `npx tsx scripts/summaries.ts`). audit-model: 0 high, 0 medium, 1 low (spread). Tornado: `$discount_rate`, `$mobiliser_share`, `@reform_speedup.other`, `$species_existence_value`, `built_share`, `missing_data_discount`, `hub_factor`, `@next_dollar.project_innerspace`, `$deaths_per_tco2e`, `enabling_effect_vs_commercial`, `field_resources_share_of_deployment`. Joint low is just below zero now (the money rows are signed), which is right.

Row values at the defaults (computed with the engine): power_counterfactual_adj 0.167 (steps_displaced_vs_coal 0.373); coal_share_of_displaced_tonnes 0.661; p_success 0.0291 (noncommercial_effective_share 0.388); attribution_share_shared 0.0195, attribution_share 0.00585; heat_counted_share 0.557 against power's 0.462; power_money_uov 350, heat_money_uov 150, money_uov_per_year 167, tco2e_from_uov 2,970 t a year. Tonnes a year: power about 10,900, heat about 4,800, money about 3,000, so power 58%, heat 26%, money 16% (the write-up's "three fifths, a quarter, the rest" holds).

| # | R1 finding | Status | Check |
|---|---|---|---|
| 1 (medium) | power_counterfactual_adj unanchored; range excluded the APS | fixed | Now a formula: `aps_world_weight` × `aps_displaced_vs_coal` (0.03, 0.01-0.08, IEA pp. 88-90 quoted) + (1 − weight) × `steps_displaced_vs_coal` (WEO 2024 2040 STEPS average CO₂ per MWh × `steps_marginal_vs_average` 2, 1.3-3, over `@climate.us_coal_tco2_per_mwh`). The weight is by output each world builds, as asked, and its worked example (1/3 × 1/2 against 2/3 × 1/6) reproduces both built_share 0.3 and the 0.6 weight. Range now reaches about 0.03-0.06 at the low end and about 0.55 at the high end. coal_share_of_displaced_tonnes uses the same weighting from WEO Tables A.4a/A.4b. WEO 2024 fetched: A.4a electricity and heat 2040 9,469, coal 6,134, gas 3,012; A.4b coal 2,831, gas 2,053; A.3a total generation 48,409, unabated coal 5,650 TWh, gas 6,405 TWh: all match. The heat-plant CO₂ in the numerator (slight overstatement) is disclosed. Built share and the world weight still draw independently (the engine has no correlation); the output weighting is the fix asked for. |
| 2 (medium) | p_success had no numbered reference class; Giving Green's sheet compared on another scope | fixed | `p_success` = `field_resources_share_of_deployment` (0.5, 0.25-0.8) × `noncommercial_effective_share` ($0.8B enabling × `enabling_effect_vs_commercial` 1, 0.33-3, against 3 × $420M commercial) × `period_years` / `enabling_years` (20, 12-30). IEA Future of Geothermal p. 56-57 fetched: "over USD 420 million per year in 2023" (venture, public sector and corporations; the public overlap is disclosed). CRS IF12376 fetched: Geothermal Technologies FY2023 and FY2024 enacted 118.0. Attribution reads the same $0.8B (`pi_spend_period` / `enabling_resources_period` × `hub_factor`), so the pair's product does not hang on that total. Giving Green restated on its own scope ($45M for three years, about 7.5 points; 5.6% of the period's enabling work, 0.16% of the deployment, about 45 times less per dollar: arithmetic checks), and the fifth reason is in the write-up's comparison. Double cut checked against normalization.md 2.24: the commercial money in p_success's denominator is the technology companies' independent early-stage investment (a "would it have happened anyway" cause), while the mobiliser share takes the later plant builders, as the enabling_years explainer says; not the same cut twice. |
| 3 (medium) | power customers' money left out unsized | fixed | `power_cost_gap_usd_per_mwh` (+5, −10 to +15, IEA p. 87 VALCOE quoted and verified), `heat_cost_gap_usd_per_gj` (+1, −2 to +4, IEA p. 92-93, "around USD 5/GJ" verified), regional build shares (IEA p. 89), `payer_consumption_*` exactly as terrapraxis-charityevals reads them, `power_payer_weight`, and `power_money_uov` / `heat_money_uov` on the same chance, years, credit and missing-data steps as the tonnes (no evidence adjustment needed: it is 1), `@cpi` to 2024 dollars, divided by `@public_funds.compliance_cost_payer_multiple` (normalization.md 2.21, the sibling's form). Fed through `money_uov_per_year` into `tco2e_from_uov`. Gaps entry removed, route marked modelled with its rows, write-up bullet removed (public credits kept as their own not-modelled line). Effect +16%, in line with round 1's hand estimate (+10.5% for power at $5 plus heat). |
| 4 (low) | heat boiler efficiency; heat pathway shape | fixed | boiler_efficiency removed; `heat_pj_2035` 3,000 (p. 93) and `heat_counted_share`. |
| 5 (low) | "as a ceiling" wording | fixed | |
| 6 (low) | contractors in staff pay; GEODE grant counted once | fixed | `staff_like_contractors` 381,899 (two individuals, Part VII-B); Schedule O split cited; GEODE counted once (enabling_resources explainer). |
| 7 (low) | DOE Liftoff not cited | fixed | in resources, explainer and write-up. |
| 8 (low) | generated/ stale | open (low, builder's) | preflight still lists it. |

## New findings from the fixes

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | routes "Money: what geothermal power and heat cost ..." | `share` is still 0.03, but the route is now modelled at about 16% of the result and the write-up's table says "about 15%". | Set the route's `share` to 0.15 and its note to the computed share. | none |
| 2 | low | presentation | tco2e_from_uov | The label still reads "The public money's cost to its payers, in tonnes of CO₂e (negative)"; it now carries power and heat customers' gains (positive at the defaults). | Relabel: "Money gained or lost by power and heat customers and the public, in tonnes of CO₂e". | none |

No new high or medium. Lows are the builder's to fix and do not reopen a round.

## Sources checked this round
| Row | URL | Status | Note |
|---|---|---|---|
| steps_power_co2_mt_2040, steps_generation_twh_2040, steps/aps coal and gas CO₂ 2040 | IEA WEO 2024 Annex A (fetched PDF) | verified | Tables A.3a, A.4a, A.4b, figures above |
| steps_marginal_vs_average (explainer figures) | same, Table A.3a | verified | coal 5,650 TWh, gas 6,405 TWh in 2040 |
| aps_displaced_vs_coal | IEA Future of Geothermal pp. 88-90 | verified | quote as in round 1 |
| commercial_investment_per_year | same, p. 56-57 | verified | "over USD 420 million per year in 2023" |
| enabling_resources_period | CRS IF12376 Table 1 (fetched) | verified | Geothermal Technologies 118.0 (FY2023 enacted, FY2024 enacted) |
| power_cost_gap_usd_per_mwh | same IEA report p. 87 | verified | VALCOE quote |
| heat_cost_gap_usd_per_gj, heat_pj_2035 | same, pp. 92-93 | verified | "around USD 5/GJ"; "about 3 EJ ... by 2035" |
| payer_consumption_*, money formula | terrapraxis-charityevals rows | consistent | same shared rows and form |
