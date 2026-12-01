# Research log: structured-pedagogy-and-lesson-plans-idea (blind run, today = 2024-02-29)

Full research notes (sonnet subagent): ../structured-pedagogy-and-lesson-plans-idea/research-notes.md (every row has URL, publication date, year described, quote).
Blind rules: the incubator's own report/CEA on the idea was not opened or searched; no organisation founded for the idea read; charityevals.org not read; no git history.

## Sources used in the model (URL, publication date, numbers taken)

| source | URL | published | numbers taken |
|---|---|---|---|
| Piper, Zuilkowski, Dubeck, Jepkemei, King, "Identifying the essential ingredients to literacy and numeracy improvement: teacher professional development and coaching, student textbooks, and structured teachers' guides", World Development 106 (PRIMR DFID RCT, Kenya 2013-14) | https://doi.org/10.1016/j.worlddev.2018.01.018 | 2018-03-27 | full-package effect 0.83 SD (avg grades 1-2, 3 subjects, ~17 months); 0.44 SD without guides; 0.20 SD training+coaching only; costs per pupil $5.63 training+coaching, $2.38 books, $0.16 guides (total $8.17) |
| Piper, DeStefano, Kinyanjui, Ong'ele, "Scaling up successfully: Lessons from Kenya's Tusome national literacy program", J. Educational Change 19 | https://doi.org/10.1007/s10833-018-9325-4 | 2018-07-11 | 0.6-1.0 SD after one year at national scale (before/after, no counterfactual, implementer-authored); 6 training days at scale vs 10 in PRIMR; 15:1 schools per coach; Literacy Boost no effect when run by the ministry |
| Jukes et al., "Improving literacy instruction in Kenya through teacher professional development and text messages support: a cluster randomized trial", J. Research on Educational Effectiveness | https://doi.org/10.1080/19345747.2016.1221487 | 2016-10-21 | literacy effects up to 0.64 SD after 2 years; dropout 5.3% to 2.1% |
| Kerwin and Thornton, "Making the Grade: The Sensitivity of Education Program Effectiveness to Input Choices and Outcome Measures", Review of Economics and Statistics 103(2) | https://doi.org/10.1162/rest_a_00911 | 2021 (online 2020) | NULP full version 0.64 SD reading (2 years); reduced-cost version insignificant reading gains, -0.33 SD advanced writing |
| "Reading for Life: Lasting Impacts of a Literacy Intervention in Uganda" (working paper, via Consensus) | (Consensus record; TO CHECK) | 2023 (year only) | 55% (Leblango) and 79% (English) of the effect remain 5 years after the programme |
| Cilliers, Fleisch, Kotze, Mohohlwane, Taylor, Thulare, "Can virtual replace in-person coaching? / The challenge of sustaining effective teaching: spillovers, fade-out and the cost-effectiveness of teacher development programs", Economics of Education Review | https://doi.org/10.1016/j.econedurev.2021.102215 | 2022-02-02 | learning gains persisted a year after; second cohort taught by the same teachers gains about half the first's |
| Kim, Lee, Zuilkowski, "Impact of literacy interventions on reading skills in low- and middle-income countries: a meta-analysis", Child Development | https://doi.org/10.1111/cdev.13204 | 2020-03 | overall 0.30 SD across 67 studies |
| Global Education Evidence Advisory Panel, "Cost-effective approaches to improve global learning: what does recent evidence tell us are 'Smart Buys'" | https://documents1.worldbank.org/curated/en/099420106132331608/pdf/IDU1977f73d7122b1147771980c1c5a14598eef8.pdf | 2023-05 | structured pedagogy a "great buy" (no number taken) |
| Macdonald and Vu, PNG Reading Booster, World Bank PRWP 8427 | https://doi.org/10.1596/1813-9450-8427 | 2018-05 | 0.6-0.7 SD; about $60 per student (cost range high end) |
| NBS/UBEC, "Selected Basic Public Education Statistics in Nigeria 2013-2014" | https://www.nigerianstat.gov.ng/pdfuploads/selected%20Education%20-%20UBEC%20Data.pdf | 2016-02-17 | Jigawa 1,998 public primary schools, 550,954 public primary pupils (2014); national 23,129,927 pupils, pupil-teacher ratio 40 |
| RISE blog, "Measuring learning is key to reaching education goals: the case of Nigeria" | https://riseprogramme.org/blog/measuring-learning-is-key-reaching-education-goals-case-nigeria | 2023-01-19 | 11% of Primary 2 pupils could read words (NEDS 2015) |
| Brookings, "Scaling TaRL in Botswana" | https://www.brookings.edu/wp-content/uploads/2023/05/Scaling-TaRL-in-Botswana-_-Report-_-Web.pdf | 2023-04 | Young 1ove: one school 2018, over 20% of 755 primary schools by 2022 |
| ProPublica Nonprofit Explorer, Young 1ove (EIN 36-4803179) Form 990s | https://projects.propublica.org/nonprofits/organizations/364803179 | filings 2018-2023 (years 2017-2022) | expenses $310k (2017), $289k (2018), $485k (2019), $582k (2020), $559k (2021), $1.41m (2022); programme share 89.7%, 92.6%, 91.2% |
| IRS e-file, Building Tomorrow (EIN 56-2614329) | via ProPublica / IRS | filings 2020-2023 | programme share 90.1% (2019), 91.3% (2021), 86.0% (2022) |
| World Bank PIP API, Nigeria survey mean consumption (2021 PPP) | https://api.worldbank.org/pip/v1/pip?country=NGA&year=all&ppp_version=2021&format=json | 2021-PPP edition released Sept 2022; 2018-19 NLSS | 4.80 a day (2018 LSS). The API also lists a 2022 LSS value (4.16), whose release date is after the cutoff or unknown, so not used |

## Shared facts and sliders used (whatever their date, per the rules)
@education.* (earnings per SD, persistence, years to work), @givewell_shared.long_term_benefit_years, resource_sharing_multiplier, @household_size.nigeria_jigawa, @new_charity.*, @meta.success_chance_new_org, @staff_pay.*, $discount_rate, $uov_per_ln_consumption, $missing_data_discount.

## Not accessible / not used
- Tusome total cost US$96.2m over 8 years (BSG Oxford PDF, binary, WebFetch failed): search summary only, not used.
- MICS 2021 Nigeria report (403); state-level learning data for Jigawa not obtained.
- USAID NEI+ documents (pdf.usaid.gov): search summaries only.
- Evans and Popova 2016, Snilstveit et al. 2016 (3ie), Conn 2017, McEwan 2015: cited second-hand via Piper et al. 2018 only.
- TaRL Africa accounts not found.

## Blind-rule incidents
- A search summary showed a thelifeyoucansave.org page on TaRL Africa (evaluator content): not opened.
- Post-cutoff items seen in search results and excluded (listed in the research notes): Hoadley 2024-03, Piper and Dubeck 2024-08, Hwa et al. 2024-12, Angrist/Evans JDE 2024-10, a 2026 World Bank blog cost table, Hart et al. fade-out meta-analysis (2024-10, not used for a number).
- No page of any organisation founded for this idea was read.

## Added after audit round 1 (sources the auditor read; dates checked as pre-cutoff by the auditor)
| source | URL | published | numbers taken |
|---|---|---|---|
| DAI, PLANE newsletters | https://www.dai.com/uploads/PLANE%20Newsletter%20-%20May%202023%5B31%5D.pdf ; https://www.dai.com/uploads/PLANE_Newsletter_Jan_2024_Edition.pdf | 2023-05; 2024-01 | PLANE works in Jigawa, Kano, Kaduna (and Yobe, Borno); ~2,000 schools by May 2023. Led to moving the setting from Jigawa to Sokoto. |
| RTI, RARA Reading Approach Evaluation Report (Bauchi, Sokoto) | https://s3.us-west-2.amazonaws.com/ierc-v2-publicfiles/public/public/resources/RARA_Reading_Evaluation_Report_FINAL_January_2016.pdf | 2016-01 | effect sizes 0.60-0.78 in one school year; 60 treatment schools; SUBEB support officers as coaches |
| Buhl-Wiggers, Kerwin, Muñoz-Morales, Smith, Thornton, NBER WP 29459 | https://doi.org/10.3386/w29459 | 2021-11 | NULP 1.40 SD after three years (full), 0.74 (reduced-cost, ministry cascade) |
| Kerwin and Thornton working paper | https://www.povertyactionlab.org/sites/default/files/publications/Making-the-Grade_Kerwin-Thornton__June2019.pdf | 2019-06 | 0.64 SD after one year; full version $19.88 per pupil a year, reduced $7.14 |
| NBS/UBEC (as above), Sokoto | same | 2016-02-17 | Sokoto 1,990 schools; 427,348 + 246,612 = 673,960 pupils (2014) |
| World Bank WDI CPI (shared fact @cpi.usa_2014, usa_2023) | facts/cpi.json | shared | PRIMR cost to 2023 prices |

## Added after audit round 2 (sources the auditor read; all pre-cutoff per the auditor)
| source | URL | published | numbers taken |
|---|---|---|---|
| NEI+ End Line Performance Evaluation (DevTech for USAID) | https://docs.aiddata.org/ad4/pdfs/usaid-archive/txt/PA00XB17.txt | 2021-02 | Bauchi and Sokoto chose the NEI+ model for BESDA; Sokoto roll-out from 10 LGEAs to statewide |
| ThisDay | https://thisdaylive.com/index.php/2021/05/26/7900-schools-in-sokoto-bauchi-benefit-from-usaids-early-grade-reading-materials | 2021-05-26 | Bauchi and Sokoto invested >$3.8m to expand to all LGAs |
| AsheNews | https://ashenewsdaily.com/?p=7700 | 2020-10-21 | Sokoto BESDA reading: 629 schools, 60,159 grade 1 pupils, 981 trained |
| Creative Associates special report / May 2019 page | https://specialreports.creativeassociatesinternational.com/reshaping-education-one-textbook-at-a-time | c. 2018; 2019-05 (404, snippet only) | ~900 Sokoto schools; statewide extension in 2019 |
Effect: counterfactual_adj 0.8 -> 0.5 (0.25-0.8).
