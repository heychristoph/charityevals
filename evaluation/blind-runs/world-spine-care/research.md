# Research log: World Spine Care (build-cea blind backtest), started 2026-12-01

No Agent tool available in this session: research done by the builder directly (no sonnet subagent).

## Sources visited
| what | value | unit/year | URL | retrieved | page | quote |
|---|---|---|---|---|---|---|
| org description | clinics in Botswana, DR, Cross Lake (Canada), Ghana, India, South Africa; "8 clinics in 6 countries" since 2011; "80,000+ patient visits"; 80 volunteers | cumulative | https://worldspinecare.org | 2026-12-01 | home | "80,000+ patient visits" |
| entities | five charitable entities: Botswana, Canada, South Africa, US, UK | | https://www.worldspinecare.org/about | 2026-12-01 | about | "five healthcare-focused charitable entities registered in Botswana, Canada, South Africa, the United States, and the United Kingdom" |
| WSC Europe | "registered non-profit organization in the United Kingdom"; collaboration with MGM Institute School of Physiotherapy, Navi Mumbai | | https://www.worldspinecare.org/europe | 2026-12-01 | | |
| US entity (EIN 27-0360389) 990 totals | 2025: rev 191,106 exp 218,890; 2024: rev 277,209 exp 49,752; 2023 (990-EZ): rev 52,974 exp 106,978; 2022 exp 95,690; 2021 exp 64,685; 2019 exp 148,781 | USD, calendar FY | https://projects.propublica.org/nonprofits/organizations/270360389 | 2026-12-01 | summary table | officers $0 |

Notes: scripts/irs-990.py failed (IRS index 403 through proxy). worldspinecare.org blocks curl via proxy (CONNECT 403); WebFetch works (paraphrases).
| WSC UK (charity 1167251) | FYE 2025-03-31: income £2,064, expenditure £2,645; FYE 2024 exp £0; 2023 £4,161 | GBP | https://opencharities.uk/ew/1167251.md | 2026-12-01 | financial history | no employees |
| WSC Canada BN 840328488RR0001 | Health Canada SUAP grant $580,369, Sep 29 2022 - Mar 31 2024, Cross Lake | CAD | https://search.open.canada.ca/grants/record/hc-sc%2C271-2022-2023-Q2-00045%2Ccurrent | 2026-12-01 | | "To strengthen responses to drug and substance use issues in Canada." |
| WSC Canada T3010 FPE 2024-12-31 (CRA open data, datastore 2024 Financial data, resource e545170c-3689-4833-b2a8-e9e83100ab59) | 4700 total revenue 161,768; 4540 federal govt 71,974; 4500 receipted gifts 71,646; 4510 gifts from charities 15,000; 4810 prof/consulting fees 64,483; 4920 other 218,743; 4950 total exp before gifts 325,419; 5000 charitable activities 287,556; 5010 mgmt/admin 25,973; 5020 fundraising 11,891; 5100 total 325,419 | CAD | https://open.canada.ca/data/api/action/datastore_search?resource_id=e545170c-3689-4833-b2a8-e9e83100ab59&q=840328488RR0001 | 2026-12-01 | | |
| WSC Canada Sched 2 FPE 2024 | field 200 (total expenditures on activities outside Canada) 107,096 | CAD | https://open.canada.ca/data/api/action/datastore_search?resource_id=600fa0f0-6410-493e-a891-1ac25ddf8004&q=840328488RR0001 | 2026-12-01 | | |
| WSC Canada programmes FPE 2024 (resource 1f16eb1b-...) | OP: "PROVIDING AND OPERATING SPINAL CARE CLINICS IN THE NATION OF DOMINICAN REPUBLIC AND BOTSWANA" + public education; NP: research, GSCI, Health Canada grant, Cross Lake clinic opened Oct 2023, 2024-25 funding from CCRF and CCA | | https://open.canada.ca/data/api/action/datastore_search?resource_id=1f16eb1b-cc03-4c95-a81c-0fdc0722c5ee&q=840328488RR0001 | 2026-12-01 | | |
| WSC Canada T3010 FPE 2023-12-31 (resource 0b9b4b01-...) | 4700 revenue 475,853; 4540 federal 248,778; 4530 non-receipted 150,000?; 4810 fees 96,909; 4920 other 260,289 ("CONTACT PERSONNEL CLINICAL SERVICES OVERHEAD"); 5000 charitable 410,618; 5010 mgmt 27,834; 5100 total 438,452 | CAD | https://open.canada.ca/data/api/action/datastore_search?resource_id=0b9b4b01-5cb6-4981-b007-ae88f48cc799&q=840328488RR0001 | 2026-12-01 | | |
| ISSLS chapter (Haldeman et al., data Jan 2015-Dec 2016) | Mahalapye 779 new pts / 6,486 visits; Shoshong 684 / 6,103; Moca 353 / 3,332; Ghana 74 / 598 (from Mar 2016); India 59 / 235 (from Nov 2016). Botswana MoH provides space, staff, interpreters; Ghana "fully supported and funded by GHS"; MGM provides space and staff; patients not charged by WSC | count | https://www.wheelessonline.com/ISSLS/section-6-chapter-1-world-spine-care-a-charity-providing-spine-care-in-botswana-dominican-republic-india-and-ghana/ | 2026-12-01 | Table 1-2 | |
| 2019 report blog | "over 11,000 patient encounters this year" across 6 clinics in 4 countries; >47,000 since inception; "almost exclusively by volunteers" | | https://wscdev.squarespace.com/blog/world-spine-care-2019-report | 2026-12-01 | | |
| 10-years blog (Oct, ~2021/22) | >50,000 treatments; >60 volunteers since 2011 | | https://wscdev.squarespace.com/blog/10-years-of-bringing-quality-spine-care-to-the-people-who-need-it-most | 2026-12-01 | | |
| BH3 Gaborone blog 2026-04-30 | "well over 10,000 patient visits" since March 2021; free to patients; Bloch Family Trust pays admin costs; govt provides space | | https://www.worldspinecare.org/blog/5-years-of-spine-care-in-urban-botswana-respite-and-inspiration | 2026-12-01 | | |
| WSC Africa | NPO South Africa reg 320/504; Hoedspruit Clinic, Limpopo | | https://www.worldspinecare.org/africa | 2026-12-01 | | |
| Cross Lake | Health Canada SUAP, aims to "reduce barriers to conservative spine care and minimize opioid exposure in Cross Lake"; ~8,500 people on reserve | | https://www.worldspinecare.org/blog/health-canada-fund-spine-care-project-pimicikamak-okimawin-cross-lake | 2026-12-01 | | |
| US 990 API detail | 2024: totfuncexpns 49,752, contributions 275,810, no salaries; 2025 990 exp 218,890 (Part IX detail not retrievable: S3 redirect URL too long for WebFetch; XML robots-disallowed; curl blocked) | USD | https://projects.propublica.org/nonprofits/api/v2/organizations/270360389.json | 2026-12-01 | | |
| Cross Lake (Tavares et al., JCCA 2025;69(4):348-364) | pre-post chart review; opioid prescriptions 21.9% (9/41) -> 8.2% (4/49); able to work/daily activities 58.5% -> 85.7%; unpublished report cited: 232 unique patients and 1,384 visits Oct 2023 - May 2025 | | https://chiropractic.ca/wp-content/uploads/2026/01/D201303453_Chiro_69_4_B_Tavares.pdf | 2026-12-01 | Discussion | "may be associated with reduced use of imaging and common medications" |
| Moca case series (da Silva-Oolup et al. 2020, Chiropr Man Therap 28:3) | 42 new patients late 2015; LBP 40.5% primary; pain 5.3/10; Spine Functional Index 12.0/25; baseline only, no outcomes | | https://link.springer.com/article/10.1186/s12998-019-0294-3 | 2026-12-01 | | |
| Hayden et al. 2021 Cochrane CD009790 exercise for chronic LBP | vs no treatment/usual care/placebo at earliest follow-up: pain MD -15.2 (95% CI -18.3 to -12.2) of 100; functional limitations MD -6.8 (-8.3 to -5.3); vs manual therapy no difference (MD 1.0) | 0-100 | https://doi.org/10.1002/14651858.cd009790.pub2 (via Consensus search abstract) | 2026-12-01 | abstract | "moderate-certainty evidence that exercise treatment is more effective ... (MD -15.2, 95% CI -18.3 to -12.2)" |
| Verville et al. 2023 (WHO guideline SR) | exercise vs no intervention: pain SMD -0.33 (-0.58 to -0.08); function SMD -0.31 (-0.57 to -0.05) | SMD | https://doi.org/10.1007/s10926-023-10124-4 | 2026-12-01 | abstract | |
| GBD 2021 LBP (Lancet Rheumatol 2023) | 2020: 619M prevalent (554-694M); 69.0M YLDs (47.9-88.9M); Caribbean 3.03M / 338k YLD; six severity states from MEPS and US claims | | https://doi.org/10.1016/S2665-9913(23)00098-X (full text via Consensus get_full_text) | 2026-12-01 | table 1 | |
| IRS yearly average | Canada 2024: 1.370 CAD per USD | | https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates | 2026-12-01 | | |

## Blind-rule notes
- No HLI page opened. No search snippet so far showed an evaluator cost-effectiveness figure for WSC.
- Consensus tool available (coordinator update): used for Hayden 2021, Verville 2023, GBD 2021 LBP full text.

## Gaps
- No consolidated accounts for the five WSC entities; Botswana and South Africa entities publish nothing found. US 990 Part IX detail (functional split, Schedule F) not retrievable (ProPublica renders by JS; S3 redirect too long; XML robots-disallowed; curl blocked by proxy; IRS TEOS index 403).
- No annual visit counts after 2019 (11,000 encounters in 2019); cumulative 80,000+ on homepage (2026). No outcome data for any WSC clinic (no follow-up measures published).
- CRA open data fetched via CKAN datastore API (WebFetch); charitydata.ca and CRA listing pages need JS or blocked.

## Build notes (2026-12-01)
- Family direct-health, illness in DALYs via dalys_illness_averted_per_person; two branches (lmic_ clinics abroad, cl_ Cross Lake + research). Year 2024 (CY; WSC Canada FPE 2024-12-31; US 990 TY2024).
- Facts added: fx.usd_per_cad_2024 (0.7299, IRS); gbd_disability_weights.low_back_pain_average (0.111, 0.077-0.144). Waiver INV-26 for a coincidental 0.111 in dimagi-commcare-connect-2023.
- Result 0.00429 DALYs/$1000 (sim 5-95%: 0.00128-0.0153; joint 8.1e-6 - 0.30).
- No Agent tool: audit-cea subagent rounds not run; mechanical audit (audit-model, preflight, check.ts, normalization-audit) clean.
- Proposal written: templates/proposals/2026-12-01-direct-health-chronic-pain-care.md
