### Summary

UNICEF, the United Nations Children's Fund, works with governments in about 190 countries on children's health, nutrition, schooling, protection, water and social protection, and responds to emergencies. Its child-survival work (immunization, treatment of severe wasting, vitamin A and other nutrition, primary health care) cost {{row:program_spend}} in 2025, the largest of its five programme areas. We estimate **{{result}} years of healthy life per $1,000** for it, given through UNICEF USA (range {{range}}). UNICEF counts the children its programmes reach but publishes no controlled evaluation of its own work, so every branch is built from global estimates and studies of the same interventions elsewhere, credited at UNICEF's share of what everyone spends on the same work. All but vitamin A (whose count meets the trials of the same supplements) are counted at {{row:imm_missing_data_adj}} by the site's missing-data slider.

The other four programme areas have their own models: [education](/unicef/unicef-charityevals-education) ({{result:unicef-charityevals-education}}), [child protection](/unicef/unicef-charityevals-protection) ({{result:unicef-charityevals-protection}}), [water, sanitation, hygiene and climate](/unicef/unicef-charityevals-wash) ({{result:unicef-charityevals-wash}}) and [social protection](/unicef/unicef-charityevals-social-protection) ({{result:unicef-charityevals-social-protection}}). Emergencies are not a separate line: UNICEF books its humanitarian spending ($4.6 billion, 59% of programme spending) inside each goal area, so each model covers its area's crisis work too.

### Which organisation we model, and why

In the United States and the other rich countries with a National Committee, unicef.org's "Donate" sends donors to that committee: in the United States, UNICEF USA (the US Fund for UNICEF), a separate US charity. Elsewhere it takes the gift for UNICEF directly. National Committees raise money and pass it to UNICEF as grants (UNICEF USA wired $451 million in its year to June 2025; National Committees together gave UNICEF $1.83 billion in 2025). They run no programmes abroad themselves, so the programmes a gift pays for are UNICEF's. We therefore model UNICEF itself, from its audited 2025 accounts and results reports, and add the committee's own cost as part of the overhead: of each dollar UNICEF USA raised, its own spending other than grants to UNICEF (fundraising, management, US public information, advocacy and US grants) used a part, so about {{row:national_committee_cost_ratio}} dollars are given for each dollar that reaches UNICEF. A gift made straight to UNICEF from a country without a committee skips that step, and would count that much more.

### How the model works

**Immunization** ($773 million). UNICEF buys vaccines for governments and Gavi (with their money, not in its accounts) and spends its own on supplies, cold chains, campaigns, polio eradication and reaching unvaccinated children. We take UNICEF's own figure that immunization averts about 4.2 million deaths a year (from the modelling of 50 years of the Expanded Programme on Immunization; 95% of them under five), over the 110 million infants fully vaccinated in 2025, and credit UNICEF with its spending's share of what every payer spends on immunization in low- and middle-income countries ($9.6 billion in 2017 by Ikilezi et al.'s measurement, in 2025 prices and grown since: about {{row:imm_attribution_share}}). Of that credit, {{row:imm_counterfactual_adj}} counts: the share of UNICEF's own work (supply chain, campaigns, polio, outreach to unvaccinated children) others wouldn't take over.

**Severe wasting** ($393 million). UNICEF-supported programmes admitted 9 million severely wasted children for treatment, about three quarters of all treated worldwide. Untreated, such a child dies about seven times as often as other young children (GiveWell's figure), about {{row:sam_cfr_untreated}} over the months a case lasts; treatment averts {{row:sam_share_averted}} of those deaths (the site's shared figure). UNICEF's spending per child is a quarter to a half of the full cost of treatment, which governments' clinics and partners pay the rest of.

**Nutrition prevention** ($552 million). UNICEF delivered 488 million vitamin A capsules, reaching 311 million children with two doses. We count the Cochrane review's 12% fewer deaths scaled by today's lower deficiency (about {{row:vas_mortality_reduction}}) at UNICEF's share of the supplements' cost, and value the rest of this spending (counselling, supplements for pregnant women, food policy) at {{row:nutp_other_relative_value}} of vitamin A's value per dollar, as a thin branch of its own.

**Primary health care** ($1.6 billion, with early childhood, HIV and mental health). UNICEF supported 39 million births in health facilities and reached 52 million children with care for childhood illness. Most of that care would happen without it, so we credit its support with a small share of the deaths the full community packages avert in trials ({{row:phc_newborn_share_averted}} of newborn deaths and {{row:phc_child_share_averted}} of child deaths for those counted), at UNICEF's share ({{row:phc_attribution_share}}) of the resources behind the support it adds. Newborn deaths are valued at the site's neonatal weight.

Every branch is discounted for the wait from gift to spending (UNICEF's and UNICEF USA's cash balances), for funging inside UNICEF's mostly earmarked budget, and for delivery losses. Illness averted beside the deaths is added as GiveWell's shares.

### UNICEF's other programmes

- **Education** ($1.56 billion): 27.8 million out-of-school children supported to attend and 24.5 million given learning materials, valued as a year's learning carried into adult earnings at the site's shared figures, with further years of schooling for some, at UNICEF's share of the cost.
- **Child protection** ($934 million): four branches, valued as gains in mental health and wellbeing: structured psychosocial support (a small share of the 46.7 million reached, built from the money), services for children and survivors of violence, parenting programmes (from a meta-analysis of 23 trials in humanitarian settings) and child-marriage prevention. Most of the reach is light-touch and runs through government services, so its result is low.
- **Water, sanitation, hygiene and climate** ($1.24 billion): temporary water in emergencies and lasting supply for 34.5 million people (diarrhoeal deaths and illness averted over a service life, and time saved), with the climate work's non-water spending at the site's figure for development aid.
- **Social protection** ($607 million): humanitarian cash, measured (counted and handed out), valued on the log scale over the months it covers, and support to governments' cash-transfer systems at the site's figure for development aid.

### What drives the result

Immunization is {{row:imm_share_of_value}} of the value of deaths averted and severe wasting {{row:sam_share_of_value}}; primary health care, {{row:phc_share_of_spend}} of the spending, gives {{row:phc_share_of_value}}. The missing-data slider, the value of a child's life, and how much of UNICEF's immunization work others would take over move the result most, then immunization spending by all payers (which sets UNICEF's credit share), the trust placed in the global deaths-averted estimate, and the full cost of treating a wasted child.

### Biggest uncertainties

- What UNICEF's next dollar adds to national immunization programmes that governments and Gavi mostly pay for: we credit it by its share of the cost and judge how much of its own role others would take over.
- The global estimate of deaths vaccination averts, which comes from disease models rather than measurement.
- What UNICEF's support to existing primary care adds to children's survival, which no study of this kind of support measures.
- How the spending of each result area splits within it (UNICEF publishes no split of its nutrition spending by intervention).

### What isn't modelled

Maternal deaths averted by facility births, polio eradication's value beyond the deaths counted, outbreak responses, HIV prevention for babies, early childhood development, and UNICEF's advocacy for Gavi's replenishment (+); aid diverted in conflict settings, money that replaces governments' own, vaccine-derived polio outbreaks, and the overlap of branches reaching the same children (-). Together a judged {{row:other_unmodelled_share}}.

### How this model was checked

Built with charityevals' direct-health template on 27 November 2026 as one model of four branches (Convention 4), alongside four models of UNICEF's other goal areas; the mechanical checks (preflight) pass. Round 1 of the independent audit (audit-cea in fresh agents) found, across the five models, 7 high, 22 medium and 39 low findings; all highs and mediums were fixed. In this model: the cost behind UNICEF's credit share for immunization is now measured spending by all payers in low- and middle-income countries (Ikilezi et al. 2021) at the site's price index, not a projection with typed inflation; vitamin A is a measured branch apart from the rest of nutrition prevention; the side-effect tag is back on the supplementary shares; the delivery shortfall no longer counts twice where credit is a cost share; primary care's credit is UNICEF's share of the support it adds; and immunization's counterfactual asks only whether others would take over UNICEF's role. The result rose from 0.99 to {{result}}. The other models changed as their audits asked (education 0.27 to {{result:unicef-charityevals-education}}, water 0.14 to {{result:unicef-charityevals-wash}}, protection 0.018 to {{result:unicef-charityevals-protection}}, social protection 0.27 to {{result:unicef-charityevals-social-protection}}); UNICEF USA's route cost is now charged per dollar it raised. Round 2 verifies the fixes.

### Sources

- [UNICEF, Financial report and audited financial statements for the year ended 31 December 2025 (A/81/5/Add.3)](https://documents.un.org/doc/undoc/gen/n26/144/09/pdf/n2614409.pdf)
- [UNICEF, Global Annual Results Report 2025, Goal Area 1: Health](https://www.unicef.org/media/183016/file/UNICEF-GARR_GA1_Health_FINAL_WEB.pdf.pdf) and [Nutrition](https://www.unicef.org/media/182721/file/Global-annual-results-report-GA1-vol-II-Nutrition-2025.pdf.pdf)
- [UNICEF, Annual report for 2025 of the Executive Director (E/ICEF/2026/10)](https://www.unicef.org/executiveboard/media/38016/file/2026-10-EDAR-EN-ODS-2026-06-04.PDF)
- [UNICEF, Annual report on UNICEF humanitarian action 2025 (E/ICEF/2026/13)](https://www.unicef.org/executiveboard/media/37811/file/2026-13-Humanitarian-annual-report-EN-ODS.PDF)
- [United States Fund for UNICEF, Form 990, July 2024 to June 2025](https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630309349300223_public.xml)
- [Shattock et al. (2024), Contribution of vaccination to improved survival and health, The Lancet](https://doi.org/10.1016/s0140-6736(24)00850-x)
- [Ikilezi et al. (2021), Estimating total spending by source of funding on routine and supplementary immunisation activities in low-income and middle-income countries, 2000-17, The Lancet](https://europepmc.org/article/PMC/PMC8844562)
- [WHO and UNICEF, immunization coverage estimates for 2025](https://www.unicef.org/press-releases/global-childhood-immunization-coverage-inches-forward-despite-conflict-and-hesitancy)
- [Imdad et al. (2022), Vitamin A supplementation for preventing morbidity and mortality in children, Cochrane](https://doi.org/10.1002/14651858.CD008524.pub4)
