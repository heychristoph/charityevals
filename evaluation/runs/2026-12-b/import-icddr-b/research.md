# Research log: import of HLI's icddr,b (Reach Up, Bangladesh) CEA — blind backtest 2026-12-b

Retrieved 2026-12-01.

## Sources read

1. HLI report page — https://www.happierlivesinstitute.org/report/does-improving-parenting-practices-in-childhood-lead-to-happier-adults/
   - Date: November 27, 2024. Authors McGuire, Stewart, Dupret, Dwyer, Plant.
   - Update box: "Reach Up's ICDDR,B programme ... could be cost-effective (50 WELLBYs per $1,000 donated). However, there is currently no available option to directly fund this programme. Therefore, we cannot currently recommend it."
   - Summary: 0.23 SDs on depression lasting 32 years; naive 14.5 WELLBYs individual + 7 spillover = ~22; discount 77% → 5 WELLBYs; $98 per child; 50 WBp1k; "around 7 times more cost-effective than GiveDirectly ... 7.55 WBp1k".
2. HLI report PDF — https://www.happierlivesinstitute.org/wp-content/uploads/2025/11/HLI-Does-improving-parenting-practices-in-childhood-lead-to-happier-adults.pdf (uploaded 2025-11; text still says 50 WBp1k, 50/50 weights)
   - Table 5 (p.16): LR effect LMICs 0.28 (RCTs = 2, n = 426, 12–30 y), weight 0.5; HICs 0.17 (4 interventions, n = 2,502, 10–35 y), weight 0.5; weighted average 0.23.
   - §3.1.4 (p.11): LMIC meta-analytic effect 0.28 (95% CI −0.36, 0.92), ~20 years, n.s.
   - §3.2.1 (p.15): HIC combined 0.17, p < 0.05.
   - §3.3 (p.16–17): duration 32 years from HIC meta-regression trend; flat trajectory; SD-year → WELLBY factor 2; 0.23 × 32 × 2.0 = 14.54.
   - §3.4 (p.18): 16% spillover (psychotherapy report); Bangladesh household 3.98 (UNPD trend extrapolated to 2024); (3.98−1) × 16% × 14.54 = 6.94; total 21.48.
   - §3.5 Table 6 (p.19): 0.23, 32.30, 2.00, 14.54, 16%, 2.3, 2.98, 6.94, 21.48, Reach-Up adj 0.45, general replicability 0.51, total 0.23, 4.93, $98.34, 50.12 WBp1k, GiveDirectly 8.17 WBp1k, 6.14× GiveDirectly.
   - §4.1 (p.21–22) cost: Hossain et al. (2024): RCT costs $156 (group, Mehrin et al. 2021, n = 715) and $136 (home visit, Hossain et al. 2022, n = 599); at scale (416,000 children) $44 and $47. Log interpolation, Table 7; icddr,b ~14,000 treated per year → $98.34. "4.93 * (1000/98.34) = 50 WBp1k".
   - Funding gap (p.23): ~$5 million over three years (HLI's guess).
   - Footnote 28 (p.20): icddr,b $78 million expenses in 2022, $68 million restricted.
   - §5: evidence quality low; depth low (~80–90 hours).
3. HLI sheet linked from the PDF (p.22 "IRC funds" link, p.31 "Tables and CEA!B39"): https://docs.google.com/spreadsheets/d/1M3dyz40jQP3KDa-GsopFwQcuim1aOimIqKqfkhfELo4 (xlsx export, all tabs dumped to scratch/src/dump.jsonl)
   - Tabs: CEA, PLH CEA, PLH Violence, Inputs, Individual effect size, LMIC LR effects, HIC LR effects, Costs (log interpolation), Costs, Tables and CEA, Tables (Ben), IRC funds, Reach up, Search_log, Pederson2019, Parenting orgs, Sheet18.
   - CEA tab (live): B3 = Inputs!B2 = 'Individual effect size'!D4 = 0.2525 (weights now 0.75 LMIC / 0.25 HIC in E2:E3), B4 = 32.30487805 (= 0.5298 / 0.0164, Inputs!B3), B5 = 2, B6 = 16.31, B8 = 0.16, B10 = 3 (Inputs!B5 household 4), B12 = 24.14, B14 = 0.45, B15 = 0.51, B16 = 0.2295, B17 = 5.54, B19 = 'Costs (log interpolation)'!D12 = 98.34009805, B21 = 56.35 WBp1k, B22 = 8.17, B23 = 6.90.
   - **The live sheet has drifted from the report.** The shared "Individual effect size" tab now weights LMIC 0.75 / HIC 0.25 and the "Inputs" tab has household 4, while the report (text and Table 5/6) says 50/50 and 3.98. The sheet also holds a later "PLH CEA" tab (Parenting for Lifelong Health, "PLH-HLI requested information", 2024 data, GiveDirectly 7.55), work begun after the report (the report's update box says HLI hopes to evaluate PLH). So the live CEA tab (56.35) is unpublished, in-progress work; it is not imported. The evaluator view reproduces the report's Table 6 chain with the sheet's formulas.
   - 'Tables and CEA' tab: D2 0.28, D3 0.17, E2 0.5, E3 0.5, D4 = AVERAGE.WEIGHTED = 0.225 (the report's "0.23"); B13 household 3.98; B14 spillover 0.16 (this tab uses 2.17 and 'Reach up'!E7 = 0.4533; the report and CEA tab use 2 and a typed 0.45).
   - 'Costs (log interpolation)': B2 = average(715,599) = 657; D2 = AVERAGE(156,136) = 146; B11 = 416000; D11 = AVERAGE(44,47) = 45.5; B12 = 14000; D12 = D2 − ((log B12 − log B2)/(log B11 − log B2)) × (D2 − D11) = 98.34009805. Agrees with report Table 7.
   - 'Reach up'!E7 = AVERAGE(0.39/0.5, 0.29/0.67, 0.05/0.34) = 0.4533 (Reach-Up replication ratio; the report rounds to 0.45 and the CEA tab types 0.45).
   - 'HIC LR effects' / 'LMIC LR effects': study-level data; 0.5298 and 0.0164 are the HIC meta-regression intercept and slope (decay per year), typed in Inputs!B3.
4. Second sheet linked from PDF p.20: https://docs.google.com/spreadsheets/d/1-kkcLV5TnqyyDcO8kZJguhaDpb6cVi_Fb54rcFMfWGY — **HTTP 401, not accessible** (private). Linked near the list of large NGOs; not part of the CEA chain.
5. Google Doc (memo on funding large NGOs) https://docs.google.com/document/d/1fP_BSHpt5aAGMMfktftWmiky93PuHY-M42juHjHziIk — not read (not part of the CEA).
6. icddr,b site https://www.icddrb.org/ and its 2022 accounts URL from the PDF: the site serves a JavaScript shell to curl (no content). Web search "icddr,b auditor's report and financial statements 2024" → https://www.icddrb.org/about-us/reports/financial-reports (read via web-fetch subagent; see below).

## Reconstruction of the report's chain (evaluator view)

0.5 × 0.28 + 0.5 × 0.17 = 0.225 SD; × 32.30487805 y × 2 = 14.53719512 WELLBYs; × 0.16 = 2.32595122 per other member; × 2.98 = 6.93133463; total 21.46852976; × 0.45 × 0.51 (0.2295) = 4.92702758; ÷ $98.34009805 × 1000 = **50.1019 WBp1k**. Report: 50.12 (Table 6; it rounds intermediate figures: 2.33 × 2.98 = 6.94, 14.54 + 6.94 = 21.48, 21.48 × 0.2295 = 4.93), headline 50. Difference 0.04%: rounding only.

## Not used / incidents

- No other evaluator's figure for icddr,b was seen.
- GiveDirectly benchmark (8.17 in Table 6, 7.55 in the summary) and the 6.14× multiple: not modelled (a benchmark comparison, not part of the estimate; the site never states results as multiples of cash).
- Web-fetch subagent on https://www.icddrb.org/about-us/reports/financial-reports (and ?start=10): page content is JavaScript-loaded, only 'icddr,b' returned; no accounts PDF reachable. Charity spending/lines not set (never guess a figure).

## Added after audit round 1

- icddr,b Annual Report 2024, http://dspace.icddrb.org/jspui/bitstream/123456789/11894/2/icddrb_Annual_Report_2024.pdf (found by the round-1 auditor; downloaded with curl, text in scratch/acc2/ar.txt). Finance pp. 51–52: revenue USD 77.7m (restricted grants 66.2m, 86%); expenditure USD 73.2m: programme costs 81.8%, management and administration 9.2%, laboratory 4.5%, hospital 4.5%. → charity spending 66,465,600 (90.8%); lines research 58,500,839 (59,877,600 less Reach Up), hospitals 3,294,000, laboratories 3,294,000, Reach Up 1,376,761 (HLI's 14,000 × $98.34; accounts don't split it).
- Hossain et al. 2025, Lancet Reg Health SE Asia, doi 10.1016/j.lansea.2025.100564 (Consensus search, abstract and excerpts): trial costs $156 group, $136 pair (2022 USD, provider perspective incl. government clinic staff); "Under potential scale up scenarios, the economic cost per child could reduce substantially to US$ 61 and US$ 77 for group and pair interventions"; 12 months of intervention per participant. HLI's $44/$47 is the scenario excluding programme and facility costs (auditor's reading of the full text). → our view uses 61/77, HLI's in `published`.
- Hamadani et al. 2019, Lancet Glob Health (Consensus): pair sessions fortnightly in government community clinics run by health workers, not home visits.
