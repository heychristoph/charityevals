# Audit: aclu-charityevals, round 3 (scoped verification)
Result: 2.891e-6 daly/$ = 0.002891 years of healthy life per 1,000 dollars (range 0.000717–0.01235, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.952 (×0.0030). Verdict: pass.
Model-sha: 58c523b30249305a4103da32285a840adb8fdece9c0e27b788c10edb52d971ed
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2: the ACLU Foundation, fiscal year to 31 March 2025, costs $246.0M, in the same eight branches. Civil liberties is now about 12% of the result at the defaults (0.000345; with `civ_answer_change_share` at 0 the result is 0.002546), and Texas SB 4 is about 8%.
Preflight: pass. I re-ran it on 49a35242 and got the same result as the given output: no blocking lines, and the two lows for stale generated files. `scripts/story.ts aclu-charityevals --check`: the story holds. `scripts/check.ts`: the ACLU line only, with nothing flagged.
Previous round (round 2's mediums; lows aren't re-opened):
- Finding 1 (medium, the SB 4 credit): **resolved**. `imm2_attribution_share_shared` is now 0.15 (0.05 to 0.35), and its explainer is the text the round-2 fix asked for. `imm2_people`'s explainer and the write-up bullet now name the consolidated case, the ACLU's three clients, the Justice Department's suit carrying the injunction, the en banc vacatur for lack of standing and the new class action. I checked both events myself. The Texas Tribune of 24 April 2026 reports "in a 10-7 decision, that plaintiffs Las Americas Immigrant Advocacy Center, American Gateways and El Paso County could not pursue a lawsuit". The ACLU press release "ACLU, Partners File New Lawsuit Challenging S.B. 4" and the Texas Tribune and TPR of 4 May 2026 report the class action. Together with finding 2's change the effect is −17% (0.003468 → 0.002891 at the old values).
- Finding 2 (medium, `imm2_removal_rate`'s anchor): **resolved**. The value is 0.2% (0.05% to 1%), and the explainer cites AP's "nearly 10,000" trespass arrests from July 2021 to December 2023, about 4,000 a year (verified in round 2). 0.2% × 2.1M = 4,200 a year, which matches the anchor. The explainer also says crossings fell from mid-2024.
- Finding 3 (medium, Medicaid's external transfer): **resolved**. `bc_medicaid_external_share` is 0.6 (0.4 to 0.7), citing FHL 2019. `bc_net_uov_per_child_year` uses exactly the formula from the round-2 fix. `bc_public_payer_uov_per_dollar` / `@public_funds.mcpf` values the relief at the federal taxpayers' consumption without the cost of funds, and the explainer says so. The effect is +25% (0.002307 with the share at 0 → 0.002891).
- Finding 4 (medium, `civ_freedom_gain` without a reference class): **resolved**.
  - `civ_freedom_gain` is now a formula: `civ_people_covered × civ_answer_change_share / us_population`. People covered = (Detroit 645,705 + Arkansas 3,011,524) × (1 + 2 judged), about 10.97M. Both counts are verified.
  - The answer-change share is a ranged judgment of 0.3% (0.03% to 3%). It is anchored on the US freedom share's yearly movement as a ceiling. That gives 32,900 people, 9.7e-5 of the US, close to the old 1e-4, so the result barely moves.
  - I tried to get the anchor's figures myself. The yearly Table 2.1 panel isn't public: the S3 links of 2023 and 2024 return 403, and the WHR data page says further Gallup data is by request or subscription. The Figure 2.1 files are public and carry the 3-year averages. For the US, WHR20 gives 0.8426 (2017–19), WHR21 0.8370 (2018–20) and WHR23 0.8005 (2020–22). That is about 0.6 to 1.8 points a year in the 3-year average, which implies single years moving about 2 to 4 points. So "a few points" is right.
  - The modelled national gain is 0.01 points, about 1/200 to 1/400 of one year's movement from every cause. The high end (3%, 0.1 points) still stays under the ceiling. A ceiling two orders of magnitude above the best guess doesn't pin the value. Still, the judgment now has a named reference class, and the wide range is real uncertainty, not an arbitrary ±.
  - The explainer should give the figures (low 1).

New high or medium from these changes: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `civ_answer_change_share` | The anchor names the WHR series but gives no figure. The 3-year averages can be downloaded (Figure 2.1 data), even though the yearly panel can't. | WHR20_Data_Figure_2.1.xls, US "Freedom to make life choices" 0.8426; WHR21 0.8370; WHR23 0.8005 | Add: "The US share satisfied with their freedom, as a 3-year average, was 84.3% for 2017–19, 83.7% for 2018–20 and 80.0% for 2020–22 (World Happiness Report Figure 2.1 data, 2020, 2021 and 2023), so single years move a few points from every cause together. The wins here make about 33,000 people newly satisfied, 0.01 points nationally." Add the WHR20/21/23 Figure 2.1 data links as the source (https://files.worldhappiness.report/WHR20_Data_Figure_2.1.xls and others). | none |
| 2 | low | source | `civ_people_arkansas` | Arkansas is counted at the 2020 Census (3,011,524) and Detroit at the July 2024 estimate. They should be the same year. | Census NST-EST2024-POP: ".Arkansas … 3088354" (July 1, 2024) | Set 3,088,354 and cite https://www2.census.gov/programs-surveys/popest/tables/2020-2024/state/totals/NST-EST2024-POP.xlsx, the Arkansas row, July 1, 2024. | about +0.3% |
| 3 | low | presentation | write-up "What drives the result" | It names the state removal rate, the civil-liberties share and the years a person stays. After this round's changes, the own judgments that swing most are `civ_answer_change_share` (0.00258–0.0060), `bc_attribution_share_shared` (0.00226–0.00373), `bc_cost_year_share` (0.00240–0.00394) and `imm2_removal_rate` (0.00272–0.00381). `imm2_years_stayed` swings only 0.00275–0.00318. | audit-model tornado; scratch runs at each end | "Of the model's own judgments, the share of people a civil-liberties win makes secure in their freedom, the ACLU's share of the birthright case and of its months, and the share of Texans the state would have removed matter most." | none |
| 4 | low | presentation | `imm2_people` explainer; write-up SB 4 bullet | The story stops at the new class action. On 14 May 2026 the court certified a provisional class and preliminarily enjoined four of SB 4's provisions in LML v. Martin. Reports say the illegal-entry provision stayed in effect. | ACLU case page "LML v. Martin" (order of 14 May 2026, assets.aclu.org/live/uploads/2026/05/2026.05.14.d-ORDER.pdf) | Add: "a court blocked four of its provisions again on 14 May 2026 (LML v. Martin)". | none |
| 5 | low | source | `civ_people_detroit` | The source page says "row 26". That is Detroit's rank; it sits on spreadsheet row 30. | SUB-IP-EST2024-ANNRNK.xlsx | Set `page` to "rank 26 (sheet row 30), Detroit city, Michigan, July 1, 2024". | none |
| 6 | low | presentation | generated files | The preflight lows: the simulation and usage summaries are stale. | Preflight output | Run `npx tsx scripts/summaries.ts`. | none |

Checked, not findings:
- Round 2's lows 5–8 are applied: the `imm2_years_stayed` wording, the drivers sentence (now stale again, low 3), `rep_abortions` 3,994 residents, and PPI's re-stamp line ("against ed930f91").
- `bc_medicaid_external_share` and `bc_medicaid_value_per_dollar` don't overlap. In FHL, recipients' 0.2–0.4 plus the 0.6 external transfer covers the dollar, apart from the extra care.
- `civ_wellbys` = us_population × coef × covered × share / us_population: the population cancels, so it counts only the people whose answer changes, for the shared years counted.
- `civ_other_wins_multiple` is a ranged judgment (0.5 to 5) and names the wins behind it. At either end the result is 0.00272–0.00324.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `civ_people_detroit` | https://www2.census.gov/programs-surveys/popest/tables/2020-2024/cities/totals/SUB-IP-EST2024-ANNRNK.xlsx | verified | "26, Detroit city, Michigan, 639471, 638367, 634939, 634702, 638914, 645705": July 1, 2024 (low 5 for the row reference) |
| `civ_people_arkansas` | https://www2.census.gov/programs-surveys/decennial/2020/data/apportionment/apportionment-2020-table02.pdf | verified | "Arkansas 3,011,524" (2020; low 2) |
| `civ_people_*` (the wins) | https://assets.aclu.org/live/uploads/2024/12/ACLU2024_FullAnnualReport_FNLHIRes_spds.pdf | verified | "groundbreaking settlement with the Detroit Police Department … constraining law enforcement's use of facial recognition technology"; "Arkansas's Act 372 would dramatically change the way children think, learn, and grow … librarians … would be prosecuted" |
| `civ_answer_change_share` (anchor) | https://files.worldhappiness.report/WHR20_Data_Figure_2.1.xls, WHR21_…, WHR23_… | verified (figures not in the model) | US freedom 3-year averages 0.8426, 0.8370, 0.8005. The panel (DataForTable2.1) returns 403 (low 1) |
| `imm2_attribution_share_shared` (case facts) | https://www.texastribune.org/2026/04/24/texas-immigration-law-sb-4-5th-circuit-court-of-appeals-ruling/ | verified | "in a 10-7 decision, that plaintiffs Las Americas Immigrant Advocacy Center, American Gateways and El Paso County could not pursue a lawsuit"; lacked standing |
| `imm2_people` (class action) | https://www.aclu.org/press-releases/aclu-partners-file-new-lawsuit-challenging-s-b-4-texas-deportation-scheme; https://www.texastribune.org/2026/05/04/texas-senate-bill-4-lawsuit/ | verified | New class action filed 4 May 2026 by the ACLU, the ACLU of Texas and TCRP; injunction of 14 May 2026 (low 4) |
| `imm2_removal_rate` (anchor) | https://www.pbs.org/newshour/politics/texas-has-arrested-thousands-on-trespassing-charges-at-the-border-but-crossings-remain-high | verified (round 2) | "Nearly 10,000 migrants", July 2021 to December 2023 |
| `bc_medicaid_external_share` | https://users.nber.org/~luttmer/valueofmedicaid_paper.pdf | verified (round 2) | "60% of Medicaid's gross expenditures … are a transfer to these external parties" |
| `rep_abortions` | https://lozierinstitute.org/abortion-reporting-utah-2024/ | verified (round 2) | "3,994 were performed on residents" |

## Drivers
1. `$win_years_counted` (shared judgment): 0.00065–0.0162.
2. `$mobiliser_share` (shared judgment): 0.00048–0.0096.
3. `$missing_data_discount` (shared judgment): 0.00058–0.0058. Every branch is thin, which is correct.
4. `@next_dollar.aclu` (estimate, sourced in round 1): 0.0011–0.0065.
5. `$uov_per_daly` (shared judgment): 0.0055–0.0020.

The largest own judgment is `civ_answer_change_share` (6th, 0.00258–0.0060). Its reference class is now the WHR yearly movement as a ceiling. Next come `bc_attribution_share_shared` and `bc_cost_year_share`. What would most improve the model:
- A direct count of the people each civil-liberties win touches: Detroit's facial-recognition searches a year, and the titles and readers Act 372 would have restricted. That would anchor the best guess of the 0.3%, not only its ceiling.
- The figures in the explainer (low 1).

The page range is 0.00072–0.0124. The joint range of the model's own ranges is 0.00065–0.070, narrower at the top than in round 2 (0.082), because the SB 4 ranges were narrowed. That is real uncertainty.

Peers: ×0.0030 of the global-health median, below a tenth, as in rounds 1 and 2. The gap comes from the shared field figures and the mobiliser's share. Noted here only, never in site text.

Sanity check: the page has nothing odd for a donor. The SB 4 story now matches the court record. Civil liberties, at 33% of cost and 12% of the result, follows from the rows.
