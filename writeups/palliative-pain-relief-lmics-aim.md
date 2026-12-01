### Summary

This is an idea, not a charity. Ambitious Impact's December 2025 report recommends a new charity that would work as a technical partner to governments in low- and middle-income countries on three things together: easing the laws and prescribing rules that keep opioid pain medicines out of reach, training health workers to prescribe them, and setting up a reliable morphine supply, including labs that compound oral morphine. The people helped are those in palliative care, with advanced cancer, HIV and other serious illnesses, who today mostly go without relief from moderate to severe pain. No charity has been founded from the idea yet (Ambitious Impact's list of incubated charities, checked December 2026).

Re-implemented from Ambitious Impact's spreadsheet, the idea comes to **{{result}} years of healthy life per 1,000 dollars** in our view, against {{result:evaluator}} in Ambitious Impact's own (its headline, about $151 per DALY averted). As an estimate of an idea, written before anyone ran it, it is shown on the Ideas page and never ranked.

### How the model works

- **Countries**: the sheet models ten priority countries side by side (India, Nigeria, Lesotho, Eswatini, Zambia, Mozambique, Tanzania, Malawi, Ethiopia and Kenya). The headline is the average of their costs over the average of their DALYs, so the large countries carry it: India is about seven tenths of the DALYs and Nigeria about an eighth. By country, Ambitious Impact's figures run from {{row:cost_per_daly_nigeria:evaluator}} per DALY in Nigeria to {{row:cost_per_daly_eswatini:evaluator}} in Eswatini, where the fixed costs fall on few patients.
- **Reach**: {{row:share_needing_palliative_care}} of each country's population needs palliative care each year, {{row:unmet_need_share}} of that need for morphine is unmet today, and a charity at scale reaches {{row:reach_share}} of those in need.
- **Effect per patient**: two weeks of palliative care ({{row:treatment_days}}) at the average disability weight of the conditions that need it ({{row:disability_weight_palliative}}, GBD 2023), of which {{row:expected_relief}} is relieved ({{row:response_share}} of patients respond, and their pain falls by {{row:pain_relief_among_responders}}). Each other member of the household gains {{row:household_spillover_share}} of the patient's benefit. Side effects (nausea and stomach pain in {{row:side_effect_prevalence}} of patients) are subtracted.
- **Years**: the charity brings access forward, and the won change counts for {{row:years_of_impact}} years of patients (Ambitious Impact: {{row:years_of_impact:evaluator}}), starting once it reaches scale ({{row:years_to_scale}} years out; Ambitious Impact's average of 2 to 10 years), discounted.
- **Costs**: one year of costs at scale, five years out: the standard fixed costs of a new charity, five local staff per country, a morphine-compounding lab (three times a year's morphine, spread over the years to scale), a year of morphine ({{row:opioid_cost_per_patient_with_overhead}} per patient with a 30% overhead) and a year of training courses for health workers ({{row:training_cost_per_trainee}} each, one per 60 patients). Training is the largest cost.
- **Success and counterfactual**: the result is multiplied by the {{row:chance_of_success}} chance the charity reaches scale. Ambitious Impact also divides by the chance ({{row:chance_change_within_years:evaluator}} over the five years) that access would have improved without it; our view answers that question with the years the won change counts instead.
- **Credit**: the cost counted is the charity's first year at scale; the morphine, training and health workers' time in the later years of benefit are governments' and health systems', so the charity is credited the shared share of the good done with resources it brings in ({{row:mobiliser_share}}).

### Where we differ from Ambitious Impact

- **Discounting.** Ambitious Impact discounts health benefits at 1.4% a year and costs at 4%; our view discounts both at the shared rate (Your values), {{row:discount_rate_health}} at the defaults. The benefits' rate is the larger change: it lowers the result by about a fifth.
- **Prices between years.** Ambitious Impact converts the 2015 morphine price and the 2018 training cost to 2023 dollars with its own table (1.256 and 1.195); our view uses the site's one index, the World Bank's US consumer price index ({{row:price_level_2015_to_2023}} and {{row:price_level_2018_to_2023}}).
- **Household sizes.** Where the site has a national figure (the Demographic and Health Surveys for India, Nigeria, Malawi, Zambia and Kenya), our view reads it: Nigeria 4.5 instead of the sheet's 4.8, Malawi 4.2 instead of 4.3, Zambia 4.7 instead of 4.8 and Kenya 3.7 instead of 3.8 (India is 4.4 in both). The other five countries keep the sheet's census figures.
- **The household spillover** reads the site's copy of the same figure from the Happier Lives Institute (16.24%), and counts through the side-effects setting (Your values), since it is a benefit to people other than the patient.
- **Years a won change counts.** Ambitious Impact counts {{row:years_of_impact:evaluator}} years of patients, the middle of the 5 to 8 years by which one programme in Kerala estimates its advocacy brought access forward. Our view reads the shared years a won reform counts before it would have come anyway ({{row:years_of_impact}} at the defaults), like every model that credits a won reform.
- **The chance the change comes anyway.** Ambitious Impact takes a 5% chance a year that access would improve without the charity; our view sets it to 0, because the shared years a won change counts already answer that question.
- **Credit for what governments carry out.** Ambitious Impact credits the charity with every year of benefit for one year of its own costs. Our view treats the later years' morphine, training and staff time as governments' resources the charity brings in, and credits it the shared share of that good ({{row:mobiliser_share}}); Ambitious Impact's view keeps all of it. This is the largest of our steps.
- **Staff pay**: with credit by share of resources on, staff's forgone pay counts as part of the cost (a small step here, since most of the cost is morphine and training).
- **Missing data**: no charity has run the idea, so nothing in it has been measured for this charity, and the result carries the site's missing-data discount.
- **The estimate's age**: our view discounts the December 2025 estimate a little for its age (a site setting).

The sheet has no counterfactual for the co-founders' or the funding's other uses, so there is nothing of that kind to leave out.

### Biggest uncertainties

- **Costs against benefits.** The cost counted is one year of the charity at scale, including one year of morphine and training, while the benefit counted runs for several years of patients. Our view treats the later years as governments' work, under the mobiliser's share; if the charity paid for them itself, the cost per DALY would be several times higher.
- **How long and how much pain is relieved.** The benefit is two weeks of relief per patient; the sheet's range runs to 90 days, which would multiply the benefit and the morphine cost. The benefit is 72% of the whole disability weight of the illnesses (an average over 188 conditions in the Global Burden of Disease), not of the pain alone; the Global Burden of Disease's own terminal-phase states differ by only 0.03 with and without strong medication (0.569 against 0.540), so a weight for the pain relieved alone would be far smaller.
- **The household spillover** is borrowed from psychotherapy for depression and makes up about a third of the DALYs; no study measures it for pain relief at the end of life.
- **Whether the advocacy succeeds and how much faster it makes access**: a 50% chance, five years to scale (2 to 10 in Ambitious Impact's sources) and the years a won change counts are judgments, informed by one programme's experience in Kerala.
- **Unmet need and reach**: 99% of the need unmet and 60% of it reached are both near the top of what is plausible across ten countries.
- The report's text gives the side effects a disability weight of 0.004, the sheet 0.114; either way they change the result by under 1%.

### What isn't modelled

- Benefits beyond the two weeks of pain relief, such as relief for patients who need opioids for longer, and pain from conditions outside palliative care.
- Diversion and misuse of opioids, which the report expects to be limited by the supply-chain safeguards the charity would introduce.
- Deaths: pain relief in palliative care is not expected to change when people die, and none are counted.
- Effects in countries beyond the ten modelled.

### Sources

- Ambitious Impact (McGovern and Fairless), [Improving access to pain relief for people in palliative care in LMICs](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_e0e02f2a5d2c44908d1c891890ea9da4.pdf) (December 2025; [Zenodo record](https://doi.org/10.5281/zenodo.18242079), CC BY 4.0), section 6, and its [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/156-AVQqVeM0eBu9lovsOgWAW_pdGzvf1fTaUj9XUB4E/edit).
- Happier Lives Institute (Dupret, McGuire and Plant, 2023), [Pain relief: a shallow cause exploration](https://www.happierlivesinstitute.org/report/pain-relief/): the share needing palliative care, the treatment length and the morphine price.
- McGuire et al. (2024), [The wellbeing cost-effectiveness of StrongMinds and Friendship Bench](https://www.happierlivesinstitute.org/report/the-wellbeing-cost-effectiveness-of-strongminds-and-friendship-bench-combining-a-systematic-review-and-meta-analysis-with-charity-related-data-nov-2024-update/): the household spillover.
- African Palliative Care Association, annual reports [2018-2019](https://africanpalliativecare.org/sites/default/files/2023-10/APCA-Annual-Report-2018-2019.pdf) and [2023-2024](https://www.africanpalliativecare.org/sites/default/files/2025-03/APCA%20Annual%20Report%202023%202024.pdf): training costs per health worker.
- IAHPC, [Improved access to morphine in Sierra Leone](https://iahpc.org/what-we-do/communication/pallinews/2024/december-5/improved-access-to-morphine-in-sierra-leone/) (2024): the lab set-up cost.
- Global Burden of Disease 2023 disability weights; UNFPA's [World Population Dashboard](https://www.unfpa.org/data/world-population-dashboard); The DHS Program's STATcompiler (household sizes).
