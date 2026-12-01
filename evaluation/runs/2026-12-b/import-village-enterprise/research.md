# Research log: import-village-enterprise (TLYCS, Village Enterprise), 2026-12-01

## Source
- https://www.thelifeyoucansave.org/evaluation-hub/village-enterprise/ (HTTP 200). Links four docs:
  - Main evaluation document: https://docs.google.com/document/d/1TKhopQELH-qk3c8lyW5mklCjusHcayBY8x-nVGmVJdo/edit (exported as txt)
  - Quality of evidence form (dated 3 July 2025): https://docs.google.com/document/d/1r3EKs-pGFj6TuZj9adg0XE-lWNOjnnYLDqxJqHlamxA/edit
  - Organizational quality form (dated 4 July 2025): https://docs.google.com/document/d/1ik6YQUIuL7qVqFsVwZOOgG0A1E4c1rwIqQAzVXPXf_g/edit
  - CEA sheet: https://docs.google.com/spreadsheets/d/1KsmFMUQRBhcE0XhQHWJ7b11XSmVu48bsj187IArGSkA/edit (xlsx export, one tab 'ROI', A1:E35)
- Sheet dump: scratch/dump.jsonl. Every cell of tab ROI read (rows 1-35, cols A-E). No cell comments. xlsx export metadata gives no creation date (openpyxl stamps today).

## Sheet ROI (cells read, all taken)
- B5:D5 year 2024; B6:D6 Kenya, Rwanda, Uganda; B7:D7 "Poverty graduation"; B15:D15 "July 2023 to June 2024"; B16:D16 12 months.
- B12:D12 target population 5246 / 2734 / 8045 (not used by any formula).
- B13:D13 reached 3747 / 2539 / 5379.
- B14:D14 gender share 0.93 / 0.75 / 0.79 (descriptive).
- B18:D18 HH consumption increase =188.4*6.2 (1168.08), =66*4.5 (297), =259*5.8 (1502.2). E18 comment: no control group, pre/post M&E, cannot fully attribute.
- B19:D19 asset increase 667.42 / 137 / 576. B20:D20 savings increase 107.37 / 88 / 94.
- B22:D22 baseline HH consumption =173.8*6.2 (1077.56), =282.38*4.5 (1270.71), =217.6*5.8 (1262.08).
- B23:D23 baseline assets 419.5 / 225.04 / 387.73. B24:D24 baseline savings 6.21 / 32.57 / 11.64.
- B26:D26 endline HH consumption =362.3*6.2 (2246.26), =348.81*4.5 (1569.645), =476.14*5.8 (2761.612).
- B27:D27 endline assets 1086.92 / 361.98 / 963.56. B28:D28 endline savings 113.58 / 120.92 / 105.87.
- B30:D30 capital 65594.82 / 42231.24 / 71785.93. B31:D31 recurrent 1599656.85 / 471528.49 / 980808.27.
- B32:D32 total =B30+B31 (1665251.67 / 513759.73 / 1052594.2).
- B34:D34 ROI =(B18*B13+B19+B20)/B32 → 2.628774154 / 1.468211609 / 7.677226228.
- B35 average ROI =AVERAGE(B34:D34) → 3.924737331 (bottom line; write-up: "3.9x ROI").
- Note: B34's numerator adds ONE household's asset and savings increase to the consumption gain of ALL households (assets/savings not × reached). Reproduced as is.
- Note: per-person increases typed (188.4, 66, 259) differ slightly from endline − baseline (188.5, 66.43, 258.54).

## Main evaluation document (CEA section, Q8)
- "yielded on average a 3.9x ROI after 12 months in 2024"; no control group; IDinsight RCT (2022) DIB → ~5.3x lifetime income, 10% discount.
- Data: consumption increase "assumed to continue annually for five years"; assets and savings one year only. (The sheet counts one year of consumption only: discrepancy.)
- Costs: "includes all relevant operating expenditures ... staff, logistics, training, and seed capital ... CAPEX not directly included" (the sheet adds capital items row 30: discrepancy).
- No discounting. Non-economic benefits not counted. Baseline wellbeing not weighted.
- Gallardo et al. 2022 as quoted by TLYCS: consumption +6.3%, net assets +5.8% vs control (Kenya 7.3%, 8.5%); monthly HH consumption +US$9.90, assets +US$40.50.
- Budget: FY24 expenses $16,693,721 (audited); FY24 18,034 businesses, 47,185 entrepreneurs trained, 312,260 lives impacted.

## IDinsight DIB evaluation (Gallardo et al. 2022)
- https://www.idinsight.org/wp-content/uploads/2022/03/FinalReport-Village-Enterprise.pdf (HTTP 200, pdftotext)
- p. ii/18: consumption ITT +9.9 USD/month (6.3%) pooled; Kenya +15.2 USD (7.3%); Uganda +3.9 USD (3.6%). Net assets +40.5 USD (5.8%); Kenya +60.9 (8.5%); Uganda +15.6 (2.3%). ToT 10.3 / 42.2 USD; 95.7% take-up.
- Survey May-Aug 2021, 6 months to 2.5 years after cohorts completed the one-year programme (Jan 2018 - Dec 2020 roll-out), 9,888 households, 241 T / 241 C villages, western Kenya and eastern Uganda.
- p. 20-21: no significant difference in consumption effect across cohorts except Cohort 4 (Dec 2019, just before COVID): no sign of fading over 0.5-2.5 years.
- Grants: $100 + $50 per business group of 2-3 (~$33 + $17 per household); some Kenya BGs $300 + $150; no significant consumption difference by grant size (assets +87.7 USD with larger grants).
- Baseline balance table: household size 6.49 (T) / 6.51 (C); Uganda sample average 6.5.
- p. 37: lifetime projection $21.06M = $3.55M to endline + $9.88*14,772*12/0.1 (perpetuity at 10%). Not used.

## Village Enterprise accounts
- FY24 (year to 30 June 2024) audited consolidated statements, https://villageenterprise.org/wp-content/uploads/2025/02/Village-Enterprise-Fund-FY24-Financial-Statements-Final.pdf, statement of functional expenses (p. 7):
  Kenya 4,341,375; Uganda 3,058,748; Rwanda 1,250,369; Ethiopia 1,144,013; East Africa 928,997; United States 2,838,410 (of which subawards to other organizations 2,218,259); total programme 13,561,912; M&G 1,799,693; fundraising 1,332,116; total 16,693,721. Uganda subawards 82,570. Grants to small businesses 3,547,089.
- FY25 (year to 30 June 2025), https://villageenterprise.org/wp-content/uploads/2026/03/Village-Enterprise-Fund-FY25-Financial-Statements.pdf, Exhibit D (p. 8): Kenya 5,240,988; Uganda 3,240,401; Rwanda 1,501,123; Ethiopia 1,674,209; East Africa 2,000,453; United States 3,419,818 (subawards 2,808,314); total programme 17,076,992; M&G 2,300,423; fundraising 1,615,716; total 20,993,131.
- ProPublica API (EIN 22-2852248): FY24 990 total functional expenses 16,678,907 (PDF download refused, 403).
- The sheet's 2024 country costs are 38% (Kenya), 41% (Rwanda), 34% (Uganda) of those countries' FY24 programme expenses, and its households reached (11,665) are a quarter of FY24's 47,185 entrepreneurs trained: the sheet covers a subset of the year's cohorts.

## Blind-rule log
- Searches excluded givewell.org, founderspledge.com, happierlivesinstitute.org, charityevals.org, givingwhatwecan.org, sogive.org. No other evaluator's figure for Village Enterprise seen. IDinsight's 5.3x (in TLYCS's own write-up) and the search snippet's "roughly four times overall costs" (Village Enterprise's own materials) noted, not used.
