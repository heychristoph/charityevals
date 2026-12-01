# Audit: icddr-b-hli-blind, round 2
Result: 0.02574 wellby/$ = 0.765 years of healthy life per 1,000 dollars (range -0.170 to 3.78, 8% of draws at or below zero, as audit-model prints them: the page's); cause median 0.326 (×2.34). Verdict: pass.
Model-sha: 8c7667cba41cb92ffef0406dee5ad4be608ceba89240808582e6c9eb13f4124b
Rules: 0.5.9
Scope: HLI's estimate of one programme, Reach Up parenting delivered by icddr,b in Bangladesh (2024 report), for a gift restricted to it. charities/icddr-b.json now has `spending.programme` USD 66,465,600 (2024: 73.2m × 90.8%, management and administration excluded) and four `lines` (Reach Up 1,376,761, research 58,500,839, hospitals 3,294,000, laboratories 3,294,000). They sum to the programme total. I checked the accounts in the Annual Report 2024 text: "Overall expenditure for 2024 was USD 73.2 million"; 81.8 / 9.2 / 4.5 / 4.5%; restricted grants "66.2 (86%)". Coverage is about 2%, and preflight and check now show the partial-coverage warning.
Preflight: pass. Three low lines: the simulation note on lr_effect_lmic_sd, which is real (HLI's 95% CI crosses zero), and generated/distributions.json and usage.json being out of date (summaries.ts can't run without git). check.ts: valid, 14 expected values reproduced; the evaluator view gives 50.10 WELLBYs per $1,000 (28.8 years per $1,000 at 0.575).
Previous round:
- #1 (high, scope: no `spending`/`lines`; `gaps[0]` with no share): **resolved**. `spending` and `lines` were added as proposed, and `gaps[0]` has `share: 0.979, of: "spending"`.
- #2 (medium, source: scale costs): **resolved**. `scale_cost_group` 61 and `scale_cost_home` 77 in our view, with HLI's 44/47 in `published`. I checked them against Hossain et al. 2025, Table 4: scenario 1 is 61/77 and scenario 2 is 44/47, both in 2022 USD. The rct_cost explainer gives the provider perspective, which includes the clinics' staff time. Wording nit at L1.
- #3 (medium, sensitivity: unranged judgments on the path): **resolved**. weight_lmic is 0.25 to 0.75, reach_up_replicability 0.15 to 0.78, metareg_decay_per_year 0.0082 to 0.0328, and lr_effect_hic_sd 0.05 to 0.29, each saying "range is ours" with its anchor. current_children is now a judgment with a range of 5,000 to 40,000.
- #4 (medium, missing-adjustment: funging): **resolved**. `funging_adj` is 1 (`judgment`, `published` 1) in the `ours` section `per_dollar`, multiplied into `wellbys_per_dollar_discounted`. `gaps` has a "Funging" entry with `handling: "partial"`.
- #5 (medium, normalization: wait before the benefit): **resolved**. `delivery_wait_years` is 1 (0.5 to 2, judgment), and `discount_factor = (1+r)^-wait × pv_annuity_due(1, r, duration)/duration`. Its quote is verified: Hossain et al. 2025, "the duration of the intervention was 12 months for each individual participant in both studies".
- Round 1 lows #6 to #9 have all been applied: the pair-session relabel, the write-up bullets for missing data and the estimate's age, `@household_size.bangladesh_rural`, and general_replicability and current_children as `judgment`.

No new high or medium. The changes for #1 to #5 add only the lows below.

**Blindness note.** I saw no other evaluator's figure for icddr,b. I fetched only Europe PMC (Hossain et al. 2025 full text, PMC11995800). I read nothing outside the sandbox and scratch folders.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | scale_cost_group, scale_cost_home explainers; write-up "How the impact happens" step 4 and "Cost at scale" bullet | The model calls $61/$77 "the full economic cost at scale" and says HLI's $44/$47 "leave out supervision". Scenario 1 itself keeps only 10% of the trial's programme costs. The high ends of the ranges (80, 100) have no stated anchor. | Hossain et al. 2025, Table 4 notes: scenario 1 is "Including 10% of within-trial program costs, and 100% of within-trial facility costs"; scenario 2 is "Including costs of training, intervention materials, and consumables only". The paper runs a ±25% one-way sensitivity on intervention costs. | Reword as "the source's scale-up scenario 1: all the clinics' facility costs and 10% of icddr,b's programme costs (quality assurance at scale); HLI's scenario 2 keeps only training, materials and consumables". Anchor the high ends on the paper's +25% cost sensitivity (76 and 96) and say so, or state the reason for 80 and 100. | Best guess none. Range very slightly narrower. |
| L2 | low | structure | charities/icddr-b.json `lines[reach-up].dollars` | The line is 14,000 × HLI's $98.34 (evaluator view). Our view's `cost_per_child` is now $109.48, which gives $1.53m. Both are provider costs that include government clinic staff time, not only icddr,b's own spending. | Interpolation with 61/77: 146 − 0.474 × (146 − 69) = 109.48. | Keep the HLI figure, as it is the evaluator's line, but add to its `source`: "provider cost including government health workers' time; at our view's at-scale costs it would be about $1.53m". | Coverage 2.1% → 2.3% if switched. No effect on the model. |
| L3 | low | source | funging_adj | The row has no `source` object. The 86% restricted share and HLI's reasoning appear only in the explainer. | Annual Report 2024 Finance: "66.2 (86%) Restricted grant contributions"; HLI report footnote 28, "Fungibility may be less of an issue due to the large share of restricted funding". | Add `source` {Annual Report 2024 URL, p. 51, that quote}, and HLI footnote 28 as `note`. | none |
| L4 | low | presentation | write-up "What drives the result" | The bullets omit two top-4 drivers. "Results nobody measured" moves the result from 0.15 to 1.53, and the Reach Up replication adjustment from 0.25 to 1.33. | audit-model tornado. | Add a bullet for "Results nobody measured" (no trial measures this programme's long-run wellbeing effect) and one for the Reach Up replication adjustment (later trials' effects averaged 45% of Jamaica's; the three ratios run from 15% to 78%). | none |
| L5 | low | sensitivity | metareg_decay_per_year | The range "half to twice the slope" is arbitrary. The sheet's own data can anchor it instead. Recomputing the regression from 'HIC LR effects' rows 2 to 8 (years E, effects X) by OLS gives intercept 0.549 and slope 0.01637, matching HLI's 0.5298 / 0.0164, with slope SE 0.0067 (fixed-effect WLS SE 0.0039). | dump.jsonl 'HIC LR effects'!E2:E8, X2:X8, Y2:Y8. | Keep 0.0082 to 0.0328, roughly a 90% interval of 0.0164 ± 1.645 × 0.0067 bounded away from zero, and cite this recomputation in the explainer as its anchor in place of "half to twice". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| scale_cost_group / scale_cost_home | https://doi.org/10.1016/j.lansea.2025.100564 (full text via Europe PMC PMC11995800) | verified | Abstract: "could reduce substantially to US$ 61 and US$ 77". Table 4: scenario 1 61/77, scenario 2 44/47, base case 156/136. "All results are presented in 2022 USD." |
| delivery_wait_years | same | verified | "the duration of the intervention was 12 months for each individual participant in both studies" (time horizons 21 and 24 months, including 9 months of start-up). |
| charities/icddr-b.json spending, lines | dspace.icddrb.org Annual Report 2024 (local text) | verified | USD 73.2m; 81.8 / 9.2 / 4.5 / 4.5%; restricted grants 66.2m (86%). |
| funging_adj (explainer) | same | verified | 86% restricted. |
| household_size | facts/household_size.json `bangladesh_rural` | verified | Shared fact, 4.2 (DHS 2022). |
| metareg_decay_per_year range | sheet 'HIC LR effects' | consistent | See L5. |

Round 1's checks of the HLI sheet cells (lr_effect_lmic_sd, lr_effect_hic_sd, weight_lmic, Inputs!B3, CEA!B8/B14/B15, the cost tab) stand. Those best values are unchanged.

## Drivers
1. **lr_effect_lmic_sd** (estimate, HLI's meta-analysis of two trials; the 95% CI crosses zero): -0.32 to 1.85.
2. **$missing_data_discount** (shared judgment; thin is correct here): 0.15 to 1.53.
3. **$daly_per_wellby** (shared): 0.59 to 3.22.
4. **reach_up_replicability** (estimate with a range of ours from HLI's own ratios): 0.25 to 1.33.
5. **$discount_rate** (shared; the benefit is spread over 32 years): 1.35 to 0.49. **metareg_decay_per_year** follows, at 0.98 to 0.50.

What would most improve the model: a follow-up of the Bangladeshi Reach Up cohorts that measures wellbeing; a sourced yearly reach and cost for icddr,b's current delivery, in place of the cumulative 14,000 and the interpolation.

Peers: ×2.34 the cause median, within 10×; nothing to trace. This placing goes in this audit only, never in site text. The write-up makes no peer or GiveDirectly-multiple comparison.

high 0, medium 0, low 5
