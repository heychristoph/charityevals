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
- **Value**: the toys handed out at market value (the donated ones at the shared ratio of market value to recorded value for new toys the public gives, the bought ones at cost), times the shared in-kind ratio for goods given in kind ({{row:inkind_cash_equivalence}}), spread over everyone in the families, at the shared consumption of people on US food aid, whom the campaigns' referral rules match ({{row:recipients_consumption_share}} of the US average per person), for one year.
- **Adjustments**: {{row:counterfactual_adj}} of the gifts not replaced by other toy drives or relatives; the Foundation's share of the resources behind the gifts, {{row:attribution_share_shared}} (its cash against the donated toys at market value, donated services, the volunteers' and Marines' hours at the US volunteer wage and the partner agencies' cost); {{row:implementation_adj}} of the toys reaching a child at all; a short wait before a gift is spent (longer for the share the board moves into the endowment); and the shared missing-data discount, since what the gifts are worth to the families is not measured.

### What drives the result

The missing-data discount and the value of a healthy year against income, as for every model on this scale; how poor the families are; how many of the gifts families would have got anyway; and what a donated toy is worth to a family against cash.

### Biggest uncertainties

- How many of the gifts would have come from other toy drives, churches or relatives without Toys for Tots ({{range:counterfactual_adj}}): about a third of US children live in low-income families and Toys for Tots reaches roughly two fifths of them, while The Salvation Army counts a few million holiday-assistance touchpoints, Angel Tree gifts and holiday meals together.
- How poor the families are: the model takes the people served by US food aid, at {{row:recipients_consumption_share}} of average consumption (the shared figure for them).
- The recorded value of the donated toys, which moved from about $23 an item in 2024 to about $14 in 2025 on the Foundation's Form 990s; the model takes the booked value as about their shop price, with a range.
- The Marines' and volunteers' hours, which are judgments: no total is published.

### What isn't modelled

- The joy of a Christmas present for a child and the relief for parents who couldn't afford one, beyond what the family would pay for the toy, and reading encouraged by the books (in the unmodelled-benefits share, with volunteers' own satisfaction).
- Toys displacing some shop sales, and the plastic and packaging thrown away (also in that share, against).
- The program's value to the Marine Corps as public relations and recruiting, which is not a benefit to the families.

### How this model was checked

Built from the Foundation's 2025 Form 990 (IRS e-file data) and the BBB Wise Giving Alliance's summary of its 2025 audited statements; the Foundation's own site, which hosts the audited statements and annual report, could not be reached from our build environment, so its figures are taken from those two. The model passed the site's mechanical preflight (lint, invariants, units, simulation, sources) before its independent audit.

Audit round 1 (0 high, 3 medium, 5 low): the evidence adjustment no longer repeats the shared market-value and in-kind ratios (now 1, low 0.9); the delivery adjustment counts only toys that reach no one (duplicate sign-ups change the value per person, not the total; income limits are in the families' consumption); the counterfactual is anchored on the share of low-income children Toys for Tots reaches and the size of the other drives; donated toys are valued with a new shared ratio for new toys the public gives; the wait counts the share of gifts moved into the endowment, as a range; and the campaigns' published income rules, the audited statements and the annual report are cited.

### Sources

- Marine Toys for Tots Foundation, Form 990 for 2025 (IRS e-file XML, object 202621179349301422): https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_05A.zip
- BBB Wise Giving Alliance, charity review of Marine Toys for Tots Foundation (May 2026, from the 2025 audited statements): https://give.org/charity-reviews/children-and-youth/marine-toys-for-tots-foundation-in-triangle-va-1599
- Marine Toys for Tots Foundation, financial documents: https://www.toysfortots.org/about-marine-corps-toys-for-tots/financial-documents
- Marine Toys for Tots Foundation, audited financial statements for 2025: https://www.toysfortots.org/wp-content/uploads/2026/04/Marine-Toys-for-Tots-Foundation_25-FS_Final.pdf
- Marine Toys for Tots Foundation, 2025 annual report: https://www.toysfortots.org/wp-content/uploads/2026/05/WEBFnl_2025-AnnRpt.pdf
- National Center for Children in Poverty, fact sheet on children in low-income families (March 2025): https://www.nccp.org/wp-content/uploads/2025/03/NCCP_FactSheets_Under-9-Years_2025_031425.pdf
- Madison365, "Madison Toys For Tots now requires 2 forms of ID for each child, in-person pre-registration" (12 October 2017): https://madison365.com/toys-tots-now-requires-person-preregistration-two-forms-id-child/
- Waldfogel, "The Deadweight Loss of Christmas", American Economic Review 83(5), 1993: https://www.jstor.org/stable/2117583
