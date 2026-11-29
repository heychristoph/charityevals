# Audit: unicef-charityevals-education, round 2
Result: 0.001172 uov/$ = 0.5098 years of healthy life per 1,000 dollars (range 0.1240–1.868, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.56). Verdict: fix needed (0 high, 1 medium open).
Model-sha: 9922beb3980f69e836cdd75ebed6c5dfd89e7e726d4bdc876408a90a83439ada
Rules: 0.5.1
Scope: unchanged from round 1. All of Goal Area 2 in 2025 ($1.56bn): result area 32-01 access ($1,119M, 27.8M children) and 32-02 learning ($441M, 24.5M children).
Preflight: pass. One low line: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). audit-model: no lint or invariant findings.

## Previous round

Round 2 is scoped: round 1's mediums (there were no highs), the changes made for them, and anything new those changes brought in. Checked against `git diff b7ef6a26 2ba901f0`.

- **M1 (short schooling cut three times): resolved.**
  - `acc_learning_gain_sd` is now 0.18 (0.1–0.21) for a full year. It quotes Evans & Yuan 2019's "0.15 and 0.21" verbatim (verified in round 1), and the low end is for quality only.
  - `acc_evidence_adj` is 0.75 (0.5–0.95), for validity only, citing Burde & Linden 2013.
  - The dosage cut is now only in `acc_implementation_adj`.
- **M2 (learning credit shared with resources in both arms): resolved.** `lrn_attribution_share` is 0.75 (0.5–0.9). Its explainer says teachers' regular time and the schools are in both arms of the trials.
- **M3 (further years of schooling): partly resolved; the remainder is open as finding 1.**
  - The row `acc_later_years_enrolled` is added, 0.3 (0–1), discounted one year, in `acc_ln_gain_per_child`, as proposed.
  - The anchor round 1 asked for (transition rates from accelerated education to formal school in published evaluations) is not given. The explainer says only that rates "vary widely".
- **M4 (driving judgments without a reference class): resolved.**
  - `acc_counterfactual_adj` is 0.6 (0.35–0.8), anchored on Burde & Linden's 42 of 69 points.
  - `acc_attribution_share` names Education Finance Watch 2022 (about $50 of government spending per school-age child in low-income countries) and is compared with UNICEF's cost including overhead, $54.30 (new row `acc_cost_per_child_all_in`).
  - `acc_implementation_adj` says no attendance figure exists and is widened to 0.4–0.95.
- **Shared change, UNICEF USA's route cost (round 1 low 5):** now 1.206, per dollar raised. The revenue fact matches the Form 990 (CYTotalRevenueAmt 835,217,861), and the wait for later grants is in `gift_to_grant_years`. The builder used FY2025 alone rather than the two-year average (a declined low). No new high or medium.

**Result:** 0.266 → 0.510 (+92%). This matches the fixes' estimated effects compounded: M1 +25%, M2 +25%, M3 +15%, M4 +5%, route cost +9%, unmodelled −3%, about ×2.0.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | `acc_later_years_enrolled` | **The new row from M3's fix is a judgment without a reference class** (Convention 10). It adds +15% at its best guess and moves the result −13% to +31% across its range (0–1). Its explainer gives no transition rate or retention figure: "Transition rates from accelerated education to formal school vary widely". Round 1's fix asked for exactly that anchor. | Explainer. Scratch runs: 0 → 0.442, 1 → 0.668 (default 0.510). Published evaluations with transition data exist: McManus et al. 2024, Education Economics, doi:10.1080/09645292.2024.2410773 (Luminos accelerated learning RCT, Liberia, built to move children into government school); Randall, O'Donnell & Botha 2020, FIRE 6(2) (DRC accelerated learning for girls, traditional-school enrolment tracked); Shah & Choo 2020, Accelerated Education Evidence Review (AEWG); Burde & Linden 2013 (enrolment continuing into the next year). | Re-judge the row as (share of supported children who move into or stay in formal school the next year, from these evaluations' transition rates) × (years they then stay) − (years they would have had anyway). Name the figures in the explainer with their sources. Keep the range on the spread between the evaluations. | −13% to +31% across the current range; the re-judged value sets the effect |
| 2 | low | presentation | `story.sentence` | "About half of them out of school before" is now about 40%. The learning share rose to 0.75: 27.8M × 0.45 = 12.5M access, against 24.5M × 0.75 = 18.4M learning. | Story formula. | Say "about two fifths", or compute the share in the sentence: `{acc_children * acc_attribution_share / (acc_children * acc_attribution_share + lrn_children * lrn_attribution_share)\|%}`. | none |
| 3 | low | source | `acc_attribution_share` (anchor) | The Education Finance Watch 2022 figure ("about $50 a year per school-age child") has no page or table. | Explainer. | Add the table or page, and the year of the spending it reports. | none |
| 4 | low | presentation | generated/distributions.json | This is preflight's low line. | Preflight r2. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `acc_learning_gain_sd` | documents.worldbank.org 123371550594320297 (Evans & Yuan 2019) | verified (round 1) | The quote now matches the abstract verbatim, "0.15 and 0.21". |
| `acc_counterfactual_adj`, `acc_evidence_adj` (anchor) | https://doi.org/10.1257/app.5.3.27 (Burde & Linden 2013) | verified (round 1) | +42 pp over a control rate of 27%, and 1.2 SD for children caused to attend: both as round 1 quoted. |
| `@unicef.uusa_revenue_fy2025` | gt990datalake …202630309349300223 | verified (round 1 read) | CYTotalRevenueAmt 835,217,861. |
| `acc_later_years_enrolled` (proposed anchors) | doi:10.1080/09645292.2024.2410773; doi:10.32865/fire20206225 | found, figures not yet extracted | These are for the builder to fetch and cite (finding 1). |

## Drivers
1. `$missing_data_discount` (slider): 0.102–1.020. Both branches are thin, which is correct.
2. `$discount_rate` and `$uov_per_daly` (sliders).
3. `@education.test_gain_persistence_to_adulthood`, `@givewell_shared.resource_sharing_multiplier` and `@education.earnings_gain_per_sd_adult_skills_lmic` (shared).
4. The model's own drivers:
   - `acc_attribution_share` (judgment, anchored): 0.375–0.678.
   - `lrn_evidence_adj` (judgment).
   - `acc_implementation_adj` (judgment, no data, wide range).
   - `acc_counterfactual_adj` (judgment, Burde & Linden).
   - `acc_later_years_enrolled` (judgment, no anchor: finding 1).

The result is 0.56× the cause's median, inside the band. What would most improve the model is still an evaluation of UNICEF-supported access programmes, which would replace the judged dosage, counterfactual and later years together.
