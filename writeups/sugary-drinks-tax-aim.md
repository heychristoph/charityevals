### Summary

This is an idea, not a charity. Ambitious Impact recommends a new charity that would campaign for a 20% tax on sugary drinks in countries with none or a weak one, and then help the government enforce it, so that people drink less and fewer develop heart disease and type 2 diabetes. Ambitious Impact modelled it for ten countries: Senegal, Cuba, Germany, Trinidad and Tobago, Japan, Kuwait, Jordan, Uruguay, Algeria and Costa Rica. With our standard steps it comes to **{{result}} years of healthy life per 1,000 dollars**. Ambitious Impact's own figure in its sheet is an average of {{row:cost_per_daly:evaluator}} per DALY averted over the ten countries, about {{result:evaluator}} healthy years per 1,000 dollars. Its report gives $185, from an earlier version of the sheet with a 9% chance of success where the sheet now has 10%. The gap between the two views comes from four things. Ambitious Impact counts a won tax for 30 years, against the site's standard years. Our view counts the cost of the whole campaign to win the tax. Only part of the government's tax is credited to the campaign. And the missing-data discount applies.

### How the model works

- **Cost**: Ambitious Impact's standard budget for a new charity ($145,000 in the first year, $280,000 a year at scale), plus five local staff at a medium-skilled salary in each country and $10,000 overhead each. Ambitious Impact sets about one year at scale against the benefit, with the first year's cost spread over the 2.75 years to win the tax. Our view counts the whole campaign: the first year, the charity at scale until the tax is won, and then the five local staff keeping up the enforcement help for the years the tax counts.
- **Effect on drinking**: a 20% tax, 82% passed on to prices, and a price elasticity of about -1.36 (a weighted average of five reviews) cut drinking by about 19% where the tax is fully collected. Collection is Ghana's 30%, scaled by each country's World Justice Project score for regulatory enforcement, plus 14 points from the charity's help. These figures only tell Ambitious Impact where to read the risks: it reads the relative risks of heart disease and type 2 diabetes off IHME's risk curves by hand, at each country's drinking before and after the tax.
- **Health**: the fall in risk times each country's DALYs from the two diseases (GBD 2023), counted each year the tax lasts, from year 4 for heart disease and year 7 for diabetes, discounted. 30% is taken off for people who switch to other sweet products or alcohol (CEARCH's assumption).
- **Chance**: the tax is won with a {{row:chance_of_success}} chance (Ambitious Impact's published 9%; its sheet has 10%). Ambitious Impact works out the cost per DALY for each country and averages the ten costs. Our view averages the ten countries' DALYs per dollar instead, each country counting once.

### Where we differ from Ambitious Impact

- **Whole campaign** (corrected): the cost of one tax won counts the campaign until the win and the enforcement help after it, not about one year of the charity. At the defaults this is {{row:cost_scope_sen}} times Ambitious Impact's cost in Senegal and {{row:cost_scope_ury}} times in Uruguay.
- **Averaging the countries** (corrected): the mean of the ten countries' DALYs per dollar, as the site combines places, instead of Ambitious Impact's mean cost per DALY, which lets the costliest countries set the result. Ambitious Impact's sheet shows this mean too (Results!F10). Together with the whole campaign, this step is {{row:country_average_correction}}.
- **Chance of success** (corrected): 9%, the figure Ambitious Impact's report and CEARCH give, instead of the sheet's 10%.
- **Discounting form** (changed for consistency): years discounted by 1 / (1 + rate), as the site does, instead of the sheet's (1 - rate).
- **Health effects left out** (our step): stroke, obesity's other diseases and tooth decay add {{row:other_health_effects}} (our judgment, 1 to 1.3), counted as a side effect.
- **Years the tax counts** (changed for consistency): the site's shared years a won reform counts before it would have come anyway, in place of Ambitious Impact's 30 years. Ambitious Impact's 1% yearly chance that the tax comes anyway is set to 0 in our view, because the shared years already answer that question.
- **Wait before the benefit** (corrected): the sheet's formula gives the 4- and 7-year waits to Senegal only. When the formula was copied to the other columns, the reference to the wait slid onto an empty cell, so the other nine countries get their benefit from year 0. Our view gives every country the wait Ambitious Impact describes. The evaluator view keeps the sheet's figures.
- **Discounting** (changed for consistency): health at the shared rate instead of Ambitious Impact's 1.4%, and costs at the shared rate instead of its fixed 4%.
- **Deaths valued by age** (changed for consistency): Ambitious Impact counts the Global Burden of Disease's DALYs, mostly years of life lost to deaths at older ages. Our view keeps the illness part as DALYs and values the deaths by age with GiveWell's moral weights. For heart disease we use the world's cardiovascular deaths; for diabetes we use WHO's 2023 estimates for the ten countries. At the defaults one of Ambitious Impact's DALYs is worth {{row:gbd_daly_revaluation}}.
- **The government's share** (our step): the tax is passed and collected by the government, so the charity is credited with the site's shared share of the good done through others.
- **Coalition credit** (our step): with credit by share of resources on, the charity is credited with its share of the campaigning groups' resources (our judgment, {{row:campaign_resource_share}}).
- **Staff pay** (our step): with credit by share of resources on, staff's forgone pay counts as part of the cost.
- **Missing data** (our step): like every idea estimate, all of it counts as unmeasured, so the site's missing-data discount applies to the whole result.

### Biggest uncertainties

- **How long a won tax counts, and how much of it is the campaign's.** These are the two choices that move the result most: 30 years against the site's 5 by default, and the share of the government's tax credited to the campaign.
- **The cost of one tax won.** Ambitious Impact publishes no budget for a whole campaign. Our view builds one from its yearly figures: two and a half to three years to the win, then five local staff for the enforcement help. How long that help really runs, and what it costs, is our judgment.
- **Whether the tax is won and enforced.** CEARCH's 9-10% rests on a few past campaigns. The 14 points of extra compliance is expert judgment, and Uruguay is entered with no enforcement adjustment.
- **Substitution.** Switching to other sweet products or alcohol is taken as 30%, with a range of 10% to 50% from the report's own sensitivity table. At 90% no country would meet Ambitious Impact's bar.
- **Which diseases count.** Ambitious Impact counts only heart disease and type 2 diabetes. Our allowance for the rest is a judgment. The relative risks also come from one risk curve per disease.

### What isn't modelled

- Manufacturers cutting sugar to avoid the tax, beyond the allowance for the health effects left out.
- The optional parts of the idea (front-of-pack labels, media campaigns). The model covers the tax and help with enforcement only.
- The tax's revenue, which moves money from drinkers to the government, and drinkers' loss from paying more or drinking less of something they liked. The government's cost of collecting an excise from a few bottlers is counted as 0.
- What the founders and the money would have done elsewhere, as for every charity on the site.

### Sources

- Ambitious Impact, [Reducing diet-related disease through taxes on sugary drinks](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_8e5aec403b9f4e71a45e5b54328da367.pdf) (November 2025; CC BY 4.0, [Zenodo](https://doi.org/10.5281/zenodo.18176116)) and its [cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/1pQJPr5Sr9x_4V4izNiM9g2A6ywbAsdJFQqHbr_1Mfes/edit).
- CEARCH's report on type 2 diabetes, which Ambitious Impact draws on for the chance of success, timing, substitution and enforcement.
- WHO Global Health Estimates 2023 (deaths, YLL and YLD for diabetes by age in the ten countries) and GBD 2023 via Our World in Data (cardiovascular deaths by age), for valuing deaths by age.
