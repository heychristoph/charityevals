# Research log: idea-vaccination-reminders (blind run, today = 2023-09-30)

Actual retrieval date of everything below: 2026-12-01 (recorded as 2023-09-30 in the model's `retrieved` fields, the run's "today").
The research subagent's notes follow (vaccination-reminders/research-notes.md, copied here), then the builder's own additions.

## Builder's own searches (Consensus, year_max=2023)

| what | value | URL | published | quote |
|---|---|---|---|---|
| Pneumococcal and Hib deaths, children 1-59 months, 2015 | 294,000 and 29,500 | https://doi.org/10.1016/s2214-109x(18)30247-x | 2018-06-13 | "294 000 pneumococcal deaths ... and 29 500 Hib deaths ... in HIV-uninfected children aged 1-59 months in 2015" |
| Vaccine-preventable deaths under five, 2018 | ~700,000 of 5.3 million (13%) | https://doi.org/10.2500/aap.2021.42.210065 | 2021-09 | "an estimated 5.3 million died of all causes in 2018, with an estimated 700,000 who died of vaccine-preventable infectious diseases" |
| Vaccine-preventable share of under-five deaths, 2019 (all LRI, meningitis, measles) | 21.7% | https://doi.org/10.1016/s2352-4642(21)00311-4 | 2021-11-17 | "Vaccine-preventable deaths, such as for lower respiratory infections, meningitis, and measles, constituted 21.7%" |
| Rotavirus deaths under five, 2016 | 128,500 (104,733 in sub-Saharan Africa) | https://doi.org/10.1001/jamapediatrics.2018.1960 | 2018-08-13 | "Rotavirus infection was responsible for an estimated 128 500 deaths ... with 104 733 deaths occurring in sub-Saharan Africa" |
| Pneumococcus share of deaths 1-59 months, 2000 | 11% | https://doi.org/10.1016/s0140-6736(09)61204-6 | 2009-09 | "S pneumoniae causes around 11% (8-12%) of all deaths in children aged 1-59 months" |
| Excluded (date) | Oyo-Ita Cochrane 2023 update (CD008145.pub4): publication date not confirmed before the cutoff, so not used as an input | https://doi.org/10.1002/14651858.CD008145.pub4 | 2023 (month unknown) | - |

Shared facts used whatever their date (allowed): @givewell_common.* vaccine figures, @givewell.mortalities_indirectly_attributable_to_vaccine_preventable_d, @new_charity.*, @meta.success_chance_new_org, @staff_pay.*, @moral_weights.*.

Idea source page: not read (blind rule); the model's `theoretical.url` points to the incubator's home page (https://www.charityentrepreneurship.com/), not opened.

---

# Research notes: SMS and voice reminders for childhood vaccination (Angola)

Idea: new charity sending SMS and voice reminders to caregivers so more under-5s complete routine vaccination, in Angola (incubator 2023 idea list). Blind run, cutoff 2023-09-30. Retrieved 2026-12-01 (all fetches), so "retrieved" is the same for every row. Papers were found via Consensus search (year_max=2023); each row cites the paper DOI, not Consensus. Quotes are from the abstracts as returned by the search tool (I did not open the full texts).

Row format: what | value | unit, year the figure describes | source URL | publication date | quote.

## 0. The idea / source write-up / existing organisations

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Source's own write-up (incubator idea report/CEA) | not read (blind rule) | - | - | - | - |
| Incubator site/blog search for idea title | not read (blind rule) | - | - | - | no searches of incubator or funder sites were made |
| Other organisations running the idea (before cutoff) | see section 4 (Zindagi Mehfooz Pakistan, MOTECH Ghana, Kebbi SMS pilot Nigeria, PATH ImmReg Vietnam). I did not search for any organisation that took the idea up after the cutoff | - | - | - | - |

## 1. Effect of SMS / voice reminders on coverage (reviews first, then trials)

Systematic reviews and meta-analyses (all published on or before the cutoff).

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Eze et al, SMS reminders, LMIC, coverage (13 RCTs + 5 non-RCTs, 32,712 infants, 11 LMICs) | RR 1.16 (95% CI 1.10-1.21); I2 90.4% | relative risk of vaccination coverage; studies to 2020 | https://doi.org/10.1136/bmjgh-2021-005035 | 2021-07 | "SMS reminders significantly improved childhood immunisation coverage (RR=1.16; 95% CI: 1.10 to 1.21; I2=90.4%)" |
| Eze et al, timely receipt | RR 1.21 (1.12-1.30); I2 87.3% | 12 studies, 25,257 infants | same | 2021-07 | "significantly improved timely receipt of childhood vaccines (RR=1.21; 95% CI: 1.12 to 1.30)" |
| Eze et al, by income group | stronger in low and lower-middle income than upper-middle income (p<0.001); more than 2 SMS improves timeliness (p=0.040) | subgroup | same | 2021-07 | "significantly more effective in raising childhood immunisation coverage in lower middle-income and low-income countries than in upper middle-income countries" |
| Mekonnen et al, text reminders (10 studies) | RR 1.11 (1.05-1.17); I2 64.3% | coverage | https://doi.org/10.1186/s13643-019-1054-0 | 2019-06-28 | "significant effect of text message reminders on childhood vaccination coverage (RR = 1.11; 95% CI 1.05-1.17)" |
| Oyo-Ita et al, Cochrane, phone calls / short messages, DTP3/Penta3 (6 studies, 3,869 participants) | RR 1.12 (1.00-1.25), low certainty | DTP3 uptake; search to 2022-07 | https://doi.org/10.1002/14651858.CD008145.pub4 | 2023 (copyright 2023; exact date not confirmed; Consensus lists it as 2016, which is wrong for this text) | "Phone calls/short messages may have little or no effect on DTP3/Penta 3 vaccine uptake (RR 1.12, 95% CI 1.00 to 1.25; 6 studies, 3869 participants; low-certainty evidence)" |
| Oyo-Ita et al, health education / home-based records, DTP3 | RR 1.36 (1.15-1.62) and RR 1.36 (1.06-1.75), low certainty | comparator interventions | same | 2023 | "health education (RR 1.36, 95% CI 1.15 to 1.62...) and home-based records (RR 1.36, 95% CI 1.06 to 1.75...)" |
| Oyo-Ita et al, community leaders + provider, DTP3 | RR 1.37 (1.11-1.69), moderate certainty, 1 study | comparator | same | 2023 | "Use of community leaders in combination with provider intervention probably increases the uptake of DTP3/Penta 3 vaccine (RR 1.37...)" |
| Yunusa et al, mobile reminders (11 RCTs) | voice message + SMS > phone calls > SMS for completeness; SMS for uptake and timeliness "largely insignificant (p>0.05)"; GRADE low to moderate; no pooled RR taken | completeness, uptake, timeliness | https://doi.org/10.1016/j.vaccine.2020.11.043 | 2020-12 | "A combination of voice message and SMS has a greater effect followed by phone calls then SMS reminders for immunization completeness" |
| Hamina et al, voice calls (24 studies) | OR 4.75 (1.85-12.23), heterogeneous, low certainty | coverage | https://doi.org/10.3390/healthcare10101996 | 2022-10-11 | "parental voice calls (OR 4.752, 95% CI 1.846-12.231, p = 0.001) exists in improving immunisation coverage" |

Trials (point estimates as given; baseline = control-arm level).

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Gibson, Kenya M-SIMU (cluster RCT, 2,018 infants, 152 villages): SMS only vs control | full immunisation by 12 months 86% vs 82%; the SMS-only RR is not in the abstract (only SMS+200 KES was significant) | trial 2013-14; baseline 82% | https://doi.org/10.1016/S2214-109X(17)30072-4 | 2017-03-11 | "296 [82%] of 360 control participants, 332 [86%] of 388 SMS only participants" |
| Gibson, SMS + 200 KES (about USD 2.35) | 90% vs 82%; RR 1.09 (1.02-1.16) | same | same | 2017-03-11 | "SMS plus 200 KES group were significantly more likely to achieve full immunisation at 12 months of age (relative risk 1.09, 95% CI 1.02-1.16)" |
| Gibson, interpretation on baseline | effect small where baseline is high | - | same | 2017-03-11 | "In a setting with high baseline immunisation coverage levels, SMS reminders coupled with incentives significantly improved immunisation coverage" |
| Kagucia, western Kenya (n=485), MCV1 timely coverage, SMS vs control | 78% vs 68%; RR 1.13 (0.99-1.30); risk difference 9.2 pts (-0.6 to 19.0) | trial 2016-17 | https://doi.org/10.1136/bmjgh-2020-003357 | 2021 | "adjusted relative risk 1.13; 95% CI 0.99 to 1.30; ... adjusted risk difference 9.2%; 95% CI: -0.6 to 19.0%" |
| Ekhaguere, PRIMM, Nigeria (RCT, 300 dyads/arm, paired automated call + SMS) | Penta-3 by 18 weeks 86% vs 81%, RR 1.05 (0.98-1.13); measles by 12 months 74% vs 66%, RR 1.12 (1.01-1.25); Penta-3 within 1 week of due date 84% vs 78%, RR 1.09 (1.01-1.17) | trial ~2016-17 | https://doi.org/10.1136/bmjgh-2018-001232 | 2019-04 | "At 12 months, 220 (74%) and 196 (66%) (RR 1.12, 95% CI 1.01 to 1.25; p=0.04) ... received the measles vaccine" |
| Yunusa, Kano Nigeria (n=541), call + SMS | pentavalent 3-dose completion 59.4% vs 34.1% (+25 pts) | trial ~2019-20 | https://doi.org/10.1016/j.pedn.2021.12.026 | 2022-01-15 | "Completion rates for the three doses of the pentavalent vaccine ... (n = 161, 59.4%) compared to ... control group (n = 92, 34.1%)" |
| Bangure, Kadoma Zimbabwe (n=304), SMS | coverage at 14 weeks 95% vs 75%; risk difference 16.3% (12.5-28.0) | trial 2013 | https://doi.org/10.1186/s12889-015-1470-6 | 2015-02-12 | "At 14 weeks immunization coverage was 95% for intervention and 75% for non-intervention group (p < 0.001)" |
| Kazi, Karachi Pakistan (n=300 analysed), one-way SMS | ITT coverage 76.0% vs 71.3% at 6 wk, 58.7% vs 52.7% at 10 wk, 31.3% vs 26.0% at 14 wk; none significant | trial 2013 | https://doi.org/10.2196/publichealth.7026 | 2018-03-07 | "The 10 weeks scheduled visit (58.7% vs 52.7%, P=.30) and the 14 weeks scheduled visit (31.3% vs 26.0%, P=.31), however, were not statistically significant" |
| Mekonnen, NW Ethiopia (n=426), SMS | Penta-3 95.8% vs 86.9%; measles 91.5% vs 79.3% (p<.001) | trial 2018-19 | https://doi.org/10.2196/27603 | 2021-06-15 | "Penta-3 (204/213, 95.8% vs 185/213, 86.9%, respectively; P<.001), measles (195/213, 91.5% vs 169/213, 79.3%...)" |
| Levine, GEVaP Ghana (cluster RCT), voice-call reminder to mothers shortly after birth | +10.5 pts (4.0-17.1) on-time neonatal vaccination (BCG/polio) | trial ~2018 | https://doi.org/10.1371/journal.pone.0247485 | 2021-05-19 | "voice call reminders were associated with 10.5 percentage point (95% CI: 4.0, 17.1) higher coverage of on-time vaccination" |
| Domek, Guatemala (n=720), SMS | on-time at visit 2: 42.2% vs 30.7% (p=0.001); no coverage effect (visit completion already high; stockouts) | trial 2016 | https://doi.org/10.1016/j.vaccine.2019.08.046 | 2019-09 | "intervention participants presented on the scheduled date more often (151 [42.2%] of 358 ... vs. 111 [30.7%] of 362...)" |
| Domek pilot, Guatemala (n=321) | visit 2 completion 95.0% vs 90.1% (p=.12); visit 3 84.4% vs 80.7% (p=.69) | pilot ~2012-13 | https://doi.org/10.1016/j.vaccine.2016.03.065 | 2016-03-27 | "non-statistically significant higher percentage of children in the intervention completing both visit 2 (95.0% vs. 90.1%, p=.12)" |
| Kawakatsu, Lagos Nigeria (RCT, 12,175 appointments), SMS | return rate for child vaccination higher by 4.8-6.0 pts across timings | trial 2019 | https://doi.org/10.1016/j.vaccine.2020.07.075 | 2020-08-09 | "higher (p < 0.001) by 4.8% - 6.0% than that in the control group" |
| Oladepo, rural Nigeria (quasi-experimental, 3,500 mothers), SMS | adherence/completion 76.0% vs 73.3%; measles completion 55.3% vs 26.8% | 2019 | https://doi.org/10.1093/heapro/daaa092 | 2020-10-15 | "Adherence to ... and completion of all immunizations was higher in the Intervention group (76.0%) compared with the Control (73.3%)" |
| Brown & Oluwatosin, SW Nigeria (cluster RCT, 595), phone-call reminders | compliance 79.2% vs 46.4% | 2015-16 | https://doi.org/10.1186/s12913-017-2639-8 | 2017-11 | "Immunization compliance rate ... was 79.2% among the children in intervention group and 46.4% in the control group (p < 0.001)" |
| Dissieka, Cote d'Ivoire (RCT, 1,596), voice/SMS | I read only the pilot-style result: completing visit 2 95.0% vs 90.1% (p=.12). The search abstract mixed two records, so treat this row as unverified | - | https://doi.org/10.4081/jphia.2019.1032 | 2019-06-19 | unverified, full text not opened |

How the effect varies with baseline (judgment from the rows above): effects in absolute points are largest where control coverage is 35-75% (Kano 34%, Zimbabwe 75%, Lagos, Ethiopia 79-87%), and near zero where the control is already above about 85% (Kenya SMS-only 82% to 86%, Guatemala, Cote d'Ivoire). Eze finds the effect larger in low and lower-middle income than upper-middle countries. Trial arms mostly enrol at the first clinic visit with a phone, so they exclude zero-dose children without phones. Angola's 2022 DTP3 is under 50% (section 3), so Angola resembles the low-baseline trials, but the trials that recruit at clinics will overstate effect on children who never reach a clinic. Publication/small-trial bias is likely (I2 above 85% in Eze).

## 2. Link from extra doses to child deaths

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Li et al (VIMC), 10 pathogens, 98 LMICs | 37 million (30-48) deaths averted 2000-2019; 45% (36-58) reduction in deaths; 57% (52-66) reduction among under-5s; 120 million lifetime deaths averted for 2000-2030 cohorts (58 million measles, 38 million hepatitis B) | 2000-2030 | https://doi.org/10.1016/S0140-6736(20)32657-X | 2021 (Lancet) | "Most of this impact is concentrated in a reduction in mortality among children younger than 5 years (57% reduction [52-66]), most notably from measles" |
| Toor et al (VIMC), 112 countries | 50 million (41-62) deaths averted 2000-2019; 52 million (41-69) more under-5 deaths over lifetimes of 2000-2030 cohorts without vaccination | 2000-2030 | https://doi.org/10.7554/eLife.67635 | 2021-07-13 | "52 (95%CrI[41, 69]) million more deaths would occur over their lifetimes without vaccination" |
| Carter et al (WHO/IHME), 14 pathogens, 194 countries | 51.5 million (44.0-63.2) deaths averted 2021-2030; measles 18.8 million, hepatitis B 14.0 million | 2021-2030 | https://doi.org/10.1016/j.vaccine.2023.07.033 | 2023-08 | "Overall, an estimated 51.5 million (95 % CI: 44.0-63.2) deaths are expected to be averted" |
| Mekonnen review background | WHO: 29% of under-5 mortality preventable with existing vaccines | global | https://doi.org/10.1186/s13643-019-1054-0 | 2019-06-28 | "The World Health Organization estimates that 29% of under-five mortality could be prevented with existing vaccines" |
| Rotavirus vaccine impact | prevented 139,000 under-5 deaths 2006-2019; 0.5% of child mortality in 2019 | global | https://doi.org/10.1016/j.ijid.2023.10.005 | 2023-10-18 (after cutoff, do not use) | excluded: published after 2023-09-30 |
| Per-child or per-dose deaths averted for Angola | not found in a pre-cutoff source | - | - | - | gap |

Existing sandbox fact keys to reuse (all in /tmp/bt/idea-vaccination-reminders/sandbox/facts/; several derive from GiveWell sheets and GBD 2023 dated after the cutoff, so check each key's own source date before using it in this blind run): facts/countries.json AGO (population 37,885,849, income LM); facts/death_ages.json `measles_ssa_share_under5` (0.826, GBD 2023, post-cutoff vintage) and `measles_ssa_share_5_14` etc.; facts/givewell.json `mortalities_indirectly_attributable_to_vaccine_preventable_d`, `mortality_effects_of_indirectly_incentivized_vaccines_beside`, `routine_mcv1_measles_vaccine_sia_coverage`; facts/givewell_common.json `measles_vaccine_efficacy_rate_from_uzicanin_and_zimmerm`, `hib_vaccine_efficacy_rate_from_thumburu_et_al_2015_part`, `rotavirus_vaccine_efficacy_rate_from_the_list_meta_anal`, `proportion_of_total_penta_vaccine_efficacy_provided_by`, `proportion_of_total_pcv_vaccine_efficacy_provided_by_th`, `gavi_costs_incurred_per_child_counterfactually_vaccinat`; facts/givewell_burkina_faso.json `relative_reduction_in_mortality_rate_due_to_vaccine_rollout`. No Angola-specific vaccine fact exists (grep of facts/ for angola/ago finds only countries.json). I did not read the GiveWell pages behind these, only listed the keys.

## 3. Angola baselines

WUENIC: I could not open the July 2023 release. The only machine-readable source reachable was the WHO GHO API, which serves the current edition (retrieved 2026, data revised through 2025). Logged as the nearest later edition; I used only values for years up to 2022 and ignored later years. The 2022 values may differ slightly from the July 2023 release.

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| DTP1 coverage, Angola | 63% (2022); 65% (2021); 67% (2020); 70% (2019) | % of one-year-olds, WUENIC later edition | https://ghoapi.azureedge.net/api/VACCINECOVERAGE_DTP1?$filter=SpatialDim%20eq%20'AGO' | edition dated 2026-07-14 (later edition) | API field NumericValue (no text quote) |
| DTP3 coverage | 48% (2022); 50% (2021); 55% (2020); 61% (2019) | same | https://ghoapi.azureedge.net/api/WHS4_100?$filter=SpatialDim%20eq%20'AGO' | later edition | API value |
| Dropout DTP1 to DTP3 | 15 pts (63 to 48) in 2022, i.e. 24% of DTP1 children | derived | same two rows | - | derived: (63-48)/63 |
| MCV1 | 50% (2022); 48% (2021); 54% (2020) | same | https://ghoapi.azureedge.net/api/WHS8_110?$filter=SpatialDim%20eq%20'AGO' | later edition | API value |
| MCV2 | 33% (2022); 29% (2021) | same | https://ghoapi.azureedge.net/api/MCV2?$filter=SpatialDim%20eq%20'AGO' | edition dated 2026-07-14 | API value |
| PCV3 | 39% (2022); 48% (2021); 65% (2020) | same | https://ghoapi.azureedge.net/api/PCV3?$filter=SpatialDim%20eq%20'AGO' | edition dated 2025-07-14 | API value |
| Rotavirus completed | 48% (2022); 44% (2021) | same | https://ghoapi.azureedge.net/api/ROTAC?$filter=SpatialDim%20eq%20'AGO' | edition dated 2025-07-14 | API value |
| BCG | 67% (2022) | same | https://ghoapi.azureedge.net/api/WHS4_543?$filter=SpatialDim%20eq%20'AGO' | edition 2026-07-14 | API value |
| 2015-16 IIMS (DHS-type survey): all basic vaccinations, 12-23 months | 31% (urban 40%, rural 17%); 18% no vaccines | survey 2015-16 | https://dhsprogram.com/pubs/pdf/SR238/SR238.pdf | 2017 | "Three in ten children age 12-23 months received all basic vaccinations ... Overall, 18% of children age 12-23 months received no vaccines." |
| IIMS: age-appropriate vaccination | 13% (12-23 months); 9% (24-35 months) | 2015-16 | same | 2017 | "13% of children age 12-23 months received all age-appropriate vaccinations" |
| IIMS: by education / wealth | 16% (no education) to 51% (secondary+); 13% poorest to 57% wealthiest; Cuando Cubango 8%, Luanda 50% | 2015-16 | same | 2017 | "from 16% among children whose mothers have no education to 51%" |
| IIMS: households with a mobile phone | 63% nationally; urban 83%, rural 31% | 2015-16 | same | 2017 | "Sixty-three percent of households have a mobile phone ... (83%) than in rural areas (31%)" |
| IIMS: literacy, women 15-49 | 6 in 10 literate (men 84%); 22% of women no education | 2015-16 | same | 2017 | "Six in 10 women are literate, compared to 84% of men" |
| IIMS: births in a health facility | 46% (urban 65%, rural 17%) | 2015-16 | same | 2017 | table row "Births delivered in a health facility (%) 46 65 17" |
| Mobile subscriptions per 100 people | 66.6 (2022); 44.4 (2021); 45.8 (2019) | ITU via World Bank WDI, later edition | https://api.worldbank.org/v2/country/AGO/indicator/IT.CEL.SETS.P2 | WDI lastupdated 2026-11-11 | API value; subscriptions, not unique users |
| Adult literacy | 66.2% (2015) | World Bank WDI | https://api.worldbank.org/v2/country/AGO/indicator/SE.ADT.LITR.ZS | later edition | API value |
| Crude birth rate / population | 38.1 per 1,000 and 35.6 million (2022) giving about 1.36 million births per year (my calculation) | WDI/UN WPP later edition | https://api.worldbank.org/v2/country/AGO/indicator/SP.DYN.CBRT.IN | later edition | API value; the UN WPP 2022 figure itself was not retrieved |
| Under-5 mortality | 51.9 per 1,000 (2022), 53.2 (2021) | later UN IGME edition via WDI | https://api.worldbank.org/v2/country/AGO/indicator/SH.DYN.MORT | later edition | API value; the IGME 2022 edition (published early 2023) was not retrieved and I recall it was higher, so the mortality baseline is uncertain |
| Neonatal/infant mortality | infant 33.7 per 1,000 (2022) | WDI later edition | https://api.worldbank.org/v2/country/AGO/indicator/SP.DYN.IMRT.IN | later edition | API value |
| GNI per capita; exchange rate | USD 2,290 (2022); 460.6 Kwanza per USD average 2022 | WDI later edition | https://api.worldbank.org/v2/country/AGO/indicator/NY.GNP.PCAP.CD | later edition | API value |
| Subnational: regions of Angola with under 10% fully immunised | Angola listed among countries with such regions | DHS-based, 43 LMICs | https://doi.org/10.1371/journal.pmed.1004166 | 2023-01-17 | "particularly in regions of Angola, Chad, Nigeria, Guinea, and Afghanistan, where less than 10% of children are fully immunized" |
| Local study, Bom Jesus (Bengo), 2010 | coverage 37.0%; 52% of children had no immunisation record | local survey 2010 | https://doi.org/10.1590/s0034-8910.2014048005284 | 2014-12 | "Vaccination coverage was 37.0% ... 52.0% of children of both sexes had no immunization records" |

Languages and voice vs SMS: the IIMS shows 40% of women not literate and 31% rural household phone ownership, which favours voice messages over SMS; I did not find a source on language shares (Portuguese vs Umbundu, Kimbundu, Kikongo) before the cutoff. Nigerian Kebbi evaluation found low phone ownership and illiteracy were the main barriers to SMS reminders (see section 4).

Angola programmes (Gavi, government, existing SMS reminders): not found. See Gaps.

## 4. Comparable organisations and costs

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Zindagi Mehfooz (Interactive Research and Development), Sindh Pakistan: digital registry plus 3 SMS reminders per dose, scaled province-wide Oct 2017 | over 700,000 children enrolled by July 2018 (9 months); 2.4 million children and 0.8 million women by Dec 2019; 2.9 million children by April 2020; 1,589 to 2,521 government vaccinators, 1,296 to 1,539 facilities | children enrolled, 2017-2020 | https://doi.org/10.2196/11770 and https://doi.org/10.1016/j.ijmedinf.2021.104413 | 2018-09-17; 2021-02-09 | "as of July 2018, over 700,000 children between 0-2 years have been enrolled in the Registry" |
| Zindagi Mehfooz result (non-randomised, versus survey) | full immunisation 49% to 57% (12-23 months), Penta-3 59% to 68%, among enrolled children | Sindh 2017-19 | https://doi.org/10.1093/eurpub/ckaa165.367 | 2020-09 | "The FIC coverage in 12-23 months old children has increased from 49% (at baseline) to 57% for children enrolled in ZM" |
| Enrolment method (ZM) | vaccinators enrol every child at the clinic with caregiver data and a QR sticker; enrolled children are those who come to the clinic | process | https://doi.org/10.2196/11770 | 2018-09-17 | "At enrollment, the caretaker's information, child's bio-data, and immunization history are recorded" |
| Nigeria Kebbi State SMS reminders (Johns Hopkins evaluation), May 2019 to May 2020 | health workers helped registration; barriers were low phone ownership and illiteracy; cost-effectiveness data lacking | qualitative | https://doi.org/10.1186/s12889-022-14822-1 | 2022-12-17 | "low mobile phone ownership and the inability to read text messages due to the low literacy level were the main barriers during implementation" |
| MOTECH / Mobile Midwife Ghana (voice messages to pregnant and postpartum women, with health-worker app) | scaled to 170 of 216 districts over 3 years; cost USD 17,618 per district per year; USD 32 million over 10 years; cost per DALY averted USD 20.94 (10 years), USD 174 in year 1 | modelled with LiST, 10 years | https://doi.org/10.2196/11268 | 2019-02-13 | "Sustaining the program would cost US $17,618 on average annually per district" |
| Gauteng South Africa MomConnect-type SMS programme | 5-year program cost USD 1.2 million (17% development, 31% SMS delivery); cost per DALY averted USD 1,985 in year 1 falling to USD 200 in year 5; health-system cost to register a user USD 0.08 | modelled, 2012-17 | https://doi.org/10.2196/mhealth.8185 | 2018-07-27 | "provider time costs to register users (US $0.08)" |
| PATH ImmReg Vietnam (Ben Tre) digital registry with SMS | full immunisation 75.4% (2013) to 99.2% (2015); 93.3% of parents willing to pay for SMS | pre-post, 2013-15 | https://doi.org/10.21037/mhealth.2017.06.03 | 2017-07 | "Full immunization coverage of children under one year old increased significantly from 75.4% in 2013 to 81.7% in 2014 to 99.2% in 2015" |
| HelpMum (Nigeria), Khushi Baby (India), mTika (Uganda) | not found in the searches made (no budget or reach data) | - | - | - | gap |
| Cost of a reminder call, Nigeria | about USD 0.05 per call (phone-call reminders); 87% of calls connected | Lagos area trial ~2015-16 | https://doi.org/10.1186/s12913-017-2639-8 | 2017-11 | "The mean cost of each call in US Dollars was about 5 cents" |
| Average cost of SMS reminder interventions (review) | USD 0.50 average (unit unclear, probably per child) | review of 24 studies | https://doi.org/10.3390/healthcare10101996 | 2022-10-11 | "The average cost of SMS-delivered parental reminder interventions for improved immunisation outcomes was USD 0.50" |
| Lagos SMS RCT cost-effectiveness | incremental recurrent cost USD 7.90 per additional return case | 2019 prices | https://doi.org/10.1016/j.vaccine.2020.07.075 | 2020-08-09 | "The incremental recurrent cost was estimated at 7.90 US Dollars per return case" |
| Cost-effectiveness of coverage interventions, LMIC review | ICERs USD 0.66 to 161.95 per child vaccinated (2017 USD); mean coverage rise 23 pts | 14 studies | https://doi.org/10.1186/s12913-019-4468-4 | 2019-10-22 | "ICERs ranged from $0.66 to $161.95 per child vaccinated in 2017 USD" |
| Community engagement interventions, LMIC | median cost USD 3.68 per treated child per vaccine dose to raise coverage by 1 point (excl. vaccine cost); pooled full-immunisation SMD 0.14 (0.06-0.23) | 61 studies | https://doi.org/10.1136/bmjopen-2022-061568 | 2022-11 | "The median intervention cost per treated child per vaccine dose ... to increase absolute immunisation coverage by one percent was US$3.68" |
| Small conditional cash transfers (Pakistan trial design) | USD 5 to 15 per fully immunised child | design | (found in cost search; Pakistan mCCT RCT, paper details not opened) | before 2023 | "(<=USD 15 per fully immunized child)" |
| SMS bulk price in Angola (Unitel, Movicel) | not found | - | - | - | gap |
| Field staff / registrar pay in Angola | not found; the sandbox has facts/staff_pay.json but it holds NGO-share parameters, not Angola wages | - | - | - | gap |

## 5. Collecting caregivers' phone numbers; share of infants enrolled

| what | value | unit, year | URL | published | quote |
|---|---|---|---|---|---|
| Share with a working phone at enrolment, Karachi RCT | 94.1% (318/338) | trial 2013 | https://doi.org/10.2196/publichealth.7026 | 2018-03-07 | "94.1% (318/338) of the participants had a working mobile phone" |
| Share with phone access, SW Nigeria | 99.2% had own phone or access to someone's | urban trial | https://doi.org/10.1186/s12913-017-2639-8 | 2017-11 | "Almost all mothers (n = 590, 99.2%) had access to their own cellphone or had access to a cellphone belonging to a significant other" |
| Guatemala pilot, phones | 8 of 370 had no phone; 12 could not use SMS | 2012-13 | https://doi.org/10.1016/j.vaccine.2016.03.065 | 2016-03-27 | "8 did not own a cell phone and 12 could not use SMS" |
| Registration by health workers at clinic (Kebbi, Nigeria) | health workers supported registration; share of infants enrolled not given in the abstract | 2019-20 | https://doi.org/10.1186/s12889-022-14822-1 | 2022-12-17 | "involvement of health workers in supporting SMS reminder registration" |
| Share of infants enrolled, Angola | not found. Angola facility births 46% (IIMS 2015-16; section 3), so clinic enrolment at birth misses over half of births, and DTP1 63% limits enrolment at first visit | - | - | - | gap, partly bounded |

## URLs list with dates (all consulted)

IIMS key findings SR238 2017; Eze 2021-07; Mekonnen 2019-06-28 and 2021-06-15; Oyo-Ita Cochrane 2023; Yunusa 2020-12 and 2022-01-15; Hamina 2022-10-11; Gibson 2017-03-11; Kagucia 2021; Ekhaguere 2019-04; Bangure 2015-02-12; Kazi 2018-03-07; Levine 2021-05-19; Domek 2016-03-27 and 2019-09; Kawakatsu 2020-08-09; Oladepo 2020-10-15; Brown 2017-11; Li 2021; Toor 2021-07-13; Carter 2023-08; Chandir 2018-09-17; Siddiqi 2020-09, 2021-02-09; Obi-Jeff 2022-12-17; Willcox 2019-02-13; LeFevre 2018-07-27; Nguyen 2017-07; Munk 2019-10-22; Jain 2022-11; Dimitrova 2023-01-17; Oliveira 2014-12; WHO GHO API (later editions, retrieved 2026); World Bank WDI API (later edition 2026-11-11). Excluded for being after the cutoff: Clark rotavirus 2023-10-18 and Farrenkopf zero-dose 2023-12-07 (appeared in results, not used).

## Gaps

- Source's own write-up: not read (blind rule). No incubator or funder pages searched.
- WUENIC 2022 release (July 2023) and UN IGME 2022 edition, UN WPP 2022 and ITU 2022 unique-user data were not retrievable as dated releases. The GHO and WDI APIs gave later editions (revised to 2025/2026); I used only years up to 2022 and logged them as later-edition proxies. WDI under-5 mortality (51.9 per 1,000, 2022) may be well below the IGME 2022 edition figure, so the mortality baseline is uncertain.
- The Angola IIMS full report (FR327) was downloaded but not read beyond key findings; no breakdown of phone ownership among mothers or by language. No 2023-or-earlier source on languages spoken (Portuguese vs Umbundu, Kimbundu, Kikongo) or on how many caregivers could read SMS.
- No Angola-specific information on Gavi support, the national EPI plan, vaccine stockouts, or any existing Angolan SMS/voice reminder programme. Not searched: Gavi, UNICEF Angola, Angolan Ministry of Health pages.
- No Angola SMS or voice price (Unitel, Movicel), no Angolan wage data for registrars, so the cost model rests on Nigerian call costs (USD 0.05) and trial cost studies.
- No budgets or year 1-5 reach found for HelpMum, Khushi Baby, mTika; Zindagi Mehfooz reach found but no budget. MOTECH and Gauteng costs are modelled, not audited accounts.
- No published per-additional-child cost-effectiveness for Gibson Kenya or Kazi Pakistan found in the abstracts; the Lagos USD 7.90 per return case is the only trial-based figure. Pooled SMS effects have I2 above 85%, and Cochrane rates phone/SMS evidence low certainty (RR 1.12, 1.00-1.25); trials mostly recruit at clinics and do not reach zero-dose children.
- Deaths averted per fully vaccinated child or per dose for Angola: not found; only global and multi-country VIMC totals. Efficacy-by-dose must come from the sandbox fact keys listed in section 2 (check their dates).
- The Dissieka Cote d'Ivoire row is unverified (abstract text in the search output was mixed with another paper). The Pakistan mCCT cost row was not opened.
- If any search result showed an organisation that took this idea up after the cutoff, I did not follow it; none was noticed in the results read.
