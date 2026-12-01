### Summary

This is an idea, not a charity: a small advocacy group in rich countries that would persuade governments and private funders to pay for research, development and market incentives for technologies against pandemics, such as far-UVC lights that kill airborne viruses. Ambitious Impact (then Charity Entrepreneurship) researched it for its 2023 health security incubation round but did not recommend it, judging it a little harder and less urgent than advocacy for new antibiotics; no charity took it up. Its model, with the scale of the risk taken from the site's shared pandemic forecasts, comes to about **{{result}} years of healthy life per 1,000 dollars**. Ambitious Impact has very low confidence in its own estimate, and most of the value comes from a small cut in rare pandemics that kill millions. The estimate is purely theoretical: no one has run the programme.

### What the idea is

Better technology (protective equipment, sterilisation, diagnostics, vaccines) is one of the few things that limits how much harm a new pandemic can do, and Ambitious Impact found funding and market incentives to be among the bottlenecks for it. The charity would advocate for push funding (research grants) and especially pull funding (advance market commitments, prizes) for a few technologies: far-UVC and other sterilisation, platform point-of-care tests and DNA vaccine platforms. It would work in countries with large research budgets, such as the USA, Germany, Japan and the UK, with public funders and foundations.

### How the model works

Ambitious Impact modelled one technology, far-UVC sterilisation, as an example.

- **Cost**: {{row:fixed_charity_costs}} in the first year, then {{row:at_scale_charity_costs}} a year at scale to year 5, and on to year 10 only if the funding is won; discounted.
- **The win**: governments fund far-UVC with a chance of {{row:p_funding_with}} with the charity and {{row:p_funding_without}} without it; the funded research produces a useful product with a chance of {{row:p_product}} (at least one of four start-ups succeeds). The funders' money, {{row:funder_cost_per_year}} a year from year 5, counts as a cost in Ambitious Impact's bottom line.
- **The effect**: once in use, from year 13, far-UVC cuts pandemic deaths by {{row:uvc_risk_reduction}} (useful against half of threats, stopping a quarter of transmission, reaching a fifth of people).
- **Scale**: Ambitious Impact's staff expect about 3.1 million pandemic deaths a year over the next 50 years; our view takes the site's shared expectation, {{row:pandemic_deaths_per_year}} a year, mostly from the small chance of a pandemic that ends humanity's future.
- **Timing**: the deaths averted count for {{row:years_counted}} years before the funding would have come anyway, all discounted.
- **Bottom line**: Ambitious Impact's sheet comes to {{row:cost_per_death_averted:evaluator}} per death averted counting the funders' money, or {{row:cost_per_death_charity:evaluator}} counting the charity's costs alone; {{result:evaluator}} years of healthy life per $1,000 in the evaluator view.

### What drives the result

- how much of the death toll of a pandemic far-UVC would avert, the part of the model Ambitious Impact is least sure of;
- how much the charity raises the chance that governments fund the technology ({{row:p_funding_without}} to {{row:p_funding_with}}): in most cases it changes nothing and its costs are spent for nothing;
- the share of the good credited to the charity rather than the funders who pay for the research;
- the years the won funding counts before it would have come anyway;
- the chance of a pandemic that ends humanity's future, which carries most of the expected deaths;
- the site's discount for an estimate with no data from a running programme.

### Where we differ from Ambitious Impact

- **Scale of the risk** (changed for consistency): Ambitious Impact's staff estimate of about 3.1 million pandemic deaths a year is replaced by the pandemic forecasts every catastrophic-risk model on the site reads.
- **Funders' money** (changed for consistency): Ambitious Impact counts the funders' $20 million a year as part of the cost ($7,700 per death). The funders pay only because of the charity, so our view credits them through the site's mobiliser's share instead, per dollar of the charity's own costs, and nets their money from the good at what it costs the taxpayers who pay it.
- **A fix to the sheet**: Ambitious Impact counts the funders' payments in full but the deaths averted only at the charity's added chance of the funding (7.5 points); our view weights the payments by that chance too, where they are netted.
- **Years counted** (changed for consistency): Ambitious Impact counts the payments and the benefit to the end of its 50 years; our view uses the site's shared years a won reform counts (5 by default).
- **Value of a death**: Ambitious Impact stops at deaths averted; our view values each at GiveWell's moral weights by age, at the world's age mix for large pandemics and COVID-19's for smaller ones. Where you count lives that never start, the future an extinction-level pandemic would take counts too (0 by default).
- **Seasonal influenza** (ours, a side effect): far-UVC running between pandemics would also cut ordinary influenza deaths; our view counts {{row:endemic_use_vs_pandemic}} of the pandemic cut against Ambitious Impact's own figure of about 450,000 such deaths a year.
- **Backfire**: Ambitious Impact's chain has no chance that the advocacy backfires, though the report warns that, poorly managed or politicised, it could lead governments to invest less. Our view counts the backfire step every pandemic model on the site counts for a typical project (Rethink Priorities: a 70% chance of the intended effect, harm at 30% of its size otherwise), keeping {{row:backfire_adj}} of the effect.
- **Other harms** (ours, a side effect): the report warns of dual-use technology and of money pulled from other good spending; our view takes off {{row:harm_share}}.
- **Discounting**: Ambitious Impact discounts at 4% a year; our view uses the shared rate ({{row:discount_rate}}).
- **Staff pay**: with credit by share of resources, staff's forgone pay counts as part of the cost.
- **Untested idea**: the site's discounts for an estimate made with no data from a running programme, and for its age, apply.

### Biggest uncertainties

- **Whether a small charity can move public research budgets**: the evidence is case studies (Results UK, the Federation of American Scientists, Wellcome) and analogies from climate and alternative proteins, which Ambitious Impact rates weakly positive.
- **What far-UVC would do in a pandemic**: its safety and efficacy studies were still the main need in 2022, and the 2.5% cut is three guesses multiplied.
- **The size of the risk**: forecasts of engineered and natural pandemics differ by orders of magnitude, and most of the expected deaths sit in very unlikely events.

### What isn't modelled

- Ambitious Impact's three other approaches (how many years the funding must speed up the technology to match GiveWell's top charities, 3.9; a benefit-cost ratio of 10 to 75 from other research; its direct R&D report's $5,000 per death) are comparisons, not part of its bottom line.
- Other technologies the charity would advocate for at the same time (diagnostics, vaccine platforms), and other respiratory infections far-UVC would cut.
- The cost of buying, installing and running the lights once developed (deferred site-wide, docs/normalization.md 2.24).
- Illness and economic losses from pandemics beyond deaths (the site's shared figure for them is 0 by default).
- What the founders and funders would have done otherwise is not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Health security report: Advocacy for health technology funding](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_644f2932cee64288bc899b7943282efc.pdf), Akhil Bansal, reviewed by Sam Hilton and Lin Bowker-Lonnecker, June 2023 (research period 2022).
- Ambitious Impact, [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1kEdKIjtvGN_3uatmJoij_Fn50zA56aZcMc4yumXbCpA/edit), tabs "Approach 1 – CEA" and "Deaths from Pandemics".
