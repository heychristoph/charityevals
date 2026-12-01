### Summary

Precision Development (PxD) designs advice for smallholder farmers that reaches them by mobile phone, tests it in randomized trials, and helps governments run it. Our own model of its 2025 work comes to **{{result}} years of healthy life per $1,000**.

Most of the result comes from monsoon forecasts that India's agriculture ministry sent to {{row:fc_farmers}} farmers in 2025, with message design led by Precision Development and the Development Innovation Lab. The range is very wide: nobody has measured what a forecast sent by text or voice message to every registered farmer does, and the charity shares the credit with the forecasters, its research partners and the governments that deliver the messages.

### What the charity does

Precision Development started in 2016 with Ama Krushi, a free two-way voice service that calls rice farmers in Odisha every week with advice and answers their questions. The Odisha government took the service over in 2022 and now runs it for close to 7.9 million farmers; the charity's role there is research.

In 2025 it spent {{row:total_expenses}} ({{row:program_spend}} on programmes). Its restricted grants show where the money went: about half to Ethiopia, where it helped the Ministry of Agriculture and the Agricultural Transformation Institute take over the digital advisory services it had built with Digital Green (the 8028 farmers' hotline, outbound dairy calls), and set up a unit in the ministry for its Digital Agriculture Roadmap; over a third to India, where it worked on the AI monsoon-onset forecasts the ministry sent through its SMS and voice systems, and ran trials of leaf colour charts and wilt-resistant chickpea seed; and the rest to pilots (AI advice for 57,592 coffee farmers in Karnataka, a dry-season service for about 10,000 farmers in northern Nigeria, weather and dairy work in Kenya). It reports 46.4 million farmers served in 2025, at $0.58 per user per year since it began.

### How the impact happens

1. Advice or a forecast reaches a farmer's phone at the moment a decision is made: when to plant, which seed, how much fertiliser, when to spray, what to do before heavy rain.
2. Farmers who act on it harvest a little more and lose less to bad weather. In the Ama Krushi trial (13,675 rice farmers, 2021 and 2022), farmers offered the service harvested 4.1% more rice and were 9.6% less likely to suffer severe crop loss; profit rose 4.24%, though imprecisely. In a trial of a monsoon-onset forecast in Telangana, families ate 7% more food.
3. The extra profit is spent by the household, so its consumption rises.
4. Where governments run the service, many more farmers get it each year than the charity could reach alone.

### How the model works

Each branch counts the farmers reached in 2025, the gain to their household's consumption from a year of service, and the adjustments, in units of value (a doubled consumption for a year is 1/ln 2), then divides by the year's spending including overhead.

- **India's forecasts** ({{row:fc_farmers}} farmers): the trial's 7% food gain, times food's 47% share of rural spending, times a judgment of {{row:fc_delivery_ratio}} for a message sent to every registered farmer against one explained in person, is a gain of {{row:fc_gain_ratio}} of household consumption for one season.
- **Ethiopia** ({{row:eth_farmers}} farmers, the 2024 count) and **the pilots** ({{row:pil_farmers}} farmers): a year of advice is worth Ama Krushi's profit gain, about {{row:adv_gain_usd}} per household in 2024 dollars, {{row:adv_gain_ratio}} of a rural Odisha household's consumption ({{row:baseline_consumption}} a person a year in the 2023-24 household survey).
- **Adjustments.** For the forecasts and Ethiopia, the governments deliver the service and pay for it: the charity gets the reader's mobiliser's share ({{row:mobiliser_share}} at the default) of its share among the organisations that did the work ({{row:fc_attribution_share_shared}} for the forecasts, with the Development Innovation Lab; {{row:eth_attribution_share_shared}} in Ethiopia, with Digital Green), and only the part that wouldn't have happened without it ({{row:fc_counterfactual_adj}} and {{row:eth_counterfactual_adj}}). The pilots are its own delivery. Each branch's evidence adjustment says how far the trials carry over, and every branch takes the shared missing-data step, because none of the 2025 work has its own measured effect.
- One year of service is counted against one year's spending; next year's advice is next year's spending. A large funder base (one donor held 84% of grants receivable) means a small donor's dollar is partly replaced ({{row:leverage_funging_adj}}), and money waits about {{row:gift_to_grant_years}} years in the bank before it is spent.

### What drives the result

The forecast branch is over nine tenths of the result, so its inputs move it most: how much a text or voice forecast does against one explained in person, the size of the trial's food gain, the reader's mobiliser's share and missing-data step, and how much of the forecasts' value the charity caused. The Ama Krushi profit gain, whose 95% interval runs from a loss to six times the best guess, moves the Ethiopia and pilot branches.

### Biggest uncertainties

- **Forecasts by message.** The only trial of a long-range monsoon forecast delivered it in person to a few thousand farmers in one season the forecast got right. A message to 39 million farmers on government registries is a far weaker dose; the judgment, {{row:fc_delivery_ratio}} of the trial's effect, could be anywhere from {{range:fc_delivery_ratio}}.
- **What the charity caused.** The forecasts were made by the University of Chicago's initiative and sent by the ministry; Precision Development's part was the message design and its experience delivering at scale. How much better or wider the delivery was because of it is a judgment.
- **Ethiopia.** No 2025 count of farmers is published, and no controlled evaluation of the Ethiopian services' effect on income exists; the gain is Ama Krushi's, a different service in another country.
- **Profit from advice.** Ama Krushi's own trial found clear effects on harvest and crop loss but an imprecise one on profit.

### What isn't modelled

- **Tails after a handover.** Ama Krushi has run on the Odisha budget since 2022; India's forecasts and Ethiopia's services are moving the same way. Years of service after the charity steps back are a positive share in the unmodelled benefits, not counted farmer by farmer.
- **Research.** Over 80 trials in its public registry, and the 2025 trials whose results come in 2026, inform other governments' and organisations' services: a positive share.
- **The governments' delivery costs.** Sending a few messages per farmer costs the ministries little next to the gains counted; the site's rule defers netting adopters' delivery costs.
- **Wrong forecasts.** A forecast that turns out wrong can lead farmers to plant less or too late: a small negative share.
- **Kenya's partnership** with KALRO and TomorrowNow, launched in late September 2025 on services reaching over 5 million farmers, counts from 2026.

### How this model was checked

The model passes the site's mechanical checks (the lint, every invariant of the normalization rules, the preflight). An independent audit by a separate reviewer could not be run when it was built, so it has had no audit round yet.

### Sources

- [Precision Development, consolidated financial statements for 2025 and 2024](https://precisiondev.org/wp-content/uploads/2026/08/Issued-Precision-Development-Consolidated-Financials-12.31.2025.pdf) (audited, CliftonLarsonAllen LLP).
- [Precision Development, 2025 Annual Impact Report](https://precisiondev.org/wp-content/uploads/2026/08/2025-PxD-Annual-Impact-Report.pdf) and [Unlocking massive user reach in 2024](https://precisiondev.org/unlocking-massive-user-reach-in-2024/).
- [Precision Development, institutionalizing digital advisory services in Ethiopia (2024 annual report)](https://precisiondev.org/2024-annual-report/institutionalizing-digital-advisory-services-within-the-government-of-ethiopia-ensuring-sustained-delivery-of-information-to-millions-of-farmers/) and [Ama Krushi project page](https://precisiondev.org/project/ama-krushi/).
- Cole, Goldberg, Harigaya and Zhu (2025), [The impact of digital agricultural extension service: experimental evidence from rice farmers in India](https://precisiondev.org/wp-content/uploads/2025/05/Odisha_RCT_05272025.pdf).
- Burlig, Jina, Kelley, Lane and Sahai (2025), [Beliefs, forecasts, and investments: experimental evidence from India](https://static1.squarespace.com/static/558eff8ce4b023b6b855320a/t/69052738a426284bcacdb28a/1761945400103/20251031_BJKLS_forecasts.pdf).
- Beach, Milliken, Franzen and Lapidus (2025), [Meta-analysis of the impacts of digital information interventions on agricultural development](https://www.sciencedirect.com/science/article/pii/S2211912425000410), Global Food Security 45:100866; Fabregas, Kremer and Schilbach (2019), Realizing the potential of digital development: the case of agricultural advice, Science 366.
- [Ministry of Statistics and Programme Implementation, Household Consumption Expenditure Survey 2023-24](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2097601&reg=48&lang=2).
