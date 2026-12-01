### Summary

Oxfam GB, the largest of the 21 affiliates of the Oxfam confederation, runs long-term development, emergency response and campaigns with local partners, mostly in eastern, southern and western Africa, the Middle East and South Asia. We model the affiliate a UK donor gives to, Oxfam GB (registered charity 202918), rather than Oxfam America: it is the larger, and its audited accounts split spending into development, humanitarian and campaigning lines and come with a reach count for the same year. In the year to 31 March 2025 it spent £110.6 million on development, its largest line once the World Food Programme's donated food is taken out of the humanitarian one. For that work we estimate **{{result}} years of healthy life per $1,000** (plausible range {{range}}). Its humanitarian response is a second model, [here](/oxfam/oxfam-charityevals), and its campaigning a third, [here](/oxfam/oxfam-charityevals-campaigns).

### What the charity does

The development line pays for livelihoods, farming and climate adaptation for smallholders and pastoralists (Zimbabwe, Malawi, Zambia, Kenya, Mali, the DRC, South Sudan's resilience projects), women's economic and sexual and reproductive rights (the Women's Rights Fund, Ghana, the DRC, Bangladesh), accountable government and civil society (Mali, Malawi, Kenya, Ghana) and contributions to other affiliates' country programmes. About three quarters of Oxfam GB's charitable spending is restricted money from governments, UN agencies and other Oxfam affiliates; 28% goes as grants to 426 local partners and other affiliates. The shops pay for themselves with a small surplus and add no cost here.

### How the model works

**Livelihoods** (a judged 55% of the line). Oxfam GB reports 9.21 million people supported in all and 8.05 million of them in humanitarian response, which leaves about {{row:dev_people_reported}} for development. The livelihoods' share of them, counted at a judged 2.5 people per household, gives about {{row:households}} households, about {{row:liv_cost_per_household}} each. Each household's consumption rises by the 6.6% (1.6-11.9%) that Oxfam's own meta-analysis of 23 Effectiveness Reviews of its livelihood projects found against matched households that didn't take part. The gain lasts the site's shared two years for livelihood programmes, plus small gains for neighbours and deaths averted by higher incomes, as the site counts them for any income gain abroad. The reviews used matched comparisons, not randomised ones, of projects from 2011-2016, and a randomised trial of savings groups run by Oxfam, CARE and Plan found no detectable consumption gain on average, so the gain is taken at 60% of face value.

**Rights, governance and civil society** (the rest). No study measures what this work does, so it is valued at the site's shared figure for a dollar of development aid outside health and relief, half the value of the same money given as cash, anchored on cash-benchmarking trials.

Both branches are thin and discounted by the site's shared missing-data slider. Fundraising is spread over Oxfam GB's own charitable spending in proportion to its cost, and a gift waits for the cash Oxfam GB holds and the months before the first gains.

### What drives the result

The missing-data slider and the value of a healthy year in units of value come first. Then how many people Oxfam GB counts in each household it works with, the consumption gain the reviews measured and how long it lasts, the shared value of a development dollar, and how far the reviews carry to today's projects.

### Biggest uncertainties

How many households the money reaches: Oxfam GB doesn't say how it counts household members, and the count isn't split between livelihoods and rights work. Whether the reviews' gain, from projects of a decade ago, holds for today's. And what the rights and governance half achieves, which nothing measures.

### What isn't modelled

Livelihoods' gains in women's say over household money and in resilience to the next drought, and research and learning shared with other agencies (+); gains for some households at others' expense in shared markets or grazing land, and funging inside the organisation (-). Together a judged +5%.

### How this model was checked

Built with charityevals' cash-income template on 27-28 November 2026 over Oxfam GB's audited accounts for the year to 31 March 2025. Round 1 of the independent audit found no high, two medium and six low findings: reach now comes from Oxfam GB's own count of people with a ranged counting rule (it was spending over the site's shared cost per household), the story shows the rights and governance work separately, the counterfactual asks only whether another agency would have served the same households, and the household size, summary and explainers were tidied. The World Food Programme's donated food also came off the overhead ratio, as in the humanitarian model. The result moved from 0.40 to {{result}}.

### Sources

- [Oxfam GB, Annual Report and Accounts 2024/25](https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf)
- [Fuller (2017), Measuring Impact: A meta-analysis of Oxfam's Livelihoods Effectiveness Reviews](https://policy-practice.oxfam.org/?p=11474)
- [Karlan, Savonitto, Thuysbaert and Udry (2017), Impact of savings groups on the lives of the poor](https://doi.org/10.1073/pnas.1611520114)
- [Oxfam GB's IATI data via d-portal, April 2024 to March 2025, by country](https://d-portal.org/q.json?from=act,trans,country&limit=-1&select=country_code,sum_of_percent_of_trans_usd&groupby=country_code&reporting_ref=GB-CHC-202918&trans_code=D|E&trans_day_gteq=2024-04-01&trans_day_lt=2025-04-01)
