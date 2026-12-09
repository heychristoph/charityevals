# Audit: china-animal-welfare-charityevals, round 4
Result: 0.1425 ced/$ = 3.780e-4 years of healthy life per 1,000 dollars. The page range printed by audit-model (0.000–0.002994, 21% of draws at zero) comes from generated/distributions.json, which is stale. A fresh simulation (`simulate`, 1,000 draws, seeded) gives 0.000–0.00435 (5%–95%), 21.1% of draws at zero, and a mean of 3.4× the best guess. Cause median 0.001225 (×0.31). Verdict: **fix needed** (two mediums).
Model-sha: 4f945c0402fa24f4eb4490afdcef9790e4cf5e87a61a5f69c87e98501907c7f9
Rules: 0.8.0
Scope: idea model (`theoretical`, no `runs`, no accounts). It uses I11's "explore, then pick" across three branches: sow group housing (`sow_`), water quality on carp ponds (`fish_`, which now also counts the farmers' income) and in-ovo sexing (`ovo_`). Budget: $1.886M over five years, which is the shared year-1 budget, plus the shared $60k field exploration cost, plus 4 × ($400k + $130k) × 0.8. If picked, each candidate gives: carp 0.154 ced/$ (fish 0.087 + farmers 0.067), sows 0.115, in-ovo 0.088. The pick weights are 0.7 / 0.3 / 0. Across 2,000 draws the carp candidate ranks first in 46%, in-ovo in 29% and sows in 24%, as the write-up says.
Preflight: pass. Three lows:
- generated/distributions.json is stale;
- generated/usage.json is stale (both fixed by `scripts/summaries.ts`, which is not run here);
- prose: `exploration_extra_cost`'s explainer types "$60,000".

`npx tsx scripts/headlines.ts china-animal-welfare-charityevals` prints 0.000378041.

Previous round:
- #1 (high, carp farmers' income): **resolved**. The rows mirror ai-fish-farmer-advisory one for one: crop value per fish, net gain share, gain per farm-year, the log gain, `farmers_total_adj` with no mobiliser's share (2.24, delivery), and the same `ced_from_uov` bridge. The farmers' gain sits inside `ced_fish_if_picked`, so it ranks the pick. The output is pick-weighted (`people_uov` = `fish_pick_weight` × `fish_farmers_uov`). I checked that Σ pick_weight × `ced_*_if_picked` = 0.7 × 0.1544 + 0.3 × 0.1148 = 0.1425, the output. Every number the rows rest on was fetched and verified (below). The two waivers (INV-10, INV-22) are checked false positives: zeroing the part re-ranks the candidates. With the ranking held, the carp candidate stays first at ×0.5 and ×1.5 of the sliders, as the waiver says.
- #2 (high, carp reach): **resolved**. `fish_share_reached` is 0.0005 (0.0001–0.003). Its explainer uses Liu's 9.33 t/ha (verified) and FWI's 195/135 farms and 1.8M fish (verified). At the best guesses a running charity's farms number about 64 (fewer than FWI's 135 active). Its fish count is higher because Chinese farms are larger, which is not an I3 breach.
- #3 (medium, Indian figure for aerated Chinese ponds): **resolved**. The new shared figure `@sad_factors.sads_per_carp_year_water_quality_management_aerated` uses the same four steps: 20 × 0.08 × 0.5 × 1.5 = 1.2, with a range 0.2–7 in the Indian figure's proportions. It is registered as SAD version 2026 in templates.ts, and `fish_sads_per_animal_year` reads it. "May overstate" is gone. Step 1's anchors were fetched: Liu p. 2162 (机械增氧; 经验化管理), Li et al. 2019 (30% of agricultural electricity), and Guangdong's forecasts for August 2025 and 2026 (热分层, 底层缺氧). The judgment's lack of a dawn-oxygen survey is stated in the fact and in `gaps`.

**Shared changes since round 3**, all correct here:
- `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_field` ($60k; these are field programmes in species and industries).
- `exploration_delay` reads `@new_charity.exploration_delay` (0.25 years) and is added to all three branches' waits.
- `failure_cost_share` includes the exploration cost.
- The simulation now draws the in-ovo inputs too (checked: `ovo_*`, `@lives.layer_chicks_per_hen_year`).
- The write-up and summary describe the figure as weighting the candidates by the best-guess ranking, and never as the per-draw expected value.

**ai-fish-farmer-advisory-charityevals**:
- `loss_averted_share` reads `@sad_factors.carp_water_testing_share_averted` (0.6, range 0.4–0.8, as its old typed row).
- Its result is 0.002194, identical to the pre-change model computed from a `git archive` of 950b6187^.
- `farmers_share_of_result` is still 0.667.

Effects below come from a scratch copy run through the engine's `compute`.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | missing-adjustment | routes "Aeration electricity run on readings: climate" (ruled out); `fish_added_aeration_cost_share` | **The climate harm of the added aeration electricity is ruled out with a reason the model's own rows contradict, and at the site's climate valuation it is a sizeable share of the carp candidate.** The model's best guess is a *net* added running and testing cost of 0.3% of the crop (0–1%), not zero. The route note says its climate cost is "a small fraction" of that money cost. The row's explainer says it is "about this share's size in the farmer's money". The farmers' money cost is already in their income gain, but the tonnes are a separate harm to other people, valued through the shared tco2e conversion (2.5). Quick estimate: a 10-ha farm's crop is about ¥1.12M, so 0.2% of it as electricity is about ¥2,240 a year. At about ¥0.5/kWh that is ≈4,500 kWh, and at China's grid average of about 0.54 kg/kWh it is ≈2.4 t CO₂ per farm-year. Run through the fish branch's farms, implementation, years, counterfactual, success and missing-data steps, and at the shared tonne value (0.163 units of value a tonne at world-average smoke, ≈1,205 ced a tonne), this costs 0.029–0.057 ced/$ if picked with the farmers' credit share (net harm shared like credit, 2.24). That is 19–37% of the carp candidate, and at the top of that range the carp candidate falls below the sows. With the win's share (×`mobiliser_share`) instead, it is about 0.011. | Rows `fish_added_aeration_cost_share` (explainer), routes note. Scratch copy with a climate term subtracted inside `ced_fish_if_picked` and the output: electricity as ½, ⅔ or all of the 0.3%. | Add a side-effect row (`side_effect`, normalization 2.16): `fish_aeration_tco2_per_farm_year` = `fish_added_aeration_cost_share` × an electricity share of that cost (judgment, about ⅔, with testing time the rest) × the crop value per farm ÷ an agricultural power price (new shared fact, NDRC or a provincial tariff, ≈¥0.5/kWh) × China's grid emission factor (new shared fact: MEE's national grid average, 0.5366 kg/kWh for 2023). Multiply by the fish branch's farms, `fish_implementation_adj`, `fish_discounted_years` and `fish_farmers_total_adj` (net harm shared like the farmers' credit). Convert through the tco2e bridge with an `air_pollution_weight` row for China's coal-heavy grid and `methane_share` 0. Subtract the result inside `ced_fish_if_picked`, so it ranks the pick. Mark the route `modelled`. If instead the builder judges the net electricity zero, set the row's electricity part to 0 with that reason, keep only the testing time, and make the route note and the explainer say the same thing. | −14% (½ electricity) to −23% (all), with ⅔: 0.1425 → 0.1157 ced/$ (−19%). At the win's credit share: ≈−6%. |
| 2 | medium | presentation | `story.sentence` | **The page's lead sentence credits the whole result to animals, but a third of it is now the carp farmers' income.** It reads "would spare animals about {result × 365} days of healthy life's worth of suffering". At the best guesses `farmers_share_of_result` is 0.33, so the sentence overstates the animal suffering spared by half (docs/story.md: its words; misleading is medium). The story's step text already names the farmers. | `farmers_share_of_result` = 0.330 (computed); story sentence. | Reword to "…would do about **{result * 365}** days of healthy life's worth of good, sparing animals suffering and, if it picks the carp farms, raising farmers' income, if the charity keeps going". Or split it into two bold parts, `{result * 365 * (1 - farmers_share_of_result)}` for the animals and the rest for the farmers. | none |
| 3 | low | sensitivity | `fish_farm_household_consumption_multiple`, `fish_farm_ha` | The household's consumption (5×, 2.5–12) is anchored on a 10-ha farm's margin, but it is drawn independently of the farm's size (3–20 ha). So a draw can pair a 3-ha farm with an owner's 12× consumption. | Explainers of both rows. | Group the two draws (`group`), or scale the multiple by `fish_farm_ha / 10` around a sourced margin share. | small (the log gain is concave in both) |
| 4 | low | structure | facts `sads_per_carp_year_water_quality_management(_aerated)` | Each SAD figure says its step (3) "is" the new shared share fact, but the figure is a typed product (1.8, 1.2). Changing `carp_water_testing_share_averted(_aerated)` would move the farmers' losses averted and not the fish's figure, and in the simulation the two are drawn independently. | Fact notes. | Say "set equal to" in the notes, or make the step's share a formula if facts allow it. | none at the best guesses |
| 5 | low | presentation | `exploration_extra_cost` explainer | The explainer types "$60,000", which is preflight's prose low. | Preflight. | Render it with `{{row:exploration_extra_cost}}` or drop the figure. | none |

## Routes
Only the routes the fixes touched were re-checked:

| Route | Status | Note |
|---|---|---|
| Carp farmers' income | modelled | Resolved (#1 of round 3); 44% of the carp candidate, 33% of the result |
| More fish survive, cheaper carp, more eaten | ruled out (holds) | 1.8% of about 60 farms' crop moves no prices |
| Aeration electricity: climate | **ruled out without a reason that holds** (#1) | 19–37% of the carp candidate at the farmers' credit share |
| Pig enrichment and tails, ducks, China nurseries and BSF, AI-first adviser | listed in routes, gaps and write-up | Round 3's low #8 done |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@survey_consumption.chn_rural_vs_all_consumption_2024` (new) | https://www.stats.gov.cn/sj/zxfb/202502/t20250228_1958817.html | verified | "全年全国居民人均消费支出28227元 … 农村居民人均消费支出19280元"; 0.683 |
| `@household_size.china` (new) | https://www.stats.gov.cn/sj/tjgb/rkpcgb/qgrkpcgb/202302/t20230206_1902002.html | verified | "平均每个家庭户的人口为2.62人" (2020 census) |
| `carp_price_cny_per_kg`, `fish_averted_loss_margin_share`, `fish_farm_household_consumption_multiple`, `carp_kg_per_fish`, `fish_farm_ha`, pond-yield note | http://www.gdaaah.com/article/detail/1058.html | verified | Grass carp 15.19, crucian 22.61, silver 7.88, bighead 13.56 yuan/kg; grass carp cost 11.00–11.60; 超市鲩 1.5–1.7 斤; 124 monitoring points on 30,386.43 mu (≈16 ha each); 21,412.82 t on 26,094.93 mu (12.3 t/ha) |
| `@sad_factors.carp_water_testing_share_averted_aerated` (new), `fish_crop_lost_to_water_share`, aerated SAD figure | http://www.gdaaah.com/article/detail/1970.html | verified | "加强巡塘，发现缺氧应及时采取开启增氧机、加注新水等措施防止泛塘"; "池塘水体长期重度分层、底层缺氧问题更为突出" |
| aerated SAD figure, step 1 | http://www.gdaaah.com/article/detail/1439.html | verified | "夜间温降不足2℃，形成“热分层”，底层易缺氧" |
| `china_pond_yield_t_per_ha`, `china_pond_carp_tonnes`, `fish_share_not_yet_compliant`, aerated SAD figure | https://files.sciengine.com/pdfs/1000-3207/A1397926966B49328A00C2225F528E19.pdf | verified | 262.86万hm², 2453.2万吨 (2023); 8.68 t/hm² (2020); 机械增氧; 养殖生产以经验化管理为主 |
| `fish_added_aeration_cost_share`, aerated SAD figure | https://orbi.uliege.be/bitstream/2268/235325/1/2019-Effects%20of%20Rice-Fish%20Co-culture%20on%20Oxygen.pdf | verified | "accounts for 30% of the total electricity consumption of agriculture in China"; "widely adopted in the past three decades" |
| `@sad_factors.carp_water_testing_share_averted` (new), `fish_share_reached`, `fish_implementation_adj` | https://www.fishwelfareinitiative.org/post/ara-updates | verified | "17 percentage points lower"; "onboarded 195 farms—135 … 1.8 million fishes"; "Once farmers have enrolled, we visit their farms regularly…" |

## Drivers
The tornado ranks these first:
1. `$win_years_counted`, `$missing_data_discount` and `$mobiliser_share` (shared);
2. `fish_share_reached` (judgment, anchored on Liu and FWI);
3. `@welfare_ranges.fish_vs_chicken` (shared);
4. `@sad_factors.sads_per_carp_year_water_quality_management_aerated` (shared judgment);
5. `sow_share_reached` (judgment).

What would most improve the model: the climate side effect of the aeration electricity (#1), and a Chinese survey of dawn oxygen to anchor the aerated figure's step 1.
