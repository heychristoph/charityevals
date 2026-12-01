# Audit: unicef-charityevals, round 2
Result: 0.002802 uov/$ = 1.218 years of healthy life per 1,000 dollars (range 0.7687–2.245, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.8607 (×1.415). Verdict: pass (no open high or medium).
Model-sha: 66e0337c0af26a5443d0289daae44210eee5c0320a099d8edd987b385c218501
Rules: 0.5.1
Scope: unchanged from round 1. All of Goal Area 1 in 2025 ($3.326bn, every result area of figure A11), on the same branches, with nutrition prevention now split into vitamin A and other nutrition.
Preflight: pass. One low line: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). audit-model: no lint or invariant findings.
Previous round (round 2 is scoped: round 1's highs and mediums, the changes made for them, and anything new those changes brought in; checked against `git diff b7ef6a26 2ba901f0`):
- H1 (immunization credit share's denominator): **resolved**. `imm_global_cost_usd = imm_lmic_spend_2017 * @cpi.usa_2025 / @cpi.usa_2019 * imm_spend_growth_2017_2025` gives $13.9bn. The price change now reads the shared `@cpi` (×1.259). Real growth is its own ranged judgment, 1.15 (1.0–1.4), anchored on the same study's 2010–17 real rise of 63% (2019 US$). Spending covers 135 LMICs, which matches `imm_lmic_death_share`. The Ikilezi quote is verified in the full text (Europe PMC XML): "increased from $5·9 billion (95% UI 5·6–6·2) in 2010 to $9·6 billion (9·2–10·1) in 2017". So are "inflation-adjusted 2019 US dollars" and the 69.4% development-assistance share for low-income countries. The write-up, story question and explainers are updated. imm_attribution_share is 5.6%.
- H2 (vitamin A thin over-applied): **resolved**. `vas_missing_data_adj` = 1, with a 2.12 explainer. The new `nuo_` branch carries the judged other nutrition with `nuo_missing_data_adj = $missing_data_discount`, and every summing and reading row includes it (deaths, uov, morbidity mix, treatment costs, under-5 share, waits, the outcome-weighted averages). Finding 7's GiveWell deficiency scaling is also in (`vas_pooled_reduction` 0.12 × `vas_deficiency_now` 0.4 / 0.59 = 8.1%). `vas_evidence_adj` no longer cuts for deficiency, so the deficiency is not cut twice.
- H3 (side-effect tag): **resolved**. `side_effect: "added"` is on `unmodelled_benefits_adj` only, as in the template (direct-health.json l. 584).
- M4 (delivery shortfall twice): **resolved**. `imm_implementation_adj` is removed from `imm_total_adj`, and the reason is in the label. `vas_attribution_share` divides by `implementation_adj`, which stays in `vas_total_adj` and `nuo_total_adj`, so the shortfall cancels as templates.md asks.
- M5 (primary-care credit cut twice): **resolved**. `phc_attribution_share` is now 0.6 (0.35–0.85), UNICEF's share of the added support. `phc_counterfactual_adj` is restated as replacement only, so the two rows ask different questions. The branch moves the result by about ±3% across that range, so its qualitative anchor is enough.
- M6 (immunization counterfactual): **resolved**. One question (others taking over UNICEF's own role) at 0.6 (0.35–0.85). The co-funder and zero-dose reasoning is gone. The anchor is Ikilezi's development-assistance shares, verified (28.2% over 2000–17, 69.4% in low-income countries in 2017). It is now the 3rd driver (0.946–1.490).
- Shared change, UNICEF USA route cost: `@unicef.uusa_revenue_fy2025` 835,217,861 matches round 1's read of the same Form 990 (CYTotalRevenueAmt). Revenue / (revenue − (expenses − foreign grants)) = 1.206. The wait for money passed on later is in `gift_to_grant_years` (@unicef.gift_to_spend_years, which covers UNICEF USA's cash), so it is not counted twice. No new high or medium.

No new high or medium. The result is 0.986 → 1.218 (+24%). That fits the fixes' estimated effects: H1 −18%, M4 +9%, M5 +5%, M6 +19%, H2 +4%, vitamin A deficiency scaling +3%, route cost +9%.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `resources` | Portnoy et al. (2015) is still listed among the model's resources, though no row reads it now. Ikilezi et al. 2021 is not listed. | Model `resources`, l. 52. | Replace the Portnoy entry with Ikilezi et al. 2021 (https://europepmc.org/article/PMC/PMC8844562, type study). | none |
| 2 | low | source | `imm_lmic_spend_2017` | The quote is not in the abstract. It is in the results (figure 1's caption and the findings text of the full paper). | Europe PMC abstract and full-text XML. | Set `page` to "Results, figure 1 (full text)". | none |
| 3 | low | presentation | `vas_pooled_reduction` | The explainer says "the range is wider than the confidence interval", but 0.07–0.17 is exactly the CI (RR 0.83–0.93). | Row value and quote. | Say "the range is the confidence interval". Or widen it (e.g. 0.04–0.17, the DEVTA trial's 4% at the bottom) and say why. | none at the best guess |
| 4 | low | source | `imm_counterfactual_adj` | "Countries that left Gavi support mostly kept their coverage, the top end" has no source. | Explainer. | Cite Gavi's transition evaluations (e.g. the Gavi 2020 transition evaluation or WUENIC coverage for transitioned countries), or drop the clause. | none |
| 5 | low | presentation | `mortality_reduction` (reading row) | `nuo_` is left out of the numerator, unlike the other reading rows. | Formula l. 868. | Add `nuo_deaths_unadj` (or say in the explainer that other nutrition has no reach of its own). | none (reading only) |
| 6 | low | presentation | write-up | "Every branch is discounted ... for delivery losses" is no longer true of immunization. "All highs and mediums were fixed" across the five models is said before round 2 has closed (education has one open medium, below). | writeups/unicef-charityevals.md, "How the model works", "How this model was checked". | Say "every branch but immunization (whose cost share already nets out wastage)". State the audit outcome once round 2 closes. | none |
| 7 | low | presentation | generated/distributions.json | Preflight's low line. | Preflight r2. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `imm_lmic_spend_2017` | https://europepmc.org/article/PMC/PMC8844562 (Europe PMC full-text XML) | verified | $9·6bn (9·2–10·1) in 2017; 2019 US$; 135 LMICs; the quote is in the results, not the abstract (finding 2). |
| `imm_counterfactual_adj` (anchor) | same | verified | DAH 28·2% of 2000–17 spending; 69·4% in low-income countries in 2017. |
| `vas_pooled_reduction` | https://doi.org/10.1002/14651858.CD008524.pub4 | verified (round 1) | Same quote as round 1's verified abstract: 19 trials, RR 0.88 (0.83–0.93). |
| `@unicef.uusa_revenue_fy2025` | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630309349300223_public.xml | verified (round 1 read) | CYTotalRevenueAmt 835,217,861. |
| `vas_deficiency_now` (anchor) | Stevens et al. 2015, Lancet Global Health | judgment, anchor not re-fetched | 48% SSA, 44% South Asia, 29% LMICs in 2013, as commonly cited; not a top-10 driver. |

## Drivers
1. `$missing_data_discount` (slider): 0.351–2.302; every branch but vitamin A is thin.
2. `$daly_per_child_death` (slider): 0.731–1.705.
3. `imm_counterfactual_adj` (judgment, now one question with a named anchor): 0.946–1.490.
4. `nutp_other_relative_value` (judgment): 1.118–1.493.
5. `imm_evidence_adj` (judgment, Toor et al. 2021) and `vas_mortality` (judgment): about ±12% each.

Immunization is 52% of the value of deaths averted and severe wasting 21%. Primary care, 48% of the spending, gives 6%. The result is 1.4× the cause's median, inside the band. The page (0.77–2.25, no draws at or below zero, about $53,000 of cost per death averted) holds nothing a donor would find odd. What would most improve the model is still evidence on how much of UNICEF's immunization role others take over when its money falls.

Re-stamped (28 Nov 2026): round-2 lows fixed without moving values: wording, sources, story questions, a reading row. Mechanical: headline unchanged, 2 rows changed, against 2ba901f0.
