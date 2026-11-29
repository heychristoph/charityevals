### Summary

Meals on Wheels America is the national membership body of the US network of local programmes that bring meals, a short visit and a safety check to older people at home. Our model of its grants, capacity building and member services in 2025 comes to **{{result}} years of healthy life per $1,000**. Its federal advocacy, national awareness campaigns and help for providers' fundraising have a model of their own ([advocacy, awareness and fundraising help](/meals-on-wheels/meals-on-wheels-charityevals-advocacy), {{result:meals-on-wheels-charityevals-advocacy}}), weighted by its spending.

A donation to Meals on Wheels America is not a donation to a local programme: the national body spends {{row:program_spend}} of the programme money modelled here on grants to about 400 of its member providers and on staff and consultants who help providers serve more people. We count the grants as the meals they pay for, at the national average paid cost of a home-delivered meal ({{row:paid_cost_per_meal}} in 2025 prices), and value a year of meals by the randomised trials of Meals on Wheels programmes. The result is low because the food's money value is small next to what even a poor older American spends in a year, the trials' effects are modest, and volunteers add about a fifth of the resources behind each meal.

### What the charity does

Meals on Wheels America (founded 1976, Arlington, Virginia) supports about 5,000 community programmes, of which 1,055 are its members, that together serve more than 2 million older people a year, mostly with money from the Older Americans Act, states, Medicaid waivers and local donors. In 2025 it spent $29.4 million: $5.66 million in grants to 392 local providers (including corporate partners' programmes for meal expansion, pet food, home repairs for veterans and social connection, and $600,000 of donated gift cards), capacity building, research and tools for providers, health care contracting (17,700 meals to about 600 clients, paid by health care partners), national awareness campaigns, member services and federal advocacy. Its own funding is all private.

### How the impact happens

A local provider with more money takes more people off its waitlist (one in three providers has one, averaging four months). A client-year of meals, usually one meal each weekday brought by a driver who checks on the person, does four things the model counts:

- **Less loneliness.** In the More Than a Meal pilot trial (626 people on eight programmes' waiting lists randomly given daily meals, weekly frozen meals or a place on the list; 376 analysed at seven sites), meal recipients were less lonely after 15 weeks: 3.44 against 4.17 on the three-item UCLA scale (0 to 9), about a quarter of a standard deviation.
- **Fewer falls.** In the same trial's falls analysis, 23.7% of daily-meal recipients reported a fall against 28.6% on the waiting list (risk ratio 0.83, 95% interval 0.55 to 1.25).
- **Food.** The meals save clients what they would otherwise spend on food.
- **Fewer nursing-home stays.** A pilot trial among people with dementia found half the nursing-home admissions with daily delivered meals as with mailed frozen ones (not significant), and a state-level study links more home-delivered meals with fewer low-care nursing-home residents. A nursing-home year averted saves Medicaid money.

Capacity building, research and member services help providers serve more people for the same money (modelled here) and raise more money (valued as money moved in the advocacy, awareness and fundraising model).

### How the model works

Cost: Meals on Wheels America's cash spending on grants (less the donated gift cards) and on the capacity-building and member-services share of its other programme work, less that work's fundraising-help share ({{row:cap_fund_share}}), with its share of management and fundraising: {{row:cost_total}}.

- **Reach**: grant dollars over the paid cost of a year of meals ({{row:meals_per_client_year}} meals at {{row:paid_cost_per_meal}}); the capacity work's spending times the meal service it frees per dollar (a judgment, {{row:cap_leverage}}) over the same cost, credited at the mobiliser's share ({{row:mobiliser_share}}) since providers make the change; and the {{row:hc_meals}} meals of its health care contracts, net of what the partners paid: {{row:people_reached}} client-years in all.
- **Loneliness**: the trial's drop over the scale's spread ({{row:loneliness_effect_sd}} standard deviations), trusted at {{row:loneliness_evidence_adj}} (a single unblinded pilot interviewed by the programmes' own staff, with attrition), turned into life satisfaction at {{row:loneliness_ls_ratio}} of a standard deviation per standard deviation and the site's two points per standard deviation: {{row:ls_gain_per_person_year}} points for the year.
- **Food**: {{row:food_value_per_meal}} a meal, at the shared value of food given in kind, on the site's log-income scale at clients' consumption ({{row:recipients_consumption_share}} of the US average per person).
- **Falls**: a yearly fall risk of {{row:annual_fall_risk}} cut by the trial's risk ratio, trusted at {{row:falls_evidence_adj}}; each fall averted spares about a hundredth of a year of disability and, through national fall deaths per faller, a small chance of death, valued at the shared weights for deaths at 75 and over.
- **Nursing homes**: {{row:nh_years_averted_per_person}} nursing-home years averted per client-year, each saving {{row:nh_saving_per_year}} of public money net of home care, valued for the taxpayers on the same log scale at the cost of public funds.
- **Adjustments**: how far the trials carry to grant-funded meals ({{row:evidence_adj}}), what would have happened anyway ({{row:counterfactual_adj}}), its share of the resources against volunteers' time and donated goods ({{row:attribution_share}}), meals delivered as studied ({{row:implementation_adj}}), funging by providers ({{row:leverage_funging_adj}}), about a year and a quarter of money in hand before it is spent ({{row:wait_discount}}), and the missing-data step ({{row:missing_data_adj}}).

**Advocacy, awareness and fundraising help** (its own model, {{result:meals-on-wheels-charityevals-advocacy}} years per $1,000): the donations and volunteers the campaigns and fundraising help bring local providers, through the site's shared money-moved rows at what a meal dollar does, and the federal money for senior meals a plausible cut would have taken in 2025, valued as the meals it buys net of what it costs taxpayers. It is below zero because the site's one rule for money moved counts half of the donations as shifted from other charities, valued at GiveDirectly's result, which a dollar of US meals doesn't approach; the federal money's meals do about as much good as they cost their payers.

### What drives the result

About {{row:loneliness_share}} of the healthy years come from less loneliness and {{row:food_share}} from the food's money value; the rest from nursing-home costs averted and falls. The inputs that move it most are the missing-data step, how many nursing-home stays the meals delay, the value of a healthy year against income and of life satisfaction, how much providers would have funded anyway, and the size of the trial's loneliness effect.

### Biggest uncertainties

- **The capacity work** is half of the modelled spending, and nothing measures what it adds; we assume it frees {{row:cap_leverage}} of meal service per dollar, from 2 cents to a dollar, and credit the mobiliser's share of it.
- **Nursing homes**: no trial compares meals with none on nursing-home entry; the one pilot compared two kinds of delivery, and the state-level study, observational, implies ten times our best guess (the top of the range).
- **Loneliness**: one pilot, interviewed by the programmes' own staff and volunteers, with a short follow-up.
- **Who the grants reach**: grant-funded clients are counted at the national average cost of a meal, not from the grantees' own costs or counts.

### What isn't modelled

Fewer hospital stays and emergency visits (observational studies only), clients' own wish to stay at home beyond the money saved, relief for family caregivers, the safety check finding people after a fall, and volunteers' own wellbeing are an unmodelled share of {{row:unmodelled_benefits_adj}}, less clients' voluntary contributions toward meals. Grants that pay for home repairs, pet food and pilots are counted as meal service (with the delivery adjustment): the grant list (Form 990 Schedule I) gives every grant's purpose only as project support. Advocacy, awareness and fundraising help are in their own model.

### How this model was checked

Built from Meals on Wheels America's audited 2025 statements, its 2025 Form 990 and annual report, the More Than a Meal trials and Mathematica's meal cost study for ACL; the mechanical preflight passed. Audit round 1 (one high, three medium, four low findings) led to: the capacity branch credited at the mobiliser's share, its fundraising help moved to the money-moved rows of the advocacy model and its health care contract meals counted, net of the partners' payment; the loneliness scale's standard deviation read from the trial's paper (2.75 points, not a judged 1.5) and the trust in the pilot re-anchored; the nursing-home range widened to its observational anchor; the wait counted on money in hand, not pledges. Round 2 verifies these.

### Sources

- Meals on Wheels America, audited financial statements for 2025 (CBIZ, May 2026), Form 990 for 2025 and 2025 Annual Report: https://www.mealsonwheelsamerica.org/about/financials/
- Thomas, Akobundu and Dosa 2016, More Than a Meal? A Randomized Control Trial Comparing the Effects of Home-Delivered Meals Programs on Participants' Feelings of Loneliness, Journals of Gerontology B 71(6): https://doi.org/10.1093/geronb/gbv111 (Tables 1 and 2)
- Thomas, Parikh, Zullo and Dosa 2018, Home-Delivered Meals and Risk of Self-Reported Falls, Journal of Applied Gerontology 37(1): https://europepmc.org/article/MED/27798291
- Thomas et al. 2023, Home-Delivered Meals and Nursing Home Placement Among People With Self-Reported Dementia, JAMA Network Open: https://doi.org/10.1001/jamanetworkopen.2023.47195
- Thomas and Mor 2013, Providing more home-delivered meals is one way to keep older adults with low care needs out of nursing homes, Health Affairs 32(10): https://europepmc.org/article/MED/24101071
- Mathematica for ACL, Older Americans Act Nutrition Programs Evaluation: Meal Cost Analysis: https://acl.gov/sites/default/files/programs/2017-02/NSP-Meal-Cost-Analysis.pdf
- Kakara et al. 2023, Nonfatal and Fatal Falls Among Adults Aged 65 Years and Older, United States, 2020-2021, MMWR 72(35): https://europepmc.org/article/MED/37651272
