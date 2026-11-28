### Summary

March of Dimes funds research on preterm birth and mothers' health, campaigns for US maternal and infant health programmes, and educates clinicians and parents. This is charityevals' own model of that work in 2025, about a fifth of its programme spending. NICU Family Support, the mobile health centres and the community programmes are [the main March of Dimes model](/march-of-dimes).

We estimate **{{result}} years of healthy life per $1,000** you give to this work. It rests almost entirely on judgment. Every branch is discounted for missing data, since March of Dimes measures no health outcome of its own spending.

### What the charity does

- **Research, about {{row:research_spend}}:** {{row:research_share_of_rms}} of the research and medical support line (a judgment; the accounts don't split it). It funds six Prematurity Research Centers (Stanford, the University of Pennsylvania, the University of California, Cincinnati Children's and the Ohio Collaborative, the Texas Collaborative opened in 2025, Imperial College London) with $5.4m of grants, plus individual scientists and the Innovation Fund.
- **Public and professional education and advocacy, {{row:ppe_spend}}:** the Report Card, training for clinicians, consumer information, the Low Dose, Big Benefits aspirin campaign, and government affairs. These include the reauthorised PREEMIE and Preventing Maternal Deaths Acts, defending federal programmes and more than 65 state and federal bills.

### How the model works

Three branches on the medical-research template, each split into the illness part and the deaths behind the rest. Deaths are valued by age: babies at GiveWell's newborn weights, mothers at the 15-49 weight. Preterm birth's illness lasts a lifetime, so its healthy years are discounted over survivors' ages: {{row:preterm_yld_pv_world}} of them count at the shared discount rate worldwide.

- **Research:** a year of the world's research on preterm birth and maternal health averts {{row:share_burden_averted_per_research_year}} of their burden ({{row:disease_dalys_per_year}} DALYs a year, WHO Global Health Estimates 2023) once in use. It is brought forward {{row:years_brought_forward}} years after a {{row:years_until_effect}}-year wait. March of Dimes is credited with its share of all funders' spending, {{row:research_attribution_share_shared}} of about {{row:research_field_spend}} a year. That figure is the NIH's $444m on preterm and newborn research and $223m on maternal research (2020, in 2025 prices), plus other funders at {{row:research_non_nih_ratio}} the NIH's (the NIH is about 28% of the world's public and philanthropic health research, Viergever and Hendriks 2016). At the defaults the chain gives about half what the returns-to-research reference class implies (a 10% return on UK research after a 15-year lag).
- **Advocacy:** a typical year's wins avert {{row:adv_share_burden_averted}} of the US preterm and maternal burden, counted for the site's shared number of years. March of Dimes has {{row:adv_attribution_share_shared}} of the campaigning groups' credit.
- **Education:** aspirin use among those it is recommended for rises {{row:edu_coverage_gain}} a year. {{row:edu_counterfactual_adj}} of that is due to promotion, and March of Dimes has {{row:edu_attribution_share_shared}} of the promotion. Aspirin averts {{row:edu_burden_rrr}} of a covered pregnancy's preterm and maternal burden (trials: preterm birth RR 0.80). It also averts stillbirths (perinatal deaths RR 0.79), valued at the site's value of a stillbirth.
- It is a past average, counted at March of Dimes' next-dollar figure, {{row:marginal_vs_past_average}}: years of deficits and negative unrestricted net assets make money the constraint.

### What drives the result

- **Value judgments:** the missing-data discount and the mobiliser's share (your values).
- **Research:** the share of the burden a year of research averts, and the years it is brought forward.
- **Next dollar and discount rate:** March of Dimes' next-dollar figure and the discount rate (preterm birth's illness comes over decades).
- **Education:** the yearly rise in aspirin use and March of Dimes' share of the promotion.

### Biggest uncertainties

- No study measures what one funder's perinatal research is worth. The chain is calibrated on returns to UK cancer research.
- No funder database totals the field. Other funders' spending against the NIH's is taken from health research as a whole.
- The policy wins' health effect: review committees and Healthy Start have no controlled evidence of fewer deaths.
- No national series measures the rise in aspirin use.

### What isn't modelled

- The Report Card and PeriStats data, other consumer and professional education, the Innovation Fund's companies, the researchers the centres train, and stillbirths averted by the research (in a small unmodelled share).
- Aspirin's bleeding risk, which the trials found no significant sign of.

### How this model was checked

- **Mechanical checks:** `scripts/preflight.ts` and `scripts/audit-model.ts` (lint, invariants, units, simulation, sources).
- **Round 1 (2026-11-28), independent audit:** 1 high, 4 medium, 8 low. Changes:
  - Preterm birth's lifelong illness is now discounted by its age profile (the high).
  - The research judgment is anchored on the returns-to-research check, not another model.
  - The field's funding adds the NIH's maternal research, with other funders as a ranged multiple.
  - Aspirin's stillbirths have their own row.
  - The aspirin trend is anchored on the 2014 recommendation, 2019-20 prescribing and a national 2016-2021 study, which raised the yearly rise from 2 to 3 points.
  - Smaller wording and structure fixes.
  - The result moved from 0.0117 to 0.0101.
- **Round 2 (2026-11-28), verification:** the four mediums and the high resolved. One new medium was raised: the other funders' multiple was anchored on the NIH being half of world health research, where the published count is about 28%. Changes:
  - The multiple is now 2.5 (1.25 to 4), from Viergever and Hendriks 2016.
  - The NIH's 2020 figures are in 2025 prices.
  - The research branch's share of the result fell from about half to a third.
  - The result moved from 0.0101 to 0.0077.
- **Round 3:** to follow.

### Sources

- March of Dimes, [2025 Annual Report](https://www.marchofdimes.org/sites/default/files/2026-09/2025_March_of_Dimes_Annual_Report.pdf) and [Form 990 for 2025](https://www.marchofdimes.org/sites/default/files/2026-09/MOD_2025_Form_990_Public_Final.pdf).
- WHO Global Health Estimates 2023 ([WHO data API](https://xmart-api-public.who.int/DEX_CMS/GHE_FULL?$filter=DIM_GHECAUSE_CODE%20eq%20500%20and%20DIM_SEX_CODE%20eq%20'TOTAL'%20and%20DIM_YEAR_CODE%20eq%202023)); UN IGME stillbirths ([UNICEF data API](https://sdmx.data.unicef.org/ws/public/sdmxapi/rest/data/UNICEF,CME,1.0/USA.CME_SBR+CME_SB..?format=csv&startPeriod=2020)).
- US Preventive Services Task Force (2021), [Low-dose aspirin use for the prevention of morbidity and mortality from preeclampsia](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/low-dose-aspirin-use-for-the-prevention-of-morbidity-and-mortality-from-preeclampsia-preventive-medication).
- Viergever and Hendriks (2016), [The 10 largest public and philanthropic funders of health research](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID%3A26892771&resultType=core&format=json); Bremer et al. (2021), [NIH preterm and newborn research](https://pmc.ncbi.nlm.nih.gov/articles/PMC8616612/); NICHD, [Accelerating research to prevent maternal morbidity and mortality](https://www.nichd.nih.gov/health/topics/maternal-mortality/accelerating-research); Glover et al. (2014), [returns to UK cancer research](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4058434/fullTextXML).
