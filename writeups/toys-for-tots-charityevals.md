### Summary

Toys for Tots is the US Marine Corps Reserve's Christmas toy drive, with the Marine Toys for Tots Foundation that raises money for it, buys toys and supports its local campaigns. Our model of its toy and book distribution in 2025 comes to **{{result}} years of healthy life per $1,000**.

The site values gifts and money on one log-income scale, and the children helped live in the US: the toys' value to a family, spread over everyone in it, is a small share of what even a poor US household spends in a year. Most of the resources behind the gifts are not the Foundation's: the public's and companies' donated toys, the volunteers' and Marines' hours and the partner agencies' work come to several times the Foundation's own cash, so a dollar given to the Foundation is credited with about {{row:attribution_share_shared}} of the gifts' value.

### What the charity does

About 870 local campaigns, run by Marine Corps Reserve units where they are based and by Marine Corps League detachments and other volunteers elsewhere, put collection boxes in shops and offices in November and December, sort the new toys the public gives, and hand them out to children signed up by social-service agencies, schools and churches. The Foundation, a separate charity since 1991, raises money in the Toys for Tots name, buys toys to top up campaigns that collect too few, ships and stores toys, runs a literacy programme that gives books, supports the campaigns' logistics and pays for the public-information campaign. In 2025 the program reports 24 million toys and books given to over 10.7 million children. The Foundation's accounts include every toy handed out: donated toys at a statistical value per toy, bought toys at cost.

### How the impact happens

A toy or book given to a low-income family is a present the parents don't have to buy, or a present the child would otherwise not have had. On the site's scale that is worth what it saves the family, at a discount because the gift is chosen by someone else, and it counts for more the poorer the family is. The joy of a present beyond its price is not measured and is listed as an unmodelled benefit.

### How the model works

- **Cost**: the Foundation's programme spending in its own cash in 2025: the programme expenses of its Form 990 less the donated toys handed out and the donated collection boxes, plus its share of management and fundraising, {{row:cost_total}}. The donated toys handed out are estimated from the donated toys received over all toys acquired (the toys handed out plus the growth in stock), since the accounts don't split them.
- **Reach**: {{row:children_served}} children, in families of about {{row:children_per_family}} children served and {{row:household_size}} people.
- **Value**: the toys handed out at market value (the donated ones at the shared ratio of market value to recorded value for donated goods, the bought ones at cost), times the shared in-kind ratio for goods given in kind ({{row:inkind_cash_equivalence}}), spread over everyone in the families, at the shared consumption of people on US food aid, whom the campaigns' referral rules match ({{row:recipients_consumption_share}} of the US average per person), for one year.
- **Adjustments**: {{row:counterfactual_adj}} of the gifts not replaced by other toy drives or relatives; the Foundation's share of the resources behind the gifts, {{row:attribution_share_shared}} (its cash against the donated toys at market value, donated services, the volunteers' and Marines' hours at the US volunteer wage and the partner agencies' cost); {{row:implementation_adj}} of the counted children reached once and in need; {{row:evidence_adj}} for the toys' recorded value; a short wait before a gift is spent; and the shared missing-data discount, since what the gifts are worth to the families is not measured.

### What drives the result

The missing-data discount and the value of a healthy year against income, as for every model on this scale; how poor the families are; how many of the gifts families would have got anyway; and what a donated toy is worth to a family against cash.

### Biggest uncertainties

- How many of the gifts would have come from other toy drives, churches or relatives without Toys for Tots ({{range:counterfactual_adj}}).
- How poor the families are: the model takes the people served by US food aid, at {{row:recipients_consumption_share}} of average consumption (the shared figure for them).
- The recorded value of the donated toys, which moved from about $23 an item in 2024 to about $14 in 2025 on the Foundation's Form 990s.
- The Marines' and volunteers' hours, which are judgments: no total is published.

### What isn't modelled

- The joy of a Christmas present for a child and the relief for parents who couldn't afford one, beyond what the family would pay for the toy, and reading encouraged by the books (in the unmodelled-benefits share, with volunteers' own satisfaction).
- Toys displacing some shop sales, and the plastic and packaging thrown away (also in that share, against).
- The program's value to the Marine Corps as public relations and recruiting, which is not a benefit to the families.

### How this model was checked

Built from the Foundation's 2025 Form 990 (IRS e-file data) and the BBB Wise Giving Alliance's summary of its 2025 audited statements; the Foundation's own site, which hosts the audited statements and annual report, could not be reached from our build environment, so its figures are taken from those two. The model passed the site's mechanical preflight (lint, invariants, units, simulation, sources) before its independent audit.

### Sources

- Marine Toys for Tots Foundation, Form 990 for 2025 (IRS e-file XML, object 202621179349301422): https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05A.zip
- BBB Wise Giving Alliance, charity review of Marine Toys for Tots Foundation (May 2026, from the 2025 audited statements): https://give.org/charity-reviews/children-and-youth/marine-toys-for-tots-foundation-in-triangle-va-1599
- Marine Toys for Tots Foundation, financial documents: https://www.toysfortots.org/about-marine-corps-toys-for-tots/financial-documents
- Waldfogel, "The Deadweight Loss of Christmas", American Economic Review 83(5), 1993: https://www.jstor.org/stable/2117583
