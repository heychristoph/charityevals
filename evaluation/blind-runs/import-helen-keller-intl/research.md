# Research log: Helen Keller Intl, The Life You Can Save (blind import)

Date: 2026-12-01.

## Access notes
- Bash curl/python to thelifeyoucansave.org and docs.google.com: blocked by the agent proxy (CONNECT 403). All web reads via WebFetch (a summarising fetcher). `.venv` absent in sandbox; sheet-dump.py not usable (no network from bash). Sheet read through Google's gviz JSON endpoint via WebFetch, which returns each cell's raw cached value ("v") at full precision; formulas are NOT available by any route, so every formula below is inferred from the cached values (each reproduces to <1e-9 relative, checked in scratch with python).
- Row numbers: from the sheet's CSV export (first tab), which keeps blank rows, so CSV line = sheet row.

## URLs read
1. https://www.thelifeyoucansave.org/evaluation-hub/helen-keller-intl/ (WebFetch). Last modified 2025-12-08 (page metadata), author Michelle Flynn. Links: main evaluation doc https://docs.google.com/document/d/1dLGZHLWmXvN4KETv6WlWOgrpb1WxLur5M5MfIN8DHGM ; quality of evidence form 1wi42mDXeWNodc_SY2ywu2kG1OtvYM3NztcTpZr69M9M ; organisational quality form 1x0gvRl-oaUm0vxC-pCi3jjBaDc2EeERFU3Fu6zxu1h0 ; CEA sheet https://docs.google.com/spreadsheets/d/1pmA742dA-ohl7Hu6xO8bnZIhktLEprRc . No cost-effectiveness figure on the page itself.
2. Sheet, htmlview via edit URL (WebFetch): tabs seen: main tab (no name shown), "data", "u5s". Main tab rows 1-16 summary table, 13 countries B..N.
3. Sheet CSV export (redirect to googleusercontent) — first tab, all rows 21-78 (labels, monitoring data, costs, detailed estimations).
4. gviz CSV sheet=data (same content as main tab; gviz may fall back to first tab) and sheet=u5s (under-five population by country, UN WPP 2024; note "Global prevalence of vitamine A defficiency is about 30%").
5. gviz JSON range A5:N16 and A58:O78 — raw values (full precision), used for every `expected`.
6. Main evaluation doc as txt export (googleusercontent redirect): "Nonprofit Evaluation: Helen Keller International" (title on Drive: "1 TLYCS HKI Nonprofit Evaluation (2025)"). Method: retrospective, HKI monitoring data, 13 countries, DALYs averted, mortality only, Imdad et al. 2022 12% all-cause mortality, LE at age 2.5, 3% discount; compares to GDP thresholds and $100 (Stenberg 2021). No single overall figure: per-country table only (Table 1, same as summary rows). Says "highly cost-effective in all countries". Text also says deaths averted were scaled by the share of under-five deaths attributable to VAD: the sheet does NOT do this (prevalence of VAD row 76 not used by any calculation).
   - BLIND INCIDENT (passive): the TLYCS doc's Question 8 quotes GiveWell figures for HKI (cost per life saved, cost per capsule/child) and links givewell.org pages. Not followed, not used anywhere in the model or write-up.
   - Other doc figures (not used in the model): HKI annual budget $116M (2023 AR), 2023 revenue $163.9M, 87 million capsules in 2024 across 13 countries; capsules donated.

## Sheet cells taken (main tab), columns B..N = Burkina Faso, Cameroon, Cote d'Ivoire, DR Congo, Guinea, Kenya, Madagascar, Mali, Niger, Nigeria, Mozambique, [M = Senegal in the detailed block], Sierra Leone, Tanzania
Summary block (rows 4-16) has 13 countries (no Senegal); detailed block rows 23-78 has 14 columns B..O with Senegal at M.
- Row 31: children reached S2 2023 (Madagascar "no support from Helen Keller"; Senegal no data, strike).
- Row 33 (= summary row 5): children reached S1 2024: 1316733, 6268341, 4275333, 10650495, 1901834, 3345489, 2933358, 2172619, 5438281, 5640455, 588380, [SN none], 415070, 455450.
- Row 51 (= summary row 13): total cost FY2024 (raw): 1250152.25, 6813005.85, 3805351.26, 4692205.81, 3348142.2, 2791779.25, 1113162.67, 2086670.98, 2533343.07, 3173445.8, 1578936.59, [SN 532,259 — no outcome counted], 364111.26, 683326.01.
- Row 66 (= summary row 6): reported under-five deaths (UNICEF): 55356, 63046, 65790, 306481, 45350, 59036, 63429, 83597, 119782, 768479, 75675, 23993, 89057.
- Row 67 (= summary row 7): under-five population (u5s tab, UN WPP 2024), raw: 3965834.725, 5119260.958333333, 5405955.925, 22226497.116666667, 2556226.35, 8285329.1, 5328957.108333333, 4831874.425, 5414959.183333334, 39351433.23333333, 6580812.35, 1360592.1, 12550745.158333333.
- Row 68 death rate = row66/row67 (inferred; reproduces).
- Row 69 deaths among children reached = row33 × row68.
- Row 70 deaths prevented = row69 × 0.06 (comment cell O61: "12% reduction in all causes of death"; row 74 label "(six months protection)" → 12% × 0.5).
- Row 72 LE at age 2.5 (raw): 61.6, 63.2556, 61.361, 65.45, 61.8776, 61.3331, 63.0282, 61.4384, 64.0619, 68.2, 62.9348, 63.3536, 64.85.
- Row 73 discounted at 3%: 27.9, 28.2, 27.9, 28.5, 28.0, 27.9, 28.2, 27.9, 28.3, 28.9, 28.1, 28.2, 28.4 (= round(annuity at 3%, 1); reproduces all 13).
- Row 74 DALYs = row70 × row73. Row 75 cost per DALY = row51/row74. Summary row 15 cost/DALY undiscounted = cost / (deaths prevented × LE at 2.5).
- Rows not on the bottom line, not modelled: 59 "Additional number of children reached" (S1 2024 coverage minus FY2023 coverage), 61-65 (U5MR per 1,000 / births; "expected total mortality" = reach × U5MR/births-in-thousands, unused), 71 LE at birth, 76 VAD prevalence + sources, 78 GDP per capita PPP (threshold comparison only).

## Further sources
- https://helenkellerintl.org/wp-content/uploads/2025/02/HKI-Financial-Statements-FY24.pdf (WebFetch): FY ended 30 June 2024, program services $104,606,829: US Vision $3,495,368; Nutrition incl. Vitamin A $57,771,868; International Eye Health $820,207; NTDs $22,039,661; in-kind medicines (Mectizan) $20,479,725; M&G $15,715,300; fundraising $3,826,924; total $124,149,053 (pp. 4, 6, note 2 p. 10). Used for charities/helen-keller-intl.json spending and lines (VAS line = sheet row 51 incl. Senegal $532,259 = $34,765,892; other nutrition = remainder).
- https://supply.unicef.org/s1583010.html (WebFetch): Retinol 200,000IU soft gel caps, pack of 100, indicative price 3.31 USD → $0.0331 a capsule (capsule_price).
- Drive file page https://drive.google.com/file/d/1pmA742dA-ohl7Hu6xO8bnZIhktLEprRc/view: file name "4 TLYCS HKI - Cost effectiveness analysis"; no dates. source.published set to 2025-12-08 (hub page last modified).
- Web search "Helen Keller Intl audited financial statements 2024 ..." returned givewell.org pages and files.givewell.org HKI files among results: not opened, not used (blind rule; logged).
- Consensus search (allowed by coordinator mid-run; one call with large output went to a file outside the sandbox and was NOT read; a second call with page_size 5): Imdad 2017 Cochrane (RR 0.88, 0.83-0.93 fixed; 0.76 random), Mayo-Wilson 2011 BMJ (24%), Awasthi 2013 DEVTA (mortality ratio 0.96, 0.89-1.03), Bjelakovic 2024 BMJ Open (individually randomised RR 0.96 in children), Imdad 2011. Used: range on vas_mortality_reduction (review's 95% CI 7-17%, interval 0.95) and the write-up's uncertainty bullet (DEVTA).

## Results (final)
- Evaluator view: $29.96 per DALY over 13 countries (33.4 DALYs per $1,000); per country $12.40 (Niger) to $138.41 (Mozambique), as the sheet.
- Our view: 105.7 years of healthy life per $1,000; page range 57.7–199.3; joint low–high printed 132.4–219.0 (engine quirk, see audit #7); with shared assumptions at defaults 23.7–149.7.
- 91/91 expected reproduce. Preflight passes (lows: generated files).
- Audit: self-audit (no Agent tool; coordinator approved), audits/audit-r1.md; added effect_today_adj ×1 after it.
