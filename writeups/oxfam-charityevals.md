### Summary

Oxfam GB, the largest of the 21 affiliates of the Oxfam confederation, runs emergency response and long-term development with local partners, mostly in eastern, southern and western Africa, the Middle East and South Asia, and campaigns in the UK. We model the affiliate a UK donor gives to, Oxfam GB (registered charity 202918), rather than Oxfam America: it is the larger, and its audited accounts split spending into humanitarian, development and campaigning lines and come with a reach count for the same year. In the year to 31 March 2025 it spent £124.0 million on humanitarian response, £24.2 million of it food donated by the World Food Programme, reaching 8.05 million people by its own count. For that work we estimate **{{result}} years of healthy life per $1,000** (plausible range {{range}}). Oxfam GB publishes no split of the spending or the people by sector and no controlled evaluation of its responses, so every branch is built from the research on its kind of work, with wide ranges, and discounted by the site's shared missing-data slider. Its development programmes (£110.6 million, its largest line once the donated food is out) are the charity's main model, [here](/oxfam), and its campaigning (£4.4 million) a third, [here](/oxfam/oxfam-charityevals-campaigns).

### What the charity does

About three quarters of Oxfam GB's charitable spending is restricted money from governments, UN agencies, other Oxfam affiliates and appeals such as the Disasters Emergency Committee's; 28% goes as grants to 426 local partners and other affiliates. Its 500-odd shops sell £99.5 million of donated and bought goods and cover their own costs with a small surplus, so they add no cost to the charitable work in this model. In 2024/25 the largest humanitarian work was the World Food Programme's general food distributions in Jonglei and Upper Nile, South Sudan (£24.2 million of donated food plus the projects' delivery costs), the Syria earthquake response, Ukraine and Poland, water and waste management in Za'atari camp in Jordan, and responses in the DRC, Lebanon, Gaza, Yemen, Kenya, Bangladesh and Ethiopia.

### How the model works

The cost is Oxfam GB's own: the World Food Programme's donated food is a co-funder's resource, so it comes out of the cost and off both sides of the overhead ratio, and counts instead in the food branch's share of credit. Oxfam GB's own £99.8 million is split into branches by judged shares of the spending and of the 8.05 million people, anchored on the largest projects in Oxfam GB's IATI data and on the confederation's count of people reached by sector (two thirds of its humanitarian participants got water, sanitation or hygiene services in 2023-24, a tenth protection).

**Food assistance** (38% of Oxfam GB's own spending, plus the donated food). The food and cash handed out, over a judged ration worth about $0.35 a person a day for half a year, reach about {{row:fod_people}} people, at about {{row:value_delivered_per_person}} a person, with food in kind valued at what it is worth to a household against cash. In those months mortality averages 0.02 a year against a normal rate of under 0.008, and the food removes a tenth of the extra deaths (hunger and its infections are a large share of deaths in food crises). The food's value is counted as consumption on the site's log-income scale, less a small side effect on local traders. Oxfam GB's share of the branch's resources is its own cost over that plus the World Food Programme's food and its costs of getting it there, about {{row:fod_resource_share}}.

**Water, sanitation and hygiene** (37% of the spending, three fifths of the people). The site's shared figures for emergency WASH: diarrhoeal deaths in crisis sites fall by about {{row:wsh_diarrhoea_reduction}} while the service lasts, with fewer episodes of illness and time saved fetching water. The service lasts four years where systems are rehabilitated (about 40% of the spending, led by the Syria earthquake response) and half a year for trucking, hygiene kits and camp services.

**Cash, shelter and protection** (the rest). Multipurpose cash, valued as consumption over the months it covers, and shelter, valued at what housing in kind is worth over the shared two years of use, with a little illness averted: Ukraine's and Poland's share at war-affected Ukrainians' consumption, the Middle East's at the survey-scale consumption of crisis-hit households there, the DRC's at about $700 a year (2017 PPP). Protection (a tenth of the people) improves the mental health of participants with a disorder by the site's shared figure for a year.

Every branch shares the delivery adjustment (85%). Oxfam GB's share of the other resources is 85% for deaths, illness and mental health (UN supplies, other affiliates' staff and communities' labour are outside its accounts) and 95% for goods and cash valued at their cost. Others would have filled 30-45% of the gaps: South Sudan's 2024 plan was 72% funded, most others far less. Fundraising is spread over the charitable lines in proportion to their cost.

### What drives the result

The missing-data slider and the value of a healthy year in units of value come first. Then the shared figures for water's time saved and diarrhoeal deaths averted, how far the WASH evidence carries to emergencies, how much of the WASH work rehabilitates systems, the consumption of the people reached, and how much of the food and water others would have delivered.

### Biggest uncertainties

How the 8.05 million people and the £124 million divide between food, water and other help: Oxfam GB publishes neither split. How much of a crisis's excess deaths food rations avert, which no trial measures. And whether the count of people reached is of different people: a person helped by two responses may count twice.

### What isn't modelled

Protection's gains for participants without a disorder and violence averted, preparedness, people reached through grants to other affiliates (outside Oxfam GB's count), and Oxfam GB's support to local partners and to the cash-learning network CaLP (+). Tension between displaced and host communities, aid diverted in conflict beyond the delivery adjustment, and funging inside the response (-). Together these are a judged +5%.

### How this model was checked

Built with charityevals' humanitarian-relief template on 27-28 November 2026 over Oxfam GB's audited accounts for the year to 31 March 2025 (the latest on the Charity Commission's register), with its development and campaigning lines as separate models. Round 1 of the independent audit (two high, five medium and four low findings) led to these changes: the World Food Programme's food moved from the cost to the food branch's credit share; Ukraine's consumption put on the survey scale; the Middle East's cash valued at its own consumption; food reach set from the food's value and a ration's cost; the funding of South Sudan's plan corrected to 72%; the share of excess deaths food averts anchored at 10%; the deaths' ages read from the site's shared split; protection and shelter given their own terms and WASH's years a mix of repairs and short services. The result rose from 0.18 to {{result}}, mostly because the donated food left the cost and repaired water systems serve for years.

### Sources

- [Oxfam GB, Annual Report and Accounts 2024/25](https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf)
- [Oxfam GB's IATI data via d-portal, April 2024 to March 2025, by country](https://d-portal.org/q.json?from=act,trans,country&limit=-1&select=country_code,sum_of_percent_of_trans_usd&groupby=country_code&reporting_ref=GB-CHC-202918&trans_code=D|E&trans_day_gteq=2024-04-01&trans_day_lt=2025-04-01)
- [Oxfam International, Annual Report 2023-2024: Humanitarian action](https://annualreport.oxfam.org/2025/en/the-power-of-people/impact/humanitarian-action/)
- [Charity Commission for England and Wales, Oxfam (202918): accounts and annual returns](https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/202918/accounts-and-annual-returns)
- [OCHA Financial Tracking Service, South Sudan Humanitarian Response Plan 2024](https://api.hpc.tools/v1/public/fts/flow?planId=1157&groupby=plan)
- [Haileselassie et al. (2024), Starvation remains the leading cause of death in Tigray, northern Ethiopia, after the Pretoria deal](https://doi.org/10.1186/s12889-024-20932-9)
- [Renzaho (2006), Mortality, malnutrition and the humanitarian response to the food crises in Lesotho](https://doi.org/10.33151/ajp.4.4.395)
