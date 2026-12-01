# Research log: sms-immunisation-reminders (blind run, today = 2020-06-30)

Rules: only sources published on or before 2020-06-30. No incubator/funder report on this idea, no page of an
organisation that took it up, no evaluator assessment of one, no charityevals.org.
Tools: Consensus search (year_max 2020; post-cutoff results dropped), WebSearch, WebFetch.
No Agent/subagent tool was available in this run: research done by me directly (skill wanted a sonnet subagent).

## Literature: SMS reminders and immunisation

| # | Source | Published | Number taken | Note |
|---|---|---|---|---|
| L1 | Mekonnen ZA et al., Effect of mobile text message reminders on routine childhood vaccination: SR and MA, Systematic Reviews 8:154, doi:10.1186/s13643-019-1054-0 (https://link.springer.com/article/10.1186/s13643-019-1054-0) | 2019-06-28 | pooled RR 1.11 (1.05-1.17), 10 studies, I2 64%; predictive interval 0.95-1.29; LMIC subgroup RR 1.13 (1.06-1.21), I2 70%; HIC 1.06 (0.96-1.18) | studies: Kenya x2, Nigeria, Guatemala, Zimbabwe, USA x5; enrolled at facilities, phone owners |
| L2 | Gibson DG et al., M-SIMU cluster RCT Kenya, Lancet Glob Health 2017, doi:10.1016/S2214-109X(17)30072-4 | 2017-03 | full immunisation at 12 mo: control 82% (296/360), SMS only 86% (332/388) (n.s.); SMS+200 KES 90% RR 1.09 (1.02-1.16) | high baseline |
| L3 | Ekhaguere OA et al., PRIMM RCT Nigeria, BMJ Glob Health 2019, doi:10.1136/bmjgh-2018-001232 | 2019-04 | Penta3 at 18 wk 86% vs 81% RR 1.05 (0.98-1.13); measles at 12 mo 74% vs 66% RR 1.12 (1.01-1.25); call + text | |
| L4 | Bangure D et al., SMS RCT Kadoma Zimbabwe, BMC Public Health 2015, doi:10.1186/s12889-015-1470-6 | 2015-02 | 14-week coverage 95% vs 75% | urban, small (n=304) |
| L5 | Seth R et al., Mobile phone incentives for childhood immunizations in rural India, Pediatrics 2018, doi:10.1542/peds.2017-3455 | 2018-04 | coverage end of study: control 41.7%, mobile reminders 40.1%, reminders + Rs30 incentive 50.0%; reminders alone no effect | rural India (n=549), 83.6% mothers no schooling |
| L6 | Uddin MJ et al., mTika Bangladesh, Vaccine 2016, doi:10.1016/j.vaccine.2015.11.024 | 2015-11 | quasi-experimental: full vaccination DID +29.5 pp rural, +27.1 pp urban | non-randomised, health-worker app + SMS |
| L7 | Kazi AM et al., SMS RCT Pakistan, JMIR Public Health Surveill 2018, doi:10.2196/publichealth.7026 | 2018-03 | only per-protocol 6-wk visit significant (96.0% vs 86.4%); consistently higher but n.s. | |
| L8 | Dissieka R et al., Cote d'Ivoire RCT, J Public Health Afr 2019, doi:10.4081/jphia.2019.1032 | 2019-06 | completed all 5 visits 58.3% vs 35.7% | voice or SMS + recall |
| L9 | Oliver-Williams C et al., mHealth vaccination 21 LMICs SR, JMIR mHealth uHealth 2017, doi:10.2196/mhealth.7792 | 2017-10 | 9 of 21 studies in India; "potential seems clear, the evidence ... is not" | |
| L10 | Domek GJ et al., Guatemala RCT, Vaccine 2019, doi:10.1016/j.vaccine.2019.08.046 | 2019-09 | high completion both arms, n.s. | |

Dropped as after the cutoff (seen in search results, not used): Yunusa U et al. Vaccine 2020-12 (MA); Oladepo O et al.
Health Promot Int 2020-10; Kawakatsu Y et al. Vaccine 2020-08 (Lagos CEA of SMS); Johri M et al. JMIR mHealth 2020-09
(Tika Vaani, UP); Abdullah S et al. Eur J Public Health 2020-09 (Pakistan); Oyo-Ita Cochrane review shown in its 2023
update (the 2016 version, doi:10.1002/14651858.CD008145.pub3, is pre-cutoff; not used for numbers).

## Scale, baselines and mortality (India)

| # | Source | Published | Number taken |
|---|---|---|---|
| S1 | NFHS-4 (2015-16) state fact sheet, Madhya Pradesh, IIPS / DHS Program, https://dhsprogram.com/pubs/pdf/OF31/OF31.MP.pdf | 2016-17 (fieldwork Jan-Jul 2015) | fully immunised 53.6%; BCG 91.6%; DPT3 73.4%; measles 79.6%; polio3 63.6%; institutional births 80.8%; women with own mobile 28.7%; IMR 51, U5MR 65 |
| S2 | NFHS-4 state fact sheets (Andhra, Bihar, Goa), https://www.aidsdatahub.org/sites/default/files/resource/national-family-health-survey-4-2015-2016-india-state-fact-sheet.pdf | 2016-17 | Bihar: fully immunised 61.7%, DPT3 80.2%, measles 79.4%, women's own mobile 40.9%, U5MR 58 |
| S3 | SRS Bulletin 2020 Vol 53 No 1 (reference year 2018), Registrar General of India, https://new.census.gov.in/nada/index.php/catalog/34813/download/38501/SRS_Bulletin_2020_Vol_53_No_1.pdf | 2020-05 | CBR India 20.0, MP 24.6, Bihar 26.2, UP 25.6; IMR India 32, MP 48 |
| S4 | Census of India 2011, MP population 72,626,809; decadal growth 2001-11 20.35%, https://www.census2011.co.in (verified) | 2011 | used for MP births (projected 2020 ~83M) |
| S5 | Liu L et al., National, regional and state-level all-cause and cause-specific under-5 mortality in India 2000-15, Lancet Glob Health 2019, doi:10.1016/S2214-109X(19)30080-4 | 2019-05 | 2015: 25.121M live births, 1.201M under-5 deaths; 1-59 months: pneumonia 154,511, diarrhoea 107,415, meningitis 26,001, measles 22,703 (14,319-34,250) |
| S6 | Wahl B et al., Burden of S. pneumoniae and Hib disease ... 2000-15, Lancet Glob Health 2018, doi:10.1016/S2214-109X(18)30247-X; and India subnational paper Lancet Glob Health 2019, doi:10.1016/S2214-109X(19)30081-6 | 2018-06; 2019-05 | India 2015: pneumococcal deaths 68,700 (44,600-86,100), Hib 15,600 (9,800-21,500) at 1-59 months; Hib vaccine coverage <50% nationally after 2011 introduction; UP started Hib Dec 2015 |
| S7 | Tate JE et al., Rotavirus mortality <5 2000-2013, Clin Infect Dis 2016, doi:10.1093/cid/civ1013 | 2016-04 | India 2013: 47,100 rotavirus deaths; global rotavirus share of diarrhoea admissions 37% (2013) |
| S8 | Fadel SA et al., cause-specific child mortality India 2000-15, Lancet 2017, doi:10.1016/S0140-6736(17)32162-1 | 2017-09 | 1-59 month mortality fell 5.9% a year 2005-15; measles 1-59 mo rate 0.3/1000 LB in 2015 (MDS) |
| S9 | Lok Sabha unstarred question 6556 (6 April 2018), https://eparlib.nic.in/bitstream/123456789/768632/1/AU6556.pdf | 2018-04 | PCV (2017) in Himachal, 17 districts of Bihar, 6 of UP; rotavirus vaccine in 9 states incl. MP, Rajasthan |
| S10 | MCTS assessment: Nagarajan P et al., An in-depth assessment of India's MCTS in Rajasthan and UP, BMC Health Serv Res 15 (2015), https://link.springer.com/article/10.1186/s12913-015-0920-2 | 2015 | UP: phone field mandatory, so health worker's number entered when the beneficiary's was missing; data-quality scores Rajasthan 33-34%, UP 18-25%; UP 43% of children had no MCTS profile |
| S11 | GSMA, mHealth Kilkari case study, https://www.gsma.com/mobilefordevelopment/wp-content/uploads/2016/10/mHealth-Kilkari-a-maternal-and-child-health-service-in-India.pdf | 2016-10 | Kilkari: weekly IVR calls from pregnancy to child's 1st birthday, numbers from MCTS; 6 EAG states incl. MP in 2016; ~2M subscribers in first 12 months; 42% listen to 75-100% of each call; IVR INR 0.50/min (Bihar pilot 2013) |
| S12 | ARMMAN Annual Report 2018-19, https://armman.org/wp-content/uploads/2025/12/ARMMAN-Annual-Report-2018-19.pdf (report for FY2018-19; copy uploaded later) | 2019 (FY report) | mMitra (since 2013): 291,620 enrolled in FY2018-19, 2.0M cumulative; Kilkari 10.8M subscribers by March 2019 (13 states); ~100 staff |
| S13 | YourStory, Khushi Baby (Nov 2019), https://nextjs-prod.yourstory.com/socialstory/2019/11/khushi-baby-mothers-newborns-vaccinations-last-mile-healthcare | 2019-11 | founded 2014 Udaipur; ~40,000 mothers and infants reached; 400 villages; core team 23 |

## Costs

| # | Source | Published | Number taken |
|---|---|---|---|
| C1 | Rodrigues R et al., Mobile phones to support ART adherence: what would it cost the Indian NACP? J Int AIDS Soc 2014, doi:10.7448/IAS.17.1.19036 | 2014 | INR 79-110 (USD 1.27-1.77) per patient per year for weekly call/SMS reminders, all-in |
| C2 | Chatterjee S et al., Variation in cost and performance of routine immunisation service delivery in India, BMJ Glob Health 2018, doi:10.1136/bmjgh-2018-000794 | 2018-06 | US$2.29 per dose delivered incl. vaccine; US$31.67 per DTP3-vaccinated child (2017 prices); 57% personnel; India budgets ~US$25 per child |
| C3 | Prinja S et al., ReMiND mHealth cost, UP, BMC Pregnancy Childbirth 2018, doi:10.1186/s12884-018-2019-3 | 2018-10 | context: CHW app INR 1,294 (US$20.5) per registered woman; scale-up INR 4.39 per capita |
| C4 | Sentience Institute Form 990 2018, https://Sentienceinstitute.org/downloads/SI_990_2018.pdf | 2019 | programme service $143,083 of $188,418 (76%) in its second year: programme-share anchor (small young charity; other field) |
| C5 | ProPublica, New Incentives (EIN 45-2368993) | n/a | total expenses 2016 $1.01M, 2017 $1.33M, 2018 $1.73M, 2019 $3.11M; no functional split on the page (context only) |

Not found / not accessible: pre-2020 Form 990 functional split for a young global-health charity in India (Fortify
Health's page showed only e-postcards); a pre-2020 dated bulk-SMS price list for India (current price pages only, not
used); MCTS/RCH phone-number validity rates (PMC copy blocked by a reCAPTCHA; the BMC copy gives data quality only).

## Blind-rule notes
- No incubator idea report, no page of any organisation running SMS immunisation reminders in India, no evaluator
  assessment read. Search results showing post-cutoff papers were dropped (listed above).
- ARMMAN's 2018-19 annual report is a later upload of a pre-cutoff report; used for reach only (ARMMAN runs maternal
  voice messages, not this idea).

## Added after round 1
| # | Source | Published | Numbers taken |
|---|---|---|---|
| L11 | Lucero MG et al., PCV for VT-IPD and X-ray pneumonia in children <2, Cochrane CD004977, https://doi.org/10.1002/14651858.CD004977.pub2 | 2009-10 | VE all-serotype IPD 58% (29-75%); VT-IPD 80% (58-90%) |
| S8b | Fadel 2017 (S8) Million Death Study measles rate 0.3 per 1,000 live births (2015), blended with Liu 2019's 22,703 (14,319-34,250) for measles_deaths_2015 = 15,000 (7,500-34,250) | 2017-09 | as stated |
| S14 | Kilkari first-phase states' births: SRS Bulletin May 2020 birth rates x populations, about 11M a year (UP ~5.8M, MP ~2.0M, Rajasthan ~1.8M, Jharkhand ~0.9M, Odisha ~0.7M, Uttarakhand ~0.2M); GSMA 2016's ~2M first-year subscribers = about a fifth | 2020-05 / 2016 | share_births_enrolled_full_scale best 0.25 |
| S15 | Liu et al. 2019 national U5MR 2015 47.8 per 1,000 vs NFHS-4 MP 65 -> 1.36 | 2019 | state_vs_national_mortality |

## Audits
- Round 1 (audits/audit-r1.md): self-audit, not independent (no subagent tool; coordinator: "self-audit. Start it now as a separate pass, flagged not independent; no auditor file will arrive."). Fix needed: 2 medium, 4 low. Result 0.583 -> 0.511 years per $1,000.
- Round 2 (audits/audit-r2.md): self-verification, not independent. Pass; no high or medium.

## Tools
Consensus was available and used (year_max 2020; post-cutoff papers dropped) for: SMS reminder trials and meta-analyses, Indian cause-specific child mortality, pneumococcal/Hib and rotavirus burden, immunisation delivery costs, SMS programme cost studies, the PCV Cochrane review.
