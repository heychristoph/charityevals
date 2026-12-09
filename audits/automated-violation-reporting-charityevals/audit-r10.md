# Audit: automated-violation-reporting-charityevals, round 10 (scoped verification of rule ecosystem-earth-systems)
Result: 3.952e-6 years of healthy life per 1,000 dollars (main 5.209e-6, -24%; 59% of draws at or below zero from the stored simulation). Composition in ced per dollar: nitrate and water net 0.00661, eaters' health 0.00135, farm animals 0.00008, methane tonnes -0.00655 (before the rule -0.00608); total 0.00149.
Verdict: pass
Model-sha: dd49aa1a45134ecf213d64fdb7da2b99181dd7001ec944c30d43536e86cbc9ad
Rules: 0.10.0
Scope: The idea model of a new charity flagging US farm manure violations and slaughter humane handling records. One row changed: `ced_from_tco2e` (the tonnes bridge), which gained the tipping term and the species term. No hectares, no ecosystem branch, no diet rows (it is a corporate-campaign model, not a diet model). Scoped to that row, the summary and the write-up.
Previous round (r9): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Why the headline moved -24%.** The model's tonnes are negative: moving manure spreading out of winter means storing slurry longer, which adds 51.8 t CO2e of methane (`env_tco2e_total` = -51.8, `methane_share` = 1). The tonne conversion now values a tonne at 1.078 times what it did (heat deaths × 1.1 for tipping feedbacks, plus the species term: 4.5e-13 °C per tCO2 × 3% of species per °C × 8.7M species × 400 × the methane timing weight). So `ced_from_tco2e` goes from -0.006080 to -0.006554 (-0.000473). Everything else in the model is the same, and the sum is a small net of large offsetting terms: 0.001964 → 0.001490 ced per dollar, -24%. I recomputed both with the engine (old row text on the new facts and the new row): headline 5.209e-6 → 3.952e-6. Direction and size are right: harm from added methane is now priced with the tipping and species costs of warming that gains from avoided tonnes get elsewhere, so a tonne added is worth the same negative as a tonne avoided is positive.
- **Wiring.** The new terms are identical to the ones in the shared unit conversion (`assumptions/default.json` to_common) and to the peers' `ced_from_tco2e`; the tipping term multiplies the heat-death part only, the species term is weighted by the same methane timing factor as the heat part, and the ozone part is untouched. No species term is anywhere else in the model (no land, no diet), so nothing is double counted; the air and nitrate rows count people only.
- **Text.** The summary's claims hold more strongly: the result is slightly positive (3.95e-6), methane from longer storage is the largest single term and larger than the air gain, slightly more than half of the draws are zero or below. The sign thresholds it quotes moved a little: recomputed by bisection at the defaults, the result turns negative above 0.725 for the ammonia damage ratio (text 0.73, ok), 1.416 for the solid manure's ammonia (text 1.44) and 1.325 for the slurry's (text 1.34); main's were 0.733, 1.453, 1.349 (finding 1). The write-up and routes give the methane harm 'about 27%' of the route magnitudes; with the new value it is about 28.5% (finding 2).

Preflight against main (844622f8): passes (no blocking problem), as on main. Lows: generated/ out of date; five simulation lows on the manure ammonia and methane inputs (the net is near zero), already on main.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | summary | The sign thresholds are slightly stale: 1.44 and 1.34 in the text, 1.42 and 1.32 now (0.73 still right). | Bisection of the headline on env_nh3_emission_ratio_solid and env_nh3_emission_ratio | Write 1.42 and 1.32. | none |
| 2 | low | text | routes (methane harm share), writeup table | Methane harm 'about 27%' of the route magnitudes; the rule raises it to about 28.5% (0.006554 against about 0.0230 total), the other four modelled shares fall by about half a point. | ced_from_tco2e before and after | Set methane to 0.29 and keep the others (rounding), in routes and the write-up table. | none |
| 3 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed; the species and tipping facts are shared and were fetched in the whole-rule audit. I read the values (tipping_feedback_vs_heat_deaths 0.10, tcre 4.5e-13, extinction share 3% per °C, 8.7M species, species value 400) and recomputed the per-tonne uplift.

## Drivers
Top (tornado) unchanged in order except that `species_existence_value` enters the top five (4.2e-6 at its low to -2.8e-5 at its high, since added tonnes are harm): `env_nh3_damage_ratio`, `env_nh3_emission_ratio`, `env_ch4_winter_hold`, `env_nh3_emission_ratio_solid`, `species_existence_value`. The result stays a near-zero net: judgment share 96%.

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.
