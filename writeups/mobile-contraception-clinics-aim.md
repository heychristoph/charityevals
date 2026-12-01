### Summary

This is an idea, not a charity. Ambitious Impact (AIM) recommended it in January 2026: a new charity running a fleet of mobile clinics, each a vehicle with three clinical staff and a driver, that visit rural and hard-to-reach communities to offer implants, IUDs, injections and pills to women who want them. AIM modelled it in five countries (Burundi, Angola, Nigeria, Uganda and Zambia) and puts the cost of one additional year of modern contraception at about $6.6 for a charity running 50 clinics, the average of the five countries ($4.5 in Angola to $9.7 in Zambia). AIM stops there. We value each year of contraception at GiveWell's figure for what it does for women and their families, which comes to about **{{result}} years of healthy life per 1,000 dollars**. No charity has been founded from the idea yet, so this is an estimate of a plan, not of anyone's results.

### How the model works

- **Reach**: AIM works out how many implants a mobile team gives each year from Marie Stopes International's teams in fifteen African countries and DKT's in Mozambique (about 2,600). It then adds IUDs, injections and pills in the shares mobile clinics report, and cuts each country's number for its rainy season and rainfall.
- **What wouldn't have happened anyway**: each country's projected share of married women already using modern contraception in 2025, from Burundi's 27% and Angola's 14% to Zambia's 58%, is taken as the share of clients who would have used it without the clinics. Only the rest count.
- **Years of protection**: each additional user times USAID's couple-years of protection for her method (3.15 years for an implant, 4.7 for an IUD, one year of injections or pills). USAID's factors already allow for failure, early removal and wastage.
- **Costs**: $325,000 a year for a head office of five plus overheads, AIM's standard first-year and set-up costs spread over the five years to scale, and about $58,000 a year per clinic (the vehicle, its fuel and upkeep, staff at local pay, commodities at UNFPA prices plus supply costs, and outreach). Costs and benefits are both discounted over the five years it takes to reach 50 clinics.
- **Bottom line**: cost per year of protection in each country, averaged over the five. In our view that average is {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una}}. Each year of protection is then worth {{row:uov_per_yop}} units of value. That is GiveWell's value of a year of modern contraception for Nigeria for one country in five and its low-income-country average for the other four. The value covers better health for mothers and children, women's earnings, more for the children a family already has, and well-being.

### Where we differ from Ambitious Impact

- **Valuing a year of protection** (our step): AIM gives no value for a year of contraception. It compares its cost with GiveWell's benchmark of $20 a year. We use GiveWell's own value of a year, the shared figure every family-planning model on the site uses. Its deaths part moves with how much Your values weigh a life. The engine also counts the births it averts and the lives that therefore never start, at the site's weight for those (none by default).
- **Discounting costs** (changed for consistency): AIM discounts costs at a fixed 4% a year (kept in the evaluator view), against 1.4% for benefits. Our view discounts both at the shared rate. They wait the same five years, so at one rate the wait cancels, and the cost of a year of protection rises from AIM's {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una:evaluator}} to {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una}}.
- **Discounting benefits**: AIM's 1.4% reads the shared discount rate. AIM's own rate is pinned in the evaluator view.
- **Staff pay** (our step): with credit by share of resources on, the pay staff forgo counts as part of the cost. The staff share of costs, {{row:staff_cost_share}}, comes from AIM's own costing. The pay gap is the shared figure for health and field staff.
- **The missing-data discount** applies, as to every estimate made before a programme ran.

### Biggest uncertainties

- **How many clients would have found contraception anyway.** AIM uses each country's national rate of use. Clinics aimed at remote areas may reach fewer existing users, but clients who travel to a clinic day may be more likely to have other options. AIM's report also notes that in Uganda and Zambia other groups already run mobile outreach.
- **How many clients a clinic sees.** The implant numbers come from established programmes run by experienced organisations. A new charity may take longer to reach them, and the clients-per-team figures behind outreach costs count clients from every channel, not mobile teams alone.
- **What a year of contraception is worth.** GiveWell's value spans about 0.3 to 1.1 units of value between its 25th and 75th percentiles. It has its own figure for Nigeria only, so the other four countries use its low-income average.
- **Costs.** Staff pay is set from AIM's internal salary benchmarks doubled. The vehicle is written off in full: the sheet's formula reads an empty resale cell, not the 20% AIM states. AIM calls its set-up cost a "quick estimate".

### What isn't modelled

- **The charity's chance of failing.** AIM's bottom line assumes the charity reaches 50 clinics (its chance of success is 100% and unused). Like AIM's figures, this one is for a charity at scale, not the expected value of founding one.
- **Other services** the clinics might offer (screening, counselling without a method) and any effect on fixed clinics nearby.
- **Unwanted or unused contraception and switching to a preferred method.** GiveWell's grant models of mobile outreach adjust for these. AIM's sheet doesn't, and we add nothing.
- **AIM's figures at 10 and 25 clinics** ($10 and $7.4 a year of protection) are reproduced in its sheet but not here. The idea is modelled at the scale AIM headlines.

### Sources

- Ambitious Impact, [Expanding access to contraception through mobile clinics](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_69ae5a6b527147349d8156a6eb57409a.pdf) (report, January 2026; CC BY 4.0, Zenodo record 18683787) and its [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1ZRQ4myTryypDsM1Qy9UMC4ZoWgrvK6INe_kpJhI-GM8/edit).
- GiveWell, [Valuing contraception](https://docs.google.com/spreadsheets/d/1NH91oN0XpApQCOQ5RFAcYnOvhhpNFSJ2vFXU-LS30bI/edit) (the value of a year of modern contraception, low-income countries and Nigeria).
- USAID's couple-years-of-protection conversion factors (2022) and UNFPA's 2022 commodity prices, as cited in AIM's sheet.
