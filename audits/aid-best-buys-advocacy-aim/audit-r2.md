# Audit: aid-best-buys-advocacy-aim, round 2
Result: 0.003428 daly/$ = 1.656 years of healthy life per 1,000 dollars (range 0.000–39.07, 86% of draws at or below zero, as audit-model prints them: the page's); cause median 0.7769 (×2.13). Verdict: pass.
Model-sha: ddf72d72bf18bf2c60c4fe500014146f0dd3e5e7085e69b9423ef1cc336bcb92
Rules: 0.5.9
Scope: unchanged from round 1. This is the New Zealand column of the "CEA 2 - Health best buys" tab in AIM's February 2026 aid-quality report and sheet (R2, $95.37/DALY). It is an idea no charity has taken up, so the model is `theoretical` with no `runs`. There are no accounts.
Preflight: pass (only the known stale generated/ lines).
Previous round: 1 (high, discounting of the SMS rows) resolved; 2 (medium, second year's costs) resolved; 3 (medium, the replaced money's value) resolved. The lows were fixed too: 4 (vaccine co-costs), 5 (the wait), 6 (the chance_success range), 7 (the story) and 8 (trip-grant sources).

Round-2 scope: the fixes in fa67f71c and 7fd2fb9f touch the sign of the gain, a money row and the discounting, so this round re-checks each round-1 high and medium, recomputes the new rows from the SMS sheet, and looks for new high or medium problems.

**Round-1 finding 1 (high): resolved.** A new section, `sms_profiles`, holds 80 yearly rows over 20 years. Its four factors take the form `npv($discount_rate, y1…y20) / npv(0.04, y1…y20)`, and `sms_our_dalys` and `sms_daly_value_ratio` now read them.
- I downloaded the SMS CEA ("CEA - Nigeria") and compared every yearly row with the sheet: rows 139, 142, 156 and 169, columns B–U. All 80 values match. Columns V onward are 0.
- Each profile's NPV at the sheet's 4% (C126) reproduces C173 6,784,246.06, C174 6,619,123.49, C176 5,072.994 and −19,473.441 exactly.
- Each age band (rows 151–155) is a fixed share of row 156 in every year (0.2436, 0.6878, 0.0074, 0.0166, 0.0446). So one deaths factor for all bands is right.
- The engine's `npv` is the spreadsheet NPV (x_i / (1+r)^i), the same as the sheet's.
- At the default 4% every factor is 1 (`sms_our_dalys` 240,484, ratio 1.4613). At 0%, 2% and 8% the result is 1.619, 1.640 and 1.668. The deaths are front-loaded against the flat 20-year costs, so a higher rate slightly favours the reminders. The wait discount, which pulls the other way, is applied separately.
- The yearly rows are drawn together (`drawn_with`). The factors are ratios of the same draws, so the simulation's default spread cancels.

**Round-1 finding 2 (medium): resolved.** `second_year_base_costs` is $145,000 (range 60,000–230,000, normal), a ranged judgment anchored on B12 and naming B13's $280,000 as the higher view. Its `published` is 0, so the evaluator total stays at 730,084. In our view `total_costs` = 875,020, the summary says "about $875,000 in all", and the story divides by `total_costs`.

**Round-1 finding 3 (medium): resolved.**
- `cf_value_vs_cash` = `@aid_value.oda_vs_cash` (`published` 0.3478 = 2.3 / 1974 / 0.00335, AIM's implied value).
- `daly_revaluation` nets the whole amount moved (`nz_avg_health_grant`, $2,234,840) at that value × `@cash.uov_per_dollar` / `$uov_per_daly`: 3,255 DALYs.
- `cf_grant_*` stay in the evaluator view and cancel in ours (I checked the algebra). The explainers call the Vanuatu grant AIM's illustration.
- The story step now reads "less what the agency's average aid … would otherwise have done".
- `oda_vs_cash` (aid whose use isn't known; its explainer names "the other aid a new pledge displaces") fits better than `development_vs_cash`: the replaced money is health, WASH and food aid whose particular use is unknown.

**New rows checked, no high or medium:**
- **Vaccine co-costs.** `sms_other_cost_share` = PV_r(row 142) / PV_r(row 139) gives 0.9757 at 4%. Netting `nz_avg_health_grant` × that share × `@givewell_shared.cf_value_gavi` / `$uov_per_daly` takes off 6,638 DALYs.
  - Units are right: `cf_value_gavi` is in units of value per $ (0.007, about 2.1 times cash).
  - Under normalization.md 2.24 these resources are mobilised (spent because the grant brings the children in), so netting them at their counterfactual value and then applying `mobiliser_share` once is the rule. Nothing is cut twice.
  - Row 142 is `B147*$C$31 + B148*$C$30`, a single cost per immunised child with no split by payer, so one shared value is a fair best guess.
  - At every shared figure's extreme the gain stays positive: with `oda_vs_cash` 2 and `cf_value_gavi` 0.0154 the netting is 21,100 of 79,200 gross DALYs.
- **Arithmetic.**
  - Our view: `cost_per_daly` 109.78; `daly_revaluation` 1.3046; `wait_discount` 0.9615 (1 year at 4%); result 1.656.
  - Round 1's estimated effects multiply to the same: 2.151 × 0.834 × 0.972 × 0.916 × 1.04 ≈ 1.66.
  - The evaluator view still gives $95.37/DALY (10.49 per $1,000).
- **Trip grant source.** The Longterm Wiki mirror (https://www.longtermwiki.com/grants/W6yAB1g_lM, which redirects to /organizations/coefficient-giving/grants/W6yAB1g_lM) shows "Open Philanthropy recommended a contract of $440,750 with Government Relations Group to support trips for Japanese and Korean policymakers to travel to Zambia and Ethiopia", dated Jun 2023, data source Coefficient Giving. That matches the explainer. The original pages return 403 here too (openphilanthropy.org and coefficientgiving.org). This row is not a top-5 driver (trip costs are 27% of the total). A mirror whose figure matches is verified, so this is low.
- **The single event.** 86% of draws at or below zero (84% in round 1) is the 15% `chance_success` single event (2.18), now ranged 2.5–30%. It is not an error.
- **Story and summary.** The question is now keyed to `sms_charity_costs`, which moves the result in our view. The last op's text names the missing-data and estimate-age discounts. The summary's figures match the rows, and the write-up shows `{{result}}` live. Nothing compares with peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | sms_cost_pv_adj, sms_other_cost_pv_adj, sms_deaths_pv_adj, sms_income_pv_adj | AIM's 4% is typed as a literal `0.04` in four formulas instead of one sourced row. | SMS CEA "CEA - Nigeria" C126 = 0.04. | Add `sms_cea_discount_rate` in sms_profiles: value 0.04, kind observed, cell "CEA - Nigeria!C126". Replace `npv(0.04, …)` with `npv(sms_cea_discount_rate, …)` in the four factors. | 0 |
| 2 | low | source | trip_grant_2023 | The only public record cited is a mirror (Longterm Wiki, which says it "has not been actively maintained since May 2026"). Coefficient Giving's own page returns 403. | Mirror text quoted above; 403 from coefficientgiving.org/funds/grants/government-relations-group-global-health-aid-study-tours/ and openphilanthropy.org. | When reachable, add a web.archive.org copy of https://www.openphilanthropy.org/grants/government-relations-group-global-health-aid-study-tours/ to the explainer beside the mirror. Keep the mirror. | 0 |
| 3 | low | sensitivity | second_year_base_costs | It is drawn independently of `fixed_costs_first_year`, but the explainer says it is the same cost in the next year. Independent draws understate the joint spread a little. | Same value, range and shape as B12. | Add `"drawn_with": "fixed_costs_first_year"`. | 0 on the best guess |
| 4 | low | normalization | daly_revaluation, sms_other_costs | All of row 142's co-costs (government, Gavi and others) are valued at Gavi's 0.007. Government spending's shared figure is 0.005057. | Row 142 has no split by payer. | Optional: state in `sms_other_costs`'s explainer that Gavi's figure is used for the whole row because the sheet doesn't split it (at the government's figure the result would be about +2.7%). | ≈ +2.7% if valued at the government's figure |
| 5 | low | presentation | sms_charity_costs, sms_other_costs explainers | They say the co-costs are netted in the section "Healthy years in the best-buy grant", but the netting happens in `daly_revaluation` (Bottom line). That section only computes the share. | Formulas of sms_other_cost_share and daly_revaluation. | Change "(section \"Healthy years in the best-buy grant\")" to "(Bottom line)" in both explainers. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| sms_cost_y1…y20 | SMS CEA, docs.google.com/spreadsheets/d/12ypIFzQcw9BCaNXnszpP0mf57DXF1ay7PETuB9QJDxA (CEA - Nigeria B139:U139) | verified | 20/20 match; NPV at 4% = C173 |
| sms_other_cost_y1…y20, sms_other_costs | same, B142:U142, C174 | verified | 20/20 match; NPV at 4% = C174 6,619,123.494 |
| sms_deaths_y1…y20 | same, B156:U156 | verified | 20/20 match; NPV = C176 5,072.994; bands are fixed shares |
| sms_income_y1…y20 | same, B169:U169 | verified | 20/20 match; NPV −19,473.441 |
| second_year_base_costs | sheet CEA 2 B12, B13 (round 1) | verified (judgment anchored) | B13 $280,000 named as the higher view |
| trip_grant_2023 | https://www.longtermwiki.com/grants/W6yAB1g_lM | verified (mirror) | $440,750, Jun 2023, Zambia and Ethiopia; original 403 (finding 2) |
| cf_value_vs_cash | facts/aid_value.json oda_vs_cash | read | 1× (0.4–2), "the other aid a new pledge displaces" |
| @givewell_shared.cf_value_gavi | facts/givewell_shared.json | read | 0.007 UoV per $ (0.007–0.0154) |

## Drivers
1. `mobiliser_share` (shared slider, judgment): 0.28–5.52.
2. `chance_success` (AIM's judgment, single event, now 2.5–30% anchored on AIM's 2022 figures): 0.28–3.31.
3. `missing_data_discount` (shared, thin): 0.33–3.31.
4. `daly_per_child_death` (shared value of a life): 0.87–2.44, through the decomposed deaths.
5. `policy_costs` (AIM's estimate, p05–p95): 2.76–1.18.

What would most improve it: a sourced figure, on AIM's side, for the average New Zealand health grant and what it funds, rather than one sampled grant. The result is linear in the grant's size, and the median grant is 43% of the mean.
