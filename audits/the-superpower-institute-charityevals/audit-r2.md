# Audit: the-superpower-institute-charityevals, round 2
Result: 2.305e-4 tco2e/$ = 2.585e-4 years of healthy life per 1,000 dollars (range 1.336e-5–0.002303, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002902 (×0.089). Verdict: pass.
Model-sha: 33b5683754885e952dadeea218351b37333e62d6258de10087f24423159d6019
Rules: 0.16.2
Scope: This round checks only round 1's high and mediums and the fix commit 83a7e59ad. Scope is unchanged from round 1: one line, the green-metals wins of FY2023 to FY2025 against average real spending over those years.
Preflight: pass. There are two low lines: generated/ is stale, so run summaries.ts. audit-model: lint has 0 findings and no invariants. It flags one mechanical line, far-below (0.089× the median). It is traced below.
Previous round:
- #1 (high), the grants' cost left out the counterfactual step: **resolved**. Both `*_public_cost_uov` rows now read `<branch>_counterfactual_adj`, as 2.23 requires for a fixed sum. They take every step but the evidence step. The built share is replaced by `<branch>_paid_share`. The explainers say so.
- #2 (medium), `funded_built_share` had no reference class: **resolved**. It is now 0.35 (0.15–0.7), anchored on GAO-22-105111 and ECA special report 24/2018 (both verified below). A new row, `unbuilt_grant_paid_share`, is 0.3 (0.1–0.6). The cost rows read `implementation + (1 − implementation) × paid share` = 0.545.
- #3 (medium), the learning multiple's growth came from a net-zero pathway: **resolved**. The growth is now tenfold, from forecast-type outlooks, with NZE's thirtyfold only at the top. The explainer says the elasticity has no published estimate and keeps 1 as the middle of 0.5 to 3. The arithmetic checks: 1 × 0.32 × ln 10 = 0.74, and the range is 0.08 to 4.3, rounded to 0.1 to 4.
- #4 (medium), `unmodelled_benefits_adj` had no anchor: **resolved**. It is now a formula, (1 − 0.3)/0.3 × 0.07 = 0.163. It counts only what the work delivered in the period; pending wins are excluded. `gaps[0].share` is 0.15, which matches 0.163 over the net value at the defaults.
- #5 (medium), credit judged from a list of advocates and not from their budgets: **resolved**. `tsi_share_of_field` = TSI's green-metals spending (A$521k a year) over itself plus the field. The field is co-advocate NGOs at A$2.0M, with their budgets observed from ACNC and the green-metals shares judged, plus firms and associations at A$10M, judged from staff × cost. That gives 4.16%. The stated multiples give 6.25% for the Innovation Fund (×1.5) and 4.16% for the Green Iron Investment Fund (×1). The Whyalla argument has moved to `p_success`. State governments are correctly left out as adopters.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `funded_built_share`, `unbuilt_grant_paid_share`, `learn_tonnes_vs_direct` | The new anchors are cited by title only, with no URL. The cited sources are GAO-22-105111, ECA SR 24/2018, Latitude Media (IDP cancellations) and the IEA Global Hydrogen Review 2025. The claim that 17 of 33 IDP awards were cancelled in May 2025 could not be checked (no URL given; the web search budget was spent). Round 1's explainer said 24, but 24 was DOE's total cancellations across programmes, so 17 may be the right correction. iea.org returned 403. | Explainers. | Add a `source` (url, quote) for each anchor: gao.gov/products/gao-22-105111; eca.europa.eu/Lists/ECADocuments/SR18_24/SR_CCS_EN.pdf, p. 24–25; the Latitude Media article with the IDP count; the IEA GHR 2025 executive summary. | 0 |
| 2 | low | sensitivity | `other_work_value_vs_green_metals` (0.07, 0.02–0.3) | The relative value per dollar is a stated judgment with no per-user or per-review figure. Round 1's fix (b) asked for one, for example Open Electricity's users, or the methane-reporting review as one input among N. Its swing is −11% to +49%, outside the top 12. | Explainer; scratch runs. | Size the delivered part from one countable output: Open Electricity's monthly users × a small value per user, or a share of the review's value. Keep the wide range. | ±10–50% at the ends; none at the best guess |
| 3 | low | presentation | write-up, "How this model was checked" | "The result moved from 0.00033 to 0.00026" types the current result. It will go stale when a shared figure moves. | writeups/the-superpower-institute-charityevals.md | Write "to {{result}}", or "to 0.00026 after round 1". Also replace the typed "1.5 times" with {{row:imf_credit_multiple}}. | 0 |
| 4 | low | source | `field_ngo_green_metals_spend_aud` | The FTE figures in the quote (Grattan 24.7, BZE 15) are not what the AIS24 full-time column shows (17, 5). They are probably total FTE in another column. The expenses all match. | AIS24 csv, rows for the named charities. | Quote the column used, or drop the FTE figures. | 0 |

No new high or medium was introduced by the fixes. Checks made:
- Learning rows: they now read `funded_additional_share × implementation × learn × iron_net_share`. `<branch>_learn_total_adj` keeps only evidence × attribution × missing data, so no step is applied twice.
- Waits: each fund's own discounted years feed both its tonnes and its cost row. The canonical `discounted_years` is a tonne-weighted average, for reading only. No rows read the removed `wait_discount`.
- Payers' consumption: `public_payer_uov_per_dollar` now reads `@australia.consumption_per_person_2024` (33,231) × `@survey_consumption.survey_to_na_aus` (0.896), the 2.14 route. Nothing still reads the removed `public_funds.aus_consumption_vs_uk_2024`.
- Write-up shares: "two-thirds of the tonnes own, a third learning" checks at 65/35 after each branch's adjustments. "The grants' cost takes back about 5%" checks (35.6 of 629).
- Story and countries: `story.ts --check` holds. The beneficiary shares are updated in both the model and scripts/beneficiary-countries.ts.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `funded_built_share`, `unbuilt_grant_paid_share` | gao.gov/products/gao-22-105111 (via WebFetch; fetch.sh got 403) | verified | 11 projects (8 coal, 3 industrial). "nearly $684 million to the eight coal projects", one operational. Two of three industrial projects were built. "DOE spent almost $300 million more than planned on 4 facilities that were never built" |
| `funded_built_share`, `unbuilt_grant_paid_share` | eca.europa.eu/Lists/ECADocuments/SR18_24/SR_CCS_EN.pdf | verified | "awarded €1.8 billion of NER300 funds to 38 innovative renewable energy projects in 2012 and 2014". Figure 7: six operational. "seven projects ... had withdrawn from NER300 by early 2018". "NER300 has delivered no successful carbon capture and storage project". Grants are disbursed "after a project has entered into operation" |
| `funded_built_share` (IDP 17 of 33) | Latitude Media (no URL in model) | unreachable | Finding 1 |
| `learn_tonnes_vs_direct` | iea.org Global Hydrogen Review 2025 | unreachable (403) | The fivefold to over 4 Mt and the 37 Mt pipeline match the published summary as far as we know. Finding 1 |
| `field_ngo_green_metals_spend_aud` | data.gov.au datadotgov_ais24.csv | verified | Total expenses: Grattan 5,819,612; BZE 2,804,570; Climate Council 8,930,809; ACF 18,779,532; IGCC 7,425,807; Blueprint 839,826. FTE mismatch is finding 4. The judged shares sum to A$2.1M as stated |
| `@australia.consumption_per_person_2024` | api.worldbank.org NE.CON.PRVT.CD, SP.POP.TOTL | verified | 903,687,877,051.53 / 27,194,286 = 33,231 |
| `@survey_consumption.survey_to_na_aus` | api.worldbank.org SI.SPR.PCAP, NE.CON.PRVT.PP.KD, SP.POP.TOTL | verified | 2018: 70.3 × 365 / (714,871,050,162 / 24,963,258) = 0.896. The prior survey is 2014 (71.04) |

## Drivers
The top five are shared: `$discount_rate`, `$mobiliser_share`, `$species_existence_value`, `$missing_data_discount` and `@reform_speedup.climate_policy`.

The model's own top inputs are `field_industry_green_metals_spend_aud`, `funded_built_share`, `@next_dollar.the_superpower_institute` and `learn_tonnes_vs_direct`:
- `field_industry_green_metals_spend_aud`: a judgment, A$4M to A$30M, which swings the result from 4.96e-4 to 9.95e-5.
- `funded_built_share`: a judgment now anchored on GAO and ECA.
- `@next_dollar.the_superpower_institute`: an estimate.
- `learn_tonnes_vs_direct`: a judgment.

Next most sensitive are `tsi_green_metals_share` (−38% to +48%) and the two credit multiples (about −28% to +30%). The model would improve most from a sourced count of the metals firms' and associations' policy staff, for example the Australian federal lobbyist register's clients and lobbyists on green metals.

**Far-below line.** The result is 0.089× the climate median. The gap is traced, not open:
- the used credit share is small (1.5%; the climate peers run 0.1–5%);
- the next dollar is 0.42;
- 35% of plants are built and 42% of tonnes are additional;
- the public money won is modest (US$806M).

The nearest peers have similar results: Carbon180 1.07e-4 and Future Cleantech Architects 2.65e-4. Each row is sourced or an anchored judgment, so this is a note.
