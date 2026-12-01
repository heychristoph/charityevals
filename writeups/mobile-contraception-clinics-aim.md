### Summary

This is an idea, not a charity. Ambitious Impact (AIM) recommended it in January 2026: a new charity running a fleet of mobile clinics, each a vehicle with three clinical staff and a driver, that visit rural and hard-to-reach communities to offer implants, IUDs, injections and pills to women who want them. AIM modelled it in five countries (Burundi, Angola, Nigeria, Uganda and Zambia) and puts the cost of one additional year of modern contraception at about $6.6 for a charity running 50 clinics, the average of the five countries ($4.5 in Angola to $9.7 in Zambia). AIM stops there. We value each year of contraception at GiveWell's figure for what it does for women and their families, which comes to about **{{result}} years of healthy life per 1,000 dollars**. No charity had been founded from the idea as of December 2026: the latest cohort on AIM's list of incubated charities is 2026 H1, and charities from its later programme weren't listed when checked. So this is an estimate of a plan, not of anyone's results.

### How the model works

- **Reach**: AIM works out how many implants a mobile team gives each year from Marie Stopes International's teams in fifteen African countries and DKT's in Mozambique (about 2,600). It then adds IUDs, injections and pills in the shares mobile clinics report, and cuts each country's number for its rainy season and rainfall.
- **What wouldn't have happened anyway**: each country's projected share of married women already using modern contraception in 2025, from Burundi's 27% and Angola's 14% to Zambia's 58%, is taken as the share of clients who would have used it without the clinics. Only the rest count.
- **Years of protection**: each additional user times USAID's couple-years of protection for her method (3.15 years for an implant, 4.7 for an IUD, one year of injections or pills). USAID's factors already allow for failure, early removal and wastage.
- **Costs**: $325,000 a year for a head office of five plus overheads, AIM's standard first-year and set-up costs spread over the five years to scale, and about $58,000 a year per clinic (the vehicle, its fuel and upkeep, staff at local pay, commodities at UNFPA prices plus supply costs, and outreach). Costs and benefits are both discounted over the five years it takes to reach scale. The number of clinics is an input: 50, AIM's headline, with AIM's 10- and 25-clinic scenarios as the low end of its range.
- **Bottom line**: AIM's headline is the cost per year of protection averaged over the five countries, {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una}} in our view. A dollar spread over the five countries buys the average of their years per dollar, {{row:years_of_protection_per_1000}} years of protection per $1,000, as AIM's own per-$1,000 row computes. Each year is valued at GiveWell's value of a year of modern contraception: its figure for Nigeria in Nigeria, and its low-income-country average in the other four countries. The value covers better health for mothers and children, women's earnings, more for the children a family already has, and well-being.

### Where we differ from Ambitious Impact

- **Valuing a year of protection** (our step): AIM gives no value for a year of contraception. It compares its cost with GiveWell's benchmark of $20 a year. We use GiveWell's own value of a year, the shared figure every family-planning model on the site uses. Its deaths part moves with how much Your values weigh a life. The engine also counts the births it averts and the lives that therefore never start, at the site's weight for those (none by default).
- **Discounting costs** (changed for consistency): AIM discounts costs at a fixed 4% a year (kept in the evaluator view), against 1.4% for benefits. Our view discounts both at the shared rate. They wait the same five years, so at one rate the wait cancels, and the cost of a year of protection rises from AIM's {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una:evaluator}} to {{row:cost_effectiveness_at_large_scale_50x_clinics_discounted_una}}.
- **Discounting benefits**: AIM's 1.4% reads the shared discount rate. AIM's own rate is pinned in the evaluator view.
- **Protection that lasts several years** (our step): AIM counts an implant's 3.15 years and an IUD's 4.7 years all in the year the method is given. Our view discounts the later years at the shared rate, a factor of {{row:protection_spread_discount}} (AIM's 1 in the evaluator view).
- **Averaging over countries** (our step): we average the years of protection a dollar buys in each country, each valued at its own rate, not the inverse of AIM's average cost. AIM's sheet computes the same average in its per-$1,000 row (165 years per $1,000 against 151 from its headline cost).
- **Additional use** (our judgment): a ranged row on how much of the contraception is additional compared with AIM's national-rate counterfactual. The best guess keeps AIM's estimate (1). The low end, 0.7, follows GiveWell's model of MSI's mobile outreach in Sierra Leone. The high end, 1.15, follows AIM's note that the targeted rural areas use less contraception than the national average.
- **Vehicle resale value** (a correction): the sheet's depreciation formula reads an empty cell, so it writes the vehicle off in full. Our view uses the 20% resale value AIM states. The evaluator view keeps the sheet's 0.
- **Staff pay** (our step): with credit by share of resources on, the pay staff forgo counts as part of the cost. The staff share of costs, {{row:staff_cost_share}}, comes from AIM's own costing. The pay gap is the shared figure for health and field staff.
- **The missing-data discount** applies, as to every estimate made before a programme ran.

### Biggest uncertainties

- **How many clients would have found contraception anyway.** AIM uses each country's national rate of use. Clinics aimed at remote areas may reach fewer existing users, but clients who travel to a clinic day may be more likely to have other options. AIM's report also notes that in Uganda and Zambia other groups already run mobile outreach. Our ranged judgment on additional use covers this.
- **How many clients a clinic sees.** The implant numbers come from established programmes run by experienced organisations. A new charity may take longer to reach them, and the clients-per-team figures behind outreach costs count clients from every channel, not mobile teams alone.
- **What a year of contraception is worth.** GiveWell's value spans about 0.3 to 1.1 units of value between its 25th and 75th percentiles. It has its own figure for Nigeria only, so the other four countries use its low-income average.
- **Costs.** Staff pay is set from AIM's internal salary benchmarks doubled. AIM calls its set-up cost a "quick estimate".

### What isn't modelled

- **The charity's chance of failing.** AIM's bottom line assumes the charity reaches scale (its chance of success is 100% and unused). The range on the number of clinics, down to AIM's 10, covers a charity that stays small. Like AIM's figures, this one is for a charity at scale, not the expected value of founding one.
- **Other services** the clinics might offer (screening, counselling without a method) and any effect on fixed clinics nearby.
- **Unwanted or unused contraception and switching to a preferred method.** GiveWell's grant models of mobile outreach adjust for these. AIM's sheet doesn't, and we add nothing.

### Sources

- Ambitious Impact, [Expanding access to contraception through mobile clinics](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_69ae5a6b527147349d8156a6eb57409a.pdf) (report, January 2026; CC BY 4.0, Zenodo record 18683787) and its [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1ZRQ4myTryypDsM1Qy9UMC4ZoWgrvK6INe_kpJhI-GM8/edit).
- GiveWell, [Valuing contraception](https://docs.google.com/spreadsheets/d/1NH91oN0XpApQCOQ5RFAcYnOvhhpNFSJ2vFXU-LS30bI/edit) (the value of a year of modern contraception, low-income countries and Nigeria).
- USAID's couple-years-of-protection conversion factors (2022) and UNFPA's 2022 commodity prices, as cited in AIM's sheet.
