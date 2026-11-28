### Summary

Oxfam GB, the largest of the 21 affiliates of the Oxfam confederation, runs emergency response and long-term development with local partners, mostly in eastern, southern and western Africa, the Middle East and South Asia, and campaigns in the UK. We model the affiliate a UK donor gives to, Oxfam GB (registered charity 202918), rather than Oxfam America: it is the larger, and its audited accounts split spending into humanitarian, development and campaigning lines and come with a reach count for the same year. In the year to 31 March 2025 it spent £124.0 million on humanitarian response, reaching 8.05 million people by its own count. For that work we estimate **{{result}} years of healthy life per $1,000** (plausible range {{range}}). Oxfam GB publishes no split of the spending or the people by sector and no controlled evaluation of its responses, so every branch is built from the research on its kind of work, with wide ranges, and counted at half by the site's shared missing-data slider. Its development programmes (£110.6 million) are a second model, [here](/oxfam/oxfam-charityevals-development), and its campaigning (£4.4 million) a third, [here](/oxfam/oxfam-charityevals-campaigns).

### What the charity does

About three quarters of Oxfam GB's charitable spending is restricted money from governments, UN agencies, other Oxfam affiliates and appeals such as the Disasters Emergency Committee's; 28% goes as grants to 426 local partners and other affiliates. Its 500-odd shops sell £99.5 million of donated and bought goods and cover their own costs with a small surplus, so they add no cost to the charitable work in this model. In 2024/25 the largest humanitarian work was the World Food Programme's general food distributions in Jonglei and Upper Nile, South Sudan (£24.2 million of donated food plus the projects' delivery costs), the Syria earthquake response, Ukraine and Poland, water and waste management in Za'atari camp in Jordan, and responses in the DRC, Lebanon, Gaza, Yemen, Kenya, Bangladesh and Ethiopia.

### How the model works

The humanitarian line is split into three branches by judged shares of the spending and of the 8.05 million people, anchored on the largest projects in Oxfam GB's own IATI data and on the confederation's count of people reached by sector (two thirds of its humanitarian participants got water, sanitation or hygiene services in 2023-24).

**Food assistance** (about half the spending, a fifth of the people). Food rations and cash for food over half a year of crisis, at about {{row:value_delivered_per_person}} a person delivered, with food in kind valued at what it is worth to a household against cash. In those months mortality averages 0.02 a year against a normal rate of under 0.008, and the food removes 3% of the extra deaths. The food's value is counted as consumption on the site's log-income scale, less a small side effect on local traders.

**Water, sanitation and hygiene** (about 30% of the spending, three fifths of the people). The site's shared figures for emergency WASH: diarrhoeal deaths in crisis sites fall by about {{row:wsh_diarrhoea_reduction}} for a year of service, with fewer episodes of illness and time saved fetching water.

**Cash, shelter and protection** (the rest). Multipurpose cash, shelter materials and items, valued as consumption: Ukraine's and Poland's share at war-affected Ukrainians' consumption, the rest at about $700 a year (2017 PPP).

Every branch shares the delivery adjustment (85%) and Oxfam GB's share of the resources (80%: the World Food Programme's own costs of buying and shipping the food, UN supplies and communities' labour are outside its accounts). Others would have filled 30-40% of the gaps in a year when the appeals were badly underfunded. Fundraising is spread over the charitable lines in proportion to their cost.

### What drives the result

The missing-data slider and the value of a healthy year in units of value come first. Then how long the water and sanitation work lasts, the consumption of the people reached, how much of the food others would have delivered, the shared figures for time saved and for diarrhoeal deaths averted, and Oxfam GB's share of the resources.

### Biggest uncertainties

How the 8.05 million people and the £124 million divide between food, water and other help: Oxfam GB publishes neither split. How much of a crisis's excess deaths food rations avert, which no trial measures. And whether the count of people reached is of different people: a person helped by two responses may count twice.

### What isn't modelled

Protection and gender-based-violence services, psychosocial support, shelter's illness averted, preparedness, and Oxfam GB's support to local partners and to the cash-learning network CaLP (+). Tension between displaced and host communities, aid diverted in conflict beyond the delivery adjustment, and funging inside the response (-). Together these are a judged +5%.

### How this model was checked

Built with charityevals' humanitarian-relief template on 27-28 November 2026 over Oxfam GB's audited accounts for the year to 31 March 2025 (the latest on the Charity Commission's register), with its development and campaigning lines as separate models. The mechanical checks pass; the independent audit follows.

### Sources

- [Oxfam GB, Annual Report and Accounts 2024/25](https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf)
- [Oxfam GB's IATI data via d-portal, April 2024 to March 2025, by country](https://d-portal.org/q.json?from=act,trans,country&limit=-1&select=country_code,sum_of_percent_of_trans_usd&groupby=country_code&reporting_ref=GB-CHC-202918&trans_code=D|E&trans_day_gteq=2024-04-01&trans_day_lt=2025-04-01)
- [Oxfam International, Annual Report 2023-2024: Humanitarian action](https://annualreport.oxfam.org/2025/en/the-power-of-people/impact/humanitarian-action/)
- [Charity Commission for England and Wales, Oxfam (202918): accounts and annual returns](https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/202918/accounts-and-annual-returns)
