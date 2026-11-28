# Audit: wounded-warrior-project-charityevals, round 9 (verification)
Result: 4.441e-6 daly/$ = 0.004441 years of healthy life per 1,000 dollars (range -0.004594–0.02419, 12% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9521 (×0.004664). Verdict: pass (no open high or medium).
Model-sha: 6130f723c52c79429b5e93ad6e241375bfa3cfae055c72ee50ede578700051c1
Rules: 0.5.1
Scope: only commit 08025d8d (`git diff cfd659e2 08025d8d -- facts/ models/global-health/wounded-warrior-project-charityevals.json writeups/wounded-warrior-project-charityevals.md`). It answers round 8's medium and DAV round 2's medium (that WWP's benefits branch use the shared VA-claims facts and method). Programme scope unchanged from round 1.
Preflight: pass. Three lows: the simulation note on `@public_funds.us_federal_payer_multiple`; generated/distributions.json and generated/usage.json out of date.
Previous rounds:
- Round 8, M1 (VBA cost per claim omitted medical exams): resolved.
- DAV round 2, M1 (same shared facts and method as DAV): resolved.

How each was checked:
- **Round 8, M1.** `@veterans_benefits.vba_cost_per_claim` is 3,300 (2,500-4,200). The other-benefits cut applies to discretionary GOE only.
  - Operating cost: (0.75 × 3,899 + 1,426) / 2,963,032 = $1,468.
  - Exams: $5.08B / 2,679,327 FY2024 rating claims = $1,896.
  - Total: $3,364.
  - I re-fetched GAO-25-107483 and the 18 Sep 2024 testimony, and both quotes are present. The testimony's figure is VBA's estimate (see DAV round 3, low 2).
  - The 2025 claim count is now labelled the budget's projection, with VA's reported ~3.0M beside it (round 8, low 3).
  - `ben_attribution_share` is 0.551 at the best guesses. Its explainer now reads the row (round 8, low 2).
  - Effect of this change alone: 0.005300 → 0.004223. I checked this on the cfd659e2 model with today's facts.
- **Same counting as DAV.** Every benefits row of both models, side by side:
  - `ben_never_share` and `ben_forward_years` read the new shared facts.
  - `ben_ln_gain_per_person` and `ben_new_money_years` are the same expressions as DAV's.
  - `ben_taxpayer_uov` now takes only new money (`ben_new_money_years`).
  - `ben_work_tax_uov` and `ben_va_care_uov` are added. They read the shared `earnings_response_per_dollar`, `marginal_tax_rate_lost_earnings`, `va_care_per_dollar` and `@aid_value.inkind_services_vs_cash`, and they sit in `ben_uov`.
  - The old `ben_income_years` is gone. In its place is `ben_award_years` 35 (25-42), the post-9/11 cohort's remaining life. DAV's older cohort is at 20, which is a difference of cohort, not of method.
  - `ben_consumption_share` stays WWP's own 0.8 (0.5-1.1). This is the option DAV round 2 allowed: the shared fact is relabelled as the all-era, older mix, and WWP's explainer gives the post-9/11 reason. At the shared 0.9 the result would be 0.00287 (−35%), which is the judgment's real uncertainty.
  - Effect of the restructuring: 0.004223 → 0.004441 (+5%). At the defaults the benefits rows are gross +6,619, taxpayers −4,749, lost taxes −309, VA care +261 and queue −7, for a net of 1,815 uov. That is 0.74 of the 2,468 bridged, which matches "seven-tenths" in the summary.
- **New highs or mediums from these changes:** none found.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | comparability | `ben_attribution_share` | WWP counts the VA's cost of one claim per household helped (`vba_cost_per_claim * ben_households * ben_counterfactual_adj`). DAV counts it per granted claim, with 1.3 claims a veteran (`ben_claims * ben_grant_share`). WWP's own households explainer describes awards of "two or three rating steps", which often take more than one claim. | Formulas of both models' `ben_attribution_share`. | Multiply the VA's cost by a claims-per-household row. Either move DAV's `ben_claims_per_veteran` 1.3 (1-1.8) into facts/veterans_benefits.json and read it in both models, or type WWP's own with an anchor. | −8.6% (0.00444 → 0.00406 at 1.3) |
| 2 | low | presentation | summary; write-up line 5 and the "swings" sentence | The summary still names "how many years of payments an award adds" as one of the two biggest uncertainties, and the write-up's swings list leads with it. That row (`ben_income_years`) is gone. Its successors, `never_share_of_changed_awards` and `ben_counterfactual_adj`, rank 7th and 10th. The top four are the payer multiple, the consumption share, the missing-data discount and the cost of public funds. Write-up line 5 still says "about four-fifths of the second model is the benefits service", against "seven-tenths" later in the same file and in the summary. | audit-model tornado; write-up lines 5 and 25ff. | Say "how much poorer the veterans helped are than the taxpayers who pay their awards, and how far below average their consumption is", as DAV's summary does. In the swings sentence, replace "how many years of payments an award adds" with "how many awards would never have come without WWP". Change "four-fifths" to "seven-tenths" on line 5. | none |
| 3 | low | comparability | `ben_total_adj` | Credit is cut twice in sequence: `attribution_share` (WWP's cash against donated announcements) × `ben_attribution_share` (WWP's benefits cost against the VA's). DAV's branch puts every co-resource in one denominator, X/(X+P+V). The product X/(X+P) × X/(X+V) cuts slightly more: at the defaults it is 0.453 against 0.492. This predates this round. | Both models' `ben_total_adj` and attribution rows. | Fold the benefits branch's share of the donated announcements into `ben_attribution_share`'s denominator, and drop `attribution_share` from `ben_total_adj`. | about +6% |
| 4 | low | presentation | generated/distributions.json, generated/usage.json | Out of date (preflight). | Preflight lines. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @veterans_benefits.vba_cost_per_claim (exams) | https://files.gao.gov/reports/GAO-25-107483/index.html | verified | "In fiscal year 2024, contracted examiners conducted over 3 million disability exams at a cost of over $5 billion". |
| @veterans_benefits.vba_cost_per_claim (exams) | https://docs.house.gov/meetings/VR/VR09/20240918/117645/HHRG-118-VR09-Bio-CurdaE-20240918.pdf | verified | "about 3.1 million disability exams in fiscal year 2024 at a cost of almost $5.08 billion" (VBA's estimate). |
| @veterans_benefits.vba_cost_per_claim (operating) | https://department.va.gov/wp-content/uploads/2025/06/2026-Budget-in-Brief.pdf | verified (round 8) | GOE discretionary 3,899, TEF 1,426, rating claims 2.96M (2025) and 2.68M (2024). |
| @veterans_benefits.never_share_of_changed_awards | https://mospace.umsystem.edu/server/api/core/bitstreams/f189b375-1727-41a1-82a2-1926315d08b8/content | verified (DAV round 2) | p. 3, the 22.8% claiming-rate and 11% award-rate lift. |
| @veterans_benefits.earnings_response_per_dollar, va_care_per_dollar | https://web.stanford.edu/~mgduggan/assets/img/ADGL-manuscript-Jan-2016.pdf | verified (DAV round 1) | "-0.26"; "$3 billion … about $1 billion in VA health expenditures". |

## Drivers
1. `@public_funds.us_federal_payer_multiple` (shared judgment, → −0.0003 to 0.0080).
2. `ben_consumption_share` (own judgment 0.8, anchored on CE quintiles and WWP's survey; → 0.0126 to 0.0005).
3. `$missing_data_discount` (shared slider).
4. `@public_funds.mcpf` (shared judgment).
5. `uov_per_daly`, then `discount_rate` and `@veterans_benefits.never_share_of_changed_awards`.

A per-person consumption figure for post-9/11 claimants before their award (ACS by service-connected rating and age) would improve the model most. Peers, for the audit only: ×0.0047 of the global-health median. The far-below flag predates this round and comes from the site's transfer rule, the US consumption level and shared credit. It is not re-opened.
