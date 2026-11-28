### Summary

Catholic Charities USA is the national office of the US Catholic Charities network: it raises money for about 170 independent diocesan Catholic Charities agencies, passes most of it on as grants, moves donated goods to them and advocates in Washington. Our estimate for the disaster relief, grants and donated goods it paid for in the year to June 2025 is **{{result}} years of healthy life per $1,000**. Its advocacy has a model of its own ([advocacy](/catholic-charities/catholic-charities-charityevals-advocacy), {{result:catholic-charities-charityevals-advocacy}}), weighted by its spending, a small share of the total.

That is low because the help goes to people in the US. A disaster survivor helped gets a few hundred dollars of grants and supplies against consumption of about {{row:dis_baseline_consumption}} a year; a client of the agencies' emergency, food and migrant programmes a few hundred against about {{row:baseline_consumption}}. On the site's one log-income scale those are small gains. Others share much of the credit too: FEMA, insurers and other charities would have covered part of the disaster help, and the $30 million of donated goods CCUSA moves through its warehouses belong to the companies that gave them, so CCUSA's small cost of moving them earns it a small share of their good. CCUSA publishes neither the number of people its grants reached nor what changed for them, so every branch is built from the kind of help it pays for and counts at the site's missing-data slider.

### What the charity does

Each diocesan Catholic Charities agency is a separate charity under its bishop with its own board, donors and accounts; together they report serving about 16 million people a year. Catholic Charities USA (CCUSA) does not serve the public itself. A gift to it pays for:

| Branch | Fiscal 2025 | How it is valued |
|---|---|---|
| Disaster grants to agencies, and CCUSA's own disaster team | $20.3 million of grants, $2.4 million of its own work | help paid to or for households (rent, hotel nights, repairs, furniture, vehicles), case management, and donated emergency supplies, at what survivors would otherwise pay |
| Programs-and-services grants to agencies | $9.8 million | emergency financial help, food and SNAP enrolment, immigration and refugee services, and family, mentoring, housing-counselling, health and work programmes, each at a value per grant dollar |
| Donated food and humanitarian goods outside disasters | $30 million of goods (others' gifts), moved with part of CCUSA's $7.9 million of own programme costs | food and goods at their market value and what a dollar of goods in kind is worth to a household |

CCUSA's own programme costs also run the grants, train disaster case managers and agency leaders, convene the network and make low-interest gap loans for agencies' affordable housing: these are part of the cost, and their own effects are in the share for effects not modelled. Its social policy work ($2.2 million) is the advocacy model.

The US Catholic bishops made CCUSA the Church's official domestic disaster relief agency in 1990. In fiscal 2025 (July 2024 to June 2025) its disaster grants went mainly to agencies responding to Hurricanes Helene and Milton (more than $11 million by April 2025) and the Los Angeles wildfires ($2.4 million to Catholic Charities of Los Angeles).

### How the model works

All the help is valued as money to the people who get it, on the site's log-income scale at their own consumption, at the shared value of a doubled income, and converted to healthy years at the site's rate.

- **Disaster relief**: of each grant dollar, {{row:dis_direct_share}} is paid to or for households, worth {{row:dis_assistance_value}} of cash to them (rent, bills and gift cards near cash, hotel nights, rentals and repairs at the site's shared value of housing given in kind, furniture, vehicles and household goods at its value of goods in kind); the rest pays case managers, valued at the shared worth of services. The donated supplies (water, food, hygiene kits, tents, cleaning supplies; {{row:dis_goods_share}} of the $30 million) are valued at market prices and the shared in-kind value of goods, and used within about a month, so they count for those weeks. People reached are the money and goods over {{row:dis_spend_per_person}} a person, anchored on the Helene report's $23.5 million for 50,000 people; survivors are taken to consume about what the poorest fifth of US households do per person.
- **Programme grants**: split by the restricted gifts and federal awards the audit lists (note 14 and the schedule of federal awards): emergency financial help ({{row:aid_cash_share}}, worth {{row:aid_cash_vpd}} a dollar to households), food and SNAP enrolment ({{row:aid_food_share}}, {{row:aid_food_vpd}}: the food at the shared in-kind food value plus the enrolment help's value net of taxpayers' cost), immigration and refugee services ({{row:aid_migrant_share}}, {{row:aid_migrant_vpd}}: the services at the shared in-kind services value plus legal help's extra value) and family, health and work programmes ({{row:aid_other_share}}, {{row:aid_other_vpd}}, anchored on what low-income adults were found to value Medicaid at). Clients consume about {{row:recipients_consumption_share}} of the US average, the site's figure for people getting US food aid.
- **Donated goods**: food at retail value, other goods at market value, each times the shared value of a dollar of goods in kind; {{row:goods_per_person}} of CCUSA's goods (recorded value) per person reached.
- **What would have happened anyway**: survivors wouldn't otherwise have got {{row:dis_counterfactual_adj}} of the disaster help, since FEMA, insurers, the Red Cross and recovery groups also help; clients {{row:aid_counterfactual_adj}} of the programme help, since emergency money is rationed (in Chicago, callers who got one-time rent help entered shelters far less often than those who called after funds ran out); and {{row:goods_counterfactual_adj}} of the goods would not have reached people, since the companies would otherwise have given much of them elsewhere.
- **Credit**: the agencies' own staff and volunteers add {{row:partner_resources_share}} of a dollar per CCUSA dollar, so the grants get {{row:grant_attribution_share}}; the goods get CCUSA's cost of moving them against the goods' market value and the agencies' cost of handing them out, {{row:goods_attribution_share}}. Agencies may spend a little less of their own money where a grant arrives ({{row:leverage_funging_adj}}).
- **Waiting**: an unrestricted gift joins CCUSA's {{row:gift_to_grant_years}} years of available reserves before it is spent, discounted at the shared rate.
- **Missing data**: every branch × the shared slider, since CCUSA counts neither the people nor the outcomes of what it funds.

A share for effects not modelled ({{row:unmodelled_benefits_adj}}: the gap loans, FEMA and insurance claims won with case managers' help, training and convening, relief from stress, less grants that keep weaker programmes going, each valued in its own row), CCUSA's overhead ({{row:overhead_ratio}} of programme cost, the donor-advised fund grants booked in fundraising left out) and its staff's forgone pay follow.

### What drives the result

- **The missing-data slider**: from 10% to 100%, the result runs from a fifth of the default to twice it.
- **The rates between healthy years and income** (your values), as for every income result.
- **How poor the clients are**: the shared consumption of people getting food aid and the disaster survivors' consumption against the poorest fifth's.
- **What would have happened anyway**: the disaster and programme counterfactuals, and the agencies' own resources behind the grants.

### Biggest uncertainties

- What the grants bought: CCUSA publishes no list of grants by agency or purpose, so the split of the programme grants rests on the restricted gifts and federal awards in the audit's notes, and the share of disaster grants paid to households on the agencies' reports of what they did.
- How many people the money reached: the {{row:dis_spend_per_person}} a person anchored on the Helene report counts people helped with agencies' own money too.
- The $30 million of donated goods is CCUSA's own unaudited figure, not split by kind.
- What survivors would have got from FEMA, insurers and other charities.

### What isn't modelled

The affordable-housing gap loans (about $1 million of new low-interest loans in the year, bridge money for a small share of a few projects), the leadership and disaster case-management training (424 people certified), convening and innovation grants that strengthen the agencies' own far larger work, disaster case managers helping survivors claim FEMA and insurance money and relief from a disaster's stress beyond the money are in the share for effects not modelled, each valued in its own row, with grants that keep weaker programmes going on the other side. No deaths or illness are counted: CCUSA's disaster grants pay for recovery, after the first days when lives are at risk.

**Why the national office?** A gift on catholiccharitiesusa.org goes to CCUSA, whose consolidated accounts are audited; the diocesan agencies are separate charities with no combined accounts and their own donors, so a donor choosing among them would give to one directly. CCUSA's grants to the agencies count as the help they pay for.

### How this model was checked

Built on 28 November 2026 from CCUSA's audited fiscal 2025 statements (the single audit in the Federal Audit Clearinghouse), its 2024 and 2025 annual reports and its Helene and Milton report, and passed the site's preflight checks.

- **Round 1** (1 high, 2 medium, 4 low): the disaster help paid for households, the food grants and the immigration grants now read the site's shared in-kind values (housing, goods, food, services) instead of typed figures, with near-cash payments, SNAP enrolment and legal help as their own ranged rows; the share for effects not modelled is now five valued rows (gap loans, claims, training, stress, weaker programmes); the disaster counterfactual is anchored on FEMA's Helene and Milton assistance per household, the agencies' added resources on the federal 15% indirect-cost rate, and the share of grants paid to households on case managers' cost; the gift's wait leaves out the donor-advised fund's assets; sources and wording corrected. The result moved from 0.0039 to 0.0038.
- **Round 2** (0 high, 0 medium, 3 low): passed; the counterfactual's reasoning, the case managers' cost and the gap-loan share's basis reworded, the result unchanged.

### Sources

- Catholic Charities USA and Affiliates, consolidated financial statements and single audit, fiscal 2025 (BDO): https://app.fac.gov/dissemination/report/pdf/2025-06-GSAFAC-0000400725
- Catholic Charities USA, Called to Serve: 2025 Annual Report: https://www.catholiccharitiesusa.org/wp-content/uploads/2026/04/Annual-Report-2025-FINAL-Digital.pdf
- Catholic Charities USA, 2024 Annual Report: https://www.catholiccharitiesusa.org/wp-content/uploads/2025/01/Catholic-Charities-USA-Annual-Report_2024.pdf
- Catholic Charities USA, Rebuilding after Hurricanes Helene and Milton (April 2025): https://www.catholiccharitiesusa.org/wp-content/uploads/2025/04/Rebuilding-after-Hurricanes-Helene-Milton.pdf
- Catholic Charities of Los Angeles, newsletter, May 2025: https://catholiccharitiesla.org/wp-content/uploads/25_CCLA_Newsltr_May_web.pdf
- Catholic Charities USA, governance: https://www.catholiccharitiesusa.org/governance/
- Evans, Sullivan and Wallskog, "The impact of homelessness prevention programs on homelessness", Science 2016: https://doi.org/10.1126/science.aag0833
- Finkelstein, Hendren and Luttmer, "The Value of Medicaid", Journal of Political Economy 2019: https://www.nber.org/papers/w21308
- Andreoni and Payne, "Is crowding out due entirely to fundraising?", Journal of Public Economics 2011: https://doi.org/10.1016/j.jpubeco.2011.01.002
