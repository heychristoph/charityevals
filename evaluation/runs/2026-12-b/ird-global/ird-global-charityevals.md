### Summary

IRD Global (Interactive Research and Development) designs and runs health programmes, mostly in Pakistan. Our model counts its 2024 work, with each programme as a branch: small airtime payments with SMS reminders that bring children in Sindh back for their vaccinations, support to the province's electronic immunization registry, tuberculosis screening and linkage to care, technical help to Pakistan's school deworming programme, counselling, newborn eye screening with women's health and surgery projects, and early childhood playhouses in South Africa. It comes to **{{result}} years of healthy life per 1,000 dollars**, with a plausible range of {{range}}. About {{row:inc_share_of_value}} of the value comes from the vaccination payments, the one programme whose effect IRD measured in its own randomised trial, and {{row:tb_share_of_value}} from tuberculosis case finding. IRD publishes no accounts, so the spending behind every figure is our estimate.

### What the charity does

IRD started in Karachi in 2004 and now works through affiliates in Pakistan, Singapore, the United States, South Africa and Bangladesh. It runs its programmes itself or alongside governments, and builds digital tools for them.

- **Vaccination payments (Choti Khushi):** caregivers in Sindh whose children are on the provincial registry get a small mobile airtime top-up, about 200 rupees, when a child comes in on time for a scheduled dose, plus SMS reminders. IRD tested this in a randomised trial of over 11,000 children and then scaled it up from 2022; by the end of 2024 it had reached over 1.5 million children.
- **Immunization registry:** IRD built and supports Zindagi Mehfooz, the electronic registry Sindh's vaccinators use to track every child and find those who miss doses.
- **Tuberculosis:** screening in clinics and communities, chest X-rays with computer-aided reading, testing, linking people found to treatment, and preventive treatment for their household contacts.
- **Deworming:** technical support to the government's school deworming rounds.
- **Counselling:** lay counsellors trained to deliver brief talking therapy for depression and anxiety.
- **Newborn, women's health and surgery:** screening premature babies in Bangladesh for retinopathy, an eye disease that can blind them, and getting them treated; screening newborns for birth defects; cancer screening and maternal mental health; and surgical projects.
- **Early childhood (South Africa):** community playhouses, sessions for caregivers and training for early-childhood workers.

### How the impact happens

Vaccines prevent deaths from measles, pneumonia, diarrhoea and other diseases in young children. A child who finishes the schedule is better protected, and the payments raise the share who do. Finding tuberculosis early and putting people on treatment cuts the chance they die of it, which is high without treatment. Deworming children, and stimulating very young ones, may raise their earnings as adults. Counselling eases depression for a while. Treating retinopathy in time saves a premature baby's sight.

### How the model works

- **Cost:** IRD publishes no audited accounts. We take its immunization spending from a reported grant and the other lines from our judgment. All its programmes together cost about {{row:program_spend}} a year, or {{row:cost_total}} with a share of overheads. That fits the budget band IRD reported to Lever for Change.
- **Vaccination payments:** about {{row:inc_children}} children were newly enrolled each year in 2023 and 2024, at about {{row:inc_cost_per_child}} each. In IRD's trial, the arms that paid a fixed amount, as the programme does, raised full immunization by 10 points. Taking off a little because today's payment is near the trial's smaller amount, we use {{row:inc_fic_gain}}. That is about {{row:inc_extra_fic}} more fully immunized children, at about {{row:inc_cost_per_extra_fic}} each. Each one averts about {{row:imm_deaths_per_extra_fic}} deaths before age five, built from Pakistan's child death rate, the share of those deaths vaccines prevent and how much of that the extra doses add. The airtime is also counted as a cash transfer.
- **Registry support:** a smaller gain in full immunization ({{row:reg_fic_gain}}) across the {{row:reg_children}} children the registry enrols each year. We count {{row:reg_counterfactual_adj}} of it as IRD's, because the government runs the registry.
- **Tuberculosis:** the TB spending divided by a published cost of finding a person with TB and linking them to care, {{row:tb_cost_per_patient}}, gives about {{row:tb_patients}} people a year. Without treatment, {{row:tb_risk_untreated}} would die of it; treatment removes {{row:tb_risk_reduction}} of that risk. We count {{row:tb_counterfactual_adj}} as found because of IRD, since many would have been found later anyway.
- **Deworming:** about {{row:dw_children}} children dewormed, an income gain from the Kenyan long-run study scaled down for Pakistan's lighter worm burden, and a small share of the rounds credited to IRD's support.
- **Counselling:** about {{row:mh_clients}} people, an effect of {{row:mh_effect_sd}} of a standard deviation lasting {{row:mh_effect_years}} years, plus some benefit to their households.
- **Newborn, women's health and surgery:** about {{row:nb_rop_treated}} premature babies treated a year, of whom {{row:nb_blind_risk}} would have gone blind; treatment prevents {{row:nb_treatment_efficacy}} of that. The line's other projects publish no results, so their spending is valued at a rough cost per healthy year from the medical literature.
- **Early childhood:** about {{row:ecd_children}} children a year, with an earnings gain taken as a small fraction ({{row:ecd_dose_ratio}}) of what a much more intensive programme of home visits achieved in Jamaica.
- **Adjustments:** each branch has its own evidence, counterfactual and credit adjustments. Only the vaccination payments rest on a trial of the same delivery; the other branches are thin and take the missing-data discount. A share is added for benefits not modelled, mainly herd protection and fewer TB infections passed on: {{row:unmodelled_benefits_adj}}.

### What drives the result

Most of what IRD does is cheap per person, but most of what we count is held back by the adjustments. The inputs that move the result most are the missing-data discount on the thin branches, the discount rate, the cost of finding each person with TB, the value of a child's death averted, and how much protection the extra vaccinations add.

### Biggest uncertainties

- **Spending:** IRD's spending on each programme is our estimate. If the TB work cost twice what we assume for the same number of people found, the result would fall by about a fifth.
- **Tuberculosis:** IRD hasn't published how many people it found in 2024, or how many would have been found anyway. We use a published cost per case from similar projects, which varies widely between them.
- **Vaccination payments at scale:** the trial ran from 2017 to 2019. The scaled programme works alongside a registry that has raised coverage on its own, so the gain may be smaller now. An evaluation of the scaled programme hasn't been published.
- **Deworming and early childhood:** whether these raise earnings in Pakistan and South Africa, with lighter worm infection and lighter-touch programmes than the studies, is unsure.

### What isn't modelled

Herd protection, fewer TB infections passed on, preventive treatment for TB contacts and small benefits are counted only as a share. Diabetes and hypertension screening and South Africa's community mental-health work are paid for within the TB and counselling lines, but their benefits are counted only in that share. The newborn line's projects other than eye screening are valued at a stand-in cost per healthy year. The ages of TB deaths use a split from sub-Saharan Africa, as no split for Pakistan is in our facts.

### How this model was checked

Audit rounds are listed in audits/ird-global-charityevals/. Round 1 found three high issues. Two programme lines (newborn, women's health and surgery, and early childhood in South Africa) had been left out, and they are now modelled. TB preventive treatment, diabetes and hypertension screening and community mental-health work were missing from the list of gaps, and they are now listed. The vaccination payments' effect used the trial's pooled figure rather than its fixed-payment arms, and it now uses the fixed-payment arms. It also found medium issues, now fixed: the immunization spending's source, TB reach not tied to its cost, TB treatment's effect, the registry's yearly count, and the split by country. Together these took the result from 1.76 to {{result}}. Round 2 found no high or medium issues.

### Sources

- Chandir et al. 2022, small mobile conditional cash transfers to improve routine childhood immunization in Pakistan, a randomised trial, EClinicalMedicine 50:101500: https://economics.mit.edu/sites/default/files/2022-08/1-s2.0-S2589537022002309-main.pdf
- J-PAL, Mobile conditional cash transfers to improve routine childhood immunization (case study, updated May 2025): https://www.povertyactionlab.org/case-study/mobile-conditional-cash-transfers-improve-routine-childhood-immunization
- Global Innovation Fund, CCTs for Immunisations: https://www.globalinnovation.fund/investments/cct-for-immunisations
- Lever for Change, IRD Global profile: https://leverforchange.org/organizations/ird-global/
- IRD Global, organisation infographic (January 2026): https://ird.global/wp-content/uploads/2026/01/IRD-Global-Infographic-V15-E.pdf
- IRD Global, home page: https://ird.global/
- Mehmood et al. 2022, zero-dose children in Sindh, BMJ Open: https://doi.org/10.1136/bmjopen-2021-058985
- Wahl et al. 2018, burden of pneumococcus and Hib in children, Lancet Global Health: https://doi.org/10.1016/s2214-109x(18)30247-x
- Gomes et al. 2022, cost-effectiveness of TB REACH wave 5 case-finding projects, PLoS ONE: https://doi.org/10.1371/journal.pone.0270816
- Tiemersma et al. 2011, natural history of tuberculosis, PLoS ONE: https://pmc.ncbi.nlm.nih.gov/articles/PMC3070694/
- Dorman et al. 2021, four-month rifapentine regimens for tuberculosis, NEJM: https://doi.org/10.1056/NEJMoa2033400
- Hamory et al. 2021, twenty-year economic impacts of deworming, PNAS: https://doi.org/10.1073/pnas.2023185118
- Schäfer et al. 2023, WHO's scalable psychological interventions, World Psychiatry: https://doi.org/10.1002/wps.21129
- Gertler et al. 2014, labor market returns to early childhood stimulation in Jamaica, Science: https://doi.org/10.1126/science.1251178
- Salomon et al. 2015, disability weights for the Global Burden of Disease, Lancet Global Health: https://doi.org/10.1016/S2214-109X(15)00069-8
