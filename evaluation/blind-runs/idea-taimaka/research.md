# Research log: community-malnutrition-treatment (idea), blind run, "today" = 2018-12-31

Rules: only sources published on or before 2018-12-31; no incubator/funder report on the idea, no
evaluator assessment of an organisation running it, no page of such an organisation, no charityevals.org.

Tools: no Agent tool in this session, so no research subagent; I did the research myself. The Consensus
MCP (`mcp__Consensus__search`, `mcp__Consensus__get_full_text`) was available and used for the literature,
always with `year_max: 2018`; every paper kept is dated on or before 2018-12-31 (checked from the result's
date). Curl (`scripts/fetch.sh`) was refused by the proxy for every host tried (ebi.ac.uk, pmc.ncbi.nlm.nih.gov,
nigerianstat.gov.ng, unicef.org): pages were read with WebFetch instead (a summarising fetch: quotes marked
"via WebFetch" are the tool's reading of the page, to check against the page).

## Sources (URL, publication date, numbers taken)

| # | Source | Published | URL | Numbers taken |
|---|---|---|---|---|
| 1 | Olofin et al., Associations of suboptimal growth with all-cause and cause-specific mortality in children under five years: a pooled analysis of ten prospective studies, PLoS One 8(5): e64636 | 2013-05-29 | https://doi.org/10.1371/journal.pone.0064636 (full text via Consensus get_full_text) | Table 3, WHO 2006, minimally adjusted, 10 cohorts: WHZ < -3: HR 11.63 (9.84, 13.76); -3 to -2: 3.38 (2.86, 3.98); -2 to -1: 1.62 (1.41, 1.87). Table 4, 6 cohorts, maximally adjusted: 14.20 (7.98, 25.27); 3.47 (2.24, 5.36); 1.61 (1.08, 2.42). "maximally adjusted HRs ... lower ... by 0.8-6% for WHZ". Median 11 weeks from last measurement to death. "Another potential confounder is presence and severity of disease ... we could not adjust for disease status". |
| 2 | Garenne et al., Incidence and duration of severe wasting in two African populations, Public Health Nutrition 12(11):1974-82 | 2009-03-03 | https://doi.org/10.1017/s1368980009004972 (abstract and excerpts via Consensus) | Mean duration of episodes of severe wasting 7.5 months (7.4 and 7.8 months by WHZ, Niakhar and Bwamanda); case fatality 6 to 12%; incidence about 2% per child-semester. |
| 3 | Isanaka et al., Estimates of the duration of untreated acute malnutrition in children from Niger, Am J Epidemiol | 2011-03-04 | https://doi.org/10.1093/aje/kwq436 (abstract via Consensus) | Untreated MAM duration 75-81 days (WHZ), 101-116 days (MUAC); untreated SAM by WHZ 45 days. |
| 4 | James et al., Children with MAM with no access to supplementary feeding programmes ..., PLoS One | 2016-04-21 | https://doi.org/10.1371/journal.pone.0153530 (abstract via Consensus) | 884 MAM children (MUAC 110-125 mm), untreated, 7 months: 32.5% still MAM, 9.3% at least one SAM episode, 0.9% died; median time to recovery 9 (4-15) weeks. |
| 5 | LaGrone et al., Locally produced RUSF is an effective treatment of MAM in an operational setting, Ann Trop Paediatr 30(2) | 2010-06 | https://doi.org/10.1179/146532810x12703901870651 (abstract via Consensus) | 2,417 children, Malawi: 80% recovered, 4% defaulted, 0.4% died, 12% remained MAM, 3% SAM; up to 8 weeks; cost per child treated $5.39 (food). |
| 6 | Medoua et al., Recovery rate of children with MAM treated with RUSF or CSB+, Public Health Nutr | 2015-05-05 | https://doi.org/10.1017/s1368980015001238 | RUSF recovery 85% (73-97%); mean 44 days to recovery. |
| 7 | Lenters et al., Treatment of severe and moderate acute malnutrition in LMIC settings: systematic review, meta-analysis and Delphi, BMC Public Health 13(Suppl 3):S23 | 2013-09 | https://doi.org/10.1186/1471-2458-13-s3-s23 (abstract via Consensus) | Community treatment with RUTF: 51% more likely to recover than standard care; Delphi on case fatality and recovery, "true consensus was not achieved". (The 84% MAM recovery figure seen in another site model's explainer was not checked against the paper: not used.) |
| 8 | Collins et al., Key issues in the success of community-based management of severe malnutrition, Food Nutr Bull 27(3 Suppl) | 2006-09 | https://doi.org/10.1177/15648265060273s304 | 21 CTC programmes 2000-2005, 23,511 SAM cases: recovery 79.4%, mortality 4.1%, coverage about 73%. |
| 9 | Bachmann, Cost effectiveness of community-based therapeutic care for children with SAM in Zambia: decision tree model, Cost Eff Resour Alloc 7:2 | 2009-01-15 | https://doi.org/10.1186/1478-7547-7-2 | Cost per child $203 (95% CI 139-274; RUTF 36%); expected death within one year 9.2% with CTC vs 20.8% untreated (risk difference 11.5%, 0.4-23.0%); $1,760 per life saved; $53 per DALY. |
| 10 | Isanaka et al., Cost analysis of the treatment of SAM in West Africa, Matern Child Nutr | 2016-12-05 | https://doi.org/10.1111/mcn.12398 (abstract via Consensus) | MSF Niger, 2015 prices: €148.86 per child treated; outpatient €75.50 per child (therapeutic food €32.98, personnel €26.70); inpatient €134.57; 43% also inpatient. |
| 11 | Rogers et al., Cost-effectiveness of the treatment of uncomplicated SAM by CHWs ... rural Mali, Hum Resour Health 16 | 2018-02-20 | https://doi.org/10.1186/s12960-018-0273-0 | Per child treated $244 (CHW), $442 (OTP) base case; $238 / $188 scenario; table 7: Bangladesh $165, Ethiopia $135, Malawi $169, Zambia $203 per treated case. |
| 12 | Tekeste et al., Cost effectiveness of community-based and in-patient therapeutic feeding programs to treat SAM in Ethiopia, Cost Eff Resour Alloc 10:4 | 2012-03-19 | https://doi.org/10.1186/1478-7547-10-4 | CTC $134.88 per child; RUTF 43.2% of institutional costs; CTC death rate 1.2%, cure 94.3%. |
| 13 | Puett et al., Cost-effectiveness of CMAM by CHWs in southern Bangladesh, Health Policy Plan | 2012-08-09 | https://doi.org/10.1093/heapol/czs070 | $26 per DALY averted (CHW CMAM). Cross-check only. |
| 14 | Wilford et al., Cost-effectiveness of CMAM in Malawi, Health Policy Plan | 2011-03-04 | https://doi.org/10.1093/heapol/czr017 | $42 per DALY (base). Cross-check only. |
| 15 | Chitekwe et al., MUAC-based case-detection, admission and discharging ... large-scale CMAM program in Nigeria, Arch Public Health 76:19 | 2018-04-09 | https://doi.org/10.1186/s13690-018-0266-4 | Nigeria CMAM since 2009, in 11 states; Katsina and Jigawa records 2010-2013 (n = 102,245); better state, latest year: 87.1% cured, 9.2% defaulted, 2.9% non-recovered, 0.7% transferred, 0.2% died; median admission MUAC 109 mm, median age 13 months; SQUEAC/SLEAC coverage about 38% (2013) and 37% (2014). |
| 16 | Farouk et al., Improving the outcome of SAM by community-based management, J Health Res Rev 3(1) | 2016 | https://doi.org/10.4103/2394-2010.177492 (abstract via Consensus) | Jigawa, 16 UNICEF-assisted OTP sites, July 2010-Aug 2011: admissions 12% of the SAM target population; of exits 58% cured, 40% defaulted, 2% died; only 27% of government facilities in those LGAs used for CMAM. |
| 17 | Rogers et al., Coverage of community-based management of SAM programmes in 21 countries, 2012-2013, PLoS One | 2015-06-04 | https://doi.org/10.1371/journal.pone.0128666 | Mean coverage 38.3% across 44 assessments; main barriers: awareness, distance/opportunity cost. |
| 18 | Álvarez Morán et al., The effectiveness of treatment for SAM delivered by CHWs compared to a traditional facility based model, BMC Health Serv Res (Mali RCT) | 2018-03-27 | https://doi.org/10.1186/s12913-018-2987-z | Coverage 86.7% (CHW arm) vs 41.6%; cure 94.2% vs 88.6%; mortality 0.9% vs 0.8%. |
| 19 | Sachdev et al., Survival and recovery in severely wasted under-five children without CMAM, Indian Pediatr | 2017-07-11 | https://doi.org/10.1007/s13312-017-1142-y | Rural India, untreated WHZ < -3: case fatality 1.2-2.7% over ~7 months; 31% recovered spontaneously. (Low-mortality setting: low end of untreated risk.) |
| 20 | National Bureau of Statistics, National Nutrition and Health Survey (NNHS) 2018: Report on the nutrition and health situation of Nigeria | report dated June 2018, foreword October 2018, launched 2018-11-21 (PRNigeria, https://prnigeria.com/2018/11/21/health-fg-unviels-2018-nnhs-report) | https://nigerianstat.gov.ng/download/839 (via WebFetch) | Children 6-59 months, WHZ: national GAM 7.0, MAM 5.5, SAM 1.5%; North West GAM 8.3, MAM 6.4, SAM 2.0%; North East 8.7/6.8/1.9; Jigawa (n = 754) GAM 12.5 (10.2-15.2), MAM 10.9 (8.8-13.3), SAM 1.6 (0.0-3.1). MUAC (Table 1): NW GAM 5.7%, SAM 1.4%; NE GAM 5.8%, SAM 1.5%. Other states' rows came out misaligned from the fetch: not used. |
| 21 | National Bureau of Statistics, Demographic Statistics Bulletin 2017 | May 2018 | https://nigerianstat.gov.ng/download/775 (via WebFetch) | Jigawa projected population 2016: 5,828,163 (Table 1). |
| 22 | National Population Commission and ICF, 2013 Nigeria DHS: North West fact sheet | 2014 | https://www.dhsprogram.com/pubs/pdf/OF23/OF23NW.pdf (via WebFetch, layout scrambled) | North West, 10 years before the survey, per 1,000 live births: under-five 185, infant 89, neonatal 44, post-neonatal 46, child 105 (matched by arithmetic: 44 + 46 ≈ 89; 1 − (1 − .089)(1 − .105) ≈ .185). Deaths 1-59 months per birth = (185 − 44) / 1000 = 0.141. To check against the page. |
| 23 | NBS and UNICEF, Multiple Indicator Cluster Survey 2016-17, survey findings report | October 2017 (revised edition) | https://www.unicef.org/nigeria/media/1406/file/Nigeria-MICS-2016-17.pdf (via WebFetch; only the summary was readable) | National: wasting 10.8%, severe 2.9%; under-five mortality 120, infant 70, neonatal 39 per 1,000 (5 years before the survey). Zone tables CM.3, NU.2 not readable. |
| 24 | NBS and UNICEF, Summary findings of cross-sectional nutrition survey, Northern Nigeria, February 2012 | 2012 | https://www.nigerianstat.gov.ng/download/79 (via WebFetch) | Context only: Jigawa GAM (WHZ) 8.0%, SAM 1.5%; MUAC GAM 10%, SAM 2%. |
| 25 | Adeyemi et al., How to strengthen the CMAM programme in Northern Nigeria ... (WINNN operations research) | 2014-11-06 | https://doi.org/10.6084/m9.figshare (Consensus record w:5acf16b5) | WINNN (DFID) CMAM in five northern states: ACF in Jigawa and Yobe, Save the Children in Zamfara, Kebbi and Katsina, with UNICEF and state governments. |
| 26 | National nutrition in-house: NBS NNHS 2015 data catalogue | 2016 | https://www.nigerianstat.gov.ng/nada/index.php/catalog/53 | Found in search, not used (2018 edition available). |

Shared facts read (the site's, used whatever their date): @relief_development.sam_treatment_deaths_averted_share
(60%, 40-80%), @relief_development.health_programme_illness_value_ratio, @moral_weights.uov_per_death_under5,
@new_charity.*, @meta.success_chance_new_org, @staff_pay.*, @givewell_shared.uov_per_stillbirth (template).
Not used: @givewell_common.false_monitoring_results_malnutrition, misappropriation_without_monitoring_results,
risk_of_wastage_double_treatment: their sources are redacted "(removed for a blind run)", which marks them as
taken from an evaluator's malnutrition-treatment CEA; using them would bring that analysis in, so the
downside risks are our own judgment instead.

## Searches and what was seen

- Consensus: "community-based management of severe and moderate acute malnutrition mortality, recovery,
  cost-effectiveness" (year_max 2018, 40 papers); Olofin; wasting duration; SAM treatment cost Nigeria;
  MAM treatment cost; CMAM coverage northern Nigeria. All results dated ≤ 2018-12-31 by Consensus;
  Goudet 2018-11-09 (Mumbai) seen, not used; ComPAS protocol (Bailey) seen, not used (a protocol, no results).
- Web: NNHS 2015/2018 state tables; MICS 2016-17 zone mortality; NDHS 2013 zone mortality; Jigawa population.
  A web search result for Nigeria child mortality listed post-cutoff papers (PMC 2020, 2022, 2025
  ResearchGate items): not opened. No result about an organisation that took up the idea after 2018 was
  shown or followed. No incubator or evaluator page on the idea was opened.

## Gaps

- MICS 2016-17 and NDHS 2013 zone tables could not be read in full (WebFetch reads only the summary, curl
  refused): the North West mortality figure is the 2013 DHS fact sheet's 10-year figure, matched by arithmetic.
- No state-level MUAC prevalence for Jigawa (NNHS 2018 Table 7 not in the fetched text): NW zone used.
- No published accounts of a new NGO starting CMAM in Nigeria within the cutoff: the reach judgment is
  anchored on OTP site throughput in Nigeria's CMAM programme (Chitekwe 2018, Farouk 2016) and the budget.
- No 2017-18 UNICEF RUTF price read from a primary page; RUTF's share of cost is from the cost studies.
- Population share aged 6-59 months: judgment (no table read).

## Added during the self-audit

| # | Source | Published | URL | Numbers taken |
|---|---|---|---|---|
| 27 | Alabi et al., Nahuche HDSS profile, Int J Epidemiol 43(6) | 2014-11-14 | https://doi.org/10.1093/ije/dyu197 (abstract via Consensus) | "the 2013 Nigeria Demographic and Health Survey estimated an under-five mortality rate of 185 deaths per 1000 live births for the north-west geo-political zone compared with a national average of 128": confirms the DHS fact-sheet figure. |
| 28 | Morakinyo and Fagbamigbe, Neonatal, infant and under-five mortalities in Nigeria: trends 2003-2013, PLoS One | 2017-08-09 | https://doi.org/10.1371/journal.pone.0182990 | National U5M per 1,000: 201 (2003), 157 (2008), 128 (2013): the trend behind mortality_trend_adj. |

Note on row 26 above: it is the NBS NNHS 2015 data catalogue (found, not used).
