### Summary

Jhpiego, an affiliate of Johns Hopkins University, trains, mentors and supervises the health workers of African and Asian governments: midwives who resuscitate newborns, clinicians who test and treat malaria, the teams behind seasonal malaria chemoprevention campaigns, HIV clinics, family planning after birth and cervical cancer screening. Counting every result it reported for its fiscal year July 2021 to June 2022 against all of that year's spending, we estimate **{{result}} years of healthy life per $1,000**.

Most of it comes from two branches: the chemoprevention campaigns Jhpiego supported in the Sahel, the one branch whose effect is measured in trials of the same intervention, and better treatment of the malaria cases seen in the facilities it supports. Everything else rests on our judgment of how much Jhpiego's support changed care that governments and other funders were already giving, and is counted at the site's missing-data rate.

### What the charity does

Jhpiego (founded in 1973 as the Johns Hopkins Program for International Education in Gynecology and Obstetrics) works in about 40 countries. In fiscal year 2022 it spent {{row:total_expenses}}, {{row:program_expenses}} of it on programmes (Form 990). About three-quarters of its money was US government awards (USAID 43%, other US government 17%, CDC 13%), the rest foundations, other NGOs and foreign governments (Annual Report 2022, pp. 24-25). It rarely runs services itself: it trains and supervises ministry staff, runs quality-improvement programmes and supports national campaigns, with drugs, vaccines and contraceptives mostly bought by others.

Its 2022 report counts, in supported facilities and campaigns: {{row:mcm_cases}} malaria cases confirmed and treated; {{row:smc_children}} children who completed seasonal malaria chemoprevention; {{row:ipt_women}} pregnant women given a third dose of preventive malaria treatment; {{row:mnh_births}} births; {{row:fp_women}} women who started contraception after giving birth; {{row:hiv_on_art}} people on HIV treatment; {{row:cxc_screened}} women screened for cervical cancer for the first time; and {{row:cov_people}} first doses of COVID-19 vaccine.

In 2025 most of its USAID awards were terminated (Johns Hopkins lost more than 2,000 jobs across its global health affiliates), and federal funding later returned for a few large projects; spending fell to $272 million in fiscal year 2025. The year modelled describes the programme before those cuts.

### How the impact happens

Almost all of the good is deaths averted: young children protected from malaria in the rainy season, malaria cases treated correctly and in time, newborns resuscitated at birth and stillbirths during labour prevented, mothers saved from haemorrhage and eclampsia, people with HIV kept alive on treatment. Family planning after birth adds the site's value of a year of contraception (mothers' and children's health, earnings and wellbeing), and children protected from malaria earn more as adults.

### How the model works

Each result Jhpiego counts is a branch: the count × the chance of death the service addresses × the share of it the intervention removes (from trials and reviews) × the share of the benefit Jhpiego's support added (the counterfactual) × Jhpiego's share of the resources behind it (the governments' staff time and the drugs others buy are co-funders') × the shared adjustments (delivery, funging, waiting).

- **Seasonal malaria chemoprevention**: malaria deaths per child-year in the Sahel × the share in the season × the Cochrane review's 75% fall × malaria's indirect deaths (the site's shared figures), later income at the site's ratio. Measured: Jhpiego counts the children who completed the courses, and trials measured the same drugs given the same way.
- **Malaria treatment**: the Lives Saved Tool's expert estimate of how often untreated episodes kill, times the share of positive tests that are malaria illness, times artemisinin treatment's 97% protection. What Jhpiego added is small: the clinics would treat most of these patients anyway; evaluations of its kind of supervision show quality rising visit by visit. We take {{row:mcm_counterfactual_adj}} of the treatment's benefit as Jhpiego's doing.
- **Care at birth**: intrapartum-related newborn deaths and intrapartum stillbirths cut by resuscitation training (Lee et al. 2011; Helping Babies Breathe meta-analysis), plus a judged share of maternal deaths, for the {{row:mnh_counterfactual_adj}} of births where we judge the support changed care.
- **Preventive treatment in pregnancy, HIV treatment, cervical screening, COVID-19 vaccination**: the same chain from survey, trial and modelling evidence, with small counterfactual shares where national programmes would have given most of the service anyway.
- **Family planning**: women × the years of contraception a postpartum method gives × the site's value of a year of contraception.

The whole programme budget is the cost: Jhpiego publishes no split by health area, so the branches are set against it together. Work with no count in the 2022 report (tuberculosis, male circumcision for HIV prevention, pre-service education of midwives and nurses, infection prevention, health security) is in a supplementary share of +10%.

**Missing data.** Chemoprevention is measured and counts in full. The other seven branches are thin: Jhpiego counts the services, but what its support added to them is our judgment and it publishes no controlled evaluation of its own, so they read the site's missing-data slider (50% at the default).

### What drives the result

- **Chemoprevention**: how many Sahel children would die of malaria in the season ({{range:smc_malaria_mortality}} a year), how much of the campaigns' cost Jhpiego paid ({{range:smc_attribution_share}}) and how many children would have been reached anyway.
- **What supervision adds to malaria treatment** ({{range:mcm_counterfactual_adj}} of its benefit), and how many positive tests are malaria illness rather than parasites alongside another fever.
- **The missing-data slider**, which applies to everything but chemoprevention.
- The shared sliders (healthy year against income, the value of a child's life, the discount rate, lives that never start for family planning) move it as they move every health model.

### Biggest uncertainties

- **What technical assistance adds.** The counts are services delivered by governments in facilities Jhpiego supports. No study measures how many deaths its support averts; every counterfactual share is a judgment anchored on evaluations of training and supervision, not of mortality.
- **The year.** The 2023 to 2025 annual reports could not be opened, so the model uses fiscal year 2022, when Jhpiego was larger and USAID-funded. After the 2025 cuts the mix of work, and what a private dollar does, have changed.
- **Spending by programme.** With no split, the model can't say what a dollar given for one programme does, only the average of all.
- **Counts.** All reach figures are Jhpiego's own register and campaign counts, without independent coverage surveys.

### What isn't modelled

Tuberculosis, voluntary medical male circumcision, pre-service education and infection prevention have no count for the year and are covered only by the supplementary share; HIV treatment's prevention of onward transmission and the HIV tests are a small part of it too. Illness averted is counted as a share of the deaths' value (the site's malaria figure, our judgment elsewhere). The births family planning averts count under the site's rule for lives that never start.

### How this model was checked

Built blind to evaluators' assessments of Jhpiego. The mechanical checks (preflight, every invariant of the site's normalization rules) pass. No independent audit subagent could be run in this build session, so the model has had the mechanical audit only; see the build report.

### Sources

- Jhpiego, Annual Report 2022: https://www.jhpiego.org/wp-content/uploads/2023/07/Jhpiego_2022_AnnualReport.pdf
- Jhpiego Corporation, Form 990 filings (EIN 23-7424444): https://projects.propublica.org/nonprofits/organizations/237424444 and https://impala.digital/public/profiles/23-7424444/programs
- Thwing, Eisele & Steketee 2011, malaria case management and mortality: https://pmc.ncbi.nlm.nih.gov/articles/PMC3231887
- Dalrymple et al. 2017, malaria's share of fevers in African children: https://pmc.ncbi.nlm.nih.gov/articles/PMC5665646
- Ashton et al. 2023, evaluation of outreach training and supportive supervision: https://doi.org/10.4269/ajtmh.23-0150
- Lee et al. 2011, neonatal resuscitation and mortality: https://doi.org/10.1186/1471-2458-11-S3-S12
- Agudelo-Pérez et al. 2022, Helping Babies Breathe meta-analysis: https://doi.org/10.3390/medicina58111567
- Eisele et al. 2012, malaria prevention in pregnancy and neonatal mortality: https://doi.org/10.1016/S1473-3099(12)70222-0
- Lohiya et al. 2022, screening by visual inspection and cervical cancer mortality: https://doi.org/10.31557/apjcp.2022.23.2.399
- Watson et al. 2022, deaths averted by COVID-19 vaccination: https://doi.org/10.1016/S1473-3099(22)00320-6
- Severe et al. 2010, early antiretroviral treatment in Haiti: https://doi.org/10.1056/NEJMoa0910370
