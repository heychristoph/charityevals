### Summary

UNICEF, the United Nations Children's Fund, works with governments in about 190 countries on children's health, nutrition, schooling, protection, water and social protection, and responds to emergencies. Its child-survival work (immunization, treatment of severe wasting, vitamin A and other nutrition, primary health care) cost {{row:program_spend}} in 2025, the largest of its five programme areas. We estimate **{{result}} years of healthy life per $1,000** for it, given through UNICEF USA (range {{range}}). UNICEF counts the children its programmes reach but publishes no controlled evaluation of its own work, so every branch is built from global estimates and studies of the same interventions elsewhere, credited at UNICEF's share of what everyone spends on the same work, and counted at half by the site's missing-data slider.

The other four programme areas have their own models: [education](/unicef/unicef-charityevals-education) ({{result:unicef-charityevals-education}}), [child protection](/unicef/unicef-charityevals-protection) ({{result:unicef-charityevals-protection}}), [water, sanitation, hygiene and climate](/unicef/unicef-charityevals-wash) ({{result:unicef-charityevals-wash}}) and [social protection](/unicef/unicef-charityevals-social-protection) ({{result:unicef-charityevals-social-protection}}). Emergencies are not a separate line: UNICEF books its humanitarian spending ($4.6 billion, 59% of programme spending) inside each goal area, so each model covers its area's crisis work too.

### Which organisation we model, and why

In the United States and the other rich countries with a National Committee, unicef.org's "Donate" sends donors to that committee: in the United States, UNICEF USA (the US Fund for UNICEF), a separate US charity. Elsewhere it takes the gift for UNICEF directly. National Committees raise money and pass it to UNICEF as grants (UNICEF USA wired $451 million in its year to June 2025; National Committees together gave UNICEF $1.83 billion in 2025). They run no programmes abroad themselves, so the programmes a gift pays for are UNICEF's. We therefore model UNICEF itself, from its audited 2025 accounts and results reports, and add the committee's own cost as part of the overhead: UNICEF USA spent {{row:national_committee_cost_ratio}} dollars for each dollar it passed on (fundraising, management, US public information and US grants). A gift made straight to UNICEF from a country without a committee skips that step, and would count about a third more.

### How the model works

**Immunization** ($773 million). UNICEF buys vaccines for governments and Gavi (with their money, not in its accounts) and spends its own on supplies, cold chains, campaigns, polio eradication and reaching unvaccinated children. We take UNICEF's own figure that immunization averts about 4.2 million deaths a year (from the modelling of 50 years of the Expanded Programme on Immunization; 95% of them under five), over the 110 million infants fully vaccinated in 2025, and credit UNICEF with its spending's share of the yearly cost of immunization in low- and middle-income countries (Portnoy et al.'s $62 billion for 2011-2020, in today's prices: about {{row:imm_attribution_share}}). Half of that credit counts as lost if UNICEF's money were gone, since governments and Gavi pay for the vaccines and staff and others would take on part of UNICEF's role.

**Severe wasting** ($393 million). UNICEF-supported programmes admitted 9 million severely wasted children for treatment, about three quarters of all treated worldwide. Untreated, such a child dies about seven times as often as other young children (GiveWell's figure), about {{row:sam_cfr_untreated}} over the months a case lasts; treatment averts {{row:sam_share_averted}} of those deaths (the site's shared figure). UNICEF's spending per child is a quarter to a half of the full cost of treatment, which governments' clinics and partners pay the rest of.

**Nutrition prevention** ($552 million). UNICEF delivered 488 million vitamin A capsules, reaching 311 million children with two doses. We count today's smaller effect of vitamin A (half the Cochrane review's 12% fewer deaths) at UNICEF's share of the supplements' cost, and value the rest of this spending (counselling, supplements for pregnant women, food policy) at a quarter of vitamin A's value per dollar.

**Primary health care** ($1.6 billion, with early childhood, HIV and mental health). UNICEF supported 39 million births in health facilities and reached 52 million children with care for childhood illness. Most of that care would happen without it, so we credit its support with a small share of the deaths the full community packages avert in trials (6% of newborn deaths and 4% of child deaths for those counted), at a quarter of the cost.

Every branch is discounted for the wait from gift to spending (UNICEF's and UNICEF USA's cash balances), for funging inside UNICEF's mostly earmarked budget, and for delivery losses. Illness averted beside the deaths is added as GiveWell's shares.

### What drives the result

Immunization is about three fifths of the result and severe wasting a quarter; primary health care, though half the spending, adds little. The missing-data slider, the value of a child's life, and how much of the vaccination UNICEF supports would go on without its money move the result most, then the cost of immunization programmes (which sets UNICEF's credit share), the trust placed in the global deaths-averted estimate, and the full cost of treating a wasted child.

### Biggest uncertainties

- What UNICEF's next dollar adds to national immunization programmes that governments and Gavi mostly pay for: we credit it by its share of the cost and halve that, a judgment.
- The global estimate of deaths vaccination averts, which comes from disease models rather than measurement.
- What UNICEF's support to existing primary care adds to children's survival, which no study of this kind of support measures.
- How the spending of each result area splits within it (UNICEF publishes no split of its nutrition spending by intervention).

### What isn't modelled

Maternal deaths averted by facility births, polio eradication's value beyond the deaths counted, outbreak responses, HIV prevention for babies, early childhood development, and UNICEF's advocacy for Gavi's replenishment (+); aid diverted in conflict settings, money that replaces governments' own, and vaccine-derived polio outbreaks (-). Together a judged +3%.

### How this model was checked

Built with charityevals' direct-health template on 27 November 2026 as one model of four branches (Convention 4), alongside four models of UNICEF's other goal areas; the mechanical checks (preflight) pass. The independent audit (audit-cea in a fresh agent) follows this build; its rounds and what they change will be listed here.

### Sources

- [UNICEF, Financial report and audited financial statements for the year ended 31 December 2025 (A/81/5/Add.3)](https://documents.un.org/doc/undoc/gen/n26/144/09/pdf/n2614409.pdf)
- [UNICEF, Global Annual Results Report 2025, Goal Area 1: Health](https://www.unicef.org/media/183016/file/UNICEF-GARR_GA1_Health_FINAL_WEB.pdf.pdf) and [Nutrition](https://www.unicef.org/media/182721/file/Global-annual-results-report-GA1-vol-II-Nutrition-2025.pdf.pdf)
- [UNICEF, Annual report for 2025 of the Executive Director (E/ICEF/2026/10)](https://www.unicef.org/executiveboard/media/38016/file/2026-10-EDAR-EN-ODS-2026-06-04.PDF)
- [UNICEF, Annual report on UNICEF humanitarian action 2025 (E/ICEF/2026/13)](https://www.unicef.org/executiveboard/media/37811/file/2026-13-Humanitarian-annual-report-EN-ODS.PDF)
- [United States Fund for UNICEF, Form 990, July 2024 to June 2025](https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630309349300223_public.xml)
- [Shattock et al. (2024), Contribution of vaccination to improved survival and health, The Lancet](https://doi.org/10.1016/s0140-6736(24)00850-x)
- [Portnoy et al. (2015), Costs of vaccine programs across 94 low- and middle-income countries, Vaccine](https://doi.org/10.1016/j.vaccine.2014.12.037)
- [WHO and UNICEF, immunization coverage estimates for 2025](https://www.unicef.org/press-releases/global-childhood-immunization-coverage-inches-forward-despite-conflict-and-hesitancy)
- [Imdad et al. (2022), Vitamin A supplementation for preventing morbidity and mortality in children, Cochrane](https://doi.org/10.1002/14651858.CD008524.pub4)
