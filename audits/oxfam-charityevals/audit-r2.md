# Audit: oxfam-charityevals, round 2
Result: 2.578e-4 daly/$ = 0.258 years of healthy life per 1,000 dollars (range 0.133–0.654, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.283). Verdict: pass.
Model-sha: 40e51d0cc593fed8fab83826d474b59bb10b8158693b8ca090297252c03cf831
Rules: 0.5.1
Scope: unchanged from round 1. This is Oxfam GB's humanitarian line for the year to 31 March 2025, now £99.8m of its own: £124.0m less the £24.2m of food the World Food Programme (WFP) donated. charities/oxfam.json humanitarian `dollars` 127,444,600 = £99.8m × 1.277 and `spending.programme` 274,299,600 = £214.8m × 1.277 both match. The overhead ratio is 1.142: (£269.5m − £24.2m) over (£239.0m − £24.2m).
Preflight: pass (one low: generated/distributions.json out of date). audit-model: no lint findings.
Previous round: #1 high resolved; #2 high resolved; #3 medium resolved; #4 medium resolved; #5 medium resolved; #6 medium resolved; #7 medium resolved. The round-1 lows #8–#10 were also acted on (protection and shelter have their own terms, WASH years are a rehabilitation/flow mix, and an affiliate-grants note is in `people_reached`).

Scoped verification of each change:

- **#1 (WFP food)**: resolved.
  - The food is out of `program_spend`, `total_expenses` and `program_expenses` (via the new shared fact `@oxfam.donated_food_gbp_2024`, which I verified against note 3b).
  - `fod_resource_share` = own cost with overhead ÷ (that + WFP food × (1 + `wfp_logistics_ratio`)) = 0.579.
  - Food goods take `fod_resource_share × goods_attribution_share` (0.95), giving 0.550. Food deaths take `fod_resource_share × attribution_share_shared` (0.85), giving 0.492. The cash branch's goods take 0.95.
  - Delivered value is own goods plus the WFP food × `@aid_value.inkind_food_vs_cash`.
  - The explainers and the write-up are restated, and the charity record is updated.
- **#2 (Ukraine consumption)**: resolved. `ukr_consumption` = NA × `@survey_consumption.survey_to_na_ukr` × the war-affected share = $1,397.
- **#3 (Middle East consumption)**: resolved.
  - `me_consumption` = avg(`@lebanon.consumption_per_person_2024`, `@survey_consumption.egy_na_consumption_per_person_2024`) × `survey_to_na_world_median` × a ranged recipients' share of 0.4 (0.2–0.7), anchored on the 2023 vulnerability assessment of Syrian refugees in Lebanon (VASyR). That gives $1,184 in market dollars, the same units as `oth_value_per_person`.
  - The DRC share stays at $700 PPP.
  - The same split is used in the shelter term.
- **#4 (food reach and duration)**: resolved.
  - `fod_people` = delivered value ÷ (`fod_ration_value_per_day` $0.35 × `years_exposed` × 365) ≈ 939k. Value per person, people and deaths averted now scale together, so `years_exposed` cancels out of the food branch (checked).
  - The WFP part alone gives about $30.9m ÷ $0.35 ÷ 182 days ≈ 485k people. That is consistent with the three WFP projects' own targets in IATI: SDXB83 219,252, SDXB84 81,935 and SDXB85 329,946, in overlapping Jonglei counties.
- **#5 (counterfactual anchor)**: resolved. The anchor is corrected to 72% ($1,289m of $1,789m, FTS plan 1157) and the best guess re-judged to 0.55 (0.3–0.8).
- **#6 (share of excess deaths averted)**: resolved.
  - The judgment is now 10% (3–25%), anchored on two quantified sources. Haileselassie et al. 2024 (starvation 49.3% of verified deaths in Tigray) is verified.
  - The second anchor is Renzaho 2006 (Lesotho, 0.68 against 1.42 per 10,000 a day). The paper exists (Crossref: Australasian Journal of Paramedicine 4(4), doi 10.33151/ajp.4.4.395), but its text was unreachable (403), so the numbers are unchecked. It is a secondary anchor (low #3).
- **#7 (death ages)**: resolved. `share_under5`, `share_5_14_of_over5` and `share_15_49_of_over15` read `@death_ages.diarrhoea_ssa_*`, named as a stand-in.

Branch shares of the adjusted result (my computation): WASH 49%, food value 28%, cash/shelter 11%, food deaths 6%, protection 1%, illness 1%.

The rise from 0.178 to 0.258 comes from three changes:
- the WFP food leaving the cost (+9%);
- the WASH rehabilitation mix (`wsh_years_pv` 1.81 from 1);
- the higher share of excess deaths averted.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `fod_share` | The anchor seems to count the donated food twice. It reads the WFP projects' $41.8m in IATI as "about £33m, a third of" Oxfam GB's own £99.8m. But that IATI expenditure looks like it includes the in-kind food (£24.2m ≈ $30.9m). SDXB83 alone spent $27.5m in the year on 219k targeted people ($126 a head), and its incoming funds equal its expenditure. So Oxfam GB's own cash on the three projects is about $11m, not $42m. A 38% food share of own spending (£37.9m) keeps the pre-fix £62m less the food, and is likely high. | d-portal SDXB83 transactions (E = IF each quarter: 13.86 + 6.12 + 5.60 + 1.95 $m) and activity description ("In-Kind" general food distribution, 219,252 people); SDXB84 81,935; SDXB85 329,946; note 3b £24.2m. | Set `fod_share` best 0.2 (0.12–0.35). Restate the anchor: "the three WFP projects' $41.8m in IATI includes about $30.9m of WFP's in-kind food, leaving about $11m of Oxfam GB's own delivery cost, plus food security and cash for food in Yemen, Syria, Kenya and the DRC". | 0.2: −8% (0.258 → 0.237); 0.15: −10% |
| 2 | low | sensitivity | `wfp_logistics_ratio` | The 30% (15–60%) names WFP's cost categories but no number. Oxfam GB's accounting policy may also value donated goods at a fair value that already includes delivery to it. | Row explainer; AR accounting policies (donated goods). | Anchor it on WFP South Sudan's annual country report: transfer costs and implementation and associated costs against the commodity value of in-kind food. Check the AR's donated-goods policy: if fair value is the delivered price, drop the landside part. | 0: +3.9%; 0.6: −3.2% |
| 3 | low | source | `share_excess_averted` | The Renzaho (2006) numbers are unchecked: the paper's page returned 403. | doi.org/10.33151/ajp.4.4.395 (403); Crossref confirms the title and journal. | Quote the abstract's rates in a `source` entry, or archive a copy. | none |
| 4 | low | presentation | generated/distributions.json | The simulation is out of date (preflight). | Preflight low line. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @oxfam.donated_food_gbp_2024 (new fact) | https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf | verified | note 3b p. 76: "Humanitarian includes £24.2m ... donated goods distributed" (round 1) |
| charities/oxfam.json humanitarian, spending.programme | same | verified | (124.0 − 24.2) × 1.277 = 127.4446m; (239.0 − 24.2) × 1.277 = 274.2996m |
| share_excess_averted (Haileselassie et al. 2024) | https://doi.org/10.1186/s12889-024-20932-9 (via Europe PMC) | verified | "Starvation was the predominant cause of death across all ages (49.3%, n = 1329)." |
| share_excess_averted (Renzaho 2006) | https://doi.org/10.33151/ajp.4.4.395 | unreachable | 403; title and journal confirmed on Crossref (low #3) |
| fod_counterfactual_adj | https://api.hpc.tools/v1/public/fts/flow?planId=1157&groupby=plan | verified | 1,289,311,491 / 1,788,817,122 = 72% (round 1) |
| fod_share, fod_people check | https://d-portal.org/q.xml?aid=GB-CHC-202918-SDXB83 (also SDXB84, SDXB85) | verified / see low #1 | targets 219,252; 81,935; 329,946; budgets $21.5m, $6.9m, $23.0m; the year's expenditure equals incoming funds |
| ukr_consumption, me_consumption | facts/ukraine.json, lebanon.json, survey_consumption.json | shared | market US$ for all three, matching `oth_value_per_person` |
| fod_ration_value_per_day | none (judgment) | judgment | $0.35 anchored on a general ration's market value and South Sudan's cut rations; the implied WFP reach fits the projects' targets |

## Drivers
1. `$missing_data_discount` (shared slider): all branches thin, correctly.
2. `$uov_per_daly` (shared).
3. `@water.time_saved_consumption_share` (shared judgment).
4. `@humanitarian_response.wash_crisis_diarrhoea_death_reduction` and `wash_crisis_diarrhoea_deaths_per_person_year` (shared).
5. `wsh_evidence_adj` and `wsh_rehab_share` (judgments, the latter anchored on the IATI WASH activities).

The model would improve most with Oxfam GB's split of the line and of the 8.05m people by sector, and with the WFP projects' reported (not targeted) beneficiaries.

Peers: 0.258 is ×0.28 the cause median, inside the 10× band, among the same-template relief models (World Vision 0.237, CARE 0.291). Sanity check: the page shows 0.26 (0.13–0.65), with no draws at or below zero. Nothing odd once low #1 is weighed.
