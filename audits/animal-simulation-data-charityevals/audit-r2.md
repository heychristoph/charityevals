# Audit: animal-simulation-data-charityevals, round 2
Result: 30.06 ced/$ = 0.003432 years of healthy life per 1,000 dollars (range 0.000–0.07297, 81% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×15.61). Verdict: pass
Model-sha: f7c3efe3c254525b1183318d12a90b2fc8a5eaa99aca52f77b617ad8bd4bdfcc
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model (build-idea-cea) on policy-research-meta: our version of Sentient Futures' 2027 residency project 10, with road vehicles as the use counted. It has no accounts. This round is a scoped verification of fix commit bc8342e0.
Preflight: pass (run after the fix commit). Three low lines: covered_share's wide range, and generated/distributions.json and usage.json out of date (scripts/summaries.ts was not run, on instruction).
Previous round: finding 1 (high, repair cost in nominal 2013–2022 dollars) resolved. Finding 2 (medium, payer income multiple) resolved. Finding 3 (medium, HLDI quote) resolved. Finding 4 (medium, variable costs) resolved. Lows 5–12 were also addressed (UK survey-scale split, beneficiary split, rodent claims removed, verbatim quotes, academic work named, Wild Me wording, story question, FMVSS 127 final rule). They don't re-open a round.

**Checks of each fix**

- **1 (high), resolved.** A new row `damage_2024_usd` = `damage_per_collision * @cpi.usa_2024 / @cpi.usa_2018` reads the shared CPI facts (143.857 / 115.157 = ×1.249). `uov_people_per_collision` now reads it in place of the nominal figure, and the phrase "close to today's" is gone. 2018 is the base, the year nearest the decade's midpoint of 2017.5. The round-1 suggestion was the mean of 2017 and 2018, about 1% apart, which is immaterial. The explainer and the `damage_per_collision` note state the price year.
- **2 (medium), resolved.** The new row `vehicle_owner_consumption_multiple` reads `@public_funds.compliance_cost_payer_multiple` (1.2, 0.8–2, lognormal). That is a shared figure, not a typed one, and the explainer gives the reason for reusing it, which round 1 allowed. `uov_per_dollar_saved` divides by it: `$uov_per_ln_consumption / m * (...)` evaluates as `(uov/m) × (...)`, so the order of operations is correct. The tornado now lists the shared multiple, 0.005050 at 0.8 and 0.002138 at 2.
- **3 (medium), resolved.** The quote is now the page's two sentences, joined by an ellipsis. The note says $4,000 is our judgment of the year-round mean, in nominal 2013–2022 dollars, and cites AAA's 2024 regional $5,620 near the range's top.
- **4 (medium), resolved.** `variable_costs_later_years` is now 150k / 250k / 500k. The explainer breaks the best guess into one engineer with on-costs, about $170k, plus about $80k for data, labelling and compute. That covers the staff and the data gathering the reach depends on.
- **What the fixes broke.** I checked by hand whether the new result matches the fixes. The repairs part moves by ×1.249 (CPI) ÷ 1.2 (multiple) × 1.066 (one third at the UK survey scale, $27,291 against $32,723) × 0.9375 (1.5M collisions against 1.6M; deaths and injuries per collision rise in step) = ×1.040. Repairs are 94% of the value, so the value per collision moves by ×1.038. The cost moves by ×0.86 (finding 4's −14%). Together: 0.003858 × 1.038 × 0.86 ≈ 0.00344, against 0.003432 printed. No other row moved. The two new rows are intermediates in section `people`, read once. The `side_effect: added` tag stays on `uov_people_per_collision`, so there is still one side-effect weighting (2.170e-9 at weight 0). The write-up's new `{{row:…}}` tokens name rows that exist. The beneficiary split sums to 1.00, and its US share of 0.67 equals 1/(1 + 0.5) at the defaults. The write-up's "How this model was checked" describes round 1 accurately.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | other_markets_vs_us explainer | The explainer still ends "Their deaths, injuries and damage are valued at the US figures below, an approximation". Since the fix, the repair dollars for these markets are valued at the UK's survey-scale consumption. The gap entry and the write-up were updated; this explainer wasn't. | `uov_per_dollar_saved` formula; gaps entry "Collisions in other markets valued partly at US figures". | "Their deaths, injuries and damage per collision are taken as the US figures below, the repair dollars valued at the United Kingdom's survey-scale consumption (an approximation)." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @cpi.usa_2018, @cpi.usa_2024 | facts/cpi.json (World Bank WDI FP.CPI.TOTL) | verified | 115.157 and 143.857, shared facts read by formula |
| @public_funds.compliance_cost_payer_multiple | facts/public_funds.json | verified | 1.2 (0.8–2), judgment, lognormal; read, not retyped |
| damage_per_collision | https://www.iihs.org/news/detail/dip-in-deer-strikes-poses-a-mystery-for-insurers-ahead-of-peak-season | verified (against round 1's fetched text) | The quote now matches the page's wording for November ($4,600) and February ($3,522) |
| variable_costs_later_years | https://projects.propublica.org/nonprofits/organizations/262151271 | verified in round 1 | The quote is unchanged; the Wild Me wording is corrected |
| years_until_effect | https://www.govinfo.gov/content/pkg/FR-2024-05-09/html/2024-09054.htm | not refetched | 89 FR 39686, compliance from September 1, 2029, consistent with the known final rule; low, text only |

## Drivers
1. `$side_effect_weight` (shared slider): people's side effects are about 100% of the result, repairs about 94%.
2. `covered_share` (judgment, 0.3%–15%): ×0.1 to ×5.
3. `collision_reduction` (judgment, 0.5%–12%): ×0.17 to ×4.
4. `$mobiliser_share` and `$win_years_counted` (shared).
5. `missing_data_discount` and `p_success` (judgment, 5%–45%, anchored on Hanney 2017; a single event).

The repair cost per collision (estimate, now in 2024 prices) and the shared payer multiple act on most of the value. The change that would most improve the model is still a sourced year-round national claim severity for 2024 (HLDI or III) in place of the judged mean between November and February.
