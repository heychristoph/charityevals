# Research log: One Acre Fund (blind backtest 2026-12-b), built 2026-12-01

The sonnet research subagent's notes (every number with URL, retrieval date, page and quote) are in
`/tmp/bt/one-acre-fund/scratch/one-acre-fund/research-notes.md`; they are appended below. What the builder
fetched or checked itself, all retrieved 2026-12-01:

| what | value | URL | where / quote |
|---|---|---|---|
| Burundi survey mean consumption | 2.617 2021-PPP $/person/day, 2020 | https://api.worldbank.org/pip/v1/pip?country=BDI&year=all&format=json | "BDI 2020 consumption national mean 2.617" |
| Nigeria survey mean consumption | 4.157, 2022 | https://api.worldbank.org/pip/v1/pip?country=NGA&year=all&format=json | "NGA 2022 consumption national mean 4.157" |
| Burundi NE.CON.PRVT.CD / .PP.CD 2024 | 1,652,000,264 / 7,695,463,916 = 0.2147 | https://api.worldbank.org/v2/country/BDI/indicator/NE.CON.PRVT.CD?format=json&date=2024 | WDI |
| Burundi PA.NUS.PRVT.PP / PA.NUS.FCRF 2024 | 1029.51 / 2885.25 = 0.3568 | https://api.worldbank.org/v2/country/BDI/indicator/PA.NUS.PRVT.PP?format=json&date=2024 | WDI (Kenya check: 44.39/134.82 = 0.3293, same as the site's NE ratio) |
| Nigeria PA.NUS.PRVT.PP / PA.NUS.FCRF 2024 | 265.54 / 1478.97 = 0.1795 | https://api.worldbank.org/v2/country/NGA/indicator/PA.NUS.PRVT.PP?format=json&date=2024 | WDI; NE.CON.PRVT.* empty for Nigeria 2020-24 |
| GDP per capita const. 2015 US$ | BDI 2020 263.5, 2024 268.7; NGA 2022 2254.3, 2024 2324.6 | https://api.worldbank.org/v2/country/BDI/indicator/NY.GDP.PCAP.KD?format=json&date=2015:2024 (and NGA) | WDI |
| DHS rural household size | Burundi 4.8 (BU2016DHS); Nigeria 5.0 (NG2025DHS) | https://api.dhsprogram.com/rest/dhs/data?indicatorIds=HC_MEMB_H_MNM&countryIds=BU&breakdown=all (and NG) | CharacteristicLabel Rural |
| Annual report 2025 p.6-8 (re-read in the PDF text) | $119 = $89 crops + $30 trees; $91 partnerships; $4.7M spillover; country chart +103 +112 +95 +232 +232 for Rwanda, Kenya, Burundi, Malawi, Nigeria (farmer-weighted mean of these = 118.2, matches $119); note 8 nutrition costs (SROI 5.69 → 6.08) | https://oneacrefund.org/sites/default/files/2026-05/2025_Annual_Report.pdf | quotes in the model's sources |
| Financial Performance 2025 p.1-3 (re-read) | core deficit 37,925,913; Systems Change 22.4M (trees etc. 17,564,962 + input sales 4,827,515); R&D 13,825,087; field building 5,466,631; shared services 35,949,554 | https://oneacrefund.org/sites/default/files/2026-06/2025%20Financial%20Perfomance.pdf | |
| Tree RCT memo p.2 | "$7.53 in NPV benefits for grevillea species in Rwanda. This assumes a 7.5% discount rate"; Laterite $15.43; "random walk control group selection does not indicate bias, when compared to the Laterite RCT design" | https://oneacrefund.org/sites/default/files/2026-09/2023-2024%20Rwanda%20Tree%20RCT%20Interpretation%20Memo%20.pdf | |

Blind-rule notes: the research subagent reported none beyond OAF's own memo calling the Laterite study
"GiveWell-funded" (no GiveWell page opened, no figure used). No evaluator figure for One Acre Fund was seen
by the builder.

---

# One Acre Fund (OAF): research notes

Retrieved 2026-12-01 (all rows unless a different date is given). Latest audited year: fiscal year ended 31 December 2025 (FY2025), audited by BDO USA, opinion dated 29 April 2026. US entity: One Acre Fund, EIN 20-3668110 (Illinois not-for-profit, Highland Park IL). The audited statements are CONSOLIDATED (US + country subsidiaries); the Form 990 is the US entity's return only and differs slightly.

Row format: | what | value | unit, currency, year | URL | retrieved | page/table | quote |

Source files (local): audited PDF /tmp/bt/one-acre-fund/scratch/dl/audit25/audit25.pdf; annual report /tmp/bt/one-acre-fund/scratch/dl/ar25/ar25.pdf; financial performance /tmp/bt/one-acre-fund/scratch/dl/fp25b/fp25.pdf; tree RCT memo /tmp/bt/one-acre-fund/scratch/dl/treememo/memo.pdf; 2016 Comprehensive Impact Report /tmp/bt/one-acre-fund/scratch/dl/cir/cir.pdf; Laterite Kenya tree endline /tmp/bt/one-acre-fund/scratch/dl/laterite/lat.pdf; 990 XML /tmp/bt/one-acre-fund/scratch/tmp/charityevals-irs-990-out/tmpgn3e_rsi/203668110_202512.xml.

URL keys used below:
- AUD = https://oneacrefund.org/sites/default/files/2026-05/One%20Acre%20Fund%202025%20Audited%20Financials.pdf (listed at https://oneacrefund.org/publications/2025-audited-financials, reached from https://oneacrefund.org/about-us/reports)
- FP = https://oneacrefund.org/sites/default/files/2026-06/2025%20Financial%20Perfomance.pdf (listed at https://oneacrefund.org/publications/2025-financial-performance; the "Perfomance" misspelling is the site's)
- AR = https://oneacrefund.org/sites/default/files/2026-05/2025_Annual_Report.pdf (listed at https://oneacrefund.org/publications/2025-annual-report)
- 990 = IRS TEOS e-file, object 202612389349301711 in 2026_TEOS_XML_08A.zip, read with scripts/irs-990.py 20-3668110 --summary (tax period 2025-12, Form 990); human view https://projects.propublica.org/nonprofits/organizations/203668110

## 1. Money, FY2025 (year ended 2025-12-31, audited, consolidated, USD)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Total expenses | 281,156,051 | USD, FY2025, audited consolidated | AUD | 2026-12-01 | Statement of Functional Expenses p.8 (PDF p.9) | "Total Expenses $ 257,499,811 $ 10,776,308 $ 12,879,932 $ 281,156,051" |
| Program services expenses | 257,499,811 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Program services 257,499,811" |
| Management and general | 10,776,308 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Management and general 10,776,308" |
| Fundraising | 12,879,932 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Fundraising 12,879,932" |
| Net remeasurement (FX) gain | 2,936,877 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Net Remeasurement Gain 2,936,877" (expenses after it: 278,219,174) |
| Salaries and benefits/compensation costs (all functions) | 75,064,297 (program 56,293,969; M&G 8,913,622; fundraising 9,856,706) | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "Salaries and benefits/compensation costs 56,293,969 8,913,622 9,856,706 75,064,297" |
| Cost of goods sold, sales to farmers and third parties | 119,915,730 | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "Cost of goods sold (COGS) – sales to farmers and third parties $ 119,915,730" |
| COGS solar products | 1,850,912 | USD, FY2025 (2024: 4,150,279) | AUD | 2026-12-01 | Functional expenses p.8 | "COGS - solar products 1,850,912" |
| COGS other agricultural-related products | 6,601,632 | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "COGS - other agricultural-related products 6,601,632" |
| Farmer-related operating expenses | 26,693,458 | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "Farmer-related operating expenses 26,693,458" |
| Credit loss expense | 3,809,898 | USD, FY2025 (2024: 4,341,706) | AUD | 2026-12-01 | Functional expenses p.8 | "Credit loss expense 3,809,898" |
| Interest expense | 3,176,637 | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "Interest expense 3,176,637" |
| Grants to outside organisations/subrecipients | 4,106,833 | USD, FY2025 | AUD | 2026-12-01 | Functional expenses p.8 | "Grants to outside organizations/subrecipients 4,106,833" |
| Crop insurance premium (inside farmer-related op. expenses) | 2,303,702 | USD, FY2025 (2024: 1,652,921) | AUD | 2026-12-01 | Note on misc. gains, p.28 | "crop insurance premium of $2,303,702 and $1,652,921 for the years ended December 31, 2025 and 2024" |
| Crop insurance payouts / farmer forgiveness | payouts 2,628,737; farmer forgiveness 2,234,449; net gain 394,288 | USD, FY2025 | AUD | 2026-12-01 | Note 17, p.28 | "Gain on farmers crop insurance (net of insurance payouts of $2,628,737 ... and farmer forgiveness of $2,234,449 ...) 394,288" |
| REVENUE FROM FARMERS (sales to farmers and third parties; farmer repayments recognised as revenue) | 161,489,555 (2024: 130,836,596) | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Revenue from sales to farmers and third parties 161,489,555" |
| Same, by country FY2025 | Rwanda 44,015,906; Kenya 37,550,466; Burundi 31,341,628; Malawi 29,033,043; Nigeria 10,634,012; Tanzania 6,178,579; Zambia 2,371,188; Uganda 364,040; DRC 693 | USD, FY2025 | AUD | 2026-12-01 | Revenue note, PDF p.21 | "Rwanda $ 44,015,906 $ 34,110,982 / Kenya 37,550,466 38,714,756 / Burundi 31,341,628 23,210,954 / Malawi 29,033,043 ..." |
| Farmer repayment receivables, net (outstanding at year end) | 30,267,732 (2024: 16,246,712) | USD, 2025-12-31 | AUD | 2026-12-01 | Statement of Financial Position p.5 | "Farmer repayment receivables, net 30,267,732 16,246,712" |
| ... by country | Malawi 10,884,488; Burundi 7,245,243; Kenya 4,039,153; Rwanda 3,754,006; Nigeria 1,929,288; Zambia 1,179,401; Tanzania 1,236,153 | USD, 2025-12-31 | AUD | 2026-12-01 | Revenue note, PDF p.21 | "Malawi $ 10,884,488 $ 7,071,385 / Burundi 7,245,243 3,141,059 ..." |
| Contributions (donations and grants, GAAP, total) | 189,044,833 incl. 74,578,032 with donor restrictions; less 50,000,000 board-designated = 139,044,833 "contributions for operations" | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Contributions of cash and other financial assets $ 114,466,801 $ 74,578,032 $ 189,044,833 / Less: contributions designated by Board for future years (50,000,000)" |
| Contributions FY2024 (for comparison) | 125,574,512 | USD, FY2024 | AUD | 2026-12-01 | Statement of Activities p.7 | "Contributions of cash and other financial assets $ 60,518,942 $ 65,055,570 $ 125,574,512" |
| Donor-intended grant revenue (OAF's own non-GAAP) | 201,380,604 (2024: 132,527,329); net of sub-grants and the 50m board designation 147,273,771 (2024: 129,646,757) | USD, FY2025 | FP | 2026-12-01 | p.3 "Donor Contributions" | "Grant Revenue (Donor-Intended basis) $132,527,329 $201,380,604 ... Net Grants Revenue (Donor-Intended basis) $129,646,757 $147,273,771" |
| One-time $50m unrestricted gift | 50,000,000 (half board-restricted for reserves, half for five-year sustainability initiatives) | USD, FY2025 | FP | 2026-12-01 | p.3 | "an extraordinary, one-time $50 million unrestricted gift. Our Board formally restricted half to permanently rebuild depleted operating reserves ... and half to targeted, five-year initiatives" |
| Total revenue and support (GAAP, after 50m designation) | 306,694,221 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Total Public Support, Revenues, Gains, Net 319,029,992 (12,335,771) 306,694,221" |
| Interest income | 3,588,053 | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Interest income 3,588,053" |
| Change in net assets | 78,475,047 (donor-intended net income 90,810,818) | USD, FY2025 | AUD | 2026-12-01 | Statement of Activities p.6 | "Change in Net Assets 90,810,818 (12,335,771) 78,475,047" |
| Cash and cash equivalents | 110,362,095 (2024: 108,863,430) | USD, 2025-12-31 | AUD | 2026-12-01 | Statement of Financial Position p.5 | "Cash and cash equivalents $ 110,362,095 $ 108,863,430" |
| Board-designated cash | 50,000,000 | USD, 2025-12-31 | AUD | 2026-12-01 | Statement of Financial Position p.5 | "Board Designated Cash 50,000,000 -" (total cash incl. board-designated 160,362,095, cash flow p.10) |
| Net assets without donor restrictions | 127,890,250 = undesignated 77,890,250 + board-designated 50,000,000 (2024: 37,079,432) | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 and p.6 | "Undesignated 77,890,250 37,079,432 / Board-designated 50,000,000 -" |
| Net assets with donor restrictions | 97,049,554 (2024: 109,385,325) | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 | "With donor restrictions 97,049,554 109,385,325" |
| Total net assets | 224,939,804 (2024: 146,464,757) | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 | "Total Net Assets 224,939,804 146,464,757" |
| Total assets / total liabilities | 366,627,436 / 141,687,632 | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 | "Total Assets $ 366,627,436 ... Total Liabilities 141,687,632" |
| Notes payable and lines of credit | 23,030,599 current + 69,330,494 long-term = 92,361,093 | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 | "Notes payable and lines of credit, current portion 23,030,599 ... Long-Term Notes Payable and Lines of Credit 69,330,494" |
| Grants receivable (current + long-term) | 28,653,659 + 26,081,611 = 54,735,270 | USD, 2025-12-31 | AUD | 2026-12-01 | p.5 | "Grants receivable, current portion 28,653,659 ... Long-Term Grants Receivable, Net 26,081,611" |
| Donor-restricted net assets by purpose | Program expansion in various countries 27,845,512; Seed systems in Rwanda 15,561,961; Trees scale-up and research 13,756,078; Youth employment 5,943,841; Scaling climate-sustainable interventions 4,727,105; Tech development 2,013,013; donor-specified time 26,957,439 | USD, 2025-12-31 | AUD | 2026-12-01 | Note 16, p.27 | "Trees scale-up and research 13,756,078 12,230,097" |
| Restricted funds released in year, trees | 13,938,281 (carbon sequestration 1,894,959; youth agriculture 15,035,969; solar energy in Burundi 336,630; crop insurance 390,821) | USD, FY2025 | AUD | 2026-12-01 | Note 17, p.28 | "Trees scale-up and research 13,938,281 13,871,847" |
| Staff and farmers counted by auditor | "approximately 5,600,000 farmers" | farmers, 2025 | AUD | 2026-12-01 | Note 2 allocation methodology, p.14 | "For the year ended December 31, 2025, the Organization served approximately 5,600,000 farmers." (OAF's own annual report says 5.9m; difference unexplained) |
| Countries of operation | Kenya, Rwanda, Burundi, Tanzania, Nigeria, Malawi, Zambia, Ethiopia, DRC, Uganda | 2025 | AUD | 2026-12-01 | Note 1, p.11 | "primary countries of operation are Kenya, Rwanda, Burundi, Tanzania, Nigeria, Malawi, Zambia, Ethiopia, Democratic Republic of Congo, and Uganda" |

### 1a. Form 990 (US entity only), tax period ending 2025-12-31

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Total revenue | 351,753,463 | USD, FY2025, US entity | 990 | 2026-12-01 | Part I / VIII (XML CYTotalRevenueAmt) | `<CYTotalRevenueAmt>351753463</CYTotalRevenueAmt>` |
| Contributions and grants | 186,731,866 | USD, FY2025 | 990 | 2026-12-01 | Part VIII | `<CYContributionsGrantsAmt>186731866</CYContributionsGrantsAmt>` |
| Total program service revenue (revenue from farmers) | 161,087,346 | USD, FY2025 | 990 | 2026-12-01 | Part VIII | `<TotalProgramServiceRevenueAmt>161087346</TotalProgramServiceRevenueAmt>` |
| Investment income | 3,659,795 | USD, FY2025 | 990 | 2026-12-01 | Part VIII | `<CYInvestmentIncomeAmt>3659795</CYInvestmentIncomeAmt>` |
| Total expenses | 277,425,970 | USD, FY2025 | 990 | 2026-12-01 | Part IX line 25 | `<TotalFunctionalExpensesGrp><TotalAmt>277425970</TotalAmt>` |
| Program / management / fundraising | 254,309,695 / 10,720,124 / 12,396,151 | USD, FY2025 | 990 | 2026-12-01 | Part IX line 25 cols B-D | `<ProgramServicesAmt>254309695</ProgramServicesAmt><ManagementAndGeneralAmt>10720124</ManagementAndGeneralAmt><FundraisingAmt>12396151</FundraisingAmt>` |
| Other salaries and wages (Part IX line 7) | 52,010,649 (program 39,005,040; M&G 6,176,082; fundraising 6,829,527) | USD, FY2025 | 990 | 2026-12-01 | Part IX line 7 | `<OtherSalariesAndWagesGrp><TotalAmt>52010649</TotalAmt>` |
| Other employee benefits (line 9) | 15,574,059 | USD, FY2025 | 990 | 2026-12-01 | Part IX line 9 | `<OtherEmployeeBenefitsGrp><TotalAmt>15574059</TotalAmt>` |
| Payroll taxes (line 10) | 5,037,659 | USD, FY2025 | 990 | 2026-12-01 | Part IX line 10 | `<PayrollTaxesGrp><TotalAmt>5037659</TotalAmt>` |
| Lines 5/6/8 (officer compensation, disqualified persons, pension) | not tagged separately in the XML as parsed (no CompensationCurrentOfcrDirectorsGrp / PensionPlanContributionsGrp element found); not read further | | 990 | 2026-12-01 | Part IX | see Gaps |
| Employees (US entity) | 82 | people, FY2025 | 990 | 2026-12-01 | Part I | script summary "Employees: 82" (the group employs 10,197 staff, see AR) |
| Cash (non-interest bearing) EOY / savings and temp cash EOY | 56,916,921 / 102,572,172 | USD, 2025-12-31, US entity | 990 | 2026-12-01 | Part X lines 1-2 | `<CashNonInterestBearingGrp>... <EOYAmt>56916921</EOYAmt>`; `<SavingsAndTempCashInvstGrp>... <EOYAmt>102572172</EOYAmt>` |
| Total assets / liabilities EOY | 365,469,461 / 142,011,830 | USD, 2025-12-31, US entity | 990 | 2026-12-01 | Part X | `<TotalAssetsGrp>... <EOYAmt>365469461</EOYAmt>` |

Note: the third-party aggregator philanthropy.org (https://philanthropy.org/990/report/203668110/one-acre-fund) was seen in search results with total revenue $351.8M, expenses $277.4M: it matches the 990 above (not used as a source).

### 1b. Spending by programme, FY2025 (OAF "Financial Performance" management accounts; donor-intended, not GAAP; totals reconcile to GAAP total expense 278,219,172)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Core (full-service) programme farmers served | 2,035,679 (2024: 2,100,043) | farmers, 2025 | FP | 2026-12-01 | p.1 table | "# Core Farmers served* 2,100,043 2,035,679" |
| Core farmer revenue | 118,706,925 (2024: 90,468,024) | USD, 2025 | FP | 2026-12-01 | p.1 | "Farmer revenue $90,468,024 $118,706,925" |
| Core inputs (seed, fertiliser, solar lamps etc.) | 94,942,661 | USD, 2025 | FP | 2026-12-01 | p.1 | "Inputs (seed, fertilizer, solar lamps, etc.) -$73,799,804 -$94,942,661" |
| Core bad debt expense | 4,117,524 | USD, 2025 | FP | 2026-12-01 | p.1 | "Bad debt expense -$3,874,468 -$4,117,524" |
| Core associated costs (crop insurance, transport, storage) | 10,500,521 | USD, 2025 | FP | 2026-12-01 | p.1 | "Associated costs (crop insurance, transport, storage) -$10,300,820 -$10,500,521" |
| Core interest expense | 3,128,122 | USD, 2025 | FP | 2026-12-01 | p.1 | "Interest Expense -$2,621,044 -$3,128,122" |
| Core field operations costs (primarily salaries) | 23,662,656 | USD, 2025 | FP | 2026-12-01 | p.1 | "Field operations costs (primarily salaries) -$22,177,070 -$23,662,656" |
| Core programme support (HQ costs and overhead) | 17,559,959 | USD, 2025 | FP | 2026-12-01 | p.1 | "Program support (primarily HQ costs and overhead) -$16,161,164 -$17,559,959" |
| Core overhead allocation | 2,721,395 | USD, 2025 | FP | 2026-12-01 | p.1 | "Core Program Overhead allocation -$2,666,473 -$2,721,395" |
| Core programme deficit (donor subsidy needed) | 37,925,913 (2024: 41,132,819); per farmer $19 (2024 $20) | USD, 2025 | FP | 2026-12-01 | p.1 | "Core Program Deficit -$41,132,819 -$37,925,913 ... Deficit per farmer* -$20 -$19" |
| Core cost per farmer, repayment, donor subsidy | "we spend roughly $77 per farmer ... the farmer repays about $58 of this cost, so we require approximately $19 in donor support per farmer" | USD per farmer, 2025 | FP | 2026-12-01 | p.1 | "To deliver this full-service model, we spend roughly $77 per farmer. Because the farmer repays about $58 of this cost, we require approximately $19 in donor support per farmer." |
| Core average transaction size | $58 | USD, 2025 | FP | 2026-12-01 | p.1 | "maintaining steady average transaction sizes ($58)" |
| Repayment rate | "on-time repayment continuing to stand above 96%"; Rwanda and Burundi "near-100% repayment rates" | % , 2025 | FP / AR | 2026-12-01 | FP p.1; AR p.8 | "Overall portfolio health remains high, with on-time repayment continuing to stand above 96%." |
| Core cost breakdown per farmer | inputs ~$47; additional services ~$17; programme support ~$10; other ~$4 | USD per farmer, 2025 | AR | 2026-12-01 | p.8 footnote 10 | "We spend about $47 for inputs (seed, fertilizer, tree seedlings, etc.); about $17 for additional services ... about $10 for program support ... and about $4 in other costs" |
| Systems Change ("partnerships") farmers served | 3,889,408 (2024: 3,400,612) | farmers, 2025 | FP | 2026-12-01 | p.2 | "# Systems Change Farmers served* 3,400,612 3,889,408" |
| Systems Change farm input sales to agro-dealers: revenue; net contribution | revenue 42,302,853; input costs 32,755,429; net contribution -4,827,515 | USD, 2025 | FP | 2026-12-01 | p.2 | "Revenues (primarily farm input sales to agro-dealers) $40,131,493 $42,302,853 ... Net Contribution from Farm Input Sales -$13,768,547 -$4,827,515" |
| Trees, extension and other: department costs / total deficit | dept costs 16,169,582; total -17,564,962 | USD, 2025 | FP | 2026-12-01 | p.2 | "Trees, extension & other Department Costs -$5,336,520 -$16,169,582 ... Trees, extension & other T otal -$6,030,170 -$17,564,962" |
| Systems Change net deficit (total incl. field building) | 22.4m (vs 19.8m 2024); "$6" deficit per farmer | USD, 2025 | FP | 2026-12-01 | p.2 | "The Systems Change portfolio recorded a net deficit of $22.4 million in 2025 ... Deficit per farmer* -$6 -$6" |
| Field building (government relations, communications) | 5,466,631 (government relations 3,296,397; communications 1,947,230) | USD, 2025 | FP | 2026-12-01 | p.2 | "Government Relations -$2,775,901 -$3,296,397 ... Field Building -$4,760,170 -$5,466,631" |
| Research and development | 13,825,087 (product and service R&D 5,910,600; M&E 6,002,183; new country scouting 715,541; scale innovation 250,252; strategy 558,475) | USD, 2025 | FP | 2026-12-01 | p.2 | "Research and Development -$9,172,460 -$13,825,087" |
| Shared services | 35,949,554 (fund development 11,576,744; systems and infrastructure 10,173,741; supporting depts 7,118,541; people ops 4,215,084; finance 2,224,054) | USD, 2025 | FP | 2026-12-01 | p.3 | "Shared Services -$30,770,595 -$35,949,554" |
| Total revenue donor-intended / total expense | 319,029,991 / 278,219,172 | USD, 2025 | FP | 2026-12-01 | p.3 | "T otal Revenue (Donor-Intended basis) $268,048,367 $319,029,991 ... T otal Expense -$241,487,092 -$278,219,172" |
| Programme share of spending | Core 2.04m farmers deficit 37.9m + Systems Change 22.4m (of which trees/other 17.6m) + R&D 13.8m + field building 5.5m + shared services 35.9m ≈ net donor-funded "deficit before fundraising" | USD, 2025 | FP | 2026-12-01 | p.3 | "Deficit before fundraising -$103,085,482 -$106,462,952" |
| Prior-year context: net losses 2022, 2023 | 17.7m (2022); 21.7m (2023) | USD | FP | 2026-12-01 | p.3 | "significant net income losses absorbed in prior years ($17.7 million in 2022 and $21.7 million in 2023)" |
| Charity-rating statement | "an A rating from CharityWatch" (OAF's own claim) | | FP | 2026-12-01 | p.3 | "One Acre Fund remains among the most efficient of NGOs of our size, with an A rating from CharityWatch." |

## 2. Reach, 2025 (OAF administrative counts; no independent verification found)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Total farmers reached | 5,900,000 farmers; 31 million family members | 2025 | AR | 2026-12-01 | p.4 | "We reached 5.9 million farmers in 2025, encompassing 31 million total family members." |
| Full-service farmers | 2,000,000 (2,035,679 in finance table) | 2025 | AR / FP | 2026-12-01 | AR p.4; FP p.1 | "Our full-service program served 2 million farmers in 2025, a slight decrease from 2024" |
| Partnership farmers (additional unique) | 3,900,000, up 14% | 2025 | AR | 2026-12-01 | p.4 | "In 2025, we reached 3.9 million additional farmers through partnerships, up 14% from 2024." |
| Core programme countries | Kenya, Rwanda, Burundi, Malawi, Nigeria, Zambia | 2025 | FP | 2026-12-01 | p.1 | "our Core Program served 2.04 million farmers across Kenya, Rwanda, Burundi, Malawi, Nigeria, and Zambia" |
| Rwanda | total 2,301,000; full-service 1,096,000; partnerships 1,205,000 | farmers, 2025 | AR | 2026-12-01 | p.5 | "Rwanda: 2,301,000 Full-service: 1,096,000 Partnerships: 1,205,000" |
| Kenya | total 1,255,000; full-service 184,000; partnerships 1,071,000 | farmers, 2025 | AR | 2026-12-01 | p.5 | "Kenya: 1,255,000 Full-service: 184,000 Partnerships: 1,071,000" |
| Burundi | total 633,000; full-service 485,000; partnerships 148,000 | farmers, 2025 | AR | 2026-12-01 | p.5 | "Burundi: 633,000 Full-service: 485,000 Partnerships: 148,000" |
| Malawi | total 762,000 (p.3 says 763,000); full-service 178,000; partnerships 584,000 | farmers, 2025 | AR | 2026-12-01 | p.5, p.3 | "Malawi: 762,000 Full-service: 178,000 Partnerships: 584,000" |
| Nigeria | total 624,000; full-service 78,000; partnerships 546,000 | farmers, 2025 | AR | 2026-12-01 | p.5 | "Nigeria: 624,000 Full-service: 78,000 Partnerships: 546,000" |
| Other (partnership-only) | Ethiopia 152,000; Tanzania 130,000; Uganda 53,000; Zambia 20,000; DRC full-service 1,800 | farmers, 2025 | AR | 2026-12-01 | p.5 | "Ethiopia Partnerships: 152,000 Tanzania Partnerships: 130,000 Uganda Partnerships: 53,000 Zambia Partnerships: 20,000 DRC Full-service: 1,800" |
| Trees planted | 134 million trees, 58 species; "conservatively expect about half ... to survive"; $379 million long-term assets and income | trees, 2025 | AR | 2026-12-01 | p.3 | "equipped farmers to plant 134 million trees spanning 58 species ... about half of these trees to survive to maturity, representing more than $379 million in new long-term assets and income" |
| Community tree nurseries | 6,000+ | 2025 | FP / AR | 2026-12-01 | FP p.2 | "our network of over 6,000 community tree nurseries" |
| Crop insurance | 1.5 million clients covered; "Africa's largest purchaser of crop insurance" | 2025 | AR | 2026-12-01 | p.3 | "covering 1.5 million clients against extreme weather events" |
| Youth households | 2+ million households with youth | 2025 | AR | 2026-12-01 | p.3 | "Our outreach supported more than 2 million households with youth in 2025" |
| Solar lights sold | no 2025 count of lights found; solar COGS only 1,850,912 USD (2024: 4,150,279); solar inventory 1,843,729 | USD, 2025 | AUD | 2026-12-01 | p.8, p.5 | "COGS - solar products 1,850,912" (see Gaps) |
| Staff | 10,197 full-time staff | 2025 | AR | 2026-12-01 | p.9 | "In 2025 One Acre Fund employed 10,197 full-time staff" |
| Average transaction size and farmers per household | 31m family members / 5.9m farmers ≈ 5.3 persons per farmer household | persons, 2025 | AR | 2026-12-01 | p.4 | "5.9 million farmers in 2025, encompassing 31 million total family members" |
| Government fertiliser subsidy hits OAF demand (Kenya) | Kenya full-service 184,000 vs government subsidy | 2025 | AR | 2026-12-01 | p.4 | "In Kenya, the government has continued its fertilizer subsidy program; this has reduced demand for our own input offerings" |
| Rural retail net deficit driver | Kenyan retail shop pricing undercut by subsidy | 2025 | FP | 2026-12-01 | p.2 | "Extensive government fertilizer subsidies drove broader market prices significantly below One Acre Fund's retail pricing." |

## 3. Effect

### 3a. OAF's own impact measurement (administrative, 2025)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Full-service impact per farmer | $119 new profits and assets = $89 annual-crop profit + $30 long-term asset value (mainly trees); +38% income on supported land (2024: $102, +36%) | USD per farmer per year, 2025 | AR | 2026-12-01 | p.6 | "we enabled our average full-service program client to achieve $119 in new profits and assets, equivalent to a 38% increase in income on supported land. This $119 consisted of $89 in new profits from annual crops ... and $30 in long-term asset value (primarily trees)." |
| Method | physically weigh harvests of clients and neighbouring control farmers; bottom-line profit net of programme fees | | AR | 2026-12-01 | p.6 and fn.3 | "This represents bottom-line profits, even after repaying program fees and controlling for what farmers would have earned without participating in the program, measured against a demographically similar group of neighboring control farmers." |
| Caveat: control group is non-randomised, 2025 harvest year strong for non-clients too | relative impact +36% to +38% while absolute rose $102 to $119 | | FP / AR | 2026-12-01 | FP p.1 | "2025 was generally a stronger harvest year for all farmers in the areas we serve, including non-clients" |
| Impact by country (full service, additional profit) | Malawi +$232 (60% income gain on supported land); Nigeria +$232; Rwanda +$103; Kenya +$112 (order as chart legend: Rwanda, Kenya, Burundi, Malawi, Nigeria; values listed +103, +112, +95, +232, +232; weighted avg +119) | USD per farmer, 2025 | AR | 2026-12-01 | p.7 chart; p.3 | "our average client earned $232 in additional income. This is equivalent to a 60% increase in income on supported land" (the chart's value-to-country mapping is read from the order of the labels; check the PDF figure) |
| Spillover | $4.7m spillover impact; with spillover per-farmer impact would be $123 | USD, 2025 | AR | 2026-12-01 | p.6 fn.2-3 | "if spillover impact were included as well, average full-service program impact would rise to $123" |
| Partnership impact per farmer | $91 (2024: $70 after revision, originally $63) | USD per farmer, 2025 | AR | 2026-12-01 | p.6 | "we enabled an average impact of $91 in new profits and assets for each unique farm family reached through partnerships" (Ethiopia $438; p.7 fn.7) |
| Total impact | $605 million (2024: $434m); all-in SROI 5.69 (full-service 6.61, partnerships 15.84) | USD, 2025 | AR / FP | 2026-12-01 | AR p.6, p.8 | "One Acre Fund enabled farmers to earn $605 million in total new profits and assets in 2025." |
| Long-term holistic effects: veterans vs new clients | veterans 109% more likely to have beans remaining in hunger season, 29% more maize; 34% less likely to have gone a whole day without food; five-year veterans 47% | relative %, 2025, statistically significant, non-randomised | AR | 2026-12-01 | p.6 | "Veteran clients were 34% less likely to have gone a whole day without food in the previous year. Five-year veterans were 47% less likely." |
| Impact vs household income (older, Kenya, 2016 report) | pre-programme median household income ~$850, median expenditure ~$1,200/yr; programme boosts household expenditure ~15% | USD/yr, Kenya, 2013-15 | https://oneacrefund.org/sites/default/files/2023-09/Comprehensive_Impact_Report_One_Acre_Fund.pdf | 2026-12-01 | Exec summary, PDF p.5-6 | "we estimate that our program boosts the typical clients' total household income by ~15% (in terms of expenditures)" |
| Consumption of incremental maize (older) | families consume 30% of incremental maize, sell 70%; 33% of profits to school fees, 31% to new business | 2011-12 Kenya study | same CIR | 2026-12-01 | PDF p.5 | "the average One Acre Fund farm family consumes 30% of their incremental maize and sells 70%. About 33% of profits from the sale of this harvest portion went toward children's education" |
| Extra consumption by clients (older, QoL surveys) | "$130 total impact on incremental consumption per year" | USD/yr, ~2015 | same CIR | 2026-12-01 | PDF p.~16 | "$130 total impact on incremental consumption per year (annualized impact of ~$1.50 every two weeks plus a ~$95 annual impact on large purchases)" |
| Retention | "strong retention rate (~75% on average) across our core countries" (2016) | % re-enrolling, 2015 | same CIR | 2026-12-01 | Exec summary 1.9, PDF p.7 | "We experience a strong retention rate (~75% on average) across our core countries." |
| After leaving the programme (Rwanda 2013-14, OAF own) | ex-clients 50% more likely to use fertiliser than never-clients; ~30% higher potato and rice yields; maize and beans equal | | same CIR | 2026-12-01 | PDF p.7 | "ex-clients were 50% more likely to use fertilizer than 'never-clients' ... ~30% boost in average potato and rice yields, and roughly equivalent maize and bean yields" |

### 3b. Independent and external evaluations of OAF programmes (full list found)

Queries used: Consensus "One Acre Fund randomized controlled trial impact on yields profit Kenya Rwanda"; "Can smallholder extension transform African agriculture? Deutschmann Duru Siegal Tjernström"; web search "One Acre Fund randomized evaluation J-PAL IPA RCT registry ...". Found: (1) Teso, Kenya RCT 2017 (Deutschmann et al.); (2) 2014 Western Kenya RCT (OAF-run data collection, IDinsight analysis); (3) 2009 J-PAL RCT Western Kenya; (4) Laterite Kenya grevillea tree-seedling RCT 2019-21; (5) Laterite Rwanda agroforestry RCT 2023-24; (6) OAF-run nutrition RCT Kenya 2018 and solar-light RCT 2013 (not retrieved, see Gaps). No RCT of the Rwanda, Burundi, Malawi, Nigeria full-service programme found. The first author affiliations include OAF (Siegal), 3ie reviewed the PAP, data collection by OAF staff with independent audit; these are not fully arms-length.

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Deutschmann, Duru, Siegal, Tjernström "Can Smallholder Extension Transform African Agriculture?" (NBER WP 26054, rev. Feb 2021): design | cluster-randomised, Teso, western Kenya, 2017 main season; full sample 1,896 farmers, primary (never-enrolled) sample 682; clusters of 2-4 groups of 8-12 farmers; control got household goods and delayed enrolment; AEARCTR-0006675 | | https://www.nber.org/papers/w26054 | 2026-12-01 | Sec 1.2-1.3 | "randomization was conducted at the level of clusters, which consisted of 2-4 of these joint-liability farmer groups" |
| Same: abstract headline | maize output +26%, profits +16% in preferred specification | % | https://www.nber.org/papers/w26054 | 2026-12-01 | Abstract (Feb 2021 version; the 2019 version said +24%) | "In our preferred specification, the program increases maize production by 26% and profits by 16%." |
| Same: programme maize yield effect, primary sample | +295.43 kg/acre (SE 37.23), with controls +303.99 (SE 36.81); control mean 1,128.39 kg/acre | kg/acre, 2017 | https://www.nber.org/papers/w26054 | 2026-12-01 | Table 2 Panel A | "Panel A: Primary 1AF participant sample 295.43 (37.230) 303.99 (36.810) ... Control group mean 1128.39" |
| Same: total maize output | primary +264.90 kg (SE 85.73), controls +274.15 (SE 75.82), control mean 1,082.38 kg; full sample +257.31 (SE 49.70), controls +210.49 (SE 44.37), control mean 1,164.00 | kg per farmer | same | 2026-12-01 | Table 2 | "Total Maize Output ... 264.90 (85.730) 274.15 (75.820) ... Control group mean 1082.38" |
| Same: profit, primary sample | +58.02 USD (SE 30.20) no controls; +61.93 (SE 27.52) with controls; control mean 335.35 USD. Approx 95% CI (no controls) -1 to +117; (controls) +8 to +116 (computed as estimate ± 1.96 SE) | USD per farmer per season (maize), 2017 | same | 2026-12-01 | Table 2 Panel A | "Profit 58.02 (30.200) 61.93 (27.520) ... Control group mean 335.35" |
| Same: profit, full sample | +48.25 USD (SE 18.11) no controls; +33.80 (SE 16.75) with controls; control mean 364.61 USD. 95% CI (no controls) +12.8 to +83.7; (controls) +1.0 to +66.6 (computed) | USD per farmer per season, 2017 | same | 2026-12-01 | Table 2 Panel B | "Profit 48.25 (18.110) 33.80 (16.750) ... Control group mean 364.61" |
| Same: profit definition and labour valuation | profit = revenue (crop-cut output x local market price x1.08) minus inputs and labour; unpaid labour valued at 50% of mean wage; at market wage the effect is +53.12 (SE 30.02) primary / +42.30 (SE 17.93) full | USD | same | 2026-12-01 | App. C, Table 8 | "Columns (2) and (4) value all labor at market rates." |
| Same: outcome scope | maize only (not other crops, off-farm income, consumption); no household consumption or income-per-person outcome measured | | same | 2026-12-01 | Sec 1.3 | "our main analysis centers on program maize yields, total maize output, and profits" |
| Same: input spending rises | enrolled farmers spend +$18.98 on fertiliser (control mean 25.23), +$4.01 seeds, +$5.85 paid labour, +$5.11 unpaid labour | USD | same | 2026-12-01 | Table 1 Panel B | "1AF participant 18.98 (1.930) 4.01 (0.820) 5.85 (3.030) 5.11 (1.080)" |
| Same: re-enrolment (persistence) | randomised participation in 2017 did not change 2018 enrolment (0.00, SE 0.03, control mean 0.66); treated farmers enrolled +0.15 more acres in 2018 (control mean 0.62) | share, acres | same | 2026-12-01 | Table 3 | "Being randomly allocated to participation in 2017 did not affect the probability that farmers enrolled in 2018." Control re-enrolment 66-67% |
| Same: baseline of sample | household size 6.66 control (full sample), 1.01 acres maize, maize yield 537 kg/acre baseline; ~78% earn over half income from farm labour | | same | 2026-12-01 | Table 4 | "Household size 6.66 (0.08) 6.90 (0.09)" |
| Same: spillover/contamination and limits | control farmers in area OAF already operated; no effect after treatment ended is tested; one season | | same | 2026-12-01 | Sec 1.2, 5 | "A deeper discussion of external validity ... is beyond the scope of the current paper." |
| 2014 Western Kenya RCT (OAF data collection, IDinsight analysis) | maize profit +31%, +$91 per client; OAF internal M&E same year +21%, $87 | USD, Kenya 2014 | https://oneacrefund.org/sites/default/files/2023-09/Comprehensive_Impact_Report_One_Acre_Fund.pdf | 2026-12-01 | PDF p.~28-29 | "2014 randomized control trial 31% $91 ... 2014 internal M&E 21% $87" (no CI, sample size not recorded) |
| 2009 J-PAL RCT, Western Kenya | profit effects "substantially lower than" OAF internal M&E; some study farmers had negative returns; led to crop insurance and screening; no figures given | Kenya 2009 | same CIR | 2026-12-01 | PDF p.~28 | "the RCT found percent and dollar profit impacts that were substantially lower than the associated results from our internal M&E" |
| Laterite RCT Rwanda tree seedlings 2023-24 (OAF interpretation memo): design | cluster RCT, 60 cells (30 treat, 30 control, ~1,000 households each), three regions; control farmers got 3 avocado seedlings as placebo | Rwanda, Nov 2023 | https://oneacrefund.org/sites/default/files/2026-09/2023-2024%20Rwanda%20Tree%20RCT%20Interpretation%20Memo%20.pdf (final report: https://oneacrefund.org/publications/2023-2024-rwanda-agroforestry-rct-final-report; the report PDF was not read) | 2026-12-01 | memo pp.3-4 | "randomized 30 cells into the control group and another 30 cells into the treatment group" |
| Same: trees | treatment: 19 distributed, 15 planted, 13 alive at 1 year; control plants 0.38 trees, 0.35 alive at 1 year | trees per farmer | memo | 2026-12-01 | p.4 | "if One Acre Fund distributes 19 trees per farmer, then 15 trees are planted, and 13 trees survive for 1 year. The control group plants only 0.38 trees" |
| Same: value per tree | Laterite NPV of Rwanda grevillea $15.43 per tree vs OAF internal $7.53 (7.5% discount); Markhamia $6.05 vs $3.29 | USD NPV per tree | memo | 2026-12-01 | pp.2, 5 | "Rwanda Grevillea NPV net benefits are estimated at $15.43 per tree" (the memo is OAF's interpretation, no CI recorded) |
| Same: cost per tree | $0.54 per incremental tree surviving in 2023; OAF prefers $0.31 (2026-30 projection; actual 2024-25 ~$0.30) | USD per tree | memo | 2026-12-01 | p.2 | "a more appropriate figure to use is $0.31 per incremental tree survived" |
| Same: study limits | underpowered for 3 of 5 species; little data on 15+ year-old trees; one country | | memo | 2026-12-01 | p.5 | "The Laterite study was underpowered to evaluate all five tree species we offer in Rwanda" |
| Laterite Kenya grevillea tree-seedling RCT 2019-22 | 1,852 farmers at baseline, 93% midline response; only 61% of treatment farmers fell in "received kit and attended training"; treatment ground-planting hurt by late rains, survival 67% for trees planted; a positive statistically significant treatment effect on grevillea planting but no clear effect on total trees (endline report not fully read) | Kenya, 2019-21 | https://www.laterite.com/wp-content/uploads/2022/06/One-Acre-Fund-grevillea-project-Endline-findings-report-October-2021.pdf | 2026-12-01 | PDF pp.~9-12 | "We find an overall positive, but not statistically significant, treatment effect on ..." (see text in report; only skimmed) |

## 4. Meta-analyses and reviews (cited papers themselves)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Hemming et al. 2018, Campbell Systematic Reviews, "Agricultural input subsidies for improving productivity, farm income, consumer welfare and wider growth in LMICs": adoption | +0.23 SD (95% CI 0.08 to 0.38), 7 studies | SD | https://doi.org/10.4073/csr.2018.4 | 2026-12-01 | Abstract / results | "increase in adoption by 0.23 standard deviations (SD) (95% confidence interval (CI) [0.08, 0.38])" |
| Same: yields | +0.11 SD (95% CI 0.05 to 0.18), 5 studies | SD | same | 2026-12-01 | Results | "increase in yields of 0.11 SD (95% CI [0.05, 0.18])" |
| Same: farm income | +0.17 SD (95% CI 0.10 to 0.25), 4 studies; poverty effects: only 2 studies | SD | same | 2026-12-01 | Results | "Recipient farmer income ... increases by 0.17 standard deviations (SD) (95% CI [0.10, 0.25])" |
| Jayne and Rashid 2013 Agricultural Economics "Input subsidy programs in sub-Saharan Africa: a synthesis of recent evidence" | ten governments spend ~US$1bn a year, 28.6% of agricultural budgets; costs generally outweigh benefits | | https://doi.org/10.1111/agec.12073 | 2026-12-01 | Abstract | "The weight of the evidence indicates that the costs of the programs generally outweigh their benefits." |
| Lunduka, Ricker-Gilbert, Fisher 2013 Agric. Econ. (Malawi FISP) | farm-level maize gains modest; better-off households gained more | | https://doi.org/10.1111/agec.12074 | 2026-12-01 | Abstract | "the farm-level studies found relatively modest increases in maize production and yields" |
| Mason, Wineman et al. 2016 J. Agric. Econ. (Kenya NAAIAP voucher subsidy) | sizeable effects on maize production and poverty severity despite crowding out of commercial fertiliser | Kenya | https://doi.org/10.1111/1477-9552.12159 | 2026-12-01 | Abstract | "despite substantial crowding out of commercial fertiliser demand, NAAIAP had sizeable impacts on maize production and poverty severity" |
| Nakano and Magezi 2020 World Development (RCT, BRAC agricultural microcredit, Tanzania rice) | no effect on fertiliser use, yield, profit or household income | Tanzania | https://doi.org/10.1016/j.worlddev.2020.104997 | 2026-12-01 | Abstract | "credit use does not result in an increase in paddy yield, profit from rice cultivation, or household income" |
| Channa et al. 2022 J. Dev. Econ. (RCT, harvest loans/storage, Tanzania) | loan arm stored +29% and sold +50% more maize in lean season | Tanzania | https://doi.org/10.1016/j.jdeveco.2022.102851 | 2026-12-01 | Abstract | "stored 29 percent more and sold 50 percent more maize on average in the lean season" |
| Systematic review of agricultural extension (3ie/Campbell/Cochrane) on income and consumption | not retrieved: the Consensus query for extension reviews returned an output too large to read; no figures recorded | | | | | see Gaps |
| Translation of yield/profit gains into household consumption | none found in the sources above except OAF's own descriptive figures (section 3a) | | | | | see Gaps |

## 5. Baselines

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| OAF farmer pre-programme expenditure (Kenya, OAF internal) | median $0.58 per person per day in a ~6-person household; "extremely poor" (ultra-poor in Rwanda, Burundi) | USD/person/day, ~2015 | https://oneacrefund.org/sites/default/files/2023-09/Comprehensive_Impact_Report_One_Acre_Fund.pdf | 2026-12-01 | Exec summary PDF p.2 | "pre-program median daily expenditure ... of $0.58/person in a ~6 person household" |
| OAF farmer household size | ~5.3 persons per farmer (31m / 5.9m) in 2025; Teso RCT sample 6.66 | persons | AR; NBER w26054 | 2026-12-01 | AR p.4; Table 4 | see rows above |
| Average OAF client | "female farmer, in her early- to mid-40s ... married with 4-5 children ... average of 1.5 acres" (2016) | | CIR | 2026-12-01 | PDF p.2 | "Our average client is a female farmer, in her early- to mid-40s" |
| OAF claim on poverty in Malawi | "three-quarters of people live below the international poverty line" | 2025 | AR | 2026-12-01 | p.3 | "In Malawi, where three-quarters of people live below the international poverty line" |
| OAF claim on clients | "many on less than $1 per person per day" | 2025 | AR | 2026-12-01 | p.6 | "another $1 million in new income went directly to smallholder families living in extreme poverty, many on less than $1 per person per day" |
| Poverty headcount at $3.00/day (2021 PPP), national | Kenya 45.5% (2022); Rwanda 38.6% (2023); Burundi 74.2% (2020); Malawi 75.4% (2019); Nigeria 41.8% (2022); Zambia 71.7% (2022); Tanzania 51.3% (2018) | % of population | https://api.worldbank.org/v2/country/KEN/indicator/SI.POV.DDAY?format=json&mrnev=1 (same pattern for RWA, BDI, MWI, NGA, ZMB, TZA) | 2026-12-01 | WDI SI.POV.DDAY | "Poverty headcount ratio at $3.00 a day (2021 PPP) (% of population)" (national, not rural-only, not OAF farmers) |
| Rural household size, DHS (mean usual members) | Kenya 4.2 (2022); Rwanda 4.0 (2025); Burundi 4.8 (2016); Malawi 4.3 (2024); Nigeria 5.0 (2025); Zambia 5.0 (2024); Tanzania 4.7 (2022) | persons | https://api.dhsprogram.com/rest/dhs/data?indicatorIds=HC_MEMB_H_MNM&countryIds=KE&breakdown=all (and RW, BU, MW, NG, ZM, TZ) | 2026-12-01 | Residence = Rural, latest survey | API field Value for CharacteristicLabel "Rural" |
| Consumption per person per day of rural poor, PPP | not retrieved (World Bank PIP rural series not queried) | | | | | see Gaps |

## 6. Other actors (what farmers would get otherwise)

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Kenya national fertiliser subsidy: price and scale | KES 2,500 per 50 kg bag, reported cut to KES 2,000 on 2026-08-24; about 33.55m bags to ~1.98m farmers since start; registration via KIAMIS | KES | https://streamlinefeed.co.ke/news/kenya-fertiliser-subsidy-guide-eligibility-prices-delivery ; https://ncpb.co.ke/wp-content/uploads/2024/11/GOVERNMENT-SUBSIDIZED-FERTILIZER-PROGRAM-FAQS.pdf | 2026-12-01 | search snippets only, pages not opened | "a subsidised 50 kg fertiliser bag would cost KES 2,000, down from KES 2,500" (secondary press, unverified) |
| Malawi FISP/AIP 2025/26 | subsidised fertiliser K10,000 per 50 kg for ~1.1m households (two bags plus 5 kg seed each); earlier AIP price K15,000 vs commercial K90,000 | MWK, 2025/26 | https://malawi24.com/2025/10/31/mutharika-cuts-aip-fertilizer-price-to-k10000/ ; https://malawifreedomnetwork.com/2025/09/09/chakwera-warns-saboteurs-as-government-sets-new-fertilizer-prices/ | 2026-12-01 | search snippets only | "FISP would return this farming season with fertilizer at K10,000 per 50-kilogram bag ... 1.1 million households, each receiving two bags" (press, unverified) |
| Rwanda fertiliser subsidy | 2025: urea 34%, DAP 44%, NPK 40% subsidy; Rwf61bn minerals fertiliser + Rwf14bn seeds planned; ~2 million registered farmers (Smart Nkunganire); mid-2026 urea raised to 45% | | https://allafrica.com/stories/202607030438.html ; https://www.africa-press.net/rwanda/economy/rwf75bn-in-agric-subsidies-and-farmer-payments | 2026-12-01 | search snippets only | "urea subsidy 34%, DAP 44%, NPK 17-17-17 40%" (press, unverified) |
| Effect on OAF | Kenya subsidy reduced OAF demand; Rwanda near market saturation | 2025 | AR | 2026-12-01 | p.4 | see section 2 |

## 7. Other programmes with at least a tenth of spending

| what | value | unit, currency, year | URL | retrieved | page/table | quote |
|---|---|---|---|---|---|---|
| Systems Change / partnerships (3.9m farmers; trees, rural retail, seed systems, coffee, extension) | net deficit 22.4m of ~106m total deficit (≈21%); spending: input sales 12.1m staff + 32.8m inputs; trees/other department costs 16.2m | USD, 2025 | FP | 2026-12-01 | p.2 | see section 1b; own impact claim $91 per farmer, SROI 15.8 |
| Trees: donor cost and benefit | $0.31 per incremental surviving tree (OAF projection); NPV per grevillea $7.53 (OAF) or $15.43 (Laterite RCT) | USD per tree | memo | 2026-12-01 | p.2 | see section 3b |
| Research and development (incl. M&E 6.0m) | 13.8m (≈5% of total) | USD, 2025 | FP | 2026-12-01 | p.2 | see 1b |
| Insurance | premium 2.30m, payouts 2.63m, farmer forgiveness 2.23m | USD, 2025 | AUD | 2026-12-01 | p.28 | see 1 |
| Solar | COGS 1.85m, falling | USD, 2025 | AUD | 2026-12-01 | p.8 | see 1 |
| Nigeria / Ethiopia / new countries | Nigeria revenue from farmers 10.6m; Nigeria 624,000 farmers; Ethiopia partnerships 152,000 with average partnership impact $438 | 2025 | AUD / AR | 2026-12-01 | AUD revenue note; AR p.5, p.7 fn.7 | see above |
| Carbon (PES) programmes Tanzania and Zambia | in R&D; carbon sequestration restricted release 1,894,959 | USD, 2025 | FP / AUD | 2026-12-01 | FP p.2; AUD p.28 | "growth in our Payments for Ecosystem Services carbon programs in Tanzania and Zambia" |

## Blind-rule incidents

- No evaluator cost-effectiveness figure (GiveWell, The Life You Can Save, Founders Pledge) appeared in search snippets; nothing followed or used.
- OAF's own interpretation memo of the Rwanda tree RCT (oneacrefund.org) mentions that Laterite's study was "GiveWell-funded" (section "Purpose of the GiveWell-funded Laterite study"). That is OAF's page; no GiveWell page was opened and no GiveWell figure was taken. The memo's SROI numbers ($50, $29, $24, $14 per donor dollar) are OAF's own, recorded only as OAF claims.
- The sandbox facts folder (facts/household_size.json) was opened once to see the DHS convention; its explainer text mentions GiveWell's choices, but I took no figure from it and re-pulled DHS directly from the DHS API.
- EIN was first guessed as 26-0361211 for one failed script run (no filing found); the correct EIN 20-3668110 came from a web search of OAF's own listing.

## Gaps

- Form 990 Part IX lines 5, 6, 8 (officer compensation, disqualified persons, pension contributions): not found as separate tags in the XML as parsed; only lines 7, 9, 10 recorded. The consolidated audited salaries and benefits (75.1m) are the better total.
- Audited statements do not break spending out by programme; programme breakdown is from OAF's non-GAAP "Financial Performance" PDF (donor-intended basis), not audited. Core programme (full-service) and Systems Change figures there are management allocations including overhead.
- No explicit "loan revenue vs interest and fee" split: farmer repayments are recorded as "revenue from sales to farmers and third parties" (161.5m), which includes third-party sales (e.g., agro-dealer input sales 42.3m, which sit in Systems Change) and so is larger than the core farmer revenue of 118.7m.
- Auditor's farmer count (5.6m) vs OAF's reported 5.9m: unexplained.
- Solar lights sold in 2025: no count found in the annual report text read (only cost of goods). Not found where the annual report states lights sold.
- Independent check of reach counts: none found; all reach figures are OAF administrative counts.
- Full-service impact by country in the annual report chart: labels read as +103, +112, +95, +232, +232 for Rwanda, Kenya, Burundi, Malawi, Nigeria; mapping from figure text order, not verified visually. Per-country % income gain given only for Malawi (60%).
- OAF's impact estimate relies on non-randomised neighbouring control farmers, measured in harvest year; no confidence interval published.
- Teso RCT: maize-only profit, one season, no consumption or total household income, no persistence beyond 2018 re-enrolment; effect of the programme on overall household consumption not measured. The 2014 RCT and 2009 J-PAL RCT write-ups were only seen as OAF's summary (2016 Comprehensive Impact Report); original reports and CIs not retrieved. OAF-run Teso/Agriculture-nutrition 2018 RCT (oneacrefund.org/publications) and solar-lamp RCT 2013 not opened. The Rwanda tree RCT final report PDF (6.9MB) was not read; only OAF's interpretation memo. Laterite Kenya tree report only skimmed. AEA RCT Registry, J-PAL and IPA pages not searched directly (a web search surfaced IPA's Goldilocks Toolkit case study, not opened; a Cornell NEUDC paper 513 "Information, credit, and inputs" also not opened and might be a separate OAF-related evaluation).
- No independent RCT of the full-service programme outside Kenya (Rwanda, Burundi, Malawi, Nigeria). Teso (2017, Kenya) is the only modern RCT of the core model; Kenya is now the smallest core market by farmers (184,000).
- Persistence/retention: only the 2016 report's ~75% retention (2015) and the Teso re-enrolment rate (66% control); no current multi-year enrolment or average years enrolled found in 2025 materials.
- Meta-analyses on agricultural extension, input credit, farmer field schools (3ie/Campbell/Cochrane): one Consensus search returned oversized output that I did not read; none recorded. Only the Campbell input-subsidy review (SD effects, no USD) was recorded. Jayne et al. fertilizer subsidy benefit-cost ratios not extracted (abstract only).
- Whether yield/profit gains translate into household consumption: no study found; only OAF descriptive shares (30% of incremental maize consumed; 15% increase in expenditure estimate for Kenya in 2016).
- Baselines: World Bank PIP rural/consumption-per-person for these countries not retrieved (only WDI national $3.00 headcounts). OAF farmer baseline survey numbers are from 2016 (Kenya only). Share of OAF farmers below poverty lines not found for 2025.
- Government subsidy programmes: Kenya, Malawi and Rwanda figures are from press snippets (not opened, secondary); official ministry/NCPB documents not read. Dates: Kenya KES 2,000 price is reported from 2026-08, after the FY2025 year.
- One Acre Stichting (Netherlands entity, income EUR 1.04m 2025) and OAF's 2025 annual PDF full-detail pages beyond p.15 not examined (consolidated statements already cover subsidiaries).
