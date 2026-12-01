### Summary

World Spine Care runs clinics that give free, conservative care for back, neck and joint pain: education, exercise and manual therapy. It works in Botswana, the Dominican Republic, Ghana, India and South Africa, and since October 2023 in Cross Lake, an Indigenous community in northern Manitoba. Our model counts its 2024 spending, about {{row:cost_total}} across its charities, against the patients it treated that year. It comes to **{{result}} years of healthy life per 1,000 dollars**. The result is low because back pain carries a small disability weight, a course of care removes only part of it for a few months, and much of the clinics' resources come from volunteers and governments. Both programmes are discounted for missing data: no clinic has measured its patients' outcomes.

### What the charity does

World Spine Care was founded in 2008 by the spine specialist Scott Haldeman. It works through five charities, in Botswana, Canada, South Africa, the US and the UK. Its first clinic opened in 2011-2012 at Mahalapye District Hospital in Botswana, then in the village of Shoshong. Clinics followed in Moca (Dominican Republic, 2014), Accra (Ghana, 2016), Navi Mumbai (India, 2016), Gaborone (Botswana, 2021), Hoedspruit (South Africa) and Cross Lake (Canada, 2023).

Each clinic is led by a volunteer chiropractor or physiotherapist who usually serves for about a year. Governments and hospitals give the space, some staff, interpreters and supplies. In Ghana the clinic is funded by the Ghana Health Service, and in India the university hospital provides the staff. Patients pay nothing to the charity. The charity also trains local health workers, funds scholarships, runs community exercise classes and does research, including the Global Spine Care Initiative's model of care.

### How the impact happens

Back and neck pain are the world's leading cause of years lived with disability. In the places World Spine Care works, people with chronic spine pain usually get painkillers, if anything. Trials of the kind of care its clinics give find modest gains: in a Cochrane review of 249 trials, exercise lowered chronic low back pain by about 15 points on a 100-point scale against no treatment or usual care, and functional limitations by about 7. Manual therapy did about as well as exercise. The gains are largest in the first months and fade after that.

### How the model works

- **Cost:** {{row:program_spend}} of programme spending in 2024. That is World Spine Care Canada's spending (from its return to the Canada Revenue Agency) and the US charity's (from its Form 990), plus our estimate of {{row:other_entities_spend}} spent by the Botswana and South Africa entities, which publish no accounts. Management and fundraising bring the total to {{row:cost_total}}.
- **Two programmes:** the clinics abroad ({{row:lmic_spend}}) and the Cross Lake clinic with its research ({{row:cl_spend}}).
- **Patients:** the clinics abroad haven't published a visit count since 2019 (over 11,000 that year). From the charity's running totals we estimate {{row:lmic_visits}} visits in 2024; at the {{row:visits_per_patient}} visits per patient of the last published clinic counts, that is {{row:lmic_people}} patients. Cross Lake saw 232 patients in its first 20 months, about {{row:cl_people}} a year.
- **Gain per patient:** the average person with low back pain loses {{row:dw_lbp_average}} of a year of healthy life each year (GBD 2021). We take the clinics' patients to be {{row:patient_severity_vs_average}} times as disabled, since they are seeking care, and a course of care to remove {{row:rel_disability_reduction}} of that disability, for the equivalent of {{row:effect_years}} of a year at the full effect. That gives {{row:dalys_per_patient}} healthy years per patient.
- **Adjustments:**
  - the trials' quality ({{row:internal_validity_adj}}) and how well they carry over to volunteer-run clinics with patients who travel far ({{row:external_validity_adj}});
  - the share of the gain patients wouldn't have had anyway: {{row:lmic_counterfactual_adj}} abroad, {{row:cl_counterfactual_adj}} at Cross Lake;
  - credit: abroad, World Spine Care's spending is {{row:lmic_attribution_share}} of all the resources behind the care, once we count the volunteers' unpaid time at local pay and the governments' and hospitals' contributions. At Cross Lake its share is {{row:cl_attribution_share}};
  - the share of patients who get a full course of care: {{row:implementation_adj}};
  - the wait before a donation is spent (the US charity holds several years of its spending): {{row:wait_discount}};
  - other effects, such as fewer opioid prescriptions and getting back to work, add {{row:other_unmodelled_share}}.
- **Missing data:** both programmes take the missing-data discount, because the visits abroad are our estimate and the gain comes from trials elsewhere.

### What drives the result

The inputs that move the result most are the missing-data discount, how long the gain lasts, the share of disability removed, how disabled the patients are and how well the trials carry over. The cost per patient treated is about {{row:cost_per_person}}, and the gain per patient before adjustments is about {{row:dalys_per_patient}} of a healthy year.

### Biggest uncertainties

- **The gain:** no clinic has measured its patients' pain or disability over time against any comparison. The Cross Lake chart review found fewer opioid prescriptions and more patients able to work after the clinic opened, but it had no control group.
- **The patients:** World Spine Care hasn't published visits by clinic or year since 2016, or a total since 2019. Our 2024 figure comes from its running totals.
- **The money:** its five charities publish no combined accounts. The Botswana and South Africa entities' spending is our estimate, and the US charity's spending varies a lot from year to year ($49,752 in 2024, $218,890 in 2025).
- **The credit:** the clinics run on volunteers and on government space and staff. Their value at local pay is our estimate.

With so many judged inputs, the result is mostly uncertainty: with every judged input at its low or high end at once, it spans more than a thousandfold.

### What isn't modelled

The training of local health workers, scholarships, community classes and the research are counted only as a share in other effects, as are fewer medicines and less imaging. The UK charity, which spent £2,645 in its year to March 2025, is left out.

### How this model was checked

The mechanical checks (`scripts/audit-model.ts` and `scripts/preflight.ts`) run every invariant of the site's method on the model. In this run no independent audit subagent could be started, so the audit-cea review is still to be done.

### Sources

- World Spine Care, website: https://www.worldspinecare.org
- World Spine Care Canada, T3010 return for 2024, CRA open data: https://open.canada.ca/data/api/action/datastore_search?resource_id=e545170c-3689-4833-b2a8-e9e83100ab59&q=840328488RR0001
- World Spine Care Canada, activities outside Canada, 2024, CRA open data: https://open.canada.ca/data/api/action/datastore_search?resource_id=600fa0f0-6410-493e-a891-1ac25ddf8004&q=840328488RR0001
- World Spine Care (US), Form 990 filings: https://projects.propublica.org/nonprofits/organizations/270360389
- World Spine Care Europe, Charity Commission financial history: https://opencharities.uk/ew/1167251
- Health Canada, grant to World Spine Care Canada (Substance Use and Addictions Program, 2022-2024): https://search.open.canada.ca/grants/record/hc-sc%2C271-2022-2023-Q2-00045%2Ccurrent
- Haldeman et al., World Spine Care: a charity providing spine care in Botswana, Dominican Republic, India and Ghana (ISSLS textbook): https://www.wheelessonline.com/ISSLS/section-6-chapter-1-world-spine-care-a-charity-providing-spine-care-in-botswana-dominican-republic-india-and-ghana/
- World Spine Care, 2019 report: https://wscdev.squarespace.com/blog/world-spine-care-2019-report
- World Spine Care, 5 years of spine care in urban Botswana (2026): https://www.worldspinecare.org/blog/5-years-of-spine-care-in-urban-botswana-respite-and-inspiration
- Tavares et al. (2025), Cross Lake chart review, J Can Chiropr Assoc 69(4): https://chiropractic.ca/wp-content/uploads/2026/01/D201303453_Chiro_69_4_B_Tavares.pdf
- da Silva-Oolup et al. (2020), A case-series of patients in Moca, Dominican Republic, Chiropractic & Manual Therapies: https://link.springer.com/article/10.1186/s12998-019-0294-3
- Chihambakwe et al. (2019), Botswana district hospital providers' perceptions of World Spine Care, Chiropractic & Manual Therapies: https://link.springer.com/10.1186/s12998-019-0250-2
- Hayden et al. (2021), Exercise therapy for chronic low back pain, Cochrane review: https://doi.org/10.1002/14651858.CD009790.pub2
- Verville et al. (2023), Structured exercise for chronic primary low back pain (WHO guideline review), J Occup Rehabil: https://doi.org/10.1007/s10926-023-10124-4
- GBD 2021 Low Back Pain Collaborators (2023), The Lancet Rheumatology: https://doi.org/10.1016/S2665-9913(23)00098-X
- IRS yearly average exchange rates: https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates
