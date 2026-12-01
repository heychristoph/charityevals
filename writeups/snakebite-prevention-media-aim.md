### Summary

This is an idea, not a charity: a new organisation that would air radio spots in snakebite hotspots, teaching rural people simple precautions and to go straight to hospital when bitten. Ambitious Impact researched it in 2023 for its incubation programme and modelled it for the Terai lowlands of Nepal; no charity has taken it up. At Ambitious Impact's own numbers the radio campaign averts a DALY for about {{row:cost_per_daly_radio:evaluator}}; in our view it comes to **{{result}} years of healthy life per 1,000 dollars**.

**Purely theoretical.** The estimate is of an idea nobody has tried: who hears the spots, how many change what they do and how much that protects them are Ambitious Impact's guesses, so the site's missing-data discount weighs most of it. It is shown on the Ideas page and never ranked.

### What the charity would do

Snakebites in the Terai mostly happen in the fields, around the house and on paths, and about one bite in eleven kills (22.4 deaths and 251.1 bites per 100,000 people a year, Alcoba et al. 2022). The charity would buy airtime on {{row:radio_stations}} stations for half of each year, five spots a day each, telling people to wear boots in the fields, keep straw and wood out of the house, sleep under bed nets and take care on paths, and to go straight to hospital rather than to a traditional healer when bitten.

### How the model works

- **Reach**: {{row:people_reached_at_scale}} rural people a year hear the spots at full scale (the Terai's rural population, the share who listen to the radio, and the share of listeners who hear the spots). The charity takes a year to prepare and three to cover every region; it succeeds with a chance of {{row:probability_of_success}} and then runs for 20 years, or stops after four.
- **Prevention**: of the listeners not yet taking the precautions ({{row:prevention_prevalence}} already do, weighted by where bites happen), {{row:prevention_uptake}} start for a year, cutting their risk of a bite by {{row:prevention_protection}}.
- **Faster care**: of the people bitten who would first see a healer, {{row:hospital_uptake}} go straight to hospital, which cuts their chance of dying by {{row:hospital_mortality_reduction}} (a case-control study of motorbike transport, discounted by 60% for its weak evidence).
- **Value of a bite averted**: the deaths it would have caused, the disability, and the income lost (one person's share of the household's income for a year).
- **Costs**: Ambitious Impact's fixed costs for a new charity plus the airtime and production, about {{row:radio_cost_per_year_at_scale}} a year at full scale, over the 20 years, discounted.

### Where we differ from Ambitious Impact

- **The value of a death.** Ambitious Impact counts 29.77 DALYs for a death at 30; our view uses GiveWell's moral weight for ages 15 to 49 and the value of a life in Your values, {{row:dalys_per_death_averted}} at the defaults.
- **Deaths inside the burden of a bite.** Ambitious Impact counts 5.3 DALYs per snakebite (Babo Martins et al. 2022), mostly years of life lost to deaths. Our view splits it into the deaths per bite, valued like every other death, and the years lived with disability (our judgment, {{row:yld_per_snakebite}}), {{row:dalys_per_snakebite_health}} at the defaults.
- **Income.** Ambitious Impact converts a year of doubled consumption at 1/2.3 DALYs; our view uses the shared value of income and of a healthy year.
- **Discounting.** Ambitious Impact discounts costs and benefits at 4% a year; our view uses the shared discount rate.
- **Our steps.** The site's missing-data discount and estimate-age discount, staff pay below market under credit by share of resources.

### Biggest uncertainties

- Every behaviour figure is a guess: the share of listeners who start taking precautions, how long they keep them up (the model counts one year), and how much each precaution protects.
- The age of the deaths: Ambitious Impact takes a median age of 30, but in the survey behind its figures six of the thirteen people who died were children under 15, whose deaths GiveWell's weights value more.
- The report's figures come from an earlier version of the sheet: its mobile-phone variant ($762 per DALY) is $782 in the sheet today, and its income loss per bite (0.125 DALYs) is 0.150. The radio result ($114) is the same in both; this model follows the sheet.
- Snakebite data are poor: incidence and deaths come from one community survey with wide intervals.

### What isn't modelled

The mobile-phone variant, the Ghana and Mozambique tabs of the sheet, the cost of the extra hospital care, and the cost to families of the precautions themselves.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Behavioral interventions to support snakebite prevention and control](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/9475db_ae0af1944af947359ec1534227051e4f.pdf) (research report, September 2023) and its [cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/18ZCJ3RkcUC-Fl0KYAdIW3nJdKTVe3EQOL0zeklxoNRo/edit).
- Alcoba et al. (2022), [Snakebite epidemiology in humans and domestic animals across the Terai region in Nepal](https://doi.org/10.1016/S2214-109X(22)00028-6), Lancet Global Health.
- Babo Martins et al. (2022), [Assessment of the effect of snakebite on health and socioeconomic factors using a One Health perspective in the Terai region of Nepal](https://doi.org/10.1016/S2214-109X(21)00549-0), Lancet Global Health.
