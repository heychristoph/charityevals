# Audit: world-food-programme-charityevals, round 2
Result: 6.827e-4 daly/$ = 0.683 years of healthy life per 1,000 dollars (range 0.398–1.28, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.73). Verdict: pass.
Model-sha: b8444784f73fffb32072363c998839dc1e8de06be9f87ad4239d86996454b087
Rules: 0.5.1
Scope: unchanged from round 1 (WFP 2025: unconditional resource transfers USD 4,963m plus service delivery 763m of programme expenses 8,126.1m; the cost rows are untouched by `git diff abb93f70 b83f3013`).
Preflight: pass (no blocking line). One low: generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`). audit-model: 0 findings, invariants clean.
Previous round: #1 (high, thin over-applied on the food and cash) resolved; #2 (medium, baseline off the survey scale) resolved. Lows #3–#9 were the builder's; they were addressed (vouchers valued as food in kind, the services' second counterfactual and credit dropped, the sharing clause removed, "beneficiaries" wording, Lebanon and Bangladesh death rates added, MSF Zamzam survey cited) and are not re-opened.

Scoped verification (round 2: round 1's high and medium, and the changes made for them):

- **#1 resolved.** New row `urt_goods_missing_data_adj` = 1 ("measured: WFP's own count of 11,113 million person-days … valued at cost") replaces `$missing_data_discount` in `urt_goods_total_adj`; `urt_missing_data_adj` (the slider) now sits only in `urt_total_adj` (deaths), and `svc_missing_data_adj` stays on the services. The reading-only `missing_data_adj` weights the three branches by their own rows (0.897). The summary and write-up say the food and cash are measured and the discount falls on the deaths and the services. `$missing_data_discount` has dropped from 64% of the spread to the tenth place in the tornado (0.634–0.744), as expected for a mostly measured result.
- **#2 resolved.** `baseline_consumption` = `programme_consumption` × `@survey_consumption.disaster_affected_share_of_survey_mean` × `@cpi.usa_2025 / @cpi.usa_2024`: `cons_eth` and `cons_bgd` from their own PIP surveys, Palestine and Lebanon at `cons_egy`, the other five at `cons_ssa_standin` = avg(`cons_ken`, `cons_uga`, `cons_mwi`), each built by normalization.md 2.14's recipe (survey mean × 365 × US CPI 2021→2024 × growth pass-through × 2024 price level), weighted by the `cr_*` spending rows; `ppp_factor` = 1 with the stated reason. Values: programme consumption US$625, baseline US$269 a year (round 1's estimate on this scale: about 263). The affected share is now the shared slider (#2 in the tornado), not a builder judgment. Same construction as care-charityevals and mercy-corps-charityevals.
- **No new high or medium.** The result rises 0.367 → 0.683 (+86%), all from #1 (round 1 predicted 0.673) plus small moves from #2 and the lows. `baseline_mortality_rate` now weights all nine responses (0.00602); `@lebanon.crude_death_rate_2024` (0.006035) and `@bangladesh.crude_death_rate_2024` (0.005105) match the World Bank API. `svc_total_adj` keeps one counterfactual (`svc_counterfactual_adj`) and `svc_value_vs_relief` now defers that question to it (Convention 5 satisfied). The write-up shows the live `{{result}}` and describes the changes.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/distributions.json | Preflight: the simulation is out of date. | Preflight r2 output. | Run `npx tsx scripts/summaries.ts`. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| crisis_mortality_rate (new source) | https://www.msf.org.za/news-and-resources/press-release/sudan-alarming-death-rates-and-malnutrition-crisis-north-darfur | verified | Press release 5 February 2024: "a crude mortality rate of 2.5 per 10,000 people per day – more than double the emergency threshold". It is a rapid nutrition and mortality assessment, as the explainer says. |
| @lebanon.crude_death_rate_2024, @bangladesh.crude_death_rate_2024 (new facts) | https://api.worldbank.org/v2/country/LBN;BGD/indicator/SP.DYN.CDRT.IN?format=json&date=2024 | verified | LBN 6.035, BGD 5.105 per 1,000. |
| cons_* (shared facts) | facts/survey_consumption.json | read only | Shared facts, recipe per normalization.md 2.14; not re-checked. |

## Drivers
1. `$uov_per_daly` (site slider).
2. `@survey_consumption.disaster_affected_share_of_survey_mean` (shared judgment, 0.28–0.70): now the main uncertainty in the food and cash.
3. `urt_counterfactual_adj` (judgment 0.75, 0.5–0.9, anchored on appeal funding and coverage).
4. `$uov_per_ln_consumption` (shared estimate).
5. `implementation_adj` and `food_local_price_ratio` (judgments with named anchors).

The result sits at 0.73× the cause's median; the rise comes from the transfers being counted as measured, which the evidence supports. What would most improve the model: a WFP-specific estimate of the affected households' consumption (WFP's own food-security outcome surveys report consumption scores and expenditure shares by country), which would replace the shared share for this model.

Re-stamped (29 Nov 2026): source URL is the model's own page (/world-food-programme/world-food-programme-charityevals: the charity's main page shows another model); no value changed. Mechanical: headline unchanged, against b83f3013.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline unchanged, against 6b6868f4.
