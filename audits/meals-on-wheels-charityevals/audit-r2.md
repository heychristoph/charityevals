# Audit: meals-on-wheels-charityevals, round 2
Result: 1.890e-6 daly/$ = 0.00189 years of healthy life per 1,000 dollars (range 0.00069–0.0073, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.952 (×0.0020). Verdict: pass.
Model-sha: 410a1e316bcde2fbf568ec12931cf461067d335490704269f68f7063512fc31a
Rules: 0.5.1
Scope: unchanged from round 1 apart from the fundraising-help share. Grants in cash ($5,058,912) plus the capacity-building and member-services share of the non-grant work ($7,248,631) less its fundraising-help share (30%, `@meals_on_wheels.capacity_fundraising_share`, moved to the advocacy model): $10,132,954. The advocacy model now holds $10,284,276. Together they make $20,417,230, which is `spending.programme` in charities/meals-on-wheels.json, and both `lines` match the models' `program_spend`.
Preflight: pass, no blocking lines (preflight-meals-on-wheels-charityevals-r2.txt). There is one medium lint line, `household_size` against `@household_size`. It is the INV-13 false positive that round 1 accepted: the unit is one client. The two lows are generated files.
Scoped verification (round 2): round 1's high and mediums and the changes made for them. I checked the diff `c8c00a35..79477ce9` myself.

Previous round:
- **1 (high), capacity branch credited as delivery: resolved.** The branch is split three ways.
  - The efficiency part (`cap_spend_here` × `cap_leverage`) is credited through `cap_attribution_share = attribution_share_shared * mobiliser_share`, which carries `"credit": "research"` (normalization.md 2.24's pattern for a research branch). Its funging stays inside the judged leverage. The volunteers' cut is the co-funders' share, not the adopter's, so nothing is cut twice.
  - The fundraising help (`cap_fund_share`, the shared 30%) is costed and valued in the advocacy model through the shared money-moved rows.
  - The health-care contract meals (`hc_meals`, 17,700, observed) are counted net of the partners' payment (`hc_payer_uov`, valued on the log scale at the survey's average consumption, without the evidence step; 2.14, 2.20).
  - Each branch has its own `*_total_adj`. `outcome_total` reads `effective_client_years`, and `total_adj` and `attribution_share` are kept for reading only.
  - Result 0.00262 → 0.00189 (−28%), as round 1 estimated for this step.
- **2 (medium), `cap_leverage` had no reference class: resolved.** It is now 0.2 (0.02–1), with a ranged low end near 0. It is anchored on Mathematica's meal cost study for ACL (regional home-delivered costs $8.22 to $14.32, with production method among the drivers; verified, Table III.6 and p. 23), and the explainer states the implied total (about $1M a year, under 0.1% of the network's spending). The accelerator's fundraising gain moved to the advocacy model's `fund_return`. The health-care meals are observed. It is no longer a top-5 driver: tornado 0.00176 at 0, and outside the top 12 inputs.
- **3 (medium), loneliness scale SD mismatch: resolved.** `loneliness_scale_sd` is 2.75 (2.6–2.9), from Table 1 of Thomas, Akobundu and Dosa 2016. The baseline SDs 2.9, 2.7, 2.6 and follow-up 2.7, 2.9, 2.6 match my round-1 reading of the paper. `loneliness_drop_15wk` is 0.73 (0.12–1.34, 95%, normal, from SE 0.31). `loneliness_trial_evidence_adj` is re-anchored at 0.75 (0.4–1) on the pilot's real doubts (staff interviews, unblinded, 27% attrition, 376 of 626 analysed), with meta-analytic effect sizes as its reference class. The explainers give the 0–9 scale.
- **4 (medium), nursing-home range excluded its own anchor: resolved.** It is now 0–0.2, `shape: beta` skewed to the low end, and the explainer names the state-level association as the high end.

Round-1 lows: 6 (wait on money in hand: cash $5,448,907 + investments $38,992,753 − liabilities $9,580,814, verified, statement p. 3; `gift_to_grant_years` 1.22) and 8 (story sentence, 376 analysed) are fixed. 5 (grants split by purpose) and 7 (unvalued list) were declined with reasons: Schedule I gives only "project support", and the explainer now says no item has a controlled study. These are lows, the builder's call, and they don't reopen the round.

No new high or medium. The changes introduce three lows:

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | `hc_total_adj`, `hc_payer_uov` | The health-care partners pay for their meals only because Meals on Wheels America arranged the contracts, so under 2.24 they are mobilised. Their meals, net of their payment, should take `mobiliser_share`. Instead the branch is credited as delivery (`attribution_share_shared`, no s). | normalization.md 2.24, "s applies to the benefit minus the cost of the mobilised resources"; `hc_total_adj` formula. | Multiply `hc_total_adj` and `hc_payer_uov` by `mobiliser_share`, and tag the branch's share `"credit": "research"` in a row `hc_attribution_share = attribution_share_shared * mobiliser_share`. If the contract revenue and the payments to providers also run through the audited programme expenses, take them out of `cost_total`. | 0.00189 → 0.00191 (+1%) |
| 2 | low | structure | `@meals_on_wheels.capacity_fundraising_share` (explainer) | The fact's explainer lists health-care contracting among the work "aimed at the money providers raise" (the 30% moved to the advocacy model). This model, though, values the health-care meals from the remaining 70% (`cap_spend_here`). The two models then disagree on which side holds that work. | Fact explainer; `cap_spend_here` label ("… and health care contracting"). | Say in the fact's explainer that health-care contracting is in the 70% (this model, valued by its meals), and that the 30% is the fundraising toolkits, the accelerator and the year-end campaign. | none |
| 3 | low | sensitivity | `cap_leverage` (explainer) | The anchor's regional spread is driven mostly by paid labour and vendor payments, so wages more than practice. The study's own example is the West, where paid labour is about $1 more per meal and vendor payments about $1.44 more. A toolkit can't change those, so the spread is an upper bound on what practice can save. | ACL meal cost analysis, p. 23. | Anchor on the study's production-method comparison (Table III.2, home-delivered cost by production method) and say that the regional spread is mostly wages. | none (the anchor, not the value) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| cash_2025, investments_2025, liabilities_2025 | https://www.mealsonwheelsamerica.org/wp-content/uploads/2026/08/FINAL-MOWA-123125-FS.pdf | verified | p. 3: 5,448,907; 38,992,753; 9,580,814. |
| healthcare_meals_2025 | https://www.mealsonwheelsamerica.org/wp-content/uploads/2026/08/Annual-Report-2025_final_6.15.26.pdf | verified | p. 7: "delivering over 17,700 meals to almost 600 clients". |
| cap_leverage (anchor) | https://acl.gov/sites/default/files/programs/2017-02/NSP-Meal-Cost-Analysis.pdf | verified | Table III.6 and p. 23: South $8.22, West $14.32 (total, paid and donated); production method among the drivers (ch. III.1). Low 3. |
| loneliness_scale_sd, loneliness_drop_15wk | https://doi.org/10.1093/geronb/gbv111 | verified | Table 1 SDs 2.6–2.9; Table 2, 0.73, SE 0.31 (my round-1 reading of the paper). |
| nh_years_averted_per_client_year (range) | Europe PMC 24101071; JAMA Netw Open 2023 | verified | As in round 1; the range now covers the anchor. |
| capacity_fundraising_share | none (judgment) | n/a | Ranged 15–50%, anchored on the annual report's list of the work (low 2). |

## Drivers
1. `$missing_data_discount` (shared slider): the whole model is thin, rightly.
2. `@meals_on_wheels.nh_years_averted_per_client_year` (judgment, anchored; 0.0014–0.0062 over its range): the largest own driver now.
3. `$uov_per_daly` and `$daly_per_wellby` (shared).
4. `leverage_funging_adj` (judgment, 0.8).
5. `@meals_on_wheels.loneliness_drop_15wk` (estimate, the trial's own interval).

The capacity work is no longer a top driver. The result sits at ×0.0020 of the cause's median for the reason round 1 gave: a US service valued at US consumption. It lies among the US domestic-services models.

Re-stamped (29 Nov 2026): Round 2 lows 2 and 3 fixed (wording only): the fundraising-share fact's explainer says health care contracting is in this model; cap_leverage's anchor is the production-method comparison (Table III.2). Low 1 (health care meals at the mobiliser's share) changes the value and stays listed. Mechanical: headline unchanged, against 79477ce9.

Re-stamped (29 Nov 2026): the model's source URL is its own page (which model is the charity's main one decides it). Mechanical: headline unchanged, against 4e08b7cc.
