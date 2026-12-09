# Audit: china-animal-welfare-charityevals, round 5
Result: 0.1160 ced/$ = 3.077e-4 years of healthy life per 1,000 dollars. audit-model prints a page range of 0.000–0.002573 with 22% of draws at or below zero, but it reads generated/distributions.json, which is stale. A fresh `simulate` (1,000 draws) gives 21.5% of draws at zero and a mean of 4.3× the best guess. Cause median 0.001225 (×0.25). Verdict: **fix needed** (one medium).
Model-sha: 42562a032a08413bfa6275113e1cb26e08169b1897ac85be75fd8d8e20b44d03
Rules: 0.8.0
Scope: this is a scoped verification of round 4's two mediums (commit ba5db569) and of what that fix changed: the model, facts/climate.json, src/engine/normalization-waivers.json and the write-up. Commit e077659c later changed one write-up line.
Preflight: pass. Three lows, all known: generated/distributions.json and generated/usage.json are stale, and the prose types "$60,000". `npx tsx scripts/headlines.ts china-animal-welfare-charityevals` prints 0.000307652.

Previous round:
- **#1 (medium, the aerators' electricity has a climate harm that was ruled out): resolved.**
  - **The new rows.** The fix adds these rows:
    - `fish_aeration_electricity_share`: a judgment of 0.67 (0.4–0.9).
    - `fish_power_price_cny_per_kwh`: a judgment of ¥0.5 (0.38–0.75).
    - `fish_aeration_tco2_per_farm_year`: 2.39 t. The arithmetic checks: about 93,300 fish × 1 kg × ¥12 × 0.3% × 0.67 ÷ ¥0.5 is about 4,500 kWh, and at 0.5306 kg a kWh that is 2.39 t.
    - `fish_tco2e_total`: this is tagged `side_effect: added`, and only the next bridge reads it. It runs through the same farms, `fish_discounted_years`, `fish_implementation_adj` and `fish_farmers_total_adj` as the farmers' income.
    - `fish_ced_from_tco2e`: this matches the 2.5 conversion term for term. It uses `methane_share` 0, `air_pollution_weight` (a judgment), `extra_deaths_per_tco2e` 0 and the heat and air-pollution bands by age.
  - **How it enters the result.** The harm is subtracted inside `ced_fish_if_picked`, so it ranks the pick. It reaches the output through `climate_harm_ced` = `fish_pick_weight` × the harm.
  - **Units, sign and double counting.** Units and sign are right. The farmers' money cost of the electricity stays in their net gain, and the tonnes are a separate harm to other people, so nothing is counted twice.
  - **Effect.** The harm is −0.0379 ced/$ if the carp candidate is picked, or 25% of the candidate before the harm. The carp candidate goes from 0.1544 to 0.1165, which is still just ahead of sows at 0.1148. The result goes from 0.1425 to 0.1160 (−18.6%), in line with round 4's estimate of −19%.
  - **Shared fact.** The new fact `@climate.china_grid_kg_co2_per_kwh_2023` (0.5306) is verified (see below).
  - **New waivers.** The new INV-10 waivers are checked false positives. At ×0.5 and ×1.5 of `$deaths_per_tco2e`, `$climate_heat_death_delay`, `$chicken_vs_person`, `$daly_per_sad`, `$uov_per_daly` and `$daly_per_child_death`, the pick swaps between carp and sows (the carp candidate's weight goes 0.7 ↔ 0.3). The 0.116 against 0.115 quoted in the waivers is right.
  - **Route.** The route is marked `modelled`, and it names its rows.
- **#2 (medium, the story sentence credited everything to animals): resolved.** The sentence now reads "do about … days of healthy life's worth of good, sparing animals suffering and, if it picks the carp farms, raising the farmers' income".

Effects below come from the engine's `compute` with inputs overridden. Draw shares come from `sampleDraws` (2,000 draws), with each draw's three `ced_*_if_picked` recomputed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up "The pick", "Biggest uncertainties", routes table | **The fix left two write-up figures stale. Both now misdescribe the model.** (a) "In the simulation the carp candidate comes first in a little under half the draws, in-ovo sexing and sow housing in about a quarter each." With the climate harm drawn, carp is first in **36%** of draws, in-ovo in **35%** and sows in **29%**. With the electricity share set to 0 in the same draws, the shares are 44%, 31% and 26%, so the shift comes from the fix. The carp candidate is also below zero in 18% of draws, against 1% before the fix. (b) Line 64 says "the carp farmers' income is about a third of the result", and the routes table says "about 30%". `farmers_share_of_result` is now **0.41**: the climate harm shrinks the total, and the farmers' part is unchanged. | `sampleDraws` × `compute` (2,000 draws); `farmers_share_of_result` = 0.0471 / 0.1160 = 0.406. | Replace (a) with "in the simulation each comes first in about a third of the draws (carp slightly most often, sow housing least), and with its electricity the carp candidate does net harm in about one draw in six". In (b), write "about two fifths of the result" at line 64 and "about 40%" in the routes table. | none |
| 2 | low | source | `fish_power_price_cny_per_kwh` | The cited Shanghai catalogue (.doc) returns **404**. Its own note says the figures came "from a search summary of the table … To check against the table", so it was never read. The best guess holds against a reachable official table: Henan's 2023 sales tariff for 一般农业生产用电, 不满1千伏, is **0.4842** yuan/kWh (verified below). The range ends drive the climate harm: at ¥0.38 carp drops below sows (result −3.7%), and at ¥0.75 the result is +7.6%. | fetch.sh: HTTP 404; Henan table below. | Re-source the row on Henan's table, http://fgw.smx.gov.cn/10273/616739328/1539619.html (附件2: "一般农业生产用电 不满1千伏 … 0.4842"). Keep 0.5, and drop the Shanghai off-peak and peak figures unless a reachable copy is found. Otherwise anchor the low end on a reachable time-of-use table, such as Shandong's 2024 agricultural time-of-use notice. | none at the best guess |
| 3 | low | source | `air_pollution_weight` | The quote "火力发电燃煤单位热值含碳量有所降低" says that coal's carbon per unit of heat fell. It does not say that China's grid is mostly coal, and nothing in the row sources the ultra-low-emission point. | MEE page. | Quote the same page's "火力发电比重不断下降" alongside a coal-share figure, for example the NBS energy communiqué. Or cite MEE on 超低排放. | none |
| 4 | low | presentation | `summary`, `story.steps[1]` | The summary ("for the carp candidate it counts the farmers' income … as well as the fish") and the story step ("the fish and the farmers' income") leave out the electricity's climate harm, now a quarter of the carp candidate. | Model text. | Add "less the aerators' added electricity" in both places. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@climate.china_grid_kg_co2_per_kwh_2023` (new) | https://www.mee.gov.cn/ywdt/zbft/202601/t20260105_1139911.shtml | verified | "2023年全国电力平均二氧化碳排放因子为0.5306kgCO2/kWh…较2022年0.5366kgCO2/kWh下降1.1%"; regional 华东 0.5500, 华中 0.5271 |
| `fish_power_price_cny_per_kwh` | https://www.shanghai.gov.cn/cmsres/8e/8e8ae7d883594b1f813a165049b442b4/2bc92766927baf0e48e08002725f7a06.doc | unreachable (404; no Wayback copy) | Second source below |
| `fish_power_price_cny_per_kwh` (second source) | http://fgw.smx.gov.cn/10273/616739328/1539619.html | verified (supports 0.5) | Henan 2023, 附件2: "一般农业生产用电 不满 1 千伏 0.481010625 … 0.4842" |
| `fish_aeration_electricity_share` | http://www.gdaaah.com/article/detail/1970.html | verified (round 4) | Judgment anchor: summer stratification and bottom hypoxia |
| `air_pollution_weight` | MEE page above | weak | See low #3 |

## Drivers
These are unchanged from round 4: the shared `$win_years_counted`, `$missing_data_discount`, `$mobiliser_share` and `$daly_per_sad`; `fish_share_reached` and `sow_share_reached` (judgments); `@welfare_ranges.fish_vs_chicken`; and the aerated carp SAD figure. The new climate rows are not in the top 12. The power price and the electricity share move the result by under 8% at their range ends, but they decide the pick at the best guesses, because carp and sows are within 1.5%.

What would most improve the model: fix the stale write-up figures (#1), then find a Chinese survey of dawn oxygen to anchor the aerated figure's first step.
