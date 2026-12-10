# Audit: resiliency-law-center-charityevals, round 2 (verification of round 1)
Result: 0.006245 tco2e/$ = 0.004391 years of healthy life per 1,000 dollars (range 6.998e-5–0.06260, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.002902 (×1.51). Verdict: pass.
Model-sha: 00cf81b901a111b834b6d680d7d0d5618191d12cf970f0c6c1cbff7f6647ab56
Rules: 0.16.2
Scope: unchanged from round 1 (climate and energy advocacy and litigation, 2022-2025, past average), now at 15% of the $325,000 budget. charities/resiliency-law-center.json `lines` 48,750 + 276,250 = 325,000, matching the shared fact.
Preflight: pass (two low lines: generated/distributions.json and usage.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round: audit-r1.md (two high, three medium, four low). This round checks only those findings and the fixes in 2fdfa4e10.

| # | R1 finding | Status | Check |
|---|---|---|---|
| 1 (high) | plan branch: no cost row and no line saying why | resolved | `plan_downstream` explainer now says no cost analysis of the draft plan's measures exists (the plan and the PCAP are uncosted), costs and savings could go either way, and so nothing is subtracted (normalization.md 2.21). The write-up's left-out paragraph says the same. 2.21 accepts this: "Where no analysis gives a cost, one line in the branch's explainer says so". The PCAP (fetched) lists the measures with no cost or quantified cut, so the line is true. |
| 2 (high) | adv_counterfactual_adj asks "would it have come anyway" a third time | resolved | Now `formula: "1"`, with an explainer that puts the trend in `adv_power_share` and the government's own agenda in the shared advocacy share. Write-up updated to match. Effect +4.5%, as round 1 computed. |
| 3 (medium) | plan_counterfactual_adj ignored the EPA-funded draft and the CCAP | resolved | 0.5 (0.25–0.8), the value round 1 asked for. The explainer cites the appeals ruling's EPA-grant passage and the CPRG's comprehensive plan, and says what the mandamus adds (Act 33-2019 legal standing, the July 2023 inventory). PCAP p. 1 (fetched) confirms "awarded on November 16, 2023". |
| 4 (medium) | plan_emissions_cut_share had no reference class | resolved | 0.5% (0.1–2%). Two anchors: a ceiling of about 5% from the PCAP measures' targets (landfills about a third of waste's 8%, transport about a tenth of its 25–26%), then a tenth of it for the plan's own causal role. The causal step cites Millard-Ball (2012). Sources fetched: the Millard-Ball abstract quote is verbatim (IDEAS/RePEc). PCAP pp. 16–19: government fleet by 2028, collective transport outside the metro area, 60% less landfilled waste by 2030, 500,000 trees, solar water heaters on new single-family homes. Sector shares 52–53% power, 25–26% transport, 8% waste (PCAP p. 13). |
| 5 (medium) | climate_energy_share 25% against the report's 650 advocacy hours | resolved | facts/resiliency_law_center.json: 15% (8–30%), rebuilt from staff time (8 staff, about 5–6 FTE; the advocacy hours plus the coordinator's monitoring are about a fifth; about half of the advocacy is climate and energy; plus the litigation). This is the value round 1 asked for. Its effects follow through: the cost row (+67%), and the advocacy credit, which is judged by resources, cut from 1% to 0.6% (0.15–2%) for the smaller climate budget. That keeps the two rows consistent and does not count the change twice. The legal-services model reads the same fact. |
| 6–9 (low) | plan_power_share, trainings in the catch-all, 2025 prices, generated files | fixed (6–8); 9 open | `plan_power_share` is a ranged judgment, 0.1 (0–0.3). `participation_share` is +4% (0–12%) and leaves out the trainings. `average_spend_vs_year` is stated in 2025 prices. The generated files are still a preflight low. |

New findings from the fixes: none high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | plan_emissions_cut_share | The causal step lists "federal money" among the things that would drive the measures anyway. The counterfactual row is about what the federal plans would have brought. These are different questions: no plan at all, against the PMARCC compared with the CPRG plans. But the wording invites a reader to see one question asked twice. | Row explainers of plan_emissions_cut_share and plan_counterfactual_adj. | Change "federal money" to "federal infrastructure and landfill-closure money (not plans)". Or add: "what other plans would bring is the counterfactual step, not this one". The last sentence half-says this already. | 0 |
| 2 | low | presentation | adv_attribution_share_shared | "about $50,000 a year" is today's 15% of the budget. The branch's cost is the period's average year, 0.8 × 48,750 ≈ $39,000. | Rows average_spend_vs_year, cost_per_period_year. | Say "about $40,000 to $50,000 a year". The 0.6% judgment can stay as it is. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| plan_emissions_cut_share | https://ideas.repec.org/a/eee/juecon/v71y2012i3p289-311.html | verified | "little evidence, however, that climate plans play any causal role in this success ... climate plans are largely codifying outcomes that would have been achieved in any case" |
| plan_emissions_cut_share (measures), plan_counterfactual_adj | https://www.epa.gov/system/files/documents/2024-03/puerto-rico-pcap.pdf | verified | measures on pp. 16–19 as the explainer gives them, with no quantified cut or cost; grant "awarded on November 16, 2023"; sector shares on p. 13 |
| climate_energy_share (fact) | RLC Informe Anual 2025 | verified in round 1 | same quote; the new value is the one round 1 recommended |

## Drivers
Not changed in kind since round 1. The shared figures lead (discount rate, species value, mobiliser share, missing-data discount, reform speedup). The model's own drivers: `plan_emissions_cut_share` (judgment, now anchored on the PCAP's targets and Millard-Ball), `plan_implementation_adj`, `@next_dollar.resiliency_law_center`, `climate_energy_share` (judgment from staff time) and `plan_p_success`. The center's own split of staff time would most improve the model.
