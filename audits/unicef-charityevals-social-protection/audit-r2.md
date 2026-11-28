# Audit: unicef-charityevals-social-protection, round 2
Result: 7.629e-4 uov/$ = 0.332 years of healthy life per 1,000 dollars (range 0.202–0.620, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.36). Verdict: pass.
Model-sha: c028547aaec8d1b0117ca3c931aceab5f60d0242f6fe099469c400afecdc6df3
Rules: 0.5.1
Scope: unchanged from round 1 (all of Goal Area 5, 2025: $462M + $145M = $607M, GARR GA5 figure A4; humanitarian cash at 65% of the $322M with delivery, $255M; systems and policy $352M).
Preflight: pass (one low: generated/distributions.json out of date).
Previous round (scoped verification of `git diff b7ef6a26 2ba901f0`):
- H1 (cash branch thin): resolved. hct_missing_data_adj = 1, with the explainer asked for (counted households meet the money transferred; normalization.md 2.12). sys_missing_data_adj stays at the slider. The summary says so.
- H2 (no deflation to 2017 prices): resolved. cpi_2017_vs_2025 = @cpi.usa_2017 / @cpi.usa_2025 (0.761) enters transfer_per_person_ppp.
- M3 (gain spread over a year): resolved. hct_years_covered 0.4 (0.25–0.75), and y1_ln_gain = t × ln(1 + 0.9·v/(b·t)) for each group, the humanitarian-relief rule.
- M4 (country mix, Ukraine): resolved. hct_ukr_share 15% (8–25%) is valued at ukr_consumption (the NRC chain, $1,397) in 2024 dollars (cpi_2024_vs_2025). The beneficiaries follow figure A6's top 20, Ukraine first. The builder declined the lows (Yemen and Afghanistan PPP, a Ukraine household size), which is the builder's call.
- M5 (story folds systems into cash): resolved. The story now ends in two channels: "years of healthy life from the cash", then "+ from support to governments' child benefits and cash-transfer systems". story.ts runs.
- Lows applied: hct_ga5_share 0.65 (0.45–0.76) bounded by para 61; delivery cost names Margolies & Hoddinott and IRC; evidence_adj 0.9; sys_delay_years 1.5 in its own wait.
- Shared route cost (1.317 → 1.206): verified (see the WASH round 2 receipt). About +9%.

No new high or medium. The change in result (0.267 → 0.332) matches round 1's effects compounded (+54%, −12%, −5%, −6%, −2%, +6%, −4%, route +9%: about 0.35). Branch shares: cash 59% (consumption 42%, mortality 8%, spillovers 4%, × 1.05), systems 41%.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | hct_ukr_share | The explainer contradicts itself. It says Ukraine gets "larger payments per person", then that "the same share of people is assumed". 217,000 people is about 4.5% of the 0.9M households' members, not 15%. | Row explainer; E/ICEF/2026/13 | Say the share of people is set equal to the share of cash for want of a per-country payment. Or put Ukraine at 217,000 / people_reached with its own transfer per person (cash share ÷ people share). My scratch calculation: +0.5%. | +0.5% |
| 2 | low | presentation | summary | The third "biggest uncertainty", how much of the cash is booked in this goal area (hct_ga5_share), moves the result about ±7% and is not among the drivers. @aid_value.development_vs_cash (12% of the spread) and baseline_consumption (7%) are, and the first two named ones match them. | story.ts drivers | Replace the third with "and what a dollar of cash does for families as poor as these" (baseline_consumption), or drop it. | none |
| 3 | low | units | household_size, ppp_factor | The DRC's household size and a three-country PPP mean stand for the whole mix, Ukraine's share included. These are the round 1 lows the builder declined. | Row explainers | As round 1: add @household_size.ukraine and the Yemen and Afghanistan PPP factors. | small |
| 4 | low | presentation | beneficiaries | Weighted by rank, not by figure A6's bars; the note says so. | beneficiaries_note | Read the bars and scale them. | none |
| 5 | low | presentation | (simulation) | The preflight's low: the stored simulation is out of date. | preflight | `npx tsx scripts/summaries.ts` | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| hct_cash_all, sp_access_spend, sp_poverty_spend | https://www.unicef.org/media/182971/file/UNICEF-GARR_GA5_FINAL_WEB.pdf.pdf | verified (round 1) | p. 6 "$322 million in humanitarian cash transfers"; figure A4 $462M / $145M |
| hct_households_all | E/ICEF/2026/10 para 67 | verified (round 1) | "$322 million in humanitarian cash assistance reaching 0.9 million households" |
| hct_ga5_share (top) | E/ICEF/2026/10 para 61 | verified (round 1) | "$0.30 billion for humanitarian action" |
| hct_years_covered (anchor) | GARR GA5 p. 20 | verified (round 1) | "$20 monthly cash transfer" (Somalia) |
| @unicef.uusa_revenue_fy2025 (new) | Form 990 XML (as in the WASH receipt) | verified | CYTotalRevenueAmt 835217861 |

## Drivers
(1) $uov_per_daly and (2) $missing_data_discount (shared); (3) @aid_value.development_vs_cash, a shared judgment that carries the systems branch (41%); (4) baseline_consumption, a judgment anchored on the $2.15 line; (5) unmodelled_benefits_adj. What would most improve the model: a survey of UNICEF's cash recipients' consumption, and UNICEF's split of humanitarian cash by goal area.

Re-stamped (28 Nov 2026): round-2 lows fixed without moving values: wording, sources, story questions, a reading row. Mechanical: headline unchanged, against 2ba901f0.
