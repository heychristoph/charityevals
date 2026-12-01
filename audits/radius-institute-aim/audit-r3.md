# Audit: radius-institute-aim, round 3
Result: 0.2118 daly/$ = 83.82 years of healthy life per 1,000 dollars (range 0.000–477.3, 54% of draws at or below zero, as audit-model prints them: the page's); cause median 0.7533 (×111). Verdict: fix needed.
Model-sha: fea7c6439a1fc0aaea2439d5e5c82093e1f726823449ab2995eadb3bc33c229d
Rules: 0.5.9
Scope: a scoped verification, as audit-cea's rounds section sets it. It checks round 2's open high and two mediums, the changes made for them (commit 04612b19), the two fixes carried over from health-rd-advocacy-aim's round 1 (highs 2 and 3, commit dae53d7d), and any new high or medium those changes introduced. The modelled programme is unchanged: urban speed limits from 80 to 50 km/h in Brazil, from AIM's January 2022 sheet, `theoretical` with `runs`.
Preflight: pass. The only lines are lows for stale generated/ files, which this batch accepts.
Previous round:
- **1 (high, the income chain counts too much): resolved, but the fact it adds is miscomputed (new finding 1).**
  - The structure is as specified. `speed_ratio` is 0.90625. `injury_crash_speed_exponent` is 2.5 (2–3), a `judgment` anchored on Elvik's Power Model. `crash_income_reduction` is a formula over the three new facts, with `published` equal to `reduction_in_fatalities` (0.32548), so the evaluator view is unchanged. `income_benefit_pv` is rescaled by `crash_income_reduction / reduction_in_fatalities`. The explainers and summary say what was removed and why.
  - At the defaults `crash_income_reduction` is 0.1557. Income is now 27% of the healthy years (`economic_dalys` 187,548 against 506,620 health years). That is close to the report's own 31%.
  - The value of `crash_cost_share_fatal_other` is wrong. IPEA's Table 6A gives costs per person, and the builder multiplied them by the number of fatal crashes instead of the number of people killed. This error was in round 2's own fix text.
- **2 (medium, co-advocates not credited): resolved.**
  - `brazil_speed_coadvocate_spend` is 800,000 (200,000–3,000,000), lognormal, `judgment`, anchored on BIGRS's $240M over six years in 15 countries. I re-fetched the quote and it is verified.
  - `coalition_credit = if($resource_shares, ongoing_charity_costs_2 / (ongoing_charity_costs_2 + brazil_speed_coadvocate_spend), 1)`, with `published` 1. It is multiplied into `dalys_per_dollar`, separately from `$win_years_counted` and `mobiliser_share`, as normalization.md 2.24 requires (co-advocates' spending makes them co-funders, split pro rata).
  - The effect is 1 at the defaults. With resource shares on it is 0.2195; the tornado shows 83.8 → 14.6 together with the cash share.
- **3 (medium, B27 a point value and a weak source): resolved.**
  - `road_traffic_injuries_economic_impact_share_of_gdp` is now 0.018 (0.009–0.035), lognormal, `estimate`, with `published` 0.03. It is in the tornado (72.4–105.4).
  - The explainer's IPEA figure is verified. Table 10 gives R$37.1–42.8bn for all highways in 2014, about 0.7% of Brazil's 2014 GDP (about R$5.8tn).
- **health-rd-advocacy-aim r1 high 3 (income as a doubling): resolved.** `income_years_per_daly = $uov_per_daly / (ln(2) * $uov_per_ln_consumption)`, 2.3006 at the defaults, with `published` 2.8. This is decision 2026-10-31 item 4 exactly, and it matches health-rd-advocacy-aim's row.
- **health-rd-advocacy-aim r1 high 2 (GDP loss over GDP per person): resolved.**
  - `gdp_loss_bearers_consumption = @brazil.gdp_per_person_2020`. There is no survey ratio and no consumption base. `published` is 6,796.84.
  - The new fact is verified: World Bank NY.GDP.PCAP.CD BRA 2020 = 7,074.19 (API last updated 2026-11-11).
  - Nothing reads the removed fact `@brazil.consumption_per_person_2020` (grep of models/, facts/, src/, scripts/).
  - Health-rd-advocacy-aim reads `@survey_consumption.world_gdp_per_person_2019` the same way.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | `@brazil.crash_cost_share_fatal_other` (new fact, read by `crash_income_reduction`) | **The dead's lost output is per person killed, but it was multiplied by the number of fatal crashes.** IPEA's Table 6 gives "custos médios por componente elementar", "fatores aditivos de custos associados às vítimas" (footnote 5), so R$432,557.99 is the lost output of each person killed. Fatal crashes on federal highways killed 8,227 people in 6,742 crashes (Table 1). The dead's lost output is therefore 8,227 × 432,557.99 = R$3.559bn, which is 28.9% of the R$12.298bn total, not 23.7%. Fatal crashes' other costs are R$4.360bn − 3.559bn = R$0.802bn, which is 6.52% of the total, not 11.74%. Three checks confirm the per-person reading. (i) The "Com vítimas" column puts R$125,134 on each serious injury and R$335,172 on each death, more than the R$90,183 average injury crash (Table 8), so these cannot be per-crash costs. (ii) The "Sem vítimas" column costs injured people in crashes that have none. (iii) The per-person totals rebuild Table 7's person costs: deaths 3.565bn, about 26,000 serious injuries (p. 9: "pouco mais de um quarto dos feridos") × ~125,000 = 3.27bn, about 74,800 slight injuries × ~8,470 = 0.63bn, uninjured 0.42bn, total ≈ 7.89bn against Table 7's 7.959bn. The per-crash reading gives about 7.25bn. The error came from round 2's own fix text, which the builder followed. | IPEA 2015 (fetched, icict.fiocruz.br PDF), p. 9 Table 1: "Com vítimas fatais 6.742 … Mortos 8.227". p. 18 Table 6A, Mortos, Perda de produção, Com fatalidade: 432.557,99. Footnote 5 and note 2 ("inclusive situações de falecimento posterior"). p. 20 Table 7: "Associados às pessoas … 7.958.883.201,04". p. 21 Table 8. | In facts/brazil.json, set `crash_cost_share_fatal_other` to **0.0652**. In all three facts' `source.note`, replace "432,557.99 × 6,742 fatal crashes (Tables 1 and 8) = R$2.916bn, 23.7% of R$12.298bn. Fatal crashes 35.5% of costs, of which 23.7 points are the dead's lost output" with "432,557.99 per person killed × 8,227 killed (Tables 1, 6A) = R$3.559bn, 28.9% of R$12.298bn. Fatal crashes 35.5% of costs, of which 28.9 points are the dead's lost output". Set fatal_other's explainer to "(4,360.5 − 3,558.7) / 12,298.3". In the model, in `crash_income_reduction`'s explainer, change "(11.7% of all costs)" to "(6.5% of all costs)" and "(23.7% of all costs)" to "(28.9% of all costs)". In `economic_dalys`'s explainer, change "23.7% of crash costs" to "28.9% of crash costs". | `crash_income_reduction` 0.1557 → 0.1387 (×0.89 on income). Scratch run with the fact at 0.0652: 83.82 → 81.32 (−3.0%). |
| 2 | low | comparability | `gdp_loss_bearers_consumption` / `country_gdp` | The GDP lost comes from the sheet's older vintage ($1,444.7bn, which implies 212.6M people at the sheet's $6,797). The GDP per person comes from the World Bank's current one ($7,074). Their ratio, 204.2M people, is 2.1% below Brazil's 2020 population (208.66M). | World Bank API: NY.GDP.MKTP.CD BRA 2020 = 1,476,107,231,310; SP.POP.TOTL = 208,660,842. | In our view, give `country_gdp` the World Bank's current value of 1,476,107,231,310 (NY.GDP.MKTP.CD, 2020), with `published` 1,444,733,260,000, so both come from one vintage. Optionally rename the row id to `gdp_loss_bearers_income`. Its label already says GDP per person. | +2.2% on income, about +0.6% on the result. |
| 3 | low | presentation | `story` | The story's second multiplier step names the government's money, the government's credit and the age discount. With resource shares on, it also carries `coalition_credit` and the cash share, and it names neither. | story.steps[5]. | Add "and, with credit by share of resources, the co-advocates' share" to that step's text. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@brazil.crash_cost_share_injury` | https://www.icict.fiocruz.br/sites/www.icict.fiocruz.br/files/IPEA%202015_relatorio_acidentes_transito.pdf | verified | Table 8: 5,632,631,496 / 12,298,320,541 = 0.4580. |
| `@brazil.crash_cost_share_pdo` | same | verified | Table 8: 2,305,213,306 / 12,298,320,541 = 0.1874. |
| `@brazil.crash_cost_share_fatal_other` | same | mismatch | 0.1174 multiplies the per-person lost output by 6,742 fatal crashes. The source supports 0.0652 (× 8,227 killed). See finding 1. |
| `road_traffic_injuries_economic_impact_share_of_gdp` (ours, explainer) | same, Table 10 | verified | R$37,121,553,629–42,844,092,055 for all highways in 2014: "giram em torno de R$ 40 bilhões por ano". |
| `@brazil.gdp_per_person_2020` | https://api.worldbank.org/v2/country/BRA/indicator/NY.GDP.PCAP.CD?format=json&date=2019:2021 | verified | 2020: 7,074.19. 2019: 9,029.83. 2021: 7,972.54. Last updated 2026-11-11. |
| `brazil_speed_coadvocate_spend` (anchor) | https://www.vitalstrategies.org/us240m-investment-in-road-safety-will-save-600000-lives-in-15-countries/ | verified | "Over the next six years, BIGRS will bolster road safety efforts in 15 countries and up to 30 cities around the world." |
| `income_years_per_daly` | docs/normalization.md, Decided 2026-10-31 item 4 | verified | Income at `ln(2) * $uov_per_ln_consumption / $uov_per_daly` DALYs per year of income. The row is its inverse. |

## Drivers
1. `mobiliser_share`: a shared judgment (14.0–279.4).
2. `win_years_counted`: a shared judgment (18.1–255.9).
3. `missing_data_discount`: shared (16.8–167.6).
4. `resource_shares`: a shared switch (83.8 → 14.6), now with the co-advocates' share.
5. `estimate_age_discount` (105.9–54.2) and `daly_per_child_death` (63.9–103.8), both shared. The model's own top driver is now B27 (72.4–105.4), an `estimate` with a range.

The income term is now 27% of the healthy years, down from 79% in round 2. The model's own ranges move the result from 71.1 to 110.3. What would most improve the model is finding 1, a one-number correction to a fact.

Peers: ×111 the median of ranked global-health models, down from ×393. The gap is the one traced in rounds 1 and 2: the reach, a country-wide law across Brazil's whole speeding burden against a $1M campaign. The model is `theoretical` and never ranked. No tuning toward a peer is proposed, and none of this belongs in the summary or the write-up.
