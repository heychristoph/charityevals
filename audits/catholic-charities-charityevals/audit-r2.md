# Audit: catholic-charities-charityevals, round 2
Result: 3.786e-6 daly/$ = 0.0038 years of healthy life per 1,000 dollars (range 0.0025–0.0064, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.0040). Verdict: pass.
Model-sha: 904f456b4c80bc0b131d0b45f525bb787d7b8ab477dcd7f86e9ee207e72085c3
Rules: 0.5.1
Scope: unchanged from round 1 (CCUSA fiscal 2025, disaster response and programmes and services, $40,417,504, three branches; social policy in the advocacy model). Scoped verification: round 1's high and mediums and the changes made for them (`git diff df29976f c59bd2fc`).
Preflight: pass (two lows: generated summaries out of date)
Previous round: #1 high (shared in-kind values retyped): resolved. #2 medium (unvalued list in `unmodelled_benefits_adj`): resolved. #3 medium (driving judgments without a reference class): resolved.

How each was checked:

- **#1, resolved.** `dis_assistance_value` is now `dis_cashlike_share * dis_cashlike_value + (1 - dis_cashlike_share) * (dis_housing_of_rest * housing_vs_cash + (1 - dis_housing_of_rest) * goods_vs_cash)`, where `housing_vs_cash = @aid_value.inkind_housing_vs_cash` and `goods_vs_cash = @aid_value.inkind_goods_vs_cash`. `aid_food_vpd = food_vs_cash * aid_food_delivered_share + aid_snap_uplift` (`food_vs_cash = @aid_value.inkind_food_vs_cash`), and `aid_migrant_vpd = services_vs_cash * aid_migrant_delivered_share + aid_legal_uplift` (`services_vs_cash = @aid_value.inkind_services_vs_cash`). The shared sliders now move all three. facts/aid_value.json has no near-cash figure, so a ranged judgment for `dis_cashlike_value` (0.93, 0.85–1) is right. SNAP enrolment and legal help are their own ranged rows. SNAP is stated net of taxpayers' cost (2.23).
- **#2, resolved.** `unmodelled_benefits_adj` is now the sum of five signed, ranged, reasoned rows: gap loans +1.5%, claims +2%, training +1.5%, stress +1%, weaker programmes and storytelling −2%. Net +4%. No item is near 3% of the result, so none needs its own `side_effect` row. Checked: the $4,998,541 Storytelling Initiative gift (note 14). SNAP and legal help are no longer in the list, so they are not counted twice.
- **#3, resolved.** I checked the reference figure behind `dis_counterfactual_adj` against OpenFEMA: 4827 (161,046 approved, $568.5M), 4828 (170,693, $862.7M), 4830 (220,900, $395.9M) and 4834 (301,675, $888.1M). That is 854,314 households and $2.715B, $3,178 a household, as stated. The anchor for `partner_resources_share` (2 CFR 200.414(f), "de minimis rate of up to 15 percent of modified total direct costs") is verified on eCFR. The range was tightened to 0.1–0.4. `dis_direct_share` (0.65, 0.4–0.85) is anchored on case-manager cost per household against the direct help: the Helping Hands figure of $1,140,000 for 800 households is $1,425 (2024 annual report, verified), and East Tennessee's three case managers and truck are on Helene report p. 3 (verified). The input is no longer in the top 12 of the tornado.

No new high or medium. Together the changes moved the result −3% (0.00390 → 0.00379). The lows below are the builder's to fix and don't hold the round.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `dis_counterfactual_adj` | The anchor is now cited, but the 0.5 doesn't follow from it in the text. The explainer ends "another charity's help would mostly have gone to someone else", which argues for more than half, and "losses of tens of thousands of dollars" has no source. | Explainer; OpenFEMA summaries (verified). | Say how 0.5 follows. For example: the share of CCUSA-funded help that FEMA, insurers or other groups would have paid. A loss figure would make it concrete, such as FEMA-verified loss per registrant (OpenFEMA `IndividualsAndHouseholdsProgramValidRegistrations`, `rpfvl`, for the four declarations). Or drop the "mostly" clause. | none at 0.5 (0.6 would be +9%) |
| 2 | low | source | `dis_direct_share` | "Case managers cost about $60,000 to $80,000 a year each and carry a few dozen households at a time" is uncited. | Explainer. | Cite a salary source (BLS OEWS 21-1093 or 21-1021, or a FEMA DCM programme budget) and a caseload standard (FEMA's DCM Program Guide). | none |
| 3 | low | normalization | `unm_gap_loans` | The subsidy ($0.1–0.3M) is set against "the roughly $25 million of help valued above before adjustments". The share multiplies the post-adjustment value, so this assumes the loans carry the same counterfactual and credit cuts as the grants. | Explainer; `outcome_total` formula. | Say so in a clause. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `dis_counterfactual_adj` | https://www.fema.gov/api/open/v1/FemaWebDisasterSummaries (4827, 4828, 4830, 4834) | verified | 854,314 households, $2.715B IHP, about $3,180 a household. |
| `partner_resources_share` | https://www.ecfr.gov/current/title-2/subtitle-A/chapter-II/part-200/subpart-E/subject-group-ECFR6593e4a8fb1d4a9/section-200.414 | verified | (f): "de minimis rate of up to 15 percent of modified total direct costs (MTDC)". |
| `dis_direct_share` | CCUSA 2024 annual report p. 15; Helene report p. 3 | verified | $1,140,000 to 800 households; three case managers and a box truck from CCUSA funds. Salary figures uncited (low 2). |
| `@catholic_charities.daf_assets_fy2025` | FAC 2025-06-GSAFAC-0000400725, note 4 | verified (round 1) | 7,182,960. |
| `unm_weak_programmes` | same, note 14 | verified | Storytelling Initiative 4,998,541. |

## Drivers
1. `$missing_data_discount` (shared slider).
2. `$uov_per_daly` and `$uov_per_ln_consumption` (shared).
3. `@united_states.food_aid_recipients_consumption_share` (shared fact).
4. `dis_counterfactual_adj` (judgment, now anchored on FEMA's assistance per household).
5. `aid_counterfactual_adj` (judgment, anchored on Evans, Sullivan and Wallskog 2016).

The far-below pointer (×0.004 of the cause median) is unchanged and traced as in round 1: US recipients valued on the log scale at their own consumption.

Re-stamped (28 Nov 2026): Round 2 lows 1-3: explainer wording only (counterfactual reasoning, case-manager cost unattributed figures removed, gap-loan share's basis); values unchanged. Mechanical: headline unchanged, against c59bd2fc.
