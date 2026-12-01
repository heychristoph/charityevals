# Audit: one-acre-fund-the-life-you-can-save-blind, round 1
Result: 0.01336 uov/$ = 4.17 years of healthy life per 1,000 dollars (range 2.34–8.88, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.323 (×12.9). Verdict: pass (after the fixes below).
Model-sha: not computed (scripts/audit-receipt.ts is outside the commands this run may use)
Rules: 0.5.8
Scope: One Acre Fund organisation-wide, 2024 (core programme 2.1M farmers, partnerships 3.4M), against programme services $220,981,355 (2024 AFS p. 8), one line.
Preflight: pass (after the INV-4 waiver below)
Previous round: none

**Not independent.** No subagent tool was available in this run, so this round was done by the builder following the audit-cea skill; the builder's notes were not set aside. Treat it as a self-review.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | participant_vs_survey_mean | 70% (50–100%) had no reference class and sat high: the evaluation document's Kenya income study puts non-clients' median household income at $827 a year (about $200 a person), roughly half the survey mean with means above medians. | TLYCS evaluation document, Kenya income study ($1,247 vs $827). | Set to 60% (40–90%), citing the study. **Done.** | 3.58 → 4.17 (+16%) |
| 2 | high (false positive) | normalization | participant_vs_survey_mean | INV-4: 0.6 equals @kind.client_consumption_vs_mean. | KIND's fact is Central American migrants' families; this is African smallholders. | Waiver with reason in src/engine/normalization-waivers.json. **Done.** | none |
| 3 | medium | plausibility | (peers) | 12.9× the ranked global-health median. | Traced: the sheet's 4.43 dollars of income per dollar, on families at about $310 a person a year (a $51 gain is 3.4% of household consumption), divided by a full-cost ratio of 1.52; uov models of cash and livelihood programmes on the site sit at the same order. The median is pulled down by many low charityevals models of rich-country work. | No change: the row is right; noted here only. | none |
| 4 | low | presentation | writeup | Household size typed as 4.3; the model's figure is 4.14. | engine/hand check | Set to 4.1. **Done.** | none |
| 5 | low | scope | sheet totals | The sheet's organisation-wide and country TOTAL rows don't follow from its core and partnership rows (Kenya's total gain $90.18 is below both $99.89 and $163.86; org total cost × farmers = $63.4M vs core + partnership deficits $60.9M), and differ from One Acre Fund's own 2024 report ($433.9M impact, $4.21 all in). | gviz values; 2024 Financial Performance | Kept as the evaluator's (layer E); stated in the write-up's uncertainties. | none |
| 6 | low | normalization | partner_cost_share | Governments' extension staff in partnerships treated as co-funders (`$resource_shares`), not as mobilised. | normalization 2.24: delivery that crowds in public money is classed whole; partner governments run extension independently of One Acre Fund. | Keep `mobilised: false`; revisit if One Acre Fund's partnerships are shown to create the government spending. | ≤ −17% with credit by share on |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| roi_total_org and all 26 ratios | https://docs.google.com/spreadsheets/d/1oXfbssDeql5sDfKIaB4sqORMQXfi-Tk6/gviz/tq?tqx=out:json&sheet=ROI_estimate | verified | full-precision cached values; every ratio = income/cost exactly |
| income_total_org, cost_total_org | same | verified | B18 51.09, B22 11.53 |
| deficit_all_in | https://oneacrefund.org/sites/default/files/2025-07/2024%20Financial%20Perfomance.pdf | verified | "Deficit before fundraising -$103,085,482"; sums the five units' deficits, includes fund development |
| rd_deficit, field_building_deficit | same | verified | $9,172,459; $4,760,170 |
| own_effect_share anchor | https://doi.org/10.1016/j.jdeveco.2024.103409 | verified (abstract) | yields +26%, profits +18% |
| charity spending | https://oneacrefund.org/sites/default/files/2025-05/One%20Acre%20Fund%20and%20Subsidiaries%202024%20AFS.pdf | verified | programme services $220,981,355 |

## Drivers
1. `$uov_per_daly` (shared).
2. participant_vs_survey_mean (judgment, 0.6): a survey of clients' consumption would settle it.
3. own_effect_share (judgment, 0.8): the Kenya RCTs' dollar profit gain set against One Acre Fund's own figure for the same year would anchor it.
4. `$missing_data_discount` on the thin half (partnerships).
5. `$uov_per_ln_consumption` (shared).
